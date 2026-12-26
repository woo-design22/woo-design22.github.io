'use strict'
// External views are restricted to the sterile field. No patient model
// outside this isolated covered patch is present in the scene.
const theatreFragment=commonLight+`
 uniform float materialType;
 uniform vec3 albedo;
 void main(){
   vec3 n=normalView(),view=normalize(cameraPosition-world),d=uLamp-world;
   vec3 l=normalize(d);
   vec4 grain=texture2D(uRelief,texCoord*7.18);
   vec4 fine=texture2D(uRelief,texCoord*22.9);
   vec4 ripple=texture2D(uRelief,texCoord*1.17);
   vec3 color=albedo;
   float edge=1.-sat(dot(n,view));
   float spec=.046,gloss=18.;
   if(materialType==0.){
     // Soft radial variation of the prepared field, with a slightly reflective film.
     float r=length(vec2(world.x,world.y-1.05)*vec2(1.43,1.));
     color*=vec3(.974+.062*ripple.b,.846+.136*ripple.b,.71+.324*ripple.b);
     color*=1.-.64*(1.-smoothstep(.037,.218,r));
     color*=1.+.053*(fine.a-.5)+.083*(grain.b-.5);
     color=mix(color,vec3(.945,.7,.35),ripple.g*.048);
     color*=1.-.124*feature.x;
     spec=.078;gloss=187.;
   }else if(materialType==1.){
     float fiber=(grain.a-.5)*.197+(fine.b-.5)*.131;
     float p=sin(texCoord.x*378.)*cos(texCoord.y*326.);
     color*=1.+fiber+.031*p;
     color*=.924+.12*ripple.b;
     color*=mix(.92,1.,feature.y);
     color=mix(color,vec3(.377,.7,.789),.208*feature.x);
     color+=vec3(.057,.109,.138)*edge*edge;
     spec=.022;gloss=42.;
   }else if(materialType==2.){
     color*=.808+.26*fine.a;
     color*=1.-.056*abs(sin(texCoord.x*101.)*cos(texCoord.y*122.));
     spec=.021;gloss=19.;
   }else{
     spec=.56;gloss=196.;
   }
   vec3 dN=(grain.rgb-.5)*.079+(fine.rgb-.5)*.047;
   vec3 ns=normalize(n+dN);
   float lamp=shade(6.1);
   float intensity=uDist*uDist/dot(d,d);
   float power=(.14+.86*lamp)*max(.0,dot(l,ns))*intensity;
   float shine=pow(max(.0,dot(normalize(l+view),ns)),gloss)*spec*lamp;
   vec3 key=vec3(1.02,.99,.964);
   vec3 secondary=vec3(.124,.191,.243)*max(.0,dot(vec3(.489,-.41,.76),n));
   vec3 pressure=vec3(.057,.068,.077)+secondary;
   vec3 result=pow(color,vec3(2.2))*(key*power+pressure)*feature.z+vec3(shine);
   gl_FragColor=vec4(film(result),1.);
 }`
