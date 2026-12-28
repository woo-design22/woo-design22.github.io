/* Local-only inference worker. Requests never contain any pixels, file names or identifiers. */
import * as ort from './lib/ort.wasm.bundle.min.mjs';
const root=new URL('lib/',self.location.href).href;
ort.env.wasm.numThreads=1;
ort.env.wasm.proxy=false;
ort.env.logLevel='error';
const path=name=>new URL(name,root).href;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
let job=0;
function progress(text,percent=0){postMessage({job,progress:text,percent})}
async function asset(name,caption){
 const url=path(name);
 let cache;
 try{
  cache=await caches.open('gyeol-models-01');
  const copy=await cache.match(url);
  if(copy?.ok)return copy.arrayBuffer()
 }catch{}
 const r=await fetch(url,{credentials:'omit',cache:'force-cache'});
 if(!r.ok)throw Error('asset '+r.status);
 const length=Number(r.headers.get('Content-Length'));
 let data;
 if(!r.body?.getReader||!length||length<1000000)data=await r.arrayBuffer();
 else {
  const reader=r.body.getReader(),pieces=[];
  let total=0,old=-1;
  while(true){
   const {done,value}=await reader.read();if(done)break;
   pieces.push(value);total+=value.length;
   const pct=clamp(Math.floor(total*100/length),0,100);
   if(pct!==old){old=pct;progress(caption+' 받는 중',pct)}
  }
  data=await new Blob(pieces).arrayBuffer();
 }
 if(cache)try{await cache.put(url,new Response(data.slice(0),{headers:{'Content-Type':name.endsWith('.wasm')?'application/wasm':'application/octet-stream'}}))}catch{}
 return data;
}
let wasmReady;
async function runtime(){
 if(!wasmReady)wasmReady=asset('ort-wasm-simd-threaded.wasm','분석 도구').then(b=>{ort.env.wasm.wasmBinary=new Uint8Array(b)});
 await wasmReady;
}
function rgb(im,w,h,kind,keep=false){
 const {w:iw,h:ih,rgba}=im,N=w*h;
 const a=new Float32Array(N*3);
 const scale=Math.min(w/iw,h/ih),dx=(w-iw*scale)/2,dy=(h-ih*scale)/2;
 const div=kind==='depth'?[.229,.224,.225]:[.5,.5,.5],mean=kind==='depth'?[.485,.456,.406]:[.5,.5,.5];
 for(let y=0;y<h;y++){
  const sy=keep?(y+.5-dy)/scale-.5:(y+.5)*ih/h-.5,ry=clamp(sy,0,ih-1),iy=ry|0,fy=ry-iy;
  const q=iy*iw*4,z=Math.min(iy+1,ih-1)*iw*4;
  for(let x=0;x<w;x++){
   const sx=keep?(x+.5-dx)/scale-.5:(x+.5)*iw/w-.5,rx=clamp(sx,0,iw-1),ix=rx|0,fx=rx-ix;
   const t=ix*4,r=Math.min(ix+1,iw-1)*4,pos=y*w+x;
   const outside=keep&&(sy<-.5||sy>ih-.5||sx<-.5||sx>iw-.5);
   for(let c=0;c<3;c++){
    const p=t+c,k=r+c;
    let color=(rgba[q+p]*(1-fx)+rgba[q+k]*fx)*(1-fy)+(rgba[z+p]*(1-fx)+rgba[z+k]*fx)*fy;
    if(outside)color=133;else if(rgba[q+t+3]<255)color=153+(color-153)*rgba[q+t+3]/255;
    if(kind==='face')a[(2-c)*N+pos]=color;
    else a[c*N+pos]=(color/255-mean[c])/div[c];
   }
  }
 }
 return {a,scale,dx,dy};
}
function sample(a,w,h,W,H){
 const out=new Float32Array(W*H);
 for(let y=0;y<H;y++){
  const t=clamp((y+.5)/H*h-.5,0,h-1),y0=t|0,fy=t-y0,y1=Math.min(y0+1,h-1);
  for(let x=0;x<W;x++){
   const s=clamp((x+.5)/W*w-.5,0,w-1),x0=s|0,fx=s-x0,x1=Math.min(x0+1,w-1);
   out[y*W+x]=((1-fx)*a[y0*w+x0]+fx*a[y0*w+x1])*(1-fy)+((1-fx)*a[y1*w+x0]+fx*a[y1*w+x1])*fy;
  }
 }
 return out;
}
async function run(im,kind,long,caption,step){
 await runtime();
 const bytes=await asset(kind+'.onnx',caption);
 progress(step);
 const net=await ort.InferenceSession.create(new Uint8Array(bytes),{executionProviders:['wasm'],graphOptimizationLevel:'all',enableCpuMemArena:false,enableMemPattern:false});
 let input,res;
 try{
  const multiple=kind==='depth'?14:32;
  const dim=x=>Math.max(multiple*6,Math.round(x/Math.max(im.w,im.h)*long/multiple)*multiple);
  const w=kind==='face'?640:dim(im.w),h=kind==='face'?640:dim(im.h);
  const frame=rgb(im,w,h,kind,kind==='face');
  input=new ort.Tensor('float32',frame.a,[1,3,h,w]);
  res=await net.run({[net.inputNames[0]]:input});
  if(kind==='face')return detect(res,frame,im);
  const output=res[net.outputNames[0]];
  const [H,W]=output.dims.slice(-2);
  return sample(output.data,W,H,im.w,im.h);
 }finally{
  input?.dispose();if(res)Object.values(res).forEach(t=>t.dispose());await net.release();
 }
}
function detect(res,{scale,dx,dy},im){
 let best=null;
 for(const s of [8,16,32]){
  const cls=res['cls_'+s].data,obj=res['obj_'+s].data,box=res['bbox_'+s].data,kps=res['kps_'+s].data;
  for(let i=0;i<cls.length;i++){
   const conf=Math.sqrt(clamp(cls[i])*clamp(obj[i]));
   if(conf<.63)continue;
   const X=i%(640/s),Y=Math.floor(i/(640/s));
   const x=((X+box[4*i])*s-dx)/scale,y=((Y+box[4*i+1])*s-dy)/scale;
   const w=Math.exp(box[4*i+2])*s/scale,h=Math.exp(box[4*i+3])*s/scale;
   if(w<im.w*.075||x<0||y<0||x>im.w||y>im.h||w>im.w*1.45)continue;
   const points=[];
   for(let p=0;p<5;p++)points.push([((X+kps[10*i+2*p])*s-dx)/scale,((Y+kps[10*i+2*p+1])*s-dy)/scale]);
   const [l,r,n,ml,mr]=points;
   const ex=(l[0]+r[0])*.5,ey=(l[1]+r[1])*.5,dist=Math.hypot(r[0]-l[0],r[1]-l[1]),my=(ml[1]+mr[1])*.5;
   const score=conf*Math.sqrt(Math.min(w/im.w,.7))*(1-.39*Math.abs(x/im.w-.5));
   if(!Number.isFinite(score)||dist<w*.16||dist>w*.72||ey>=my||(best&&best.score>score))continue;
   best={kind:'portrait',score,conf,x:ex/im.w,y:ey/im.h,
    span:clamp(.43*w+.57*dist/.445,12,im.w*1.22)/im.w,
    length:clamp((my-ey)*1.65,h*.38,h*.78)/im.h,
    yaw:clamp((n[0]-ex)/w*2.45,-.78,.78),tilt:Math.atan2(r[1]-l[1],r[0]-l[0]),noseY:n[1]/im.h};
  }
 }
 return best
}
// A 24-pixel LBP cascade is a useful second detector on drawn faces where
// photographic landmarks are unreliable. Use a scale pyramid and group hits.
let stages;
async function cartoonFace(im){
 if(!stages)stages=JSON.parse(new TextDecoder().decode(await asset('anime.json','카툰 얼굴')));
 const matches=[];
 for(let s=1;s<14;s*=1.12){
  const W=Math.round(im.w/s),H=Math.round(im.h/s);
  if(W<25||H<25)break;
  const bin=new Int32Array(256),pixels=new Uint8Array(W*H),sum=new Int32Array((W+1)*(H+1));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
   const k=4*(Math.min(im.h-1,Math.floor((y+.5)*s))*im.w+Math.min(im.w-1,Math.floor((x+.5)*s)));
   const l=(im.rgba[k]*77+im.rgba[k+1]*150+im.rgba[k+2]*29)>>8;
   const v=im.rgba[k+3]<96?145:l;
   pixels[y*W+x]=v;bin[v]++
  }
  let low=0;while(low<255&&bin[low]===0)low++;
  const bias=bin[low];let accum=0;
  for(let i=0;i<256;i++){accum+=bin[i];bin[i]=Math.max(0,Math.round(255*(accum-bias)/Math.max(1,W*H-bias)))}
  const st=W+1;
  for(let y=1;y<=H;y++){
   let a=0;for(let x=1;x<=W;x++){a+=bin[pixels[(y-1)*W+x-1]];sum[y*st+x]=sum[(y-1)*st+x]+a}
  }
  const block=(i,w,h)=>sum[i]+sum[i+w+h]-sum[i+w]-sum[i+h];
  const step=s<=2.2?2:1;
  for(let y=0;y<=H-24;y+=step)scan:for(let x=0;x<=W-24;x+=step){
   for(let k=0;k<stages.length;k++){
    const stage=stages[k],nodes=stage[1];let score=0;
    for(let j=0;j<nodes.length;j++){
     const n=nodes[j],w=n[2],h=n[3]*st,i=(y+n[1])*st+x+n[0],p=i+w+h;
     const mid=block(p,w,h);
     const bits=(block(i,w,h)>=mid?128:0)|(block(i+w,w,h)>=mid?64:0)|(block(i+2*w,w,h)>=mid?32:0)|
                (block(p+w,w,h)>=mid?16:0)|(block(p+w+h,w,h)>=mid?8:0)|(block(p+h,w,h)>=mid?4:0)|
                (block(p+h-w,w,h)>=mid?2:0)|(block(p-w,w,h)>=mid?1:0);
     score+=n[4+(bits>>5)]&(1<<(bits&31))?n[12]:n[13]
    }
    if(score<stage[0]-1e-6)continue scan;
   }
   matches.push([(x+12)*s,(y+12)*s,24*s]);
  }
 }
 let best=null;
 for(const [x,y,w] of matches.slice(0,1500)){
  if(w<im.w*.135)continue;
  const close=matches.filter(([u,v,d])=>Math.abs(w-d)<w*.29&&Math.abs(x-u)<w*.14&&Math.abs(y-v)<w*.14);
  if(close.length<3)continue;
  const score=Math.sqrt(close.length*w)*(1-.65*Math.abs(x/im.w-.5))*(1-.23*y/im.h);
  if(best&&score<=best.score)continue;
  const avg=k=>close.reduce((s,m)=>s+m[k],0)/close.length;
  const span=avg(2)*.98;
  best={kind:'comic',conf:Math.min(.96,.55+close.length*.055),score,x:avg(0)/im.w,y:(avg(1)-.022*span)/im.h,span:span/im.w,length:span*.505/im.h,yaw:0,tilt:0}
 }
 return best
}
onmessage=async e=>{
 const {image:im,mode,small,slot}=e.data;
 job=e.data.job;
 const result={job,slot,failures:[]};
 const safely=async(key,fn)=>{
  try{result[key]=await fn()}catch(err){result.failures.push(key);console.warn('local analysis',key,err.message?.slice(0,175))}
 };
 if(!im.alpha)await safely('matte',()=>run(im,'matte',small?352:480,'배경 분리 모델','배경과 캐릭터를 나누는 중'));
 if(slot==='front'){
  await safely('face',async()=>{
   const normal=await run(im,'face',640,'얼굴 분석 모델','눈과 코의 위치를 찾는 중');
   if(normal&&normal.conf>.86)return normal;
   const cartoon=await cartoonFace(im);
   return cartoon||normal;
  });
  postMessage({job,phase:'shape',matte:result.matte,face:result.face});
 }
 if(mode!=='quick'&&(slot==='front'||!im.alpha))await safely('depth',()=>run(im,'depth',small?266:350,'깊이 추정 모델','앞뒤 깊이를 계산하는 중'));
 const transfer=[result.depth?.buffer,result.matte?.buffer].filter(Boolean);
 postMessage(result,transfer)
};
