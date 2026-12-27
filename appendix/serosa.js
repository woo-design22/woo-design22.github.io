'use strict'
// Peritoneal detail. All fields below are generated for this game. No patient
// pixels are used. Scale and coverage are art parameters, not clinical cutoffs.
// R: soft deposits and interstitial mottling. G: fine strands. B: flecks.
// A: shallow fluid film and the fine corrugation of a semi-transparent surface.
function surfaceAtlas(){
 const size=512,data=new Uint8Array(size*size*4),seed=prng(83055)
 const randomField=Float32Array.from({length:64*64*4},()=>seed())
 for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i+=4){
    let u=x/size,v=y/size
    const warp=N(u*8+4,v*8+2,8),bend=N(u*8,v*8+5,8)
    u+=warp*.019+.005*N(u*32,v*32,32);v+=bend*.024+.004*N(u*32,v*32+9,32)
    const broad=N(u*4,v*4,4),middle=N(u*16,v*16,16)
    const small=N(u*32,v*32,32),speck=N(u*64,v*64,64),grain=N(u*128,v*128,128)
    const haze=.492+.206*broad+.208*warp+.171*middle+.112*small+.081*speck+.058*grain
    const fibre=bell((N(u*16+2.1,v*32+3,16)+.097*speck+.043*grain)/.119)
    const silk=bell((N(u*32,v*64,32)+.193*small+.082*grain)/.087)
    const thin=bell((N(u*64,v*128,64)+.168*grain)/.124)
    const strands=(fibre*.69+silk*.41+thin*.32)*(.91+.3*middle)
    const a=u*64,b=v*64,ix=floor(a),iy=floor(b)
    const n=(((ix&63)<<6)+(iy&63))*4
    const dx=a-ix-.5+.48*(randomField[n]-.5),dy=b-iy-.5+.47*(randomField[n+1]-.5)
    const spot=bell((dx+.3*dy)/(.071+.134*randomField[n+2]))*bell(dy/(.084+.102*randomField[n+3]))
    const freckle=spot*S(.45,.96,randomField[n+2]+.3*speck+.18*broad)
    const shimmer=.5+.192*small+.239*speck+.184*grain+.08*N(u*256,v*256)
    data[i]=255*sat(haze);data[i+1]=255*sat(strands)
    data[i+2]=255*sat(freckle);data[i+3]=255*sat(shimmer)
 }
 const t=new T.DataTexture(data,size,size)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.generateMipmaps=true;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.needsUpdate=true
 return t
}

// The response of the adjacent wall is seeded on each loop's resting
// geometry. It stays on the same vertices as the bowel moves.
function markPeritoneum(container){
 for(const o of container.children){
   if(!o.isMesh||!['cecum','ileum','bowel','fat','wall'].includes(o.name))continue
   const g=o.geometry,p=g.attributes.position
   const field=new Float32Array(p.count*2)
   for(let i=0;i<p.count;i++){
     const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
     const variability=.15*noise(1.98*x-3.45,y*1.8+z*.63)+.078*noise(x*5,y*3+z)
     const focus=bell((x-2.36)*.69)*bell((y+.289)*.69)*bell((z-.86)*.75)
     const adjacent=bell((x-.39)*.68)*bell((y+1.01)*.79)*bell((z-.97)*.75)
     const fluidContact=bell((x-2.04)*.70)*bell((y+1.66-.2*(x-2))*.99)*bell((z+.08)*1.14)
     field[i*2]=sat((focus+.42*adjacent+.52*fluidContact)*(1.13+variability))
     field[i*2+1]=sat(fluidContact*(1.09+variability))
   }
   g.setAttribute('contactField',new T.BufferAttribute(field,2))
 }
}

