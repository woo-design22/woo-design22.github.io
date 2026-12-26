'use strict'
// A mobile, free omental fold and a fouled objective are separate states.
// All lengths, reaction times and limits are game parameters.
const scopeAccess={stage:null,haze:0,cleaning:false,start:0,apron:null,travel:0,offset:0,sweep:0,cleared:false}
const sceneTasks=[
 '진단 고르기','치료 방법 정하기','마취 전 확인','수술 전 확인',
 '소장 끝 찾기','맹장 찾기','충수 시작점 찾기','수술 소견 고르기',
 '고인 액체 확인','수술 부위 드러내기','간막 분리하기','출혈에 대응하기',
 '출혈 멈추기','충수 분리하기','검체 꺼내기','절단면 확인',
 '배액 여부 결정','거즈 수 확인','상처 확인','퇴실 전 확인',
 '회복 계획 정하기','경과 판단','결과 살펴보기'
]
function currentTask(){
 if(freeMotion)return pivot?'손잡이 움직이기':'조직 당겨 보기'
 if(revision)return '장기 짚어 보기'
 if(scopeAccess.cleaning)return '렌즈 닦는 중'
 if(scopeHaze())return independent?'시야 확인하기':'렌즈 닦기'
 if(lockedJaw)return lockedJaw.firing?'봉합기 작동 중':lockedJaw.sight?'시야 넓히기':'기구 양끝 확인'
 if(step===3.5)return independent?'시야 확보하기':'큰그물 걷기'
 if(step===7&&independent&&seenField.size<2)return '두 곳 살피기'
 if(step===9.5)return '틈 열기'
 if(step===15&&inspected.size===1)return '남은 절단면 확인'
 return sceneTasks[step]||'환자 상태 확인'
}
function displayTask(){
 const cap=$('caption'),action=document.createElement('strong')
 action.textContent=currentTask()
 cap.replaceChildren(document.createTextNode('맹장 수술'),action)
 cap.setAttribute('aria-label','복강경 충수절제술. 지금 할 일은 '+action.textContent+'입니다.')
}
function currentBrief(){
 if(lockedJaw)return '시야를 돌려 기구 양끝을 확인하세요. 잘 보이지 않으면 위치를 다시 맞출 수 있습니다.'
 if(step===0)return '증상과 검사 결과를 읽고 아래에서 진단 하나를 고르세요. 처음이라면 ‘안내’를 선택하세요.'
 if(revision||freeMotion)return $('prompt').textContent||'살펴볼 곳을 화면에서 직접 짚어 보세요.'
 if(step===22)return '판단 근거를 다시 읽거나 다른 증례를 시작하세요.'
 return $('prompt').textContent||currentTask()
}
function scopeHaze(){return scopeAccess.haze!==0}
function scopePrompt(){
 if(scopeHaze())return independent?'시야를 돌려도 같은 자리에 남는 흐린 부분이 있습니다. 먼저 시야를 확인하세요.':'오른쪽 위 ‘렌즈 닦기’를 누르세요. 시야가 돌아오면 장 앞을 살펴보세요.'
 return independent?'복강경을 돌려 무엇이 장을 가리는지 확인하고 시야를 확보하세요.':'무손상 집게를 고르세요. 노란 큰그물의 아래쪽을 잡고 위로 천천히 끌어 올린 뒤 놓으세요.'
}
function resetExposure(){
 const x=scopeAccess
 Object.assign(x,{stage:null,haze:0,cleaning:false,travel:0,offset:0,sweep:0,cleared:false})
 if(x.apron)x.apron.visible=false
 screenUniforms.occlusionState.value.set(0,0,0)
 $('wipeLens').hidden=true
}
function enterExposure(){
 const x=scopeAccess
 if(x.stage!==step||revision){
   x.stage=step;x.cleaning=false
   x.haze=revision?0:step===3.5?1:step===12&&bleed?2:0
   screenUniforms.occlusionState.value.set(x.haze===1?.92:0,x.haze===2?1:0,0)
   if(step===3.5&&!revision){
     x.cleared=false;x.travel=x.sweep=x.offset=0
     prepareApron()
   }
 }
 if(x.apron)x.apron.visible=!revision&&inside&&(step===3.5||x.cleared&&step<=15)
}
function refreshExposure(){
 const x=scopeAccess,b=$('wipeLens')
 b.hidden=!scopeHaze()
 b.disabled=x.cleaning
 b.querySelector('span').textContent=x.cleaning?'닦는 중':'렌즈 닦기'
 if(step===3.5||step===12&&scopeHaze()){
   if(step===12&&!x.cleaning){
     x.cleanPrompt=$('prompt').textContent;x.cleanChart=$('chart').textContent
     $('chart').textContent='간막 부근의 출혈을 확인하던 중 시야 가운데가 흐려졌습니다. 현재 혈압은 유지되고 있습니다.'
   }
   if(step===3.5){
     $('chart').textContent=scopeHaze()?
       (independent?'복강경을 넣었습니다. 시야 대부분이 가려졌습니다.':'복강경을 넣었습니다. 렌즈에 김이 서리고 장 앞에 지방막이 늘어져 있습니다.'):
       (independent?'렌즈는 깨끗해졌지만 시야가 여전히 좁습니다.':'장을 덮고 있는 노란 지방막이 큰그물입니다. 이 증례에서는 아래쪽이 붙어 있지 않아 움직일 수 있습니다.')
   }
   $('prompt').textContent=x.cleaning?'기구를 멈췄습니다. 시야가 돌아올 때까지 기다리세요.':scopePrompt()
   $('widePrompt').textContent=$('prompt').textContent
 }
 displayTask()
}
function cleanScope(){
 const x=scopeAccess
 if(!scopeHaze()||x.cleaning||drag||lockedJaw||!inside||revision)return
 picker(false);mode(false);hideAim();say('')
 x.cleaning=true;x.start=performance.now()
 $('tag').textContent='시야 정리 중'
 logAction('clean-lens',{typeId:x.haze})
 refreshExposure()
}
function driveExposure(t,dt){
 const x=scopeAccess
 if(x.cleaning){
    const u=sat((1000*t-x.start)/940),fade=1-S(.28,.61,u)
    const withdraw=S(.0,.31,u)*(1.-S(.62,1,u))
    screenUniforms.occlusionState.value.set(x.haze===1?.92*fade:0,x.haze===2?fade:0,withdraw)
    if(u>=1){
      x.cleaning=false;x.haze=0
      if(step===12){
         $('prompt').textContent=$('widePrompt').textContent=x.cleanPrompt
         $('chart').textContent=x.cleanChart
         $('tag').textContent='시야가 돌아왔습니다'
         refreshExposure()
      }
      else{
         refreshExposure()
         $('tag').textContent=independent?'시야를 다시 확인하세요':'큰그물의 아래쪽을 위로 끌어 올리세요'
      }
    }
 }
 if(x.apron?.visible)updateApron(t,dt)
}

