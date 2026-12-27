'use strict'
// A route selects which stages the player visits. Assistance never submits
// an answer, grips tissue, closes a jaw or triggers a cut.
let quickSurgery=false,coachEnabled=true,answerTarget=null,coachFocus=null
let coachMode='',coachCheck=0,coachLost=false
const modeTitle=()=>quickSurgery?'바로 수술하기':'판단하고 수술하기'
function enterGame(quick,v=0){
 quickSurgery=quick;independent=false
 document.body.classList.remove('launching')
 document.body.classList.toggle('surgery-only',quick)
 start(v)
}
function returnHome(){
 if($('resetBox').open)$('resetBox').close()
 if($('info').open)$('info').close()
 stopTouch();stopDeviceCheck();reopen(true)
 if(wideView)focusView(false)
 picker(false);resetCoach();inside=false;revision=false
 document.body.classList.add('launching')
 $('launch').scrollTop=0
 $('quickMode').focus({preventScroll:true})
}
function highlightCoach(b){
 if(b===coachFocus)return
 if(coachFocus)coachFocus.removeAttribute('data-hint')
 coachFocus=b
 if(b)b.setAttribute('data-hint','next')
}
function clearCoachTarget(){
 if(marker||!$('marker').hidden){marker=null;$('marker').hidden=true}
 if(!$('dragRoute').hidden)$('dragRoute').hidden=true
}
function resetCoach(){
 highlightCoach(null);clearCoachTarget()
 coachMode='';answerTarget=null;coachLost=false;coachCheck=0
 $('choiceHelp').hidden=true
 $('choiceHint').setAttribute('aria-pressed','false')
 $('choiceText').textContent=''
 $('coachBar').hidden=true
 $('coachAction').hidden=true
 $('coachText').textContent=''
 $('coachBar').classList.remove('release')
 document.body.classList.remove('coached')
}
function answerHint(){
 if(!answerTarget||answerTarget.disabled||drag||lockedJaw)return
 let open=$('choiceHint').getAttribute('aria-pressed')!=='true'
 $('choiceHint').setAttribute('aria-pressed',String(open))
 $('choiceText').textContent=open?'노란 테두리의 '+answerTarget.querySelector('.letter').textContent+' 버튼을 누르세요.':''
 highlightCoach(open?answerTarget:null)
 if(!open)return
 hintCount++;logAction('hint',{kind:'decision'})
 // Bring the actual choice into view even when the operating field is sticky.
 requestAnimationFrame(()=>{
   if(!answerTarget||coachFocus!==answerTarget)return
   const panel=document.querySelector('aside'),r=answerTarget.getBoundingClientRect()
   const lower=Math.min(innerHeight,panel.getBoundingClientRect().bottom)
   if(r.bottom>lower-10){
     if(getComputedStyle(panel).overflowY==='auto')panel.scrollTop+=r.bottom-lower+12
     else window.scrollBy({top:r.bottom-lower+12,behavior:'instant'})
   }
 })
}
function inSurvey(){return step===7&&independent&&seenField.size<2}
function wantsCoach(){return !revision&&inside&&(step in needed||inSurvey())}
function prepareCoach(){
 if(answerTarget)$('choiceHelp').hidden=!!answerTarget.disabled
 if(wantsCoach()&&coachEnabled){
   $('coachBar').hidden=false;document.body.classList.add('coached')
 }
}
function hideCoach(){
 if(drag||lockedJaw?.firing)return
 coachEnabled=false
 highlightCoach(null);clearCoachTarget()
 $('coachBar').hidden=true;coachMode=''
 document.body.classList.remove('coached')
 resize()
}
function restoreCoachView(){
 if(drag||lockedJaw?.firing)return
 if(wideView&&!wantsCoach())focusView(false)
 if(!lockedJaw&&look)mode(false)
 homeCamera();coachCheck=0;coachLost=false
 if(inSurvey()){
   zoom=1.45;pitch=-.073;focusOffset.set(1.34,-.48,0)
 }else if(!lockedJaw){
   if([3.5,4].includes(step)){yaw=-.159;pitch=-.109;zoom=1.07}
   else if([6,9,9.5,10,12,13,15].includes(step))centerOnTarget()
 }
}
function showHint(){
 if(drag||lockedJaw?.firing||revision||document.body.classList.contains('launching'))return
 if(answerTarget&&!answerTarget.disabled){answerHint();return}
 if(!wantsCoach())return
 hintCount++;logAction('hint',{kind:'action'})
 assist=true
 if(!independent)coachEnabled=true
 picker(false);say('')
 $('coachBar').hidden=false;document.body.classList.add('coached')
 restoreCoachView()
 resize()
}
function coachLine(text,target=null,action='',button=''){
 const b=$('coachAction')
 if($('coachText').textContent!==text)$('coachText').textContent=text
 if(coachMode!==action||b.textContent!==button){
   coachMode=action;b.hidden=!action;b.textContent=button
 }
 highlightCoach(action?b:target)
}
$('coachAction').addEventListener('click',()=>{
 if(drag||revision||!wantsCoach()||$('coachBar').hidden)return
 if(coachMode==='view')restoreCoachView()
 if(lockedJaw||scopeHaze())return
 if(coachMode==='tool'&&step in needed)choose(needed[step])
 else if(coachMode==='angle'&&(step===10||step===13)&&tool===2){
   const goal=step===10?90:0
   logAction('guided-rotation',{from:angle,to:goal})
   rotate(goal-angle)
 }
 else if(coachMode==='back')mode(false)
})
function assistedPoint(e){
 if(!quickSurgery||!marker||$('marker').hidden||$('coachBar').hidden||look||drag||lockedJaw||scopeHaze()||tool!==needed[step])return e
 const a=$('marker').getBoundingClientRect()
 if(Math.hypot(e.clientX-a.left-a.width/2,e.clientY-a.top-a.height/2)>a.width*.5)return e
 // This only redirects the screen ray. All surface, vessel, angle, visibility
 // and instrument-volume checks still run on the actual current 3D scene.
 const pt=projectToView(recommendedSpot(step))
 logAction('guided-aim',{offset:Math.round(Math.hypot(pt.x-e.clientX,pt.y-e.clientY))})
 return {clientX:pt.x,clientY:pt.y}
}
function dragVector(r,y){
 if(step===3.5)return [0,-apronSpan(r)-4]
 if(step===9)return [0,r.height*min(zoom,1.32)*.189+1]
 if(step===9.5)return [max(31,r.width*.096)*1.15,0]
 if(step===14)return [0,min(-12,r.height*.214-y)]
 return null
}
function drawDragRoute(rect,x,y){
 const line=$('dragRoute')
 if($('coachBar').hidden)return
 const delta=dragVector(rect,y)
 if(!delta){if(!line.hidden)line.hidden=true;return}
 const [dx,dy]=delta
 line.hidden=false
 line.style.left=x+'px';line.style.top=y+'px'
 line.style.width=Math.hypot(dx,dy)+'px'
 line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
}
function coachDrag(){
 const d=drag
 if(marker){marker=null;$('marker').hidden=true}
 if(d.orbit){clearCoachTarget();return coachLine('시야를 맞췄으면 손을 떼세요.')}
 const r=canvas.getBoundingClientRect()
 drawDragRoute(r,d.x-r.left,d.y-r.top)
 const ready=d.apron?d.p>=.94&&scopeAccess.travel>.81&&scopeAccess.visibleUnder:d.p>=1
 $('coachBar').classList.toggle('release',!!ready)
 if(ready)return coachLine('이제 손을 떼세요.')
 if(d.apron&&d.p>=.94)return coachLine('그대로 누르고 잠시 기다리세요.')
 if(d.apron||d.retrieve)return coachLine('누른 채 화살표 끝까지 위로 끌어올리세요.')
 if(d.retract)return coachLine('누른 채 화살표 끝까지 아래로 당기세요.')
 if(d.spread)return coachLine('누른 채 화살표 끝까지 오른쪽으로 당기세요.')
 return coachLine('움직이지 말고 그대로 누르고 계세요.')
}