const serosalDetailGLSL=`
  uniform sampler2D uDetail;
  uniform vec3 uState;
  uniform float uMargin;
  varying vec2 tissueField;
  // Surface attachment, depth of congestion and coverage are distinct.
  // In particular, aspirating liquid leaves adherent fibrin behind.
  vec3 peritonealFinish(inout vec3 col,inout float coat,inout vec2 slope,
                        vec2 uv,vec4 fold,vec4 grain,float vascular,float layer){
    vec2 shift=vec2(fold.b-.49,grain.b-.5);
    vec2 coord=uv+shift*.056;
    vec4 d=texture2D(uDetail,coord*.94);
    vec4 f=texture2D(uDetail,coord*vec2(2.13,2.37)+vec2(.29,.57));
    float heat=0.,dull=0.,rim=0.,fragile=0.;
    float complexCase=uState.x;
    float blush=clamp(.35*d.r+.24*fold.b+.27*grain.b+.14*f.r,0.,1.);
    float mottled=clamp(.6*d.r+.24*f.r+.09*d.a+.07*f.a,0.,1.);
    float capillaries=clamp(.64*d.g+.5*f.g,0.,1.);
    float pinpoints=max(d.b,.47*f.b);
    float pulp=0.;
    float clearFluid=0.;
    float wisps=0.;
    float web=smoothstep(.18,.79,.52*d.g+.54*f.g);
    if(layer==2.){
       float distal=smoothstep(.15,.61,st.x);
       float ischemia=exp(-sq((st.x-.814+.094*(d.r-.5)+.039*shift.x)/.135));
       float defect=length((st-vec2(.794,.461))/vec2(.039,.083));
       float shoulder=1.-smoothstep(.68,1.99,defect);
       fragile=complexCase*distal*max(shoulder,ischemia*(.58+.55*blush));
       rim=complexCase*(1.-smoothstep(.37,.88,defect));
       heat=distal*(.70+.25*complexCase);
       float islands=smoothstep(.44,.609,mottled+.084*web+.039*shift.y);
       float load=complexCase*smoothstep(.374,.81,st.x);
       pulp=distal*(.095+.943*load)*islands*(1.-rim);
       wisps=(.17+.65*load)*distal*web*smoothstep(.369,.57,mottled);
       clearFluid=.18+load*.54;
       col*=vec3(1.01,1.,1.03);
       col=mix(col,vec3(.592,.149,.138),smoothstep(.491,.664,blush)*distal*.659);
       col=mix(col,mix(vec3(.263,.131,.161),vec3(.509,.358,.256),d.r),
                 sat(fragile*(.63+.26*grain.b+.28*rim)));
       dull=fragile;
    }else if(layer==4.||layer==6.){
       float edge=smoothstep(.39,.97,st.x)*(1.-smoothstep(.15,.81,st.y));
       heat=(.19+.97*complexCase)*edge;
       pulp=complexCase*edge*1.08*smoothstep(.465,.663,mottled+web*.09);
       wisps=(.27+.38*heat)*web;
       clearFluid=.13+.38*heat;
       col=mix(col,vec3(.648,.237,.199),heat*smoothstep(.369,.67,blush)*.63);
       col=mix(col,vec3(.997,.822,.725),.155*capillaries);
    }else if(layer==0.||layer==1.||layer==3.||layer==5.){
       float isFat=layer==1.?1.:0.;
       float band=layer==3.?(kind==2.?tissueField.x:feature.x):0.;
       heat=kind==2.?0.:tissueField.x*(.117+.96*complexCase);
       float fluidRim=kind==2.?0.:tissueField.y*complexCase;
       float adhesions=heat*smoothstep(.452,.694,mottled+.07*web);
       pulp=(adhesions*.93+fluidRim*web*.56)*complexCase;
       wisps=web*(.071+.44*heat+.26*isFat);
       float depthColour=smoothstep(.24,.69,blush);
       float veil=(1.-smoothstep(.19,.58,mottled))*(1.-min(1.,vascular));
       if(isFat>.5){
          col*=mix(vec3(.861,.721,.678),vec3(1.071,1.068,.963),depthColour);
          col=mix(col,vec3(.954,.776,.641),.39*web);
          col=mix(col,vec3(.64,.25,.187),heat*(.324+.27*web));
       }else{
          col*=mix(vec3(.859,.713,.749),vec3(1.061,1.036,1.056),depthColour);
          col=mix(col,vec3(.587,.191,.247),smoothstep(.53,.71,d.r)*.36);
          col=mix(col,vec3(.935,.744,.636),veil*.223);
          col=mix(col,vec3(.579,.144,.133),sat(heat*(.173+.62*blush)));
          col=mix(col,vec3(.894,.651,.55),band*.37);
       }
       clearFluid=fluidRim*(.366+.49*uState.y)+.18*heat;
       if(kind==0.&&tint.g<.70){
          col=mix(col,vec3(.684,.476,.296),fluidRim*(.31+.38*blush));
          pulp+=fluidRim*smoothstep(.48,.68,d.r+.26*web)*.754;
          col=mix(col,vec3(.716,.499,.328),.26*fluidRim*smoothstep(.098,.68,d.g));
       }
    }
    // Localized, dark puncta fade into the membrane rather than sitting on top.
    float petechia=sat((.084+heat*.621+fragile*.39)*pinpoints*1.88);
    col=mix(col,vec3(.355,.056,.083),petechia*.84);
    // Local discoloration follows swollen tissue and spares the wall defect.
    float wash=smoothstep(.34,.712,d.a*.42+.312*f.r+.333*fold.b);
    float stainCover=(.01+.264*heat+.173*fragile)*(1.-rim)*wash;
    col=mix(col,mix(vec3(.532,.093,.123),vec3(.654,.273,.158),f.r),stainCover);
    float irregular=clamp(.38*f.g+.17*d.g+.26*d.a+.48*f.a,0.,1.);
    float deposit=sat((pulp*(.56+.55*irregular)+wisps*.719)*(1.-.95*rim));
    vec3 fibrin=mix(vec3(.691,.508,.292),vec3(1.023,.955,.791),clamp(irregular+.048,0.,1.));
    float fringe=web*smoothstep(.39,.69,mottled)*(.115+.138*heat);
    col=mix(col,fibrin,deposit*.903+fringe*(1.-deposit));
    // Pooling in the lower side of a compressed fold. Coordinates are
    // material-bound, so a retracted wall transports its own discoloration.
    float ecchymosis=smoothstep(.43,.732,.38*d.a+.38*f.r+.36*grain.b);
    float blushStrength=heat*.46+.08*vascular+.26*fragile;
    col=mix(col,vec3(.444,.132,.111),sat(blushStrength*ecchymosis)*(1.-deposit*.91));
    float wet=smoothstep(.353,.694,d.r*.54+d.a*.46);
    coat=clamp(coat*(.77+.36*wet)+.32*clearFluid-.52*deposit-.235*dull,.19,1.);
    slope+=vec2(d.a-.5,f.a-.5)*(.143+.94*deposit+.125*heat);
    slope*=1.+.24*heat-.22*clearFluid;
    return vec3(deposit,clearFluid,wet);
  }
`


