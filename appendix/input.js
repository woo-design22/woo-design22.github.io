'use strict'
const needed={4:0,5:0,6:0,8:3,9:1,10:2,12:4,13:2,14:5,15:0}
function mode(v){resetGrip();look=v;[...$('controls').children].slice(0,2).forEach((b,i)=>b.classList.toggle('on',i===+v))}
function choose(i){mode(false);tool=i;[...$('actions').children].forEach((b,k)=>b.classList.toggle('on',k===i));say('');rotate(0)}
function rotate(d){angle=(angle+d+180)%180;$('tag').textContent=tools[tool]+(tool===2?'　봉합선 '+angle+'°':step===14?'　↑ 상단 ¼로 회수':'　·　조직을 직접 짚으세요')}
function locate(e){
 let a=hit(e);if(!a)return null
 let q=a.point.clone().sub(body.position),n=a.object.name,r=canvas.getBoundingClientRect()
 Object.assign($('aim').style,{left:e.clientX-r.x+'px',top:e.clientY-r.y+'px',display:'block'})
 right.visible=tool!==0;stapler.visible=tool===2;clipTool.visible=tool===4;bag.visible=ring.visible=tool===5
 right.jaws.forEach(j=>j.visible=tool===1)
 place(right,q,!!drag,angle*Math.PI/180)
 if(tool!==1)right.position.add(V(0,0,-.56).applyQuaternion(right.quaternion))
 stapler.position.copy(q);stapler.rotation.z=angle*Math.PI/180;clipTool.position.copy(q)
 ring.position.copy(q);bag.position.copy(q);bag.position.z-=.21
 return {q,n,vessel:a.object.material===vein}
}
function valid(a){
 if(!a)return false
 let {n,q}=a
 if(needed[step]!==tool)return false
 switch(step){
 case 4:return n==='ileum'
 case 5:return n==='cecum'
 case 6:return n==='appendix'&&q.x<-.85||n==='cecum'&&q.distanceTo(base)<.52
 case 8:return n==='fluid'
 case 9:return n==='meso'&&q.x>.32&&q.y<.51&&a.vessel!==true
 case 10:return n==='meso'&&Math.abs(q.x)<.62&&q.y<.19&&q.y> -1.23&&angle===90
 case 12:return n==='bleed'
 case 13:return n==='appendix'&&q.x<-.96&&q.x> -1.55&&angle===0
 case 14:return n==='appendix'||n==='flap'
 case 15:return ['stump','line'].includes(n)
 }}
