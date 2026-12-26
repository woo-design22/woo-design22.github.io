'use strict'
// Rendering core. World +Z points out of the operative field.
const T=THREE, $=id=>document.getElementById(id), V=(...xyz)=>new T.Vector3(...xyz)
const {sin,cos,sqrt,pow,exp,PI,abs,max,min,floor}=Math, TAU=2*PI, clamp=T.MathUtils.clamp
const mix=(a,b,t)=>a+(b-a)*t, sat=x=>clamp(x,0,1), smooth=x=>{x=sat(x);return x*x*(3-2*x)}, S=(a,b,x)=>smooth((x-a)/(b-a)), sq=x=>x*x, bell=x=>exp(-x*x)
function prng(state){return ()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)}
const rand=prng(789442), noiseLut=Float32Array.from({length:65536},()=>rand()*2-1)
function N(x,y,period=256){
 const i=floor(x), j=floor(y),t=smooth(x-i),s=smooth(y-j),mask=period-1
 const i0=i&mask,i1=(i+1)&mask,j0=(j&mask)<<8,j1=((j+1)&mask)<<8
 return mix(mix(noiseLut[j0+i0],noiseLut[j0+i1],t),mix(noiseLut[j1+i0],noiseLut[j1+i1],t),s)
}
function noise(x,y){return .61*N(x,y)+.27*N(x*2.16+y*.56+5,y*2.16-x*.56)+.12*N(x*5.37,y*5.37)}
function group(parent){const obj=new T.Group;parent.add(obj);return obj}
const scene=new T.Scene, body=group(scene), room=group(scene), cam=new T.PerspectiveCamera(45,1,.32,55)
const ray=new T.Raycaster, mouse=new T.Vector2
const canvas=document.createElement('canvas')
$('view').prepend(canvas)
const options={alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false}
const gl=canvas.getContext('webgl2',options)||canvas.getContext('webgl',options)
if(!gl){displayIssue('브라우저에서 3D 그래픽 기능(WebGL)을 사용할 수 없습니다.');throw new Error('WebGL unavailable')}
const renderer=new T.WebGLRenderer({...options,canvas,context:gl})
renderer.autoClear=true
renderer.info.autoReset=false
const mobile=matchMedia('(pointer:coarse)').matches
const prepared=[]
function loadImage(src){
 const tex=new T.Texture()
 const img=new Image()
 tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
 tex.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
 prepared.push(new Promise((ok,fail)=>{
   img.onload=()=>{tex.image=img;tex.needsUpdate=true;ok(tex)}
   img.onerror=()=>fail(Error('Material did not decode'))
   img.src=src
 }))
 return tex
}
const maps=Object.fromEntries(Object.entries(tissueSources).map(([name,url])=>[name,loadImage(url)]))
// Periodic slope field. It is evaluated in the material's rest coordinates,
// so highlights move with the lens while fibers stay attached during traction.
function createRelief(){
 const w=384,arr=new Uint8Array(w*w*4),h=new Float32Array(w*w)
 for(let i=0;i<h.length;i++){
   let x=(i%w)/w, y=floor(i/w)/w
   const v=N(x*4,y*4,4),j=N(x*8,y*8,8)
   x+=.017*j;y+=.03*v
   h[i]=.44*N(x*16,y*16,16)+.21*N(x*32,y*32,32)+.085*N(x*64,y*64,64)+.032*N(x*128,y*128,128)+.018*N(x*256,y*256,256)
   arr[i*4+2]=clamp(128+95*v+34*j,0,255);arr[i*4+3]=floor(rand()*255)
 }
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
   let i=y*w+x
   arr[i*4]=clamp(128+675*(h[y*w+(x+1)%w]-h[y*w+(x+w-1)%w]),0,255)
   arr[i*4+1]=clamp(128+675*(h[((y+1)%w)*w+x]-h[((y+w-1)%w)*w+x]),0,255)
 }
 const tex=new T.DataTexture(arr,w,w,T.RGBAFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.needsUpdate=true
 return tex
}
const relief=createRelief()
function depthTarget(w,h){
 const r=new T.WebGLRenderTarget(w,h,{depthBuffer:true,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false})
 r.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType)
 return r
}
const frameBuffer=depthTarget(16,16), shadowSize=mobile?768:1280,shadeBuffer=depthTarget(shadowSize,shadowSize)
const lightCam=new T.PerspectiveCamera(72,1,.65,50), depthMat=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
const uni=value=>({value})
let surfaceCopy
const offsetZero=new T.Vector2()
const lens={
  uSurround:uni(null),uReflect:uni(0),uFrameSize:uni(new T.Vector2(1,1)),
  uLamp:uni(V()),uLampMatrix:uni(new T.Matrix4),uDepth:uni(shadeBuffer.depthTexture),
  uRelief:uni(relief),uDist:uni(10),uTime:uni(0),uShadowTexel:uni(1/shadowSize),
  uContact:uni(new T.Vector4(0,0,0,0)),uPhase:uni(0),uDebug:uni(0),uTraction:uni(0),uDark:uni(0),
  uSerosa:uni(maps.serosa),uOmentum:uni(maps.omentum),uInflamed:uni(maps.inflamed)
}
const surfaceVertex=`
  attribute vec2 param;
  attribute float strainField;
  varying float loadLevel;
  attribute vec3 tissue;
  varying vec2 texCoord,st;
  varying vec3 world,norm,feature;
  varying vec4 sh;
  uniform mat4 uLampMatrix;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;norm=normalize(vec3(vec4(normalMatrix*normal,0.)*viewMatrix));
    sh=uLampMatrix*vec4(world+norm*.012,1.);
    texCoord=uv;st=param;feature=tissue;loadLevel=strainField;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`
