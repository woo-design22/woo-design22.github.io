'use strict'
// Small local changes of calibre and position are computed on the collision
// surface as well as the visible wall. The terminal end stays anchored.
let lastMotility=-1
const breathPhase=time=>time*TAU*.22
function initMotility(){
 for(let [ix,o] of [ileum,...field.children.filter(m=>m.name==='bowel')].entries()){
   let {uCount:n,vCount:m}=o.userData
   const rest=o.geometry.attributes.position.array.slice()
   let profiles=[]
   for(let i=0;i<=n;i++){
     let u=i/n
     let a=o.path.getPointAt(u)
     let tangent=o.path.getTangentAt(u)
     let mobilePart=S(ix===0?.169:.05,ix===0?.34:.16,u)*(1-S(.849,.991,u))
     profiles.push({center:a,tangent,u,mobilePart})
   }
   o.userData.fast=true
   movingLoops.push({o,ix,rest,profiles,n,m})
 }
}
// Respiration carries the ileum and the blind pole at different phases.
// Precompute two displacement modes on cecal material coordinates, tapering
// both to zero at the attached appendiceal skirt and the ileal insertion.
let cecalMotion=null
function poleModes(){
 const g=cecum.geometry.attributes,p=g.position.array.slice(),a=g.param
 const weights=new Float32Array(a.count*4)
 for(let i=0;i<a.count;i++){
    const s=a.getX(i),t=a.getY(i),x=p[3*i],y=p[3*i+1],z=p[3*i+2]
    const radius=sqrt(sq((s-.2844)/.067)+sq((t-.3708)/.056))
    const insertion=sqrt(sq((x+1.47)/.89)+sq((y-.87)/.862)+sq((z-.167)/1.04))
    const free=S(1.35,2.66,radius)*S(.61,1.31,insertion)*(1-S(.473,.991,s))
    const phase=1.36*s+.19*z-.24*x
    const A=free*(.68+.28*S(.11,.42,s))
    weights[4*i]=A*cos(phase);weights[4*i+1]=A*sin(phase)
    weights[4*i+2]=A*cos(3.57*s+1.3*x-.329*y)
    weights[4*i+3]=A*sin(3.57*s+1.3*x-.329*y)
 }
 cecum.userData.fast=true
 return {p,weights,last:-2}
}
function followPole(time,phase){
 const M=cecalMotion||(cecalMotion=poleModes())
 if(time>=M.last&&time-M.last<(mobile?.058:.042))return
 M.last=time
 const {p,weights:w}=M,a=cecum.geometry.attributes.position.array
 const factor=calmPreference()?.28:1
 const c=cos(phase),s=sin(phase),h=sin(1.79*time+.84),k=cos(1.79*time+.84)
 const transfer=.047*lift+.019*pressDepth
 for(let i=0,q=0;i<a.length;i+=3,q+=4){
   const slow=s*w[q]-c*w[q+1],roll=c*w[q]+s*w[q+1]
   const buckle=h*w[q+2]-k*w[q+3]
   a[i]=p[i]+factor*(.083*slow+.027*buckle)+transfer*w[q]
   a[i+1]=p[i+1]+factor*(.126*roll-.031*buckle)-transfer*w[q+1]
   a[i+2]=p[i+2]+factor*(.153*slow+.054*buckle)
 }
 finishSurface(cecum)
}
function followVentilation(time){
 if(time-lastMotility<.032&&time>=lastMotility)return
 if(!movingLoops.length)initMotility()
 lastMotility=time
 const cycle=ventilationSignal(time)
 followPole(time,cycle)
 for(let {o,ix,rest,profiles,n,m} of movingLoops){
   if(ix>2)continue
   let g=o.geometry,a=g.attributes.position.array
   let travel=((time*.074+ix*.354+.33)%1.437)-.14
   let phase=cycle-.48*ix
   for(let i=0,k=0;i<=n;i++){
      let {center:q,tangent:d,u,mobilePart:weight}=profiles[i]
      let sector=sin(2.39*u+1.67*ix)
      let relax=bell((u-travel-.077)/.063)
      let contraction=bell((u-travel)/.049)
      let f=weight*(.027*relax-.061*contraction+.012*sin(2.83*u+phase+.014))
      weight*=calmPreference()?.26:1
      let x=.097*weight*(sin(phase+.54+u)+sector*.43+.51*sin(2.14*time-3.13*u+ix))
      let y=.127*weight*(sin(phase-.71*u)+.41*sin(2.23*time+5.33*u+ix))
      let z=.163*weight*(cos(phase-.32*u)+.53*sector*contraction+.24*sin(3.81*time-3.628*u+ix))
      for(let j=0;j<=m;j++,k+=3){
         let X=rest[k]-q.x,Y=rest[k+1]-q.y,Z=rest[k+2]-q.z
         let axial=X*d.x+Y*d.y+Z*d.z
         a[k]=rest[k]+(X-axial*d.x)*f+x
         a[k+1]=rest[k+1]+(Y-axial*d.y)*f+y
         a[k+2]=rest[k+2]+(Z-axial*d.z)*f+z
      }
   }
   // Derive the visible normals from the displaced contact surface.
   finishSurface(o)
 }
}
// Tapered return folds turn the thin membrane into a rounded free edge.
// Interior and exposed parts share the same deformed material coordinates.
let hems=[]
function addHem(sheet,sign){
   let hem=grid(sheet,meso,'',sheet.userData.vCount,8,null,false,false)
   hem.userData.pickable=false;hem.userData.fast=true
   const pad={sheet,sign,hem}
   hems.push(pad);return pad
}
function prepareHems(){
   hems=[]
   for(let m of [primarySheet,proximalFlap,distalFlap])if(m){
     for(let j of [0,1])addHem(m,j)
   }
   updateHems()
}
function updateHems(){
   for(let {sheet,sign,hem} of hems){
     const n=sheet.userData.uCount,m=sheet.userData.vCount
     const A=sheet.geometry.attributes,B=hem.geometry.attributes
     for(let i=0,k=0;i<=m;i++){
        let j=(sign?n:0)*(m+1)+i,h=j+(sign?-1:1)*(m+1)
        let p=V().fromBufferAttribute(A.position,j),near=V().fromBufferAttribute(A.position,h)
        let dir=p.clone().sub(near).normalize(),norm=V().fromBufferAttribute(A.normal,j)
        if(norm.z<0)norm.negate()
        let s=A.param.getX(j),t=A.param.getY(j)
        let radius=(.066+.017*sin(t*31+sign)+.009*sin(t*78))*S(.0,.17,t)*(1-S(.83,1,t))
        for(let v=0;v<=8;v++,k++){
           let u=v/8,theta=u*PI*1.29
           let lift=radius*(cos(theta)-1),out=radius*sin(theta)
           B.position.setXYZ(k,p.x+dir.x*out+norm.x*lift,p.y+dir.y*out+norm.y*lift,p.z+dir.z*out+norm.z*lift)
           B.param.setXY(k,s,t);B.uv.setXY(k,A.uv.getX(j)+.031*u,A.uv.getY(j)+.01*u)
           B.tissue.setXYZ(k,A.tissue.getX(j),A.tissue.getY(j),A.tissue.getZ(j)*(.91-.32*u))
        }
     }
     B.param.needsUpdate=B.uv.needsUpdate=B.tissue.needsUpdate=true
     finishSurface(hem)
   }
}

