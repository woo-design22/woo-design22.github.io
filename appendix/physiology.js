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
function followVentilation(time){
 if(time-lastMotility<.032&&time>=lastMotility)return
 if(!movingLoops.length)initMotility()
 lastMotility=time
 const cycle=breathPhase(time)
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
      let f=weight*(.018*relax-.053*contraction+.004*sin(2.83*u+phase+.014))
      let x=.024*weight*(sin(phase+.54+u)+sector*.43)
      let y=.043*weight*sin(phase-.71*u)
      let z=.044*weight*(cos(phase-.32*u)+.53*sector*contraction)
      for(let j=0;j<=m;j++,k+=3){
         let X=rest[k]-q.x,Y=rest[k+1]-q.y,Z=rest[k+2]-q.z
         let axial=X*d.x+Y*d.y+Z*d.z
         a[k]=rest[k]+(X-axial*d.x)*f+x
         a[k+1]=rest[k+1]+(Y-axial*d.y)*f+y
         a[k+2]=rest[k+2]+(Z-axial*d.z)*f+z
      }
   }
   // Radial motion is under six percent, recompute normals on the same rings.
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
        let radius=(.049+.014*sin(t*31+sign)+.007*sin(t*78))*S(.0,.17,t)*(1-S(.83,1,t))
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
