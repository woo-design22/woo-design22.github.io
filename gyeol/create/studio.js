'use strict';
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q));
const {clamp}=Masks;
const names={front:'앞모습',side:'옆모습',back:'뒷모습'};
const dims=['depth','detail','backDepth','faceX','faceY','faceW','faceH'];
const defaults={depth:100,detail:100,backDepth:100,faceX:0,faceY:0,faceW:100,faceH:100,height:150,quality:304,base:true,heal:true,faceMode:'auto'};
const slots={front:null,side:null,back:null};
const lightDevice=matchMedia('(pointer:coarse)').matches||navigator.deviceMemory<=4;
const frame=$('#view'),artwork=$('#fallback'),jobBox=$('#activity');
const press=(key,val)=>{for(const b of all('[data-'+key+']'))b.setAttribute('aria-pressed',String(b.dataset[key]===String(val)))};
function faceLabel(face){
 if(!face)return '감지된 얼굴 없음';
 return face.kind==='comic'?'만화 얼굴 감지':'얼굴 감지'
}
const scene=new Gallery.Scene(frame,s=>{
 const az=Math.round(((s.az+180)%360+360)%360-180),el=Math.round(s.el);
 $('#pose').textContent=(az===0?'정면':Math.abs(az)===180?'뒷면':(az>0?'좌 ':'우 ')+Math.abs(az)+'°')+(el?'　'+(el>0?'위 ':'아래 ')+Math.abs(el)+'°':'');
 $('#zoom').textContent=Math.round(s.zoom*100)+'%';
 press('a',el===0?Math.abs(az)===180?180:az:'');
 const shadow=$('#shadow');
 shadow.style.opacity=$('#base').checked?String(clamp(1-Math.abs(s.el)/28)):'0';
 shadow.style.top=(s.ground??92)+'%';shadow.style.left=(50+50*s.panX)+'%';
 shadow.style.width=((s.footWidth||.5)*108)+'%';
 artwork.hidden=!!s.gl&&!s.lost;
 if(!artwork.hidden&&slots.front)artwork.querySelector('img').src=slots.front.thumb
});
const modelWorker=new Worker('build.js');
let analyzer=null,active=null,waiting=[],requestNumber=0,generation=0,version=0,scheduled=0,busy=false;
let last=null,picking='front',method='detail',sample=true,edit=null,saveBusy=false;
let loadTicket=0,modelJob=0,renderPending=0,lastWarning='';
const packedData=buffer=>{
 const a=new Uint8Array(buffer);let s='';for(let i=0;i<a.length;i+=24576)s+=String.fromCharCode(...a.subarray(i,i+24576));return btoa(s)
};
const unpack=(s,bytes)=>{
 if(typeof s!=='string'||s.length>Math.ceil(bytes/3)*4+1)throw Error('분석 데이터가 올바르지 않습니다.');
 const b=atob(s);if(b.length!==bytes)throw Error('분석 데이터 크기가 다릅니다.');
 const raw=new Uint8Array(bytes);for(let i=0;i<bytes;i++)raw[i]=b.charCodeAt(i);return raw.buffer
};
function message(text='',percent=0){
 jobBox.hidden=!text;$('#progressLabel').textContent=text;
 $('#progress').style.width=(percent||28)+'%'
}
function note(text=''){$('#warning').textContent=text;$('#warning').hidden=!text}
function issue(text=''){$('#error').textContent=text;$('#error').hidden=!text}
function errorText(e){return /[가-힣]/.test(e?.message||'')?e.message:'그림을 읽을 수 없습니다. PNG, JPG 또는 WebP 파일로 다시 시도해 주세요.'}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function syncState(){
 let pending=!!(active||waiting.length||scheduled||busy||version!==generation||!last);
 $('#openSave').disabled=$('#bottomSave').disabled=pending||saveBusy;
 $('#editFront').disabled=!slots.front||!!active||!!waiting.length;
 $('#tag').textContent=sample?'예시 · 여우 탐험가':pending?'입체 계산 중':('내 캐릭터　'+last.info.dimensions[1]+' mm');
 for(const b of all('.sources button'))b.disabled=b.dataset.src!=='front'&&(!slots.front||sample);
 if(!pending){
  message();
  const im=slots.front,info=last.info;
  $('#dims').textContent=[info.dimensions[0],info.dimensions[2],info.dimensions[1]].map(n=>+(n.toFixed(1))).join(' × ')+' mm';
  const hints=[];
  if(lastWarning)hints.push(lastWarning);
  if(!sample&&Masks.area(im.mask)>im.w*im.h*.966)hints.push('배경이 많이 남았습니다. 배경 편집에서 남길 부분을 조정하세요.');
  if(info.lost>.027)hints.push('떨어진 조각을 제외했습니다. 배경 편집에서 이어 칠하면 함께 만들 수 있습니다.');
  note(hints.join(' '));
 }
 const face=slots.front?.face,fm=$('#faceMode').value;
 $('#faceState').textContent=fm==='off'?'사용 안 함':fm==='auto'?faceLabel(face):'직접 조절';
 $('#faceTweaks').hidden=fm==='off'||(!face&&fm==='auto');
 drawFaceAim();
 document.body.dataset.ready=pending?'no':'yes'
}
function refreshThumb(){
 for(const b of all('.sources button')){
  const id=b.dataset.src,im=slots[id],pic=b.querySelector('img');
  pic.hidden=!im;
  if(im){pic.src=im.thumb;b.ariaLabel=names[id]+' 편집 또는 교체'}
  else{pic.removeAttribute('src');b.ariaLabel=names[id]+' 추가'}
 }
 $('#choose span').textContent=sample?'캐릭터 이미지 넣기':'다른 캐릭터 넣기';
 $('.origin .desc').textContent=sample?'정면 그림 한 장을 넣으면 입체가 만들어집니다.':'모형을 드래그해서 돌려 보세요. 두 손가락이나 휠로 확대할 수 있습니다.';
 $('#example').disabled=sample;
 $('#refHelp').textContent=sample?'보이지 않는 부분은 추정합니다. 내 그림을 넣은 뒤 같은 자세의 옆모습과 뒷모습도 추가할 수 있습니다.':
 '코가 왼쪽을 향한 옆모습은 두께와 옆선에, 뒷모습은 색과 무늬에 반영됩니다. 없는 부분은 앞모습으로 추정합니다.';
 syncState()
}
function settings(){
 const options={};
 for(const [key,defaultValue] of Object.entries(defaults)){
  const e=$('#'+key);
  options[key]=e.type==='checkbox'?e.checked:typeof defaultValue==='number'?Number(e.value):e.value
 }
 options.height=clamp(Math.round(options.height||150),30,500);
 const f=slots.front?.face||{x:.5,y:.39,span:.44,length:.22,tilt:0,yaw:0};
 options.guide={...f,x:clamp(f.x+options.faceX*.01,.04,.96),y:clamp(f.y-options.faceY*.01,.04,.96),span:f.span*options.faceW*.01,length:f.length*options.faceH*.01};
 return options
}
function setOptions(o=defaults){
 for(const [k,v] of Object.entries(defaults)){
  const el=$('#'+k),raw=o[k]??v;
  if(el.type==='checkbox')el.checked=raw===true;
  else if(el.tagName==='SELECT')el.value=[...el.options].some(q=>q.value===String(raw))?String(raw):String(v);
  else el.value=Number.isFinite(+raw)?clamp(+raw,+el.min,+el.max):v;
 }
 rangeText()
}
function rangeText(){
 for(const key of dims)($('output[for="'+key+'"]')).textContent=$('#'+key).value+(['faceX','faceY'].includes(key)?'':'%')
}
const aim=$('#faceAim');
function drawFaceAim(){
 if(!$('#facePanel').open||$('#faceTweaks').hidden||!slots.front)return;
 const im=slots.front,f=settings().guide;
 if(aim.width!==im.w||aim.height!==im.h){aim.width=im.w;aim.height=im.h}
 const ctx=aim.getContext('2d'),k=im.h/230;
 ctx.clearRect(0,0,im.w,im.h);ctx.drawImage(im.image,0,0,im.w,im.h);
 const width=f.span*im.w,chin=clamp(f.length*im.h,.39*width,.72*width);
 ctx.save();ctx.translate(f.x*im.w,f.y*im.h);ctx.rotate(f.tilt||0);
 ctx.beginPath();ctx.ellipse(0,-.047*width,.495*width,chin+.047*width,0,0,Math.PI*2);
 ctx.moveTo(-width*.50,0);ctx.lineTo(width*.50,0);
 ctx.moveTo(0,-k*4);ctx.lineTo(0,chin);
 ctx.strokeStyle='#112620b3';ctx.lineWidth=k*2.35;ctx.stroke();
 ctx.strokeStyle='#86ffbd';ctx.lineWidth=k*.94;ctx.stroke();
 for(const y of [0,chin]){
  ctx.beginPath();ctx.arc(0,y,3.1*k,0,Math.PI*2);ctx.fillStyle='#103d30';ctx.fill();ctx.stroke()
 }
 ctx.restore()
}
$('#facePanel').addEventListener('toggle',drawFaceAim);
aim.onpointerdown=e=>{
 if(!slots.front||!e.isPrimary)return;
 const b=aim.getBoundingClientRect(),r=slots.front.face||{x:.5,y:.39};
 $('#faceX').value=((e.clientX-b.left)/b.width-r.x)*100;
 $('#faceY').value=(r.y-(e.clientY-b.top)/b.height)*100;
 rangeText();schedule(60)
};
function workerImage(im){
 if(!im)return null;
 return {w:im.w,h:im.h,rgba:im.rgba,mask:im.mask,depth:im.depth||null,face:im.face||null,lightGround:(im.bg?.brightness||0)>214}
}
function postBuild(){
 if(!slots.front)return;
 if(busy){renderPending=generation;return}
 busy=true;renderPending=0;modelJob=generation;
 if(!active)message('표면과 두께를 계산하는 중',76);
 modelWorker.postMessage({job:modelJob,op:'build',source:workerImage(slots.front),side:workerImage(slots.side),back:workerImage(slots.back),options:settings()});
 syncState()
}
function schedule(wait=0){
 if(!slots.front)return;
 generation++;clearTimeout(scheduled);renderPending=0;
 scheduled=setTimeout(()=>{scheduled=0;postBuild()},wait);syncState()
}
function buildFailed(msg){
 last=null;busy=false;issue(msg);message();syncState();$('#tag').textContent='입력 확인';
 if(scene.gl){scene.gl.clear(scene.gl.COLOR_BUFFER_BIT|scene.gl.DEPTH_BUFFER_BIT);scene.stream=null;}
}
modelWorker.onmessage=e=>{
 const a=e.data;
 if(a.op==='export'){finishExport(a);return}
 busy=false;
 if(a.job!==generation){if(!scheduled&&renderPending)postBuild();return}
 if(a.error){buildFailed(a.error);return}
 try{
  const texture=Gallery.atlas(a,slots.front.image);
  if(scene.texture)scene.texture.width=1;
  scene.set(a.stream,texture,a.info.dimensions);
  last={info:a.info};version=a.job;issue();syncState()
 }catch(err){buildFailed('미리보기를 만들 수 없습니다. 세밀도를 낮춰 다시 시도해 주세요.');console.error(err)}
};
modelWorker.onerror=e=>{buildFailed('입체 계산 도구를 열지 못했습니다. 페이지를 새로고침해 주세요.');if(saveBusy)finishExport({error:'저장 도구를 열지 못했습니다.'})};
function cancelAnalysis(){
 if(active?.timer)clearTimeout(active.timer);
 if(analyzer){analyzer.terminate();analyzer=null}
 active=null;waiting=[];requestNumber++;message();lastWarning='';$('#retry').hidden=true
}
function runAnalysis(){
 if(active||!waiting.length)return;
 active=waiting.shift();const {slot,im}=active;
 active.job=++requestNumber;
 message((slot==='front'?'':names[slot]+' ')+'그림을 분석하는 중',8);
 syncState();
 try{
  if(!analyzer){
   analyzer=new Worker('analyze.mjs',{type:'module'});
   analyzer.onmessage=e=>{
    const data=e.data;if(!active||data.job!==active.job)return;
    if(data.progress){message(data.progress+(data.percent?' '+data.percent+'%':''),data.percent||54);return}
    accept(data)
   };
   analyzer.onerror=e=>{e.preventDefault();analysisFail()}
  }
  const id=active.job;
  active.timer=setTimeout(()=>{if(active?.job===id)analysisFail()},110000);
  analyzer.postMessage({job:active.job,slot,mode:'detail',small:lightDevice,image:{w:im.w,h:im.h,rgba:im.rgba,alpha:im.alpha}})
 }catch{analysisFail()}
}
function analysisFail(){
 if(!active)return;
 if(analyzer){analyzer.terminate();analyzer=null}
 accept({failures:['depth','matte']})
}
function accept(data){
 const {slot,im}=active;
 if(im===slots[slot]){
  if(data.matte)im.matte=data.matte;
  if(data.depth)im.depth=data.depth;
  if(data.face!==undefined)im.face=Masks.resolveFace(im,data.face);
  if(!im.edited)im.mask=Masks.segment(im);
  if(data.failures?.length){
   lastWarning='분석 도구 일부를 불러오지 못해 가능한 정보로 만들었습니다. 연결을 확인하거나 배경을 직접 편집하세요.';$('#retry').hidden=false
  }
  if(!data.phase||!last||!im.alpha)schedule(0)
 }
 if(data.phase)return;
 clearTimeout(active.timer);active=null;
 if(waiting.length)runAnalysis();
 else if(busy||scheduled)message('입체를 마무리하는 중',92);
 syncState()
}
function enqueue(slot,im){
 if(method==='quick'||sample){schedule();return}
 if(!im.edited&&im.alpha&&slot!=='front'){schedule();return}
 waiting=waiting.filter(v=>v.slot!==slot);
 waiting.push({slot,im});runAnalysis()
}
function chooseMode(mode,refresh=true){
 if(mode!=='detail'&&mode!=='quick')return;
 method=mode;press('mode',mode);
 $('#methodHint').textContent=method==='quick'?'그림의 윤곽을 따라 만듭니다. 배경이 투명하거나 단색일 때 잘 맞습니다.':'정밀 모드는 처음에 분석 도구를 약 46MB 받습니다. 그림은 이 기기에서만 처리합니다.';
 if(!refresh||!slots.front||sample)return;
 cancelAnalysis();
 if(method==='quick'){
  for(const im of Object.values(slots))if(im){
   im.depth=null;im.face=null;im.matte=null;if(!im.edited)im.mask=Masks.segment(im)
  }
  schedule()
 }else for(const [key,im] of Object.entries(slots))if(im)enqueue(key,im)
}

