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
 const p=drag?.apron?drag.tip:drag?.retract?grip:drag?.retrieve?dynamic.position:activePose?.p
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
 seenField.clear()
 sessionData=[];reviews=[];hintCount=0;activity=null
 sessionStart=performance.now()
}
function exportRecord(){
 const result={
   format:'lap-case/2',build:'2.5.2',scenario:variant+1,mode:independent?'직접 판단':'안내',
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
    $('actions').insertAdjacentHTML('afterbegin','<div class="outcome"><span>단서 '+hintCount+'회</span><span>다시 잡기 '+sessionData.filter(m=>m.type==='regrip').length+'회</span><span>다시 열기 '+sessionData.filter(m=>m.type==='reopen').length+'회</span></div>')
    decisionReview()
    visionReview()
    btn('actions','조작 기록 저장 · JSON',exportRecord)
 }
 if(!inside||revision)return
 if(step===10||step===9.5){
    let b=btn('controls','다시 잡기',regrip)
    b.className='redo'
 }
 if([10,13].includes(step)&&!independent){
    $('prompt').textContent=step===10?
      '자동봉합기를 돌려 혈관 다발을 가로지르도록 맞추세요. 간막 중앙을 길게 눌러 봉합기를 닫은 뒤 위치를 확인하세요.':
      '자동봉합기를 충수의 긴 축과 직각으로 맞추세요. 기저부를 길게 눌러 봉합기를 닫고 주변 장이 함께 물리지 않았는지 살펴보세요.'
 }
 if(!independent)return
 const data={
  4:['회맹부 탐색','큰그물 아래 장이 드러났습니다. 오른쪽 아랫배를 살펴보세요.','대장과 이어지는 소장의 끝부분을 찾으세요.'],
  5:['해부학적 기준점','소장을 따라가 대장과 만나는 부위를 찾았습니다.','결장띠가 보이는 대장의 시작 부분을 확인하세요.'],
  6:['기저부 확인','맹장의 표면과 장이 이어지는 방향을 확인했습니다.','절제할 구조가 어디에서 시작하는지 짚으세요.'],
  8:['시야 확보','충수 끝 쪽에 액체가 고여 있습니다.','오염 부위를 확인하고 시야를 확보하세요.'],
  9:['수술 시야 확보','충수가 붓고 벽이 약해져 있습니다.','주변 혈관과 장기를 보호하면서 간막을 노출하세요.'],
  9.5:['기저부 노출','충수와 간막이 연결돼 있습니다.','주변 장과 혈관의 위치를 확인하고 두 구조 사이에 공간을 확보하세요.'],
  10:['간막 처리','보조자가 견인을 유지하고 있습니다.','충수로 향하는 혈관을 확인하고 간막을 분리하세요.'],
  12:['국소 출혈','간막의 한 곳에서 출혈이 보입니다.','출혈점을 확인하고 지혈하세요.'],
  13:['충수 기저부 분리','기저부에 심한 괴사나 천공 소견은 없습니다.','주변 장과의 경계를 확인하고 충수를 분리하세요.'],
  14:['검체 회수','절제된 충수가 보조 집게에 고정돼 있습니다.','복벽과 접촉하지 않게 검체를 회수하세요.'],
  15:['최종 점검','기복압을 낮춘 상태를 가정합니다. 확인한 부위 '+inspected.size+' / 2','출혈이나 벌어짐이 있는지 두 군데를 확인하세요.']
 }
 if(data[step]){
   let [title,chart,prompt]=data[step]
   $('title').textContent=title;$('chart').textContent=chart;$('prompt').textContent=prompt
 }
 if(step===7)surveyPanel()
}
function allowJaw(yes){
 displayTask()
 $('fireJaw').classList.remove('blocked')
 $('jawBar').hidden=!yes
 $('actions').inert=yes
 $('controls').classList.toggle('latched',yes)
 document.body.classList.toggle('latched',yes)
 $('releaseJaw').disabled=$('fireJaw').disabled=false
 if(yes){
   $('releaseJaw').textContent='다시 열기'
   $('fireJaw').textContent='봉합·절단'
   $('jawText').textContent='압착 유지'
   $('tag').textContent='봉합기 양끝과 그 사이에 물린 조직을 확인하세요'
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
 if(!reset){rotate(0);say('봉합기를 열었습니다. 위치를 다시 맞추세요.',true,2100)}
}
function fire(){
 const jaw=lockedJaw
 if(!jaw||jaw.firing||drag)return
 const sight=jawSight(jaw)
 if(sight){
   logAction('lost-view',{reason:sight})
   say(sight==='outside'?'봉합기 일부가 화면을 벗어났습니다. 정면으로 돌아가거나 시야를 넓히세요.':'다른 조직이 봉합기를 가립니다. 시야를 돌려 봉합기 전체가 보이게 하세요.')
   return
 }
 const obstacle=checkVolume(jaw.plane,jaw.angle,jaw.phase)
 if(obstacle){reopen();inform(obstacle);return}
 jaw.firing=true;jaw.start=performance.now()
 displayTask()
 $('releaseJaw').disabled=$('fireJaw').disabled=true
 $('jawText').textContent='작동 중'
 $('tag').textContent='봉합과 절단을 진행합니다'
 logAction('fire',{inspection:+((jaw.start-jaw.began)*.001).toFixed(2),
   yaw:+yaw.toFixed(3),pitch:+pitch.toFixed(3),zoom:+zoom.toFixed(2)})
}
function serviceJaw(t){
 if(!lockedJaw)return
 const jaw=lockedJaw
 updateJawView(jaw,t)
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
// Reopening immediately hides the bar. Some browsers then dispatch the
// compatibility click to the control newly revealed beneath that same tap.
// Consume only the tail of that gesture. A new pointer or keyboard action works.
let jawTap=null
window.addEventListener('pointerdown',()=>{jawTap=null},true)
window.addEventListener('click',e=>{
 const t=jawTap
 if(!t||!e.detail||performance.now()-t.at>640)return
 if(Math.hypot(e.clientX-t.x,e.clientY-t.y)>22)return
 jawTap=null;e.preventDefault();e.stopImmediatePropagation()
},true)
for(const id of ['fireJaw','releaseJaw']){
 const el=$(id)
 let pending=null
 el.addEventListener('touchend',e=>{
    if(jawTap&&e.cancelable&&!e.touches.length)e.preventDefault()
 },{passive:false})
 el.addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch'&&e.isPrimary&&!el.disabled)
      pending={id:e.pointerId,x:e.clientX,y:e.clientY}
 })
 el.addEventListener('pointercancel',()=>{pending=null})
 el.addEventListener('pointerup',e=>{
   const down=pending;pending=null
   if(!down||e.pointerId!==down.id||!e.isPrimary||el.disabled)return
   const r=el.getBoundingClientRect(),x=e.clientX,y=e.clientY
   jawTap={x,y,at:performance.now()}
   if(x<r.left||x>r.right||y<r.top||y>r.bottom||Math.hypot(x-down.x,y-down.y)>11)return
   if(id==='fireJaw')fire()
   else reopen()
 })
}

