'use strict'
// Paired mobile edges represent the loose plane next to the appendiceal base.
// Their distal boundary follows the same posed vertices as the pedicle.
const filmTissue=tissueMat(8,[1.006,.991,.862],.91,emptyMap)
filmTissue.transparent=true;filmTissue.depthWrite=false;filmTissue.forceSinglePass=true
filmTissue.uniforms.opacity.value=.884
const areolar=group(body)
let opening=0,access=false,oldOpen=-1,oldTent=-1,oldSwing=-2,oldSheet=null
const leaves=[-1,1].map(sign=>{
 let q=grid(areolar,filmTissue,'plane',38,19,null,false,false)
 q.userData.sign=sign;q.userData.fast=true
 return q
})
const pleat=new Float32Array(39*39),wav=new Float32Array(39*39)
for(let i=0;i<=38;i++)for(let j=0;j<=38;j++){
 let k=i*39+j
 pleat[k]=noise(8.6*i/38,2.23*j/38)
 wav[k]=noise(2.88*i/38,1.76*j/38)
}
function anteriorWall(){
 if(!primarySheet||divided){areolar.visible=false;return}
 areolar.visible=true
 if(!wallPoseDue&&oldOpen===opening&&oldSheet===primarySheet&&abs(oldTent-lift)+abs(oldSwing-gripOffset)<.001)return
 oldOpen=opening;oldTent=lift;oldSheet=primarySheet;oldSwing=gripOffset
 const t=opening
 for(let m of leaves){
   let sign=m.userData.sign,surface=m.geometry.attributes
   for(let i=0;i<=38;i++){
     const s=i/38,z=.093+.70*s
     const near=pickPoint(primarySheet,.039,z),rim=pickPoint(primarySheet,.001,z)
     let origin=V(-1.65+.189*sin(PI*s)+.091*s,-.844+1.436*s,1.287-.686*s)
     let tip=V().copy(rim).lerp(near,.81+.131*sin(11.83*s))
     const edge=sqrt(max(0,1.-sq((s-.488)/.431)))
     for(let j=0;j<=19;j++){
        let u=j/19,k=i*20+j
        const mid=.484+.047*sin(6.45*s)+.026*sin(12.95*s)+.021*sin(25.72*s+.53)
        const shift=(sign<0?-mid:1.-mid)
        const h=mid+shift*(u+(1-u)*t*edge*.867)
        let kn=i*39+19+sign*j
        let bulge=sin(PI*h),ripple=pleat[kn],f=wav[kn]
        let x=mix(origin.x,tip.x,h)-.064*bulge*sin(4.02*s)-sin(t*PI)*.033*edge
        let y=mix(origin.y,tip.y,h)+bulge*(.064*f+.023*ripple)-.051*t*edge*(1-u)
        let height=mix(origin.z,tip.z,h)+bulge*(.121+.074*f+.037*ripple)
        height+=edge*(1-u)*(.077*t+.065*sin(t*PI))
        const fiber=sin(19.6*s+.87*ripple+1.13*f+1.64*h)
        height+=bulge*(.093*fiber+.022*sin(32.4*s+1.69*f))
        x+=bulge*(.049*fiber+.097*ripple)
        y+=bulge*.048*edge*ripple
        height-=.125*S(.59,1,s)+.168*(1-S(.05,.269,s))+.026
        surface.position.setXYZ(k,x,y,height)
        surface.uv.setXY(k,.434+.20*h+.018*f,.341+s*.247)
        surface.tissue.setXYZ(k,s,h,.808+.094*f+.043*ripple+.026*t)
        surface.param.setXY(k,s,h)
     }
   }
   surface.uv.needsUpdate=surface.tissue.needsUpdate=surface.param.needsUpdate=true
   finishSurface(m)
 }
}
function planeTarget(){
 anteriorWall()
 return pickPoint(leaves[1],.48,.175)
}
function beginSpread(e,a){
  drag.spread=true
  approach(6,a.q,0,0)
  $('tag').textContent='박리 겸자　·　오른쪽으로 조금씩 벌리세요'
}
function spreadPlane(e,dx,dy,r){
 const ratio=dx/max(31,r.width*.096)
 if(ratio<-.449||ratio>1.76||abs(dy)>max(28,r.height*.113)){
    cancel();wrong('겸자를 접고 멈췄습니다. 간막과 기저부 사이를 다시 확인하세요.');return
 }
 drag.p=sat(ratio);opening=drag.p
 anteriorWall()
 const p=drag.q.clone()
 p.z+=.052*opening
 approach(6,p,0,opening)
 progress(opening)
 $('tag').textContent=opening>=1?'공간 확보　·　손을 놓으세요':'박리 겸자　·　오른쪽으로 벌리세요'
 aimAt(e,true)
}
function makeDissector(){
 const g=group(body)
 g.jaws=[]
 const h=.959,shaft=rod(g,.145)
 shaft.position.z=h+.17
 profile(g,gunmetal,[[h-.056,.091],[h+.081,.131],[h+.218,.137]])
 pin(g,h,0,0,.079,.294)
 for(let sign of [-1,1]){
    const arm=group(g);arm.position.set(0,.024*sign,h)
    const pts=[]
    for(let i=0;i<16;i++){
       let f=i/15
       pts.push(V(.144*f*f*f,.02*sign+.051*sign*sin(PI*f),-1.039*f))
    }
    let unit=roundTube(arm,steel,pts,.058,31,14)
    const q=unit.geometry.attributes.position
    for(let i=0;i<q.count;i++){
       let x=q.getX(i),y=q.getY(i),t=sat(-q.getZ(i)/1.039),u=.144*t*t*t
       q.setXY(i,u+(x-u)*(1.41-1.0*t),sign*(.029+.024*(1-t))+(y-sign*(.02+.051*sin(PI*t)))*(.96-.54*t))
    }
    unit.geometry.computeVertexNormals()
    ball(arm,silver,[.144,.028*sign,-1.036],[.026,.024,.038])
    for(let k=0;k<16;k++){
       let t=.241+k*.048
       let u=box(arm,satin,[.144*t*t*t,sign*.011,-t*1.039],[.101-.066*t,.015,.014])
       u.rotation.y=-.387*t*t
    }
    g.jaws.push(combine(arm))
 }
 return combine(g)
}
const dissector=makeDissector()
dissector.visible=false;dissector.traverse(o=>o.layers.set(1));steelBodies.push(dissector)
function positionDissector(q,spread){
  const forward=portR.clone().sub(q).normalize()
  const width=V(.887,-.547,0)
  const axis=width.clone().cross(forward).normalize()
  const hinge=forward.clone().cross(axis).normalize()
  dissector.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,hinge,forward))
  dissector.position.copy(q).addScaledVector(axis,-.128).addScaledVector(forward,.068)
  dissector.jaws.forEach((o,i)=>o.rotation.x=(i?1:-1)*(.008+.244*spread))
}