function tableColor(kind,x,y,z){return makeShader(theatreFragment,{materialType:uni(kind),albedo:uni(V(x,y,z))})}
const sterile=tableColor(1,.167,.458,.594),edgeTape=tableColor(1,.226,.522,.661),prepped=tableColor(0,.752,.454,.302),linen=tableColor(2,.993,.983,.927)
const poly=hardware(0xc6d6dc,.15,.27),casing=hardware(0x176996,.28,.21),tubing=hardware(0x5191ab,.18,.22)
const straps=group(room),ports=group(room),dressings=group(room)
let externalMade=false
function theatreActive(){
 return typeof step==='undefined'||[3,18,19].includes(step)
}
function surfaceHeight(x,y){return 1.09-.060*x*x-.017*sq(y-.67)+.025*noise(x*1.78,y*1.78)}
function trocar(parent,x,y,scale,theta,basePort=false){
 const cap=group(parent)
 cap.position.set(x,y,surfaceHeight(x,y)-.065)
 cap.rotation.order='ZYX';cap.rotation.z=theta;cap.rotation.x=.039*y;cap.rotation.y=.07*x
 cap.scale.setScalar(scale)
 const shaft=basePort?.159:.097
 profile(cap,poly,[[-.15,shaft],[.601,shaft],[.615,.24],[.669,.29],[.746,.304]])
 for(let j=0;j<10;j++){hoop(cap,poly,0,0,.127+j*.044,shaft,.011)}
 profile(cap,casing,[[.701,.308],[.743,.414],[.96,.422],[.979,.397],[1.021,.392]])
 profile(cap,gasket,[[1.017,.391],[1.076,.401],[1.12,.433],[1.173,.449],[1.228,.411],[1.261,.358],[1.266,.231],[1.247,.207],[1.142,.18]])
 hoop(cap,steel,0,0,.732,.367,.014);hoop(cap,poly,0,0,.934,.427,.023)
 hoop(cap,blue,0,0,1.24,.323,.026);hoop(cap,black,0,0,1.25,.219,.021)
 cyl(cap,black,.2,.2,.098,0,0,1.079)
 for(let j=0;j<26;j++){
   let t=j*TAU/26,rib=box(cap,casing,[.425*cos(t),.425*sin(t),.828],[.036,.019,.153])
   rib.rotation.z=t
 }
 for(let j of [-1,1]){
   const tab=box(cap,poly,[0,j*.438,1.047],[.204,.137,.066])
   for(let k of [-1,0,1])box(cap,gasket,[k*.043,j*.463,1.082],[.008,.067,.008])
 }
 cyl(cap,poly,.09,.101,.575,.566,0,.796,'x')
 cyl(cap,poly,.151,.145,.319,.683,0,.809,'z')
 cyl(cap,blue,.125,.126,.09,.68,0,1.007,'z')
 box(cap,blue,[.723,-.077,1.052],[.116,.419,.063]).rotation.z=.354
 cyl(cap,casing,.116,.117,.139,.933,0,.796,'x')
 hoop(cap,silver,.968,0,.796,.117,.011,'x')
 combine(cap)
 if(basePort){
   roundTube(cap,tubing,[[.926,0,.795],[1.53,0,.783],[2.325,-.21,.521],[3.38,-.814,.439],[3.94,-2.383,.335],[4.39,-4.722,.672],[6.62,-5.11,.84],[18.84,-3.69,1.09]],.071,104,12)
 }
 let patch=group(dressings)
 patch.position.set(x,y,surfaceHeight(x,y)+.082)
 patch.rotation.set(.04*y,-.101*x,theta*.19)
 patch.scale.setScalar(scale)
 grid(patch,linen,'',28,23,(s,t)=>{
   let a=(s-.5)*1.27,b=(t-.5)*.983
   let h=.074*bell(a/.43)*bell(b/.318)+.024*noise(a*8,b*6)
   let v=V(a,b,h);v.ao=.91+.05*cos(PI*(t+.5));return v
 })
 for(let k of [-1,1])box(patch,poly,[.48*k,0,.026],[.19,1.17,.057])
}
function clothPoint(r,theta){
 const s=sin(theta),c=cos(theta)
 const R=pow(pow(abs(c/3.28),5)+pow(abs(s/3.39),5),-.2)
 const folds=noise(c*2.81,s*3.55)
 const d=R+r+.033*folds
 let x=d*c,y=d*s
 let extent=S(.02,1.09,r)
 let wrinkle=noise(x*.83+1.4,y*.89)
 let h=1.11-.048*min(sq(x),18)-.017*min(sq(y-.67),21)+.019*folds
 h+=extent*(.066+.129*wrinkle+.034*noise(x*2.5,y*2.62)+.014*noise(x*5.16,y*5.47))
 h+=.038*bell((r-.014)/.077)+.053*bell((r-.33)/.093)+.027*sin(2*r+13*theta)*extent
 let flow=theta+.035*sin(theta*5+r)+.015*noise(x,y)
 let a=sin(flow*9+r*.34)+.3*sin(theta*6+r*.47)
 let b=sin(flow*17+1.7*sin(theta*6+r*.09))
 h+=extent*(.192*bell(a/.39)-.036*bell((a-.3)/.23)+.084*bell(b/.32)+.033*bell((a+.62)/.307))
 h+=.15*S(1.5,3.6,r)*sin(2.*r+sin(theta*7))
 let p=V(x,y,h)
 p.u=x*.141;p.v=y*.141;p.a=bell((r-.42)/.073);p.b=sat(.7+.34*r)
 p.ao=.91+.069*wrinkle+.075*extent
 return p
}
function externalField(){
 externalMade=true
 grid(room,prepped,'',146,137,(u,v)=>{
   let x=8*(u-.5),y=8*(v-.5)
   let d=Math.hypot(x*1.24+.032*sin(y*14),(y-1.05)*.83)
   let h=surfaceHeight(x,y)-.201*bell(d/.133)+.046*bell((d-.228)/.086)
   let pt=V(x,y,h);pt.a=S(2.68,3.51,max(abs(x),abs(y)));pt.ao=1-.22*pt.a
   return pt
 })
 grid(straps,edgeTape,'',14,294,(s,t)=>clothPoint(-.04+.41*s,TAU*t),true)
 grid(straps,sterile,'',121,294,(s,t)=>clothPoint(.361+pow(s,1.87)*21.2,TAU*t),true)
 // A soft depth to the fenestration rather than an infinitely thin cutout.
 grid(straps,edgeTape,'',8,294,(s,t)=>{
    let q=clothPoint(-.04-.027*sin(s*PI),t*TAU)
    q.z-=s*.338;return q
 },true)
 for(let [x,y,sz,turn,umb] of [[0,1.05,1,2.58,true],[2.03,-.73,.826,-.56,false],[.018,-2.31,.767,-1.09,false]])trocar(ports,x,y,sz,turn,umb)
 for(let i=0;i<2;i++){
   const pts=[[6.56,19.18,1.04],[-1.09+i*.18,5.38,1.086],[-3.93-i*.19,3.601,.85],[-4.33-i*.184,.139,.799],[-4.06-i*.18,-1.62,.728],[-4.12-i*.18,-4.613,.649],[-4.93-i*.175,-6.34,.63],[-13.55,-13.07,.75]]
   roundTube(straps,i?tubing:navy,pts,i?.047:.098,122,12)
 }
}
function driveTheatre(t){
 if(!externalMade)externalField()
 ports.visible=typeof step==='undefined'||step===18
 dressings.visible=typeof step!=='undefined'&&step===19
 room.position.z=.049*sin(t*1.256)+.011*sin(t*2.51)
}