// Resting clearance is sampled from the bowel in body coordinates. A compact
// strip of damped nodes controls the curved fold across the width; the upper
// boundary stays anchored while the hand can take hold at different points.
const looseFat=tissueMat(6,[1.023,.988,.863],.81,network(4))
looseFat.transparent=true;looseFat.forceSinglePass=true;looseFat.depthWrite=true
function prepareApron(){
 const x=scopeAccess
 if(x.apron&&x.case===variant){
   x.apron.visible=true;x.nodes.fill(0);x.speed.fill(0)
   x.hand=.523;x.depth=.842;poseApron(0);return
 }
 if(x.apron){
   x.apron.traverse(o=>o.geometry?.dispose())
   x.apron.removeFromParent()
 }
 const ground=drapeSupport([...field.children,appendix,primarySheet])
 const width=mobile?78:104,length=mobile?58:74
 const count=(width+1)*(length+1)
 const rest=new Float32Array(count*3),folded=new Float32Array(count*3),data=new Float32Array(count*3)
 const nodes=new Float32Array(width+1),speed=nodes.slice()
 const seed=variant?4.181:9.47
 const leaf=grid(field,looseFat,'apron',width,length,(u,v,i,j,k)=>{
   const s=2*u-1,L=v-.5
   const streak=sin(12.6*u+1.35*noise(u*2+seed,v*1.17)+.84*v)
   const bend=.57*noise(4.57*u+seed,.91*v)+.42*noise(2.74*u+seed,v*4.36)
   const hanging=sqrt(max(0,1.-s*s*.976))
   const long=variant?5.744:5.254
   const scallop=.191*sin(19.78*u+seed)+.269*noise(13*u+seed,v*1.7)+.139*sin(31.31*u-1.33*L)
   const tip=.38*bell((u-.23)/.114)+.36*bell((u-.792)/.092)-.421*bell((u-.486)/.087)
   const fingers=.095*noise(21*u+seed,2.07)+.087*sin(u*54.32+seed)+.071*noise(35*u,seed)
   const lobe=long*(.602+.398*hanging)+scallop*.74+.206*streak+.174*cos(5.63*u+seed)+tip+fingers*v*v
   const center=(variant?.663:1.07)-.42*L+.17*sin(3*v+.87)
   const dx=(variant?2.957:2.677)*s*(1-.072*v+.207*sin(v*3.37)+.098*bend)
   const X=center+dx+.321*bend+.236*v*streak+.072*noise(17*u,13*v)+.417*sin(3.31*v-.461)+.178*sin(12*v+seed)*s
   const Y=4.177-v*lobe+.241*bend+.15*streak+.14*L*noise(14*u,9*v)
   const lipid=cells(8.57*u+seed,7.58*v+s*.43)+.53*cells(17*u+seed,19.92*v)
   const ridge=.11*noise(u*11+seed,v*5)+.219*noise(u*6,v*4)+.085*streak
   const edge=min((1-abs(s))*1.23,(1-v)*2.8)
   const thickness=S(0,.184,edge)
   const cushion=max(.05,.197+.324*lipid+.811*ridge+.112*bend)*(.18+.82*thickness)
   const z0=ground(X,Y)
   const Z=max(z0+.117,1.66+.136*bend+.107*streak-.22*abs(s),2.16-.14*abs(Y)-.53*abs(s))+cushion
   const p=V(X,Y,Z)
   const pleat=sin(12.83*v+1.23*streak+1.45*bend+1.39*s)
   const highX=X+.314*s*v-.22*v+.097*pleat
   const highY=4.177-v*(1.558+.207*streak)-.087*scallop+.216*pleat+.29*abs(s)
   const highZ=max(ground(highX,highY)+.16,1.793+.389*pleat+.05*bend)+cushion
   rest.set([X,Y,Z],3*k);folded.set([highX,highY,highZ],3*k)
   data.set([S(.0,.97,v),.21*pleat+.057*bend,.158+.614*thickness],3*k)
   p.u=1.227*u+.049*bend+.032*streak+.35*seed
   p.v=1.145*v+.163*s+.047*ridge
   p.a=sat(.491+lipid*1.27+ridge*1.337+.203*thickness)
   p.b=.373+.627*S(.0,.073,edge)
   p.ao=sat(.842+.186*lipid+.29*ridge+.101*streak)
   return p
 },false,true)
 leaf.userData.fast=true;leaf.renderOrder=3
 Object.assign(x,{apron:leaf,rest,folded,data,nodes,speed,case:variant,hand:.523,depth:.842})
 // Relax the silhouettes, retaining the smaller height displacements.
 for(const a of [rest,folded])for(let n=0;n<4;n++){
   const saved=a.slice(),row=(length+1)*3
   for(let i=0;i<=width;i++)for(let j=1;j<=length;j++){
     const k=i*row+j*3
     for(let h=0;h<3;h++){
       let q=k+h,b=i?k-row+h:q,c=i<width?k+row+h:q
       const w=j===length?.302:.187
       a[q]=saved[q]+w*(saved[b]+saved[c]-2*saved[q])
       if(j!==length)a[q]+=.123*(saved[q-3]+saved[q+3]-2*saved[q])
     }
   }
 }
 x.hem=makeFoldMargin(leaf,width,length)
 const rng=prng(7351+19*variant),lobes=[],glisten=[],plaques=[]
 for(let i=0;i<57;i++){
    const s=.034+.93*rng(),v=.164+.795*rng(),z=.046+.086*rng(),r=.017+.016*rng()
    for(let j=0;j<4;j++){
       const u=s+r*j*.47*(rng()-.5),t=v+r*j*.63*(rng()-.5)
       lobes.push([u,t,r*(.49+.51*rng()),r*(.68+.36*rng()),z*(.63+.37*rng()),2.7*rng(),.74+.21*rng()])
    }
    glisten.push([s,v,r*.7,r*.42,.023+.034*rng(),2.6*rng(),.95])
 }
 if(variant)for(let i=0;i<53;i++){
   plaques.push([.747+.208*(rng()-.5),.864+.181*(rng()-.5),.012+.031*rng(),.012+.021*rng(),.017+.058*rng(),1.83*rng(),.76])
 }
 surfaceIslands(leaf,lobes,2,12111)
 surfaceIslands(leaf,glisten,0,11007)
 surfaceIslands(leaf,plaques,1,177)
 poseApron(0)
}
function poseApron(t){
 const {apron:o,rest:a,folded:b,data,nodes,offset,hand,depth,cleared}=scopeAccess
 const {uCount:n,vCount:m}=o.userData,p=o.geometry.attributes.position.array
 const phase=breathPhase(t),closed=!!drag?.apron
 for(let i=0,k=0;i<=n;i++){
   const u=i/n,l=sat(nodes[i]),peak=4*l*(1-l),along=bell((u-hand)/.201)
   const sway=.037*sin(phase+.92*u)*(.196+.804*l)
   for(let j=0;j<=m;j++,k+=3){
      const v=j/m,w=data[k],carry=along*w
      const tip=closed?bell((u-hand)/.041)*bell((v-depth)/.063):0
      const slack=peak*(.11+.83*w)*data[k+1]
      const x=mix(a[k],b[k],l)+offset*carry+slack
      const y=mix(a[k+1],b[k+1],l)+sway*w+.11*slack-.031*tip
      const z=mix(a[k+2],b[k+2],l)+peak*w*(.677+.307*along)+.029*w*cos(phase+u*.81)+.086*carry*peak-.051*tip*data[k+2]
      p[k]=x;p[k+1]=y;p[k+2]=z
   }
 }
 finishSurface(o);poseIslands(o);fitFoldMargin(o,scopeAccess.hem)
}

