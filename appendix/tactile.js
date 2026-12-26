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
  pivot=null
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
   btn('labSwitch',pivot?'직접 드래그':'포트 조작',()=>setPort(!pivot),!!pivot).id='switchPort'
   btn('labSwitch','초기화',()=>setPort(!!pivot))
   btn('actions','해부 구조 살피기',openLabels,false,'camIcon')
   btn('actions',returnTo===22?'결과로 돌아가기':'증례로 돌아가기',exitAtlas,true)
   $('controls').children[0].innerHTML=ico('handsIcon')+'집게'
   $('tag').textContent='충수 또는 간막 위에서 드래그'
   $('toolTip').textContent='자유 변형 모형입니다. 환자에게 적용할 수 있는 조작법이나 안전 범위를 제시하지 않습니다.'
   if(pivot){
     $('caption').textContent='LAP   /   PORT'
     $('title').textContent='포트와 집게 조작'
     $('chart').textContent='손잡이를 움직이면 포트 안쪽 집게 끝은 반대 방향으로 갑니다. 기구 축을 따라 처음 닿는 표면까지만 전진합니다.'
     $('prompt').textContent='드래그로 방향을 맞추고 전진해 보세요. 표면에 닿으면 잡기를 누릅니다. 당겨 본 뒤 놓으세요.'
     $('toolTip').textContent='휠 또는 W·S로 깊이 조정　·　Q·E 회전　·　G 잡기와 놓기\n표면까지의 거리는 모형의 상대값입니다. 실제 손에 가해지는 힘은 재현하지 않습니다.'
     $('controls').children[0].innerHTML=ico('handsIcon')+'손잡이'
     portUpdate(performance.now(),true)
   }
}
function benchTick(t){
  if(!freeMotion||t-plotTime<1000/24||!$('loadPlot'))return
  plotTime=plotTime&&t-plotTime<110?plotTime+1000/24:t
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
  if(freeMotion&&pivot)return portUpdate(performance.now())
  if(!freeMotion||!localGrip)return false
  const {mesh,s,t}=localGrip
  const a=pickPoint(mesh,s,t)
  let xy=projectToView(a)
  place(left,a,model.pressure)
  aimAt({clientX:xy.x,clientY:xy.y},true)
  lens.uContact.value.set(a.x,a.y+body.position.y,a.z+body.position.z,model.pressure*.74)
  return true
}

