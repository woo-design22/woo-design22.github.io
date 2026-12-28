'use strict';
/* A sealed double-sided surface. Interior depth starts as the square root of a
   Dirichlet torsion field. Circles therefore recover a sphere, and thin
   features keep an independent cross section rather than inheriting torso depth. */
const Sculpt=(()=>{
 const {clamp,mix,ease,sample,quantile,smooth,main,bounds}=Masks;
 const sq=x=>x*x,gauss=x=>Math.exp(-x*x);
 function torsion(mask,w,h,flat){
  let u=new Float32Array(w*h),coarse=Math.min(w,h)>18;
  if(coarse){
   const W=Math.ceil(w/2),H=Math.ceil(h/2),m=new Uint8Array(W*H);
   for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const v=j*w*2+2*i;
    if((mask[v]?1:0)+(mask[v+1]?1:0)+(mask[v+w]?1:0)+(mask[v+w+1]?1:0)>=2&&i>0&&i<W-1&&j>0&&(j<H-1||flat))m[j*W+i]=1;
   }
   const seed=torsion(m,W,H,flat);
   for(let i=w;i<mask.length;i++)if(mask[i])u[i]=4*sample(seed,W,H,(i%w)*.5-.25,(i/w|0)*.5-.25)
  }
  const iterations=coarse?18:28,relax=coarse?1.725:1.48;
  for(let n=0;n<iterations;n++)for(let p=0;p<2;p++){
   for(let y=1;y<h;y++)for(let i=w*y+1+((y+p)&1),end=(y+1)*w-1;i<end;i+=2)if(mask[i]){
    const mean=.25*(u[i-1]+u[i+1]+u[i-w]+(i<mask.length-w?u[i+w]:u[i-w]))+1;
    u[i]=Math.max(.12,u[i]+relax*(mean-u[i]))
   }
  }
  return u
 }
 function runDistance(mask,w,h){
  const d=new Float32Array(w*h);d.fill(10000);
  for(let i=w;i<d.length;i++)d[i]=mask[i]?Math.min(d[i-1]+1,d[i-w]+1,d[i-w-1]+1.4142,d[i-w+1]+1.4142):0;
  for(let i=d.length-2;i>=w;i--)if(mask[i]){
   d[i]=i>=d.length-w?Math.min(d[i],d[i+1]+1):Math.min(d[i],d[i+1]+1,d[i+w]+1,d[i+w+1]+1.4142,d[i+w-1]+1.4142)
  }
  return d
 }
 function lines(mask,w,h){
  const left=new Float32Array(h).fill(w),right=new Float32Array(h).fill(-1);
  for(let y=0;y<h;y++)for(let i=y*w;i<(y+1)*w;i++)if(mask[i]){
   left[y]=Math.min(left[y],i-y*w);right[y]=i-y*w
  }
  return {left,right}
 }
 function shapeGrid(im,o){
  const selected=main(im.mask,im.w,im.h);
  const bc=bounds(selected.out,im.w,im.h);
  if(!bc||bc.w<5||bc.h<5||bc.n<64)throw Error('남은 부분이 너무 작습니다. 배경 편집에서 캐릭터를 복원해 주세요.');
  const factor=Math.min(o.quality/Math.max(bc.w,bc.h),2.2),edge=4;
  const sw=Math.max(8,Math.round(bc.w*factor)),sh=Math.max(8,Math.round(bc.h*factor));
  const unitX=bc.w/sw,unitY=bc.h/sh;
  const ox=bc.l-.5+unitX*(.5-edge),oy=bc.t-.5+unitY*(.5-edge);
  const yBottom=edge+sh-1;
  const w=sw+2*edge;
  const raw=new Float32Array(w*(sh+2*edge));
  const brush=smooth(selected.out,im.w,im.h,factor<.65?2:1);
  let contact=0;
  for(let y=edge;y<=yBottom;y++)for(let x=edge;x<sw+edge;x++){
   let v=sample(brush,im.w,im.h,ox+x*unitX,oy+y*unitY);
   if(y===yBottom&&v>100)contact++;
   raw[y*w+x]=v/255
  }
  const flat=contact>sw*.19&&bc.b>=im.h-6;
  const N=sh+edge+(flat?0:edge),soft=smooth(raw,w,raw.length/w,1);
  const start=new Uint8Array(w*N);
  for(let i=0;i<start.length;i++)start[i]=soft[i]>(o.heal?.285:.45)?255:0;
  if(o.heal){
   const grow=start.slice();
   for(let i=w;i<start.length-w;i++)if(!start[i]){
    const wide=(start[i-1]||start[i-2])&&(start[i+1]||start[i+2]);
    const tall=(start[i-w]||start[i-2*w])&&(start[i+w]||start[i+2*w]);
    if(wide||tall)grow[i]=255
   }
   start.set(grow)
  }
  const largest=main(start,w,N);
  const body=largest.out,box=bounds(body,w,N);
  if(!box||box.n<60||box.h<6||box.w<6)throw Error('형체를 구분하기 어렵습니다. 배경 편집에서 선택 영역을 확인해 주세요.');
  const bodyEnd=box.b,baseH=o.base?Math.max(10,Math.round(sh*.067)):0;
  const cap=Boolean(o.base||flat);
  const h=bodyEnd+1+(o.base?baseH:flat?0:edge);
  const mask=new Uint8Array(w*h),plate=new Uint8Array(w*h);
  mask.set(body.subarray(0,Math.min(body.length,mask.length)));
  const {left,right}=lines(body,w,N);
  const middle=(box.l+box.r)*.5,contactX=(left[box.b]+right[box.b])*.5;
  const coreWidth=box.w;
  const padMid=clamp(mix(middle,contactX,.26),edge+.25*coreWidth,w-edge-1-.25*coreWidth);
  const reach=Math.max(padMid-left[box.b],right[box.b]-padMid);
  const rad=Math.min(padMid-1.75,w-2.75-padMid,Math.max(reach+3,.39*coreWidth,.18*box.h));
  const frontSpan=Math.max(5,box.h);
  const scale=o.height/(box.h+(o.base?baseH-1:0));
  if(o.base){
   for(let y=bodyEnd+1;y<h;y++){
    const t=(y-bodyEnd-1)/(baseH-1);
    const r=rad*(.89+.044*ease(0,.13,t)+.055*ease(.71,.81,t)-.038*ease(.9,1,t));
    for(let x=Math.max(1,Math.ceil(padMid-r));x<=Math.min(w-2,Math.floor(padMid+r));x++){
     mask[y*w+x]=255;plate[y*w+x]=1
    }
   }
  }
  const rdepth=clamp(Math.max(rad*.72,sh*.139),rad*.41,Math.max(rad,sh*.19));
  const df=runDistance(body,w,N);
  const field=torsion(body,w,N,flat||contact>sw*.24&&bc.b>=im.h-5);
  const profile=new Float32Array(w*N);
  for(let i=0;i<profile.length;i++)profile[i]=body[i]?Math.sqrt(field[i]):0;
  const blurred=smooth(mask,w,h,2);
  const sign=new Float32Array(mask.length);
  for(let i=0;i<mask.length;i++){
   const rawSign=soft[i]-(o.heal?.285:.45);
   const f=i<soft.length&&i<(bodyEnd-1)*w?mix(blurred[i]/255-.5,rawSign,.7):blurred[i]/255-.5;
   sign[i]=mask[i]?clamp(f,.032,.5):clamp(f,-.5,-.032)
  }
  return {w,h,N,mask,body,plate,sign,left,right,box,bodyEnd,cap,flat,contact,baseH,padMid,rad,rdepth,profile,df,ox,oy,unitX,unitY,middle,frontSpan,scale,bounds:bc,lost:Math.max(largest.lost,selected.lost)}
 }
 function relative(im,g){
  const {w,h,body,unitX,unitY,ox,oy,df,box}=g;
  const z=new Float32Array(w*h);
  if(!im.depth)return {z,ok:false};
  const values=[];
  for(let i=0;i<z.length;i++)if(body[i]){
   const v=sample(im.depth,im.w,im.h,ox+i%w*unitX,oy+(i/w|0)*unitY);
   if(Number.isFinite(v)){z[i]=v;if(df[i]>2.5)values.push(v)}
  }
  if(values.length<14)return {z:new Float32Array(w*h),ok:false};
  values.sort((a,b)=>a-b);
  const at=t=>values[Math.floor(t*(values.length-1))];
  const scale=Math.max(at(.96)-at(.04),Math.abs(at(.5))*.085,.005);
  const middle=at(.5);
  for(let i=0;i<z.length;i++)if(body[i]){
   z[i]=clamp((z[i]-middle)/scale,-.88,.80)*ease(.1,3.6,df[i])
  }
  const fine=smooth(z,w,h,2),pad=Math.max(2,Math.round(box.h*.014));
  const low=smooth(smooth(fine,w,h,2,2),w,h,4,pad);
  return {z:fine,low,ok:true}
 }
 function headOf(im,g,o){
  if(o.faceMode==='off'||(!im.face&&o.faceMode==='auto'))return null;
  const guide=im.face||{x:.5,y:.37,span:.4,length:.2,yaw:0,tilt:0};
  const f=o.guide||guide;
  const x=(f.x*im.w-g.ox)/g.unitX,y=(f.y*im.h-g.oy)/g.unitY;
  const w=f.span*im.w/g.unitX,chin=clamp(f.length*im.h/g.unitY,.39*w,.72*w);
  if(!Number.isFinite(w)||!Number.isFinite(x)||!Number.isFinite(y)||w<7)return null;
  const yaw=clamp(f.yaw||0,-.66,.66),tilt=clamp(f.tilt||0,-.52,.52);
  const plane=sample(g.profile,g.w,g.N,x,y);
  const comic=o.faceMode==='comic'||(o.faceMode==='auto'&&guide.kind==='comic');
  return {x,y,w,chin,yaw,tilt,ca:Math.cos(tilt),sa:Math.sin(tilt),plane,comic,guide:f}
 }
 function solve(im,g,o){
  const {w,h,box,mask,body,plate,bodyEnd,baseH,frontSpan,df,profile,contact,sign}=g;
  const front=new Float32Array(w*h),rear=new Float32Array(w*h);
  const middle=new Float32Array(w*h),shade=new Float32Array(w*h);
  const reference=relative(im,g),head=headOf(im,g,o);
  const typical=Math.max(6,Math.min(box.w,box.h));
  const amp=clamp(o.depth/100,.18,1.94);
  const detail=clamp(o.detail/100,0,1.75);
  const W=head?.w||0;
  const lum=new Float32Array(w*h);
  for(let i=0;i<lum.length;i++)if(mask[i]&&!plate[i]){
   const x=clamp(Math.round(g.ox+(i%w)*g.unitX),0,im.w-1),y=clamp(Math.round(g.oy+(i/w|0)*g.unitY),0,im.h-1);
   const q=4*(y*im.w+x);lum[i]=(.275*im.rgba[q]+.59*im.rgba[q+1]+.135*im.rgba[q+2])/255
  }
  const l1=smooth(lum,w,h,2),l2=smooth(smooth(l1,w,h,2,2),w,h,3,Math.max(2,Math.round(typical*.014)));
  const globe=head?clamp(.90*head.plane,.49*W,.677*W):0;
  const maxR=typical*.41;
  for(let y=0;y<h;y++)for(let x=1;x<w-1;x++){
   const i=y*w+x;
   if(!mask[i])continue;
   if(plate[i]){
    const t=(y-bodyEnd-1)/(baseH-1);
    const r=g.rad*(.89+.044*ease(0,.13,t)+.055*ease(.71,.81,t)-.038*ease(.9,1,t));
    const rad=Math.sqrt(Math.max(.005,1-sq((x-g.padMid)/r)));
    front[i]=rad*g.rdepth*r/g.rad;
    rear[i]=-front[i];middle[i]=0;shade[i]=1;
    continue;
   }
   const d=df[i],r0=profile[i],hv=ease(.1,typical*.044,d);
   const local=Math.sqrt(Math.max(.1,d*(1.9*r0-d)));
   const round=head?.79*r0+.21*local:.65*r0+.35*local;
   const span=Math.max(3,g.right[y]-g.left[y]);
   const xs=(x-g.left[y])/span*2-1;
   const equator=Math.sqrt(Math.max(.001,1-xs*xs));
   const proportion=head?.92:.82*(.82+.18*ease(.014,.34,r0/typical));
   let radius=Math.max(.74,round*proportion);
   if(radius>maxR*.7)radius=mix(radius,maxR*.7+maxR*.3*Math.tanh((radius-maxR*.7)/(.30*maxR)),.65);
   let halfF=radius*.89,halfB=radius;
   const z=reference.z[i],residual=reference.ok?clamp(z-reference.low[i],-.39,.39):0;
   const swing=reference.ok?typical*(.145*z+.18*residual)*detail:0;
   const edge=ease(.4,5,d),safe=Math.min(1,(radius+2)/(.092*typical));
   let lift=clamp(swing,-radius*.56,radius*.62);
   let core=swing*.34*safe;
   halfF+=lift*.74;
   halfB-=lift*.13;
   let rearDepth=halfB-core;
   let facialBlend=0;
   if(head){
    const px=(x-head.x)/W,py=(y-head.y)/W;
    const X=head.ca*px+head.sa*py,Y=(-head.sa*px+head.ca*py)*(.56*W/head.chin);
    const side=head.yaw;
    const u=X-side*(.066*gauss((Y-.165)/.23)+.019);
    const a=Math.abs(u),q=Y;
    const eyes=gauss((a-.214)/.123)*gauss((q-.011)/.084);
    const region=ease(-.55,-.275,q)*ease(.624,.488,q);
    const width=.482-.126*ease(.23,.515,q)-.157*ease(.45,.607,q);
    const blend=ease(width+.155,width-.082,a)*region*ease(.25,.086,Math.max(a-.39,0))*ease(.1,Math.max(1.7,W*.095),d);
    const forehead=gauss((q+.205)/.19);
    const dome=Math.sqrt(Math.max(.035,1-sq((X+.14*side)/.62)-sq((q+.097)/.81)));
    const headWeight=ease(-.97,-.44,q)*ease(.72,.29,q)*ease(.87,.4,Math.abs(X))*ease(.1,.20*W,d);
    const rearRadius=Math.min(.88*W,.445*box.w);
    const cy=(box.t+head.y+head.chin*.96)*.5;
    const height=Math.max(.69*W,cy-box.t);
    const behind=Math.sqrt(Math.max(.032,1-sq((x-head.x+.33*side*W)/rearRadius)-sq((y-cy)/height)));
    halfB=mix(halfB,Math.max(halfB*.7,W*(.54*dome+.12)),headWeight*.71);
    const neckPhase=ease(.365,.714,q);
    const chest=ease(.71,1.22,q);
    const waist=clamp((head.w/Math.max(1,g.box.h)-.188)/.12);
    const narrow=waist*neckPhase;
    const neckShape=(.245+.215*chest)*W;
    halfF=mix(halfF,Math.min(halfF,neckShape*(1+.14*chest)),narrow*.73);
    halfB=mix(halfB,Math.min(halfB,(.35+.16*chest)*W),narrow*.75);
    core-=narrow*W*(.066-.041*chest)*edge;
    const backFade=ease(.785,.245,q)*ease(.04*W,.26*W,d)*ease(.96,.5,Math.abs(X+.26*side));
    rearDepth=mix(halfB-.30*core,Math.max(W*(.70*behind+.08),radius*.63),backFade*.88);
    facialBlend=blend;
    if(blend>0){
     const jaw=ease(.21,.569,q);
     const faceSlope=-.389*sq(a/.59)-.048*jaw-.093*ease(.50,.618,q);
     const temple=gauss((q+.01)/.23)*gauss((a-.43)/.095);
     const brow=gauss((q+.078+.06*a)/.048)*gauss((a-.205)/.174);
     const malar=gauss((q-.133)/.117)*gauss((a-.25)/.119);
     const centerline=side*.023*gauss((q-.20)/.15);
     const root=gauss((u-centerline)/(.055+.026*gauss((q+.08)/.098)))*gauss((q-.126)/.171);
     const tip=gauss((u-.034*side)/.075)*gauss((q-.199)/.057);
     const wing=gauss((a-.075)/.042)*gauss((q-.23)/.036);
     const baseN=gauss(a/.095)*gauss((q-.268)/.023);
     const lips=gauss(a/.15)*(.033*gauss((q-.338)/.028)+.03*gauss((q-.388)/.025)-.009*gauss((q-.36)/.014));
     const chin=gauss(a/.153)*gauss((q-.494)/.073);
     const human=head.comic?.67:.82;
     const features=.028*forehead+.037*brow-.04*eyes-.017*temple+.036*malar+(.084*root+.105*tip+.046*wing-.016*baseN)*human+(.015*gauss((q-.358)/.072)*gauss(a/.206)+lips)*human+.062*chin;
     let faceZ=globe+W*(faceSlope+features*detail-.235*side*X);
     if(reference.ok)faceZ+=W*clamp(residual*.105,-.03,.042)*detail;
     halfF=mix(halfF,Math.max(radius*.37,faceZ-core),blend);
    }
   }
   if(o.base&&y>=bodyEnd-2){
    const anchor=ease(bodyEnd-3,bodyEnd,y);
    core*=1-anchor*.75;
    halfF=Math.max(halfF,anchor*typical*.037);halfB=Math.max(halfB,anchor*typical*.037);
   }
   const thin=Math.min(1.45,typical*.0068);
   const rim=.90+.10*edge;
   const grooves=clamp(l1[i]-l2[i],-.245,.208)*typical*detail*ease(1,8,d)*(.035-.023*facialBlend);
   const zRear=head?rearDepth:halfB-core*.38;
   middle[i]=core*amp;
   front[i]=amp*(core+Math.max(thin,halfF*rim+grooves));
   rear[i]=amp*(core-Math.max(thin,(zRear+core)*rim*o.backDepth/100));
   shade[i]=clamp(.96+.04*hv+residual*.20,.73,1.05)
  }
  // Fair the geometry without dragging silhouette vertices toward the background.
  for(let pass=0;pass<3;pass++)for(const arr of [front,rear]){
   const temp=arr.slice();
   for(let i=w;i<arr.length;i++)if(body[i]&&mask[i]){
    let count=0,total=0;
    for(let j=0;j<4;j++){
     const k=i+(j===0?-1:j===1?1:j===2?-w:w);
     if(body[k]&&mask[k]){total+=temp[k];count++}
    }
    if(count)arr[i]=mix(temp[i],total/count,.52)
   }
  }
  const mean=smooth(middle,w,h,5);
  for(let i=0;i<mean.length;i++)if(mask[i]&&!plate[i]){
   const delta=mean[i]-middle[i];
   middle[i]=mean[i];front[i]+=delta;rear[i]+=delta
  }
  return {front,rear,middle,shade,head}
 }

 function palette(im,g,s,back,options){
  const {w,h,mask,body,plate,box,unitX,unitY,ox,oy,left,right,bodyEnd,baseH,df}=g;
  const n=mask.length,F=new Uint8ClampedArray(n*4),B=new Uint8ClampedArray(n*4);
  const {head}=s;
  const clampByte=v=>Math.round(clamp(v,0,255));
  function copyRGB(p,a,k){a[k]=p[0];a[k+1]=p[1];a[k+2]=p[2];a[k+3]=255}
  const colors=(image,u,v)=>{
   const j=4*(clamp(Math.round(v),0,image.h-1)*image.w+clamp(Math.round(u),0,image.w-1));
   return [image.rgba[j],image.rgba[j+1],image.rgba[j+2]]
  };
  function imprint(i){
   const x=i%w,y=i/w|0;
   let best=i;
   if(df[i]<2.8){
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
     const k=i+dy*w+dx;
     if(body[k]&&df[k]>.32*Math.hypot(dx,dy)+df[best])best=k
    }
   }
   return colors(im,ox+unitX*(best%w),oy+unitY*(best/w|0))
  }
  const interior=new Uint8ClampedArray(n);
  for(let i=0;i<n;i++)if(mask[i]){
   const y=i/w|0,k=i*4;
   if(plate[i]){
    const t=(y-bodyEnd-1)/Math.max(1,baseH-1);
    const col=t>.58&&t<.74?[196,164,103]:t<.18?[44,64,61]:t>.77?[19,30,34]:[26,43,46];
    copyRGB(col,F,k);copyRGB(col,B,k)
   }else{
    copyRGB(imprint(i),F,k);
    interior[i]=255*ease(1.3,3.2,df[i]);
   }
  }
  // The automatic rear inherits the colours of the surrounding material.
  // Never project the front eye and mouth image onto the back of the head.
  const tone=(a,b,c,d,fallback)=>{
   const bins=new Map();
   for(let y=Math.max(0,Math.floor(c));y<=Math.min(h-1,d);y++)for(let x=Math.max(0,Math.floor(a));x<=Math.min(w-1,b);x++){
    const i=y*w+x;if(df[i]<1.35||!body[i])continue;
    const k=4*i,r=F[k],g=F[k+1],b=F[k+2],key=(r>>5)*64+(g>>5)*8+(b>>5);
    let row=bins.get(key);if(!row){row=[0,0,0,0];bins.set(key,row)}
    row[0]++;row[1]+=r;row[2]+=g;row[3]+=b
   }
   let count=0,col=fallback;
   for(const b of bins.values())if(b[0]>count){count=b[0];col=[b[1]/count,b[2]/count,b[3]/count]}
   return col;
  };
  const mainTone=tone(box.l,box.r,box.t,bodyEnd,[110,109,108]);
  // Estimate broad material regions in two dimensions, not just row colours.
  // This allows a differently coloured wing, tail or sleeve to wrap around.
  const step=Math.max(4,Math.round(Math.min(box.w,box.h)*.059));
  const cols=Math.ceil(w/step)+1,rows=Math.ceil(h/step)+1;
  const localTone=Array.from({length:3},()=>new Float32Array(cols*rows));
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const x=step*c,y=step*r,pad=step*1.64;
   const value=tone(x-pad,x+pad,y-pad,y+pad,mainTone);
   for(let j=0;j<3;j++)localTone[j][r*cols+c]=value[j]
  }
  const skull=head?tone(head.x-.68*head.w,head.x+.68*head.w,box.t+box.h*.05,head.y-.235*head.w,mainTone):mainTone;
  const jacket=tone(box.l,box.r,box.t+.77*box.h,bodyEnd,mainTone);
  const sideInk=im.lightGround!==undefined?im.lightGround:im.bg?.brightness>214;
  const defaultRows=new Float32Array(h*3);
  for(let y=box.t;y<=bodyEnd;y++){
   const col=tone(box.l,box.r,y-3,y+3,mainTone);
   for(let k=0;k<3;k++)defaultRows[y*3+k]=col[k]
  }
  for(let i=0;i<3;i++){
   const a=defaultRows.slice();for(let y=box.t;y<=bodyEnd;y++)for(let c=0;c<3;c++){
    defaultRows[3*y+c]=.5*a[3*y+c]+.25*(a[Math.min(bodyEnd,y+2)*3+c]+a[Math.max(box.t,y-2)*3+c])
   }
  }
  let aligned=null;
  if(back){
   const bm=main(back.mask,back.w,back.h).out,b=bounds(bm,back.w,back.h);
   if(b&&b.n>60){
    const r=lines(bm,back.w,back.h);
    aligned=(x,y)=>{
     const t=clamp((y-box.t)/Math.max(1,box.h-1));
     const v=clamp(Math.round(b.t+t*(b.h-1)),b.t,b.b);
     const u=clamp(1-(x-box.l)/Math.max(1,box.w-1));
     let j=Math.round(mix(b.l,b.r,u));
     if(!bm[v*back.w+j]){
      let found=false;
      for(let k=1;k<b.w*.039;k++){
       if(j+k<=r.right[v]&&bm[v*back.w+j+k]){j+=k;found=true;break}
       if(j-k>=r.left[v]&&bm[v*back.w+j-k]){j-=k;found=true;break}
      }
      if(!found)return null
     }
     return colors(back,j,v)
    }
   }
  }
  for(let i=0;i<n;i++)if(body[i]&&mask[i]&&!plate[i]){
   const x=i%w,y=i/w|0,k=4*i;
   const direct=aligned&&aligned(x,y);
   const u=clamp((x-left[y])/Math.max(1,right[y]-left[y]));
   const dist=df[i];
   const a=2*Math.min(u,1-u);
   const edge=dist<4?ease(.6,4.4,dist):1;
   const cover=head?ease(head.y+head.chin*1.03,head.y+head.chin*.54,y)*ease(box.t,box.t+9,y):0;
   const hairY=head?mix(box.t+5,Math.max(box.t+7,head.y-.24*head.w),clamp((y-box.t)/(head.y+.64*head.chin-box.t))):y;
   const phase=(u-.5)*(1.4+.21*Math.sin(y*.023))+Math.sin(y*.034+u*4)*.036;
   const ripple=cover*(.024*Math.sin(41*phase+4*Math.sin(10*phase+y*.024))+.014*Math.sin(93*phase+.15*y));
   const sy=clamp(Math.round(hairY+cover*3.4*Math.cos(5*u)),box.t,box.b);
   let src=mix(left[sy],right[sy],clamp(u*.86+.07));
   if(!head||cover<.25)src=mix(left[sy],right[sy],u<.5?.04+u*.115:.96-(1-u)*.115);
   const sid=sy*w+clamp(Math.round(src),0,w-1);
   for(let c=0;c<3;c++){
    const mass=head?ease(head.y-.42*head.w,head.y+.36*head.w,y)*ease(.92,.42,head.w/box.h):0;
    const local=sample(localTone[c],cols,rows,x/step,y/step);
    const lateral=ease(.19,.409,Math.abs((x-box.l)/box.w-.5));
    const dim=localTone[0][Math.round(y/step)*cols+Math.round(x/step)]<117&&defaultRows[y*3]>161;
    const extend=head?.068:(.05+.88*lateral)*(dim?.12:1);
    const coverColour=mix(mix(defaultRows[y*3+c],local,extend),jacket[c],mass*.85);
    const base=mix(coverColour,skull[c],cover);
    const agrees=body[sid]&&df[sid]>1.8&&(!head||cover<.12||
     Math.hypot(F[sid*4]-skull[0],F[sid*4+1]-skull[1],F[sid*4+2]-skull[2])<107);
    const pigment=agrees?F[sid*4+c]:base;
    const value=base+clamp(pigment-base,-44,44)*(.096+.36*cover)+ripple*(base+42);
    const backColor=direct?direct[c]:value;
    const nearEdge=ease(Math.max(5,box.w*(head?.038:.028)),.2,dist);
    const tint=direct?backColor:mix(base,backColor,.65);
    const rearFill=mix(F[k+c],tint,clamp(nearEdge*(direct?.52:.72)));
    B[k+c]=mix(rearFill,backColor,edge);
    F[k+c]=rearFill;
   }
   const margin=sideInk?Math.max(3.4,box.w*.016):Math.max(3.1,box.w*.013);
   interior[i]*=ease(.8,margin,dist);
   if(sideInk&&dist<box.w*.056&&Math.min(F[k],F[k+1],F[k+2])>196){
    interior[i]*=.12;
    for(let c=0;c<3;c++)F[k+c]=mix(F[k+c],B[k+c],.8)
   }
   B[k+3]=255
  }
  if(!aligned){
   for(let pass=0;pass<3;pass++){
    const a=B.slice();
    for(let i=w;i<n-w;i++)if(body[i]&&mask[i]&&!plate[i]){
     const k=i*4;
     for(let c=0;c<3;c++){
      let total=a[k+c]*3,count=3;
      for(const j of [i-1,i+1,i-w,i+w])if(body[j]){total+=a[4*j+c];count++}
      B[k+c]=total/count
     }
    }
   }
  }
  // Extend both colours underneath the cutout up to the UV border.
  let len=0,read=0;const q=new Int32Array(n),used=new Uint8Array(mask);
  for(let i=0;i<n;i++)if(mask[i])q[len++]=i;
  while(read<len){
   const j=q[read++],k=4*j;
   for(const t of [j-w,j+w,j-1,j+1]){
    if(t<0||t>=n||used[t]||Math.abs(j%w-t%w)>1)continue;
    used[t]=1;q[len++]=t;
    for(let c=0;c<4;c++){F[4*t+c]=F[k+c];B[4*t+c]=B[k+c]}
   }
  }
  return {F,B,interior,rearMapped:!!aligned}
 }

 function triangles(im,g,s,p,o){
  const {mask,w,h,sign,plate,box}=g,N=mask.length;
  const count0=Masks.area(mask),capacity=2*count0+4*N;
  const points=new Float32Array(3*capacity),tints=new Uint8Array(capacity*3);
  const coords=new Float32Array(2*capacity),shadow=new Uint8Array(capacity);
  const tops=new Int32Array(N),bottoms=new Int32Array(N),edgeIDs=new Int32Array(4*N).fill(-1);
  const triangles=new Uint32Array(24*Math.max(count0,1000)+12*w),faces=new Uint8Array(triangles.length/3);
  let nv=0,nt=0;
  const add=(x,y,z,ix,side)=>{
   const v=nv++;
   points[v*3]=x;points[v*3+1]=-y;points[v*3+2]=z;
   coords[v*2]=(x+.5)/w;coords[v*2+1]=(y+.5)/h;
   const col=side?p.B:p.F;
   shadow[v]=clamp(Math.round(s.shade[ix]*242),0,255);
   for(let k=0;k<3;k++)tints[3*v+k]=col[ix*4+k];
   return v;
  }
  for(let i=0;i<N;i++)if(mask[i]){
   const x=i%w,y=i/w|0;
   tops[i]=add(x,y,s.front[i],i,0);bottoms[i]=add(x,y,s.rear[i],i,1)
  }
  const edge=(a,b)=>{
   if(a>b){let t=a;a=b;b=t}
   const key=a*4+(b-a===1?0:b-a===w?1:b-a===w-1?2:3);
   if(edgeIDs[key]!==-1)return edgeIDs[key];
   const t=clamp(sign[a]/(sign[a]-sign[b]),.145,.855),hit=mask[a]?a:b;
   const x=mix(a%w,b%w,t),y=mix(a/w|0,b/w|0,t);
   return edgeIDs[key]=add(x,y,s.middle[hit],hit,0)
  }
  const face=(a,b,c,side)=>{
   if(a===b||b===c||a===c)return;
   const i=nt*3;
   triangles[i]=a;triangles[i+1]=b;triangles[i+2]=c;faces[nt++]=side
  };
  const both=(a,b,c)=>{face(tops[a],tops[b],tops[c],0);face(bottoms[c],bottoms[b],bottoms[a],1)};
  const one=(a,b,c)=>{
   const ab=edge(a,b),ac=edge(a,c);
   face(tops[a],ab,ac,0);face(bottoms[a],ac,ab,1);
  };
  const two=(a,b,c)=>{
   const bc=edge(b,c),ac=edge(a,c);
   face(tops[a],tops[b],bc,0);face(tops[a],bc,ac,0);
   face(bottoms[a],bc,bottoms[b],1);face(bottoms[a],ac,bc,1)
  };
  const clip=(a,b,c)=>{
   switch((mask[a]?1:0)|(mask[b]?2:0)|(mask[c]?4:0)){
    case 7:both(a,b,c);break;
    case 1:one(a,b,c);break;case 2:one(b,c,a);break;case 4:one(c,a,b);break;
    case 3:two(a,b,c);break;case 5:two(c,a,b);break;case 6:two(b,c,a);break;
   }
  };
  for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
   const a=y*w+x,b=a+1,c=a+w,d=c+1;
   if(!(mask[a]||mask[b]||mask[c]||mask[d]))continue;
   const main=(!!mask[a]&&!!mask[d]&&!mask[b]&&!mask[c])||
    (!(!mask[a]&&!mask[d]&&mask[b]&&mask[c])&&((x^y)&1));
   if(main){clip(a,c,d);clip(a,d,b)}else{clip(a,c,b);clip(b,c,d)}
  }
  const capStart=nt;
  if(g.cap){
   for(let a=N-w;a<N-1;a++){
    const b=a+1;if(!mask[a]&&!mask[b])continue;
    const l=mask[a]?tops[a]:edge(a,b),r=mask[b]?tops[b]:edge(a,b);
    const l2=mask[a]?bottoms[a]:l,r2=mask[b]?bottoms[b]:r;
    face(l,l2,r,2);face(r,l2,r2,2)
   }
  }
  if(nv>=capacity||3*nt>triangles.length||nt<48)throw Error('윤곽이 너무 복잡합니다. 배경을 정리하거나 해상도를 낮춰 주세요.');
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity,minZ=Infinity,maxZ=-Infinity;
  for(let i=0;i<nv;i++){
   const q=i*3;
   if(!Number.isFinite(points[q]+points[q+1]+points[q+2]))throw Error('표면을 계산하지 못했습니다. 다른 이미지를 골라 주세요.');
   minX=Math.min(minX,points[q]);maxX=Math.max(maxX,points[q]);
   minY=Math.min(minY,points[q+1]);maxY=Math.max(maxY,points[q+1]);
   minZ=Math.min(minZ,points[q+2]);maxZ=Math.max(maxZ,points[q+2]);
  }
  const scale=o.height/(maxY-minY),cx=(maxX+minX)*.5,cz=(maxZ+minZ)*.5;
  for(let i=0;i<nv;i++){
   points[3*i]=(points[3*i]-cx)*scale;
   points[3*i+1]=(points[3*i+1]-minY)*scale;
   points[3*i+2]=(points[3*i+2]-cz)*scale
  }
  const normals=new Float32Array(3*nv),tri=triangles.slice(0,nt*3);
  let volume=0,area=0,bottom=0;
  for(let i=0;i<tri.length;i+=3){
   const a=tri[i]*3,b=tri[i+1]*3,c=tri[i+2]*3,
    dx=points[b]-points[a],dy=points[b+1]-points[a+1],dz=points[b+2]-points[a+2],
    ex=points[c]-points[a],ey=points[c+1]-points[a+1],ez=points[c+2]-points[a+2];
   const x=dy*ez-dz*ey,y=dz*ex-dx*ez,z=dx*ey-dy*ex;
   const m=Math.sqrt(x*x+y*y+z*z);
   if(m<=1e-12)throw Error('경계가 너무 얇습니다. 가는 부분 연결을 켜 보세요.');
   area+=m*.5;volume+=(x*points[a]+y*points[a+1]+z*points[a+2])/6;
   if(i>=3*capStart)bottom+=m*.5;
   for(let v=0;v<3;v++){
    const k=tri[i+v]*3;normals[k]+=x;normals[k+1]+=y;normals[k+2]+=z
   }
  }
  if(volume<=0)throw Error('입체 부피를 확인할 수 없습니다. 배경을 다시 선택하세요.');
  const sums=new Float32Array(normals.length);
  for(let it=0;it<3;it++){
   for(let i=0;i<normals.length;i+=3){
    const mag=Math.max(.00000001,Math.hypot(normals[i],normals[i+1],normals[i+2]));
    normals[i]/=mag;normals[i+1]/=mag;normals[i+2]/=mag
   }
   if(it===2)break;
   sums.fill(0);
   for(let i=0;i<tri.length;i+=3)for(let j=0;j<3;j++){
    const a=3*tri[i+j],b=3*tri[i+(j+1)%3];
    for(let k=0;k<3;k++)sums[a+k]+=normals[b+k];
   }
   for(let i=0;i<normals.length;i++)normals[i]=normals[i]*3.2+sums[i];
  }
  const info={vertices:nv,triangles:nt,volume,area,bottom,dimensions:[(maxX-minX)*scale,o.height,(maxZ-minZ)*scale],
   lost:g.lost,activeFace:!!s.head,back:p.rearMapped};
  return {points:points.slice(0,3*nv),colors:tints.slice(0,3*nv),uv:coords.slice(0,2*nv),normals,tri,faces:faces.slice(0,nt),shadow:shadow.slice(0,nv),info,fit:{cz,scale}}
 }
 function profileFit(g,s,side,o,paint){
  if(!side)return;
  const bm=main(side.mask,side.w,side.h).out,bb=bounds(bm,side.w,side.h);
  if(!bb||bb.w<6||bb.h<6||bb.n<60)throw Error('옆모습의 범위가 너무 작습니다. 배경을 조정해 주세요.');
  const {w,h,mask,box,plate,df}=g;
  const D=Math.min(box.w,box.h),zScale=o.depth/100;
  const origin=(bb.r+bb.l)*.5,unit=clamp(box.h/bb.h,box.w*.28/bb.w,box.w*1.25/bb.w);
  const vOf=y=>clamp(Math.round(bb.t+(y-box.t)*(bb.h-1)/Math.max(1,box.h-1)),bb.t,bb.b);
  // Use the thick core of the silhouette for proportions. A single wisp
  // crossing the forehead must not move a whole horizontal slice of the face.
  const dist=runDistance(bm,side.w,side.h),rad=clamp(Math.round(bb.h*.018),1,10);
  const weights=new Float32Array(h),front=new Float32Array(h),rear=new Float32Array(h);
  const measure=new Float32Array(h),offset=new Float32Array(h);
  for(let y=box.t;y<=box.b;y++){
   let a=Infinity,b=-Infinity;
   const v=vOf(y);
   for(let x=bb.l;x<=bb.r;x++)if(dist[v*side.w+x]>rad){a=Math.min(a,x);b=x}
   if(b-a<3)continue;
   front[y]=(origin-a+rad)*unit;rear[y]=(origin-b-rad)*unit;
   const lo=g.left[y],hi=g.right[y];
   let bottom=Infinity,top=-Infinity;
   for(let i=y*w+lo;i<=y*w+hi;i++)if(mask[i]){
    bottom=Math.min(bottom,s.rear[i]);top=Math.max(top,s.front[i])
   }
   const span=(top-bottom)/zScale,depth=front[y]-rear[y];
   if(span<4||depth<4)continue;
   const scale=clamp(depth/span,.65,1.36);
   weights[y]=ease(.09,.36,span/D)*ease(.09,.36,depth/D);
   measure[y]=scale;
   offset[y]=clamp(.5*(front[y]+rear[y]-(top+bottom)*scale/zScale),-.18*D,.18*D)
  }
  // A smooth, low-frequency affine fit preserves the original eye sockets,
  // nose, mouth and chin rather than imprinting the side outline across them.
  const spread=clamp(.085*box.h,4,35);
  for(let y=box.t;y<=box.b;y++){
   let sw=.05,sc=.05,tr=0;
   for(let j=Math.max(box.t,Math.floor(y-3*spread));j<=Math.min(box.b,y+3*spread);j++){
    const k=weights[j]*gauss((y-j)/(spread*1.3));
    sw+=k;sc+=k*measure[j];tr+=k*offset[j]
   }
   sc/=sw;tr/=sw;
   const lo=g.left[y],hi=g.right[y],v=vOf(y),a=(sc-1)*.77+1,b=tr*zScale*.79;
   const target=z=>z*a+b;
   for(let x=lo;x<=hi;x++){
    const i=y*w+x;if(!mask[i]||plate[i])continue;
    s.front[i]=target(s.front[i]);s.rear[i]=target(s.rear[i]);s.middle[i]=target(s.middle[i]);
   }
  }
  s.side=true;s.projection={bm,vOf,origin,unit}
 }
 // Additional texture charts unwrap the near-vertical bands at the left and
 // right of the model. A front projection alone spends almost zero pixels on
 // these bands and stretches tiny errors into long horizontal stripes.
 function sideCharts(mesh,g,s,paint,side,o){
  const {tri,points,uv,faces,normals,colors,fit}=mesh;
  const {w,h,body,box,bodyEnd,mask}=g,n=w*h;
  const width=Math.min(box.w,box.h)*o.depth*.01;
  if(width<7)return;
  const proj=s.projection;
  const zWidth=Math.max(12,width*.80);
  const qZ=z=>.5-z/zWidth;
  const S=[new Uint8ClampedArray(n*4),new Uint8ClampedArray(n*4)];
  const U=new Float32Array(mesh.info.vertices),eligible=new Int8Array(U.length);
  const wide=!!proj;
  const limit=wide?.315:.175;
  for(let j=0;j<U.length;j++){
   const nr=3*j,d=points[nr+2]/fit.scale+fit.cz;
   const y=uv[2*j+1]*h-.5,x=uv[2*j]*w-.5;
   const u=U[j]=qZ(d);
   const center=(box.r+box.l)*.5;
   const outer=Math.abs(x-center)/box.w,ab=Math.abs(d)/width;
   const faceZone=s.head&&Math.abs(y-s.head.y)<s.head.w*.59&&Math.abs(x-s.head.x)<s.head.w*.57;
   if(y>bodyEnd+.48||u<.025||u>.975||outer<.073||faceZone&&d>width*.12)continue;
   if(ab>limit||outer<.18&&ab>.136)continue;
   const dir=x>center?1:-1;
   const facing=dir*normals[nr];
   if(wide){
    if(facing<-.23&&ab>.047||Math.abs(normals[nr+2])>.885&&ab>.185)continue;
   }else if(facing<.15||Math.abs(normals[nr+2])>.56||Math.abs(normals[nr+1])>.73||ab>.087&&facing<.48)continue;
   eligible[j]=dir;
  }
  let active=0;
  for(let t=0;t<faces.length;t++)if(faces[t]<2){
   const i=3*t,a=eligible[tri[i]],b=eligible[tri[i+1]],c=eligible[tri[i+2]];
   if(a!==0&&b===a&&c===a){faces[t]=a>0?3:4;active++}
  }
  if(!active)return;
  for(let sign=0;sign<2;sign++){
   const dir=sign?-1:1,layer=S[sign],reach=new Float32Array(n).fill(-1);
   const known=new Float32Array(n),chan=Array.from({length:3},()=>new Float32Array(n));
   const mid=(box.l+box.r)*.5;
   for(let y=box.t;y<=bodyEnd;y++){
    // The furthest x hit at each (height,depth) is visible from the side.
    const l=y*w;
    function segment(x1,x2,z1,z2,c1,c2,a){
     const u1=qZ(z1)*w-.5,u2=qZ(z2)*w-.5;
     const lo=Math.max(0,Math.ceil(Math.min(u1,u2)-.33));
     const hi=Math.min(w-1,Math.floor(Math.max(u1,u2)+.33));
     for(let j=lo;j<=hi;j++){
      const t=Math.abs(u2-u1)>.001?clamp((j-u1)/(u2-u1)):0;
      const at=(mix(x1,x2,t)-mid)*dir,k=l+j;
      if(at<=reach[k])continue;
      reach[k]=at;known[k]=1;
      for(let c=0;c<3;c++)chan[c][k]=mix(a[c1+c],a[c2+c],t)
     }
    }
    for(let x=g.left[y];x<=g.right[y];x++){
     const i=l+x;
     if(!mask[i]||(x-mid)*dir<-1)continue;
     for(let f=0;f<2;f++){
      const z=f?s.rear:s.front,a=f?paint.B:paint.F;
      if(body[i+1])segment(x,x+1,z[i],z[i+1],4*i,4*(i+1),a);
      if(!body[i+dir])segment(x,x+.5*dir,z[i],s.middle[i],4*i,4*i,a);
     }
    }
   }
   // Normalized convolution bleeds material locally into the UV padding. Use
   // a wider filter in the seam itself where the projected pixel footprint grows.
   const step=Math.max(1,Math.round(box.h*(wide?.009:.012)));
   const blurred=a=>smooth(smooth(a,w,h,3),w,h,4,step);
   const den=blurred(known),rgb=chan.map(blurred);
   for(let y=0;y<h;y++){
    const v=proj?proj.vOf(y):0;
    for(let x=0;x<w;x++){
     const i=y*w+x,k=i*4,z=(.5-(x+.5)/w)*zWidth,ab=Math.abs(z/width);
     const soften=ease(limit+.042,.009,ab);
     const q=den[i];
     const edge=clamp(Math.max(0,reach[i])/box.w);
     const u=proj?clamp(Math.round(proj.origin-z/(proj.unit*o.depth*.01)),0,side.w-1):0;
     const src=proj?v*side.w+u:0,visible=!!proj&&proj.bm[src]&&side.rgba[4*src+3]>140;
     const luma=visible?side.rgba[4*src]-side.rgba[4*src+1]:0;
     const cols=new Float32Array(3);
     for(let c=0;c<3;c++){
      const base=q>1e-6?rgb[c][i]/q:chan[c][i];
      cols[c]=known[i]?mix(chan[c][i],base,soften*.95):base
     }
     let fade=0;
     if(visible){
      fade=ease(limit-.001,.155,ab)*ease(.05,.215,edge);
      const skin=s.head&&y<s.head.y+s.head.chin*1.55&&y>s.head.y-.63*s.head.w&&luma>11;
      if(skin&&cols[0]-cols[1]<12)fade=.14*fade;
      if(den[i]<.075)fade=1
     }
     for(let c=0;c<3;c++)layer[k+c]=visible?mix(cols[c],side.rgba[src*4+c],fade):cols[c];
     layer[k+3]=q>1e-4||visible?255:0
    }
   }
   const queue=new Int32Array(n);let end=0,pos=0;
   for(let i=0;i<n;i++)if(layer[i*4+3])queue[end++]=i;
   while(pos<end){
    const i=queue[pos++];
    for(const j of [i-w,i+w,i-1,i+1]){
     if(j<0||j>=n||layer[4*j+3]||Math.abs(i%w-j%w)>1)continue;
     for(let c=0;c<4;c++)layer[4*j+c]=layer[4*i+c];
     queue[end++]=j
    }
   }
  }
  // The print mesh shares the same samples, even though its vertices stay welded.
  if(proj)for(let i=0;i<n;i++)if(body[i]&&mask[i]){
   const xx=i%w;
   const edge=Math.abs((xx-box.l)/box.w-.5);
   if(edge<.16)continue;
   const layer=S[xx>(box.l+box.r)*.5?0:1];
   for(let f=0;f<=1;f++){
    const z=f?s.rear[i]:s.front[i],u=qZ(z);
    const amount=ease(.18,.398,edge)*ease(.33,.098,Math.abs(z)/width)*ease(box.w*.12,0,g.df[i]);
    if(u<=0||u>=1||amount<=0)continue;
    const target=f?paint.B:paint.F,ix=4*((i/w|0)*w+Math.floor(u*w));
    for(let c=0;c<3;c++)target[4*i+c]=mix(target[4*i+c],layer[ix+c],amount);
    if(!f)paint.interior[i]*=1-amount
   }
  }
  for(let i=0;i<U.length;i++)if(eligible[i]){
   const layer=S[eligible[i]>0?0:1];
   const x=clamp(Math.floor(U[i]*w),0,w-1),y=clamp(Math.floor(uv[2*i+1]*h),0,h-1);
   for(let c=0;c<3;c++)colors[3*i+c]=layer[4*(x+w*y)+c]
  }
  mesh.sideU=U;paint.right=S[0];paint.left=S[1]
 }
 function build(im,back,o,side=null){
  if(!im||!im.mask||!im.mask.length)throw Error('먼저 앞모습을 선택해 주세요.');
  const g=shapeGrid(im,o),s=solve(im,g,o);
  const paint=palette(im,g,s,back,o);
  profileFit(g,s,side,o,paint);
  const mesh=triangles(im,g,s,paint,o);
  sideCharts(mesh,g,s,paint,side,o);
  mesh.info.side=!!s.side;
  mesh.map={w:g.w,h:g.h,ox:g.ox,oy:g.oy,ux:g.unitX,uy:g.unitY,F:paint.F,B:paint.B,inner:paint.interior,left:paint.left,right:paint.right};
  return mesh
 }
 return {build}
})();