function apronTarget(){return pickPoint(scopeAccess.apron,variant?.591:.548,.822)}
function apronContact(a){
 if(scopeHaze())return 'obscured'
 if(a.n!=='apron'||a.uv.y<.586||a.uv.x<.132||a.uv.x>.894)return 'apron'
 return ''
}
function beginApron(e,a){
 const x=scopeAccess
 x.hand=a.uv.x;x.depth=a.uv.y;x.sweep=0;x.offset=0;x.nextCheck=0
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,
   q:a.q,tip:a.q.clone(),p:0,apron:true}
 $('aim').style.display='none';stow();pointTool(1,a.q,0,1)
 $('tag').textContent='큰그물을 잡았습니다'
 logAction('apron-grasp',{u:x.hand,v:x.depth})
}
function adjustApron(dx,dy,r){
 const x=scopeAccess,span=max(52,min(.306*r.height*zoom,215))
 const side=dx/max(r.width,1)
 if(dy>span*.42||abs(side)>.332){
   cancel();say('집게를 놓았습니다. 덮인 부위를 살피고 다시 잡으세요.');return
 }
 x.sweep=sat(-dy/span)
 x.offset=clamp(side*3.46,-.64,.64)*x.sweep
 drag.p=x.sweep
 progress(x.sweep)
 $('tag').textContent=x.sweep>.97?'시야 확인 중':independent?'큰그물 이동 중':'큰그물을 위로 끌어 올리세요'
}
function canSeeUnderFold(){
 const x=scopeAccess
 const checkRay=new T.Raycaster()
 body.updateMatrixWorld(true)
 const targets=[attachmentAt(4),attachmentAt(6),pickPoint(appendix,.497,.5)]
 for(const q of targets){
   const p=q.clone().add(body.position),view=p.clone().project(cam)
   if(Math.abs(view.x)>.92||Math.abs(view.y)>.92||view.x*view.x+view.y*view.y>1.21)return false
   const d=p.sub(cam.position)
   checkRay.far=d.length()-.025
   checkRay.set(cam.position,d.normalize())
   if(checkRay.intersectObjects([x.apron,x.hem],false).length)return false
 }
 return true
}
function dropApron(confirm){
 const x=scopeAccess
 const ready=confirm&&x.sweep>=.94&&x.travel>.81&&canSeeUnderFold()
 logAction('apron-release',{visible:!!ready,travel:x.travel})
 x.cleared=!!ready;x.sweep=ready?1:0
 resetGrip()
 if(ready){
    advance()
    say('장을 덮은 큰그물이 걷혔습니다. 이제 장의 주행을 살펴보세요.',true,2600)
 }else if(confirm){
    if(x.travel>.81&&x.sweep===0)homeCamera()
    say('아직 시야가 좁습니다. 정면에서 위로 천천히 당겨 시야가 열릴 때 놓으세요.')
 }
}
function updateApron(t,dt){
 const x=scopeAccess,o=x.apron,n=o.userData.uCount,p=x.nodes,s=x.speed
 if(x.cleared&&x.travel>.999&&Math.abs(x.offset)<.0001&&p.every(v=>abs(v-1)<.0001))return
 const held=!!drag?.apron
 if(!held)x.offset*=exp(-13*dt)
 // Short substeps keep damping and transverse coupling consistent at low fps.
 const duration=clamp(dt,0,.068),steps=max(1,Math.ceil(duration*150)),h=duration/steps
 for(let z=0;z<steps;z++){
    for(let i=0;i<=n;i++){
       const u=i/n,local=bell((u-x.hand)/.271)
       const goal=x.cleared?1:held?x.sweep*(.859+.141*local):0
       const tension=p[max(0,i-1)]+p[min(n,i+1)]-2*p[i]
       const stiffness=held?22+local*27:15
       s[i]+=h*((goal-p[i])*stiffness*stiffness+526*tension-1.71*stiffness*s[i])
    }
    for(let i=0;i<=n;i++)p[i]=clamp(p[i]+s[i]*h,-.001,1.005)
 }
 x.travel=sat(p[Math.round(n*x.hand)])
 poseApron(t)
 if(held){
   drag.tip.copy(pickPoint(o,x.hand,x.depth))
   pointTool(1,drag.tip,0,1)
   if(x.travel>.81&&x.sweep>=.94&&(!x.nextCheck||t>=x.nextCheck)){
     x.nextCheck=t+.068
     const clear=canSeeUnderFold()
     $('tag').textContent=clear?'시야 확보　·　손을 놓으세요':'시야를 확인하는 중입니다'
   }
 }
}

