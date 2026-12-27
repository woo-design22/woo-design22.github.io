'use strict'
// Safety envelope for the two animated jaw closures. It is a geometric game
// interlock, not a mechanical model of any particular medical device.
function attachmentAt(n){
 switch(n){
   case 3.5:return apronTarget()
   case 4:return pickPoint(ileum,.264,.5)
   case 5:return pickPoint(cecum,.39,.466)
   case 6:case 13:return pickPoint(appendix,rootU,.5)
   case 8:return poolCenter.clone()
   case 9:return pickPoint(primarySheet,.735,.34)
   case 9.5:return planeTarget()
   case 10:return pickPoint(primarySheet,.49,splitV)
   case 12:return spot.clone()
   case 14:return pickPoint(appendix,.529,.5)
   case 15:return inspected?.has('stump')?pickPoint(proximalFlap,.28,.139):pickPoint(stump,.758,.5)
 }
 return V()
}
// Convert each protected surface triangle to the tool's transverse, axial,
// and normal coordinates. Outcodes reject triangles outside a common side.
// A polygon clip resolves grazing hits when all three vertices are outside.
const collisionScratch={xyz:new Float64Array(24000*3),bits:new Uint8Array(24000),
  A:new Float64Array(36),B:new Float64Array(36)}
function clippedFace(a,b,c,planes,tmp){
 let P=tmp.A,R=tmp.B,m=3
 for(let j=0;j<3;j++){
    P[j]=tmp.xyz[3*a+j];P[3+j]=tmp.xyz[3*b+j];P[6+j]=tmp.xyz[3*c+j]
 }
 for(let plane of planes){
   const [x,y,z,k]=plane
   let n=0,l=(m-1)*3,g=x*P[l]+y*P[l+1]+z*P[l+2]+k
   for(let i=0;i<3*m;i+=3){
     let h=x*P[i]+y*P[i+1]+z*P[i+2]+k
     if((g>=0)!==(h>=0)){
       let t=g/(g-h)
       for(let j=0;j<3;j++)R[n++]=mix(P[l+j],P[i+j],t)
     }
     if(h>=0){R[n++]=P[i];R[n++]=P[i+1];R[n++]=P[i+2]}
     g=h;l=i
   }
   if(!n)return false
   m=n/3;const swap=P;P=R;R=swap
 }
 return true
}
const jawProfile={minus:1.224,plus:1.195,half:.186,top:.454,bottom:.363,deltaTop:.203,deltaBottom:.206}
function cartridge(phase){return phase===13?.75:1}
function envelope(phase){const l=cartridge(phase);return {...jawProfile,minus:1.224*l,plus:1.195*l,top:.174+.28*l,bottom:.082+.281*l}}
function surfaceCrossing(m,q,dx,dy,collect=false,profile=jawProfile){
  const g=m.geometry,b=g.boundingSphere
  if(b&&q.distanceToSquared(b.center)>(b.radius+1.55)**2)return 0
  const p=g.attributes.position.array,idx=g.index.array
  const {minus,plus,half,top,bottom,deltaTop,deltaBottom}=profile
  const planes=[[1,0,0,half],[-1,0,0,half],[0,1,0,minus],[0,-1,0,plus],[0,-deltaTop,-1,top],[0,-deltaBottom,1,bottom]]
  const tmp=collisionScratch
  if(p.length>tmp.xyz.length){
     tmp.xyz=new Float64Array(p.length)
     tmp.bits=new Uint8Array(p.length/3)
  }
  const bits=tmp.bits,r=tmp.xyz
  let inside=0,allOutside=63
  for(let i=0,j=0;i<p.length;i+=3,j++){
    const x=p[i]-q.x,y=p[i+1]-q.y,z=p[i+2]-q.z
    let d=x*dx+y*dy,u=y*dx-x*dy,h=z-.119*d
    r[i]=u;r[i+1]=d;r[i+2]=h
    const k=(u< -half?1:u>half?2:0)|(d< -minus?4:d>plus?8:0)|(h>top-d*deltaTop?16:h<d*deltaBottom-bottom?32:0)
    bits[j]=k;allOutside&=k
    if(!k){if(!collect)return 1;inside++}
  }
  if(inside||allOutside||collect)return inside
  for(let i=0;i<idx.length;i+=3){
      let a=idx[i],b=idx[i+1],c=idx[i+2]
      if(bits[a]&bits[b]&bits[c])continue
      if(clippedFace(a,b,c,planes,tmp))return 1
  }
  return 0
}
function checkVolume(q,deg,phase){
 const a=PI*deg/180,dx=sin(a),dy=-cos(a)
 const target=phase===10?primarySheet:appendix,area=envelope(phase)
 const obstacles=[cecum,ileum,...field.children.filter(o=>o.name==='bowel'||(o.name==='apron'&&o.visible)),appendix,primarySheet,proximalFlap,distalFlap]
 for(let m of obstacles){
   if(!m||m===target)continue
   if(surfaceCrossing(m,q,dx,dy,false,area))return m.name
 }
 if(!target||surfaceCrossing(target,q,dx,dy,true,area)<11)return 'miss'
 return ''
}

