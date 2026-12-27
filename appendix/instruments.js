'use strict'
// Rigid bodies are modeled around their hinge axes, not around the cursor.
// The shaft runs from the proximal end of the head toward a fixed port.
const hardwareFragment=commonLight+`
 uniform vec3 baseMetal;
 uniform sampler2D uSurround;
 uniform vec2 uFrameSize;
 uniform float uReflect;
 uniform float metallic,finish,opacity;
 void main(){
   vec3 n=normalView(),v=normalize(cameraPosition-world);
   vec3 l=normalize(uLamp-world),h=normalize(v+l);
   vec3 reflectDir=reflect(-v,n);
   vec3 r=mat3(viewMatrix)*reflectDir;
   vec4 grain=texture2D(uRelief,texCoord*vec2(2.32,1.13));
   float scratch=texture2D(uRelief,texCoord*vec2(8.,.033)).b;
   float g=grain.a-.5;
   float nl=sat(dot(n,l)),nv=sat(dot(n,v));
   float fres=pow(1.-nv,3.6);
   float direct=shade(2.);
   float radial=clamp(uDist*uDist/dot(uLamp-world,uLamp-world),.25,2.7);
   // Peripheral warm tissue reflections and the pale double strip of the scope.
   float key=dot(r,normalize(vec3(.53,.47,1.)))+.019*g+.025*(scratch-.5);
   float edge=dot(r,normalize(vec3(-.23,.84,.47)));
   vec3 reflected=mix(vec3(.017,.029,.042),vec3(.71,.812,.91),smoothstep(-.18,.94,r.z));
   reflected+=.38*vec3(.42,.118,.066)*smoothstep(.125,.95,-r.z);
   reflected*=.68+.3*cos(14.*key);
   reflected+=vec3(.7,.82,.99)*(1.-smoothstep(.05,.17,abs(key-.64)))*.79;
   reflected+=vec3(.89,.97,1.)*(1.-smoothstep(.008,.026+finish*.047,abs(key-.523)))*1.68;
   reflected+=vec3(.85,.93,1.)*(1.-smoothstep(.01,.058+finish*.065,abs(edge+.38)))*1.42;
   if(uReflect>.5){
     vec2 pix=gl_FragCoord.xy/uFrameSize;
     // Rough steel reflects the current tissue below its tangent plane.
     vec2 where=pix+vec2(uFrameSize.y/uFrameSize.x,1.)*r.xy*(.17+.09*smoothstep(-1.,.1,r.z));
     vec2 spread=vec2(.007,.012)*(1.+finish);
     vec3 surface=texture2D(uSurround,where).rgb*.4+
                 .15*(texture2D(uSurround,where+spread).rgb+texture2D(uSurround,where-spread).rgb+
                 texture2D(uSurround,where+vec2(spread.x,-spread.y)).rgb+texture2D(uSurround,where-vec2(spread.x,-spread.y)).rgb);
     surface=pow(surface,vec3(2.2));
     float w=1.-smoothstep(-.097,.899,r.z);
     float fluid=texture2D(uRelief,texCoord*vec2(1.43,4.06)+.08*grain.rg).b;
     vec3 warmth=surface*(.39+.59*fluid)+vec3(.008,.009,.012);
     reflected=mix(reflected,warmth,.147+.726*w)+surface*.055;
     reflected=mix(reflected,warmth*.86,smoothstep(.524,.85,fluid+.29*g)*.38);
     reflected+=vec3(.12,.126,.132)*(1.-smoothstep(.008,.036,abs(key-.36)));
     reflected+=vec3(2.8,2.73,2.56)*pow(sat(dot(r,normalize(vec3(-.129,.061,1.)))),77.);
 }
 float spec=pow(sat(dot(h,n)),mix(735.,19.,finish));
   vec3 base=baseMetal*(.10+(.23+.77*direct)*nl*radial);
   vec3 c=mix(base,baseMetal*reflected*(.32+.68*direct),metallic);
   c+=(.10+.86*metallic)*spec*(1.+(1.-finish)*3.)*direct;
   c+=vec3(.46,.409,.382)*fres*(.103+.18*metallic);
   c*=1.+(scratch-.55)*.114+g*.052;
   float coat=texture2D(uRelief,texCoord*vec2(2.16,1.47)+.045*grain.rg).b;
   float variation=.237+.83*smoothstep(.2,.85,coat+.17*g);
   c*=mix(vec3(.768,.52,.49),vec3(.894,.895,.954),variation);
   gl_FragColor=vec4(film(c),opacity);
 }`