// A rounded, lobulated free edge closes the thin sheet. Its per-vertex
// coordinates refer to the same material points as on the anterior leaf.
function makeFoldMargin(host,w,h){
 const ids=[],radii=[]
 for(let j=0;j<h;j++)ids.push(j)
 for(let i=0;i<=w;i++)ids.push(i*(h+1)+h)
 for(let j=h-1;j>=0;j--)ids.push(w*(h+1)+j)
 const a=host.geometry.attributes
 for(let i=0;i<ids.length;i++)radii.push(.074+.022*sin(i*.73)+.046*noise(i*.36,19.7)+.015*noise(i*.88,3.28))
 const hem=grid(host,looseFat,'apron',ids.length-1,12,(s,t,i)=>{
    const k=ids[i],q=V(s,t,1.)
    q.s=a.param.getX(k);q.t=a.param.getY(k)
    q.u=a.uv.getX(k)+.031*cos(TAU*t);q.v=a.uv.getY(k)+.042*sin(TAU*t)
    q.a=.698+.17*sin(i*.7+t*TAU);q.b=.977;q.ao=.85+.096*sin(i*.92)
    return q
 },true)
 hem.userData.slots=ids;hem.userData.radii=radii;hem.userData.fast=true
 hem.renderOrder=3
 return hem
}
function fitFoldMargin(host,hem){
 const {slots,radii,vCount:n}=hem.userData
 const a=host.geometry.attributes.position.array,b=hem.geometry.attributes.position.array
 for(let i=0,k=0;i<slots.length;i++){
   const id=slots[i]*3,prev=slots[max(0,i-2)]*3,next=slots[min(slots.length-1,i+2)]*3
   const dx=a[next]-a[prev],dy=a[next+1]-a[prev+1],norm=sqrt(dx*dx+dy*dy)||1
   const r=radii[i]
   for(let j=0;j<=n;j++,k+=3){
     const theta=j*TAU/n
     const side=r*(.953+.096*cos(theta*3+.265*i))*cos(theta)
     b[k]=a[id]+side*dy/norm
     b[k+1]=a[id+1]-side*dx/norm
     b[k+2]=a[id+2]+r*(sin(theta)*.846-.32)
   }
 }
 finishSurface(hem)
}