function centerPlane(phase,q){
 const anchor=attachmentAt(phase)
 if(phase===10){
    anchor.x+=.54*(q.x-anchor.x)
    anchor.y+=.35*(q.y-anchor.y)
    anchor.z-=.034
 }else{
    anchor.x=root.x+.045+.54*(q.x-anchor.x)
    anchor.y+=.38*(q.y-anchor.y)-.041
    anchor.z-=.092
 }
 return anchor
}
function placement(a,phase=step,selected=tool,deg=angle){
 if(!a)return 'outside'
 let {n,q,uv,vessel}=a
 if(needed[phase]!==selected)return 'instrument'
 if(!selected){
   if(phase===4&&n==='ileum'||phase===5&&n==='cecum')return ''
   if(phase===6&&(n==='appendix'&&uv.x<.216||n==='cecum'&&q.distanceTo(root)<.54))return ''
   if(phase===15&&(n==='line'||n==='stump'))return ''
   return 'tissue'
 }
 switch(phase){
 case 3.5:return apronContact(a)
 case 8:return n==='fluid'?'':'tissue'
 case 9:
    if(n!=='meso'||uv.x<.575||uv.x>.965||uv.y<.228||uv.y>.523)return 'edge'
    return vessel?'vessel':''
 case 9.5:if(n==='plane'&&clearanceToLeft(q,phase)<0)return 'collision'
    return n==='plane'&&uv.x>.215&&uv.x<.774&&uv.y>.087&&uv.y<.946?'':'tissue'
 case 10:
    if(n!=='meso')return 'tissue'
    if(min(abs(90-deg),abs(270-deg))>6)return 'angle'
    if(uv.x<.325||uv.x>.63||uv.y<.407||uv.y>.661)return 'offcenter'
    break
 case 12:return n==='bleed'?(clearanceToLeft(q,phase)<0?'collision':''):'tissue'
 case 13:
    if(n!=='appendix')return 'tissue'
    if(min(deg,180-deg)>6)return 'angle'
    if(uv.x<.083||uv.x>.174)return 'offcenter'
    break
 case 14:return ['appendix','flap'].includes(n)?'':'tissue'
 default:return 'phase'
 }
 let origin=centerPlane(phase,q)
 if(min(clearanceToLeft(origin,phase,deg,0),clearanceToLeft(origin,phase,deg,.62))<0)return 'collision'
 const clash=checkVolume(origin,deg,phase)
 if(clash)return clash==='miss'?'offcenter':clash
 a.plane=origin;return ''
}
function contact(e){
 const h=hit(e)
 if(!h)return null
 const uv=paramAt(h)
 const q=body.worldToLocal(h.point.clone())
 if(typeof revision!=='undefined'&&revision&&!freeMotion)rememberSurface(q,h)
 return {q,uv,n:h.object.name,vessel:veinAt(h.object,uv)}
}
function resetMovement(){
 if(model)rebuildElastic()
 desiredLift=lift=gripOffset=desiredSide=pressDepth=0
 grasp={s:.746,t:.317}
 activePose=null
 dynamic.position.set(0,0,0)
 dynamic.scale.set(1,1,1)
 dynamic.rotation.set(0,0,0)
}
let activePose=null,holdPhase=0,steady=false
const toolTip=V(),lastToolTip=V()
function approach(id,p,deg,pressure=0){
 const same=activePose?.id===id
 activePose={id,p:p.clone(),deg,pressure}
 if(!same||pressure>0)toolTip.copy(p)
 pointTool(id,toolTip,deg,pressure)
}
function stow(){
 activePose=null;retractTools()
}
function steerTissue(t,dt){
 let follow=1.-Math.exp(-dt*27)
 if(Math.abs(desiredLift-lift)>.0002||abs(desiredSide-gripOffset)>.0002){
   lift=mix(lift,desiredLift,follow);gripOffset=mix(gripOffset,desiredSide,follow)
 }else {lift=desiredLift;gripOffset=desiredSide}
 prepareWallMotion(t)
 if(!syncElastic(dt))poseTissue(wallPoseDue)
 if(!holdBench()&&left.visible&&!removed){
   if(cut&&drag?.retrieve){
       let anchor=dynamic.localToWorld(grip.clone())
       place(left,body.worldToLocal(anchor),1-S(.18,.52,drag.p))
       if(drag.p>.43)left.position.addScaledVector(portL,S(.43,.9,drag.p)*1.1)
   }else place(left,grip,true)
 }
 if(bleedingPoint){
   let pulse=typeof beat==='number'?beat*TAU:t*11.81
   let k=1+.051*pow(max(0,sin(pulse)),3)
   const control=typeof step!=='undefined'&&step===12&&drag?.p&&activePose?.id===4?1.-.32*drag.p:1.
   bleedingPoint.scale.set(k*control,(1.+.048*sin(pulse))*control,k*k*control)
 }
 if(fluidSurface){
   let a=drag?.aspirate?S(.06,1,drag.p):0
   fluidSurface.scale.set(1-.863*a,(1-.83*a)*(1+.024*sin(t*2.8)),1-.54*a)
   if(a&&drag?.aspirate){
     let q=drag.q;fluidSurface.position.copy(poolCenter).lerp(q,a);fluidSurface.position.z-=.101*a
   }else fluidSurface.position.copy(poolCenter)
   liquidMaterial.uniforms.amount.value=.936*(1.-S(.63,1,a))
   liquidMaterial.uniforms.drawDown.value=a
   if(a&&drag?.aspirate)liquidMaterial.uniforms.outlet.value.set(.267*(drag.q.x-poolCenter.x),.451*(drag.q.y-poolCenter.y))
   lens.uState.value.y=1-a
 }
}
function driveSurgery(t,dt){
 if(typeof step==='undefined')return
 steerTissue(t,dt)
 if(typeof driveExposure==='function')driveExposure(t,dt)
 playRelease(t*1000)
 if(activePose){
   const {p,id,deg,pressure}=activePose
   if(drag)toolTip.copy(p)
   else toolTip.lerp(p,1.-Math.exp(-dt*32))
   if(id!==5||lastToolTip.distanceToSquared(toolTip)>.00001||drag)pointTool(id,toolTip,deg,pressure)
   lastToolTip.copy(toolTip)
   lens.uContact.value.set(p.x,p.y+body.position.y,p.z+body.position.z,pressure)
 }
}
function drawSpecimen(fraction){
 const f=sat(fraction)
 const p=dynamic.position
 const r=S(.03,.65,f)
 const cy=variant?-1.65:-1.85
 dynamic.scale.set(1-.23*r,1-.18*r,1)
 dynamic.rotation.z=.194*r
 const center=V(1,cy,1.45)
 p.copy(center).sub(center.clone().multiply(dynamic.scale).applyQuaternion(dynamic.quaternion))
 p.y+=(f*3.87+3.34*S(.72,1,f))*max(1,1.18/max(.706,cam.aspect))/zoom
 p.z+=.45*r
}
function dropSpecimen(){
 dynamic.position.set(0,0,0);dynamic.scale.set(1,1,1);dynamic.rotation.set(0,0,0)
}

