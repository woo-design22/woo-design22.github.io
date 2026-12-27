'use strict'
const needed={3.5:1,4:0,5:0,6:0,8:3,9:1,9.5:6,10:2,12:4,13:2,14:5,15:0}
let requestHover=null,spaceDown=false,pendingTap=null
function mode(v){
 picker(false)
 if(lockedJaw)return
 if(drag)cancel()
 requestHover=null;resetGrip();look=v
 document.body.classList.toggle('looking',look)
 Array.from($('controls').children).slice(0,2).forEach((b,i)=>b.classList.toggle('on',i===+v))
 if(look)$('tag').textContent='시야 회전　·　화면을 드래그하세요'
 else if(step===7&&independent)surveyPanel()
 else if(revision)$('tag').textContent=freeMotion?'충수 또는 간막 위에서 드래그':'관찰할 조직을 짚으세요'
 else rotate(0)
}
function choose(i){
 if(lockedJaw||revision||!(step in needed))return
 if(activity)activity.placements++
 logAction("instrument",{name:tools[i]})
 mode(false);tool=i
 for(const row of ['actions','toolGrid']){
   Array.from($(row).children).slice(0,tools.length).forEach((b,k)=>{
     b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',String(k===i))
   })
 }
 say('');rotate(0)
}
function rotate(d){
 if(drag||lockedJaw)return
 angle=(angle+d+180)%180
 $('tag').textContent=tools[tool]+(tool===2?'　·　봉합선 '+angle+'°':tool===5?'　·　위로 끌어올려 회수':tool===6?'　·　얇은 막에서 드래그':tool===1?'　·　조직을 잡고 드래그':tool===0?'　·　조직을 직접 짚으세요':'　·　해당 부위를 길게 누르세요')
 if(activePose&&tool===2)approach(2,activePose.p,angle)
}
function magnify(d){
 if(drag)return
 scopeZoom(zoom+d)
}
function inform(reason,a){
 const feedback={
    apron:'장을 가린 노란 지방막의 아래쪽 가장자리를 잡아 보세요.',
    obscured:'시야가 가려졌습니다. 기구를 멈추고 렌즈를 확인하세요.',
    collision:'두 기구가 서로 걸립니다. 위치를 바꾸거나 집게로 잡은 곳을 옮기세요.',
    outside:'복강경 시야 안으로 기구를 옮기세요.',instrument:'이 단계에 맞는 기구를 다시 고르세요.',
    edge:'충수 벽을 피해 노란 간막의 오른쪽 가장자리를 잡으세요.',
    vessel:'집게 끝에 혈관이 걸립니다. 혈관을 따라가며 집게 위치를 다시 잡으세요.',
    angle:'봉합선이 비스듬합니다. 회전 버튼으로 맞추세요.',
    offcenter:step===10?'혈관 다발이 봉합기 중앙에 오도록 맞추세요.':'충수와 맹장이 만나는 경계를 다시 확인하세요.',
    tissue:(names[a?.n]||'다른 조직')+' 부위입니다. 경계를 다시 살피거나 ‘힌트’를 눌러 보세요.'
 }
 if(feedback[reason])wrong(feedback[reason])
 else if(names[reason])wrong('봉합기 안에 '+names[reason]+' 조직도 들어옵니다. 기구 위치를 바꾸세요.')
 else wrong('시야와 기구 위치를 다시 확인하세요.')
}
function aimAt(e,good=false){
 const r=canvas.getBoundingClientRect()
 Object.assign($('aim').style,{left:e.clientX-r.left+'px',top:e.clientY-r.top+'px',display:'block'})
 $('aim').classList.toggle('lock',good)
}
function hoverTool(e){
 if(scopeHaze()||!e||lockedJaw||drag||look||!inside||revision||!(step in needed))return
 const a=contact(e)
 if(!a){hideAim();return}
 aimAt(e)
 if(tool!==0)approach(tool,a.q,angle)
}
function progress(x){
 const ratio=100*sat(x)+'%'
 $('bar').style.width=ratio
 $('aim').style.setProperty('--hold',ratio)
}
function startHold(e,a){
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),q:a.q,p:0,plane:a.plane,
   retract:step===9,aspirate:step===8,retrieve:step===14,hold:tool===2?1420:1120,
   lastX:e.clientX,lastY:e.clientY}
 if(step===9.5){beginSpread(e,a)}else if(drag.retract){
   grasp={s:a.uv.x,t:a.uv.y}
   model?.graspAt(primarySheet,grasp.s,grasp.t,false)
   poseTissue(true)
   stow();left.visible=true;place(left,grip,true)
   $('tag').textContent='견인　·　아래로 당기고 초록 막대가 차면 놓으세요'
 }else if(drag.retrieve){
   approach(tool,a.q,angle,.001)
   $('tag').textContent='회수백　·　화면 위쪽 ¼ 지점까지 끌어올리세요'
 }else{
   approach(tool,a.plane||a.q,angle,.001)
   $('tag').textContent=tool===2?'봉합기 정렬 확인　·　손을 떼면 중지':'작동 중　·　손을 떼면 중지'
 }
}
function selectResult(a){
 if(step===15){
   const key=a.n==='stump'?'stump':'line'
   if(inspected.has(key)){say('이미 살핀 곳입니다. 다른 절단선도 확인하세요.');return}
   inspected.add(key)
   if(inspected.size<2){show();say(names[key]+'에 출혈이 보이지 않습니다. 나머지 한 곳도 확인하세요.',true);return}
 }
 advance()
}
// A successful pick can replace the canvas under a finger with a button.
// Pointer events already handled the gesture. Suppress the delayed touch click.
canvas.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false})
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{
 if(freeMotion&&pivot&&!look&&!e.shiftKey){e.preventDefault();portMove(-clamp(e.deltaY,-144,144)*.00153);return}
 if(drag?.bench){
    e.preventDefault()
    drag.depth=clamp(drag.depth-e.deltaY*.0026,-.38,.789)
    moveBench({clientX:drag.lastX,clientY:drag.lastY});return
 }
 if(inside&&!drag){e.preventDefault();scopeZoom(zoom-clamp(e.deltaY,-144,144)*.0011,e.clientX,e.clientY)}}