// Optional manual pivot rig. The two handle angles, insertion and shaft
// rotation are independent. Distances and travel limits use game units.
// A tiled broad phase keeps surface queries local even on the cecum.
let pivot=null
const portTiles=new WeakMap()
function spatialTiles(o){
 const a=o.geometry.attributes.position,{uCount:n,vCount:m}=o.userData
 let cache=portTiles.get(o)
 if(cache&&cache.version===a.version)return cache.arr
 if(!cache){
   let arr=[]
   for(let i=0;i<n;i+=10)for(let j=0;j<m;j+=10)
       arr.push({i,j,end:min(i+10,n),last:min(j+10,m),box:new T.Box3()})
   cache={arr};portTiles.set(o,cache)
 }
 const p=a.array
 for(let t of cache.arr){
    let low=t.box.min,high=t.box.max
    low.set(1e4,1e4,1e4);high.set(-1e4,-1e4,-1e4)
    for(let i=t.i;i<=t.end;i++)for(let j=t.j,k=(i*(m+1)+t.j)*3;j<=t.last;j++,k+=3){
       let x=p[k],y=p[k+1],z=p[k+2]
       if(x<low.x)low.x=x;if(x>high.x)high.x=x
       if(y<low.y)low.y=y;if(y>high.y)high.y=y
       if(z<low.z)low.z=z;if(z>high.z)high.z=z
    }
    t.box.expandByScalar(.00001)
 }
 cache.version=a.version
 return cache.arr
}
function portHit(origin,dir){
 const line=new T.Raycaster(origin.clone().add(body.position),dir)
 let local=new T.Ray(),inv=new T.Matrix4(),a=V(),b=V(),c=V(),hit=V(),best=null
 body.updateMatrixWorld(true)
 for(let o of interactiveMeshes()){
    const g=o.geometry,m=o.userData.vCount
    if(!m||!g.index){
       const z=line.intersectObject(o,false)[0]
       if(z&&(!best||z.distance<best.distance))best=z
       continue
    }
    local.copy(line.ray).applyMatrix4(inv.copy(o.matrixWorld).invert())
    if(g.boundingSphere&&!local.intersectsSphere(g.boundingSphere))continue
    let ix=g.index.array,p=g.attributes.position
    for(let tile of spatialTiles(o)){
       if(!local.intersectsBox(tile.box))continue
       for(let i=tile.i;i<tile.end;i++){
         let stop=6*(i*m+tile.last)
         for(let k=6*(i*m+tile.j);k<stop;k+=3){
           a.fromBufferAttribute(p,ix[k]);b.fromBufferAttribute(p,ix[k+1]);c.fromBufferAttribute(p,ix[k+2])
           if(!local.intersectTriangle(a,b,c,false,hit))continue
           hit.applyMatrix4(o.matrixWorld)
           let d=hit.distanceTo(line.ray.origin)
           if(!best||d<best.distance)best={distance:d,object:o,point:hit.clone(),face:{a:ix[k],b:ix[k+1],c:ix[k+2]}}
         }
       }
    }
 }
 if(best){
    best.uv=paramAt(best)
    best.vessel=veinAt(best.object,best.uv)
    best.local=best.point.clone().sub(body.position)
 }
 return best
}
function setPort(on){
 if(drag)cancel()
 if(pivot){pivot=null;model?.release()}
 clearBench()
 if(on){
   let dir=pickPoint(primarySheet,.735,.34).sub(portL)
   const initial=dir.length()
   dir.normalize()
   pivot={dir,depth:initial-.532,roll:0,display:V(),command:V(),held:false,last:-1e5,dirty:true,hit:null,limited:false,gap:1,travel:0}
 }
 show()
}
function portReadout(p){
 let info=p.held?(p.limited?'이동 한계':'견인 중'):p.hit&&p.gap<.038?'접촉':p.hit?'표면까지 '+p.gap.toFixed(2):'접근 범위 밖'
 if(p.hit&&!p.held&&p.gap<.038)info+=' · '+(p.hit.vessel?'혈관':names[p.hit.object.name]||'조직')
 $('tag').textContent=look?'시야 회전　·　포트는 고정해 둡니다':info+'　/　회전 '+p.roll+'°'
 $('portJaw').textContent=p.held?'놓기':'잡기'
 $('portJaw').setAttribute('aria-pressed',String(p.held))
 $('portJaw').classList.toggle('on',!!(p.held||p.hit&&p.gap<.038))
}
function portUpdate(t,now=false){
 let p=pivot
 if(!p)return false
 if(p.held){
    p.command.copy(portL).addScaledVector(p.dir,p.depth)
    labPull.copy(p.command).sub(localGrip.hit)
    const reach=localGrip.mesh===primarySheet?.927:.71
    p.limited=labPull.length()>reach
    if(p.limited){
       labPull.setLength(reach)
       p.command.copy(localGrip.hit).add(labPull)
       p.dir.copy(p.command).sub(portL);p.depth=p.dir.length();p.dir.normalize()
    }
    p.display.copy(pickPoint(localGrip.mesh,localGrip.s,localGrip.t))
 }else if(p.dirty||now||t-p.last>83){
    p.last=t;p.dirty=false
    p.hit=portHit(portL,p.dir)
    if(p.hit)p.depth=min(p.depth,p.hit.distance)
    p.gap=p.hit?p.hit.distance-p.depth:Infinity
    p.display.copy(portL).addScaledVector(p.dir,p.depth)
 }
 const hand=left
 hand.visible=true
 if(p.prev)p.travel+=p.display.distanceTo(p.prev)
 else p.prev=V()
 p.prev.copy(p.display)
 // Exactly align local +Z of the shaft with the fixed pivot in the body.
 hand.position.copy(p.display)
 hand.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(portL,p.display,V(0,1,0)))
 hand.rotateZ(-.64+p.roll*PI/180)
 const closed=p.held?model.pressure:0
 hand.jaws.forEach((o,i)=>o.rotation.x=(i?1:-1)*mix(.246,.023,closed))
 let pos=p.display.clone().add(body.position)
 lens.uContact.value.set(pos.x,pos.y,pos.z,.68*closed)
 portReadout(p)
 return true
}
function portJaw(){
 let p=pivot
 if(!p||!freeMotion)return
 portUpdate(performance.now(),true)
 say('')
 if(p.held){
    model.release()
    p.held=false;p.dirty=true
    p.dir.copy(p.display).sub(portL);p.depth=p.dir.length()-.078;p.dir.normalize()
    portUpdate(performance.now(),true)
    return
 }
 let a=p.hit
 if(!a||p.gap>.038){say('집게 끝이 아직 닿지 않았습니다. 전진으로 깊이를 조절하세요.');return}
 let m=a.object,u=a.uv
 if(m!==primarySheet&&m!==appendix){say((names[m.name]||'다른 구조')+'에 먼저 닿았습니다. 후진하고 손잡이 방향을 바꿔 보세요.');return}
 if(m===appendix&&(u.x<.18||u.x>.958)||m===primarySheet&&u.y>.859){
    say('고정된 가장자리입니다. 중앙 쪽으로 옮겨 보세요.');return
 }
 if(a.vessel){say('표시된 혈관에 닿았습니다. 집게 위치를 바꿔 보세요.');return}
 // Probe the projected lips before closing, outside the central ray.
 for(let sign of [-1,1]){
    let offset=V(0,sign*.096,0).applyQuaternion(left.quaternion)
    let side=portHit(portL.clone().add(offset),p.dir)
    if(side&&side.distance<p.depth+.073&&side.distance>p.depth-1.146){
       if(side.object!==m||side.vessel){
         say('집게 가장자리에 '+(side.vessel?'혈관':names[side.object.name]||'다른 조직')+'이 겹칩니다. 집게를 돌리거나 위치를 바꿔 보세요.');return
       }
    }
 }
 model.graspAt(m,u.x,u.y,true);plotCount++
 p.held=true;p.limited=false
 portUpdate(performance.now(),true)
}
function portMotion(dx,dy){
 if(!pivot)return
 if($('msg').textContent)say('')
 // Body-fixed handle displacement. The inner tip moves oppositely.
 const p=pivot,k=6.46/(max(150,canvas.clientHeight)*zoom*p.depth)
 p.dir.x-=dx*k;p.dir.y+=dy*k
 p.dir.z=min(-.28,p.dir.z)
 p.dir.normalize()
 let q=p.dir.clone().multiplyScalar(p.depth).add(portL)
 q.x=clamp(q.x,-2.8,3.76);q.y=clamp(q.y,-2.53,1.72)
 p.dir.copy(q).sub(portL).normalize()
 p.dirty=true
}
function portMove(d=0,r=0){
 if(!pivot)return
 if($('msg').textContent)say('')
 let p=pivot
 p.roll=(p.roll+r+360)%360
 p.depth=clamp(p.depth+d,5.36,12.49)
 p.dirty=true
 portUpdate(performance.now(),true)
}
function portBar(){
 let bar=$('portBar')
 bar.replaceChildren()
 if(!pivot||!freeMotion){bar.hidden=true;return}
 bar.hidden=false
 for(let [text,label,fn,id] of [
   ['후진','후진 (S)',()=>portMove(-.146),'portBack'],
   ['전진','전진 (W)',()=>portMove(.146),'portFwd'],
   ['↶ 15°','집게 왼쪽 회전 (Q)',()=>portMove(0,-15),'portLeft'],
   ['↷ 15°','집게 오른쪽 회전 (E)',()=>portMove(0,15),'portRight'],
   ['잡기','집게를 닫거나 열기 (G)',portJaw,'portJaw']
 ]){
   const el=btn('portBar',text,fn)
   el.title=label;el.id=id;el.setAttribute('aria-label',label)
 }
}
function portKey(k,repeat){
 if(!freeMotion||!pivot)return false
 let f={w:()=>portMove(.146),s:()=>portMove(-.146),q:()=>portMove(0,-15),e:()=>portMove(0,15),g:()=>{if(!repeat)portJaw()}}[k]
 if(!f)return false
 f();return true
}