function fail(a){
 if(tool!==needed[step])return wrong('이 단계에 맞는 기구를 다시 고르세요.')
 if(tool===2&&angle!==(step===10?90:0))return wrong('봉합선이 비스듬합니다. 회전 버튼으로 방향을 조정하세요.')
 wrong((names[a?.n]||'시야 밖')+' 부위입니다. '+(step===9?'충수 벽과 혈관을 피해 간막 가장자리를 잡으세요.':'경계를 다시 살피세요. 필요하면 단서를 열어 보세요.'))
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onwheel=e=>{if(inside&&!drag){e.preventDefault();zoom=clamp(zoom-e.deltaY*.001,.73,1.65)}}
canvas.onpointerdown=e=>{
 if(!inside||drag||!e.isPrimary)return
 canvas.setPointerCapture(e.pointerId)
 if(look||e.button===2){drag={orbit:true,x:e.clientX,y:e.clientY};return}
 if(revision){let a=locate(e);if(a){$('tag').textContent=names[a.n];$('prompt').textContent=({ileum:'소장의 마지막 구간입니다. 맹장으로 들어가는 곳을 기준으로 충수 기저부의 위치를 가늠합니다.',cecum:'대장의 시작 부분입니다. 바깥쪽 세로 근육 띠가 충수 기저부에서 만납니다.',meso:'충수에 혈액을 공급하는 혈관이 지나는 복막 주름입니다. 혈관 분지는 사람마다 다릅니다.',appendix:'맹장에 붙은 끝이 막힌 관입니다. 모형에서는 부종과 발적을 강조했습니다.',hole:'충수 벽의 국소 결손을 어둡게 표시했습니다. 실제 천공은 이처럼 분명하지 않을 수 있습니다.',fluid:'천공에 동반된 탁한 액체를 표시했습니다. 색만으로 감염 여부를 확정할 수 없습니다.',fat:'주변 지방 조직을 단순화했습니다.',bowel:'주변 소장 고리입니다. 충수와 구별해 보호해야 합니다.'})[a.n]||names[a.n]}return}
 if(!(step in needed))return
 let a=locate(e)
 if(!valid(a)){fail(a);return}
 if(!tool){
 if(step===15){inspected.add(a.n==='stump'?'stump':'line');if(inspected.size<2){show();say('한 곳의 상태를 확인했습니다. 다른 절단선도 살펴보세요.');return}}
 advance();return}
 drag={x:e.clientX,y:e.clientY,start:performance.now(),q:a.q,p:0}
 if(step===9){left.visible=true;place(left,a.q,true);right.visible=false}
 say('');if(tool===5)$('tag').textContent='↑　회수백을 위로 끌어 올리세요'
}
canvas.onpointermove=e=>{
 if(!inside||!e.isPrimary)return
 if(drag?.orbit){yaw=clamp(yaw-(e.clientX-drag.x)*.005,-.66,.66);pitch=clamp(pitch+(e.clientY-drag.y)*.005,-.54,.54);drag.x=e.clientX;drag.y=e.clientY;return}
 if(!(step in needed)||look)return
 if(drag&&step===9){
 let t=(e.clientY-drag.y)/canvas.clientHeight*6/zoom
 if(t>1.48||Math.abs(e.clientX-drag.x)>canvas.clientWidth*.19){cancel();wrong('견인이 너무 강하거나 옆으로 치우쳤습니다. 힘을 줄이고 다시 잡으세요.');return}
 drag.p=clamp(t,0,1);$('bar').style.width=100*drag.p+'%'
 if(Math.abs(lift-drag.p)>.055){lift=drag.p;anatomy();place(left,drag.q.clone().add(V(0,-lift*1.3,lift*.65)),true)}
 return}
 if(drag&&step===14){
 let y=(e.clientY-canvas.getBoundingClientRect().top)/canvas.clientHeight
 drag.p=y<=.25?1:0;let offset=clamp((drag.y-e.clientY)/canvas.clientHeight*7/zoom,0,4)
 dynamic.position.y=offset;left.position.y=grip.y+offset;ring.position.y=bag.position.y=drag.q.y+offset
 place(right,ring.position,true);$('bar').style.width=clamp((.75-y)*200,0,100)+'%';return}
 let a=locate(e)
 if(drag&&(!valid(a)||drag.q.distanceTo(a.q)>.38)){cancel();say('기구가 움직여 작동을 멈췄습니다. 다시 맞춰 주세요.')}
}
function cancel(){
 if(step===9&&drag&&!drag.orbit){left.visible=false;lift=0;anatomy()}
 if(step===14){dynamic.position.y=0;place(left,grip,true)}
 resetGrip()
}
function finish(){
 if(step===8)fluid=false
 if(step===9)lift=1
 if(step===10){divided=true;bleed=!!variant}
 if(step===12)bleed=false
 if(step===13)cut=true
 if(step===14){removed=true;dynamic.position.y=0}
 anatomy();advance()
}
canvas.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 if(drag.orbit){resetGrip();return}
 if(drag.p>=1||step!==9&&step!==14&&performance.now()-drag.start>=1100)finish()
 else {cancel();say('완료 전에 놓아 취소했습니다. 다시 시도하세요.')}
}
canvas.onpointercancel=cancel;window.addEventListener('blur',()=>{if(drag)cancel()})
let rate=96,last=0,beat=0
function monitor(t){
 let fever=variant&&step===21,goal=bleed?114:fever?108:step<3?(variant?106:96):step>19?81:76+variant*8+lift*4
 rate+=(goal-rate)*Math.min(1,(t-last)/1500);beat+=(t-last)*rate/60000;last=t
 $('hr').textContent=Math.round(rate+Math.sin(t*.0015));$('bp').textContent=bleed?'103/65':fever?'108/69':step<3?'122/76':step<20?'113/71':'118/73'
 $('co').textContent=step>=3&&step<20?inside?37:35:'—';$('ox').textContent=step<3?98:99
 let c=$('ecg').getContext('2d');c.clearRect(0,0,400,80);c.beginPath();c.strokeStyle='#71efac';c.lineWidth=2
 for(let x=0;x<400;x++){let u=(beat+x*.009)%1,f=(a,b)=>Math.exp(-(((u-a)/b)**2))
 c.lineTo(x,45-6*f(.14,.035)+8*f(.253,.017)-37*f(.28,.016)+14*f(.31,.018)-11*f(.56,.072)+Math.sin(x/42+t/500))}
 c.stroke()
}
function frame(t){
 if(drag&&!drag.orbit&&![9,14].includes(step)){
 drag.p=clamp((t-drag.start)/1100,0,1);$('bar').style.width=100*drag.p+'%'
 if(drag.p===1)finish()}
 monitor(t);render(t);requestAnimationFrame(frame)
}
start(0);requestAnimationFrame(frame)