const commonLight=`
  varying vec2 texCoord,st;
  varying vec3 world,norm,feature;
  varying vec4 sh;
  uniform vec3 uLamp;
  uniform sampler2D uDepth,uRelief;
  uniform float uDist,uTime,uPhase,uShadowTexel,uDark;
  float sat(float z){return clamp(z,0.,1.);}
  float sq(float x){return x*x;}
  vec3 film(vec3 x){
    x=max(vec3(0.),x-.006);
    return min(vec3(1.),(x*(5.4*x+.45))/(x*(5.4*x+1.56)+.065));
  }
  float shade(float radius){
    vec3 p=.5+.5*sh.xyz/sh.w;
    float ref=p.z-.000155;
    if(min(p.x,p.y)<.002||max(p.x,p.y)>.998||p.z>1.)return 1.;
    float s=0.;
    vec2 offset=vec2(radius*uShadowTexel,0.);
    for(int i=0;i<8;i++){
      float f=float(i);
      vec2 xy=p.xy+offset*sqrt((f+.25)*.129);
      #if __VERSION__ >= 300
      float z=textureLod(uDepth,xy,0.).r;
      #else
      float z=texture2D(uDepth,xy).r;
      #endif
      s+=smoothstep(-.00025,.0002,z-ref);
      offset=mat2(-.73737,.67549,-.67549,-.73737)*offset;
    }
    return s*.125;
  }
  mat3 tangentFrame(vec3 n,vec3 p,vec2 u){
    vec3 a=dFdx(p),b=dFdy(p);vec2 i=dFdx(u),j=dFdy(u);
    vec3 x=cross(b,n),y=cross(n,a);
    vec3 t=x*i.x+y*j.x;
    vec3 r=x*i.y+y*j.y;
    float f=inversesqrt(max(max(dot(t,t),dot(r,r)),1.e-18));
    return mat3(t*f,r*f,n);
  }
  vec3 normalView(){
    vec3 n=normalize(norm);
    return dot(n,cameraPosition-world)<0.?-n:n;
  }
`
const organicFragment=commonLight+`
  varying float loadLevel;
  uniform sampler2D uSerosa,uOmentum,uInflamed,uFlow;
  uniform float kind,coating,variation,opacity,uTraction,uDebug;
  uniform vec3 tint;
  uniform vec4 uContact;
  void main(){
    vec3 V=normalize(cameraPosition-world),d=uLamp-world,L=normalize(d);
    vec3 n=normalView();
    vec2 uv=texCoord;
    vec4 fold=texture2D(uRelief,uv*.88+.281);
    vec4 grain=texture2D(uRelief,uv*3.41);
    vec2 slope=fold.rg*2.-1.+(grain.rg*2.-1.)*.52;
    vec3 albedo;
    float smoothness=coating,ao=feature.z;
    float capillary=0.,vascular=0.,transmission=1.;
    vec2 q=uv+vec2(fold.b-.5,grain.b-.5)*.010;
    if(kind==1.||kind==4.||kind==6.){
      albedo=texture2D(uOmentum,q).rgb;
      // The variations below model thin vascular fascia between lobules.
      albedo=mix(albedo,vec3(.952,.694,.577),.12+feature.y*.33);
      albedo*=vec3(1.021,.966,.935);
      slope*=1.25;
      if(kind==4.||kind==6.){
        vec3 vessel=texture2D(uFlow,st+.014*(grain.b-.5)+.005*(fold.rg-.5)).rgb;
        vessel*=.66+.28*fold.b+.15*grain.b;
        float a=vessel.r,ve=vessel.b;
        float pulse=1.+.055*pow(max(0.,sin(uPhase)),6.);
        float surround=vessel.g;
        albedo=mix(albedo,vec3(.86,.48,.37),surround*.60);
        albedo=mix(albedo,vec3(.43,.143,.116),a*(.65+.16*fold.b)*pulse);
        albedo=mix(albedo,vec3(.346,.161,.202),ve*.6);
        vascular=a+ve;
        smoothness+=.12;
        albedo*=1.-.061*feature.x;
      }
    }else if(kind==2.){
      vec3 base=texture2D(uSerosa,q).rgb;
      vec3 infl=texture2D(uInflamed,q).rgb;
      infl*=vec3(1.02,.969,.885);
      vec3 rosy=mix(base,infl,.39+.34*fold.b);
      albedo=mix(base,mix(rosy,infl,variation),feature.x);
      vec3 congest=texture2D(uFlow,st+.018*(grain.rg-.5)).rgb;
      float loadV=smoothstep(.116,.35,st.x)*(.713+.24*variation);
      albedo=mix(albedo,vec3(.526,.108,.092),congest.r*.696*loadV);
      albedo=mix(albedo,vec3(.31,.099,.219),congest.b*.69*loadV);
      vascular=congest.r+congest.b;
      float islands=.43*fold.b+.37*grain.b+.2*texture2D(uRelief,q*8.2).b;
      float fibrin=variation*smoothstep(.381,.758,st.x)*smoothstep(.483,.708,islands);
      albedo=mix(albedo,vec3(.96,.798,.558),.871*fibrin);
      albedo=mix(albedo,vec3(.449,.262,.228),feature.y*.714);
      albedo*=vec3(1.,.942,.91);
      float h=6.2831853*(st.y-.5);
      vec2 cc=vec2(.2844+.066*sin(h),.3708+.055*cos(h));
      cc=mix(cc,vec2(.2844+.033*sin(h),.3708+.027*cos(h)),smoothstep(.0,.084,st.x));
      vec2 uvC=vec2(.06+(.06+2.25*sin(-1.570796+min(1.,cc.x/.36)*1.570796)+1.9)*.182,.04+.78*(cc.y-.20)*2.96);
      vec3 rootCol=texture2D(uSerosa,uvC).rgb*vec3(1.,.962,.963);
      albedo=mix(rootCol,albedo,smoothstep(.047,.157,st.x));
      capillary=max(0.,base.r-base.g-.31);
      smoothness*=.9;
    }else if(kind==8.){
      // Wavy fascial strands follow the separating leaves in parameter space.
      vec2 lo=texture2D(uRelief,st*.61+vec2(.212,.701)).rb-.5;
      vec2 te=vec2(st.x*.73+lo.y*.052,st.y*.123+.036*lo.x);
      vec4 wisp=texture2D(uRelief,te*2.7);
      float phase=st.x*96.+st.y*1.5+4.7*lo.y+2.3*lo.x+wisp.r*.65;
      float fibre=pow(max(0.,sin(phase)),9.)*.6+.35*wisp.r;
      float fine=pow(max(.0,cos(phase*1.514+st.y*12.+wisp.g*2.7)),12.);
      float border=min(min(st.y,1.-st.y),min(st.x,1.-st.x));
      transmission=(.23+.77*smoothstep(.018,.236,border))*(.62+.25*fibre+.21*fine+.092*wisp.b);
      transmission=min(1.,transmission);
      albedo=texture2D(uSerosa,q+vec2(.268,-.077)).rgb;
      albedo=mix(albedo,vec3(1.,.88,.84),.203+fibre*.551+.21*fine);
      albedo*=.857+.191*wisp.b;
      slope=slope*.78+vec2(.021,wisp.r-.5)*.521;
      smoothness=.92;
    }else if(kind==5.){
      albedo=texture2D(uSerosa,q).rgb*vec3(.9,.63,.65);
    }else if(kind==7.){
      albedo=vec3(1.);
    }else{
      albedo=texture2D(uSerosa,q).rgb;
      vec3 vessels=texture2D(uFlow,st).rgb;
      capillary=max(0.,albedo.r-albedo.g-.269);
      albedo-=vec3(.13,.41,.34)*capillary;
      albedo=mix(albedo,vec3(.55,.13,.12),vessels.r*.438);
      albedo=mix(albedo,vec3(.35,.17,.255),vessels.b*.359);
      vascular=vessels.r+vessels.b;
      if(kind==3.){
        // Taeniae are part of the wall, not cords suspended on top.
        float band=feature.x;
        albedo=mix(albedo,vec3(.996,.814,.711),band*(.72+.17*grain.b));
        albedo*=1.-.082*feature.y;
      }
    }
    albedo*=tint;
    albedo=mix(albedo,vec3(.986,.805,.677),.53*loadLevel);
    slope*=1.-.38*loadLevel;
    albedo*=1.+(fold.b-.5)*.11+(grain.b-.5)*.044;
    mat3 tf=tangentFrame(n,world,texCoord);
    vec3 normal=normalize(n+tf*vec3(slope*(.105+.07*(1.-smoothness)),0.));
    float relief=albedo.g*.052+vascular*.022;
    vec3 v1=dFdx(world),v2=dFdy(world);
    vec3 ax=cross(v2,n),ay=cross(n,v1);
    float det=dot(v1,ax);
    normal=normalize(normal-sign(det)*(dFdx(relief)*ax+dFdy(relief)*ay)*.34/max(1.e-7,abs(det)));
    float raw=dot(n,L);
    float nl=mix(raw,dot(normal,L),.29);
    float visibility=shade(kind==8.?8.2:3.7);
    if(kind==8.)visibility=.37+.63*visibility;
    vec3 lit=mix(vec3(.196,.095,.069),vec3(1.),visibility);
    float r=length(d)/uDist;
    float distanceLight=1./(.052+r*r);
    float front=max(.0,dot(V,n));
    vec3 diffuse=max(vec3(0.),(nl+vec3(.41,.165,.106))/vec3(1.41,1.165,1.106));
    float contour=pow(1.-front,2.8);
    vec3 scatter=vec3(.069,.025,.012)+vec3(.073,.018,.009)*contour;
    // Preserve neutral highlights while limiting the diffuse response.
    // Figure 2b (Kolbinger et al. 2026) was a visual reference for scene
    // averages. These coefficients are not calibrated tissue spectra.
    float fatty=(kind==1.||kind==4.||kind==6.)?1.:0.;
    vec3 fieldTint=mix(vec3(.715,.594,.956),vec3(.781,.721,1.174),fatty);
    if(kind==8.)fieldTint=vec3(.897,.793,1.468);
    if(kind==7.)fieldTint=vec3(.93,.872,.952);
    float stain=(grain.b-.5)*.53+(fold.b-.5)*.88;
    vec3 rawColor=pow(max(albedo,vec3(.0001)),vec3(2.2));
    vec3 color=rawColor*(diffuse*lit*distanceLight+scatter)*ao*fieldTint;
    color*=1.+vec3(.08,.197,.164)*stain;
    // A second glancing lobe and a narrow wet coat reproduce the endoscope light.
    vec3 H=normalize(L+V);
    float nh=sat(dot(normal,H)), fres=.035+.22*pow(1.-sat(dot(normal,V)),4.);
    float gloss=mix(208.,1274.,smoothness)*(.65+.55*grain.b);
    float spec=pow(nh,gloss)*gloss*.21+pow(nh,87.)*2.5;
    vec3 H2=normalize(H+vec3(.022,-.032,.0));
    // A long tail from the film of fluid on the serosal surface.
    float glossWidth=.067+.038*fold.b;
    float w2=glossWidth*glossWidth;
    float d2=1.+nh*nh*(w2-1.);
    spec+=.218*w2/max(.000001,d2*d2);
    spec+=pow(sat(dot(H2,normal)),gloss*1.9)*88.;
    float sheen=spec*fres*smoothness*visibility*max(.0,nl)*distanceLight*1.49;
    // Very fine, isolated highlights remain visible when the main light is oblique.
    vec3 microN=normalize(normal+tf*vec3((texture2D(uRelief,uv*6.45).rg-.5)*.38,0.));
    float pearly=pow(sat(dot(microN,H)),2120.);
    sheen+=pearly*2.29*smoothness*distanceLight*visibility;
    color+=vec3(1.,.972,.928)*sheen;
    color+=.018*contour*vec3(1.,.75,.55)*smoothness;
    float contact=1.-smoothstep(.063,.328,length(world-uContact.xyz));
    color=mix(color,color*vec3(1.142,1.393,1.517),contact*uContact.w);
    vec3 outColor=film(color*1.18);
    outColor=mix(outColor,vec3(.075,.967,.798),uDebug*smoothstep(.01,.57,loadLevel)*.87);
    gl_FragColor=vec4(outColor,opacity*transmission);
  }`
