'use strict'
const T=THREE,$=id=>document.getElementById(id),V=(...a)=>new T.Vector3(...a),scene=new T.Scene,cam=new T.PerspectiveCamera(43,1,.1,80),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),canvas=renderer.domElement
$('view').prepend(canvas)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
const group=p=>{let g=new T.Group;p.add(g);return g},body=group(scene),room=group(scene),ray=new T.Raycaster,mouse=new T.Vector2,clamp=T.MathUtils.clamp
scene.background=new T.Color(0x271018)
const lamp=new T.SpotLight(0xfff9f4,100,45,.91,.89,2);scene.add(lamp,lamp.target,new T.HemisphereLight(0xffded6,0xff9787,.42))
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.normalBias=.018;lamp.shadow.bias=-.00017;lamp.shadow.camera.near=1
const fill=new T.PointLight(0xffddd3,10,35,2);scene.add(fill)
let seed=2026
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function surface(type){
 let c=document.createElement('canvas');c.width=c.height=1024;let ctx=c.getContext('2d')
 ctx.fillStyle='#e6d6ce';ctx.fillRect(0,0,1024,1024)
 for(let n=4;n<=512;n*=2){
 let a=document.createElement('canvas');a.width=a.height=n;let b=a.getContext('2d')
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){b.fillStyle=rnd()<.5?'#992f3e':'#fff8e9';b.fillRect(i,j,1,1)}
 ctx.globalAlpha=type===0?.04:.12;ctx.drawImage(a,0,0,1024,1024)}
 function branch(x,y,h,w,len){
 let twigs=[];ctx.beginPath();ctx.moveTo(x,y)
 for(let k=0;k<12;k++){h+=(rnd()-.5)*.65;x+=Math.cos(h)*len;y+=Math.sin(h)*len;ctx.lineTo(x,y)
 if(w>1&&rnd()<.19)twigs.push([x,y,h+(rnd()<.5?1:-1)*.8,w*.52,len*.6])}
 ctx.globalAlpha=.14;ctx.lineWidth=w*3;ctx.strokeStyle='#922538';ctx.stroke();ctx.globalAlpha=.39;ctx.lineWidth=w;ctx.strokeStyle='#8d2138';ctx.stroke();for(let args of twigs)branch(...args)}
 if(type)for(let i=0;i<53;i++)branch(rnd()*1024,rnd()*1024,rnd()*6,1+rnd()*2.7,5+rnd()*10)
 let tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;return tex
}
const skin=surface(1),plain=surface(0)
function mat(color,wet=false,map=null){
 let m=new T.MeshPhongMaterial({color,map,specular:wet?0x624e4b:0x242832,shininess:wet?93:28,bumpMap:map,bumpScale:wet?.093:.012,side:T.DoubleSide})
 if(wet&&map)m.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec3 p=-vViewPosition; p+=.074*sin(p.yzx*8.+sin(p.zxy*4.));
 float wrinkle=sin(p.x*25.+sin(p.y*14.))*sin(p.y*34.+p.z*18.)+.55*sin(p.z*60.+p.x*55.)*cos(p.y*52.);
 vec3 nx=dFdx(-vViewPosition),ny=dFdy(-vViewPosition);
 vec3 nn=normalize(cross(nx,ny));
 normal=normalize(normal+.00155*(cross(ny,nn)*dFdx(wrinkle)+cross(nn,nx)*dFdy(wrinkle))/max(.000001,length(cross(nx,ny))));
 `).replace('#include <opaque_fragment>',`
 vec3 eye=normalize(vViewPosition);
 float hilite=clamp(dot(normal,normalize(eye+vec3(.06,-.03,0.))),0.,1.);
 outgoingLight+=vec3(1.,.95,.9)*(.92*pow(hilite,850.)+.27*pow(hilite,195.));
 outgoingLight+=diffuseColor.rgb*vec3(.12,.035,.019)*pow(1.-abs(dot(eye,normal)),2.);
 #include <opaque_fragment>`)
 }
 return m
}
const gut=mat(0xffb5a1,true,skin),colon=mat(0xffc0ad,true,skin),red=mat(0xea534e,true,skin),fat=mat(0xffcf75,true,plain),vein=mat(0xb42e3b,true),silver=mat(0xabc2cc,true),black=mat(0x263338),blue=mat(0x1484a3),cloth=mat(0x21869b,false,plain),band=mat(0xffd8ab,true,plain)
function mesh(p,g,m,pos,name){let o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);if(pos)o.position.copy(pos);o.name=name||'';return o}
function ball(p,m,pos,s,name){let o=mesh(p,new T.SphereGeometry(1,32,22),m,V(...pos),name);o.scale.set(...s);return o}
function box(p,m,pos,s){return mesh(p,new T.BoxGeometry(...s),m,V(...pos))}
function tube(p,m,points,r,name,fold=0){
 let path=new T.CatmullRomCurve3(points.map(a=>V(...a))),g=new T.TubeGeometry(path,96,1,32,false),a=g.attributes.position
 for(let i=0;i<=96;i++){
 let t=i/96,c=path.getPointAt(t)
 for(let j=0;j<=32;j++){
 let k=i*33+j,u=j*Math.PI/16,d=V().fromBufferAttribute(a,k).sub(c),rad=typeof r==='function'?r(t):r
 rad*=1+.031*Math.sin(17*t+3*u)+.008*Math.sin(77*t+4*u)+.004*Math.cos(128*t+8*u)+.012*Math.sin(36*t-5*u)-fold*Math.pow(.5+.5*Math.cos(t*31+.55*Math.sin(u*3)),4)
 d.multiplyScalar(rad).add(c);a.setXYZ(k,d.x,d.y,d.z)}}
 g.computeVertexNormals();let o=mesh(p,g,m,null,name);o.path=path;return o
}
const taper=(t,n)=>Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,1-t/n),2)))
ball(body,mat(0xbc665a,true,skin),[0,0,-5],[15,13,4],'wall')
for(let i=0;i<7;i++)tube(body,gut,[[-10,5-i*1.65,-1.5],[-4,4.8-i*1.65,-1.6],[1,5.6-i*1.65,-1.44],[5,4.6-i*1.65,-1.65],[10,5-i*1.65,-1.4]],.89,'bowel',.04)
tube(body,gut,[[8,0,-.2],[4.9,-.4,-.4],[4,-3.4,-.45],[1.3,-3.6,-.38],[-2,-3.4,-.52],[-6,-4,-.15]],1.03,'bowel',.045)
tube(body,gut,[[8,4,.1],[4,3.9,-.3],[1,3.15,-.2],[-2,4,-.6]],1.14,'bowel',.06)
tube(body,gut,[[-2.7,.56,.07],[-.8,1.2,.08],[1.4,1.52,.28],[3.4,1.08,.48],[5.2,2,.51],[8,1.2,.2]],.81,'ileum',.03)
tube(body,colon,[[-2.25,-1.91,.2],[-2.72,-.7,.25],[-2.95,1.3,.3],[-3.3,3.8,.2],[-4,7,-.2]],t=>1.67*taper(t,.205),'cecum',.15)
tube(body,band,[[-3.55,5,1.65],[-3,2.7,1.83],[-2.63,1.25,1.85],[-2.18,.22,1.77],[-1.6,-.62,1.39]],.115,'cecum')
tube(body,band,[[-4.64,3,.57],[-4.43,1,.79],[-4,-.76,1.18],[-3.12,-1.44,1.25],[-2,-1.16,1.25],[-1.6,-.62,1.39]],.087,'cecum')
for(let i=0;i<160;i++){
 let x=rnd()*13-6.5,y=3.4+rnd()*2+.52*Math.sin(x*2)
 if(i<55){x=-5.1+rnd()*1.3;y=4-rnd()*7}
 let s=.21+rnd()*.52;ball(body,fat,[x,y,1.05+rnd()*.48],[s,s*1.22,s*.8],'fat')}