function hardware(color,metallic=.82,finish=.28,opacity=1){
 return makeShader(hardwareFragment,{baseMetal:uni(new T.Color(color)),metallic:uni(metallic),finish:uni(finish),opacity:uni(opacity)},{transparent:opacity<1,depthWrite:opacity>=1})
}
const steel=hardware(0xbac3c9,.958,.23),silver=hardware(0xe1e4e8,.956,.13),gunmetal=hardware(0x526273,.87,.26)
const satin=hardware(0x909eaa,.865,.38),black=hardware(0x111920,.076,.3),ceramic=hardware(0xeaf2ed,.047,.44)
const gasket=hardware(0x182024,.01,.74),blue=hardware(0x007591,.063,.34),aqua=hardware(0x43cbb1,.083,.37)
const etched=hardware(0x303c44,.22,.44),bronze=hardware(0xc49d5b,.91,.29),navy=hardware(0x123855,.03,.42)

function cyl(p,m,r0,r1,h,x,y,z,axis='z',steps=32,open=false){
 const g=new T.CylinderGeometry(r1,r0,h,steps,1,open),o=mesh(p,g,m,V(x,y,z))
 if(axis==='z')o.rotation.x=PI/2
 if(axis==='x')o.rotation.z=-PI/2
 return o
}
function hoop(p,m,x,y,z,r,t,axis='z',n=40){
 const o=mesh(p,new T.TorusGeometry(r,t,7,n),m,V(x,y,z))
 if(axis==='x')o.rotation.y=PI/2
 if(axis==='y')o.rotation.x=PI/2
 return o
}
function profile(p,m,pts,steps=36){
 const o=mesh(p,new T.LatheGeometry(pts.map(([z,r])=>new T.Vector2(r,z)),steps),m)
 o.rotation.x=PI/2;return o
}
function polygon(points){
 const shape=new T.Shape()
 shape.moveTo(...points[0]);for(let i=1;i<points.length;i++)shape.lineTo(...points[i])
 shape.closePath()
 return shape
}
// Cross section in longitudinal Z, height Y. Extrude across the width.
function mill(p,m,coords,width,bevel=.012,holes=[]){
 let shape=polygon(coords)
 for(let hole of holes)shape.holes.push(polygon(hole))
 let g=new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,curveSegments:8})
 g.translate(0,0,-width*.5);g.rotateY(-PI/2)
 return mesh(p,g,m)
}
function pin(p,z,x,y,r,len){
 cyl(p,gunmetal,r,r,len,x,y,z,'x')
 for(let k of [-1,1]){
   cyl(p,silver,.78*r,.78*r,.014,x+k*(len*.5+.001),y,z,'x',22)
   cyl(p,etched,.39*r,.39*r,.016,x+k*(len*.5+.005),y,z,'x',7)
 }
}
// Batch the rigid pieces of each independently actuated joint.
function combine(g){
 const sets=new Map()
 for(const o of g.children){
   if(!o.isMesh||o.userData.keepGeometry||o.name)continue
   let s=sets.get(o.material)||[];s.push(o);sets.set(o.material,s)
 }
 for(let [m,objs] of sets){
   if(objs.length<2)continue
   let verts=[],norms=[],uv=[],idx=[],base=0
   for(let o of objs){
     o.updateMatrix()
     const geo=o.geometry
     geo.applyMatrix4(o.matrix)
     const {position:v,normal:n,uv:t}=geo.attributes
     for(let i=0;i<v.count;i++){
        verts.push(v.getX(i),v.getY(i),v.getZ(i));norms.push(n.getX(i),n.getY(i),n.getZ(i))
        uv.push(t?.getX(i)||0,t?.getY(i)||0)
     }
     if(geo.index)for(let k=0;k<geo.index.count;k++)idx.push(geo.index.getX(k)+base)
     else for(let k=0;k<v.count;k++)idx.push(k+base)
     base+=v.count
     o.removeFromParent();geo.dispose()
   }
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('normal',new T.Float32BufferAttribute(norms,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
   mesh(g,geo,m)
 }
 return g
}
function rod(p,thickness,detachable=false,material=black){
 const g=group(p),r=thickness
 profile(g,steel,[[.002,.79*r],[.05,r],[.28,r],[.33,r*.92],[.38,r*.92],[.42,r],[.61,r]])
 profile(g,material,[[.58,r],[.653,r*1.04],[17,r*1.041]])
 for(let d of [.191,.223,.469])hoop(g,gunmetal,0,0,d,r,.006)
 for(let d of [.57,.78])cyl(g,satin,r*1.063,r*1.063,.026,0,0,d)
 cyl(g,detachable?blue:gunmetal,r*1.06,r*1.06,.14,0,0,.68)
 for(let i=0;i<3;i++)cyl(g,detachable?gunmetal:satin,r*1.048,r*1.048,.018,0,0,1.14+i*.105)
 return combine(g)
}
function grasper(){
 const g=group(body),pair=[]
 g.jaws=pair
 const hinge=1.057
 const stick=rod(g,.142)
 stick.position.z=hinge+.16
 profile(g,gunmetal,[[hinge-.06,.066],[hinge+.035,.118],[hinge+.186,.124]])
 pin(g,hinge,0,0,.061,.276)
 for(let sign of [-1,1]){
    let o=group(g);o.position.set(0,sign*.022,hinge)
    // Each side has an actual window through the center and rounded lips.
    let arm=mill(o,steel,[[-1.101,-.041],[-1.067,-.085],[-.883,-.104],[-.246,-.103],[-.083,-.075],[.045,-.057],[.045,.057],[-.082,.075],[-.246,.103],[-.883,.104],[-1.067,.085],[-1.101,.041]],.041,.011,[[[-.943,-.046],[-.874,-.057],[-.294,-.056],[-.25,-.028],[-.25,.028],[-.294,.056],[-.874,.057],[-.943,.046]]])
    arm.rotation.z=PI*.5;arm.position.y=sign*.021
    for(let k=0;k<15;k++)for(let x of [-.082,.082]){
       let t=box(o,satin,[x,-sign*.009,-.271-k*.049],[.046,.017,.018])
       t.rotation.x=-sign*.27
    }
    for(let x of [-.052,.052])box(o,steel,[x,sign*.042,-.108],[.048,.066,.204])
    let lever=mill(o,gunmetal,[[.012,-.036],[.027,.034],[.197,.009],[.26,-.027],[.253,-.061],[.12,-.023]],.045,.004)
    lever.rotation.z=sign<0?PI:0;lever.position.x=sign*.039
    pair.push(combine(o))
 }
 return combine(g)
}
function makeCutter(){
 let g=group(body)
 g.shaft=rod(g,.306,true,steel)
 g.head=group(g)
 const h=g.head
 h.upper=group(h);h.lower=group(h)
 // Blunt polished anvil, recessed underside and machined shoulder.
 mill(h.upper,steel,[[.17,-.038],[.176,.028],[-.041,.108],[-1.91,.091],[-2.242,.076],[-2.51,.043],[-2.603,-.031],[-2.534,-.061],[-.042,-.054]],.304,.024)
 mill(h.upper,satin,[[-.164,.106],[-.32,.131],[-2.196,.107],[-2.39,.064],[-2.159,.06],[-.212,.072]],.145,.011)
 for(let x of [-.109,.109]){
   box(h.upper,gunmetal,[x,.102,-1.204],[.021,.011,1.834])
   for(let i=0;i<8;i++){box(h.upper,etched,[x,.110,-.546-.217*i],[.045,.009,.015])}
 }
 box(h.upper,etched,[0,.131,-1.145],[.027,.01,1.757])
 for(let z of [-.362,-.478,-.594])for(let s of [-1,1]){
   let piece=box(h.upper,gunmetal,[s*.034,.134,z],[.017,.012,.097]);piece.rotation.y=s*.77
 }
 // Cartridge, central blade slot and two staggered banks of staple drivers.
 mill(h.lower,steel,[[.147,.043],[-.16,.046],[-2.401,.042],[-2.519,-.013],[-2.34,-.121],[-.22,-.155],[.033,-.119]],.363,.018)
 mill(h.lower,blue,[[-.176,.088],[-2.47,.088],[-2.543,.032],[-2.386,-.046],[-.18,-.04]],.376,.012)
 box(h.lower,etched,[0,.105,-1.311],[.033,.013,2.174])
 for(let i=0;i<23;i++)for(let k of [-1,1]){
   for(let r=0;r<2;r++)box(h.lower,gunmetal,[k*(.07+r*.061),.104,-.269-i*.093-r*.044],[.02,.008,.063])
   if(i%3===0)box(h.lower,ceramic,[k*.2,.042,-.361-i*.093],[.009,.048,.014])
 }
 for(let k of [-1,1]){
   box(h,gunmetal,[k*.195,-.032,.008],[.066,.319,.392])
   box(h,steel,[k*.221,-.037,.078],[.029,.251,.26])
 }
 h.marker=box(h.upper,aqua,[0,.144,-.26],[.164,.016,.069])
 h.marker.userData.keepGeometry=true
 pin(h,0,0,0,.108,.454)
 ball(h,satin,[0,0,.201],[.263,.229,.232])
 pin(h,.216,0,.016,.085,.53)
 combine(h.upper);combine(h.lower);combine(h)
 return g
}
function makeAspirator(){
 let g=group(body)
 profile(g,steel,[[0,.136],[.03,.16],[.177,.16],[.747,.16],[.862,.168],[13,.168]])
 profile(g,gunmetal,[[0,.129],[.224,.129]])
 cyl(g,gasket,.135,.135,.017,0,0,.115)
 hoop(g,silver,0,0,.017,.141,.013)
 for(let i=0;i<3;i++)for(let k=0;k<5;k++){
   let u=k*TAU/5+.314*(i%2),o=ball(g,black,[.156*cos(u),.156*sin(u),.161+i*.173],[.008,.039,.054])
   o.rotation.z=u
 }
 for(let i=0;i<4;i++)hoop(g,gunmetal,0,0,.719+i*.035,.16,.006)
 cyl(g,blue,.17,.17,.167,0,0,1.337)
 return combine(g)
}
function makeClipper(){
 let g=group(body)
 g.shaft=rod(g,.202,true,satin);g.shaft.position.z=.768
 pin(g,.686,0,0,.099,.383)
 g.jaws=[]
 for(let s of [-1,1]){
    let arm=group(g);arm.position.z=.702
    let plate=mill(arm,steel,[[-.796,-.034],[-.658,-.07],[-.389,-.061],[-.19,-.108],[.056,-.082],[.04,.027],[-.16,.02],[-.406,.048],[-.733,.05]],.093,.012)
    if(s>0)plate.rotation.z=PI
    let part=box(arm,bronze,[0,-s*.059,-.552],[.064,.039,.457])
    part.rotation.x=s*.04
    g.jaws.push(combine(arm))
 }
 return combine(g)
}
const left=grasper(),right=grasper(),stapler=makeCutter(),suction=makeAspirator(),clipTool=makeClipper()
const portL=V(-5.44,-5.46,6.17),portR=V(6.05,-1.26,8.76)
const portCut=V(5.77,-6.38,5.63)
function place(g,v,close=false,roll=0){
 g.position.copy(v)
 const useLeft=g===left||g===right
 g.lookAt(useLeft?portL:portR);g.rotateZ(roll+(useLeft?-.64:.47))
 let closed=Number(close)
 g.jaws?.forEach((o,i)=>o.rotation.x=(i?1:-1)*mix(.246,.023,closed))
 if(closed)g.position.add(V(0,0,.056*closed))
}
function pointTool(toolId,q,angleDeg,press=0,phase=divided?13:10){
 const p=smooth(press*1.61)
 if(typeof dissector!=='undefined')dissector.visible=toolId===6
 right.visible=toolId===1;stapler.visible=toolId===2;suction.visible=toolId===3
 clipTool.visible=toolId===4;bag.visible=toolId===5
 switch(toolId){
 case 1:
   place(right,q,p);break
 case 2:{
   const r=angleDeg*PI/180
   const direction=V(sin(r),-cos(r),.119).normalize()
   const x=V(0,0,1).cross(direction).normalize(),y=direction.clone().cross(x).normalize()
   const h=stapler.head,l=cartridge(phase)
   h.upper.scale.z=h.lower.scale.z=l
   h.position.copy(q).addScaledVector(direction,1.297*l).addScaledVector(y,.116-.136*p)
   h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,direction))
   h.upper.position.y=.137+.014*p
   h.lower.position.y=-.15-.011*p
   h.upper.rotation.x=.217*(1.-p)
   h.lower.rotation.x=-.259*(1.-p)
   h.marker.position.z=-.253-2.02*S(.62,1,press)
   stapler.shaft.position.copy(h.position).addScaledVector(direction,.226)
   stapler.shaft.lookAt(portCut)
   break}
 case 3:
   suction.position.copy(q).add(V(0,0,.038-.055*p))
   suction.lookAt(portR);break
 case 4:
   place(clipTool,q,p,-.92);break
 case 5:positionPouch(q,press);break
 case 6:positionDissector(q,press);break
 }
}
function retractTools(){
 for(let o of steelBodies)if(o!==left)o.visible=false
 lens.uContact.value.w=0
}