async function decode(file,internal=false){
 if(!file||!(file instanceof Blob)||file.size>36*1024*1024||!file.size)throw Error('36MB 이하의 이미지 한 장을 선택하세요.');
 if(!internal&&!['image/png','image/jpeg','image/webp','image/avif','image/bmp'].includes(file.type.toLowerCase()))throw Error('PNG, JPG 또는 WebP 이미지를 선택하세요.');
 const src=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=src;await img.decode();
  const W=img.naturalWidth,H=img.naturalHeight;
  if(Math.min(W,H)<24||!Number.isFinite(W+H))throw Error('가로와 세로가 각각 24픽셀 이상인 그림이 필요합니다.');
  if(Math.max(W/H,H/W)>8)throw Error('너무 길쭉한 그림입니다. 캐릭터가 있는 부분을 잘라 넣어 주세요.');
  const k=Math.min(1,1536/Math.max(W,H)),image=canvas(Math.round(W*k),Math.round(H*k));
  const x=image.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,image.width,image.height);
  const res=Math.min(1,560/Math.max(image.width,image.height));
  const w=image.workW=Math.max(12,Math.round(image.width*res)),h=image.workH=Math.max(12,Math.round(image.height*res));
  const small=canvas(w,h),q=small.getContext('2d',{willReadFrequently:true});
  q.imageSmoothingQuality='high';q.drawImage(image,0,0,w,h);
  const rgba=q.getImageData(0,0,w,h).data;
  let clear=0,opaque=0;
  for(let i=3;i<rgba.length;i+=4){if(rgba[i]<48)clear++;if(rgba[i]>110)opaque++}
  if(opaque<72)throw Error('캐릭터가 보이지 않는 투명한 그림입니다. 다른 그림을 선택하세요.');
  const alpha=clear>Math.max(w*h*.006,12);
  const obj={image,w,h,rgba,alpha,thumb:small.toDataURL('image/png'),edited:false};
  obj.mask=Masks.segment(obj);
  return obj
 }finally{URL.revokeObjectURL(src)}
}
function adopt(slot,im,isExample=false){
 if(slot==='front'){
  clearTimeout(scheduled);scheduled=0;renderPending=0;generation++;
  cancelAnalysis();
  slots.side=slots.back=null;sample=isExample;
  const o=settings();setOptions({...defaults,height:o.height,quality:o.quality});
  scene.style=0;press('style',0);scene.pose(isExample?14:0,isExample?4:0);
  last=null;
 }
 slots[slot]=im;issue();note();
 if(slot==='front'&&method==='detail'&&!sample){
  if(im.alpha||im.bg?.same>.48)schedule();
  else {scene.stream=null;if(scene.gl)scene.gl.clear(scene.gl.COLOR_BUFFER_BIT|scene.gl.DEPTH_BUFFER_BIT)}
 }
 enqueue(slot,im);refreshThumb();
 if(!isExample&&window.innerWidth<=860)window.scrollTo({top:0,behavior:'instant'})
}
async function importFile(file,slot){
 if(!file)return;
 const token=++loadTicket;
 try{
  const obj=await decode(file);
  if(token!==loadTicket)return;
  if($('#editor').open)$('#editor').close();
  adopt(slot,obj);
 }catch(err){if(token===loadTicket)issue(errorText(err))}
}
async function sampleArt(){
 const token=++loadTicket;
 try{
  const r=await fetch('fox.svg');if(!r.ok)throw Error('예시를 불러오지 못했습니다.');
  const obj=await decode(await r.blob(),true);
  if(token===loadTicket)adopt('front',obj,true)
 }catch{if(token===loadTicket){message();issue('예시를 불러오지 못했습니다. 캐릭터 그림을 직접 선택해 주세요.')}}
}
function select(slot){
 picking=slot;$('#file').value='';$('#file').click()
}
$('#choose').onclick=()=>select('front');
$('#file').onchange=e=>importFile(e.target.files[0],picking);
$('#example').onclick=sampleArt;
$('#retry').onclick=()=>chooseMode('detail');
$('#editFront').onclick=()=>openEdit('front');
for(const b of all('[data-src]')){
 b.onclick=()=>{
  const slot=b.dataset.src;
  if(!slots[slot]||sample||active){select(slot);return}
  openEdit(slot)
 }
}
for(const b of all('[data-mode]'))b.onclick=()=>{if(method!==b.dataset.mode)chooseMode(b.dataset.mode)};
for(const b of all('[data-style]'))b.onclick=()=>{scene.style=+b.dataset.style;press('style',scene.style);scene.queue()};
for(const b of all('[data-a]'))b.onclick=()=>scene.pose(+b.dataset.a);
$('#home').onclick=()=>scene.reset();
$('#minus').onclick=()=>scene.zoomAt(1/1.18);
$('#plusZoom').onclick=()=>scene.zoomAt(1.18);
$('#zoom').onclick=()=>{scene.zoom=1;scene.panX=scene.panY=0;scene.queue()};
for(const key of dims)$('#'+key).oninput=()=>{rangeText();schedule(155)};
for(const key of ['height','quality','base','heal','faceMode'])$('#'+key).onchange=()=>{
 $('#height').value=clamp(Math.round(+$('#height').value||150),30,500);schedule()
};
$('#resetAll').onclick=()=>{setOptions();scene.reset();schedule()};
for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
document.addEventListener('paste',e=>{
 if(saveBusy||$('dialog[open]'))return;
 const f=[...e.clipboardData.files].find(v=>v.type.startsWith('image/'));
 if(f){e.preventDefault();importFile(f,'front')}
});
let drag=0;
function canDrop(e){return !saveBusy&&!$('dialog[open]')&&[...e.dataTransfer.types].includes('Files')}
window.addEventListener('dragenter',e=>{if(canDrop(e)){e.preventDefault();drag++;$('#dropping').hidden=false}});
window.addEventListener('dragover',e=>{e.preventDefault();if(canDrop(e))e.dataTransfer.dropEffect='copy'});
window.addEventListener('dragleave',()=>{drag=Math.max(0,drag-1);if(!drag)$('#dropping').hidden=true});
window.addEventListener('drop',e=>{
 e.preventDefault();drag=0;$('#dropping').hidden=true;
 if(!canDrop(e))return;
 const file=e.dataTransfer.files[0];if(!file)return;
 if(file.name.toLowerCase().endsWith('.gyeol'))restoreProject(file);
 else importFile(file,'front')
});
function flipPlane(data,w,h,step=1){
 if(!data)return data;
 const out=new data.constructor(data.length);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let j=0;j<step;j++)out[(y*w+x)*step+j]=data[(y*w+w-x-1)*step+j];
 return out
}
function mirror(obj){
 const {w,h}=obj;
 const flipped=canvas(obj.image.width,obj.image.height),ctx=flipped.getContext('2d');
 ctx.translate(flipped.width,0);ctx.scale(-1,1);ctx.drawImage(obj.image,0,0);
 flipped.workW=w;flipped.workH=h;
 const c=canvas(w,h);c.getContext('2d').drawImage(flipped,0,0,w,h);
 return {...obj,image:flipped,thumb:c.toDataURL(),rgba:flipPlane(obj.rgba,w,h,4),mask:flipPlane(obj.mask,w,h),depth:flipPlane(obj.depth,w,h),matte:flipPlane(obj.matte,w,h),bg:null,
 face:obj.face?{...obj.face,x:1-obj.face.x,yaw:-obj.face.yaw,tilt:-obj.face.tilt}:null}
}
const paint=$('#paint'),pc=paint.getContext('2d');
function openEdit(slot){
 const im=slots[slot];if(!im||active||waiting.length)return;
 edit={slot,im,mask:im.mask.slice(),history:[],mode:'erase',line:null,flipped:false};
 paint.width=im.w;paint.height=im.h;
 $('#editTitle').textContent=names[slot]+' 편집';
 $('#flip').hidden=false;$('#removeImage').hidden=slot==='front';
 $('#editHelp').textContent=(slot==='side'?'코가 왼쪽을 향하게 맞춰 주세요. ':'')+'흐리게 표시된 곳이 제외됩니다. 지우거나 복원할 곳을 칠하세요.';
 $('#seg').value='current';$('#threshold').value=0;
 for(const [v,flag] of [['depth',im.depth],['person',im.matte],['alpha',im.alpha]])$('#seg option[value="'+v+'"]').disabled=!flag;
 press('brush','erase');$('#editor').showModal();drawMask()
}
function drawMask(){
 if(!edit)return;
 const {im,mask}=edit;
 const data=pc.createImageData(im.w,im.h);
 for(let i=0;i<mask.length;i++){
  const k=4*i,kept=mask[i]>.5;
  data.data[k]=im.rgba[k];data.data[k+1]=im.rgba[k+1];data.data[k+2]=im.rgba[k+2];
  data.data[k+3]=kept?im.rgba[k+3]:im.rgba[k+3]*.24;
  if(kept&&(mask[i-1]===0||mask[i+1]===0||mask[i-im.w]===0||mask[i+im.w]===0)){
   data.data[k]=37;data.data[k+1]=255;data.data[k+2]=155;data.data[k+3]=255
  }
 }
 pc.putImageData(data,0,0);$('#undo').disabled=!edit.history.length;
 $('#applyPaint').disabled=Masks.area(mask)<75
}
function remember(){
 if(edit.history.length>=18)edit.history.shift();edit.history.push(edit.mask.slice())
}
function dab(e){
 const b=paint.getBoundingClientRect(),x=(e.clientX-b.left)*paint.width/b.width,y=(e.clientY-b.top)*paint.height/b.height;
 const [lastX,lastY]=edit.line||[x,y];
 const r=Math.max(.8,Number($('#penWidth').value)*paint.width/b.width*.5);
 const n=Math.max(1,Math.ceil(Math.hypot(lastX-x,lastY-y)/Math.max(1,r*.31)));
 for(let i=1;i<=n;i++){
  const xx=lastX+(x-lastX)*i/n,yy=lastY+(y-lastY)*i/n;
  for(let j=Math.max(0,Math.floor(yy-r));j<=Math.min(paint.height-1,Math.ceil(yy+r));j++){
   for(let k=Math.max(0,Math.floor(xx-r));k<=Math.min(paint.width-1,Math.ceil(xx+r));k++)if((k+.5-xx)**2+(j+.5-yy)**2<=r*r)edit.mask[j*paint.width+k]=edit.mode==='add'?255:0
  }
 }
 edit.line=[x,y];drawMask()
}
paint.onpointerdown=e=>{if(!edit||!e.isPrimary)return;paint.setPointerCapture(e.pointerId);remember();dab(e)};
paint.onpointermove=e=>{if(edit?.line&&e.isPrimary&&paint.hasPointerCapture(e.pointerId))dab(e)};
paint.onpointerup=paint.onpointercancel=paint.onlostpointercapture=()=>{if(edit)edit.line=null};
for(const b of all('[data-brush]'))b.onclick=()=>{edit.mode=b.dataset.brush;press('brush',edit.mode)};
$('#undo').onclick=()=>{if(edit.history.length)edit.mask=edit.history.pop();drawMask()};
function recollect(){
 const mode=$('#seg').value;
 edit.mask=mode==='current'?edit.im.mask.slice():Masks.segment(edit.im,mode,+$('#threshold').value);
 drawMask()
}
$('#seg').onchange=()=>{remember();$('#threshold').value=0;recollect()};
$('#threshold').onpointerdown=remember;
$('#threshold').oninput=()=>{if($('#seg').value==='current')$('#seg').value='auto';recollect()};
$('#flip').onclick=()=>{
 edit.mask=flipPlane(edit.mask,edit.im.w,edit.im.h);edit.im=mirror(edit.im);edit.history=[];edit.flipped=!edit.flipped;drawMask()
};
$('#clearPaint').onclick=()=>{remember();$('#threshold').value=0;$('#seg').value='auto';recollect()};
$('#changeImage').onclick=()=>select(edit.slot);
$('#removeImage').onclick=()=>{
 if(edit.slot==='front')return;
 slots[edit.slot]=null;$('#editor').close();refreshThumb();schedule()
};
$('#applyPaint').onclick=()=>{
 const {slot,im,mask}=edit;
 im.mask=mask.slice();im.edited=true;slots[slot]=im;
 $('#editor').close();refreshThumb();schedule()
};
$('#editor').onclose=()=>{edit=null};