// Loose omental borders are projected over the resting surfaces, then
// relaxed into folds. The height approximation is only used for the apron.
function drapeSupport(members){
 const w=180,h=144,size=12,ceiling=new Float32Array(w*h).fill(-2)
 const clampPixel=(x,n)=>max(0,min(n-1.0001,x))
 for(const obj of members){
   if(!obj.isMesh||!['bowel','ileum','cecum','fat','appendix','meso'].includes(obj.name))continue
   const p=obj.geometry.attributes.position
   for(let i=0;i<p.count;i++){
      let x=Math.round(p.getX(i)*size+w*.5),y=Math.round(p.getY(i)*size+h*.5)
      if(x<2||y<2||x>=w-2||y>=h-2)continue
      const z=p.getZ(i)
      for(let k=-1;k<=1;k++)for(let j=-1;j<=1;j++){
         let n=x+k+(y+j)*w
         ceiling[n]=max(ceiling[n],z-.031*(k*k+j*j))
      }
   }
 }
 const temp=ceiling.slice()
 for(let pass=0;pass<6;pass++){
    for(let i=w+1;i<(h-1)*w-1;i++)temp[i]=(4*ceiling[i]+ceiling[i+1]+ceiling[i-1]+ceiling[i-w]+ceiling[i+w])*.125
    ceiling.set(temp)
 }
 function elevation(u,v){
    const x=clampPixel(u*size+w*.5,w-1),y=clampPixel(v*size+h*.5,h-1)
    let a=floor(x),b=floor(y),i=a+b*w
    return mix(mix(ceiling[i],ceiling[i+1],x-a),mix(ceiling[i+w],ceiling[i+w+1],x-a),y-b)
 }
 return elevation
}
function omentalEdges(parent){
 const elevation=drapeSupport(parent.children)
 const gauze=tissueMat(6,[.997,1.003,.91],.816,loopsMap)
 gauze.transparent=true;gauze.forceSinglePass=true;gauze.depthWrite=true
 const fringe=[]
 function drape(points,width,seed,scale=1){
    const n=mobile?39:58,m=mobile?28:38
    const {path,frames}=framePath(points.map(([x,y])=>[x,y,0]),n)
    const l=path.getLength()
    const o=grid(parent,gauze,'fat',n,m,(u,v,i)=>{
       const {p,a}=frames[i],s=u*l,t=v*2-1
       const lobes=noise(seed+u*4.1,t*.43),taper=sqrt(max(.00001,1-sq(u)))
       const env=(.79+.167*sin(6.21*u+seed)+.21*lobes+.094*N(9*u,seed))*taper
       const stretch=.132*noise(v*8,seed)+.12*N(v*3,seed)
       const along=(.152*lobes+stretch)*S(.44,1,u)
       const cross=(t*env+.074*noise(u*6.14+seed,v*1.31))*width
       const x=p.x+a.x*cross+a.y*along,y=p.y+a.y*cross-a.x*along
       const uvX=s*2.68+seed,uvY=cross*3.88+.33*noise(uvX*.46,1.27*t)
       const lob=cells(uvX,uvY)+.53*cells(uvX*2.2-2,uvY*2.21)
       const filaments=sin(13*t+3*noise(seed+u*3,t))
       const air=sat(.54+lobes*.48-.28*filaments+.25*noise(uvX*1.63,uvY*.71))
       const edge=S(.0,.25,1-abs(t))*S(.002,.21,1-u)*S(.0,.27,u)
       const cushion=max(.0,lob+.16)*(.43+.44*air)
       let z=elevation(x,y)+.089+scale*(.03+edge*(.061+.181*cushion+.075*air+.068*lobes))
       z-=.24*(1-S(.0,.15,u))+.043*(1-edge)
       const q=V(x,y,z)
       q.u=.086*seed+s*.233+.031*lobes;q.v=1.12+cross*.38+.061*noise(u*3,v*2)
       q.a=sat(.13+cushion*.86+.25*air);q.b=pow(edge,.43)
       q.ao=(.746+.121*lob+.149*air+.043*filaments)*(.76+.23*edge)
       return q
    })
    o.renderOrder=3
    // Named folds are physical contact surfaces, also for standard raycasts.
    o.userData.fringe=true
    fringe.push(o)
 }
 // The surfaces meet at the lateral edges. The central ileocecal junction
 // remains uncovered so the bowel and appendiceal root can still be examined.
 drape([[-5.52,2.99],[-4.83,2.25],[-4.04,1.82],[-3.75,1.01],[-3.89,.44]],.84,3.73)
 drape([[-5.01,2.68],[-4.25,2.34],[-3.84,2.11],[-3.48,1.59]],.55,7.19)
 drape([[.34,4.08],[1.21,3.57],[1.93,2.83],[2.27,2.19],[2.17,1.74]],.88,5.34)
 drape([[1.64,3.56],[2.19,3.05],[2.84,2.41],[3.51,1.82],[3.98,1.56]],.83,21.36)
 drape([[-3.99,-3.74],[-3.13,-3.19],[-2.79,-2.63],[-2.39,-2.15],[-1.87,-1.96]],.73,11.75)
 drape([[-2.63,-3.23],[-2.04,-2.91],[-1.24,-2.58],[-.64,-2.69]],.58,17.42,.86)
 return fringe
}