const dynamic=group(body),staples=group(body)
function clear(g){while(g.children.length){let o=g.children[0];o.geometry?.dispose();g.remove(o)}}
let variant=0,lift=0,divided=false,cut=false,removed=false,bleed=false,fluid=false,appendix,spot,base,foldTarget,grip
function anatomy(){
 clear(dynamic);clear(staples)
 let b=variant?.42:0,y=-.8-lift*1.34,z=1.48+lift*.65
 let pts=[[-1.67,-.63,1.32],[-.98,-.69,1.44],[-.14,y,z],[1.27,y+.18+b,z+.14],[2.18,y+.44+b,z+.12],[2.93-b,y+.28+b,z+.01]]
 base=V(-1.22,-.665,1.41);foldTarget=V(.29,(y+.64)/2,1.42);grip=V(1.13,y+.61+b,z+.14)
 if(!removed){
 if(cut)pts[0]=[-1.09,-.68,1.42]
 appendix=tube(dynamic,red,pts,t=>(.236+.136*Math.sin(t*2.05))*taper(1-t,.085)*(cut?taper(t,.035):1),'appendix',.035)
 if(variant){let a=appendix.path.getPointAt(.84);ball(dynamic,matDark,[a.x,a.y,a.z+.334],[.188,.117,.035],'hole');ball(dynamic,black,[a.x,a.y,a.z+.36],[.118,.077,.014],'hole')}
 if(!divided){
 let g=new T.PlaneGeometry(1,1,48,16),a=g.attributes.position
 function membrane(t,h){
 let v=appendix.path.getPointAt(.11+t*.72).lerp(V(-1.45+t*2.16,1.24+.23*Math.sin(4*t),.65),h)
 v.z+=Math.sin(Math.PI*h)*(.083*Math.sin(26*t+3*h)+.044*Math.sin(54*t+h)+.16)
 return v}
 for(let i=0;i<=16;i++)for(let j=0;j<=48;j++){
 let v=membrane(j/48,i/16);a.setXYZ(i*49+j,v.x,v.y,v.z)}
 g.computeVertexNormals();mesh(dynamic,g,fat,null,'meso')
 function twig(t,h){let v=membrane(t,h);v.z+=.004;return v.toArray()}
 for(let j=0;j<8;j++){
 let f=.06+j*.124
 tube(dynamic,vein,Array.from({length:12},(_,i)=>twig(.24+(f-.24)*i/11+.016*Math.sin(i+j),.87-.073*i)),t=>.04-t*.026,'meso')}
 for(let i=0;i<76;i++){
 let u=(i*.618)%1,v=membrane(u,.17+.64*((i*.731)%1)),r=.063+.064*(.5+.5*Math.sin(i*31))
 v.z-=.083;ball(dynamic,fat,v.toArray(),[r,r*1.21,r],'meso')}
  }else tube(dynamic,fat,pts.slice(1,5).map(([x,y,z])=>[x,y+.23,z-.03]),.16,'flap')
 }
 if(divided)tube(staples,fat,[[-1.02,.83,.93],[-.37,.81,1.11],[.64,.76,1.07]],.205,'line');if(divided)for(let i=0;i<13;i++)box(staples,silver,[-.88+i*.127,.69,1.29],[.072,.09,.09]).name='line'
 if(cut){ball(dynamic,colon,[-1.52,-.64,1.32],[.33,.29,.24],'stump')
 for(let i=0;i<7;i++)box(staples,silver,[-1.24,-.91+i*.079,1.54],[.09,.041,.12]).name='stump'}
 spot=V(.44,.55,1.38)
 if(variant&&divided&&!bleed)box(staples,silver,[.44,.56,1.31],[.08,.31,.09]).name='line';if(bleed)ball(dynamic,matDark,spot.toArray(),[.27,.18,.127],'bleed')
 if(fluid)ball(dynamic,pool,[2.31,-1.52,.65],[1.05,.58,.21],'fluid')
}
const matDark=mat(0x901e27,true),pool=mat(0xe7be74,true,plain)
const patient=ball(room,mat(0xde9b70,false,plain),[0,0,-1.6],[5.4,8,3.1])
ball(room,mat(0x8c513a),[0,.6,1.45],[.13,.24,.063])
for(let i=0;i<4;i++){
 let g=new T.PlaneGeometry(24,12,140,85),a=g.attributes.position
 for(let k=0;k<a.count;k++){let x=a.getX(k),y=a.getY(k),d=y+6
 a.setXYZ(k,x,y+.08*Math.sin(3*x),1.55+.094*Math.sin(3*x+y+.65*Math.sin(x+y))+.041*Math.sin(7*x-y)+.019*Math.sin(21*x+4*y)+.14*Math.cos(x*.94+y*.8)-.045*d+.12*i)}
 g.computeVertexNormals();let o=mesh(room,g,cloth);o.rotation.z=i*Math.PI/2;o.position.set(0,i%2?8.51:9.06,0).applyAxisAngle(V(0,0,1),o.rotation.z)
}
const ports=group(room)
tube(room,blue,[[-6,6,2.4],[-4.2,2.9,2.1],[-3.72,-1.7,2.24],[-4.56,-4,2.3],[-7,-6,2.5]],.055)
for(let [x,y,z] of [[0,.6,1.5],[1.8,-1,1.2],[0,-2.3,1.38]]){
 let o=group(ports);o.position.set(x,y,z)
 for(let [r,h,c,m] of [[.2,.63,.22,silver],[.4,.26,.62,blue],[.28,.14,.81,black]]){
 let s=mesh(o,new T.CylinderGeometry(r,r,h,32),m,V(0,0,c));s.rotation.x=1.57}
 box(o,blue,[.36,0,.5],[.42,.18,.18])
}
const steel=mat(0x849098,true)
steel.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 refl=reflect(-normalize(vViewPosition),normal);
 float light=abs(dot(refl,normalize(vec3(.23,.78,.61))));
 float stripe=exp(-pow(abs(light-.48)*19.,2.));
 outgoingLight=outgoingLight*.38+vec3(.74,.87,.96)*(.065+.29*light*light+stripe*.58+pow(light,22.)*.83)+vec3(.14,.035,.015)*(1.-light);
 #include <opaque_fragment>`)
