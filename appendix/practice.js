'use strict'
// The two actions are deliberately distinct. Closing the jaws only latches
// the pose. The observation camera stays free until the operator chooses.
let lockedJaw=null,independent=false,reviews=[],sessionData=[],sessionStart=0,hintCount=0
let activity=null,lastActivitySample=-1
function setGuidance(next){
 if(drag||lockedJaw||revision||step>0)return
 independent=next
 for(let k of [false,true]){
    let b=$(k?'independent':'guided')
    b.classList.toggle('selected',k===next)
    b.setAttribute('aria-pressed',String(k===next))
 }
 $('planNote').textContent=independent?'수술 중에는 필요한 기구와 조작법을 먼저 알려 주지 않습니다.':'단계별로 기구 선택과 조작법을 안내합니다.'
}
function logAction(type,details={}){
 if(revision)return
 sessionData.push({stage:step,seconds:+((performance.now()-started)*.001).toFixed(2),type,...details})
}
function beginActivity(){
 activity={s:step,begin:performance.now(),last:null,path:0,placements:0,touched:0}
}
function sampleActivity(t){
 if(!inside||revision||t<lastActivitySample+32||!activity)return
 lastActivitySample=t
 const p=drag?.retract?grip:drag?.retrieve?dynamic.position:activePose?.p
 if(p){
     if(activity.last)activity.path+=p.distanceTo(activity.last)
     activity.last=p.clone()
 }else activity.last=null
}
function recordStage(){
 if(!activity||revision)return
 const a=activity
 reviews.push({stage:step,time:+((performance.now()-a.begin)*.001).toFixed(2),
   path:+a.path.toFixed(3),selections:a.placements,contacts:a.touched})
 activity=null
}
function beginRecord(){
 sessionData=[];reviews=[];hintCount=0;activity=null
 sessionStart=performance.now()
}
function exportRecord(){
 const result={
   format:'lap-case/2',scenario:variant+1,mode:independent?'직접 판단':'안내',
   disclaimer:'가상의 게임 기록입니다. 거리는 모형 좌표이고 시간은 게임 경과 초입니다. 진료와 숙련도 평가에 쓸 수 없습니다.',
   seconds:+(elapsed*.001).toFixed(1),hints:hintCount,retries:errors,stages:reviews,events:sessionData
 }
 const blob=new Blob([JSON.stringify(result,null,2)],{type:'application/json'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob)
 a.download='응급수술실_증례0'+(variant+1)+'_플레이기록.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function regrip(){
 if((step!==10&&step!==9.5)||drag||lockedJaw)return
 logAction('regrip')
 left.visible=false
 settle();resetMovement();anatomy()
 step=9;homeCamera();show()
}
function configurePractice(){
 if(step===0&&!revision){
    $('plan').hidden=false;setGuidance(independent)
 }else $('plan').hidden=true
 if(!revision&&step!==22&&activity?.s!==step)beginActivity()
 if(step===22&&!revision){
    $('actions').insertAdjacentHTML('afterbegin','<div class="outcome"><span>단서 '+hintCount+'회</span><span>재견인 '+sessionData.filter(m=>m.type==='regrip').length+'회</span><span>압착 해제 '+sessionData.filter(m=>m.type==='reopen').length+'회</span></div>')
    btn('actions','조작 기록 저장 · JSON',exportRecord)
 }
 if(!inside||revision)return
 if(step===10||step===9.5){
    let b=btn('controls','다시 잡기',regrip)
    b.className='redo'
 }
 if([10,13].includes(step)&&!independent){
    $('prompt').textContent=step===10?
      '자동봉합기를 돌려 혈관 다발을 가로지르도록 맞추세요. 길게 눌러 조직을 문 뒤 양끝을 확인하고 절단 여부를 결정하세요.':
      '자동봉합기를 충수의 긴 축과 직각으로 맞추세요. 기저부를 길게 누른 뒤 주변 장까지 물렸는지 확인하세요.'
 }
 if(!independent)return
 const data={
  4:['회맹부 탐색','기복과 포트 삽입을 마쳤습니다. 오른쪽 아랫배를 확인합니다.','소장에서 대장으로 이어지는 마지막 소장 구간을 확인하세요.'],
  5:['해부학적 기준점','소장을 따라가 대장과 만나는 부위를 찾았습니다.','결장띠가 보이는 대장의 시작 부분을 확인하세요.'],
  6:['기저부 확인','맹장의 표면과 장의 주행을 확인했습니다.','절제할 구조가 어디에서 시작하는지 짚으세요.'],
  8:['시야 확보','충수 끝 쪽에 액체가 고여 있습니다.','오염 부위를 확인하고 시야를 확보하세요.'],
  9:['수술 시야 확보','충수가 붓고 벽이 약해져 있습니다.','주변 혈관과 장기를 보호하면서 간막을 노출하세요.'],
  9.5:['기저부 노출','충수와 간막이 연결돼 있습니다.','혈관이 보이지 않는 부위를 찾아 두 구조 사이에 공간을 확보하세요.'],
  10:['간막 처리','보조자가 견인을 유지하고 있습니다.','충수로 향하는 혈관을 확인하고 간막을 분리하세요.'],
  12:['국소 출혈','시야가 확보됐고 출혈점은 한 곳입니다.','출혈점을 확인하고 지혈하세요.'],
  13:['기저부 처리','기저부에 심한 괴사나 천공 소견은 없습니다.','주변 장을 확인하고 충수를 분리하세요.'],
  14:['검체 처리','절제된 충수가 보조 집게에 고정돼 있습니다.','복벽과 접촉하지 않게 검체를 회수하세요.'],
  15:['최종 점검','기복압을 낮춘 상태를 가정합니다. 확인한 부위 '+inspected.size+' / 2','출혈이나 벌어짐이 있는지 두 군데를 확인하세요.']
 }
 if(data[step]){
   let [title,chart,prompt]=data[step]
   $('title').textContent=title;$('chart').textContent=chart;$('prompt').textContent=prompt
 }
 if(step===7)$('chart').textContent='충수 기저부부터 끝까지 벽의 연속성과 주변 액체를 확인하세요. 시야를 회전해 가려진 면도 볼 수 있습니다.'
}
function allowJaw(yes){
 $('jawBar').hidden=!yes
 $('actions').inert=yes
 $('controls').classList.toggle('latched',yes)
 document.body.classList.toggle('latched',yes)
 $('releaseJaw').disabled=$('fireJaw').disabled=false
 if(yes){
   $('releaseJaw').textContent='다시 열기'
   $('fireJaw').textContent='봉합·절단'
   $('jawText').textContent='압착 유지'
   $('tag').textContent='시야를 돌려 봉합기 양끝을 확인하세요'
 }
}
function latchJaw(){
 const p=drag.plane,obstacle=checkVolume(p,angle,step)
 if(obstacle){cancel();inform(obstacle);return}
 lockedJaw={...drag,p:.62,angle,phase:step,began:performance.now(),firing:false}
 drag=null;requestHover=null
 pressDepth=1;hideAim();progress(0)
 approach(2,p,angle,.62)
 allowJaw(true);poseTissue(true)
 logAction('close',{target:[+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)],angle})
}
function reopen(reset=false){
 if(!lockedJaw||lockedJaw.firing&&!reset)return
 if(!reset)logAction('reopen')
 lockedJaw=null;allowJaw(false);pressDepth=0
 if(drag)drag=null
 resetGrip();poseTissue(true)
 if(!reset){rotate(0);say('봉합기를 열었습니다. 위치를 다시 맞출 수 있습니다.',true,2100)}
}
function fire(){
 const jaw=lockedJaw
 if(!jaw||jaw.firing||drag)return
 const obstacle=checkVolume(jaw.plane,jaw.angle,jaw.phase)
 if(obstacle){reopen();inform(obstacle);return}
 jaw.firing=true;jaw.start=performance.now()
 $('releaseJaw').disabled=$('fireJaw').disabled=true
 $('jawText').textContent='작동 중'
 $('tag').textContent='봉합과 절단을 진행합니다'
 logAction('fire',{inspection:+((jaw.start-jaw.began)*.001).toFixed(2),
   yaw:+yaw.toFixed(3),pitch:+pitch.toFixed(3),zoom:+zoom.toFixed(2)})
}
function serviceJaw(t){
 if(!lockedJaw)return
 const jaw=lockedJaw
 if(jaw.firing){
   let x=sat((t-jaw.start)/826)
   jaw.p=.62+.38*x
   progress(x)
   if(x>=1){
     drag=jaw;lockedJaw=null;allowJaw(false)
     finish();return
   }
 }
 pressDepth=1
 if(activePose)activePose.pressure=jaw.p
 else approach(2,jaw.plane,jaw.angle,jaw.p)
}
// Touch browsers can suppress a synthetic click immediately after a camera
// drag. Only accept a deliberate down/up pair entirely on the same button.
for(const id of ['fireJaw','releaseJaw']){
 const el=$(id)
 let pending=null,lastTouch=-Infinity
 el.addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch'&&e.isPrimary&&!el.disabled)
      pending={id:e.pointerId,x:e.clientX,y:e.clientY}
 })
 el.addEventListener('pointercancel',()=>{pending=null})
 el.addEventListener('pointerup',e=>{
   const down=pending;pending=null
   if(!down||e.pointerId!==down.id||!e.isPrimary||el.disabled)return
   const r=el.getBoundingClientRect(),x=e.clientX,y=e.clientY
   lastTouch=performance.now()
   if(x<r.left||x>r.right||y<r.top||y>r.bottom||Math.hypot(x-down.x,y-down.y)>11)return
   if(id==='fireJaw')fire()
   else reopen()
 })
 el.addEventListener('click',e=>{if(e.detail&&performance.now()-lastTouch<610){e.preventDefault();e.stopImmediatePropagation()}},true)
}