// Clusters of fat, serous ridges and adherent material are thin raised
// surfaces, drawn in the parent's coordinates. Each sample stays attached to
// the same triangle even when the sheet is stretched or divided.
const islandMaterials=[]
function islandMaterial(category){
 if(islandMaterials[category])return islandMaterials[category]
 const mat=makeShader(commonLight+`
 uniform sampler2D uDetail,uOmentum;
 uniform float depositKind;
 void main(){
   vec2 uv=texCoord;
   vec4 f=texture2D(uDetail,uv*.534+vec2(.53,.17));
   vec4 b=texture2D(uRelief,uv*.77);
   vec3 eye=normalize(cameraPosition-world),light=normalize(uLamp-world);
   vec3 n=normalView();
   vec3 slope=vec3(b.xy-.5,f.a-.5);
   vec3 moist=normalize(n+slope*(depositKind<.5?.14:.31));
   float radial=feature.x;
   float edge=1.-smoothstep(.54,1.05,radial+.21*(f.r-.48)+.1*(f.a-.52));
   float roughness=f.a*.47+f.r*.27+f.g*.26;
   float visible=shade(2.2);
   float h=max(0.,dot(moist,normalize(eye+light)));
   float sheen=pow(h,545.)*3.38+pow(h,98.)*.42;
   float falloff=clamp(uDist*uDist/(.4+dot(uLamp-world,uLamp-world)),.55,2.46);
   float w=visible*falloff;
   float fresnel=pow(1.-sat(dot(n,eye)),3.1);
   float nl=.31+.69*max(.0,dot(moist,light));
   vec3 pigment;
   float alpha;
   if(depositKind<.5){
      // Raised, clear edges of moisture mainly show the moving lamp.
      vec3 reflected=mix(vec3(.487,.225,.163),vec3(.91,.857,.781),.21+.45*fresnel);
      vec3 c=reflected*nl*(.43+.57*visible)+vec3(.98,.963,.921)*sheen*w;
      gl_FragColor=vec4(clamp(c,0.,1.),edge*sat(.055+.32*fresnel+.93*sheen*w)*feature.z);
      return;
   }
   if(depositKind<1.5){
      pigment=mix(vec3(.645,.486,.257),vec3(.991,.964,.769),sat(.19+.94*roughness+.18*feature.y));
      alpha=.63+.31*smoothstep(.25,.61,roughness);
      alpha*=smoothstep(.19,.67,roughness+(1.-radial)*.28+.34*f.g);
   }else{
      pigment=texture2D(uOmentum,uv*.62).rgb*vec3(1.018,1.044,.933);
      pigment=mix(pigment,vec3(.976,.831,.691),sat(.06+.254*f.g+.17*feature.y));
      pigment*=.95+.17*(f.r-.31);
      alpha=1.;
   }
   vec3 color=pow(pigment,vec3(2.2))*vec3(.89,.736,1.1)*((.14+.86*visible)*nl*falloff+.048);
   color+=vec3(1.,.99,.962)*sheen*w*(.15+.52*f.a);
   color*=.78+.22*edge;
   gl_FragColor=vec4(film(color),sat(edge*alpha*feature.z));
 }`,{depositKind:uni(category)},{transparent:true,depthWrite:false})
 mat.forceSinglePass=true
 islandMaterials[category]=mat
 return mat
}

