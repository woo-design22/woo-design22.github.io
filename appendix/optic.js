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
// A CPU WebGL implementation pays for every shaded pixel. Keep DOM controls,
// hit testing, deformations and anatomical geometry at their full resolution.
// Only classify the local backend. Do not retain or export the renderer string.
const cpuRaster=(()=>{
 try{
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  return /swiftshader|llvmpipe|lavapipe|softpipe|software rasterizer|microsoft basic render driver/i.test(gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER))
 }catch{return false}
})()
const maxQuality=cpuRaster?.74:1
const pixelBudget=cpuRaster?119000:mobile?1140000:2580000
const prepared=[]
function loadImage(src){
 const tex=new T.Texture()
 const img=new Image()
 tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
 tex.anisotropy=cpuRaster?1:min(4,renderer.capabilities.getMaxAnisotropy())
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
const frameBuffer=depthTarget(16,16), shadowSize=cpuRaster?320:mobile?768:1280,shadeBuffer=depthTarget(shadowSize,shadowSize)
const lightCam=new T.PerspectiveCamera(72,1,.65,50), depthMat=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
const uni=value=>({value})
let surfaceCopy
const offsetZero=new T.Vector2()
const lens={
  uDetail:uni(surfaceAtlas()),uState:uni(V()),uMargin:uni(0),
  uSurround:uni(null),uReflect:uni(0),uFrameSize:uni(new T.Vector2(1,1)),
  uLamp:uni(V()),uLampMatrix:uni(new T.Matrix4),uDepth:uni(shadeBuffer.depthTexture),
  uRelief:uni(relief),uDist:uni(10),uTime:uni(0),uShadowTexel:uni(1/shadowSize),
  uContact:uni(new T.Vector4(0,0,0,0)),uPhase:uni(0),uDebug:uni(0),uTraction:uni(0),uDark:uni(0),
  uSerosa:uni(maps.serosa),uOmentum:uni(maps.omentum),uInflamed:uni(maps.inflamed)
}
const surfaceVertex=`
  attribute vec2 param;
  attribute float strainField;
  attribute vec2 contactField;
  varying vec2 tissueField;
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
    tissueField=contactField;texCoord=uv;st=param;feature=tissue;loadLevel=strainField;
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
  uniform sampler2D uSerosa,uOmentum,uInflamed,uFlow,uCecalFlow;
  uniform float kind,coating,variation,opacity,uTraction,uDebug;
  uniform vec3 tint;
  uniform vec4 uContact;
  ${serosalDetailGLSL}
  void main(){
    vec3 V=normalize(cameraPosition-world),d=uLamp-world,L=normalize(d);
    vec3 n=normalView();
    vec2 uv=texCoord;
    vec4 fold=texture2D(uRelief,uv*.88+.281);
    vec4 grain=texture2D(uRelief,uv*3.41);
    vec2 slope=fold.rg*2.-1.+(grain.rg*2.-1.)*.52;
    vec3 albedo=vec3(1.);
    float smoothness=coating,ao=feature.z;
    float capillary=0.,vascular=0.,transmission=1.;
    vec2 q=uv+vec2(fold.b-.5,grain.b-.5)*.010;
    if(kind==1.||kind==4.||kind==6.){
      albedo=texture2D(uOmentum,q).rgb;
      // The variations below model thin vascular fascia between lobules.
      vec4 fascia=texture2D(uDetail,uv*.73+vec2(.38,.17));
      float fatHue=smoothstep(.241,.758,.611*fascia.r+.389*fold.b);
      albedo=mix(albedo,vec3(.952,.694,.577),.223+feature.y*.261);
      albedo=mix(albedo,mix(vec3(.869,.498,.334),vec3(.991,.791,.493),fatHue),.216+.122*fascia.a);
      albedo*=vec3(1.021,.966,.935);
      slope*=1.25;
      if(kind==6.){
        vec4 filmMap=texture2D(uDetail,uv*1.27+vec2(.61,.42));
        vec3 channels=texture2D(uFlow,st+.019*(grain.rg-.5)).rgb;
        float threads=smoothstep(.116,.68,filmMap.g+.16*fold.b);
        float lipid=smoothstep(.37,.82,feature.x+.31*(filmMap.r-.5));
        albedo=mix(vec3(.928,.791,.746)+threads*.13,albedo*vec3(1.027,1.08,.927),lipid);
        albedo=mix(albedo,vec3(.501,.191,.123),channels.r*.62);
        albedo=mix(albedo,vec3(.325,.129,.181),channels.b*.53);
        vascular=channels.r+channels.b;
        transmission=sat((.11+.798*lipid+.32*threads+.41*vascular)*feature.y);
        if(transmission<.039)discard;
        smoothness=.81;
      }
      if(kind==4.){
        vec3 vessel=texture2D(uFlow,st+.014*(grain.b-.5)+.005*(fold.rg-.5)).rgb;
        float veil=smoothstep(.19,.68,.69*fold.b+.31*grain.b);
        vessel*=.59+.414*veil+.089*grain.b;
        vessel=mix(vessel,.64*vessel,smoothstep(.13,.33,st.y)*(1.-smoothstep(.321,.46,st.y))*(.9-.62*veil));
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
      vec3 congest=texture2D(uFlow,st+.009*(grain.rg-.5)).rgb;
      float loadV=smoothstep(.116,.35,st.x)*(.713+.24*variation);
      albedo=mix(albedo,vec3(.526,.108,.092),congest.r*.696*loadV);
      albedo=mix(albedo,vec3(.31,.099,.219),congest.b*.69*loadV);
      vascular=congest.r+congest.b;
      float islands=.43*fold.b+.37*grain.b+.2*texture2D(uRelief,q*8.2).b;
      float fibrin=variation*smoothstep(.381,.758,st.x)*smoothstep(.483,.708,islands);
      albedo=mix(albedo,vec3(.91,.712,.52),.173*fibrin);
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
      // Collagen fans out toward the thicker sides of the separating leaves.
      vec4 gauze=texture2D(uDetail,vec2(st.x*.47+.193,st.y*.369-.184)+.016*(grain.rg-.5));
      vec2 a=vec2(st.x+.033*(gauze.r-.5)+.077*(fold.b-.5),st.y);
      float pull=a.x*57.+a.y*(7.8*a.x-4.6)+4.8*gauze.r+8.*fold.b;
      float crosswise=pow(.5+.5*sin(pull+2.8*sin(a.y*4.6)),14.);
      float slant=pow(.5+.5*sin(.641*pull+a.y*19.5+3.6*grain.b),24.);
      float fine=max(.0,.686*gauze.g+.24*slant+.26*crosswise);
      float border=min(min(st.y,1.-st.y),min(st.x,1.-st.x));
      float thick=smoothstep(.332,.773,gauze.r+.093*fine);
      transmission=(.41+.57*smoothstep(.02,.096,border))*sat(.29+.64*thick+.63*fine);
      albedo=texture2D(uSerosa,q+vec2(.268,-.077)).rgb;
      albedo=mix(albedo,vec3(.99,.887,.811),.12+.39*thick+.487*fine);
      albedo*=.904+.129*gauze.a;
      slope=slope*.86+vec2(gauze.a-.5,gauze.g-.42)*.35;
      smoothness=.92;
    }else if(kind==5.){
      albedo=texture2D(uSerosa,q).rgb*vec3(.9,.63,.65);
    }else if(kind==9.){
      // Compressed folded margin. One path through two different substrates.
      vec2 edgeUV=uv*vec2(.91,.164)+vec2(.173*variation,.327);
      vec4 m=texture2D(uDetail,edgeUV+.024*(grain.rg-.5));
      float crown=.5+.5*sin(uv.x*(variation>1.5?37.7:106.81)+1.6*fold.b+2.*m.r);
      float pallor=smoothstep(.27,.732,.18*grain.b+.37*m.r+.16*m.a+.21*crown+.18*m.g);
      vec3 pulp=mix(texture2D(uOmentum,edgeUV).rgb,texture2D(uSerosa,edgeUV).rgb,variation>1.5?.92:.473);
      albedo=mix(pulp*vec3(.864,.675,.751),vec3(.997,.877,.758),pallor*.858);
      float dots=smoothstep(.593,.744,.74*m.a+.389*m.g+.136*m.b+.234*(1.-crown));
      albedo=mix(albedo,vec3(.497,.157,.155),dots*.612);
      if(variation>.5&&variation<1.5){
        float broken=exp(-sq((uv.x-.432+.057*(m.r-.5))/.123))*uState.x;
        albedo=mix(albedo,vec3(.497+.136*uState.z,.083,.08),broken*(.442+.36*m.r+.17*m.a));
      }
      smoothness=.617+.232*m.r;
      slope=.42*slope+vec2(crown-.5,m.g-.37)*.65;
    }else if(kind==10.){
      vec4 meniscus=texture2D(uDetail,uv*.273);
      float red=.77+.134*fold.b-.096*meniscus.r;
      albedo=vec3(red,.066+.024*meniscus.g,.115+.029*grain.b);
      smoothness=.982;
      slope*=.11;
    }else if(kind==7.){
      albedo=vec3(1.);
    }else{
      albedo=texture2D(uSerosa,q).rgb;
      vec3 vessels=texture2D(uFlow,st+.006*vec2(fold.b-.5,grain.b-.5)).rgb;
      capillary=max(0.,albedo.r-albedo.g-.269);
      albedo-=vec3(.13,.41,.34)*capillary;
      albedo=mix(albedo,vec3(.424,.091,.101),vessels.r*.669);
      albedo=mix(albedo,vec3(.309,.132,.259),vessels.b*.586);
      vascular=vessels.r+vessels.b;
      if(kind==3.){
        // Taeniae are part of the wall, not cords suspended on top.
        float band=feature.x;
        albedo=mix(albedo,vec3(.996,.814,.711),band*(.72+.17*grain.b));
        albedo*=1.-.082*feature.y;
      }
    }
    albedo*=tint;
    vec3 wetFinish=vec3(0.);
    if(kind<7.)wetFinish=peritonealFinish(albedo,smoothness,slope,uv,fold,grain,vascular,kind);
    if(kind==4.&&uMargin>.5){
       vec4 s=texture2D(uDetail,uv*2.17+.023*grain.rg);
       float hem=exp(-sq((st.y-.545)/(.029+.049*s.r)));
       albedo=mix(albedo,vec3(.983,.813,.755),hem*.48);
       if(st.y>=.545&&uState.x>.5){
          // Residual staining stays on the retained leaf after haemostasis.
          vec2 a=(st-vec2(.432,.545))/vec2(.119,.086);
          a+=vec2(.43*(s.r-.5),.41*(s.a-.49));
          float edge=length(a)+.51*(s.r-.51)+.3*(grain.b-.52);
          float film=(1.-smoothstep(.28,1.2,edge))*(.716+.21*uState.z);
          albedo=mix(albedo,vec3(.414+.191*uState.z,.089,.095),film);
          wetFinish.z+=film*.427;
          smoothness=mix(smoothness,.958,film);
       }
    }
    if(kind==2.&&st.x<.14){
       // Match the complete scattering inputs of the parent wall on the skirt.
       float z=6.2831853*(st.y-.5);
       float rad=mix(1.18,.57,smoothstep(0.,.084,st.x));
       vec2 cst=vec2(.2844,.3708)+vec2(.056*sin(z),.047*cos(z))*rad;
       vec2 cuv=vec2(.06+(1.96+2.25*sin(-1.570796+min(1.,cst.x/.36)*1.570796))*.182,.04+.78*(cst.y-.20)*2.96);
       vec4 a=texture2D(uRelief,cuv*.88+.281),b=texture2D(uRelief,cuv*3.41);
       vec2 delta=vec2(a.b-.5,b.b-.5);
       vec3 ccol=texture2D(uSerosa,cuv+.010*delta).rgb;
       vec3 cvein=texture2D(uCecalFlow,cst+.006*delta).rgb;
       ccol-=vec3(.13,.41,.34)*max(0.,ccol.r-ccol.g-.269);
       ccol=mix(ccol,vec3(.424,.091,.101),cvein.r*.669);
       ccol=mix(ccol,vec3(.309,.132,.259),cvein.b*.586);
       ccol=mix(ccol,vec3(.996,.814,.711),tissueField.x*(.72+.17*b.b));
       ccol*=vec3(1.,.956,.96)*(1.-.082*tissueField.y);
       vec2 cslope=a.rg*2.-1.+(b.rg*2.-1.)*.52;
       float cGloss=.76,cV=cvein.r+cvein.b;
       vec3 cwet=peritonealFinish(ccol,cGloss,cslope,cuv,a,b,cV,3.);
       float join=1.-smoothstep(.023,.129,st.x+.019*delta.x);
       albedo=mix(albedo,ccol,join);slope=mix(slope,cslope,join);
       smoothness=mix(smoothness,cGloss,join);wetFinish=mix(wetFinish,cwet,join);
       fold=mix(fold,a,join);grain=mix(grain,b,join);vascular=mix(vascular,cV,join);
    }
    albedo=mix(albedo,vec3(.986,.805,.677),.53*loadLevel);
    slope*=1.-.38*loadLevel;
    albedo*=1.+(fold.b-.5)*.11+(grain.b-.5)*.044;
    mat3 tf=tangentFrame(n,world,texCoord);
    // A nonuniform film is carried with each material coordinate. Only
    // its reflected normal changes with small ripples in wet depressions.
    float meniscus=smoothstep(.316,.76,.79*wetFinish.z+.398*wetFinish.y)*(1.-.74*wetFinish.x);
    float lag=4.9*uv.x+3.67*uv.y+fold.b*3.31;
    vec2 ripple=vec2(sin(1.74*uTime+lag+.18*sin(uPhase)),cos(2.56*uTime+.86*lag+grain.b))*.021*meniscus;
    vec3 normal=normalize(n+tf*vec3(slope*(.061+.053*(1.-smoothness))+ripple,0.));
    float relief=albedo.g*.038+vascular*.022+wetFinish.x*.031+wetFinish.z*.0024;
    vec3 v1=dFdx(world),v2=dFdy(world);
    vec3 ax=cross(v2,n),ay=cross(n,v1);
    float det=dot(v1,ax);
    normal=normalize(normal-sign(det)*(dFdx(relief)*ax+dFdy(relief)*ay)*.263/max(1.e-7,abs(det)));
    float raw=dot(n,L);
    float nl=mix(raw,dot(normal,L),.211);
    float visibility=shade(kind==8.?8.2:3.7);
    if(kind==8.)visibility=.37+.63*visibility;
    vec3 lit=mix(vec3(.17,.071,.05),vec3(1.),visibility);
    float r=length(d)/uDist;
    float distanceLight=1./(.051+r*r);
    float front=max(.0,dot(V,n));
    vec3 diffuse=max(vec3(0.),(nl+vec3(.41,.165,.106))/vec3(1.41,1.165,1.106));
    float contour=pow(1.-front,2.8);
    vec3 scatter=vec3(.069,.021,.012)+vec3(.07,.018,.009)*contour;
    // Preserve neutral highlights while limiting the diffuse response.
    // Figure 2b (Kolbinger et al. 2026) was a visual reference for scene
    // averages. These coefficients are not calibrated tissue spectra.
    float fatty=(kind==1.||kind==4.||kind==6.)?1.:0.;
    // Broad haemoglobin-rich and fatty areas respond differently to the lamp.
    // Leave thin fibrin and glare close to neutral. No spectral calibration.
    vec3 fieldTint=mix(vec3(.727,.529,.623),vec3(.842,.671,.83),fatty);
    float nearBed=1.-smoothstep(.6,3.42,length((world-vec3(.9,-.55,1.06))*vec3(.72,.91,.71)));
    float hyperaemia=(kind==2.?smoothstep(.04,.25,st.x):nearBed*.56)*(.28+.72*uState.x);
    fieldTint*=mix(vec3(1.),vec3(1.09,.682,.801),hyperaemia*(1.-wetFinish.x*.7));
    float filmDepth=sat(.33+.39*wetFinish.y+.45*wetFinish.z-.35*wetFinish.x);
    fieldTint*=mix(vec3(1.),vec3(1.08,.979,.866),filmDepth);
    if(kind==8.)fieldTint=vec3(.897,.793,1.468);
    if(kind==7.)fieldTint=vec3(.93,.872,.952);
    float stain=(grain.b-.5)*.53+(fold.b-.5)*.88;
    vec3 rawColor=pow(max(albedo,vec3(.0001)),vec3(2.2));
    vec3 color=rawColor*(diffuse*lit*distanceLight+scatter)*ao*fieldTint;
    color*=1.+vec3(.068,.147,.112)*stain;
    // Scattered red light softens closely spaced creases. The clear wet
    // component is applied afterwards, leaving narrow, isolated glints.
    float smoothLayer=smoothstep(.024,.392,abs(1.-r));
    float through=(.108+.241*smoothLayer+.169*fatty)*(1.-.83*vascular);
    vec3 backscatter=mix(vec3(.332,.048,.041),vec3(.413,.126,.047),fatty);
    color=mix(color,backscatter*ao*distanceLight,through*.733);
    // Local indirect warm fill avoids a dry, binary transition at soft folds.
    float under=1.-smoothstep(.14,.86,raw);
    float indirect=(.13+.53*under)*(.42+.58*visibility);
    color+=rawColor*ao*vec3(.104,.051,.031)*indirect;
    color*=.928+.094*pow(max(.0,front),.83);
    // A second glancing lobe and a narrow wet coat reproduce the endoscope light.
    vec3 H=normalize(L+V);
    float nh=sat(dot(normal,H)), fres=.035+.22*pow(1.-sat(dot(normal,V)),4.);
    float gloss=mix(312.,2170.,smoothness)*(.689+.313*grain.b+.358*wetFinish.z);
    float spec=pow(nh,gloss)*gloss*.278+pow(nh,68.)*1.22;
    vec3 H2=normalize(H+vec3(.022,-.032,.0));
    // A long tail from the film of fluid on the serosal surface.
    float glossWidth=.067+.038*fold.b;
    float w2=glossWidth*glossWidth;
    float d2=1.+nh*nh*(w2-1.);
    spec+=.135*w2/max(.000001,d2*d2);
    spec+=pow(sat(dot(H2,normal)),gloss*1.9)*88.;
    float sheen=spec*fres*smoothness*visibility*max(.0,nl)*distanceLight*1.35;
    // Very fine, isolated highlights remain visible when the main light is oblique.
    vec3 microN=normalize(normal+tf*vec3((texture2D(uRelief,uv*6.45).rg-.5)*.38,0.));
    float pearly=pow(sat(dot(microN,H)),2120.);
    sheen+=pearly*(1.93+wetFinish.y*2.89)*smoothness*distanceLight*visibility;
    sheen*=.481+.723*wetFinish.z+.86*wetFinish.y;
    // A finite ring of illumination in the scope reflects off the moving fluid.
    vec3 oblique=normalize(normal+tf*vec3((grain.rg-.5)*.18,0.));
    vec3 glintAxis=reflect(-V,oblique);
    float ringAngle=length(glintAxis-L);
    float rimLight=exp(-sq((ringAngle-.131)/.049));
    sheen+=rimLight*.534*smoothness*smoothness*visibility*distanceLight*(.33+.63*wetFinish.z+.92*wetFinish.y);
    sheen+=.317*pow(nh,41.)*visibility*fres*distanceLight*smoothness;
    // A few coherent wet streaks in the local tangent plane interrupt the
    // bright film. Projected scope-ring glints separate as the angle changes.
    vec4 filmBands=texture2D(uDetail,vec2(uv.x*2.16,uv.y*5.7)+vec2(.39,-.16)+.089*fold.rg);
    vec2 wisps=(filmBands.ag-.51)*vec2(.098,.146);
    vec3 thickNormal=normalize(normal+tf*vec3(wisps,0.));
    vec3 reflected=reflect(-V,thickNormal);
    float wedge=dot(reflected-L,normalize(tf[0]+.55*tf[1]));
    float arc=exp(-sq((length(reflected-L)-.089)/.038)-sq(wedge/.094));
    float bead=smoothstep(.455,.695,filmBands.a*.65+filmBands.r*.35);
    float pool=(.24+.93*filmDepth)*smoothstep(.19,.77,grain.b+.16*(filmBands.r-.5));
    sheen+=arc*pool*(.52+.68*bead)*visibility*distanceLight;
    float wetPatch=smoothstep(.38,.818,.38*filmDepth+.46*filmBands.a+.331*fold.b);
    sheen*=.078+1.226*wetPatch*wetPatch;
    sheen+=pow(max(.0,nh),3100.)*wetPatch*.63*distanceLight*visibility;
    if(kind==2.)sheen*=.64+.395*wetFinish.y;
    color+=vec3(1.,.976,.936)*sheen;
    color+=.018*contour*vec3(1.,.75,.55)*smoothness;
    float contact=1.-smoothstep(.063,.328,length(world-uContact.xyz));
    color=mix(color,color*vec3(1.142,1.393,1.517),contact*uContact.w);
    vec3 outColor=film(color*1.207);
    outColor=mix(outColor,vec3(.075,.967,.798),uDebug*smoothstep(.01,.57,loadLevel)*.87);
    gl_FragColor=vec4(outColor,opacity*transmission);
  }`
function makeShader(fragment,uniforms={},opt={}){
 const m=new T.ShaderMaterial({uniforms:{...lens,...uniforms},vertexShader:surfaceVertex,fragmentShader:fragment,side:T.DoubleSide,...opt})
 m.defaultAttributeValues={...m.defaultAttributeValues,param:[0,0],contactField:[0,0],tissue:[0,0,1],strainField:[0]}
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
   float d=i==0?.018:(i==1?.061:.129);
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
// Overscan leaves enough source pixels for the edge of the distorted lens.
// Use the same factor for the projection, sampling, labels and hit tests.
// Two 1-pixel targets keep the previous exposure and focus on the GPU.
// Sampling broad areas rather than chasing an isolated glint reduces hunting
// when a steel shaft crosses the center. No framebuffer readback or sensor data.
const meterScene=new T.Scene
let meterIndex=0,meterTime=-1
const meterBuffers=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false}))
const meter={prior:uni(emptyMap),current:uni(frameBuffer.texture),depths:uni(frameBuffer.depthTexture),nominal:uni(8),response:uni(new T.Vector2(1,1))}
mesh(meterScene,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:meter,depthWrite:false,depthTest:false,
 vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D prior,current,depths;
 uniform vec2 response;
 uniform float nominal;
 void main(){
   float luminance=0.,mass=0.,zeta=0.,focusWeight=0.,peaks=0.;
   for(int i=0;i<9;++i)for(int j=0;j<9;++j){
     vec2 xy=(vec2(float(i),float(j))-4.);
     vec2 uv=.5+xy*.087;
     vec3 c=texture2D(current,uv).rgb;
     float l=dot(c,vec3(.213,.715,.072));
     float z=17.6/(55.-texture2D(depths,uv).r*54.68);
     float w=1./(1.+.18*dot(xy,xy));
     float tissue=smoothstep(.03,.304,c.r-c.b);
     luminance+=w*clamp(l,.083,.76);
     mass+=w;
     peaks+=w*smoothstep(.55,.945,l);
     float f=w*w*(.21+.79*tissue);
     zeta+=f*clamp(z/nominal-.89,-.19,.25);
     focusWeight+=f;
   }
   float Y=luminance/mass;
   float brightness=clamp(.5+(.399-Y)*2.48,.17,.85);
   float depth=clamp(.5+(zeta/focusWeight-.041)*2.49,.08,.92);
   vec3 prev=texture2D(prior,vec2(.5)).rgb;
   vec3 now=vec3(brightness,depth,min(1.,peaks/mass*6.2));
   gl_FragColor=vec4(mix(prev,now,vec3(response.x,response.y,response.x)),1.);
 }`
}))
function scopeMeter(t,dt,d){
 if(!inside){meterTime=-1;return}
 let reset=meterTime<0||t<=meterTime||t-meterTime>700
 meterTime=t
 meter.prior.value=meterBuffers[meterIndex].texture
 meter.response.value.set(reset?1:1.-Math.exp(-dt*5.9),reset?1:1.-Math.exp(-dt*3.52))
 meter.nominal.value=d
 meterIndex=1-meterIndex
 renderer.setRenderTarget(meterBuffers[meterIndex])
 renderer.render(meterScene,screenCam)
 screenUniforms.exposureState.value=meterBuffers[meterIndex].texture
}
const scopeOverscan=.957
const scopeApproach=amount=>1.135+.157*S(1.065,2.068,amount)
const screenUniforms={exposureState:uni(emptyMap),scopeDirt:uni(lens.uDetail.value),occlusionState:uni(V()),nearSize:uni(new T.Vector2()),nearImage:uni(nearTarget.texture),transport:uni(null),diffuseLight:uni(0),colorImage:uni(frameBuffer.texture),depthImage:uni(frameBuffer.depthTexture),
  pixel:uni(new T.Vector2()),ratio:uni(1),focusZ:uni(10),lensMode:uni(1),clock:uni(0),quality:uni(1)}
const outputMaterial=new T.ShaderMaterial({uniforms:screenUniforms,depthWrite:false,depthTest:false,
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 v;
 uniform sampler2D colorImage,depthImage,transport,nearImage,scopeDirt,exposureState;
 uniform vec3 occlusionState;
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
 // An optical obstruction is bound to the lens plane, never the anatomy.
 // Channel x: condensate. y: local smudge. z: camera temporarily unavailable.
 vec3 lensFilm(vec3 direct,vec2 xy,vec2 pos){
    vec2 lensXY=xy*vec2(min(ratio,1.82),max(1.,1./ratio));
    vec2 uv=lensXY*.375+vec2(.423,.623);
    vec4 m=texture2D(scopeDirt,uv);
    vec4 salt=texture2D(scopeDirt,uv*4.42+.28);
    vec2 a=lensXY+vec2(.067,-.071)+.123*(m.ra-.48);
    float fog=occlusionState.x;
    float smear=occlusionState.y;
    vec2 local=a-vec2(.039,.069);
    float stain=1.-smoothstep(.15,.52,length(local*vec2(1.11,1.53))+.132*(salt.r-.5));
    float mist=fog*clamp(.28+.65*m.r+.27*salt.a+.28*exp(-dot(a,a)*5.)-.45*smoothstep(.42,1.2,length(a)),.0,1.);
    float film=clamp(mist+smear*(.064+.92*stain),0.,1.);
    // Irregular microlenses with a bright rim and refracted interior.
    vec2 grad=vec2(0.);
    float lensDrop=0.,sparkle=0.;
    for(int layer=0;layer<2;layer++){
       float size=layer==0?4.39:17.4;
       vec2 shifted=mat2(.9135,.4068,-.4068,.9135)*lensXY;
       vec2 cell=shifted*size+vec2(.73,.54)+.143*vec2(sin(shifted.y*9.132),cos(shifted.x*14.133));
       vec2 id=floor(cell);
       vec4 hsh=fract(id.xyxy*vec4(.11369,.1031,.1099,.1237)+vec4(.83,.19,.341,.451));
       hsh+=dot(hsh,hsh.wzxy+33.33);
       vec4 rn=fract((hsh.xxyz+hsh.yzzw)*hsh.zywx);
       float radius=.018+.187*rn.a*rn.a+.055*rn.r;
       vec2 within=(fract(cell)-.5+.499*(rn.rg-.5))*vec2(.94+.25*rn.a,.83+.182*rn.g);
       float dist=length(within)/radius;
       float power=smoothstep(.31,.74,rn.b)*(layer==0?.849:.454);
       float hit=(1.-smoothstep(.74,1.,dist))*power;
       grad+=within*hit*(layer==0?1.:.34);
       lensDrop+=hit;
       sparkle+=power*exp(-pow(abs(dist-.81)*7.,2.))*(.047+.61*smoothstep(.008,.139,within.y-.74*within.x));
       sparkle+=hit*exp(-dot(within+vec2(.038,-.046),within+vec2(.038,-.046))*2300.);
    }
    vec2 offset=(grad*.185+.015*(m.rg-.47))*film;
    offset.x/=ratio;
    vec2 dt=(.0019+.0157*film)*vec2(1./ratio,1.);
    vec2 center=pos+offset;
    vec3 haze=vec3(0.);
    for(int j=0;j<12;j++){
       float k=float(j),phi=2.39996*k;
       haze+=texture2D(colorImage,center+dt*sqrt(k*.175+.016)*vec2(cos(phi),sin(phi))).rgb;
    }
    haze/=12.;
    vec3 clearDrop=texture2D(colorImage,center+offset).rgb;
    vec3 soft=mix(haze,clearDrop,.65*lensDrop);
    vec3 scattered=mix(soft,vec3(.803,.797,.77),fog*mist*(.38+.18*m.a+.096*salt.r));
    scattered=mix(scattered,vec3(.314,.079,.062)+.28*soft,smear*stain*(.58+.33*m.g));
    vec3 value=mix(direct,scattered,smoothstep(.017,.853,film));
    return value+vec3(1.,.968,.914)*sparkle*film*(.51+.43*dot(haze,vec3(.32,.51,.17)));
 }
 vec3 aperture(vec2 p,vec2 stepSize,vec3 center,float seed){
    // A disk, sampled in display pixels. Keep film grain static within a frame.
    // The old four diagonal taps produced double contours on the jaws.
    float angle=seed*6.283185;
    vec2 base=vec2(cos(angle),sin(angle));
    vec3 color=center*1.39;
    float den=1.39;
    for(int i=0;i<12;i++){
       float k=(float(i)+.39)/12.;
       vec2 tap=base*sqrt(k)*stepSize;
       float w=1.-k*.37;
       color+=texture2D(colorImage,p+tap).rgb*w;
       den+=w;
       base=mat2(-.73737,.67549,-.67549,-.73737)*base;
    }
    return color/den;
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
    vec2 pos=.5+.5*xy*(1.+.045*lensMode*(rad-.78))*mix(1.,${scopeOverscan},lensMode);
    float z=depthAt(pos);
    vec3 meterValue=mix(vec3(.5,.5,0.),texture2D(exposureState,vec2(.5)).rgb,lensMode);
    float focus=focusZ*(1.+.315*(meterValue.g-.5));
    float focalOffset=abs(z-focus)/max(.65*focus,z);
    float blur=min(7.98,.191+max(focalOffset-.039,0.)*20.67);
    float rim=smoothstep(.63,1.64,rad)*lensMode;
    vec2 off=pixel*(.996+rim*1.598+blur)*clamp(.00124/pixel.y,.78,1.82);
    vec3 c=texture2D(colorImage,pos).rgb;
    float seed=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));
    vec3 d=lensMode>.5?aperture(pos,off,c,seed):sampleLens(pos,pixel*.88);
    vec3 glow=sampleLens(pos,pixel*3.3);
    vec3 scatterDiff=vec3(0.);
    if(diffuseLight>.5){
       vec3 filtered=diffused(transport,pos,z,vec2(0.,1.2071));
       scatterDiff=(filtered-c)*vec3(.673,.462,.396)*(1.-.653*smoothstep(.51,.871,c.g));
    }
    c=mix(c,d,clamp(blur+.477,.0,1.));
    c+=scatterDiff;
    c+=max(vec3(.0),glow-.638)*.27;
    float ao=occlusion(pos,z)*mix(.49,1.,lensMode);
    c*=1.-vec3(.64,.79,.84)*ao;
    c.r=mix(c.r,texture2D(colorImage,pos+xy*pixel*.89).r,rim*.43);
    c.b=mix(c.b,texture2D(colorImage,pos-xy*pixel*.86).b,rim*.44);
    if(lensMode>.5&&occlusionState.x+occlusionState.y>.001)c=lensFilm(c,xy,pos);
    if(occlusionState.z>.001)c*=1.-smoothstep(.0,.86,occlusionState.z*(1.+rad*.77));
    if(lensMode>.5){
       // Edge falloff, residual internal reflection and diffusion in depth.
       // Keep the same optical axis for hit testing. Do not warp the mesh.
       float h=clamp(.026+.127*rim+.147*smoothstep(.046,.349,focalOffset),.0,.37);
       vec2 flareVec=vec2(.5)-pos;
       vec3 aura=sampleLens(pos+flareVec*.015,vec2(.005/ratio,.003));
       vec3 coat=texture2D(scopeDirt,xy*vec2(.29*ratio,.29)+vec2(.41,.63)).rgb;
       float nearSide=1.-smoothstep(.626,.977,z/focus);
       float haze=.053+.149*rim+.176*coat.r+.537*abs(z-focus)/focus;
       vec3 scatter=mix(aura,vec3(.58,.19,.167),.58);
       c=mix(c,glow,clamp(h+.023,0.,.197));
       c=mix(c,scatter,min(.313,haze*.57));
       float gain=1.+.435*(meterValue.r-.5);
       float flood=meterValue.b*(.18+.59*rim);
       c=mix(c,vec3(.782,.427,.359),flood*.148);
       c*=gain;
       c+=nearSide*vec3(.016,.025,.029);
       c.b+=.014*coat.r;
       c.r+=.012*coat.g;
       c*=mix(vec3(.987,.967,1.016),vec3(1.047,1.029,.952),smoothstep(-.723,.781,xy.x+.391*xy.y));
       float y=dot(c,vec3(.213,.715,.072));
       float peak=smoothstep(.528,.781,y);
       float under=1.-smoothstep(.07,.35,y);
       float light=1.004-.067*dot(xy-vec2(.13,.12),xy-vec2(.13,.12));
       vec3 response=mix(vec3(1.002,.977,.927),vec3(1.,1.,1.),peak);
       c=c*response*light+vec3(.014,.016,.013)*under;
       c+=vec3(.137,.139,.134)*peak;
    }
    float fall=1.-.158*rad-.077*rad*rad;
    float crop=1.-smoothstep(1.20,1.43,rad);
    c*=mix(1.-.12*rad,fall*crop,lensMode);
    c=clamp((c-.43)*mix(1.045,.996,lensMode)+.43,.0,1.);
    c+=lensMode*vec3(.018,.012,.021)*(1.-smoothstep(.016,.267,c.g));
    float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy)+floor(clock*15.),vec2(.06711,.00584))));
    c+=.009*(grain-.5);
    gl_FragColor=vec4(max(vec3(.012,.009,.013),c),1.);
 }`})