// In the unprompted route, the player records anatomical observations
// before choosing a gross description. This is not a pathology result.
let seenField=new Set()
function evidenceSite(zone){
 if(zone==='wall')return pickPoint(appendix,variant?.794:.875,variant?.461:.5)
 return variant?poolCenter.clone():V(2.24,-1.88,-.11)
}
function surveyGuide(){
 if(!independent||step!==7||revision)return
 let missing=seenField.has('wall')?'space':'wall'
 if(seenField.size===2){say('두 곳에서 확인한 내용을 바탕으로 수술 기록을 고르세요.',true);return}
 hintCount++;logAction('hint',{site:missing})
 assist=true
 mode(false);homeCamera()
 zoom=1.45;yaw=0;pitch=-.073;focusOffset.set(1.34,-.48,0)
 marker=evidenceSite(missing);$('marker').hidden=false
 say(missing==='wall'?'충수 끝 쪽에 벽이 끊긴 곳이 있는지 살펴보세요.':'충수 바로 아래에 고인 액체가 있는지 살펴보세요.',true)
}
function surveyPanel(){
 const a=seenField.has('wall'),b=seenField.has('space')
 $('title').textContent='절제 전 육안 소견'
 $('chart').textContent=(a?'✓　충수 끝의 벽　'+(variant?'국소 결손이 보입니다.':'뚜렷하게 끊긴 곳이 없습니다.'):'○　충수 끝의 벽')+'\n'+
 (b?'✓　주변 공간　'+(variant?'탁한 액체가 보입니다.':'고인 액체가 보이지 않습니다.'):'○　주변 공간')
 const ready=a&&b
 displayTask()
 $('prompt').textContent=ready?'관찰한 범위에서 수술 기록에 남길 소견을 고르세요.':'충수 끝 쪽의 벽과 그 아래 공간을 각각 짚으세요. 벽이 끊겼거나 액체가 고인 곳이 보이면 그곳을 짚으세요.'
 $('tag').textContent=ready?'두 곳 확인　·　소견을 선택하세요':'관찰한 부위　'+seenField.size+' / 2'
 for(let b of $('actions').querySelectorAll('button'))b.disabled=!ready
}
function surveyPick(a){
 if(!a){say('화면 안의 구조를 짚으세요.');return}
 const {q,n,uv}=a
 let distal=n==='hole'||(n==='appendix'&&(variant?
    sq((uv.x-.794)/.069)+sq((uv.y-.461)/.17)<1:uv.x>.661))
 let beneath=variant?n==='fluid':n==='wall'&&q.x>.57&&q.x<3.97&&q.y<-.72&&q.y>-2.86
 if(!distal&&!beneath){
    say(n==='appendix'?'충수의 끝 쪽을 따라가며 벽 상태를 확인하세요.':'충수 끝의 벽과 그 바로 아래 공간을 확인합니다.')
    return
 }
 const key=distal?'wall':'space'
 if(seenField.has(key)){say('이미 확인한 곳입니다.',true,1500);return}
 seenField.add(key)
 logAction('observation',{site:key,structure:n,position:q.toArray().map(x=>+x.toFixed(3)),yaw:+yaw.toFixed(3),pitch:+pitch.toFixed(3),zoom:+zoom.toFixed(2)})
 if(activity)activity.touched++
 marker=null;$('marker').hidden=true
 say(seenField.size===1?'한 곳을 기록했습니다. 다른 부위도 확인하세요.':'두 소견을 기록했습니다.',true,1650)
 surveyPanel()
}