function surfaceIslands(host,items,category,seed){
 if(!items.length)return
 const rng=prng(seed),n=category===2?16:12,rings=category===2?5:3
 const K=(n*rings+1)*items.length,geom=new T.BufferGeometry()
 for(const [key,num] of [['position',3],['param',2],['uv',2],['tissue',3]]){
   geom.setAttribute(key,new T.BufferAttribute(new Float32Array(K*num),num))
 }
 const {uCount:w,vCount:h}=host.userData
 const refs=new Uint32Array(K*3),blend=new Float32Array(K*3),offsets=new Float32Array(K)
 const idx=[],a=geom.attributes
 let index=0
 for(const [s,t,ru,rv,height,angle,opacity,id] of items){
   const profile=id===undefined?rng:prng(seed+id*5881)
   const base=index,turn=profile()*TAU,fade=profile()
   function sample(r,phase){
     const strand=category===1?.19:.09
     const wav=1+strand*sin(phase*3+turn)+strand*.86*cos(phase*5-turn)+.099*sin(phase*7+1.3*turn)
     const x=cos(phase)*r*wav,y=sin(phase)*r*wav+.117*sin(3.87*x+turn)*r
     const u=s+ru*(cos(angle)*x-sin(angle)*y)
     const v=t+rv*(sin(angle)*x+cos(angle)*y)
     const X=clamp(u,0,1)*w,Y=clamp(v,0,1)*h
     const i=min(w-1,floor(X)),j=min(h-1,floor(Y)),k=i*(h+1)+j,l=k+h+1
     const tx=X-i,ty=Y-j,q=index*3
     if(tx+ty<=1){
        refs[q]=k;refs[q+1]=l;refs[q+2]=k+1
        blend[q]=1-tx-ty;blend[q+1]=tx;blend[q+2]=ty
     }else{
        refs[q]=k+1;refs[q+1]=l;refs[q+2]=l+1
        blend[q]=1-tx;blend[q+1]=1-ty;blend[q+2]=tx+ty-1
     }
     offsets[index]=.0028+height*pow(max(0,1-r*r),.72)*(1+strand*.69*sin(phase*4+turn)*r+.13*noise(8*x+turn,y*5))
     a.uv.setXY(index,.237*turn+x*.108,.291*turn+y*.091)
     a.param.setXY(index,u,v)
     a.tissue.setXYZ(index,r,fade,opacity)
     index++
   }
   sample(0,0)
   for(let m=1;m<=rings;m++){
      const row=index
      for(let j=0;j<n;j++){
        sample(m/rings,j/n*TAU)
        const prev=row+j,next=row+(j+1)%n
        if(m===1)idx.push(base,prev,next)
        else idx.push(prev-n,prev,next,prev-n,next,next-n)
      }
   }
 }
 geom.setIndex(idx)
 const piece=mesh(host,geom,islandMaterial(category),null,'')
 piece.userData.pickable=false;piece.userData.depositKind=category
 piece.layers.set(3);piece.frustumCulled=false
 piece.renderOrder=category===0?8:category===1?6:5
 const mount={piece,refs,blend,offsets,category,points:items.length,stride:rings*n+1,facing:new Int8Array(items.length)}
 if(!host.userData.mounts)host.userData.mounts=[]
 host.userData.mounts.push(mount)
 return mount
}

