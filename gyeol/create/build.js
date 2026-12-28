'use strict';
importScripts('mask.js','volume.js','stream.js','lib/fflate.js','output.js');
let current=null,render=null,version=0;
self.onmessage=e=>{
 const {job,op,source,back,side,options,format,png}=e.data;
 try{
  if(op==='build'){
   const m=Sculpt.build(source,back,options,side);
   Object.assign(m.info,Output.check(m));
   const r=renderData(m);
   current=m;render=r;version=job;
   const {map,info}=m;
   delete m.map;
   postMessage({job,op,info,map,stream:r},[map.F.buffer,map.B.buffer,map.inner.buffer,map.left?.buffer,map.right?.buffer].filter(Boolean))
  }else{
   if(!current||version!==job)throw Error('다시 만든 뒤 저장해 주세요.');
   let blob;
   if(format==='glb')blob=Output.glb(render,png);
   else if(format==='stl')blob=Output.stl(current);
   else if(format==='3mf'||format==='color')blob=Output.threeMF(current,format==='color');
   else throw Error('파일 형식을 확인하세요.');
   postMessage({job,op,format,blob})
  }
 }catch(error){
  postMessage({job,op,error:error.message||'처리를 마치지 못했습니다.'})
 }
};