const coachLandmarks={
 3.5:'노란 원을 위로 끌어올린 뒤 잠깐 기다리세요.',
 4:'소장 끝에 표시된 노란 원을 누르세요.',
 5:'맹장에 표시된 노란 원을 누르세요.',
 6:'충수가 시작되는 곳의 노란 원을 누르세요.',
 8:'액체 위의 노란 원을 길게 누르세요.',
 9:'노란 원을 누른 채 아래로 당기세요.',
 9.5:'노란 원을 누른 채 오른쪽으로 당기세요.',
 10:'간막의 노란 원을 길게 눌러 봉합기를 닫으세요.',
 12:'출혈점 위의 노란 원을 길게 누르세요.',
 13:'충수 뿌리의 노란 원을 길게 눌러 봉합기를 닫으세요.',
 14:'노란 원을 누른 채 위로 끌어올리세요.'
}
function coachOffScreen(pt){
 const r=canvas.getBoundingClientRect()
 const x=pt.x-r.left,y=pt.y-r.top
 if(x<18||y<18||x>r.width-18||y>r.height-18||sq(x/r.width*2-1)+sq(y/r.height*2-1)>1.27)return true
 const vector=dragVector(r,y)
 if(vector&&(x+vector[0]>r.width-10||y+vector[1]<10||y+vector[1]>r.height-10))return true
 // Sample occlusion only after a view change, including a pinch or orbit.
 const key=[step,zoom,yaw,pitch,focusOffset.x,focusOffset.y,r.width,r.height,inspected.size].join('/')
 if(coachCheck!==key){
   coachCheck=key
   const a=contact({clientX:pt.x,clientY:pt.y})
   coachLost=!a||(!inSurvey()&&placement(a)!=='')
 }
 return coachLost
}
function updateCoach(){
 if(revision||!inside)return
 if(step===7&&independent&&!inSurvey()){
   if($('choiceHelp').hidden){
     hideCoach();$('choiceHelp').hidden=false
     if(wideView)focusView(false)
   }
   return
 }
 if(!wantsCoach()||$('coachBar').hidden)return
 const line=coachLine
 if(!lightingReady)return line('수술 화면을 불러오고 있습니다.')
 if(drag)return coachDrag()
 if($('coachBar').classList.contains('release'))$('coachBar').classList.remove('release')
 if(lockedJaw){
   clearCoachTarget()
   if(lockedJaw.firing)return line('봉합기가 작동 중입니다. 잠시 기다리세요.')
   if(lockedJaw.sight)return line('‘정면 보기’를 누르세요.',null,'view','정면 보기')
   return line('양끝과 물린 조직을 확인한 뒤 ‘봉합·절단’을 누르세요.',$('fireJaw'))
 }
 if(!$('toolPicker').hidden){
   clearCoachTarget()
   const i=scopeHaze()?tools.length:needed[step]
   const b=$('toolGrid').children[i]
   return line('‘'+(tools[i]||'닫기')+'’ 버튼을 누르세요.',b)
 }
 if(scopeHaze()){
   clearCoachTarget()
   if(scopeAccess.cleaning)return line('렌즈를 닦고 있습니다. 잠시 기다리세요.')
   return line('오른쪽 위 ‘렌즈 닦기’를 누르세요.',$('wipeLens'))
 }
 if(look){
   clearCoachTarget()
   return line('‘기구 조작’을 누르세요.',null,'back','기구 조작')
 }
 if(!inSurvey()&&needed[step]!==tool){
   clearCoachTarget()
   return line('‘'+tools[needed[step]]+'’ 버튼을 누르세요.',null,'tool',tools[needed[step]])
 }
 if((step===10||step===13)&&angle!==(step===10?90:0)){
   clearCoachTarget()
   const label=(step===10?'90':'0')+'°로 맞추기'
   return line('‘'+label+'’를 누르세요.',null,'angle',label)
 }
 const target=inSurvey()?evidenceSite(seenField.has('wall')?'space':'wall'):recommendedSpot(step)
 if(coachOffScreen(projectToView(target))){
   clearCoachTarget()
   return line('‘위치 찾기’를 누르세요.',null,'view','위치 찾기')
 }
 if(!marker)marker=target
 if(inSurvey())return line(seenField.has('wall')?'충수 아래쪽의 노란 원을 누르세요.':'충수 끝의 노란 원을 누르세요.')
 if(step===15)return line('노란 원을 눌러 '+(inspected.has('stump')?'간막 절단선':'충수 절단면')+'을 확인하세요.')
 line(coachLandmarks[step])
}