function poseIslands(host){
 const mounts=host.userData.mounts
 if(!mounts)return
 const a=host.geometry.attributes,n=a.normal.array,p=a.position.array
 for(const {piece,refs,blend,offsets,stride,facing} of mounts){
    const g=piece.geometry,q=g.attributes.position.array
    for(let k=0,j=0;k<offsets.length;k++,j+=3){
      const x=refs[j]*3,y=refs[j+1]*3,z=refs[j+2]*3
      const u=blend[j],v=blend[j+1],w=blend[j+2]
      const id=floor(k/stride)
      if(!facing[id])facing[id]=n[x+2]*u+n[y+2]*v+n[z+2]*w<0?-1:1
      const d=offsets[k]*facing[id]
      for(let l=0;l<3;l++)q[j+l]=(p[x+l]+d*n[x+l])*u+(p[y+l]+d*n[y+l])*v+(p[z+l]+d*n[z+l])*w
    }
    g.attributes.position.needsUpdate=true;g.computeVertexNormals()
 }
}

function seedMargins(fringe){
 for(let [index,leaf] of fringe.entries()){
   const rng=prng(8804+index*61),lobules=[],film=[]
   for(let k=0;k<8;k++){
     const u=.14+rng()*.65,v=.22+.53*rng()
     const size=.69+.6*rng(),dz=.036+.093*rng()
     for(let i=0;i<3;i++){
       const spread=.043*i
       const s=u+spread*(rng()-.5),t=v+.126*i*(rng()-.5)
       lobules.push([s,t,size*(.032+.039*rng()),size*(.057+.074*rng()),dz*(.61+.4*rng()),rng()*3,.79+.21*rng()])
     }
   }
   for(let i=0;i<8;i++)film.push([.19+rng()*.595,.19+.59*rng(),.026,.063,.027,rng(),.8])
   surfaceIslands(leaf,lobules,2,161+index)
   surfaceIslands(leaf,film,0,705+index)
   poseIslands(leaf)
 }
}
function depositsOnAppendix(host,complicated,cutTip){
 const rng=prng(3231+complicated*951),fibrin=[],serum=[]
 const remap=t=>cutTip?(t-rootU)/(1-rootU):t
 const scale=cutTip?1/(1-rootU):1
 for(const [x,y,count,size] of complicated?
      [[.578,.574,7,.66],[.693,.471,13,.8],[.768,.594,12,1.03],[.814,.339,12,.93],[.86,.514,15,.94],[.909,.443,13,.88],[.94,.605,9,.63]]:
      [[.503,.615,5,.45],[.71,.368,3,.54],[.847,.587,6,.55]]){
   for(let k=0;k<count;k++){
     const t=x+.074*(rng()-.5),v=y+.141*(rng()-.5)
     if(complicated&&sq((t-.794)/.05)+sq((v-.461)/.086)<1)continue
     fibrin.push([remap(t),v,scale*size*(.007+.024*rng()),size*(.009+.042*rng()),size*(.005+.031*rng()),rng()*2.8,complicated?.78+.22*rng():.55])
   }
 }
 for(let i=0;i<42;i++){
    const u=.199+.747*rng(),v=.312+.385*rng()
    if(complicated&&sq((u-.794)/.054)+sq((v-.461)/.114)<1)continue
    serum.push([remap(u),v,scale*(.006+.013*rng()),.012+.032*rng(),.005+.014*rng(),rng(),.95])
 }
 surfaceIslands(host,fibrin,1,5207)
 surfaceIslands(host,serum,0,1719)
}
function depositsOnMeso(host,section,complicated){
 const rng=prng(6262),fibrin=[],serum=[],adipose=[]
 const lo=section===1?splitV:0,hi=section===2?splitV:1
 for(let i=0;i<65;i++){
   const s=.12+.821*rng(),v=.05+.72*rng()
   const r=.014+.034*rng(),angle=2.8*rng(),height=.012+.011*rng()
   if(v-r<=lo||v+r>=hi)continue
   serum.push([s,(v-lo)/(hi-lo),r*.67,r/(hi-lo),height,angle,.89,i])
 }
 if(complicated)for(let i=0;i<46;i++){
   const s=.57+.396*rng(),v=.032+.305*rng()
   if(v<lo||v>hi)continue
   fibrin.push([s,(v-lo)/(hi-lo),.013+rng()*.045,(.018+.024*rng())/(hi-lo),.011+.029*rng(),rng()*2.7,.932])
 }
 // Interrupted islands of exposed mesoappendiceal fat. Spare the
 // principal vascular course and split line so both remain inspectable.
 const lipid=prng(7081)
 let id=0
 for(const [u,t,spread] of [[.16,.33,.079],[.294,.794,.107],[.487,.203,.056],[.739,.742,.113],[.86,.329,.07]]){
   for(let j=0;j<12;j++){
      const s=u+spread*(lipid()-.5)*1.72,v=t+.198*(lipid()-.5)
      const size=.51+.673*lipid()
      const ru=size*(.023+.021*lipid()),rv=size*(.035+.038*lipid())
      const dz=size*(.034+.062*lipid()),turn=lipid()*PI,opacity=.59+.33*lipid()
      id++
      if(v-rv<=lo||v+rv>=hi)continue
      adipose.push([s,(v-lo)/(hi-lo),ru,rv/(hi-lo),dz,turn,opacity,id])
   }
 }
 surfaceIslands(host,adipose,2,8107)
 surfaceIslands(host,fibrin,1,4172)
 surfaceIslands(host,serum,0,7759)
}