// Closest points on two finite tool axes, using the radius of the part
// present at each parameter (tip or shaft). The access cone is simplified.
function axisGap(a,b,c,d,rad){
 let u=b.clone().sub(a),v=d.clone().sub(c),w=a.clone().sub(c)
 const U=u.lengthSq(),B=u.dot(v),C=v.lengthSq(),D=u.dot(w),E=v.dot(w),den=U*C-B*B
 let s=den<1e-7?0:sat((B*E-C*D)/den),t=den<1e-7?0:sat((U*E-B*D)/den)
 for(let i=0;i<4;i++){
    s=sat((B*t-D)/max(U,.00001));t=sat((B*s+E)/max(C,.00001))
 }
 const g=s*sqrt(U),h=t*sqrt(C)
 return a.clone().lerp(b,s).distanceTo(c.clone().lerp(d,t))-(g<1.03?.102:.151)-(typeof rad==='function'?rad(h):rad)
}
function clearanceToLeft(q,phase,deg=0,pressure=0){
 if(!grip||removed||!left.visible)return Infinity
 const far=grip.clone().add(V(0,0,.056))
 if(phase===10||phase===13){
    let u=deg*PI/180,k=V(sin(u),-cos(u),.119).normalize()
    let p=V(-.119*sin(u),.119*cos(u),1).normalize()
    const attach=q.clone().addScaledVector(k,1.297*cartridge(phase)).addScaledVector(p,.116-.136*smooth(pressure*1.61))
    let nose=q.clone().addScaledVector(k,-1.27*cartridge(phase)).addScaledVector(p,.116-.136*smooth(pressure*1.61))
    return min(axisGap(far,portL,attach,portCut,.313),axisGap(far,portL,nose,attach,.212))
 }
 if(phase===9.5||phase===12)
    return axisGap(far,portL,q,portR,h=>phase===12?.208:h<1.03?.084:.15)
 return Infinity
}
