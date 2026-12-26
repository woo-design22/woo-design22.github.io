'use strict'
let revision=false,returnTo=0,step=0,tool=0,angle=0,look=false,drag=null,errors=0,notes=[],started=0,elapsed=0
let inspected=new Set(),assist=false,marker=null,markedPoint=null,tipMessage='',messageUntil=0
const patients=[
 {name:'김민준',age:29,id:'A291',temperature:37.8,wbc:'13,200'},
 {name:'이현우',age:42,id:'A402',temperature:38.6,wbc:'17,800'}
]
const names={apron:'큰그물',plane:'기저부 옆 얇은 조직',ileum:'말단회장',bowel:'소장 고리',cecum:'맹장',meso:'충수간막',appendix:'충수',wall:'복벽',fat:'지방 조직',line:'간막 절단선',stump:'충수 절단단',bleed:'출혈점',fluid:'탁한 액체',hole:'벽 결손',flap:'검체 쪽 간막'}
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
 if(id==='info')$('briefTask').textContent=currentBrief()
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
 reopen(true);beginRecord()
 if(drag)cancel()
 freeMotion=false;lens.uDebug.value=0;settle();resetExposure()
 $('resetBox').close()
 revision=false;variant=v;step=0;returnTo=0;errors=0;notes=[]
 started=performance.now();elapsed=0;angle=0
 inspected=new Set()
 access=false;opening=0;removed=cut=divided=bleed=look=false
 fluid=!!v
 homeCamera();resetMovement();anatomy();show()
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
 displayTask()
 $('scopeLabel').textContent=''
 $('heroCode').textContent=['GENERAL SURGERY   /   01','GENERAL SURGERY   /   02','PRE-OP   /   SIGN IN'][step]||
 (step===22?'CASE   /   REVIEW':step===20?'PACU   /   01':'POSTOP   /   02')
 $('hero').textContent=['복강경 충수절제술','치료 방침 결정','마취 전 안전 확인'][step]||
 (step===22?'증례 검토':step===20?'회복실 인계':variant?'수술 후 4일째':'퇴원 전 확인')
 $('lede').textContent=step===0?'환자 기록과 CT를 보고 진단을 고르세요.':step===1?'환자와 치료 방법을 상의합니다.':step===2?'환자 정보와 마취 위험을 확인합니다.':step===22?'증례 진행 시간 '+timeString(elapsed)+'　·　재시도 '+errors+'회':step===20?'수술 중 소견을 바탕으로 다음 치료를 결정합니다.':variant?'열이 다시 오르고 복통이 심해졌습니다.':'회복 상태와 퇴원 후 계획을 검토합니다.'
 if(step===0)$('heroCode').textContent='가상 증례 0'+(variant+1)+'　·　의료 교육용 아님'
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
   btn('controls','단서',showHint,false,'hintIcon').className='hint'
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
   $('toolTip').textContent=mobile?'':([10,13].includes(step)?'Q / E 회전　·　R 정면　·　1~7 기구 선택':'1~7 기구 선택　·　R 정면　·　H 단서')
 }


 switch(step){
 case 0:ask('우하복부 통증',who+'\n'+(v?'36시간 전부터 우하복부 통증이 심해졌고 걸을 때 더 아프다. 국소 근육 경직과 반발통이 있다.\n38.6 °C　백혈구 17,800/µL\n조영 CT　충수 직경 14 mm. 벽 일부에서 조영이 끊기고 충수 주위에 장관 밖 공기와 액체가 보인다. 뚜렷한 농양은 없다.':'14시간 전 배꼽 주위에서 시작된 통증이 오른쪽 아랫배로 옮겨갔다. 오심과 국소 압통이 있다.\n37.8 °C　백혈구 13,200/µL\n조영 CT　충수 직경 10 mm. 벽 조영이 증가했고 주변 지방에 염증이 보인다. 충수결석, 장관 밖 공기, 농양은 없다.'),'영상 판독과 진찰을 종합하면 어떤 진단이 가장 타당할까요?',v?'천공이 의심되는 복잡성 충수염':'비복잡성 급성 충수염',[v?'비복잡성 충수염':'천공성 충수염',v?'벽 결손과 장관 밖 공기를 다시 확인하세요.':'직경만으로 천공을 판단할 수 없습니다. 벽과 주변 소견을 다시 보세요.'],['회장 말단을 중심으로 한 장염','염증의 중심이 어느 장기인지 확인하세요.']);break
 case 1:ask('환자와 치료 결정',v?'초기 수액과 항생제 치료를 시작했다. 혈압은 유지되지만 국소 복막 자극이 뚜렷하다. 마취와 수술이 가능하며 환자는 수술에 동의했다.':'혈압은 안정적이다. 환자는 항생제 치료의 장단점과 재발 가능성, 수술 위험을 들은 뒤 이번 입원 중 수술을 원했다.','이 환자에게 맞는 계획을 고르세요.',v?'안정화와 함께 신속히 수술로 감염원 제거':'이번 입원 중 24시간 이내 복강경 수술',['추적 계획 없이 항생제 치료 후 퇴원',v?'천공과 복막 자극 소견이 있습니다.':'선별된 환자에게 항생제 치료도 가능하지만 이 환자의 선택과 추적 계획을 고려하세요.'],['경피적 농양 배액을 우선 시행','배액할 농양이 영상에서 확인되지 않았습니다.']);break
 case 2:ask('마취 전 확인',who+'\n팔찌　'+(v?'A402':'A291')+'　/　복강경 충수절제술 동의서 일치\n알레르기 문진 완료. 산소포화도 측정 중. 마취기 점검 완료. 마지막 식사 시각이 비어 있다.','마취팀과 무엇을 확인할까요?','마지막 섭취 시각과 흡인 위험, 기도 및 출혈 대비를 공유',['마지막 섭취는 수술실 도착 시각으로 기록','마지막 섭취가 불명확합니다. 마취팀이 위험을 평가해야 합니다.']);break
 case 3:ask('절개 전 타임아웃','마취팀이 흡인 위험을 평가하고 전신마취를 시행했다. 환자와 수술명은 일치한다. 영상은 화면에 열려 있다.\n'+(v?'치료용 항생제 투여 중. 투여 시각 인계가 빠졌다.':'예방적 항생제 처방은 있으나 투여 기록이 없다.'),'팀원 소개 후 절개 직전에 남은 일은 무엇일까요?','잠시 멈춰 항생제 투여 상태와 수술 계획, 예상 위험을 구두 확인',['처방이 있으니 투여가 끝났다고 보고 진행','처방과 실제 투여는 다릅니다. 투여 여부와 시점을 확인하세요.']);break
 case 3.5:hands('시야 확보','복강경을 넣었습니다. 렌즈에 김이 서리고, 장 앞에 노란 지방막이 늘어져 있습니다.',scopePrompt(),'무손상 집게로 큰그물의 아래쪽을 잡고 위로 끌어 올리세요.');break
 case 4:hands('회맹부를 찾아보세요','안전 확인과 항생제 투여를 마쳤습니다. 기복과 포트 삽입은 모의 과정으로 진행했습니다.','관찰 도구로 맹장에 이어지는 말단회장을 짚으세요.','화면 위쪽에서 오른쪽으로 이어지는 매끈한 장을 따라가 보세요.');break
 case 5:hands('결장띠의 주행','말단회장이 굵은 대장으로 들어갑니다. 이 접합부 아래로 막힌 주머니가 보입니다.','결장띠가 보이는 맹장을 짚으세요.','왼쪽의 주름진 굵은 장을 살펴보세요.');break
 case 6:hands('충수 기저부','결장띠가 모이는 곳에서 가는 관이 시작됩니다. 끝의 위치는 환자마다 다릅니다.','충수가 맹장에서 시작하는 부위를 짚으세요.','붉은 관의 왼쪽 끝과 맹장의 경계를 살펴보세요.');break
 case 7:ask('수술 중 소견',v?'충수 끝 쪽에 어두운 벽 결손과 주변의 탁한 액체가 보인다. 기저부는 유지돼 있다.':'충수가 붓고 발적이 있다. 벽 결손이나 농양, 고름은 보이지 않는다.','실제 시야에 맞게 수술 기록을 정하세요.',v?'국소 천공 및 오염':'육안상 비천공성 염증',[v?'비천공성 염증':'천공 및 국소 오염','충수 끝의 벽과 주변 액체를 함께 보세요.']);if(independent){controls();$('controls').firstChild.innerHTML=ico('camIcon')+'관찰'}break
 case 8:hands('국소 오염 처리','탁한 액체가 충수 끝 아래에 고여 있습니다.','주변 장을 피해서 액체 위에 흡인기를 대고 길게 누르세요.','오른쪽 아래의 황갈색 액체를 찾으세요.');break
 case 9:hands('견인과 노출','붉고 부은 충수 벽은 쉽게 손상될 수 있습니다. 노란 간막에서 혈관이 지나지 않는 가장자리를 찾으세요.','무손상 집게로 간막 오른쪽을 잡고 아래로 천천히 당기세요. 초록 막대가 차면 놓으세요.','붉은 충수 바로 위, 노란 막의 오른쪽 부분을 잡으세요. 초록 막대가 차면 놓습니다.');break
 case 9.5:hands('기저부와 간막 사이','기저부와 견인한 간막 사이에 혈관이 보이지 않는 얇은 조직이 있습니다. 주변 장과의 경계를 살피세요.','박리 겸자로 얇은 부위를 잡고 오른쪽으로 천천히 끌어 벌리세요. 막대가 차면 놓으세요.','맹장과 노란 간막 사이에 옅은 막이 보입니다. 오른쪽으로 조금씩 벌리세요.');break
 case 10:hands('충수간막 분리','보조 집게가 견인을 유지합니다. 간막 내 동맥과 말단회장의 경계를 확인하세요. 장이 물리지 않도록 주의하세요.','자동봉합기가 혈관을 가로지르도록 회전하세요. 간막 중앙에 대고 길게 누르면 봉합과 절단이 진행됩니다.','봉합기 각도 90°에서 간막 중앙의 혈관을 가로지릅니다.');break
 case 11:ask('절단선에 새 출혈','간막 절단선 한 곳에 출혈이 보입니다. 마취팀은 현재 혈압이 유지된다고 알립니다.','다음 조치는 무엇일까요?','진행을 멈추고 마취팀과 상태를 공유한 뒤 출혈점 확인',['시야가 흐려져도 바로 충수를 절단','먼저 시야와 출혈을 통제해야 합니다.'],['출혈 위치를 찾기 전에 간막 전체를 응고','주변 장과 혈관이 손상될 수 있습니다.']);break
 case 12:hands('출혈점 통제','시야를 확보했습니다. 작은 간막 혈관 한 곳에서 출혈이 지속됩니다. 주변 장과 떨어져 있습니다.','클립 적용기를 출혈점에 대고 길게 누르세요.','간막이 있던 자리 위쪽 작은 진홍색 점입니다.');break
 case 13:hands('기저부 봉합과 절단','충수 기저부는 봉합 가능한 상태입니다. 맹장 벽이나 회장이 함께 물리지 않는지 살피세요.','자동봉합기를 충수의 긴 축과 직각으로 맞추고, 맹장과 맞닿은 충수 쪽을 길게 누르세요.','정면에서 봉합선이 세로가 되도록 0°로 맞추세요.');break
 case 14:hands('검체 회수','절제한 충수가 보조 집게에 고정돼 있습니다. 복벽에 직접 닿지 않도록 회수합니다.','회수백으로 충수 몸통을 잡아 화면 위쪽의 회수 경계까지 끌어 올린 뒤 놓으세요.','충수 중앙부터 화면 위쪽 ¼까지 끌어 올리세요.');$('tag').textContent='↑　화면 상단 ¼까지 회수';break
 case 15:hands('최종 시야 점검','검체는 회수했습니다. 압력을 낮춘 상황을 가정합니다.\n확인한 부위　'+inspected.size+' / 2','관찰 도구로 충수 절단단과 간막 절단선을 각각 짚어 출혈과 벌어짐을 확인하세요.','맹장 옆의 짧은 세로 봉합선과 오른쪽 위의 긴 가로 봉합선을 확인하세요.');break
 case 16:ask('배액관 판단','두 절단선에 활동성 출혈이나 육안상 벌어짐이 없습니다. 배액할 액체 저류나 농양도 보이지 않습니다.','이 증례에서 마무리 계획을 정하세요.','일상적인 배액관 삽입 없이 최종 확인',['염증이 있었으므로 예방적 배액관 삽입','복잡성 충수염도 일률적인 배액관 삽입은 권장되지 않습니다.']);break
 case 17:ask('거즈 계수가 맞지 않습니다','수술 시작 전 거즈 10장. 사용 후 7장, 미사용 2장. 기구와 바늘 수는 일치합니다.','포트를 빼기 전에 무엇을 할까요?','팀에 알리고 종료를 멈춰 재계수와 수색',['나중에 회복실에서 기록을 수정','거즈 한 장의 위치가 확인되지 않았습니다.']);break
 case 18:ask('포트 제거와 창상 확인','거즈 한 장을 계수대에서 찾아 재계수했습니다. 총 10장입니다. 복강과 포트 부위도 확인했습니다. 배꼽 포트는 12 mm입니다.','이 수술팀의 창상 관리 계획을 고르세요.','직시하에 제거와 지혈 확인, 큰 배꼽 포트의 근막 결손 봉합',['모든 포트를 피부만 덮고 종료','큰 배꼽 포트는 포트 부위 탈장 위험을 고려합니다.']);break
 case 19:ask('수술실 퇴실 전',who+'\n수술명과 계수 기록 일치. 검체 라벨에 환자 번호가 빠져 있습니다.','회복실 인계 전에 남은 일은 무엇일까요?','환자와 검체 라벨을 대조해 보완하고 병리 의뢰와 회복 계획 확인',['검체에 수술명만 쓰고 인계','검체가 어느 환자의 것인지 확인할 수 있어야 합니다.']);break
 case 20:ask('회복실 인계',v?'천공과 국소 오염을 확인했고 감염원은 제거했습니다. 호흡과 혈압이 안정됐습니다.':'천공이 없고 감염원 제거를 마쳤습니다. 호흡과 혈압이 안정됐습니다.','통증과 오심을 평가했습니다. 수술 후 항생제 계획은 어떻게 잡을까요?',v?'단기 치료를 이어가며 2~3일을 기준으로 경과 재평가':'다른 감염 적응증이 없으므로 일상적인 수술 후 투여는 생략',[v?'수술로 감염원을 제거했으니 추가 치료는 생략':'수술 전 염증 수치가 높으니 일주일 더 투여','천공 여부와 감염원 제거 상태에 따라 구분하세요.']);break
 case 21:ask(v?'수술 후 4일째':'퇴원 전 평가',v?'열이 다시 38.7 °C까지 오르고 우하복부 통증이 심해졌습니다. 식사가 어렵고 맥박이 빨라졌습니다.':'열이 없고 걸을 수 있습니다. 식사와 경구 진통제 복용이 가능하며 상처에 발적이나 진물이 없습니다.','경과에 맞는 조치를 고르세요.',v?'복강 내 농양 등을 의심하고 활력징후 재평가와 진찰, 혈액·영상검사':'퇴원 가능성을 평가하고 악화 신호와 병리 결과 확인 일정 안내',[v?'진통제만 추가하고 예정대로 퇴원':'경과 설명 없이 추적 종료',v?'재발열과 통증 악화는 감염 등 합병증을 다시 평가할 신호입니다.':'발열, 악화되는 통증이나 상처 분비물이 생기면 재평가가 필요합니다.']);break
 case 22:if(revision){
 card('3D 해부 탐색','절제 전 시야입니다. 궁금한 구조를 짚어 이름과 이 증례에서의 의미를 확인하세요.','')
 controls()
 if(freeMotion)benchPanel()
 else{
   btn('actions',returnTo===22?'결과로 돌아가기':'증례로 돌아가기',exitAtlas,true)
   btn('actions','조직 반응 실험',openBench,false,'handsIcon')
 }
 break}
 card('증례 검토',who+'\n'+(v?'천공성 충수염 · 수술 후 재발열\n농양 가능성으로 추가 평가를 의뢰했습니다. 확진과 이후 치료는 이 증례에 포함되지 않습니다.':'비복잡성 충수염 · 회복 안정\n퇴원 교육과 병리 결과 확인 일정을 인계했습니다.')+'\n\n소요 시간　'+Math.floor(elapsed/1000)+'초　/　재시도 '+errors+'회',notes.length?'다시 살펴볼 판단':'판단과 기구 조작을 마쳤습니다. 이 기록은 수술 역량을 평가하지 않습니다.')
 if(notes.length){let a=document.createElement('article');a.textContent=notes.join('\n');$('actions').append(a)}
 btn('actions','3D 해부 구조 복습',openAtlas);btn('actions','다른 증례 시작',()=>start(1-v),true);btn('actions','같은 증례 다시 하기',()=>start(v));break
 }

 configurePractice()
 refreshExposure()
 if($('actions').classList.contains('tools'))$('widePrompt').textContent=$('prompt').textContent
 document.querySelector('aside').scrollTop=0
 if(window.scrollY)window.scrollTo({top:0,behavior:'instant'})
 resize()
 if(lightingReady)render(performance.now())
}
function advance(){
 recordStage();settle()
 step=step===3?3.5:step===3.5?4:step===9?(access?10:9.5):step===9.5?10:step+1
 if(step===8&&!variant)step++
 if(step===11&&!variant)step=13
 if([7,9,9.5,10,11,12,13,14,15,16].includes(step)&&assist)homeCamera()
 if(step===3.5||step===4){homeCamera();yaw=-.159;pitch=-.109;zoom=1.07}
 if(step===7&&independent){homeCamera();pitch=-.073;zoom=1.28;focusOffset.set(1.26,-.14,0)}
 if((step===8||step===9&&!variant)&&independent){homeCamera();pitch=-.109;zoom=1.07}
 if(step===22)elapsed=performance.now()-started
 show()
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
   appendix:a.uv.x<.209?'맹장과 충수가 만나는 부분입니다. 몸통보다 붓기가 덜한 상태를 가정했습니다.':'맹장에 붙은 끝이 막힌 관입니다. 이 증례에서는 부종과 발적이 보입니다. 끝이 향하는 방향은 사람마다 다릅니다.',
   plane:'충수 기저부와 간막 사이의 성긴 결합조직을 단순화했습니다. 실제 조직의 두께와 혈관 주행은 다를 수 있습니다.',
   hole:'충수 벽의 국소 결손을 어둡게 표시했습니다. 실제 천공은 이렇게 분명하지 않을 수 있습니다.',
   fluid:'천공에 동반된 탁한 액체입니다. 색만으로 감염 여부를 확정할 수 없습니다.',
   fat:'내장 주변 지방 조직입니다. 염증 부위가 주변 지방에 가려지기도 합니다.',
   bowel:'주변 소장 고리입니다. 충수와 구별해 보호해야 합니다.',
   wall:'복강의 경계를 이루는 벽입니다. 뒤쪽의 복잡한 구조는 생략했습니다.'
 })[a.n]||label
 $('prompt').textContent='다른 곳을 짚어 비교해 보세요.'
}
function showHint(){
 if(scopeHaze()){say('화면 오른쪽 위의 렌즈 닦기로 얼룩을 먼저 걷어 내세요.',true);return}
 if(step===7&&independent&&!drag&&inside&&!revision){surveyGuide();return}
 if(drag||lockedJaw||!inside||revision||!tipMessage)return
 hintCount++;logAction("hint")
 assist=true;marker=attachmentAt(step);$('marker').hidden=false
 if(step===10||step===13)choose(2)
 else if(tool!==needed[step])choose(needed[step])
 if(zoom>1.36||abs(yaw)>.33||abs(pitch)>.33||focusOffset.lengthSq()>.21){homeCamera()}
 if([6,9,9.5,10,12,13,15].includes(step))centerOnTarget()
 say(tipMessage,true,5200)
}
function updateLabels(){
 $('zoomLabel').textContent=inside?zoom.toFixed(2)+'×':''
 if(!inside)return
 const rect=canvas.getBoundingClientRect()
 for(let [id,p] of [['marker',marker],['pin',markedPoint]]){
    if(!p)continue
    const pt=projectToView(p)
    let x=pt.x-rect.x,y=pt.y-rect.y
    $(id).hidden=x<0||y<0||x>rect.width||y>rect.height
    $(id).style.left=(id==='pin'?clamp(x,69,rect.width-69):x)+'px'
    $(id).style.top=(id==='pin'?max(57,y):y)+'px'
 }
}