// Visibility and tissue clearance are checked separately. The guard samples
// both ends of the device footprint; it cannot certify a clinical view.
function jawSight(jaw){
 if(scopeHaze())return 'lens'
 const rad=jaw.angle*PI/180,direction=V(sin(rad),-cos(rad),.119).normalize()
 const normal=V(-.119*sin(rad),.119*cos(rad),1).normalize()
 const occluders=field.children.filter(o=>o.visible&&o.isMesh&&['cecum','ileum','bowel','fat','apron'].includes(o.name))
 if(scopeAccess.apron?.visible)occluders.push(scopeAccess.hem)
 const line=new T.Raycaster()
 body.updateMatrixWorld(true)
 for(const t of [-1.23,1.22]){
    const end=jaw.plane.clone().addScaledVector(direction,t*cartridge(jaw.phase)).addScaledVector(normal,.153)
    const p=end.add(body.position),b=p.clone().project(cam)
    const x=b.x/scopeOverscan,y=b.y/scopeOverscan
    if(abs(x)>.927||abs(y)>.908||sq(x)+sq(y)>1.174)return 'outside'
    const delta=p.sub(cam.position)
    line.far=delta.length()-.04
    line.set(cam.position,delta.normalize())
    if(line.intersectObjects(occluders,false).length)return 'blocked'
 }
 return ''
}
function updateJawView(jaw,t){
 if(jaw.firing||t<jaw.checkAgain)return
 jaw.checkAgain=t+149
 const status=jawSight(jaw)
 if(status===jaw.sight)return
 jaw.sight=status
 $('jawText').textContent=status?'시야 부족':'압착 유지'
 $('fireJaw').classList.toggle('blocked',!!status)
 $('tag').textContent=status?'기구 양끝이 보이도록 시야를 조절하세요':'기구 양끝과 주변 조직을 살펴보세요'
 displayTask()
}

