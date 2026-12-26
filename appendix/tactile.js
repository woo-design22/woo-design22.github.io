'use strict'
// Interactive deformation bench and continuous, unitless motion trace.
const plotSamples=new Float32Array(144)
let plotIndex=0,plotTime=0,plotCount=0,maxLoad=0,viewLoad=false,benchDepth=.145
function openBench(){
  if(drag)cancel()
  if(!revision)openAtlas()
  freeMotion=true
  resetMovement();anatomy()
  clearBench()
  show()
}
function openLabels(){
  if(drag)cancel()
  freeMotion=false
  lens.uDebug.value=0
  resetMovement();anatomy()
  show()
}
function clearBench(){
  if(drag)cancel()
  resetMovement();anatomy()
  plotIndex=plotTime=plotCount=maxLoad=0
  plotSamples.fill(0);viewLoad=false;benchDepth=.145
  lens.uDebug.value=0
  left.visible=false
}
function benchPanel(){
   $('caption').textContent='LAP   /   DYNAMICS'
   $('phase').textContent='기구 실험'
   $('title').textContent='집게와 조직 반응'
   $('chart').textContent='모형의 충수나 충수간막을 잡아 여러 방향으로 당긴 뒤 놓아 보세요. 화면의 변화량은 인체에 가한 힘이나 손상 정도를 뜻하지 않습니다.'
   $('prompt').textContent=mobile?'한 손가락으로 당깁니다. 두 손가락으로 확대하거나 시야를 옮길 수 있습니다.':'왼쪽 버튼으로 당깁니다. 잡은 채로 휠을 돌리면 기구가 앞뒤로 움직입니다.'
   $('actions').innerHTML='<div id="bench"><div class="bench-top"><span id="labState">대기</span><b id="labN">0회</b></div><canvas id="loadPlot" width="582" height="126" aria-label="시간에 따른 모형의 변형"></canvas><div class="bench-scale"><span>접촉부 변형 추이</span><span>최근 6초 · 상대값</span></div></div>'
   let row=document.createElement('div');row.className='labSwitch';row.id='labSwitch'
   $('actions').append(row)
   btn('labSwitch','변형 분포',()=>{
      viewLoad=!viewLoad;lens.uDebug.value=+viewLoad
      $('strainToggle').classList.toggle('on',viewLoad);$('strainToggle').setAttribute('aria-pressed',String(viewLoad))
      say(viewLoad?'모형의 변형이 큰 부분일수록 밝은 청록색으로 표시합니다.':'원래 조직 색으로 돌아왔습니다.',true,2600)
   }).id='strainToggle'
   btn('labSwitch','초기화',()=>{clearBench();show()})
   btn('actions','해부 구조 살피기',openLabels,false,'camIcon')
   btn('actions',returnTo===22?'결과로 돌아가기':'증례로 돌아가기',exitAtlas,true)
   $('controls').children[0].innerHTML=ico('handsIcon')+'집게'
   $('tag').textContent='충수 또는 간막 위에서 드래그'
   $('toolTip').textContent='자유 변형 모형입니다. 환자에게 적용할 수 있는 조작법이나 안전 범위를 제시하지 않습니다.'
}
function benchTick(t){
  if(!freeMotion||t-plotTime<1000/24||!$('loadPlot'))return
  plotTime=t
  const ctx=$('loadPlot').getContext('2d'),w=ctx.canvas.width,h=ctx.canvas.height
  const n=plotSamples.length
  plotSamples[plotIndex]=model?.active?model.tension:0;plotIndex=(plotIndex+1)%n
  maxLoad=max(maxLoad,model?.tension||0)
  const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#53e5ce65');g.addColorStop(1,'#53e5ce0a')
  ctx.clearRect(0,0,w,h);ctx.strokeStyle='#26444d';ctx.lineWidth=1
  for(let x=0;x<=w;x+=w/12){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  for(let y=0;y<=h;y+=h/4){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  ctx.beginPath()
  for(let i=0;i<n;i++){
     let f=plotSamples[(plotIndex+i)%n]
     let x=w*i/(n-1),y=h-6-(h-10)*sat(f/.42)
     if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)
  }
  ctx.strokeStyle='#69f6d4';ctx.lineWidth=3;ctx.stroke()
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle=g;ctx.fill()
  $('labState').textContent=localGrip?names[localGrip.mesh.name]+' · 견인 중':model?.active?'이완 중':'대기'
  $('labN').textContent='잡기 '+plotCount+'회'
}
function pixelOnPlane(x,y,z){
 const r=canvas.getBoundingClientRect()
 rayFromUV((x-r.x)*2/r.width-1,1-(y-r.y)*2/r.height)
 const plane=new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(V()),z)
 return ray.ray.intersectPlane(plane,V())
}
function startBench(e,a){
   if(!model||!a||!['meso','appendix'].includes(a.n)){say('충수 또는 노란 충수간막을 짚어 주세요.');return}
   if(a.n==='appendix'&&(a.uv.x<.18||a.uv.x>.958)||a.n==='meso'&&a.uv.y>.859){
     say('고정된 가장자리에서 조금 안쪽을 잡아 주세요.');return
   }
   say('');plotCount++;stow()
   drag={id:e.pointerId,bench:true,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,
     start:performance.now(),q:a.q,depth:benchDepth,p:0}
   const held=model.graspAt(a.n==='meso'?primarySheet:appendix,a.uv.x,a.uv.y,true)
   left.visible=true;place(left,held.hit,0)
   aimAt(e,true)
   moveBench(e)
}
function moveBench(e){
   let q=drag.q.clone().add(body.position)
   let pt=pixelOnPlane(e.clientX,e.clientY,q)
   if(!pt)return
   labPull.copy(pt).sub(q).addScaledVector(cam.getWorldDirection(V()),-drag.depth)
   // Bound motion to the local patch. This is a game limit.
   const d=labPull.length(),reach=localGrip.mesh===primarySheet?.973:.761
   if(d>reach)labPull.multiplyScalar(reach/d)
   $('tag').textContent=d>reach?'모형의 이동 범위에 도달했습니다.':names[localGrip.mesh.name]+'　·　손을 놓으면 이완'
}
function dropBench(){
  model?.release()
  left.visible=false;drag=null;hideAim()
  $('tag').textContent='충수 또는 간막 위에서 드래그'
}
function holdBench(){
  if(!freeMotion||!localGrip)return false
  const {mesh,s,t}=localGrip
  const a=pickPoint(mesh,s,t)
  let xy=projectToView(a)
  place(left,a,model.pressure)
  aimAt({clientX:xy.x,clientY:xy.y},true)
  lens.uContact.value.set(a.x,a.y+body.position.y,a.z+body.position.z,model.pressure*.74)
  return true
}
