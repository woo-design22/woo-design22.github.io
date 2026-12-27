'use strict'
let revision=false,returnTo=0,step=0,tool=0,angle=0,look=false,drag=null,errors=0,notes=[],started=0,elapsed=0
let inspected=new Set(),assist=false,marker=null,markedPoint=null,tipMessage='',messageUntil=0
const patients=[
 {name:'김민준',age:29,id:'A291',temperature:37.8,wbc:'13,200'},
 {name:'이현우',age:42,id:'A402',temperature:38.6,wbc:'17,800'}
]
const names={apron:'큰그물',plane:'기저부 옆 얇은 조직',ileum:'말단회장',bowel:'소장 고리',cecum:'맹장',meso:'충수간막',appendix:'충수',wall:'복벽',fat:'지방 조직',line:'간막 절단선',stump:'충수 절단면',bleed:'출혈점',fluid:'탁한 액체',hole:'벽 결손',flap:'검체 쪽 간막'}
const tools=['관찰','무손상 집게','자동봉합기','흡인기','클립 적용기','회수백','박리 겸자']
const phases=['응급실','마취와 안전 확인','복강 탐색','절제와 회수','종료 확인','회복과 경과']
const ico=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
function timeString(t){
 const s=Math.max(0,Math.floor(t/1000))
 return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')
}
function btn(id,text,fn,on=false,icon=null){
 let b=document.createElement('button')
 b.textContent=text;b.onclick=fn
 if(on)b.className='on'
 if(icon)b.insertAdjacentHTML('afterbegin',ico(icon))
 $(id).append(b);return b
}
function say(s,good=false,ms=4300){
 $('msg').textContent=s;$('msg').classList.toggle('good',good)
 messageUntil=performance.now()+ms
}
function wrong(s){
 logAction('retry',{reason:s});errors++
 if(!notes.includes(s))notes.push(s)
 say(s)
}
function openDialog(id){
 if(drag)cancel()
 if(id==='info'){$('briefTask').textContent=currentBrief();refreshDeviceHelp()}
 $(id).showModal()
 $(id).scrollTop=0
}
function closeDialog(id){$(id).close()}
async function largeView(){
 try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen()
 }catch{say('이 브라우저에서는 전체 화면을 사용할 수 없습니다.')}
}
function homeCamera(){zeroScope();yaw=0;pitch=0;zoom=1;hideAim()}
function start(v){
 stopTouch();stopDeviceCheck();resetCoach()
 reopen(true);beginRecord()
 if(drag)cancel()
 freeMotion=false;lens.uDebug.value=0;settle();resetExposure()
 $('resetBox').close()
 revision=false;variant=v;step=0;returnTo=0;errors=0;notes=[]
 started=performance.now();elapsed=0;angle=0
 inspected=new Set()
 access=false;opening=0;removed=cut=divided=bleed=look=false
 fluid=!!v
 homeCamera();resetMovement();anatomy()
 if(quickSurgery){
   independent=false;step=3.5
   yaw=-.159;pitch=-.109;zoom=1.07
   logAction('surgery-only')
 }
 coachEnabled=!independent
 $('selectedMode').textContent=modeTitle()
 show()
}
function goToCase(){
 if(step!==0||revision)return
 const brief=document.querySelector('aside')
 const question=$('prompt')
 question.tabIndex=-1
 question.focus({preventScroll:true})
 question.classList.remove('reading')
 void question.offsetWidth
 question.classList.add('reading')
 const vertical=brief.scrollHeight<=brief.clientHeight+1
 const smoothScroll=matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'
 if(vertical)brief.scrollIntoView({behavior:smoothScroll,block:'start'})
 else brief.scrollTo({top:$('title').getBoundingClientRect().top-brief.getBoundingClientRect().top+brief.scrollTop-6,behavior:smoothScroll})
}
function openAtlas(){
 settle()
 returnTo=step
 revision=true;step=22
 access=false;opening=0;removed=cut=divided=bleed=false;fluid=!!variant
 resetMovement();anatomy()
 pitch=-.135;yaw=-.18;zoom=1.09
 show()
}
function exitAtlas(){
 if(drag)cancel()
 freeMotion=false;lens.uDebug.value=0;resetMovement();anatomy()
 revision=false;step=returnTo
 if(step===22){removed=cut=divided=true;fluid=bleed=false;lift=desiredLift=1;anatomy()}
 homeCamera();show()
}
function hideAim(){
 $('aim').style.display='none'
 $('aim').classList.remove('lock')
 $('aim').style.setProperty('--hold','0%')
 if(!lockedJaw&&typeof stow==='function')stow()
}
function resetGrip(){
 drag=null;if(!lockedJaw)pressDepth=0
 $('bar').style.width='0'
 hideAim()
}
function patientHeader(){
 let p=patients[variant]
 $('caseNo').textContent='CASE 0'+(variant+1)
 $('who').textContent=p.name;$('demographics').textContent=p.age+'세 · 남'
 $('count').textContent=p.id
}
function setHeading(){
 let i=step<2?0:step<3.5?1:step<9?2:step<16?3:step<20?4:5
 $('phase').textContent=revision?'자유 관찰':'0'+(i+1)+'　'+phases[i]
 $('segments').innerHTML=revision?'':phases.map((s,j)=>'<span class="'+(i===j?'currentSegment':i>j?'doneSegment':'')+'"></span>').join('')
 if(quickSurgery&&!revision){
   const order=variant?[3.5,4,5,6,8,9,9.5,10,12,13,14,15]:[3.5,4,5,6,9,9.5,10,13,14,15]
   const at=order.indexOf(step)
   $('phase').textContent=at<0?'수술 조작 완료':'바로 수술하기　'+(at+1)+' / '+order.length
   $('segments').innerHTML=order.map((s,j)=>'<span class="'+(at<0||j<at?'doneSegment':j===at?'currentSegment':'')+'"></span>').join('')
 }
 displayTask()
 $('scopeLabel').textContent=''
 $('heroCode').textContent=['GENERAL SURGERY   /   01','GENERAL SURGERY   /   02','PRE-OP   /   SIGN IN'][step]||
 (step===22?'CASE   /   REVIEW':step===20?'PACU   /   01':'POSTOP   /   02')
 $('hero').textContent=['복강경 충수절제술','치료 방침 결정','마취 전 안전 확인'][step]||
 (step===22?'증례 검토':step===20?'회복실 인계':variant?'수술 후 4일째':'퇴원 전 확인')
 $('lede').textContent=step===0?'맹장에 붙은 충수를 제거합니다.':step===1?'환자와 치료 방법을 상의합니다.':step===2?'환자 정보와 마취 위험을 확인합니다.':step===22?'증례 진행 시간 '+timeString(elapsed)+'　·　재시도 '+errors+'회':step===20?'수술 중 소견을 바탕으로 다음 치료를 결정합니다.':variant?'열이 다시 오르고 복통이 심해졌습니다.':'회복 상태와 퇴원 후 계획을 검토합니다.'
 if(step===0)$('heroCode').textContent='가상 증례 0'+(variant+1)+'　·　의료 교육용 아님'
 if(quickSurgery&&step===22&&!revision){
   $('heroCode').textContent='바로 수술하기　·　증례 0'+(variant+1)
   $('hero').textContent='수술 조작 완료'
   $('lede').textContent='걸린 시간 '+timeString(elapsed)+'　·　다시 시도한 횟수 '+errors+'회'
 }
 $('heroActions').hidden=step!==0
}
function picker(on){
 const b=$('toolTrigger')
 on=!!(on&&b&&!lockedJaw&&!drag)
 if(on&&look)mode(false)
 $('toolPicker').hidden=!on
 if(b)b.setAttribute('aria-expanded',String(on))
}
function show(){
 resetCoach()
 picker(false)
 if(!freeMotion)pivot=null
 portBar()
 resetGrip();look=false;tool=0;marker=markedPoint=null;assist=false;tipMessage=''
 document.body.classList.remove('looking')
 $('marker').hidden=$('pin').hidden=true
 inside=revision||step>=3.5&&step<=17
 $('prompt').classList.remove('reading')
 enterExposure()
 if(wideView)focusView(false)
 left.visible=!!(inside&&lift>.85&&!removed)
 if(left.visible)place(left,grip,true)
 for(let k of ['controls','actions','tag','toolTip','toolGrid','widePrompt'])$(k).replaceChildren()
 say('')
 $('actions').className=''
 document.body.classList.toggle('lap',inside)
 document.body.classList.toggle('intro',!inside&&!theatreActive())
 document.body.classList.toggle('recovery',!inside&&step>=20&&step<22)
 document.body.classList.toggle('inspect',revision)
 patientHeader();setHeading()
 const v=variant,who=patients[v].name+'　'+patients[v].age+'세 · 남　/　'+patients[v].id
 $('tag').textContent=inside?(mobile?'시야 선택 후 드래그 · ＋로 확대':'우클릭 드래그로 시야 회전 · 휠로 확대'):''
 function card(title,chart,prompt){
   $('title').textContent=title;$('chart').textContent=chart;$('prompt').textContent=prompt
   if(step===0){
     const lines=chart.split('\n')
     const p=patients[v]
     $('chart').innerHTML='<div>'+lines[1]+'</div><div class="labs"><div><small>체온</small><b>'+p.temperature+'</b><em>°C</em></div><div><small>백혈구</small><b>'+p.wbc+'</b><em>/µL</em></div></div><span class="reportTitle">복부 조영 CT 판독</span>'+lines.at(-1).replace('조영 CT　','')
   }
 }
 function ask(title,chart,prompt,correct,...others){
   card(title,chart,prompt)
   let ix=floor(Math.random()*(others.length+1))
   others.splice(ix,0,[correct])
   others.forEach(([s,m],j)=>{
     let b=btn('actions',s,()=>{
       logAction('decision',{title,label:s,accepted:!m})
       if(m){b.classList.add('past');wrong(m)}else advance()
     })
     if(!m)answerTarget=b
     b.insertAdjacentHTML('afterbegin','<span class="letter">'+String.fromCharCode(65+j)+'</span>')
   })
 }
 function controls(){
   const select=btn('controls',revision?'관찰':'기구',()=>{
     if($('actions').classList.contains('tools'))picker($('toolPicker').hidden)
     else mode(false)
   },true,revision?'camIcon':'handsIcon')
   if($('actions').classList.contains('tools')){
     select.id='toolTrigger'
     select.setAttribute('aria-controls','toolGrid')
     select.setAttribute('aria-expanded','false')
     select.title='기구 선택'
   }
   btn('controls','시야',()=>mode(true),false,'camIcon')
   btn('controls','−',()=>magnify(-.15)).className='minus'
   btn('controls','＋',()=>magnify(.15)).className='plus'
   btn('controls','정면',homeCamera)
   if(revision)return
   const help=btn('controls','힌트',showHint,false,'hintIcon')
   help.className='hint';help.title='힌트 보기 · 목표가 보이도록 시야 맞추기 (H)'
   if([10,13].includes(step)){
      angle=step===10?45:60
      for(const d of [-15,15]){
        const spin=btn('controls',d<0?'↶ 15°':'↷ 15°',()=>rotate(d))
        spin.className='spin'
        spin.setAttribute('aria-label',(d<0?'반시계':'시계')+' 방향으로 15도 회전')
      }
      rotate(0)
   }
 }
 function hands(title,chart,prompt,hint){
   card(title,chart,prompt)
   tipMessage=hint
   $('actions').className='tools'
   tools.forEach((s,i)=>{
     const b=btn('actions',s,()=>choose(i),i===0)
     b.setAttribute('aria-pressed',String(i===0))
     b.innerHTML='<img draggable="false" src="tools/t'+i+'.png" alt=""><span>'+s+'</span><kbd>'+(i+1)+'</kbd>'
     const copy=btn('toolGrid',s,()=>choose(i),i===0)
     copy.setAttribute('aria-pressed',String(i===0))
     copy.innerHTML=b.firstElementChild.outerHTML+'<span>'+s+'</span>'
   })
   btn('toolGrid','닫기',()=>picker(false),false,'exitIcon')
   controls()
   $('toolTip').textContent=mobile?'':([10,13].includes(step)?'Q / E 회전　·　R 정면　·　1~7 기구 선택':'1~7 기구 선택　·　R 정면　·　H 힌트')
 }


 switch(step){
 case 0:ask('오른쪽 아랫배 통증',who+'\n'+(v?'36시간 전부터 오른쪽 아랫배가 점점 더 아프고, 걸으면 통증이 심해진다. 이 부위에 근육 경직과 반발통이 있다.\n38.6 °C　백혈구 17,800/µL\n조영 CT　충수 직경 14 mm. 충수 벽 일부가 조영되지 않는다. 충수 주변에 장 밖으로 새어 나온 것으로 보이는 공기와 액체가 있다. 뚜렷한 농양은 없다.':'14시간 전 배꼽 주위에서 시작된 통증이 오른쪽 아랫배로 옮겨갔다. 메스껍고 오른쪽 아랫배를 누르면 아프다.\n37.8 °C　백혈구 13,200/µL\n조영 CT　충수 직경 10 mm. 충수 벽이 두껍게 조영되고 주변 지방에 염증 소견이 있다. 충수결석, 장관 밖 공기, 농양은 없다.'),'영상 판독과 진찰을 종합하면 어떤 진단이 가장 타당할까요?',v?'천공이 의심되는 복잡성 충수염':'비복잡성 급성 충수염',[v?'비복잡성 충수염':'천공성 충수염',v?'조영되지 않는 충수 벽과 장 밖에 보이는 공기를 다시 확인하세요.':'직경만으로 천공을 판단할 수 없습니다. 벽과 주변 소견을 다시 보세요.'],['말단회장염','염증의 중심이 어느 장기인지 확인하세요.']);break
 case 1:ask('환자와 함께 결정한 치료',v?'초기 수액과 항생제 치료를 시작했다. 혈압은 유지되지만 국소 복막 자극이 뚜렷하다. 마취와 수술이 가능하며 환자는 수술에 동의했다.':'혈압은 안정적이다. 환자는 항생제 치료의 장단점과 재발 가능성, 수술 위험을 들은 뒤 이번 입원 중 수술을 원했다.','검사 결과와 환자의 뜻을 고려할 때 어떤 계획이 적절할까요?',v?'환자 상태를 안정시키면서 신속히 수술로 감염원을 제거한다':'입원 후 24시간 이내에 복강경 수술을 한다',['추적 진료 계획 없이 항생제만 처방하고 퇴원시킨다',v?'천공과 복막 자극 소견이 있습니다.':'일부 환자는 항생제로 치료할 수 있습니다. 이 환자가 선택한 치료와 퇴원 후 관리 계획을 살펴보세요.'],['먼저 피부를 통해 농양을 배액한다','배액할 농양이 영상에서 확인되지 않았습니다.']);break
 case 2:ask('마취 전 확인',who+'\n팔찌　'+(v?'A402':'A291')+'　/　동의서의 환자 정보와 수술명 일치\n알레르기와 마취기를 확인했고 산소포화도를 측정 중이다. 마지막으로 먹거나 마신 시각은 기록돼 있지 않다.','마취팀과 무엇을 확인할까요?','마지막 섭취 시각과 흡인 위험을 확인하고 기도 확보와 출혈에 대비한다',['수술실에 도착한 시각을 마지막 섭취 시각으로 기록한다','마지막으로 먹거나 마신 시각을 모를 때는 마취팀이 흡인 위험을 평가해야 합니다.']);break
 case 3:ask('절개 전 타임아웃','마취팀이 흡인 위험을 평가하고 전신마취를 시행했다. 환자와 수술명은 일치한다. 영상은 화면에 열려 있다.\n'+(v?'치료용 항생제를 투여 중이지만 언제 투여했는지 인계받지 못했다.':'예방적 항생제 처방은 있으나 투여 기록이 없다.'),'팀원 소개를 마쳤습니다. 절개 전에 무엇을 확인해야 할까요?','팀원들과 항생제 투여 여부와 시각, 수술 계획과 예상 위험을 소리 내어 확인한다',['처방이 있으니 투여도 마쳤다고 보고 수술을 시작한다','처방 기록만으로는 투여 여부를 알 수 없습니다. 실제 투여 시각을 확인하세요.']);break
 case 3.5:hands('시야 확보','복강경을 넣으니 렌즈에 김이 서렸습니다. 장 앞에 노란 지방막이 늘어져 있습니다.',scopePrompt(),'무손상 집게로 큰그물의 아래쪽을 잡고 위로 끌어올리세요.');break
 case 4:hands('소장과 대장이 만나는 곳','큰그물 아래 장이 드러났습니다. 복강에 가스를 넣고 포트를 삽입하는 장면은 생략했습니다.','‘관찰’을 고르고 맹장에 연결된 소장의 끝부분인 말단회장을 짚으세요.','정면 화면 위쪽에서 왼쪽 맹장으로 이어지는 장을 살펴보세요.');break
 case 5:hands('결장띠 따라가기','소장과 대장이 만나는 곳 아래로 끝이 막힌 주머니가 보입니다.','결장띠가 보이는 맹장을 짚으세요.','왼쪽의 주름진 굵은 장을 살펴보세요.');break
 case 6:hands('충수 기저부','결장띠가 모이는 곳에서 충수가 시작됩니다. 충수 끝이 향하는 방향은 환자마다 다릅니다.','충수가 맹장에서 시작하는 부위를 짚으세요.','붉은 관의 왼쪽 끝과 맹장의 경계를 살펴보세요.');break
 case 7:ask('수술 중 소견',v?'충수 끝 쪽에 벽이 끊겨 보이는 어두운 부위가 있다. 주위에는 탁한 액체가 고여 있고 기저부는 온전해 보인다.':'충수가 붓고 붉어져 있다. 벽 결손이나 농양, 고름은 보이지 않는다.','화면에서 확인한 소견을 수술 기록에 어떻게 남길까요?',v?'국소 천공 및 오염':'염증은 보이지만 뚜렷한 천공은 없음',[v?'염증은 보이지만 뚜렷한 천공은 없음':'국소 천공 및 오염','충수 끝의 벽과 주변 액체를 함께 보세요.']);if(independent){controls();$('controls').firstChild.innerHTML=ico('camIcon')+'관찰'}break
 case 8:hands('국소 오염 처리','탁한 액체가 충수 끝 아래에 고여 있습니다.','주변 장을 피해서 액체 위에 흡인기를 대고 길게 누르세요.','오른쪽 아래의 황갈색 액체를 찾으세요.');break
 case 9:hands('견인과 노출','붉고 부은 충수 벽은 쉽게 손상될 수 있습니다. 노란 충수간막의 혈관을 따라가며 집게를 댈 가장자리를 찾으세요.','무손상 집게로 충수간막 오른쪽을 잡고 아래로 천천히 당기세요. 초록 막대가 차면 놓으세요.','붉은 충수 바로 위, 노란 막의 오른쪽 부분을 잡으세요. 초록 막대가 차면 놓습니다.');break
 case 9.5:hands('기저부와 간막 사이','기저부와 간막 사이에 얇은 막이 있습니다. 주변 장과 혈관의 위치를 먼저 확인하세요.','박리 겸자로 얇은 부위를 잡고 오른쪽으로 천천히 끌어 벌리세요. 막대가 차면 놓으세요.','맹장과 노란 간막 사이에 옅은 막이 보입니다. 오른쪽으로 조금씩 벌리세요.');break
 case 10:hands('충수간막 분리','보조 집게가 충수간막을 당기고 있습니다. 충수동맥과 말단회장의 위치를 확인하세요.','자동봉합기를 돌려 간막 중앙에 대고 길게 누르세요. 기구가 닫히면 양끝과 사이에 물린 조직을 확인하세요.','이 화면에서는 90°로 맞추면 봉합선이 간막 중앙의 혈관을 가로지릅니다.');break
 case 11:ask('충수간막 절단선의 출혈','간막 절단선 한 곳에서 피가 납니다. 마취팀에 따르면 혈압은 안정적입니다.','다음 조치는 무엇일까요?','진행을 멈추고 마취팀과 환자 상태를 확인한 뒤 출혈 부위를 찾는다',['시야가 흐려도 충수부터 절단한다','먼저 시야와 출혈을 통제해야 합니다.'],['출혈 부위를 찾기 전에 간막 전체를 응고시킨다','주변 장과 혈관이 손상될 수 있습니다.']);break
 case 12:hands('출혈 부위 확인과 지혈','주변 장과 떨어진 작은 간막 혈관 한 곳에서 계속 피가 납니다.','클립 적용기를 출혈점에 대고 길게 누르세요.','간막 절단선 위쪽의 작은 진홍색 점을 찾아보세요.');break
 case 13:hands('기저부 봉합과 절단','이 증례에서는 충수 기저부를 봉합할 수 있습니다. 맹장 벽이나 회장이 함께 물리지 않는지 살피세요.','자동봉합기를 충수의 긴 축과 직각으로 맞추고, 맹장과 맞닿은 충수 쪽을 길게 누르세요.','이 게임의 정면 화면에서는 0°로 맞추면 봉합선이 세로가 됩니다.');break
 case 14:hands('검체 회수','절제한 충수가 보조 집게에 고정돼 있습니다. 복벽에 직접 닿지 않도록 회수합니다.','‘회수백’을 고른 뒤 충수 몸통을 잡고 화면 위쪽 ¼ 지점까지 끌어올려 놓으세요.','충수 가운데를 누른 채 화면 위쪽으로 끌어올리세요.');$('tag').textContent='↑　화면 상단 ¼까지 회수';break
 case 15:hands('최종 시야 점검','검체를 꺼냈습니다. 지금은 복강 안의 압력을 낮춘 상태로 가정합니다.\n확인한 부위　'+inspected.size+' / 2','‘관찰’을 고르고 맹장에 남은 충수 절단면과 간막 절단선을 각각 짚으세요. 피가 나거나 벌어진 곳이 있는지 살펴보세요.','맹장 옆의 짧은 세로 봉합선과 오른쪽 위의 긴 가로 봉합선을 확인하세요.');break
 case 16:ask('배액관이 필요할까요?','두 절단선 모두 출혈이나 벌어짐이 보이지 않습니다. 따로 빼내야 할 액체나 농양도 없습니다.','이 환자의 수술을 어떻게 마무리할까요?','배액관을 넣지 않고 수술 부위를 최종 점검한다',['염증이 있었으므로 예방적으로 배액관을 넣는다','복잡성 충수염에서도 모든 환자에게 배액관을 넣도록 권하지는 않습니다.']);break
 case 17:ask('거즈가 한 장 부족합니다','수술 전에 준비한 거즈는 10장입니다. 사용한 거즈 7장, 쓰지 않은 거즈 2장을 확인했습니다. 기구와 바늘 수는 맞습니다.','포트를 빼기 전에 무엇을 할까요?','팀에 알리고 수술 마무리 절차를 멈춘 뒤 거즈를 다시 세고 찾는다',['회복실로 옮긴 뒤 기록을 고친다','거즈 한 장의 위치가 확인되지 않았습니다.']);break
 case 18:ask('포트 제거와 상처 확인','계수대에서 거즈 한 장을 찾아 다시 세니 10장입니다. 복강과 포트 부위를 확인했습니다. 배꼽 포트의 지름은 12 mm입니다.','이 수술팀은 포트 부위를 어떻게 마무리할까요?','포트를 빼면서 출혈 여부를 살피고 배꼽 포트 자리의 근막을 봉합한다',['모든 포트 자리의 피부만 닫고 마친다','배꼽에 큰 포트를 쓴 경우에는 그 자리에 탈장이 생길 위험을 고려합니다.']);break
 case 19:ask('수술실 퇴실 전',who+'\n수술명과 계수 기록을 확인했습니다. 검체 라벨에는 환자 번호가 빠져 있습니다.','회복실 인계 전에 남은 일은 무엇일까요?','환자 정보와 검체 라벨을 대조해 번호를 적고 병리검사 의뢰와 회복 계획을 확인한다',['검체 라벨에 수술명만 적고 인계한다','검체가 어느 환자의 것인지 확인할 수 있어야 합니다.']);break
 case 20:ask('회복실 인계',v?'천공과 국소 오염이 있었고, 수술로 감염원을 제거했습니다. 호흡과 혈압이 안정됐습니다.':'천공은 없었고 염증이 생긴 충수를 제거했습니다. 호흡과 혈압이 안정됐습니다.','통증과 오심을 평가했습니다. 수술 후 항생제 계획은 어떻게 잡을까요?',v?'수술 후 항생제를 2~3일간 투여할 계획을 세우고 경과를 다시 평가한다':'다른 감염 소견이 없어 수술 후 항생제는 투여하지 않는다',[v?'감염원을 제거했으니 항생제를 바로 중단한다':'수술 전 염증 수치가 높았으니 일주일 더 투여한다','천공 여부와 감염원 제거 상태에 따라 구분하세요.']);break
 case 21:ask(v?'수술 후 4일째':'퇴원 전 평가',v?'열이 다시 38.7 °C까지 오르고 우하복부 통증이 심해졌습니다. 식사가 어렵고 맥박이 빨라졌습니다.':'열이 없고 걸을 수 있습니다. 식사와 경구 진통제 복용이 가능하며 상처에 발적이나 진물이 없습니다.','경과에 맞는 조치를 고르세요.',v?'복강 내 농양 등을 의심하고 활력징후와 진찰 소견을 다시 확인한 뒤 혈액·영상 검사를 한다':'퇴원해도 될지 평가한 뒤 다시 진료를 받을 증상과 병리 결과 확인 일정을 안내한다',[v?'진통제만 추가하고 예정대로 퇴원시킨다':'퇴원 후 경과를 설명하지 않고 진료를 마친다',v?'다시 열이 나고 통증이 심해지면 감염 등 합병증이 생겼는지 확인해야 합니다.':'발열, 악화되는 통증이나 상처 분비물이 생기면 재평가가 필요합니다.']);break
 case 22:if(revision){
 card('3D 해부 탐색','절제 전 시야입니다. 궁금한 구조를 짚어 이름과 이 증례에서의 의미를 확인하세요.','')
 controls()
 if(freeMotion)benchPanel()
 else{
   btn('actions',returnTo===22?'결과로 돌아가기':'증례로 돌아가기',exitAtlas,true)
   btn('actions','조직 반응 실험',openBench,false,'handsIcon')
 }
 break}
 if(quickSurgery){
   card('수술을 마쳤습니다',who+'\n'+(v?'국소 천공과 오염이 있었고 간막에서 출혈이 생겼습니다. 출혈 부위를 확인해 지혈했습니다.':'뚜렷한 천공은 없었습니다.')+' 충수를 꺼낸 뒤 두 절단면을 확인했습니다.\n\n진단과 수술 전 확인, 수술 마무리와 회복 단계의 문답은 건너뛰었습니다.',notes.length?'다시 시도한 동작':'이번에는 환자 기록부터 살펴볼까요?')
 }else card('증례 검토',who+'\n'+(v?'천공성 충수염 · 수술 후 4일째 발열 재발\n농양이 의심돼 추가 검사를 의뢰했습니다. 이 증례는 검사 결과가 나오기 전에 끝납니다.':'비복잡성 충수염 · 안정적으로 회복 중\n퇴원 후 주의할 증상과 병리 결과를 확인할 일정을 안내했습니다.')+'\n\n소요 시간　'+Math.floor(elapsed/1000)+'초　/　재시도 '+errors+'회',notes.length?'다시 살펴볼 판단':'판단과 기구 조작을 마쳤습니다. 이 기록은 수술 역량을 평가하지 않습니다.')
 if(notes.length){let a=document.createElement('article');a.textContent=notes.join('\n');$('actions').append(a)}
 if(quickSurgery)btn('actions','판단하고 수술하기',()=>enterGame(false,v),true)
 btn('actions','다른 증례 시작',()=>start(1-v),!quickSurgery)
 btn('actions','같은 증례 다시 하기',()=>start(v))
 btn('actions','처음 화면으로',returnHome)
 btn('actions','3D 해부 구조 복습',openAtlas);break
 }

 configurePractice()
 refreshExposure()
 if(quickSurgery&&!revision&&step===9&&!variant)$('chart').textContent='충수가 붓고 붉어져 있습니다. 뚜렷한 천공은 보이지 않습니다. 붉은 충수 벽을 피해 노란 충수간막을 잡으세요.'
 if(quickSurgery&&!revision&&step===8)$('chart').textContent='충수 끝에 작은 구멍이 보입니다. 그 아래에 탁한 액체가 고여 있습니다.'
 prepareCoach()
 if($('actions').classList.contains('tools'))$('widePrompt').textContent=$('prompt').textContent
 document.querySelector('aside').scrollTop=0
 if(window.scrollY)window.scrollTo({top:0,behavior:'instant'})
 resize()
 if(lightingReady)render(performance.now())
}
function advance(){
 recordStage();settle()
 step=step===3?3.5:step===3.5?4:step===9?(access?10:9.5):step===9.5?10:step+1
 if(quickSurgery){
   if(step===7)step=8
   if(step===11)step=12
   if(step===16)step=22
 }
 if(step===8&&!variant)step++
 if((step===11||step===12)&&!variant)step=13
 if((assist||coachEnabled||quickSurgery)&&!revision&&step>=4&&step<=16)homeCamera()
 if(step===3.5||step===4){homeCamera();yaw=-.159;pitch=-.109;zoom=1.07}
 if(step===7&&independent){homeCamera();pitch=-.073;zoom=1.28;focusOffset.set(1.26,-.14,0)}
 if((step===8||step===9&&!variant)&&independent){homeCamera();pitch=-.109;zoom=1.07}
 if(step===22)elapsed=performance.now()-started
 show()
}
// Atlas tags follow the exact triangle under the finger. A world-space
// point alone would drift off an ileal fold as it moves with ventilation.
const atlasBindings=new WeakMap()
function rememberSurface(q,hit){
 const m=hit.object,f=hit.face
 if(!f||!m.geometry?.attributes?.position)return
 const pos=m.geometry.attributes.position
 const corner=i=>V().fromBufferAttribute(pos,i)
 const weight=T.Triangle.getBarycoord(m.worldToLocal(hit.point.clone()),corner(f.a),corner(f.b),corner(f.c),V())
 if(!weight||!Number.isFinite(weight.x+weight.y+weight.z))return
 atlasBindings.set(q,{m,f,weight,seen:true,check:-1})
}
function followLabel(q,t){
 const binding=atlasBindings.get(q)
 if(!binding)return true
 const {m,f,weight:w}=binding,pos=m.geometry.attributes.position
 const corner=i=>V().fromBufferAttribute(pos,i)
 const p=corner(f.a).multiplyScalar(w.x).addScaledVector(corner(f.b),w.y).addScaledVector(corner(f.c),w.z)
 const global=m.localToWorld(p)
 q.copy(global).sub(body.position)
 if(t>=binding.check||t<binding.check-160){
   binding.check=t+123
   const d=global.clone().sub(cam.position)
   const test=new T.Raycaster(cam.position,d.clone().normalize(),.32,d.length()-.047)
   binding.seen=!test.intersectObjects(interactiveMeshes(),false).length
 }
 return binding.seen
}
function describe(a){
 const label=a.n==='meso'&&a.vessel?'충수간막 내 혈관':a.n==='appendix'&&a.uv.x<.209?'충수 기저부':names[a.n]
 markedPoint=a.q
 $('pin').hidden=false;$('pin').textContent=label
 $('title').textContent=label
 $('chart').textContent=({
   ileum:'소장의 마지막 구간입니다. 말단회장이 맹장에 들어가는 곳을 기준으로 충수 기저부의 위치를 가늠합니다.',
   cecum:'대장의 시작 부분입니다. 장벽을 따라 이어지는 옅은 결장띠가 충수 기저부에서 만납니다.',
   meso:a.vessel?'모형에 표시한 혈관 다발입니다. 혈관의 실제 주행과 가지 수는 사람마다 다릅니다.':'충수를 지지하고 충수동맥을 감싸는 복막 주름입니다. 지방층이 두꺼우면 혈관이 가려지기도 합니다.',
   appendix:a.uv.x<.209?'맹장과 충수가 만나는 부분입니다. 몸통보다 붓기가 덜한 상태를 가정했습니다.':'맹장에서 뻗어 나온 가느다란 관입니다. '+(variant?'충수가 붓고 끝 쪽 벽에 작은 구멍이 보입니다.':'충수가 붓고 붉어졌지만 벽은 이어져 있습니다.')+' 충수 끝이 향하는 방향은 사람마다 다릅니다.',
   plane:'충수 기저부와 간막 사이의 성긴 결합조직을 단순화했습니다. 실제 조직의 두께와 혈관 주행은 다를 수 있습니다.',
   hole:'충수 벽의 국소 결손을 어둡게 표시했습니다. 실제 천공은 이렇게 분명하지 않을 수 있습니다.',
   fluid:'천공에 동반된 탁한 액체입니다. 색만으로 감염 여부를 확정할 수 없습니다.',
   fat:'내장 주변 지방 조직입니다. 염증 부위가 주변 지방에 가려지기도 합니다.',
   bowel:'주변 소장 고리입니다. 충수와 구별해 보호해야 합니다.',
   wall:'복강의 경계를 이루는 벽입니다. 뒤쪽의 복잡한 구조는 생략했습니다.'
 })[a.n]||label
 $('prompt').textContent='다른 곳을 짚어 비교해 보세요.'
}
// Guide the player toward a visible part of the fold with space around
// the jaws. The model anchor, the collision test and the seam are unchanged.
function recommendedSpot(n){
 if(n===10&&primarySheet)return pickPoint(primarySheet,.559,.583)
 return attachmentAt(n)
}
function updateLabels(t=performance.now()){
 $('zoomLabel').textContent=inside?zoom.toFixed(2)+'×':''
 if(!inside)return
 if(!marker&&!markedPoint)return
 const rect=canvas.getBoundingClientRect()
 if(marker){
    const target=step===7?evidenceSite(seenField.has('wall')?'space':'wall'):recommendedSpot(step)
    marker.copy(target)
 }
 for(let [id,p] of [['marker',marker],['pin',markedPoint]]){
    if(!p)continue
    const el=$(id)
    if(id==='pin'&&!followLabel(p,t)){el.hidden=true;continue}
    const pt=projectToView(p)
    let x=pt.x-rect.x,y=pt.y-rect.y
    el.hidden=x<0||y<0||x>rect.width||y>rect.height||sq(x/rect.width*2-1)+sq(y/rect.height*2-1)>1.319
    if(el.hidden)continue
    if(id==='marker')drawDragRoute(rect,x,y)
    if(id==='pin'){
       const pad=el.offsetWidth*.5+5
       const center=clamp(x,pad,rect.width-pad)
       el.classList.toggle('below',y<89)
       el.style.setProperty('--pin-offset',(x-center)+'px')
       x=center
    }
    el.style.left=x+'px'
    el.style.top=y+'px'
 }
}