function makeShader(fragment,uniforms={},opt={}){
 const m=new T.ShaderMaterial({uniforms:{...lens,...uniforms},vertexShader:surfaceVertex,fragmentShader:fragment,side:T.DoubleSide,...opt})
 m.defaultAttributeValues={...m.defaultAttributeValues,param:[0,0],tissue:[0,0,1],strainField:[0]}
 return m
}
const emptyMap=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1)
emptyMap.needsUpdate=true
function tissueMat(kind,tint=[1,1,1],coat=.76,flow=emptyMap){
 return makeShader(organicFragment,{kind:uni(kind),tint:uni(V(...tint)),coating:uni(coat),variation:uni(0),uFlow:uni(flow),opacity:uni(1)})
}
function mesh(parent,geometry,material,pos,name=''){
 const obj=new T.Mesh(geometry,material);if(pos)obj.position.copy(pos)
 obj.name=name;parent.add(obj)
 return obj
}
function ball(p,m,pos,s,name){const o=mesh(p,new T.SphereGeometry(1,28,18),m,V(...pos),name);o.scale.set(...s);return o}
function box(p,m,pos,s,name){return mesh(p,new T.BoxGeometry(...s),m,V(...pos),name)}
function clear(g){
 for(let node of [...g.children]){node.traverse(o=>{if(o.geometry&&!o.userData.keepGeometry)o.geometry.dispose()});node.removeFromParent()}
}
function roundTube(p,m,pts,r,n=28,s=10,name='',loop=false){
 let path=new T.CatmullRomCurve3(pts.map(a=>Array.isArray(a)?V(...a):a),loop)
 return mesh(p,new T.TubeGeometry(path,n,r,s,loop),m,null,name)
}


