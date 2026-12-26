'use strict'
let revision=false,step,tool,angle,look,drag,focus,errors,notes,started,inspected,assist,safety,hover,sec,angleOK,pausedAt
const names={ileum:'말단회장',bowel:'소장 고리',cecum:'맹장',meso:'충수간막과 혈관',appendix:'충수',wall:'복벽',fat:'지방 조직',line:'간막 절단선',stump:'충수 절단단',bleed:'출혈점',fluid:'탁한 액체',hole:'벽 결손',flap:'검체 쪽 간막'}
const tools=['관찰','무손상 집게','자동봉합기','흡인기','클립 적용기','회수백']
function btn(id,text,fn,on=false){let b=document.createElement('button');b.textContent=text;b.onclick=fn;if(on)b.className='on';$(id).append(b);return b}
function say(s){$('msg').textContent=s}
function wrong(s){errors++;if(!notes.includes(s))notes.push(s);say(s)}
function start(v){
 revision=false;$('resetBox').close();variant=v;started=performance.now();step=lift=yaw=pitch=angle=tool=errors=0;zoom=1
 removed=cut=divided=bleed=look=false;fluid=!!variant;notes=[];inspected=new Set;anatomy();show()
}
function resetGrip(){drag=null;$('bar').style.width='0';right.visible=ring.visible=bag.visible=stapler.visible=clipTool.visible=false;$('aim').style.display='none'}
function show(){
 resetGrip();document.querySelector('aside').scrollTop=0;look=false;tool=0;focus=null;hover=null;assist=false
 inside=revision||step>=4&&step<=17;ports.visible=step===18;left.visible=lift===1&&!removed
 if(left.visible)place(left,grip,true)
 for(let k of ['controls','actions','msg','tag'])$(k).replaceChildren()
 $('actions').className=''
 let v=variant,who=v?'이현우　42세 · 남　/　A402':'김민준　29세 · 남　/　A291'
 $('caseNo').textContent='CASE  0'+(v+1)
 $('phase').textContent=step<2?'01　응급실':step<4?'02　마취와 안전 확인':step<9?'03　복강 탐색':step<16?'04　절제와 회수':step<20?'05　종료 확인':'06　회복과 경과'
 $('count').textContent=step===22?'완료':who.split('　').at(-1)
 $('prog').value=step/22*100;document.body.classList.toggle('lap',inside)
 $('caption').textContent=inside?'●  LAP   /   OR 03':step<2?'OR 03   /   수술 예정 부위 모형':step>=20?'OR 03   /   수술 부위 복습':'OR 03   /   수술포 시야'
 $('tag').textContent=inside?(matchMedia('(pointer:coarse)').matches?'시야를 누르고 드래그 · ＋로 확대':'우클릭 드래그로 시야 회전 · 휠로 확대'):who
 function card(title,chart,prompt){$('title').textContent=title;$('chart').textContent=chart;$('prompt').textContent=prompt}
 function ask(title,chart,prompt,correct,...others){
 card(title,chart,prompt)
 let ix=(step*7+v+1)%(others.length+1)
 others.splice(ix,0,[correct]);others.forEach(([s,m])=>btn('actions',s,()=>m?wrong(m):advance()))
 }
 function hands(title,chart,prompt,hint){
 card(title,chart,prompt);$('actions').className='tools'
 tools.forEach((s,i)=>btn('actions',s,()=>choose(i),i===0))
 btn('controls','기구',()=>mode(false),true);btn('controls','시야',()=>mode(true))
 btn('controls','−',()=>zoom=clamp(zoom-.15,.73,1.65));btn('controls','＋',()=>zoom=clamp(zoom+.15,.73,1.65))
 btn('controls','정면',()=>{yaw=pitch=0;zoom=1})
 btn('controls','단서',()=>{assist=true;say(hint)})
 if([10,13].includes(step)){
 angle=step===10?45:60
 btn('controls','↶ 15°',()=>rotate(-15));btn('controls','↷ 15°',()=>rotate(15));rotate(0)}
 }
 switch(step){
 case 0:ask('우하복부 통증',who+'\n'+(v?'36시간 전부터 우하복부 통증이 심해졌고 걸을 때 더 아프다. 국소 근육 경직과 반발통이 있다.\n38.6 °C　백혈구 17,800/µL\n조영 CT　충수 직경 14 mm. 충수 벽 일부가 끊겨 보이고 주변에 장관 밖 공기와 액체가 있다. 뚜렷한 농양은 없다.':'14시간 전 배꼽 주위에서 시작된 통증이 오른쪽 아랫배로 옮겨갔다. 오심과 국소 압통이 있다.\n37.8 °C　백혈구 13,200/µL\n조영 CT　충수 직경 10 mm. 벽 조영이 증가했고 주변 지방에 염증이 보인다. 충수결석, 장관 밖 공기, 농양은 없다.'),'영상 판독과 진찰을 종합하면 어떤 진단이 가장 타당할까요?',v?'천공이 의심되는 복잡성 충수염':'비복잡성 급성 충수염',[v?'비복잡성 충수염':'천공성 충수염',v?'벽 결손과 장관 밖 공기를 다시 확인하세요.':'직경만으로 천공을 판단할 수 없습니다. 벽과 주변 소견을 다시 보세요.'],['회장 말단을 중심으로 한 장염','염증의 중심이 어느 장기인지 확인하세요.']);break
 case 1:ask('환자와 치료 결정',v?'초기 수액과 항생제 치료를 시작했다. 혈압은 유지되지만 국소 복막 자극이 뚜렷하다. 마취와 수술이 가능하며 환자는 수술에 동의했다.':'혈압은 안정적이다. 환자는 항생제 치료의 장단점과 재발 가능성, 수술 위험을 들은 뒤 이번 입원 중 수술을 원했다.','이 환자에게 맞는 계획을 고르세요.',v?'안정화와 함께 신속히 수술로 감염원 제거':'이번 입원 중 24시간 이내 복강경 수술',['항생제만 처방하고 귀가',v?'천공과 복막 자극 소견이 있습니다.':'선별된 환자에게 항생제 치료도 가능하지만 이 환자의 선택과 추적 계획을 고려하세요.'],['경피적 농양 배액을 우선 시행','배액할 농양이 영상에서 확인되지 않았습니다.']);break
 case 2:ask('마취 전 확인',who+'\n팔찌　'+(v?'A402':'A291')+'　/　복강경 충수절제술 동의서 일치\n알레르기 문진 완료. 산소포화도 측정 중. 마취기 점검 완료. 마지막 식사 시각이 비어 있다.','마취팀과 무엇을 확인할까요?','마지막 섭취와 흡인 위험, 기도 및 출혈 대비를 공유',['응급 수술이므로 금식한 것으로 기록','마지막 섭취가 불명확합니다. 마취팀이 위험을 평가해야 합니다.']);break
 case 3:ask('절개 전 타임아웃','마취팀이 흡인 위험을 평가하고 전신마취를 시행했다. 환자와 수술명은 일치한다. 영상은 화면에 열려 있다.\n'+(v?'치료용 항생제 투여 중. 투여 시각 인계가 빠졌다.':'예방적 항생제 처방은 있으나 투여 기록이 없다.'),'팀원 소개 후 절개 직전에 남은 일은 무엇일까요?','잠시 멈춰 항생제 투여 상태와 수술 계획, 예상 위험을 구두 확인',['처방이 있으니 투여가 끝났다고 보고 진행','처방과 실제 투여는 다릅니다. 투여 여부와 시점을 확인하세요.']);break
 case 4:hands('회맹부를 찾아보세요','안전 확인과 항생제 투여를 마쳤습니다. 기복과 포트 삽입은 모의 과정으로 진행했습니다.','관찰 도구로 맹장에 이어지는 말단회장을 짚으세요.','화면 위쪽에서 오른쪽으로 이어지는 매끈한 장을 따라가 보세요.');break
 case 5:hands('결장띠의 주행','말단회장이 굵은 대장으로 들어갑니다. 이 접합부 아래로 막힌 주머니가 보입니다.','세로로 뻗은 결장띠가 보이는 맹장을 짚으세요.','왼쪽의 주름진 굵은 장을 살펴보세요.');break
 case 6:hands('충수 기저부','결장띠가 모이는 곳에서 가는 관이 시작됩니다. 끝의 위치는 환자마다 다릅니다.','충수가 맹장에서 시작하는 부위를 짚으세요.','붉은 관의 왼쪽 끝과 맹장의 경계를 살펴보세요.');break
 case 7:ask('수술 중 소견',v?'충수 끝 쪽에 어두운 벽 결손과 주변의 탁한 액체가 보인다. 기저부는 유지돼 있다.':'충수가 붓고 발적이 있다. 벽 결손이나 농양, 고름은 보이지 않는다.','실제 시야에 맞게 수술 기록을 정하세요.',v?'국소 천공 및 오염':'육안상 비천공성 염증',[v?'비천공성 염증':'천공 및 국소 오염','충수 끝의 벽과 주변 액체를 함께 보세요.']);break
 case 8:hands('국소 오염 처리','탁한 액체가 충수 끝 아래에 고여 있습니다.','주변 장을 피해서 액체 위에 흡인기를 대고 길게 누르세요.','오른쪽 아래의 황갈색 액체를 찾으세요.');break
 case 9:hands('견인과 노출','붉고 부은 충수 벽은 쉽게 손상될 수 있습니다. 노란 간막에서 혈관이 지나지 않는 가장자리를 찾으세요.','무손상 집게로 간막 오른쪽 가장자리를 잡아 화면 아래로 천천히 당기세요. 적당히 펼쳐지면 놓으세요.','붉은 충수 바로 위, 노란 막의 오른쪽 부분을 잡으세요. 초록 막대가 차면 놓습니다.');break
 case 10:hands('충수간막 분리','보조 집게가 견인을 유지합니다. 간막 내 동맥과 말단회장의 경계를 확인하세요. 장이 물리지 않도록 주의하세요.','이 증례에서는 자동봉합기를 씁니다. 봉합선을 간막 혈관 다발을 가로지르게 회전하세요. 중앙에 대고 길게 누르면 봉합과 절단이 함께 진행됩니다.','봉합기 각도 90°에서 간막 중앙의 혈관을 가로지릅니다.');break
 case 11:ask('절단선에 새 출혈','간막 쪽에 국소 출혈점이 보입니다. 마취팀이 맥박 상승을 알립니다.','다음 조치는 무엇일까요?','진행을 멈추고 마취팀과 상태를 공유한 뒤 출혈점 확인',['시야가 흐려져도 바로 충수를 절단','먼저 시야와 출혈을 통제해야 합니다.'],['넓은 부위를 보지 않고 응고','주변 장과 혈관이 손상될 수 있습니다.']);break
 case 12:hands('출혈점 통제','시야를 확보했습니다. 작은 간막 혈관 한 곳에서 출혈이 지속됩니다. 주변 장과 떨어져 있습니다.','클립 적용기를 출혈점에 대고 길게 누르세요.','간막이 있던 자리 위쪽 작은 진홍색 점입니다.');break
 case 13:hands('기저부 봉합과 절단','충수 기저부는 봉합 가능한 상태입니다. 맹장 벽이나 회장이 함께 물리지 않는지 살피세요.','자동봉합기를 충수의 긴 축과 직각으로 맞추고, 맹장과 맞닿은 충수 쪽을 길게 누르세요.','정면에서 봉합선이 세로가 되도록 0°로 맞추세요.');break
 case 14:hands('검체 회수','절제한 충수가 보조 집게에 고정돼 있습니다. 복벽에 직접 닿지 않도록 회수합니다.','회수백으로 충수 몸통을 잡아 화면 위쪽의 회수 경계까지 끌어 올린 뒤 놓으세요.','충수 중앙부터 화면 위쪽 ¼까지 끌어 올리세요.');$('tag').textContent='↑　화면 상단 ¼까지 회수';break
 case 15:hands('최종 시야 점검','검체는 회수했습니다. 압력을 낮춘 상황을 가정합니다.\n확인한 부위　'+inspected.size+' / 2','관찰 도구로 충수 절단단과 간막 절단선을 각각 짚어 출혈과 벌어짐을 확인하세요.','맹장 옆 세로 은색 줄과 그 오른쪽 위 가로 은색 줄을 확인하세요.');break
 case 16:ask('배액관 판단','두 절단선에 활동성 출혈이나 육안상 벌어짐이 없습니다. 남은 오염이나 배액할 농양도 없습니다.','이 증례에서 마무리 계획을 정하세요.','일상적인 배액관 삽입 없이 최종 확인',['모든 환자에게 배액관을 남김','복잡성 충수염도 일률적인 배액관 삽입은 권장되지 않습니다.']);break
 case 17:ask('거즈 계수가 맞지 않습니다','수술 시작 전 거즈 10장. 사용 후 7장, 미사용 2장. 기구와 바늘 수는 일치합니다.','포트를 빼기 전에 무엇을 할까요?','팀에 알리고 종료를 멈춰 재계수와 수색',['나중에 회복실에서 기록을 수정','거즈 한 장의 위치가 확인되지 않았습니다.']);break
 case 18:ask('포트 제거와 창상 확인','거즈 한 장을 계수대에서 찾아 재계수했습니다. 총 10장입니다. 복강과 포트 부위도 확인했습니다. 배꼽 포트는 12 mm입니다.','이 수술팀의 창상 관리 계획을 고르세요.','직시하에 제거와 지혈 확인, 큰 배꼽 포트의 근막 결손 봉합',['모든 포트를 피부만 덮고 종료','큰 배꼽 포트는 포트 부위 탈장 위험을 고려합니다.']);break
 case 19:ask('수술실 퇴실 전',who+'\n수술명과 계수 기록 일치. 검체 라벨에 환자 번호가 빠져 있습니다.','회복실 인계 전에 남은 일은 무엇일까요?','환자와 검체 라벨을 대조해 보완하고 병리 의뢰와 회복 계획 확인',['검체에 수술명만 쓰고 인계','검체가 어느 환자의 것인지 확인할 수 있어야 합니다.']);break
 case 20:ask('회복실 인계',v?'천공과 국소 오염을 확인했고 감염원은 제거했습니다. 호흡과 혈압이 안정됐습니다.':'천공이 없고 감염원 제거를 마쳤습니다. 호흡과 혈압이 안정됐습니다.','통증과 오심을 평가했습니다. 수술 후 항생제 계획은 어떻게 잡을까요?',v?'단기 치료를 이어가며 2~3일을 기준으로 경과 재평가':'다른 감염 적응증이 없으므로 일상적인 수술 후 투여는 생략',[v?'천공이 있어도 수술 직후 모두 중단':'예방 목적으로 모두 일주일 투여','천공 여부와 감염원 제거 상태에 따라 구분하세요.']);break
 case 21:ask(v?'수술 후 4일째':'퇴원 전 평가',v?'열이 다시 38.7 °C까지 오르고 우하복부 통증이 심해졌습니다. 식사가 어렵고 맥박이 빨라졌습니다.':'열이 없고 걸을 수 있습니다. 식사와 경구 진통제 복용이 가능하며 상처에 발적이나 진물이 없습니다.','경과에 맞는 조치를 고르세요.',v?'복강 내 농양 등 합병증을 의심하고 즉시 재진찰과 검사':'퇴원 가능성을 평가하고 악화 신호와 병리 결과 확인 일정 안내',[v?'진통제만 추가하고 예정대로 퇴원':'경과 설명 없이 추적 종료',v?'재발열과 통증 악화는 감염 등 합병증을 다시 평가할 신호입니다.':'발열, 악화되는 통증이나 상처 분비물이 생기면 재평가가 필요합니다.']);break
 case 22:if(revision){
 card('해부 구조 복습','절제 전 시야입니다. 조직을 짚으면 이름과 이 증례에서의 의미를 볼 수 있습니다.','')
 btn('actions','결과로 돌아가기',()=>{revision=false;show()});btn('controls','관찰',()=>mode(false),true);btn('controls','시야',()=>mode(true));btn('controls','정면',()=>{yaw=pitch=0;zoom=1});break}
 card('증례 검토',who+'\n'+(v?'천공성 충수염 · 수술 후 재발열\n농양 가능성으로 추가 평가를 의뢰했습니다. 확진과 이후 치료는 이 증례에 포함되지 않습니다.':'비복잡성 충수염 · 회복 안정\n퇴원 교육과 병리 결과 확인 일정을 인계했습니다.')+'\n\n소요 시간　'+Math.floor((performance.now()-started)/1000)+'초　/　재시도 '+errors+'회',notes.length?'다시 살펴볼 판단':'판단과 기구 조작을 마쳤습니다. 이 기록은 수술 역량을 평가하지 않습니다.')
 if(notes.length){let a=document.createElement('article');a.textContent=notes.join('\n');$('actions').append(a)}
 btn('actions','3D 해부 구조 복습',()=>{revision=true;lift=0;fluid=!!variant;bleed=cut=divided=removed=false;anatomy();yaw=pitch=0;zoom=1;show()});btn('actions','다른 증례 시작',()=>start(1-v),true);btn('actions','같은 증례 다시 하기',()=>start(v));break
 }
}
function advance(){step++;if(step===8&&!variant)step++;if(step===11&&!variant)step=13;show()}