// Physical displacement is applied to tissue vertices and their pickable surface.
// The optical component moves the actual camera, leaving projection and picking
// on the same transform. Frequency and amplitude are screen-space design values.
let wallTime=0,lastWallPose=-50,wallPoseDue=false,localSway=0
const reduceScope=matchMedia('(prefers-reduced-motion: reduce)')
let userCalm=null
function calmPreference(){return userCalm??reduceScope.matches}
function setCalmView(next){userCalm=!!next}
const scopeDrive={t:-20,hold:0,ext:0,dy:0,dx:0,roll:0,near:0}
function scopePose(time,dt,at){
 const x=scopeDrive
 const plain=freeMotion||revision
 const held=drag&&!drag.orbit||!!lockedJaw
 const effect=calmPreference()||plain?0:1
 const k=1-Math.exp(-min(.08,max(.001,dt))*13)
 if(time<x.t||time-x.t>1.1){x.hold=0;x.ext=0}
 x.t=time;x.hold+=k*((held?1:0)-x.hold)
 const near=1.-.869*x.hold
 const micro=effect*near/(.54+.46*zoom)
 const t=time
 // A damped response to changing traction, slight hand drift, and rotation
 // around the optical axis. No random camera jumps or input displacement.
 const target=freeMotion?0:desiredLift-lift
 x.ext+=k*(target-x.ext)
 x.dx=micro*(.063*sin(2.29*t)+.041*sin(5.18*t+.13)+.018*sin(8.84*t+1.13)+.012*sin(14.21*t-.93))
 x.dy=micro*(.056*cos(1.67*t+.34)+.047*sin(4.71*t-.46)+.023*sin(6.93*t+.73)+.007*cos(18.77*t))
 x.roll=micro*(.021*sin(2.41*t)+.013*cos(4.3*t)+.005*cos(9.21*t+.39))
 x.near=micro*(.133*cos(2.73*t)+.063*cos(5.26*t-.5)+.038*sin(7.36*t-.82))
 at.x+=x.dx;at.y+=x.dy+.114*x.ext*effect
 return x.near
}
function ventilationSignal(time){
 const a=breathPhase(time)
 const b=a+.171*sin(.421*time)+.127*sin(.254*time-.9)
 return b+.224*sin(b-.73)+.035*sin(2*b+1.6)
}
function prepareWallMotion(time){
 wallPoseDue=false
 if(freeMotion||revision||cut||divided||removed||!primarySheet||!inside){
   if(localSway){localSway=0;wallPoseDue=true}
   return
 }
 const interval=mobile?.032:.022
 if(time>=lastWallPose&&time-lastWallPose<interval)return
 lastWallPose=time;wallTime=time;wallPoseDue=true
 localSway=calmPreference()?.23:1.
}
function livingWall(rig){
 if(!localSway||cut||divided||removed||revision||freeMotion)return
 const tube=rig.mesh===appendix
 if(!tube&&rig.mesh!==primarySheet)return
 const o=rig.mesh,a=o.geometry.attributes.position.array
 const w=o.userData.uCount,h=o.userData.vCount
 const t=wallTime,b=ventilationSignal(t)
 const factor=localSway*(1.-.94*pressDepth)*(1.-.66*lift)
 const resp=sin(b-.47)
 const fast=sin(7.6*t+.193*sin(t*.38))
 const beat=pow(.5+.5*fast,5)-.246
 const rush=sin(3.492*t-.49)*cos(1.44*t+.26)
 const follow=.16*resp+.063*sin(2.31*t+.82)+.042*rush
 for(let i=0,k=0;i<=w;i++){
   const s=i/w,u=tube?s:.194+.656*s
   const anchor=S(.096,.472,u)*factor
   const lax=anchor*(1.-.29*S(.79,1,u))
   const flow=sin(5.11*u-2.32*t+.21*sin(b))
   const q=resp+.38*flow
   const dx=lax*(.068*q+.021*beat+.019*rush)
   const dy=lax*(follow+.03*flow-.017*beat)
   const dz=lax*(.167*cos(b-1.04*u-.34)+.047*beat+.054*sin(t*3.8-4.19*u))
   const r0=k,r1=k+Math.floor(h*.5)*3
   const cx=(a[r0]+a[r1])*.5,cy=(a[r0+1]+a[r1+1])*.5,cz=(a[r0+2]+a[r1+2])*.5
   const pulse=tube?lax*(.016*flow+.009*beat-.009*resp):0
   for(let j=0;j<=h;j++,k+=3){
     const v=j/h
     const fade=tube?1:1-v*v
     const wrinkle=tube?0:anchor*v*(1-v)*(.094*flow+.116*rush)
     a[k]+=dx*fade+(a[k]-cx)*pulse
     a[k+1]+=dy*fade+(a[k+1]-cy)*pulse
     a[k+2]+=dz*fade+wrinkle+(a[k+2]-cz)*pulse
   }
 }
}