function filename(ext){return 'Gyeol-'+(sample?'Fox':'Character')+'-'+last.info.dimensions[1]+'mm.'+ext}
function projectBlob(){
 const images={};
 for(const [slot,im] of Object.entries(slots))if(im){
  images[slot]={png:im.image.toDataURL('image/png'),w:im.w,h:im.h,face:im.face||null,mask:packedData(im.mask.buffer),
   depth:im.depth?packedData(im.depth.buffer):'',matte:im.matte?packedData(im.matte.buffer):''}
 }
 return new Blob([JSON.stringify({gyeol:'CHARACTER-1',images,settings:settings(),method,view:[scene.az,scene.el,scene.zoom,scene.panX,scene.panY,scene.style]})],{type:'application/octet-stream'})
}
async function restoreProject(file){
 if(!file)return;
 const l=++loadTicket;
 try{
  if(file.size>58*1024*1024)throw Error('작업 파일은 58MB까지 열 수 있습니다.');
  const data=JSON.parse(await file.text());
  if(data.gyeol!=='CHARACTER-1'||!data.images?.front)throw Error();
  const restored={};
  for(const slot of Object.keys(slots)){
   const item=data.images[slot];if(!item){restored[slot]=null;continue}
   const {w,h,png,face,depth,matte}=item;
   if(!Number.isInteger(w)||!Number.isInteger(h)||Math.max(w,h)>560||Math.min(w,h)<12||typeof png!=='string'||!png.startsWith('data:image/png;base64,'))throw Error();
   const b=atob(png.slice(png.indexOf(',')+1)),a=new Uint8Array(b.length);
   for(let j=0;j<b.length;j++)a[j]=b.charCodeAt(j);
   const d=new DataView(a.buffer);
   if(d.getUint32(0)!==0x89504e47||Math.max(d.getUint32(16),d.getUint32(20))>1536)throw Error();
   const im=await decode(new Blob([a],{type:'image/png'}));
   if(im.w!==w||im.h!==h)throw Error();
   im.mask=new Uint8Array(unpack(item.mask,w*h));
   if(depth)im.depth=new Float32Array(unpack(depth,4*w*h));
   if(matte)im.matte=new Float32Array(unpack(matte,4*w*h));
   if(im.depth?.some(v=>!Number.isFinite(v))||im.matte?.some(v=>!Number.isFinite(v)))throw Error();
   if(face){
    if(![face.x,face.y,face.span,face.length,face.yaw,face.tilt].every(Number.isFinite))throw Error();
    im.face={x:clamp(face.x),y:clamp(face.y),span:clamp(face.span,.03,2),length:clamp(face.length,.02,1.15),yaw:clamp(face.yaw,-.9,.9),tilt:clamp(face.tilt,-1,1),kind:face.kind==='comic'?'comic':'portrait'}
   }
   im.edited=true;restored[slot]=im;
  }
  if(l!==loadTicket)return;
  cancelAnalysis();sample=false;last=null;issue();
  Object.assign(slots,restored);chooseMode(data.method==='quick'?'quick':'detail',false);
  setOptions(data.settings||defaults);refreshThumb();
  const v=data.view;
  if(Array.isArray(v)&&v.length===6&&v.every(Number.isFinite)){
   scene.az=clamp(v[0],-360,360);scene.el=clamp(v[1],-90,90);scene.zoom=clamp(v[2],.52,5.5);
   scene.panX=clamp(v[3],-2.75,2.75);scene.panY=clamp(v[4],-2.75,2.75);scene.style=v[5]===1?1:0;press('style',scene.style)
  }else scene.reset();
  schedule();window.scrollTo(0,0)
 }catch(err){if(l===loadTicket)issue(/[가-힣]/.test(err?.message)?err.message:'이 작업실에서 저장한 .gyeol 파일인지 확인하세요.')}
}
$('#openProject').onclick=()=>{$('#projectFile').value='';$('#projectFile').click()};
$('#projectFile').onchange=e=>restoreProject(e.target.files[0]);
function saveDialog(){
 if(!last||busy||active||generation!==version)return;
 const info=last.info,d=info.dimensions;
 $('#checkInfo').textContent='가로 '+d[0].toFixed(1)+' × 앞뒤 '+d[2].toFixed(1)+' × 높이 '+d[1]+' mm\n'+(info.closed?'닫힌 모형 1개':'형태 확인 중')+' · 삼각형 '+info.triangles.toLocaleString('ko-KR')+'개'+(info.bottom>0?' · 평평한 바닥':'');
 $('#saving').textContent='';$('#save').showModal();
 $('[data-out="png"]').disabled=!scene.gl||scene.lost;
}
$('#openSave').onclick=$('#bottomSave').onclick=saveDialog;
function lockSaving(yes){
 saveBusy=yes;
 for(const e of all('#save button'))e.disabled=yes;
 $('[data-out="png"]').disabled=yes||!scene.gl||scene.lost;
 syncState()
}
$('#save').oncancel=e=>{if(saveBusy)e.preventDefault()};
function finishExport({blob,error,format}){
 const label=$('#saving');lockSaving(false);
 if(error||!blob?.size){label.textContent=error||'파일을 준비하지 못했습니다.';return}
 const ext={color:'3mf',project:'gyeol'}[format]||format;
 const a=document.createElement('a');
 const url=URL.createObjectURL(blob);
 a.download=filename(ext).replace('.3mf',format==='color'?'-Color.3mf':'.3mf');
 a.href=url;a.textContent='다시 받기';a.className='text';
 label.replaceChildren(document.createTextNode('파일 준비 완료 · '+(blob.size/1e6).toFixed(1)+' MB　'),a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},150000)
}
for(const b of all('[data-out]'))b.onclick=async()=>{
 if(saveBusy||!last||version!==generation||active)return;
 const format=b.dataset.out;lockSaving(true);
 $('#saving').textContent='저장할 파일을 만들고 있습니다.';
 try{
  if(format==='png'||format==='project'){
   const blob=format==='png'?await scene.still():projectBlob();finishExport({format,blob});return
  }
  const req={format,job:version,op:'export'};
  if(format==='glb'){
   const blob=await new Promise(r=>scene.texture.toBlob(r,'image/png'));
   req.png=await blob.arrayBuffer()
  }
  modelWorker.postMessage(req,req.png?[req.png]:[])
 }catch{finishExport({error:'파일을 만들지 못했습니다. 세밀도를 낮춰 다시 저장해 주세요.'})}
};
setOptions();chooseMode('detail',false);sampleArt();

// Keep the result in reach on portrait phones while using the controls below.
const pocket=matchMedia('(max-width:860px) and (min-height:640px)');
const preview=$('#preview'),bar=$('header');
let lastRoll=-2,scrollFrame=0;
function updatePocket(){
 scrollFrame=0;
 if(!pocket.matches)return;
 const roll=Math.max(0,Math.min(600,Math.round(scrollY-bar.offsetHeight)));
 if(roll===lastRoll)return;
 lastRoll=roll;preview.style.setProperty('--roll',roll+'px');
 preview.classList.toggle('shrunk',roll>55)
}
function requestPocket(){if(pocket.matches&&!scrollFrame)scrollFrame=requestAnimationFrame(updatePocket)}
addEventListener('scroll',requestPocket,{passive:true});addEventListener('resize',requestPocket);
requestPocket();
