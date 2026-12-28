'use strict';
/** Source matte in analysis-pixel coordinates. All colour decisions are local. */
const Masks=(()=>{
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
 const ease=(a,b,x)=>{const q=clamp((x-a)/(b-a));return q*q*(3-2*q)};
 function quantile(a,q){
  if(!a.length)return 0;
  a.sort((a,b)=>a-b);return a[Math.floor((a.length-1)*q)]
 }
 function area(m){let a=0;for(const v of m)if(v>=128)a++;return a}
 function bounds(mask,w,h){
  let l=w,t=h,r=-1,b=-1,n=0;
  for(let i=0;i<mask.length;i++)if(mask[i]>=128){
   let x=i%w,y=i/w|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);n++
  }
  return n?{l,t,r,b,w:r-l+1,h:b-t+1,n}:null
 }
 function main(mask,w,h){
  const N=w*h,queue=new Int32Array(N),hits=new Int32Array(N);
  let best=0,peak=-1,id=0,sum=0,peakSize=0;
  for(let i=0;i<N;i++)if(mask[i]>=128&&!hits[i]){
   id++;let head=0,end=0;xadd(i);
   function xadd(k){if(!hits[k]&&mask[k]>=128){queue[end++]=k;hits[k]=id}}
   let x=0,y=0;
   while(head<end){
    const k=queue[head++],j=k%w;x+=j;y+=k/w|0;
    if(j>0)xadd(k-1);if(j+1<w)xadd(k+1);
    if(k>=w)xadd(k-w);if(k<N-w)xadd(k+w)
   }
   sum+=end;
   const score=end*(1-.55*Math.hypot(x/end/w-.5,y/end/h-.5));
   if(score>peak){peak=score;peakSize=end;best=id}
  }
  const out=new Uint8Array(N);
  for(let i=0;i<N;i++)if(hits[i]===best&&best)out[i]=255;
  return {out,lost:1-peakSize/Math.max(sum,1),count:id}
 }
 function flood(w,h,test){
  const N=w*h,q=new Int32Array(N),seen=new Uint8Array(N);let a=0,b=0;
  const push=n=>{if(!seen[n]&&test(n)){q[b++]=n;seen[n]=1}};
  for(let x=0;x<w;x++){push(x);push(N-w+x)}
  for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
  while(a<b){const i=q[a++],x=i%w;
   if(x)push(i-1);if(x+1<w)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)
  }
  return seen
 }
 function background(im){
  const {w,h,rgba:a}=im,S=w*h;
  const edge=[],hist=new Int32Array(4096);
  const key=p=>(a[p]>>4)<<8|(a[p+1]>>4)<<4|a[p+2]>>4;
  for(let i=0;i<S;i++){
   const x=i%w;
   if(x<3||x>=w-3||i<w*3||i>=S-w*3){edge.push(i);hist[key(i*4)]++}
  }
  let common=0;
  for(let j=1;j<4096;j++)if(hist[j]>hist[common])common=j;
  let r=0,g=0,b=0,n=0;
  for(const i of edge){const p=i*4;if(key(p)===common){r+=a[p];g+=a[p+1];b+=a[p+2];n++}}
  r/=n;g/=n;b/=n;
  const diff=new Float32Array(S);
  for(let i=0;i<S;i++){const p=i*4;diff[i]=Math.sqrt(.31*(a[p]-r)**2+.48*(a[p+1]-g)**2+.21*(a[p+2]-b)**2)}
  const same=edge.reduce((s,i)=>s+(diff[i]<12),0)/edge.length;
  return {same,diff,brightness:(r+g+b)/3}
 }
 function segment(im,mode='auto',threshold=0){
  const {w,h,rgba,depth,matte}=im,N=w*h;
  const out=new Uint8Array(N),t=clamp(threshold/100,-1,1);
  if(mode==='all')return out.fill(255);
  if(mode==='alpha'||(im.alpha&&mode==='auto')){
   for(let i=0;i<N;i++)out[i]=rgba[4*i+3]>clamp(75+t*150,1,254)?255:0;return out
  }
  const bg=im.bg||(im.bg=background(im)),{diff,same}=bg;
  const matteValid=matte&&matte.length===N;
  const useMatte=matteValid&&mode!=='color'&&mode!=='depth';
  const mcut=clamp(.40+t*.45,.025,.968);
  if(mode==='person'&&matteValid){for(let i=0;i<N;i++)out[i]=matte[i]>=mcut?255:0;return out}
  const colorCut=clamp((same>.61?25:same>.35?30:39)+t*42,3,116);
  const bgArea=flood(w,h,i=>diff[i]<colorCut);
  let depOK=false,cut=0,range=0,mratio=0;
  if(matteValid){for(let i=0;i<N;i++)mratio+=matte[i]>.5?1:0;mratio/=N}
  if(depth){
   const fg=[],back=[],mid=[];
   for(let i=0;i<N;i+=3){
    const x=(i%w+.5)/w,y=(i/w|0)/h,v=depth[i];if(!Number.isFinite(v))continue;
    if(x<.035||x>.965||y<.035||((x<.04||x>.96)&&y>.95))back.push(v);
    if(useMatte&&matte[i]>.90)fg.push(v);
    if(Math.abs(x-.5)<.16&&Math.abs(y-.45)<.27)mid.push(v);
   }
   const far=quantile(back,.38),near=quantile(fg.length>150?fg:mid,.55);
   range=near-far;
   depOK=range>Math.max(.008,Math.abs(near)*.065);
   cut=far+range*clamp(.40+t*.44,.04,.96)
  }
  for(let i=0;i<N;i++){
   const c=diff[i],d=depOK?(depth[i]-cut)/range:0,m=useMatte?matte[i]:0;
   let keep=!bgArea[i];
   if(mode==='depth'&&depOK)keep=d>=0;
   else if(mode!=='color'&&same>.48&&(bg.brightness>194||!depOK&&!matteValid)){
    if(c<colorCut*.68&&!bgArea[i]&&depOK&&d<.085)keep=false;
    if(depOK&&c>colorCut*.76&&d>.12&&m>.68)keep=true;
   }else if(mode!=='color'&&depOK){
    const trust=useMatte&&mratio>.035&&mratio<.96;
    keep=trust?((m>=mcut&&d>-.132)||(m>.79&&d>-.187)||(d>.035&&m>.058)||d>.115):d>=0;
    if(same>.15&&bgArea[i]&&c<colorCut*.73&&d<-.032&&m<.72)keep=false;
   }else if(mode!=='color'&&useMatte&&mratio>.025&&mratio<.98)keep=m>=mcut;
   if(rgba[4*i+3]<12)keep=false;
   out[i]=keep?255:0;
  }
  if(mode==='auto'&&useMatte&&depOK&&bg.brightness<194){
   const outside=flood(w,h,i=>!out[i]);
   for(let i=0;i<N;i++)if(!outside[i]&&!out[i]&&(matte[i]>.03||depth[i]>cut-range*.26))out[i]=255;
  }
  if(mode==='auto'&&area(out)<N*.001){
   if(useMatte&&mratio>.01)for(let i=0;i<N;i++)out[i]=matte[i]>=mcut?255:0;
   else for(let i=0;i<N;i++)out[i]=bgArea[i]?0:255;
  }
  return out
 }
 function smooth(f,w,h,count=1,step=1){
  const a=new Float32Array(f),t=new Float32Array(f.length);
  for(let k=0;k<count;k++){
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x;t[i]=.5*a[i]+.25*(a[i+Math.min(w-1-x,step)]+a[i-Math.min(x,step)])
   }
   for(let i=0;i<a.length;i++){
    a[i]=.5*t[i]+.25*(t[i<step*w?i:i-step*w]+t[i+step*w>=a.length?i:i+step*w])
   }
  }
  return a
 }
 function sample(a,w,h,x,y){
  x=clamp(x,0,w-1.00001);y=clamp(y,0,h-1.00001);
  const u=x|0,v=y|0,q=v*w+u;return mix(mix(a[q],a[q+1],x-u),mix(a[q+w],a[q+w+1],x-u),y-v)
 }
 // On a drawing the LBP detector can mistake an isolated curl for a small
 // face. Prefer a larger cheek region only if there are two distinct eyes
 // above a narrower jaw. Photographic landmarks always take precedence.
 function resolveFace(im,found){
  if(found?.kind==='portrait'||found?.kind==='comic'&&found.conf>.84)return found;
  const {w,h,rgba:p}=im,patch=new Uint8Array(w*h);
  for(let i=0;i<patch.length;i++){
   const r=p[4*i],g=p[4*i+1],b=p[4*i+2];
   if(p[4*i+3]>160&&r>106&&r>g+6&&r<g+64&&g>b+1&&g<b+63&&g>r*.69&&b>r*.48)patch[i]=255
  }
  const remnant=found&&found.conf<.755&&found.span<.20?null:found;
  const mask=main(patch,w,h).out,a=bounds(mask,w,h);
  if(!a||a.w<Math.max(28,w*.115)||a.h<a.w*.68||a.h>a.w*1.51||a.n<a.w*a.h*.22||
     a.t+.5*a.h>h*.77||a.w<(found?.span||0)*w*1.05)return remnant;
  const cx=(a.l+a.r)*.5,expected=a.b-a.w*.57;
  function eye(sign){
   const from=clamp(Math.round(cx+sign*a.w*.251),0,w-1);
   let count=0,xx=0,yy=0,bright=0;
   for(let y=Math.max(0,Math.round(expected-.18*a.w));y<Math.min(h,expected+.09*a.w);y++){
    for(let x=Math.max(0,Math.round(from-.148*a.w));x<Math.min(w,from+.15*a.w);x++){
     const k=(y*w+x)*4;
     if(p[k+3]<140)continue;
     const lum=(.27*p[k]+.60*p[k+1]+.13*p[k+2]);
     if(lum>179)bright++;
     const weight=clamp((116-lum)/74);
     count+=weight;xx+=weight*x;yy+=weight*y
    }
   }
   return count>a.w*a.w*.005&&bright>a.w*a.w*.008?[xx/count,yy/count]:null
  }
  const left=eye(-1),right=eye(1);
  if(!left||!right||Math.abs(left[1]-right[1])>.175*a.w)return remnant;
  const ex=(left[0]+right[0])*.5,ey=clamp((left[1]+right[1])*.5+.038*a.w,expected-.094*a.w,expected+.095*a.w);
  let chin=0,cheek=0;
  for(let x=a.l;x<=a.r;x++){
   if(mask[Math.round(a.b-a.w*.077)*w+x])chin++;
   if(mask[Math.round(a.b-a.w*.396)*w+x])cheek++
  }
  if(chin>cheek*.89||cheek<a.w*.32)return remnant;
  return {kind:'comic',conf:.78,x:ex/w,y:ey/h,span:a.w*1.043/w,length:(a.b-ey)/h,yaw:0,
   tilt:clamp(Math.atan2(right[1]-left[1],right[0]-left[0]),-.3,.3)}
 }
 return {ease,clamp,mix,bounds,quantile,area,background,segment,main,smooth,sample,resolveFace}
})();
