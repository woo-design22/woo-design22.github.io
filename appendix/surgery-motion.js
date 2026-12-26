'use strict'
// A split changes topology. Bind both sets of new boundary vertices to the
// old material coordinates before allowing the two divided pieces to recoil.
let releaseMotion=null
function copySurface(o){
 const {uCount:w,vCount:h}=o.userData
 return {a:o.geometry.attributes.position.array.slice(),w,h}
}
function sampleOld(old,s,t,target){
 const {a,w,h}=old
 const x=sat(s)*w,y=sat(t)*h,i=min(w-1,floor(x)),j=min(h-1,floor(y)),k=3*(i*(h+1)+j),l=k+3*(h+1)
 for(let n=0;n<3;n++)target[n]=mix(mix(a[k+n],a[k+3+n],y-j),mix(a[l+n],a[l+3+n],y-j),x-i)
}
function beforeSplit(phase,hand){
 return {phase,origin:copySurface(phase===10?primarySheet:appendix),toolPos:(hand.plane||hand.q).clone(),angle,items:[],side:gripOffset}
}
function attachSplit(change){
 const {phase,origin,items}=change,mesentery=phase===10
 const dests=mesentery?[proximalFlap,distalFlap]:[stump,appendix]
 const prev=[0,0,0]
 function register(obj,margin,proximal){
    let attr=obj.geometry.attributes,hi=attr.position.array.slice(),delta=new Float32Array(hi.length)
    for(let k=0,i=0;k<hi.length;k+=3,i++){
      let s,t,offset=V()
      if(!margin){
        s=attr.param.getX(i);t=attr.param.getY(i)
      }else if(mesentery){
        s=sat((hi[k]-(proximal?-.735:-.732))/(proximal?1.846:2.382))
        t=splitV
        let edge=pickPoint(proximal?proximalFlap:distalFlap,s,proximal?0:1)
        offset.set(hi[k],hi[k+1],hi[k+2]).sub(edge)
      }else{
        s=rootU;t=.5
        let center=pickPoint(proximal?stump:appendix,proximal?1:0,.5)
        offset.set(hi[k],hi[k+1],hi[k+2]).sub(center)
      }
      sampleOld(origin,s,t,prev)
      delta[k]=prev[0]+offset.x-hi[k]
      delta[k+1]=prev[1]+offset.y-hi[k+1]
      delta[k+2]=prev[2]+offset.z-hi[k+2]
    }
    items.push({obj,hi,delta,margin})
 }
 dests.forEach((o,i)=>register(o,false,i===0))
 for(let [group,proximal] of [[staples,true],[dynamic,false]]){
    let label=mesentery?(proximal?'line':'flap'):(proximal?'stump':'appendix')
    group.traverse(o=>{if(o.isMesh&&o.name===label&&!dests.includes(o))register(o,true,proximal)})
 }
 if(mesentery&&bleedingPoint)change.baseZ=pickPoint(proximalFlap,.432,0).z
 change.begin=performance.now()
 releaseMotion=change
 playRelease(change.begin)
}
function playRelease(now,complete=false){
 const fx=releaseMotion
 if(!fx)return
 const t=complete?1:sat((now-fx.begin)/611)
 const k=1-S(.08,.8,t)-.047*bell((t-.79)/.109)
 for(let {obj,hi,delta,margin} of fx.items){
    const g=obj.geometry,a=g.attributes.position
    if(t===1)a.array.set(hi)
    else for(let j=0;j<a.array.length;j++)a.array[j]=hi[j]+delta[j]*k
    a.needsUpdate=true
    if(!margin){finishSurface(obj);poseIslands(obj)}
    else g.computeBoundingSphere()
 }
 if(bleedingPoint&&fx.phase===10){
    bleedingPoint.visible=t>.44
    const a=pickPoint(proximalFlap,.432,0)
    bleedingPoint.position.copy(a).add(V(0,0,spot.z-fx.baseZ))
 }
 if(hems.length)updateHems()
 if(defectRim)placeDefect()
 if(distalFlap){
   grip=pickPoint(distalFlap,grasp.s,grasp.t/splitV)
   place(left,grip,true)
 }
 if(t===1){
    if(!activePose)stapler.visible=false
    if(bleedingPoint)bleedingPoint.position.copy(spot)
    releaseMotion=null
    return
 }
 if(!activePose){
    const retreat=S(.16,.972,t)
    const open=1.-S(.0,.396,t)
    const q=fx.toolPos.clone().lerp(portCut,retreat*.817)
    q.z+=.42*sin(retreat*PI)
    pointTool(2,q,fx.angle,open,fx.phase)
 }
}
function settle(){if(releaseMotion)playRelease(0,true)}