mesh(outputScene,new T.PlaneGeometry(2,2),outputMaterial)
let inside=false,yaw=0,pitch=0,zoom=1,quality=maxQuality
let viewportW=1,viewportH=1,lightingReady=false
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(w<2||h<2)return
 viewportW=w;viewportH=h;cam.aspect=w/h
 cam.updateProjectionMatrix()
 const scale=min(mobile?2.1:1.55,devicePixelRatio*1.12,sqrt(pixelBudget/(w*h)))*quality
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
 const scale=inside?scopeOverscan:1
 if(cam.zoom!==scale){cam.zoom=scale;cam.updateProjectionMatrix()}
 let d=(inside?10.22:13)*max(1,1.18/(inside?max(.706,cam.aspect):cam.aspect))/(inside?zoom:1)
 const at=V(0,inside?-.31:0,inside?1.1:0)
 if(inside&&typeof focusOffset!=='undefined')at.add(focusOffset)
 if(inside){
   const plain=freeMotion||revision
   const closeUp=plain?1:scopeApproach(zoom)
   d=d/closeUp+scopePose(t*.001,dt,at)
   cam.position.set(d*sin(yaw)*cos(pitch),d*sin(pitch),d*cos(yaw)*cos(pitch)).add(at)
   cam.lookAt(at)
   cam.rotateZ(scopeDrive.roll)
   const theta=ventilationSignal(.001*t)
   followVentilation(t*.001)
   body.position.y=.067*sin(theta)+.021*sin(theta*2-.49)
   body.position.z=.074*cos(theta-.42)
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
 if(inside)cam.layers.enable(3)
 lens.uReflect.value=0
 lens.uSurround.value=null
 scene.overrideMaterial=depthMat
 renderer.setRenderTarget(shadeBuffer)
 // The thin folds attenuate transmitted light through their material;
 // exclude them only while drawing the opaque shadow map. Their normal
 // pick layer stays consistent with the rest of the peritoneum.
 for(const leaf of apronMargins)leaf.layers.set(3)
 try{renderer.render(scene,lightCam)}
 finally{
   for(const leaf of apronMargins)leaf.layers.set(0)
   scene.overrideMaterial=null
 }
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
 scopeMeter(t,dt,d)
 renderer.setRenderTarget(null)
 renderer.render(outputScene,screenCam)
}
function rayFromUV(x,y){
 const k=inside?scopeOverscan*(1+.045*(x*x+y*y-.78)):1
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
 if(inside){a.x/=scopeOverscan;a.y/=scopeOverscan}
 let q=1
 if(inside)for(let i=0;i<6;i++)q=1/(1+.045*((a.x*a.x+a.y*a.y)*q*q-.78))
 const r=canvas.getBoundingClientRect()
 return {x:r.x+(1+a.x*q)*r.width*.5,y:r.y+(1-a.y*q)*r.height*.5}
}