// Retrieval pouch. A continuous two-sided film, two flexible spring arms,
// a draw cord and an introducer move independently of the specimen.
const bag=group(body)
const bagMaterial=makeShader(commonLight+`
 void main(){
   vec3 n=normalView(),v=normalize(cameraPosition-world);
   vec3 l=normalize(uLamp-world);
   vec2 wr=texture2D(uRelief,vec2(st.x*2.8,st.y*.43)).rg-.5;
   float edge=pow(1.-abs(dot(v,n)),1.7);
   float shine=pow(sat(dot(normalize(n+vec3(wr*.23,0.)),normalize(v+l))),162.);
   float seam=1.-smoothstep(.004,.011,abs(st.y-.946));
   float threads=pow(abs(sin(st.x*91.+cos(st.y*6.)*.35)),24.);
   float a=clamp(.091+edge*.42+shine*.74+seam*.205+threads*.08,.07,.75);
   gl_FragColor=vec4(mix(vec3(.47,.801,.893),vec3(1.),shine+.28*edge),a);
 }`,{},{transparent:true,depthWrite:false})
bagMaterial.forceSinglePass=true
const sac=grid(bag,bagMaterial,'',104,26,null,false,true)
const rimMat=hardware(0x5fb9ce,.07,.315,.94)
const ring=grid(bag,rimMat,'',104,8,null,false,true)
const cord=grid(bag,ceramic,'',104,6,null,false,true)
const guide=rod(bag,.198,true,ceramic)
// The sleeve is fitted around the current specimen bounds in this pose.
// Two separate stiff arms support the opening, while the sides keep their
// width below the drawstring. Only the empty neck gathers as the cord closes.
const bagRadii=V(2.64,1.51,.97),specimenBounds=new T.Box3()
function pouchEdge(u,k){
 let h=u*TAU,s=sin(h),c=cos(h)
 const close=S(.139,.953,k),w=1.-.891*close
 const tx=Math.sign(c)*pow(abs(c),.694),ty=Math.sign(s)*pow(abs(s),.694)
 return V((bagRadii.x+.059*sin(h*4))*tx*w,
   (bagRadii.y+.043*cos(7*h))*ty*w+.227*k,
   bagRadii.z+.367+(.171-.129*k)*s+.078*c+.052*sin(h*3.0)+.236*k)
}
function positionPouch(q,k=0){
 const p=bag.position
 if(appendix&&cut){
   dynamic.updateWorldMatrix(true,true)
   specimenBounds.setFromObject(dynamic,true)
   specimenBounds.getCenter(p);body.worldToLocal(p)
   specimenBounds.getSize(bagRadii).multiplyScalar(.5)
   bagRadii.x=bagRadii.x*1.17+.212
   bagRadii.y=bagRadii.y*1.184+.215
 }else p.set(.996,-1.793+(variant?.208:0)+dynamic.position.y,1.445)
 if(k===0&&q){p.x+=clamp((q.x-1)*.43,-.75,.76);p.y+=clamp((q.y-p.y)*.53,-.682,.68)}
 bag.visible=true
 const rx=bagRadii.x,ry=bagRadii.y,rz=bagRadii.z
 const close=S(.139,.953,k)
 writeSurface(sac,(u,v)=>{
    let h=TAU*u,lo=sin(h),cs=cos(h),m=pouchEdge(u,k)
    let rib=.032*cos(17*h+v*2.23)+.022*sin(43*h-v*3.4)
    const corner=S(.01,.206,v),toe=sqrt(max(.000001,1.-sq(1.-sat(v/.214))))
    let height= v<.214?-rz-.378+.209*corner:mix(-rz-.169,rz+.143,sat((v-.214)/.571))
    let point=V((rx+rib)*Math.sign(cs)*pow(abs(cs),.509)*toe,
                (ry+rib)*Math.sign(lo)*pow(abs(lo),.509)*toe,height+.034*toe*cos(6*h))
    const shoulder=S(.775,1,v)
    point.lerp(m,shoulder)
    const pleat=sin(PI*v)*(.63+.35*close)
    point.z+=pleat*(rib+.036*sin(5*h+4*v))
    point.x+=pleat*cs*(rib+.042);point.y+=pleat*lo*(rib+.035)
    return point
 },true)
 for(let m of [ring,cord])writeSurface(m,(u,v)=>{
   let h=u*TAU,t=v*TAU,r=m===ring?.052:.018
   let a=pouchEdge(u,k)
   a.x+=r*sin(t)*cos(h);a.y+=r*sin(t)*sin(h);a.z+=r*cos(t)+(m===ring?0:.057)
   return a
 },true)
 guide.position.copy(pouchEdge(.979,k))
 guide.lookAt(portR)
}