function instrument(){
 let g=group(body),jaws=[]
 for(let [r,len,z,m] of [[.093,15,8.23,steel],[.109,.52,.99,black],[.106,.12,1.32,blue],[.1,.19,.66,steel]]){
 let s=mesh(g,new T.CylinderGeometry(r,r,len,24),m,V(0,0,z));s.rotation.x=1.57}
 for(let i of [-1,1]){
 let h=group(g);h.position.z=.63;jaws.push(h)
 box(h,steel,[0,0,-.32],[.09,.085,.66])
 for(let k=0;k<9;k++)box(h,black,[0,-i*.044,-.07*k],[.071,.02,.022])}
 for(let k=0;k<7;k++){let mark=mesh(g,new T.CylinderGeometry(.095,.095,k%3===0?.038:.015,24),black,V(0,0,1.63+k*.21));mark.rotation.x=1.57}
 g.jaws=jaws;return g
}
let left=instrument(),right=instrument()
function place(g,v,close,roll=0){
 g.position.copy(v);g.lookAt(g===left?-6:6,-5,7);g.rotateZ(roll)
 g.jaws.forEach((o,i)=>o.rotation.x=(i?1:-1)*(close?.075:.37))
}
const ring=mesh(body,new T.TorusGeometry(.71,.045,10,60),blue),bag=ball(body,mat(0xd2faff),[0,0,0],[.74,.84,.46])
bag.material.transparent=true;bag.material.opacity=.35
const stapler=group(body)
for(let i of [-1,1]){
 let j=group(stapler);j.position.z=i*.17
 box(j,i===1?steel:blue,[0,0,0],[.165,1.69,.125])
 for(let a=0;a<18;a++)box(j,black,[0,-.76+.09*a,.067],[.054,.037,.012])
}
const clipTool=group(body)
for(let i of [-1,1])box(clipTool,silver,[i*.08,0,0],[.04,.38,.08])
let yaw=0,pitch=0,zoom=1,inside=false
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight;cam.aspect=w/h;cam.updateProjectionMatrix();renderer.setSize(w,h,false)}
new ResizeObserver(resize).observe($('view'));resize()
function render(t){
 body.visible=inside;room.visible=!inside
 let d=(inside?10.6:12.6)*Math.max(1,1.14/cam.aspect)/(inside?zoom:1)
 cam.position.set(inside?d*Math.sin(yaw):3,inside?d*Math.sin(pitch):-5,inside?1+d*Math.cos(yaw)*Math.cos(pitch):d)
 cam.lookAt(0,inside?-.25:0,inside?1:0)
 lamp.position.copy(cam.position).multiplyScalar(.8);lamp.position.x-=1.18;lamp.intensity=d*d*.66;fill.position.copy(lamp.position);fill.position.x+=2.4;fill.intensity=d*d*.17
 body.position.y=.044*Math.sin(t*.00135);patient.scale.z=3.1+.04*Math.sin(t*.0016)
 renderer.render(scene,cam)
}
function hit(e){
 let r=canvas.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)
 ray.setFromCamera(mouse,cam)
 return ray.intersectObjects(body.children.filter(o=>o.isMesh&&o.name).concat(dynamic.children,staples.children),false)[0]
}