canvas.onpointerdown=e=>{
 if(touchStart(e)){pendingTap=null;return}
 if(!inside||!lightingReady||drag||!e.isPrimary||e.button===1)return
 settle();canvas.setPointerCapture(e.pointerId)
 requestHover=null;hideAim()
 if(lockedJaw?.firing)return
 if(lockedJaw||look||spaceDown||e.button===2||e.shiftKey){
   drag={id:e.pointerId,orbit:true,pan:e.shiftKey,x:e.clientX,y:e.clientY}
   return
 }
 if(freeMotion&&pivot){
   drag={id:e.pointerId,pivot:true,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY}
   return
 }
 if(e.pointerType==='touch'&&!freeMotion&&!tool){
    pendingTap={id:e.pointerId,x:e.clientX,y:e.clientY}
    return
 }
 engageSurface(e)
}
function engageSurface(e){
 const a=contact(assistedPoint(e))
 if(freeMotion){startBench(e,a);return}
 if(revision){if(a)describe(a);return}
 if(independent&&step===7){surveyPick(a);return}
 if(!(step in needed))return
 if(scopeHaze()){
   logAction('obscured-contact',{cause:scopeAccess.haze})
   say(scopeAccess.cleaning?'렌즈를 닦고 있습니다.':'시야가 흐려 기구를 멈췄습니다. 렌즈를 확인하세요.')
   return
 }
 if(activity)activity.touched++
 const reason=placement(a)
 if(a)aimAt(e,!reason)
 if(reason){if(tool&&a)approach(tool,a.q,angle);inform(reason,a);return}
 say('');$('marker').hidden=true;marker=null
 if(!tool){selectResult(a);return}
 if(step===3.5){beginApron(e,a);return}
 startHold(e,a)
}
function moveAction(e){
 if(!drag||drag.id!==e.pointerId)return
 if(drag.orbit){
   if(drag.pan){shiftScope(e.clientX-drag.x,e.clientY-drag.y);drag.x=e.clientX;drag.y=e.clientY;return}
   yaw=clamp(yaw-(e.clientX-drag.x)*.0046,-.66,.66)
   pitch=clamp(pitch+(e.clientY-drag.y)*.0046,-.53,.54)
   drag.x=e.clientX;drag.y=e.clientY;return
 }
 if(drag.pivot){
   portMotion(e.clientX-drag.lastX,e.clientY-drag.lastY)
   drag.lastX=e.clientX;drag.lastY=e.clientY
   return
 }
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 const r=canvas.getBoundingClientRect()
 drag.lastX=e.clientX;drag.lastY=e.clientY
 if(drag.apron){adjustApron(dx,dy,r);return}
 if(drag.bench){moveBench(e);return}
 if(drag.spread){spreadPlane(e,dx,dy,r);return}
 if(drag.retract){
   let t=dy/r.height*6.16/min(zoom,1.32)
   if(t>1.52||abs(dx)>r.width*.183||t<-.32){
     cancel();wrong('견인 방향이나 힘을 조절하세요. 간막이 너무 늘어나기 전에 멈추세요.');return
   }
   drag.p=sat(t);desiredLift=drag.p;desiredSide=clamp(dx/r.width*2.37,-.287,.287)*drag.p
   progress(drag.p);aimAt(e,true)
   $('tag').textContent=t>=1?'견인 유지　·　이제 손을 놓으세요':'견인　·　아래로 천천히 당기세요'
   return
 }
 if(drag.retrieve){
   const start=(drag.y-r.top)/r.height,end=(e.clientY-r.top)/r.height
   drag.p=sat((start-end)/max(.031,start-.25))
   if(end<=.25&&dy<0)drag.p=1
   drawSpecimen(drag.p)
   approach(5,drag.q,0,drag.p)
   progress(drag.p);aimAt(e,true)
   $('tag').textContent=drag.p>=1?'회수 위치　·　손을 놓으세요':'회수백　·　위로 끌어올리세요'
   return
 }
 let distance=Math.hypot(dx,dy)
 // A finger can tremble slightly during a hold. Beyond that keep checking
 // both the newly hit structure and the footprint before allowing closure.
 if(distance>max(5,r.height*.012)){
   const a=contact(e)
   if(!a||distance>r.height*.039||placement(a)||drag.q.distanceTo(a.q)>.293){
      cancel();say('기구가 움직여 작동을 멈췄습니다. 다시 맞춰 주세요.');return
   }
 }
}
canvas.onpointermove=e=>{
 if(pinch(e)){pendingTap=null;return}
 if(pendingTap?.id===e.pointerId){
    if(Math.hypot(e.clientX-pendingTap.x,e.clientY-pendingTap.y)<8)return
    drag={id:e.pointerId,orbit:true,x:pendingTap.x,y:pendingTap.y};pendingTap=null
 }
 if(!inside||!e.isPrimary)return
 if(drag)moveAction(e)
 else if(!look&&e.pointerType!=='touch')requestHover={clientX:e.clientX,clientY:e.clientY}
}
canvas.onpointerleave=()=>{if(!drag){requestHover=null;hideAim()}}
function updateHold(t){
 if(!drag||drag.apron||drag.pivot||drag.retract||drag.retrieve||drag.orbit||drag.bench||drag.spread)return
 drag.p=sat((t-drag.start)/drag.hold)
 progress(drag.p)
 if(activePose)activePose.pressure=drag.p
 if(tool===2){
    if(drag.p>=.62){latchJaw();return}
    pressDepth=S(0,.62,drag.p)
    progress(drag.p/.62)
    $('tag').textContent='조직 압착　·　손을 떼면 중지'
 }
 if(drag.p>=1)finish()
}
function cancel(){
 pendingTap=null
 if(!drag){hideAim();return}
 if(drag.bench){dropBench();return}
 // dropApron releases the pointer state via resetGrip. Nothing remains to cancel.
 if(drag.apron){dropApron(false);rotate(0);return}
 if(drag.spread){opening=0;anteriorWall()}
 if(drag.retract){
   model?.release()
   left.visible=false;lift=desiredLift=gripOffset=desiredSide=0;poseTissue(true)
 }
 if(drag.retrieve){
   dropSpecimen();place(left,grip,true)
 }
 const orbit=drag.orbit
 resetGrip()
 if(!orbit&&step in needed)rotate(0)
}
function finish(){
 if(!drag)return
 const split=[10,13].includes(step)?beforeSplit(step,drag):null
 if(step===8)fluid=false
 if(step===9){lift=desiredLift=1;gripOffset=desiredSide}
 if(step===9.5){opening=1;access=true;anteriorWall()}
 if(step===10){divided=true;bleed=!!variant}
 if(step===12)bleed=false
 if(step===13)cut=true
 if(step===14){removed=true;dropSpecimen()}
 pressDepth=0
 anatomy();advance();if(split)attachSplit(split)
}
canvas.onpointerup=e=>{
 if(pendingTap?.id===e.pointerId){
   let a=pendingTap;pendingTap=null
   if(Math.hypot(a.x-e.clientX,a.y-e.clientY)<=8)engageSurface(e)
   return
 }
 if(!drag||drag.id!==e.pointerId)return
 if(drag.pivot){moveAction(e);drag=null;return}
 if(drag.orbit){resetGrip();return}
 if(drag.bench){dropBench();return}
 moveAction(e)
 if(!drag)return
 if(drag.apron){dropApron(true);return}
 if(!drag.retract&&!drag.retrieve)updateHold(performance.now())
 if(!drag)return
 if(drag.p>=1)finish()
 else{cancel();say('도중에 손을 떼서 멈췄습니다. 다시 시도하세요.')}
}
canvas.onpointercancel=cancel
canvas.onlostpointercapture=e=>{if(drag?.id===e.pointerId||pendingTap?.id===e.pointerId)cancel()}
function stopTouch(){
 spaceDown=false;taps.clear();touchView=null;requestHover=null;cancel()
}
window.addEventListener('blur',stopTouch)
window.addEventListener('orientationchange',stopTouch)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTouch()})
$('controls').addEventListener('click',e=>{if(!e.target.closest('#toolTrigger'))picker(false)})
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||document.body.classList.contains('launching'))return
 if(!inside){
   if(!e.repeat&&e.key.toLowerCase()==='h'&&answerTarget)answerHint()
   return
 }
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();spaceDown=true}
 if(e.key==='Escape'){if(!$('toolPicker').hidden)picker(false);else if(wideView)focusView(false);else if(lockedJaw)reopen();else cancel();return}
 const k=e.key.toLowerCase()
 if(portKey(k,e.repeat)){e.preventDefault();return}
 if(drag||e.repeat)return
 if(k==='c'&&scopeHaze())cleanScope()
 if(k==='f')focusView()
 if(k==='r')homeCamera()
 if(k==='h')showHint()
 if(k>='1'&&k<='7'&&k.length===1)choose(+k-1)
 if([10,13].includes(step)&&(k==='q'||k==='e')){if(tool!==2)choose(2);rotate(k==='q'?-15:15)}
})
window.addEventListener('keyup',e=>{if(e.code==='Space')spaceDown=false})