function decisionReasons(n,v){
 const notes={
   0:['clinical',v?'국소 복막 자극과 충수 벽 조영 결손, 장관 밖 공기를 함께 봤습니다.':'이동한 통증과 염증의 중심을 함께 확인했습니다. CT에서 합병증을 시사하는 소견은 뚜렷하지 않았습니다.'],
   1:['clinical',v?'뚜렷한 농양이 없고 천공과 국소 복막 자극이 의심되는 상황입니다.':'항생제 치료를 포함한 선택지를 설명한 뒤 환자가 이번 입원 중 수술을 원했습니다.'],
   2:['safe','섭취한 시각이 비어 있었습니다. 응급수술에서도 흡인 위험을 팀과 공유해야 합니다.'],
   3:['safe',v?'치료용 항생제를 투여 중이지만 마지막 투여 시각을 인계받지 못했습니다.':'처방 기록만으로는 예방적 항생제 투여를 확인할 수 없었습니다.'],
   7:['anatomy',v?'충수 벽에 결손이 있고 주변에 탁한 액체가 있었습니다. 액체 색만으로 천공을 판정할 수는 없습니다.':'관찰한 시야에서는 벽이 이어지고 액체가 고이지 않았습니다. 육안 소견과 최종 병리 결과는 다를 수 있습니다.'],
   11:['operation','간막 절단 후 새 출혈이 보였습니다. 지혈 전에는 다음 절제 단계를 보류했습니다.'],
   16:['operation','두 절단선에 출혈이 없고 남아 있는 오염이나 배액할 농양도 보이지 않았습니다.'],
   17:['safe','사용 후 7장과 미사용 2장을 더하면 9장입니다. 빠진 한 장의 위치를 확인한 뒤 계수를 맞췄습니다.'],
   18:['operation','지름 12 mm의 배꼽 포트 자리에 근막 결손이 남았습니다. 이 부위를 봉합하라는 권고를 뒷받침하는 근거는 제한적입니다.'],
   19:['safe','검체 라벨에는 환자 번호가 없었습니다. 수술명만으로 환자를 구별할 수 없습니다.'],
   20:['after',v?'국소 천공이 있었고 감염원을 제거한 것으로 가정했습니다. 치료 기간은 환자의 반응과 함께 재평가합니다.':'천공은 없었고 감염원은 제거했습니다. 항생제가 필요한 다른 감염도 없었습니다.'],
   21:['after',v?'열이 다시 나고 오른쪽 아랫배가 더 아파졌으며 맥박도 빨라졌습니다. 추가 검사가 필요합니다. 아직 농양으로 확진된 상태는 아닙니다.':'식사와 보행이 가능했고 열이 없었습니다. 퇴원한 뒤에도 악화 신호와 병리 결과를 확인할 계획이 필요합니다.']
 }
 return notes[n]
}
function decisionReview(){
 const choices=sessionData.filter(x=>x.type==='decision')
 const accepted=choices.filter(x=>x.accepted)
 if(!accepted.length)return
 let details=document.createElement('details')
 details.className='judgment'
 let summary=document.createElement('summary')
 summary.textContent='판단 근거 다시 보기　'+accepted.length+'건'
 details.append(summary)
 for(let v of accepted){
   let reason=decisionReasons(v.stage,variant)
   if(!reason)continue
   const group=document.createElement('div')
   const title=document.createElement('b')
   title.textContent=v.title;group.append(title)
   const missed=choices.filter(a=>a.stage===v.stage&&!a.accepted)
   for(let x of missed){
     const old=document.createElement('small')
     old.textContent='앞선 선택　'+x.label;group.append(old)
   }
   const chosen=document.createElement('span')
   chosen.textContent=v.label;group.append(chosen)
   const why=document.createElement('p')
   why.textContent=reason[1];group.append(why)
   const source=document.createElement('a')
   source.href='evidence.html#'+reason[0];source.target='_blank';source.rel='noopener'
   source.textContent='관련 자료와 한계 ↗';group.append(source)
   details.append(group)
 }
 const line=$('actions').querySelector('.outcome')
 if(line)line.after(details);else $('actions').prepend(details)
}
