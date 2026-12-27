'use strict'
// Local compliant mechanics in material coordinates. World and mass scales
// are arbitrary. Nothing here estimates human tissue loads in N or Pa.
// A coarse extensible membrane is coupled to a tubular cage. A separate
// high resolution mesh is bound to the residual motion of this cage.
// Integration uses XPBD multipliers, fixed 1/120 s substeps and damping.
const elasticStep=1/120
let model=null, freeMotion=false, localGrip=null
const movingLoops=[]
const labPull=V()
// Dimensionless strain-dependent multipliers for the crossed tube constraints.
// Deptula et al., Biomedicines 2024, Fig 3b,c and 4a,b. The three reference
// curves use group means G'(0) and approximate graph readings at 20% and 40%.
// Neither the membrane nor the force transmitted through a clinical handle was
// measured this way. The two fictional cases interpolate these proxies.
const wallCurves=[
 [1136,1.35,2.98,.104,1.09],
 [666,1.96,4.55,.082,.97],
 [642,2.33,4.78,.043,.86]
].map(([g,r20,r40,half,power])=>{
 const exponent=Math.log2((r40-1)/(r20-1))
 const table=new Float32Array(81*111)
 for(let j=0;j<=80;j++){
   const ratio=(1+(r40-1)*Math.pow(j/80,exponent))*g/1136
   const s0=mix(half,.063,j/80),a=mix(power,.82,j/80)
   const reference=1+Math.pow(.01/s0,a)
   for(let i=0;i<=110;i++)table[j*111+i]=ratio*reference/(1+Math.pow((i/200)/s0,a))
 }
 return table
})
function wallCurveAt(table,k,f,h){
 const a=table[k]+(table[k+1]-table[k])*h
 const b=table[k+111]+(table[k+112]-table[k+111])*h
 return a+(b-a)*f
}
function wallResponse(zone,compression,shear){
 const idx=sat(zone)*2,lo=idx<1?0:1
 const c=clamp(compression*200,0,80),u=clamp(abs(shear)*200,0,110)
 const j=min(79,floor(c)),i=min(109,floor(u)),k=j*111+i
 const a=wallCurveAt(wallCurves[lo],k,c-j,u-i)
 const b=wallCurveAt(wallCurves[lo+1],k,c-j,u-i)
 return a+(b-a)*(idx-lo)
}
function softModel(){
 if(!primarySheet||divided||!appendix)return null
 const membr=mainRig.find(q=>q.mesh===primarySheet)
 const tube=mainRig.find(q=>q.mesh===appendix)
 const A=24,B=17,C=33,D=10,F=(A+1)*(B+1),L=F+(C+1)*D
 const mark=(i,j)=>i*(B+1)+j
 const ring=(i,j)=>F+i*D+(j+D)%D
 const a3=()=>new Float64Array(L*3),field=()=>new Float64Array(L)
 const p=a3(),old=a3(),v=a3(),r=a3(),delta=a3(),base=a3(),ref=a3(),resid=a3()
 const w=field(),side=field(),weight=field(),load=field(),near=field()
 let bonds=[],area=[]
 const nodes=[]
 function node(n,rig,i,j,lock){
   let k=i*(rig.mesh.userData.vCount+1)+j
   for(let d=0;d<3;d++){
     let x=rig.rest[3*k+d]
     p[n*3+d]=r[n*3+d]=base[n*3+d]=ref[n*3+d]=x
     delta[n*3+d]=rig.delta[3*k+d]
   }
   side[n]=rig.weight[k]
   w[n]=lock?0:(n<F?1:.69)
   nodes[n]=[i/rig.mesh.userData.uCount,j/rig.mesh.userData.vCount]
 }
 for(let i=0;i<=A;i++)for(let j=0;j<=B;j++)node(mark(i,j),membr,4*i,4*j,j===B)
 for(let i=0;i<=C;i++)for(let j=0;j<D;j++)node(ring(i,j),tube,4*i,5*j,i<=4)
 function bond(i,j,factor,type=0){
   if(w[i]+w[j]>0)bonds.push([i,j,factor,type])
 }
 for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){
   const k=mark(i,j)
   if(i<A)bond(k,mark(i+1,j),1.37)
   if(j<B)bond(k,mark(i,j+1),.84)
   if(i<A&&j<B){
      bond(k,mark(i+1,j+1),3.12,1);bond(k+1,mark(i+1,j),3.12,1)
   }
   if(i<A-1)bond(k,mark(i+2,j),3.54,2)
   if(j<B-1)bond(k,mark(i,j+2),3.14,2)
   if(j===0){
     // Paired embedded ties on each side of the mesenteric insertion.
     let section=Math.round((.194+.656*i/A)*C)
     for(let k of [7,8])bond(mark(i,j),ring(section,k),.31,3)
   }
 }
 for(let i=0;i<=C;i++)for(let j=0;j<D;j++){
   let k=ring(i,j)
   bond(k,ring(i,j+1),.491)
   if(j<D/2)bond(k,ring(i,j+D/2),.33,3)
   if(i<C){
     bond(k,ring(i+1,j),.437);bond(k,ring(i+1,j+1),1.23,1)
     bond(k,ring(i+1,j-1),1.23,1)
     if(j%2===0)bond(k,ring(i+1,j+D/2),.84,3)
   }
   if(i<C-1)bond(k,ring(i+2,j),1.38,2)
 }
 // Coarse tetrahedra spanning the appendix resist changes in local volume.
 for(let i=4;i<C-1;i++)for(let j=0;j<10;j+=2){
   const a=ring(i,j),b=ring(i,j+3),c=ring(i,j+7),d=ring(i+1,j+5)
   area.push(a*3,b*3,c*3,d*3)
 }
 let nb=bonds.length,I=new Uint16Array(nb),J=new Uint16Array(nb),K=new Float64Array(nb),type=new Uint8Array(nb)
 let lambda=new Float64Array(nb),length=new Float64Array(nb),alpha=new Float64Array(nb),strain=new Float64Array(nb)
 for(let n=0;n<nb;n++){
    let [i,j,k,t]=bonds[n];I[n]=i;J[n]=j;K[n]=k;type[n]=t
    if(t===0){near[i]++;near[j]++}
 }
 const axis=V(),mid=V()
 const crossed=new Int16Array(nb).fill(-1),span=new Int16Array(nb).fill(-1)
 const zone=new Float64Array(nb),wallLoss=new Float64Array(L),links=new Map()
 for(let e=0;e<nb;e++)links.set(I[e]*L+J[e],e)
 for(let i=F;i<L;i++){
    let u=nodes[i][0]
    // The distal wall differs between the two synthetic models.
    wallLoss[i]=S(.183,.618,u)*(.45+variant*.27)+variant*.272*bell((u-.794)/.112)
 }
 for(let e=0;e<nb;e++){
    const a=I[e],b=J[e]
    if(a<F||b<F)continue
    zone[e]=.5*(wallLoss[a]+wallLoss[b])
    if(type[e]!==1)continue
    const i=floor((a-F)/D),q=(a-F)%D,h=(b-F)%D
    crossed[e]=links.get(ring(i,h)*L+ring(i+1,q))??-1
    const u=q%(D/2)
    span[e]=links.get(ring(i,u)*L+ring(i,u+D/2))??-1
 }
 let maxCompression=0,maxShear=0,maxPinch=0
 const tetra=new Uint16Array(area),nv=tetra.length>>2,vt=new Float64Array(nv),mu=new Float64Array(nv)
 let active=false,energy=0,substeps=0,accum=0,hold=null
 let peak=0,releaseAge=0,volumeError=0,volumePeak=0,worstElement=-1,maxOffset=0
 let tension=0,pressure=0
 function knot(m,x,y){
    const s=m?A:C,t=m?B:D,a=x*s,b=y*t,i=clamp(floor(a),0,s-1),j=clamp(floor(b),0,t-1)
    const u=a-i,v=b-j,f=m?mark:ring
    return [f(i,j),f(i+1,j),f(i,j+1),f(i+1,j+1),(1-u)*(1-v),u*(1-v),(1-u)*v,u*v]
 }
 function bind(rig,membrane){
    let {uCount:a,vCount:b}=rig.mesh.userData,n=(a+1)*(b+1)
    const ix=new Uint16Array(n*4),blend=new Float32Array(n*4),stress=new Float32Array(n)
    rig.mesh.geometry.setAttribute('strainField',new T.BufferAttribute(stress,1))
    for(let i=0,k=0;i<=a;i++)for(let j=0;j<=b;j++,k+=4){
       let s=knot(membrane,i/a,j/b)
       for(let l=0;l<4;l++){ix[k+l]=s[l];blend[k+l]=s[4+l]}
    }
    return {rig,ix,blend,stress}
 }
 const bindings=[bind(tube,false),bind(membr,true)]
 function graspAt(mesh,s,t,sandbox){
    const sheet=mesh===primarySheet
    const hit=pickPoint(mesh,s,t)
    let normal=pickPoint(mesh,s+.014,t).sub(pickPoint(mesh,s-.014,t))
                  .cross(pickPoint(mesh,s,t+.022).sub(pickPoint(mesh,s,t-.022))).normalize()
    if(normal.z<0)normal.negate()
    const grab=knot(sheet,s,t)
    hold={mesh,s,t,sandbox,grab,hit,normal,anchor:hit.clone(),smooth:V()}
    localGrip=hold;labPull.set(0,0,0)
    active=true;energy=1;pressure=0;releaseAge=0;peak=volumePeak=maxOffset=0;worstElement=-1
    for(let i=0;i<L;i++){
       const [u,v]=nodes[i]
       let du=(u-s)*(sheet?2.72:5.72),dv=sheet?(v-t)*2.62:min(abs(v-t),1.-abs(v-t))*2.28
       let k=sheet===(i<F)?bell(du/(sheet?.181:.291))*bell(dv/(sheet?.189:.334)):0
       weight[i]=k<.003?0:k
    }
    return hold
 }
 function release(){
    hold=null;localGrip=null;weight.fill(0);releaseAge=0
    labPull.set(0,0,0)
 }
 function reference(l,shift){
    for(let i=0;i<L;i++){
       const a=i*3
       for(let j=0;j<3;j++){
          const k=a+j
          let x=r[k]+delta[k]*l+side[i]*(j===0?shift:j===1?abs(shift)*.21:0)
          // Transport the unconstrained pose and retain inertial lag.
          p[k]+=(x-ref[k])*(w[i]?(i<F?.824:.768):1.)
          ref[k]=x
       }
    }
 }
 function volume(q,a,b,c,d){
    let x=q[b]-q[a],y=q[b+1]-q[a+1],z=q[b+2]-q[a+2]
    let u=q[c]-q[a],j=q[c+1]-q[a+1],g=q[c+2]-q[a+2]
    let m=q[d]-q[a],n=q[d+1]-q[a+1],o=q[d+2]-q[a+2]
    return (y*g-z*j)*m+(z*u-x*g)*n+(x*j-y*u)*o
 }
 function solveVolume(fine=false,reverse=false){
    let maxV=0
    const cVol=fine?0:.000112
    for(let it=0;it<nv;it++){
      let l=reverse?nv-1-it:it,k=l*4
      let a=tetra[k],b=tetra[k+1],c=tetra[k+2],d=tetra[k+3]
      let x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
      let u=p[c]-p[a],j=p[c+1]-p[a+1],g=p[c+2]-p[a+2]
      let m=p[d]-p[a],n=p[d+1]-p[a+1],o=p[d+2]-p[a+2]
      let ax=j*o-g*n,ay=g*m-u*o,az=u*n-j*m
      let bx=n*z-o*y,by=o*x-m*z,bz=m*y-n*x
      let cx=y*g-z*j,cy=z*u-x*g,cz=x*j-y*u
      let dx=-ax-bx-cx,dy=-ay-by-cy,dz=-az-bz-cz
      let wa=w[a/3],wb=w[b/3],wc=w[c/3],wd=w[d/3]
      let den=wa*(dx*dx+dy*dy+dz*dz)+wb*(ax*ax+ay*ay+az*az)+wc*(bx*bx+by*by+bz*bz)+wd*(cx*cx+cy*cy+cz*cz)
      let err=cx*m+cy*n+cz*o-vt[l]
      let change=(-err-cVol*mu[l])/(den+cVol)
      mu[l]+=change
      if(abs(vt[l])>.004)maxV=max(maxV,abs(err/vt[l]))
      p[a]+=dx*change*wa;p[a+1]+=dy*change*wa;p[a+2]+=dz*change*wa
      p[b]+=ax*change*wb;p[b+1]+=ay*change*wb;p[b+2]+=az*change*wb
      p[c]+=bx*change*wc;p[c+1]+=by*change*wc;p[c+2]+=bz*change*wc
      p[d]+=cx*change*wd;p[d+1]+=cy*change*wd;p[d+2]+=cz*change*wd
    }
    volumeError=maxV
 }
 function substep(h,l,shift){
   substeps++
   reference(l,shift)
   old.set(p)
   let targetX=0,targetY=0,targetZ=0
   if(hold){
      pressure=min(1,pressure+h*8.1)
      const a=hold.smooth
      if(hold.sandbox){
         // Leave less available travel next to a fixed insertion.
         let slack=hold.mesh===appendix?.317+.683*S(.159,.419,hold.s):.436+.564*(1-S(.65,.993,hold.t))
         let dx=labPull.x*slack-a.x,dy=labPull.y*slack-a.y,dz=labPull.z*slack-a.z
         const f=min(.223,.042/max(.0001,sqrt(dx*dx+dy*dy+dz*dz)))
         a.x+=f*dx;a.y+=f*dy;a.z+=f*dz
      }else{
         a.x=shift*.492-.047*l
         a.y=-.132*l
         a.z=.073+.216*l
      }
      targetX=a.x;targetY=a.y;targetZ=a.z
   }else{
      pressure=max(0,pressure-h*6.8)
      releaseAge+=h
   }
   // An opposing pair of jaws narrows the attachment strip even at
   // zero handle travel. Use current material coordinates, not screen axes.
   if(hold){
      const g=hold.grab
      mid.set(0,0,0)
      for(let i=0;i<4;i++){
         let k=g[i]*3,f=g[i+4]
         mid.x+=ref[k]*f;mid.y+=ref[k+1]*f;mid.z+=ref[k+2]*f
      }
      axis.set(0,1,0)
      if(typeof left!=='undefined'&&left.visible)axis.applyQuaternion(left.quaternion)
   }
   // Damped momentum, elastic foundation, and a delayed component for creep.
   for(let i=0;i<L;i++){
      const k=i*3
      const anchor=w[i]?(i<F?.017:.022):1
      const kHand=pressure*weight[i]
      const damp=i<F?.857:.878-.043*wallLoss[i]
      let close=0
      if(kHand>0&&hold){
        const proj=(ref[k]-mid.x)*axis.x+(ref[k+1]-mid.y)*axis.y+(ref[k+2]-mid.z)*axis.z
        close=-pressure*clamp(proj,-.137,.137)*(i<F?.312:.366)
        maxPinch=max(maxPinch,abs(close)*kHand)
      }
      for(let d=0;d<3;d++){
         let a=k+d,disp=p[a]-ref[a]
         base[a]+=h*(hold?1.8:4.8)*(disp+ref[a]-base[a])
         const memory=(base[a]-ref[a])*.29
         let val=p[a]+h*v[a]*damp-anchor*(disp-memory)
         if(kHand>0&&w[i]){
            let goal=ref[a]+(d===0?targetX+close*axis.x:d===1?targetY+close*axis.y:targetZ+close*axis.z)
            val+=(goal-val)*min(.93,kHand*.92)
         }
         p[a]=w[i]?val:ref[a]
      }
   }
   for(let e=0;e<nb;e++){
     let i=I[e]*3,j=J[e]*3
     let x=ref[i]-ref[j],y=ref[i+1]-ref[j+1],z=ref[i+2]-ref[j+2]
     let len=length[e]=sqrt(x*x+y*y+z*z)
     let u=p[i]-p[j],b=p[i+1]-p[j+1],c=p[i+2]-p[j+2]
     let relative=sqrt(u*u+b*b+c*c)/max(.0001,len)-1
     // Fibres offer less resistance to buckling than to stretch.
     strain[e]+=clamp(relative-strain[e],-.25,.25)*.179
     }
   // Resolve the two cross-fibre lengths together. The difference between
   // their fractional extensions is a shear proxy. Changes of the cage's
   // opposite-pair span approximate local compression. The mesentery keeps
   // its own anisotropic model and does not use wall data.
   for(let e=0;e<nb;e++){
     let response=type[e]===3?.77:1.32-.37*S(-.11,.05,strain[e])-.819*S(.025,.245,strain[e])
     const other=crossed[e]
     if(other>=0){
       let comp=span[e]>=0?max(0.,-strain[span[e]]):0.
       let shear=abs(strain[e]-strain[other])
       maxCompression=max(maxCompression,comp);maxShear=max(maxShear,shear)
       response=(1.04-.221*S(.05,.36,strain[e]))/wallResponse(zone[e],comp,shear)
     }else if(zone[e]&&type[e]!==3)response*=1.+.201*zone[e]
     const compliance=K[e]*response*.000059
     alpha[e]=compliance/(h*h);lambda[e]=0
   }
   for(let i=0,k=0;i<nv;i++,k+=4){
     mu[i]=0;vt[i]=volume(ref,tetra[k],tetra[k+1],tetra[k+2],tetra[k+3])
   }
   for(let it=0;it<5;it++){
      for(let j=0;j<nb;j++){
        const e=it%2?nb-1-j:j,a=I[e],b=J[e],i=3*a,k=3*b
        const x=p[i]-p[k],y=p[i+1]-p[k+1],z=p[i+2]-p[k+2]
        const n=sqrt(x*x+y*y+z*z)
        if(n<1e-7)continue
        const m=(length[e]-n-alpha[e]*lambda[e])/(w[a]+w[b]+alpha[e])
        lambda[e]+=m
        const u=m*w[a]/n,t=m*w[b]/n
        p[i]+=x*u;p[i+1]+=y*u;p[i+2]+=z*u
        p[k]-=x*t;p[k+1]-=y*t;p[k+2]-=z*t
      }
      solveVolume()
      if(hold){
        // Constrain the barycentric material point, not the nearest vertex.
        const g=hold.grab
        let x=targetX,y=targetY,z=targetZ,s=.126
        for(let i=0;i<4;i++){
           const a=g[i]*3,b=g[i+4]
           x-=b*(p[a]-ref[a]);y-=b*(p[a+1]-ref[a+1]);z-=b*(p[a+2]-ref[a+2]);s+=b*b*w[g[i]]
        }
        for(let i=0;i<4;i++){
           const a=g[i]*3,k=g[i+4]*w[g[i]]*pressure/s
           p[a]+=k*x;p[a+1]+=k*y;p[a+2]+=k*z
        }
      }
   }
   let maxAbs=0
   const dragLoss=hold?1:1-S(.17,.89,releaseAge)
   if(dragLoss<1)for(let i=0;i<p.length;i++)p[i]=ref[i]+(p[i]-ref[i])*dragLoss
   // Finish volume projection after the attachment update. Alternating sweeps
   // avoid propagating residuals exclusively toward the free end.
   for(let it=0;it<28;it++){
       solveVolume(true,!(it%2))
       if(volumeError<.001)break
   }
   for(let i=0;i<p.length;i++){
     let dq=clamp((p[i]-old[i])/h,-9.,9.)*dragLoss
     let d=p[i]-ref[i]
     p[i]=ref[i]+d
     v[i]=dq;resid[i]=d
     maxAbs=max(maxAbs,abs(d),abs(dq)*.014)
   }
   volumeError=0
   for(let l=0,g=0;l<nv;l++,g+=4){
      if(abs(vt[l])>.004){
        let error=abs(volume(p,tetra[g],tetra[g+1],tetra[g+2],tetra[g+3])/vt[l]-1)
        volumeError=max(volumeError,error)
        if(error>volumePeak){volumePeak=error;worstElement=l}
      }
   }
   energy=maxAbs
   if(!hold&&((maxAbs<.00036&&releaseAge>.4)||releaseAge>2.5)){
      p.set(ref);base.set(ref);resid.fill(0);v.fill(0);active=false;energy=0
   }
 }
 function strainMap(){
    load.fill(0)
    let high=0,nearGrip=0,n=0
    for(let e=0;e<nb;e++){
       if(type[e]!==0)continue
       let i=I[e],j=J[e],a=3*i,b=3*j
       const x=p[a]-p[b],y=p[a+1]-p[b+1],z=p[a+2]-p[b+2]
       let t=abs(sqrt(x*x+y*y+z*z)/max(length[e],.00001)-1)
       t=min(1.2,t);load[i]+=t;load[j]+=t;high=max(high,t)
    }
    for(let i=0;i<L;i++){
       load[i]/=max(1,near[i])
       if(weight[i]>.05){nearGrip+=load[i];n++}
    }
    tension=hold?nearGrip/max(1,n):high*.28
    peak=max(peak,tension)
 }
 function frame(dt){
    // Do not pay for an inactive lattice in the observation phase.
    if(!active)return false
    accum+=clamp(dt,0,.067)
    let n=min(8,floor((accum+1e-9)/elasticStep))
    if(n<1)return false
    accum-=n*elasticStep
    for(let j=0;j<n;j++)substep(elasticStep,lift,gripOffset)
    strainMap()
    return true
 }
 function deform(rig){
    const a=rig.mesh.geometry.attributes.position.array
    const binding=rig===membr?bindings[1]:rig===tube?bindings[0]:null
    if(!binding)return
    const {ix,blend,stress}=binding
    const attr=rig.mesh.geometry.attributes.strainField
    if(!active){if(stress.some(x=>x!==0)){stress.fill(0);attr.needsUpdate=true}return}
    for(let i=0,j=0,k=0;i<stress.length;i++,j+=3,k+=4){
       let x=0,y=0,z=0,s=0
       for(let m=k;m<k+4;m++){
          let r=ix[m],b=blend[m]
          x+=resid[r*3]*b;y+=resid[r*3+1]*b;z+=resid[r*3+2]*b;s+=load[r]*b
       }
       a[j]+=x;a[j+1]+=y;a[j+2]+=z
       stress[i]=min(1,s*2.08)
    }
    attr.needsUpdate=true
 }
 function probeMetrics(){
    let pinned=0,finite=true,restShift=0,offAxis=0,total=0
    for(let j=0;j<L;j++){
      const i=3*j
      let d=sqrt(sq(resid[i])+sq(resid[i+1])+sq(resid[i+2]))
      if(!w[j])pinned=max(pinned,d)
      if(!Number.isFinite(d))finite=false
      if(j>=F)offAxis=max(offAxis,d)
      restShift=max(restShift,d)
      total+=d
    }
    return {pinned,finite,maxPinch,maxShear,maxCompression,restShift,offAxis,total,volumeError,volumePeak,worstElement,energy,tension,peak,substeps,active,nodes:L,edges:nb,tetrahedra:nv}
 }
 return {graspAt,release,frame,deform,probeMetrics,get active(){return active},get held(){return hold},
   get pressure(){return pressure},get tension(){return tension},get peak(){return peak}}
}
function rebuildElastic(){
  localGrip=null;labPull.set(0,0,0)
  model=softModel()
}
function applyClosure(rig,squeeze){
  const jaw=typeof drag==='undefined'?null:(typeof lockedJaw!=='undefined'&&lockedJaw||drag)
  if(!squeeze||!jaw?.plane||rig.mesh!==(divided?appendix:primarySheet))return
  const q=jaw.plane,r=angle*PI/180,co=cos(r),si=sin(r)
  const a=rig.mesh.geometry.attributes.position.array
  const p=smooth(jaw.p*1.61),front=.116-.136*p,len=cartridge(divided?13:10)
  for(let i=0;i<a.length;i+=3){
     const x=a[i]-q.x,y=a[i+1]-q.y,z=a[i+2]-q.z
     let d=x*si-y*co
     if(abs(d)>1.38*len)continue
     let u=x*co+y*si
     if(abs(u)>.47)continue
     const strength=(1.-S(.154,.451,abs(u)))*(1.-S(1.18*len,1.38*len,abs(d)))
     const m=.119*d+front
     let low=m-.056-(1.-p)*.259*(1.296*len-d)
     let high=m+.072+(1.-p)*.217*(1.296*len-d)
     let dz=(clamp(z,low,high)-z)*strength*squeeze
     a[i+2]+=dz
     a[i]+=co*u*strength*.133*squeeze
     a[i+1]+=si*u*strength*.133*squeeze
  }
}
function syncElastic(dt){
 let changed=model?.frame(dt)
 if(changed)poseTissue(true)
 return changed
}