let rate=0,last=-1,beat=0,lastTrace=0,alarmBalance=0
function trace(id,phase,cycles,color,fn){
 const c=$(id),ctx=c.getContext('2d'),w=c.width,h=c.height
 if(!c.clientWidth)return
 ctx.clearRect(0,0,w,h)
 if(!fn)return
 const windowEnd=phase%cycles/cycles
 ctx.lineWidth=2;ctx.lineCap='round';ctx.strokeStyle=color
 for(let j=0;j<2;j++){
    const first=j?0:Math.round(w*(windowEnd+.047))
    const stop=j?Math.round(w*windowEnd):w
    ctx.beginPath()
    for(let x=first;x<stop;x++){
       const q=x/w*cycles
       let y=h*(.82-fn(q%1,q))
       ctx.lineTo(x,y)
    }
    ctx.stroke()
 }
}
function monitor(t){
 const dt=last<0?0:min(.3,(t-last)*.001)
 last=t
 const fever=variant&&(step===21||step===22&&!revision),anesthesia=revision||step>=3&&step<20
 const acute=bleed?1:0
 alarmBalance+=(acute-alarmBalance)*(1-exp(-dt*(acute?.41:.27)))
 if(step===0||revision)alarmBalance=0
 const goal=fever?108:step===22&&!revision&&variant?104:step<3?(variant?106:96):!anesthesia?81:77+variant*6+lift*3+alarmBalance*8.4
 if(!rate||step===0&&t-started<250)rate=goal
 rate+=(goal-rate)*(1-exp(-dt*1.35))
 beat+=dt*rate/60
 if(t-lastTrace<33)return
 lastTrace=t
 let [sys,dia]=fever?[108,69]:step<3?[122,76]:anesthesia?[113,71]:[118,73]
 let temp=fever?38.7:step<3?patients[variant].temperature:variant?37.8:36.9
 $('hr').textContent=Math.round(rate+1.4*sin(t*.00151))
 $('bp').textContent=sys+'/'+dia
 $('mean').textContent='('+Math.round((sys+2*dia)/3)+')'
 $('co').textContent=anesthesia?(inside?37:35):'—'
 $('ox').textContent=anesthesia?99:98
 $('temp').textContent=temp.toFixed(1)
 $('clock').textContent=timeString(step===22&&elapsed?elapsed:performance.now()-started)
 $('monitor').classList.toggle('event',!!(bleed||fever))
 trace('ecg',beat,4,'#71f2a0',(u,x)=>.092*bell((u-.133)/.046)-.089*bell((u-.248)/.02)+.647*bell((u-.28)/.017)-.133*bell((u-.318)/.024)+.193*bell((u-.584)/.084)+.011*sin(x*4))
 trace('pleth',beat+.613,3,'#5ce0fa',(u,x)=>.566*pow(sin(PI*pow(u,.616)),2.47)*exp(-u*.61)+.126*bell((u-.675)/.124)+.019*sin(x*6))
 trace('capno',t*.00022,2,'#f5d473',anesthesia?(u)=>S(.098,.162,u)*(1.-S(.583,.636,u))*(.449+.137*u):null)
}