function visionReview(){
 const clean=sessionData.filter(a=>a.type==='clean-lens').length
 if(!clean)return
 const count=k=>sessionData.filter(a=>a.type===k).length
 const releases=sessionData.filter(a=>a.type==='apron-release'&&!a.visible).length
 const d=document.createElement('details')
 d.className='visionReview'
 const label=document.createElement('summary')
 label.textContent='시야 확보 과정 돌아보기'
 const a=document.createElement('p')
 a.textContent='렌즈 정리 '+clean+'회　·　큰그물을 다시 잡은 횟수 '+releases+'회'
 const b=document.createElement('p')
 b.textContent='렌즈가 흐릴 때 접촉을 멈춘 횟수 '+count('obscured-contact')+'회　·　봉합기 끝이 가려져 작동을 보류한 횟수 '+count('lost-view')+'회'
 const text=document.createElement('p')
 text.textContent='카메라를 돌려도 같은 자리에 남은 흐린 부분과, 큰그물이 움직이면서 드러난 장을 구별해 보세요. 이 기록은 모형 안의 조작 횟수로, 숙련도를 평가할 수 없습니다.'
 const link=document.createElement('a')
 link.href='evidence.html#vision';link.target='_blank';link.rel='noopener'
 link.textContent='네 장면과 해부 구조 비교하기 ↗'
 d.append(label,a,b,text,link)
 $('actions').querySelector('.outcome').after(d)
}