// Optical pipeline: depth-aware contact, radial falloff and a mild barrel lens.
// Inverse of the same map is used for picking. Only the live 3D scene is sampled.
const outputScene=new T.Scene, screenCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
let enableDiffusion=true
// Depth gated, separable diffusion of warm tissue light. The raw image is
// retained for glossy lobes, tools and fluids. Radius is in scene coordinates.
const transportScene=new T.Scene
const transportTarget=new T.WebGLRenderTarget(16,16,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
const diffusionGLSL=`
float tissueWeight(vec3 c){
 float chroma=smoothstep(.022,.233,c.r-min(c.b,c.g));
 return chroma*(1.-smoothstep(.803,.989,min(c.g,c.b)));
}
vec3 diffused(sampler2D src,vec2 p,float z,vec2 axis){
 vec3 c=texture2D(src,p).rgb;
 vec3 r=vec3(0.);
 for(int i=0;i<3;i++){
   float d=i==0?.015:(i==1?.044:.101);
   vec3 response=i==0?vec3(.223,.194,.158):i==1?vec3(.156,.087,.047):vec3(.096,.031,.008);
   vec2 offset=axis*(d/z);
   vec3 a=texture2D(src,p+offset).rgb,b=texture2D(src,p-offset).rgb;
   float w=1.-smoothstep(.016+.62*d,.057+2.4*d,abs(depthAt(p+offset)-z));
   float k=1.-smoothstep(.016+.62*d,.057+2.4*d,abs(depthAt(p-offset)-z));
   r+=response*((a-c)*w*tissueWeight(a)+(b-c)*k*tissueWeight(b));
 }
 return c+r*tissueWeight(c);
}`
const diffuseMaterial=new T.ShaderMaterial({
 depthWrite:false,depthTest:false,
 uniforms:{raw:uni(frameBuffer.texture),depthImage:uni(frameBuffer.depthTexture),ratio:uni(1)},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 uniform sampler2D raw,depthImage;
 varying vec2 v;
 uniform float ratio;
 float depthAt(vec2 p){return 17.6/(55.-texture2D(depthImage,p).r*54.68);}
 ${diffusionGLSL}
 void main(){
  float z=depthAt(v);
  gl_FragColor=vec4(diffused(raw,v,z,vec2(1.2071/ratio,0.)),1.);
 }`
})
mesh(transportScene,new T.PlaneGeometry(2,2),diffuseMaterial)
function transportLight(){
 if(!inside||quality<.76||!enableDiffusion){
   screenUniforms.transport.value=frameBuffer.texture
   screenUniforms.diffuseLight.value=0
   return
 }
 let w=canvas.width,h=canvas.height
 if(transportTarget.width!==w||transportTarget.height!==h)transportTarget.setSize(w,h)
 diffuseMaterial.uniforms.ratio.value=cam.aspect
 renderer.setRenderTarget(transportTarget)
 renderer.render(transportScene,screenCam)
 screenUniforms.transport.value=transportTarget.texture
 screenUniforms.diffuseLight.value=1
}

// Half-size, interleaved sampling with a bilateral reconstruction. The
// transparent fold receives its own lighting without imprinting hard steps
// from the opaque anatomy behind it. No time-varying sampling pattern.
const nearScene=new T.Scene
const nearTarget=new T.WebGLRenderTarget(8,8,{
   minFilter:T.NearestFilter,magFilter:T.NearestFilter,
   depthBuffer:false,stencilBuffer:false,generateMipmaps:false})
const nearMaterial=new T.ShaderMaterial({
  uniforms:{rawDepth:uni(frameBuffer.depthTexture),ratio:uni(1),radius:uni(.052)},
  depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
    varying vec2 v;
    uniform sampler2D rawDepth;
    uniform float ratio,radius;
    float depthAt(vec2 p){return 17.6/(55.-texture2D(rawDepth,p).r*54.68);}
    float horizon(float q){
        return clamp(q,-.94,1.)*(1.-smoothstep(1.6,6.4,q));
    }
    void main(){
       float z=depthAt(v),k=0.;
       float xi=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
       vec2 dir=vec2(cos(xi*3.14159265),sin(xi*3.14159265));
       for(int i=0;i<12;i++){
          float r=(float(i)+.13+.87*xi)/12.;
          r=.00267+radius*r*r;
          vec2 dt=r*dir*vec2(1./ratio,1.);
          float inv=1./(r*z);
          float a=horizon((z-depthAt(v+dt))*inv);
          float b=horizon((z-depthAt(v-dt))*inv);
          k+=clamp((a+b)*.679-.093,0.,1.);
          dir=mat2(.36236,.93204,-.93204,.36236)*dir;
       }
       float scaled=z*4.;
       gl_FragColor=vec4(k/12.,floor(scaled)/255.,fract(scaled),1.);
    }`
})
mesh(nearScene,new T.PlaneGeometry(2,2),nearMaterial)
function indirectLight(){
   let w=Math.ceil(canvas.width*.5),h=Math.ceil(canvas.height*.5)
   if(nearTarget.width!==w||nearTarget.height!==h)nearTarget.setSize(w,h)
   nearMaterial.uniforms.ratio.value=cam.aspect
   nearMaterial.uniforms.radius.value=inside?.061:.019
   renderer.setRenderTarget(nearTarget)
   renderer.render(nearScene,screenCam)
   screenUniforms.nearSize.value.set(w,h)
}
const screenUniforms={nearSize:uni(new T.Vector2()),nearImage:uni(nearTarget.texture),transport:uni(null),diffuseLight:uni(0),colorImage:uni(frameBuffer.texture),depthImage:uni(frameBuffer.depthTexture),
  pixel:uni(new T.Vector2()),ratio:uni(1),focusZ:uni(10),lensMode:uni(1),clock:uni(0),quality:uni(1)}
const outputMaterial=new T.ShaderMaterial({uniforms:screenUniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 v;
 uniform sampler2D colorImage,depthImage,transport,nearImage;
 uniform vec2 nearSize;
 uniform float diffuseLight;
 uniform vec2 pixel;
 uniform float ratio,focusZ,lensMode,clock,quality;
 float depthAt(vec2 p){return 17.6/(55.-texture2D(depthImage,p).r*54.68);}
 ${diffusionGLSL}
 float occlusion(vec2 p,float z){
    float k=0.,mass=.075;
    vec2 a=p*nearSize;
    vec2 center=floor(a)+.5;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
       vec2 q=center+vec2(float(i),float(j));
       vec3 field=texture2D(nearImage,q/nearSize).rgb;
       float dz=abs(z-.25*(255.*field.g+field.b));
       vec2 d=(q-a);
       float weight=max(.06,1.-.218*dot(d,d))*(1.-smoothstep(.035,.213,dz));
       k+=field.r*weight;
       mass+=weight;
    }
    return k/mass;
 }
 vec3 sampleLens(vec2 p,vec2 dt){
    vec3 c=texture2D(colorImage,p).rgb;
    vec3 sum=texture2D(colorImage,p+dt).rgb+texture2D(colorImage,p-dt).rgb;
    dt=vec2(-dt.y,dt.x);
    sum+=texture2D(colorImage,p+dt).rgb+texture2D(colorImage,p-dt).rgb;
    return c*.34+sum*.165;
 }
 void main(){
    vec2 xy=v*2.-1.;
    float rad=dot(xy,xy);
    vec2 pos=.5+.5*xy*(1.+.045*lensMode*(rad-.78));
    float z=depthAt(pos);
    float blur=min(3.6,.17+max(abs(z-focusZ)/focusZ-.115,0.)*7.);
    float rim=smoothstep(.7,1.65,rad)*lensMode;
    vec2 off=pixel*(.48+rim*.48+blur);
    vec3 c=texture2D(colorImage,pos).rgb;
    vec3 d=sampleLens(pos,off);
    vec3 glow=sampleLens(pos,pixel*3.3);
    vec3 scatterDiff=vec3(0.);
    if(diffuseLight>.5){
       vec3 filtered=diffused(transport,pos,z,vec2(0.,1.2071));
       scatterDiff=(filtered-c)*vec3(.64,.495,.341);
    }
    c=mix(c,d,clamp(blur+.34,0.,1.));
    c+=scatterDiff;
    c+=max(vec3(.0),glow-.705)*.271;
    float ao=occlusion(pos,z)*mix(.49,1.,lensMode);
    c*=1.-vec3(.64,.79,.84)*ao;
    c.r=mix(c.r,texture2D(colorImage,pos+xy*pixel*.89).r,rim*.43);
    c.b=mix(c.b,texture2D(colorImage,pos-xy*pixel*.86).b,rim*.44);
    float fall=1.-.158*rad-.089*rad*rad;
    float crop=1.-smoothstep(1.20,1.43,rad);
    c*=mix(1.-.12*rad,fall*crop,lensMode);
    c=clamp((c-.43)*1.045+.43,.0,1.);
    float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy)+floor(clock*15.),vec2(.06711,.00584))));
    c+=.009*(grain-.5);
    gl_FragColor=vec4(max(vec3(.012,.009,.013),c),1.);
 }`})
mesh(outputScene,new T.PlaneGeometry(2,2),outputMaterial)
let inside=false,yaw=0,pitch=0,zoom=1,quality=1
let viewportW=1,viewportH=1,lightingReady=false
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(w<2||h<2)return
 viewportW=w;viewportH=h;cam.aspect=w/h
 cam.updateProjectionMatrix()
 const scale=min(mobile?2.1:1.55,devicePixelRatio*1.12,sqrt((mobile?1140000:2580000)/(w*h)))*quality
 const W=max(2,Math.round(w*scale)),H=max(2,Math.round(h*scale))
 if(canvas.width!==W||canvas.height!==H){
   renderer.setSize(W,H,false)
   surfaceCopy?.dispose()
   surfaceCopy=new T.FramebufferTexture(W,H)
   surfaceCopy.minFilter=surfaceCopy.magFilter=T.LinearFilter
   lens.uSurround.value=null;lens.uFrameSize.value.set(W,H)
   frameBuffer.setSize(W,H)
   screenUniforms.pixel.value.set(1/W,1/H)
 }
 screenUniforms.ratio.value=cam.aspect
}
new ResizeObserver(resize).observe($('view'))
resize()
Promise.all(prepared).then(()=>{lightingReady=true;document.body.classList.add('is-ready')})
 .catch(()=>displayIssue('조직 이미지를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 열어 주세요.'))
let graphicsPaused=false
canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault()
 graphicsPaused=true
 if(typeof cancel==='function')cancel()
 displayIssue('화면이 돌아오면 이어서 진행하세요. 계속 이 화면이 보이면 다른 앱을 닫고 다시 열어 주세요.',true)
})
canvas.addEventListener('webglcontextrestored',()=>{
 if($('startupNotice').dataset.temporary!=='true')return
 resize()
 lastFrameT=0
 graphicsPaused=false
 $('startupNotice').hidden=true
})
let lastFrameT=0
function render(t){
 if(!lightingReady)return
 let outside=!inside
 body.visible=inside;room.visible=outside
 if(outside&&typeof theatreActive==='function'&&!theatreActive())return
 renderer.info.reset()
 const dt=min(.1,(t-lastFrameT)*.001)
 lastFrameT=t
 const d=(inside?10.22:13)*max(1,1.18/(inside?max(.706,cam.aspect):cam.aspect))/(inside?zoom:1)
 const at=V(0,inside?-.31:0,inside?1.1:0)
 if(inside&&typeof focusOffset!=='undefined')at.add(focusOffset)
 if(inside){
   cam.position.set(d*sin(yaw)*cos(pitch),d*sin(pitch),d*cos(yaw)*cos(pitch)).add(at)
   cam.lookAt(at)
   const theta=breathPhase(.001*t)
   followVentilation(t*.001)
   body.position.y=.043*sin(theta)+.015*sin(theta*2)
   body.position.z=.04*cos(theta)
   if(typeof driveSurgery==='function')driveSurgery(t*.001,dt)
 }else{
   cam.position.set(d*.388,-d*.52,d*.789);cam.lookAt(at)
   if(typeof driveTheatre==='function')driveTheatre(t*.001,dt)
 }
 cam.updateMatrixWorld(true)
 lens.uTime.value=t*.001
 lens.uPhase.value=typeof beat==='number'?beat*TAU:t*.0086
 lightCam.position.copy(cam.position)
 if(inside)lightCam.position.add(V(-.55,.46,-.43).applyQuaternion(cam.quaternion))
 else lightCam.position.add(V(-4,4,-1))
 lightCam.lookAt(at)
 lightCam.aspect=max(1,cam.aspect*.84)
 lightCam.fov=inside?64:84
 lightCam.updateProjectionMatrix();lightCam.updateMatrixWorld(true)
 lens.uLamp.value.copy(lightCam.position)
 lens.uDist.value=d
 lens.uLampMatrix.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse)
 screenUniforms.focusZ.value=inside?d-.58:d+.4
 screenUniforms.lensMode.value=inside?1:0
 screenUniforms.clock.value=t*.001
 const twoPass=inside&&typeof steelBodies!=='undefined'&&steelBodies.some(o=>o.visible)
 lightCam.layers.enable(1)
 cam.layers.set(0)
 lens.uReflect.value=0
 lens.uSurround.value=null
 scene.overrideMaterial=depthMat
 renderer.setRenderTarget(shadeBuffer)
 renderer.render(scene,lightCam)
 scene.overrideMaterial=null
 renderer.setRenderTarget(frameBuffer)
 renderer.setClearColor(inside?0x120606:0x08131a)
 renderer.render(scene,cam)
 if(twoPass){
   renderer.copyFramebufferToTexture(offsetZero,surfaceCopy)
   renderer.autoClear=false
   lens.uSurround.value=surfaceCopy;lens.uReflect.value=1
   cam.layers.set(1);cam.layers.enable(2)
   renderer.render(scene,cam)
   cam.layers.set(0);renderer.autoClear=true
 }
 transportLight()
 indirectLight()
 renderer.setRenderTarget(null)
 renderer.render(outputScene,screenCam)
}
function rayFromUV(x,y){
 const k=inside?1+.045*(x*x+y*y-.78):1
 mouse.set(x*k,y*k)
 ray.setFromCamera(mouse,cam)
}
function hit(e){
 let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*2/r.width-1,y=1-(e.clientY-r.top)*2/r.height
 if(abs(x)>1||abs(y)>1||x*x+y*y>1.35)return null
 rayFromUV(x,y)
 return ray.intersectObjects(interactiveMeshes(),false)[0]
}
function projectToView(p){
 const a=p.clone().add(body.position).project(cam)
 let q=1
 if(inside)for(let i=0;i<6;i++)q=1/(1+.045*((a.x*a.x+a.y*a.y)*q*q-.78))
 const r=canvas.getBoundingClientRect()
 return {x:r.x+(1+a.x*q)*r.width*.5,y:r.y+(1-a.y*q)*r.height*.5}
}