const steelBodies=[left,right,stapler,suction,clipTool,bag]
for(const unit of steelBodies)unit.traverse(o=>o.layers.set(1))
sac.layers.set(2)
cam.layers.disable(2)
const sutureMat=hardware(0xdce6eb,.935,.18)
function addFasteners(parent,follow,len,count,vertical,name){
 const g=group(parent),seed=prng(229+count+(vertical?143:0))
 for(let i=0;i<count;i++){
    const s=(i+.455)/count
    const direction=follow(min(.997,s+.021)).sub(follow(max(.002,s-.021))).normalize()
    const sideways=V(-direction.y,direction.x,0).normalize()
    for(let j=0;j<2;j++){
      const b=follow(s+(j*.24-.04)/count).addScaledVector(sideways,(vertical?-1:1)*(j*.048+.008))
      b.z+=.004+(seed()-.5)*.011-j*.008
      const pitch=.006*(seed()-.5)
      const pts=[[-.48,-.027],[-.46,-.002],[-.315,.006],[.31,.007],[.462,-.003],[.48,-.026]].map(([a,h])=>{
        const q=b.clone().addScaledVector(direction,a*len).addScaledVector(sideways,a*pitch)
        q.z+=h+pitch*a
        return q
      })
      roundTube(g,sutureMat,pts,count===6?.0086:.0097,10,6)
    }
 }
 combine(g);g.children.forEach(o=>o.name=name)
}
function crimp(parent,path,name,mat,r=.049){
 const count=name==='line'||name==='flap'?17:6
 const radius=u=>r*(.78+.095*cos(u*count*TAU+.12)+.267*noise(u*count*1.57,22)+.146*noise(u*count*4.36,63))
 const pts=Array.from({length:89},(_,i)=>path(i/88))
 const o=roundTube(parent,mat,pts,r,count*8,13,name)
 const g=o.geometry,curve=g.parameters.path,{position:p,uv}=g.attributes,q=V()
 for(let k=0;k<p.count;k++){
    const u=uv.getX(k),a=TAU*uv.getY(k),center=curve.getPointAt(u)
    const f=radius(u)/r*(1+.119*cos(a*3+u*15)+.11*noise(9*cos(a)+u*6,3*sin(a)-u*19))
    q.fromBufferAttribute(p,k).sub(center).multiplyScalar(f).add(center)
    p.setXYZ(k,q.x,q.y,q.z)
 }
 g.computeVertexNormals();g.computeBoundingSphere()
 return t=>{let q=path(t);q.z+=radius(t)-.004;return q}
}
function finishMargins(){
 const edgeMaterial=mesoLip
 let ridge=crimp(staples,s=>pickPoint(proximalFlap,s,0),'line',edgeMaterial,.069)
 addFasteners(staples,ridge,.086,17,false,'line')
 spot=ridge(.432);spot.z+=.032
 if(distalFlap){
    const edge=crimp(dynamic,s=>pickPoint(distalFlap,s,1),'flap',endLip,.061)
    addFasteners(dynamic,edge,.086,17,true,'flap')
 }
 if(cut){
   const q=pickPoint(stump,1,.5)
   let line=t=>V(q.x+.017*cos(PI*t),q.y+(t-.5)*.507,q.z-.048+sin(PI*t)*.019)
   let rem=crimp(staples,line,'stump',rootLip,.048)
   addFasteners(staples,rem,.053,6,false,'stump')
   if(appendix){
     const h=pickPoint(appendix,0,.5)
     let cutLine=t=>V(h.x+.018*sin(t*PI),h.y+(t-.5)*.52,h.z-.041+.021*sin(PI*t))
     addFasteners(dynamic,crimp(dynamic,cutLine,'appendix',rootLip,.05),.055,6,true,'appendix')
   }
 }
 if(bleed){
    bleedingPoint=group(staples);bleedingPoint.position.copy(spot)
    grid(bleedingPoint,vein,'bleed',25,62,(u,v)=>{
      const t=(v-.5)*TAU,rad=sin(PI*u)
      const m=cos(t),n=sin(t),w=rad*(1+.143*noise(m*4,n*3)+.139*cos(2*t+.87))
      const x=m*w*.212-.036*w*w
      const y=n*w*.135-.061*w*w+.026*sin(15*x)
      const z=-.048+.096*cos(PI*u)+.161*y-.016*noise(x*13,y*15)
      const pt=V(x,y,z)
      pt.ao=.74+.25*sqrt(max(0.,1.-rad));pt.u=x;pt.v=y
      return pt
    },true)
 }else if(variant){
    clipApplied=group(staples);clipApplied.position.copy(spot)
    roundTube(clipApplied,bronze,[[.072,.16,-.077],[.05,.101,.053],[-.08,-.137,.04]],.036,14,7,'line')
    roundTube(clipApplied,silver,[[.11,.12,-.084],[.098,.078,.056],[-.043,-.163,.03]],.017,14,7,'line')
 }
}
const mesoLip=tissueMat(9,[.966,.952,.926],.72),endLip=tissueMat(9,[.956,.964,.929],.73)
const rootLip=tissueMat(9,[.969,.911,.906],.77)
mesoLip.uniforms.variation.value=1
rootLip.uniforms.variation.value=2
left.visible=false
retractTools()