// Optional local measurement in the atlas. Do not collect identifiers or make
// network requests. Times are visible animation frames, not GPU driver counters.
let localTrial=null,lastTrial=null
function graphicsMode(){
 return typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext?'WebGL 2':'WebGL 1'
}
function refreshDeviceHelp(){
 const safe=(revision&&!freeMotion)||step===0
 $('calmView').checked=calmPreference()
 $('beginCheck').hidden=!safe
 $('beginCheck').disabled=!lightingReady
 $('checkResult').textContent=lastTrial||(
   safe?'3D 둘러보기에서 8초 동안 화면 속도와 터치를 확인합니다. 기록은 이 창에서만 볼 수 있습니다.':
   '기기 점검은 환자 기록 화면이나 ‘3D 둘러보기’에서 시작할 수 있습니다.')
}
function stopDeviceCheck(){
 localTrial=null
 $('localMeter').hidden=true
}
function startDeviceCheck(){
 if(!lightingReady||!(step===0||revision&&!freeMotion))return
 if($('info').open)closeDialog('info')
 if(!revision)openAtlas()
 if(!revision||!inside)return
 localTrial={last:0,elapsed:0,n:0,next:0,usedTouch:false,usedMouse:false,wait:15,done:false,times:[]}
 $('localMeter').hidden=false
 $('liveRate').textContent='화면 속도 측정 준비 중'
 $('liveTouch').textContent='장기를 한 곳 짚어 보세요.'
}
canvas.addEventListener('pointerdown',ev=>{
 if(!localTrial||!ev.isTrusted)return
 const name=ev.pointerType==='touch'?'터치':ev.pointerType==='pen'?'펜':'마우스'
 if(name==='터치')localTrial.usedTouch=true
 else localTrial.usedMouse=true
 $('liveTouch').textContent=name+' 인식됨'
 if(localTrial.done)lastTrial=$('liveRate').textContent+' · '+$('liveTouch').textContent
},true)
document.addEventListener('visibilitychange',()=>{if(localTrial)localTrial.last=0})
function deviceTick(t){
 let d=localTrial
 if(!d)return
 if(!inside||!revision||freeMotion){stopDeviceCheck();return}
 if(d.done)return
 if($('info').open||$('resetBox').open||document.hidden){d.last=0;return}
 if(d.wait>0){d.wait--;d.last=t;return}
 if(d.last&&t>d.last){d.elapsed+=t-d.last;d.n++;d.times.push(t-d.last)}
 d.last=t
 if(!d.elapsed||d.elapsed<d.next)return
 d.next=d.elapsed+372
 const fps=(d.n*1000/d.elapsed).toFixed(1)
 if(d.elapsed<8000){
    $('liveRate').textContent='점검 중　'+fps+' fps · '+Math.ceil(8-d.elapsed*.001)+'초 남음'
    return
 }
 d.done=true
 const ms=d.times.sort((a,b)=>a-b)[Math.floor(d.n*.95)]
 $('liveRate').textContent=graphicsMode()+'　평균 '+fps+' fps'
 if(!d.usedTouch&&!d.usedMouse)$('liveTouch').textContent='입력 대기 중 · 장기를 짚어 보세요.'
 lastTrial=$('liveRate').textContent+' · '+$('liveTouch').textContent+' · 그리기 해상도 '+canvas.width+'×'+canvas.height+' · 프레임 간격 95백분위 '+ms.toFixed(1)+' ms'
}

function frame(t){
 if(graphicsPaused||document.hidden||document.body.classList.contains('launching')){requestAnimationFrame(frame);return}
 if(requestHover){hoverTool(requestHover);requestHover=null}
 if(messageUntil&&t>messageUntil){$('msg').textContent='';messageUntil=0}
 updateHold(t)
 serviceJaw(t)
 sampleActivity(t)
 monitor(t)
 balance(t)
 render(t)
 updateCoach()
 updateLabels(t)
 benchTick(t)
 if(localTrial)deviceTick(t)
 requestAnimationFrame(frame)
}
gameReady=true
requestAnimationFrame(frame)
if(queuedRoute!==null){
 const detail=$(queuedRoute?'quickDetails':'decisionDetails')
 detail.textContent=detail.dataset.label;detail.removeAttribute('role')
 $('quickMode').disabled=$('decisionMode').disabled=false
 enterGame(queuedRoute);queuedRoute=null
}else if(new URLSearchParams(location.search).get('check')==='1'){
 enterGame(false)
 Promise.all(prepared).then(()=>{if(step===0&&!revision&&!document.body.classList.contains('launching'))startDeviceCheck()})
}