// Scant, adherent residue follows the hollow as the free fluid is removed.
// Draw below the transparent pool to avoid glints on top of turbid liquid.
function bindRecessFilm(host){
 const rng=prng(92154),spots=[],wet=[]
 for(const [x,y,size,n] of [[-.697,-.621,.872,8],[.13,-.637,1.15,11],[.874,-.159,.824,7],[1.023,.218,1.12,12],[-.926,.118,.65,8],[-.264,.191,.597,4],[.473,.422,.772,6]]){
   for(let j=0;j<n;j++){
      const a=x+.581*(rng()-.5),b=y+.279*(rng()-.5)+.31*(a-x)
      const u=.5+a/7.19,v=.5+b/5.99
      const h=recessHeight(a,b)
      if(h<-.591||h>.172)continue
      const scale=(.46+.92*rng())*size
      spots.push([u,v,scale*(.005+.012*rng()),scale*(.004+.008*rng()),scale*(.011+.031*rng()),.25+1.07*(rng()-.5),.35+.486*rng()])
      wet.push([u+.014*rng(),v+.015*rng(),.012+.017*rng(),.007+.013*rng(),.01+.026*rng(),.26+rng(),.57+.4*rng()])
   }
 }
 const a=surfaceIslands(host,spots,1,17109),b=surfaceIslands(host,wet,0,9117)
 a.piece.renderOrder=-2;b.piece.renderOrder=-1
 poseIslands(host)
 return [a.piece,b.piece]
}
