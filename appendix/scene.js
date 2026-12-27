'use strict'
// Geometry is expressed in material coordinates. Each deformable sheet preserves
// its own UVs across breathing, traction, retraction and removal.
const field=group(body),dynamic=group(body),staples=group(body)

let variant=0,lift=0,divided=false,cut=false,removed=false,bleed=false,fluid=false
let appendix,spot,base,grip,foldTarget,primarySheet,bleedingPoint
const tau=TAU
function interactiveMeshes(){
 let all=[]
 for(let node of [field,dynamic,staples,areolar])node.traverseVisible(m=>{if(m.isMesh&&m.name&&m.userData.pickable!==false)all.push(m)})
 return all
}
function grid(parent,material,name,uCount,vCount,point,ring=false,reverse=false){
 const g=new T.BufferGeometry(),n=(uCount+1)*(vCount+1)
 for(let [key,count] of Object.entries({position:3,tissue:3,param:2,uv:2})){
   g.setAttribute(key,new T.BufferAttribute(new Float32Array(n*count),count))
 }
 let indices=new (n<65535?Uint16Array:Uint32Array)(uCount*vCount*6)
 for(let i=0,k=0;i<uCount;i++)for(let j=0;j<vCount;j++){
   let a=i*(vCount+1)+j,b=a+vCount+1
   if(!reverse){indices[k++]=a;indices[k++]=b;indices[k++]=a+1;indices[k++]=a+1;indices[k++]=b;indices[k++]=b+1}
   else{indices[k++]=a;indices[k++]=a+1;indices[k++]=b;indices[k++]=a+1;indices[k++]=b+1;indices[k++]=b}
 }
 g.setIndex(new T.BufferAttribute(indices,1))
 const obj=mesh(parent,g,material,null,name)
 obj.userData.uCount=uCount;obj.userData.vCount=vCount;obj.userData.ring=ring;obj.userData.reverse=reverse
 if(point)writeSurface(obj,point,true)
 return obj
}
function finishSurface(obj){
 const g=obj.geometry,{uCount,vCount,ring}=obj.userData
 g.attributes.position.needsUpdate=true
 if(g.attributes.normal&&obj.userData.fast){
   const n=g.attributes.normal.array,p=g.attributes.position.array,stride=(vCount+1)*3
   const sign=obj.userData.reverse?-1:1
   let minX=100,minY=100,minZ=100,maxX=-100,maxY=-100,maxZ=-100
   for(let i=0,k=0;i<=uCount;i++)for(let j=0;j<=vCount;j++,k+=3){
      let a=i===0?k:k-stride,b=i===uCount?k:k+stride
      let c=j===0?ring?k+stride-6:k:k-3,d=j===vCount?ring?k-stride+6:k:k+3
      let x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
      let u=p[d]-p[c],v=p[d+1]-p[c+1],w=p[d+2]-p[c+2]
      let X=y*w-z*v,Y=z*u-x*w,Z=x*v-y*u
      let l=sign/sqrt(max(1e-20,X*X+Y*Y+Z*Z))
      n[k]=X*l;n[k+1]=Y*l;n[k+2]=Z*l
      minX=min(minX,p[k]);minY=min(minY,p[k+1]);minZ=min(minZ,p[k+2])
      maxX=max(maxX,p[k]);maxY=max(maxY,p[k+1]);maxZ=max(maxZ,p[k+2])
   }
   g.attributes.normal.needsUpdate=true
   let q=g.boundingSphere
   q.center.set((minX+maxX)*.5,(minY+maxY)*.5,(minZ+maxZ)*.5)
   q.radius=.5*sqrt(sq(maxX-minX)+sq(maxY-minY)+sq(maxZ-minZ))+.0001
   return
 }
 g.computeVertexNormals()
 let n=g.attributes.normal
 if(ring)for(let i=0;i<=uCount;i++){
   const j=i*(vCount+1),k=j+vCount
   let x=n.getX(j)+n.getX(k),y=n.getY(j)+n.getY(k),z=n.getZ(j)+n.getZ(k),l=Math.hypot(x,y,z)||1
   n.setXYZ(j,x/l,y/l,z/l);n.setXYZ(k,x/l,y/l,z/l)
 }
 g.computeBoundingSphere()
}
function writeSurface(m,fn,init=false){
 let {uCount,vCount}=m.userData,g=m.geometry,a=g.attributes
 for(let i=0,k=0;i<=uCount;i++)for(let j=0;j<=vCount;j++,k++){
   let s=i/uCount,t=j/vCount
   let p=fn(s,t,i,j,k)
   a.position.setXYZ(k,p.x,p.y,p.z)
   if(init){a.param.setXY(k,p.s??s,p.t??t);a.uv.setXY(k,p.u??s,p.v??t)}
   a.tissue.setXYZ(k,p.a??0,p.b??0,p.ao??1)
 }
 a.tissue.needsUpdate=true;finishSurface(m)
}
function pickPoint(obj,u,v){
 let {uCount,vCount}=obj.userData
 u=sat(u)*uCount;v=sat(v)*vCount
 let i=min(uCount-1,floor(u)),j=min(vCount-1,floor(v)),a=i*(vCount+1)+j,b=a+vCount+1
 const P=k=>V().fromBufferAttribute(obj.geometry.attributes.position,k)
 return P(a).lerp(P(a+1),v-j).lerp(P(b).lerp(P(b+1),v-j),u-i)
}
// Continuous curves follow the sheet. Red and blue represent density of
// subsurface branches, green marks the surrounding connective tissue.
function network(type){
 const canvas=document.createElement('canvas'),W=1024,H=768
 canvas.width=W;canvas.height=H
 const c=canvas.getContext('2d'),rng=prng(32051+type*136)
 c.fillStyle='#000';c.fillRect(0,0,W,H);c.lineCap='round';c.lineJoin='round'
 function paint(arr,diameter,channel,weight=1,end=.18){
   const path=new T.CatmullRomCurve3(arr.map(p=>V(p[0]*W,p[1]*H,0)))
   const pts=path.getPoints(64)
   for(let [s,opacity,color] of [[4,.13,'#f67b26'],[1.86,.26*weight,channel],[1,.65*weight,channel],[.62,weight,channel]]){
     c.strokeStyle=color;c.globalAlpha=opacity
     for(let k=0;k<64;k+=4){
       c.beginPath();c.moveTo(pts[k].x,pts[k].y)
       for(let l=1;l<=4;l++)c.lineTo(pts[k+l].x,pts[k+l].y)
       c.lineWidth=diameter*(1-k/64*(1-end))*s;c.stroke()
     }
   }
   c.globalAlpha=1
 }
 function fork(x,y,ang,len,w,col,d){
   let pts=[[x,y]],children=[]
   for(let k=1;k<=9;k++){
     ang+=(rng()-.51)*.5;x+=len/9*cos(ang);y+=len/9*sin(ang);pts.push([x,y])
     if(d>0&&(k===3||k===6))children.push([x,y,ang+(rng()<.5?-1:1)*(.5+rng()*.66),len*(.32+rng()*.32),w*.52,col,d-1])
   }
   paint(pts,w,col,.68)
   for(let ch of children)fork(...ch)
 }
 if(type===2){
   // The main branch descends from the ileal mesentery, then follows
   // the free edge toward the tip. Small branches enter the wall.
   let trunk=[[.39,1.06],[.401,.81],[.441,.62],[.43,.47],[.52,.33],[.63,.263],[.767,.164],[.82,.12],[.973,.022]]
   paint(trunk.map(([x,y],i)=>[x+.05*(1-i/11),y+.04*i/10]),17,'#0000ff',.93,.20)
   paint(trunk,16,'#ff0000',1,.24)
   // Vary branch spacing, thickness and direction while keeping the trunk.
   // Only the colored map actually drawn on the fold is used by veinAt().
   const sprays=[[.43,.454,-.18,-.034,8.1],[.461,.393,-.115,-.021,5.23],
     [.536,.315,-.061,-.044,6.5],[.571,.293,-.046,.042,3.14],
     [.644,.252,.022,.033,5.71],[.717,.198,.019,-.031,2.49],[.805,.131,.051,.026,3.92]]
   for(const [x,y,dx,w,r] of sprays){
      const track=[[x,y],[x+dx*.29+.5*w,.816*y],[x+.82*dx+.31*w,.64*y],
       [x+dx+.9*w,.41*y],[x+dx+.67*w,.266*y],[x+dx+.744*w+.009*rng(),-.006]]
      paint(track,r,'#ff0000',.69+rng()*.29)
      if(r>5)paint(track.map(([a,b],i)=>[a-.012-.004*sin(1.8*i),b+.004]),r*.74,'#1400dc',.588)
      let [a,b]=track[2]
      fork(a,b,-.37-2.29*rng(),.046+.11*rng(),1.71+.68*rng(),'#ff0000',2)
      if(r>5)fork(x,y,-1.42-1.3*rng(),.12,2.68,'#1600ce',2)
   }
   paint([[.409,.68],[.3,.52],[.22,.38],[.17,.06]],9,'#0000ff',.95)
   paint([[.415,.64],[.33,.46],[.23,.23],[.192,.05]],8,'#ff0000')
   fork(.54,.59,.3,.284,4,'#ff0000',2)
 }else if(type===4){
   // Branching fat-pad vessels in a separate UV field from the colon.
   for(const [x,y,theta,extent,r] of [[.12,-.055,1.32,.512,7.2],[.46,-.039,1.59,.43,8.2],[.79,-.036,1.34,.476,6.6]]){
      fork(x,y,theta,extent,r,'#ee0000',4)
      fork(x+.014,y,theta+.086,extent*.91,r*.77,'#0100da',3)
   }
   for(let j=0;j<16;j++)fork(.031+rng()*.91,rng()*.41,1.46+.68*(rng()-.5),.213+.171*rng(),2.13+rng()*1.59,j%3?'#ff0000':'#0000ff',3)
 }else if(type===3){
   const trunk=[[.07,.71],[.21,.684],[.343,.659],[.439,.67],[.59,.641],[.706,.669],[.828,.624],[.938,.606]]
   paint(trunk,7.26,'#cc1300',.87)
   paint(trunk.map(([x,y],i)=>[x+.002,y-.023-.012*sin(i*2.37)]),5.2,'#1200e3',.59)
   for(let i=0;i<14;i++){
     let s=.173+i*.056
     fork(s,.641+.043*rng(),-1.408+(rng()-.5)*1.29,.179+rng()*.198,2.32+3.17*rng(),i%4?'#ff0000':'#0000f4',3)
     if(i%3===0)fork(s,.29,1.3+(rng()-.5)*1.08,.18,1.62,'#ee0000',2)
   }
 }else{
   for(let i=0;i<(type===0?20:11);i++){
     let x=(i+.4+rng()*.31)/(type===0?20:11)
     let side=i%2, a=side?-1.5:1.5
     fork(x,side?.81:.182,a+(rng()-.5)*.83,.21+rng()*.24,1.9+rng()*4.6,(i%3)?'#ff0000':'#0000ff',3)
   }
 }
 // Uneven, paired subserosal branches enter from the mesenteric side.
 // The extra branches are absent on the mesoappendix picking map.
 if(type===0||type===1){
    for(let zone=0;zone<(type?5:8);zone++){
       let x=(zone+.07+.82*rng())/(type?5:8),y=rng()>.5?.731:.269
       let dir=y>.5?-1:1,pts=[[x,y]],dx=.05*(rng()-.5)
       for(let i=1;i<=14;i++){
          x+=dx*.52+(rng()-.5)*.012
          y+=dir*(.009+.012*rng())
          dx=dx*.77+(rng()-.5)*.018
          pts.push([x,y])
          if(i%3===1)fork(x,y,dir*1.55+(i%2?-1:1)*(.54+rng()*.72),.047+.122*rng(),1.83+rng()*2.08,i%3&&zone%2?'#0000ff':'#ff0000',2)
       }
       paint(pts,4.3+3.4*rng(),'#2200cb',.68,.092)
       if(zone%3)paint(pts.map(([a,b],i)=>[a+.004+.002*sin(i*.61+zone),b-.002]),3.3+1.6*rng(),'#f40600',.74,.15)
    }
 }
 const map=new T.CanvasTexture(canvas)
 map.flipY=false;map.anisotropy=2
 map.userData.samples=type===2?c.getImageData(0,0,W,H).data:null
 return map
}
const loopsMap=network(0),colonMap=network(1),arteryMap=network(2)
lens.uCecalFlow=uni(colonMap)
const ileumMat=tissueMat(0,[1,.978,.994],.89,loopsMap)
const colon=tissueMat(3,[1,.956,.96],.76,colonMap)
const gut=tissueMat(0,[.935,.892,.913],.78,loopsMap)
const fat=tissueMat(1,[1,.99,.94],.71,colonMap)
const red=tissueMat(2,[1,.982,.97],.89,network(3))
const meso=tissueMat(4,[1,.97,.94],.79,arteryMap)
const floorMat=tissueMat(5,[.88,.91,.89],.5)
const defectWall=tissueMat(7,[.52,.293,.191],.43)
const dark=tissueMat(7,[.28,.107,.105],.43)
const pool=tissueMat(7,[.928,.733,.409],.99)
const vein=tissueMat(10,[.832,.99,.949],.97)
// Swept elliptical sections with a parallel orientation on the abdominal plane.
function framePath(nodes,count){
 const path=new T.CatmullRomCurve3(nodes.map(p=>Array.isArray(p)?V(...p):p))
 let frames=[]
 for(let i=0;i<=count;i++){
   let k=path.getTangentAt(i/count),a=V(-k.y,k.x,0).normalize(),b=k.clone().cross(a).normalize()
   frames.push({p:path.getPointAt(i/count),a,b})
 }
 return {path,frames}
}
function serpentine(nodes,r,name,seed,mat=gut){
 let n=name==='ileum'?(mobile?134:172):(mobile?88:104),m=name==='ileum'?54:(mobile?41:46)
 let {path,frames}=framePath(nodes,n)
 let l=path.getLength()
 let o=grid(field,mat,name,n,m,(u,v,i)=>{
   let h=(v-.5)*TAU,co=cos(h),si=sin(h),s=u*l
   let {p,a,b}=frames[i]
   let d=(typeof r==='function'?r(u):r)
   let m0=seed+s*.74, Q=noise(m0,si*1.32+co)
   let f=noise(s*3.7+seed,co*1.3-si*1.14)
   let roll=.035*sin(s*4.38+si*1.97+2.1*N(seed,s*1.07))
   const crinkle=sin(6.11*s+2.18*si+1.37*noise(s*1.36+seed,si*1.24+co))
   const tight=pow(.5+.5*crinkle,4.7)*S(-.32,.33,N(s*1.12+seed,si*2+co))
   const buckle=.047*sin(2.46*s+si*3.08+seed)*S(.21,.91,co)
   const flatten=.079*si*si*sin(1.41*s+seed+.99*Q)
   let e=1+.116*Q+.033*f+roll+.066*cos(h*2+.59*sin(s*1.11))+buckle-.087*tight+flatten
   let q=p.clone().addScaledVector(a,d*si*e).addScaledVector(b,d*co*e*(.88+.06*N(seed,s*.65)))
   q.u=s/(5.18+sin(seed*4.3)*1.3)+seed*.22
   q.v=(v-.5)*1.31+.55+.022*Q+.11*sin(seed)
   q.ao=.47+.49*S(-.14,.9,co)+.095*Q+.65*roll-.154*tight
   return q
 },true)
 o.path=path;return o
}
// The blind pole and haustra share a continuous surface. The pale bands are
// shaped and shaded on the wall itself and actually meet at the appendiceal root.
function makeCecum(){
 const n=164,m=144
 return grid(field,colon,'cecum',n,m,(u,v)=>{
   let a=(v-.5)*TAU
   let phi=-PI/2+min(1,u/.36)*PI/2
   let h=.06+sin(phi)*2.25+max(0,u-.36)*10
   let rad=cos(phi)*(2.011-.19*S(1.2,3.89,h))
   let ca=cos(a),sa=sin(a)
   let x0=-3.139-.153*h+.092*sin(1.5*h),z0=.091+.169*sin(1.55*h-.5)
   let rootH=-.665,delta=h-rootH,rootA=-.81
   let r0=mix(rootA,-.09,S(0,2.48,delta))+.035*sin(h*4.4)
   let d0=abs(a-r0)*rad
   let top=bell(d0/.179)*S(-.18,.15,delta)
   let d1=abs(h-(-.69-1.22*sin(clamp((a+.81)*1.07,0,PI/2))))
   let bottom=bell(d1/.117)*S(-.88,-.70,a)*(1.-S(1.49,1.85,a))
   let back=bell((a-1.81+.081*sin(h*2))/.09)
   let band=max(top,bottom,back)
   let ripple=h+.196*sin(a*3+1.11*h)+.098*sin(2.22*a-h)+.143*N(a,h*.92)
   let haustra=pow(.5+.5*cos(4.74*ripple+.41),2.75)*S(-1.03,.8,h)
   let und=1+.058*sin(a*3+.6*h)+.065*noise(1.64*h+18,sa*3.3+ca*1.6)
   let tiny=.026*noise(h*5.54+11.2,sa*7.44+ca*4.3)+.011*noise(h*12+6,sa*15+ca*9.4)
   let local=bell((a-rootA)/.22)*bell(delta/.487)
   let R=rad*(und+tiny-.148*haustra*(1-.78*band)-.027*band)+.25*local
   let p=V(x0-sa*R,h+.077*sa*cos(h*2)+.042*noise(ca*5,sa*3+h*1.46),z0+ca*R*.93)
   p.u=.06+(h+1.9)*.182;p.v=.04+.78*(v-.20)*2.96
   p.a=band;p.b=haustra
   p.ao=.59+.4*S(-.37,1.06,ca)+.035*und-.11*haustra
   return p
 },true)
}
const posterior=grid(field,floorMat,'wall',93,82,(u,v)=>{
 let x=(u-.5)*27,y=(v-.5)*22,h=noise(x*.87,y*.86)
 let p=V(x,y,-2.61+.029*x*x+.031*y*y+.39*h+.06*noise(x*3.2,y*3.1))
 p.u=x*.15;p.v=y*.15;p.ao=.68+.23*h;return p
})
const cecum=makeCecum()
const ileum=serpentine([[-2.24,.68,-.19],[-1.34,.997,.09],[.135,1.657,.28],[1.93,1.84,.6],[3.7,1.17,.622],[4.22,.045,.43],[5.46,-.47,.54],[7.39,1.4,.46],[10,2.3,.07]],t=>.86+.099*sin(14*t),'ileum',10.67,ileumMat)
serpentine([[6.9,-4,-.84],[6.35,-2,-.28],[4.19,-1.85,-.05],[2.77,-3.13,.15],[.78,-4.07,.38],[-1.45,-3.46,.01],[-3.51,-3.69,-.04],[-6,-5,.25]],1.14,'bowel',2.77)
serpentine([[8,5,.8],[6.23,4.9,.42],[4.48,3.03,.36],[2.35,3.53,.09],[.86,4.11,-.03],[-.99,3.85,-.6],[-2.45,2.14,-.74]],1.086,'bowel',7.86)
serpentine([[8,-2,-2],[5.1,-.18,-1.64],[2.166,.08,-1.53],[.11,-1.25,-1.32],[-1.63,-2.24,-1.18],[-4.75,-2.55,-1.33]],.85,'bowel',14.8)
serpentine([[-2,8,.5],[.4,6,-.21],[3.6,6.14,-.35],[5.94,6.22,-.28],[8,4,-.4]],1.33,'bowel',4.1)


// Subserosal fat arranged in folded lobules under one continuous surface.
function cells(x,y){
 const X=floor(x),Y=floor(y)
 let a=9,b=9
 for(let u=X-1;u<=X+1;u++)for(let v=Y-1;v<=Y+1;v++){
   let R=sq(x-u-.5-.43*noiseLut[((u&255)<<8)+(v&255)])+sq(y-v-.5-.42*noiseLut[(((u+89)&255)<<8)+((v-21)&255)])
   if(R<a){b=a;a=R}else if(R<b)b=R
 }
 const k=sqrt(b)-sqrt(a)
 return (1.-.67*a-.57*bell(k/.192))*.67
}
function folds(x,y,s){
 const a=x+.147*noise(2.2*x+s,3.1*y),b=y+.141*noise(2*y,1.4*x+s)
 const cell=cells(a*1.56+s,b*1.05)
 return .18*cell+.116*cells(a*3.28,b*3.035+s)+.246*noise(a*1.14+s,b*.77)+.055*noise(x*7.8,y*6.89+s)
}
function adipose(nodes,r,seed,aspect){
 const n=mobile?126:157,m=mobile?64:82,{frames,path}=framePath(nodes,n)
 let l=path.getLength()
 return grid(field,fat,'fat',n,m,(u,v,i)=>{
    const {p,a,b}=frames[i],s=l*u,t=(v-.5)*TAU,ca=cos(t),sa=sin(t)
    let taper=S(0,.12,u)*(1-S(.89,1,u)),R=(typeof r==='function'?r(u):r)
    let x=s,y=(sa+.37*ca)*R
    let f=folds(x,y,seed)
    let rad=(R*(.94+.14*sin(s*1.4+1)+.21*noise(s*.79+seed,sa*1.42))+f*1.58)*sqrt(taper)
    let pt=p.clone().addScaledVector(a,sa*rad).addScaledVector(b,ca*rad*aspect)
    pt.u=s/4.8+.01*seed;pt.v=(v-.5)*1.53+.43+.035*f
    pt.ao=.60+.29*S(-.31,.9,ca)+.73*f;pt.b=sat(.41-f*2.3)
    return pt
 },true)
}
adipose([[-6.66,-4.56,.15],[-5.38,-2.94,.38],[-5.44,-.53,.73],[-5.24,1.16,1.12],[-4.86,3.42,1.12],[-4.22,5.55,1.83],[-5.04,7,2.06]],t=>.81+.22*cos(21*t),13.88,.8)
adipose([[-3,5.87,.33],[-1.37,3.95,1.11],[1.4,3.85,1.33],[3.56,3.8,1.48],[5.64,2.45,1.53],[7.49,2.44,.92]],u=>.81+.26*sin(u*13+1),3.68,.69)
adipose([[-7,-5,.04],[-4.67,-3.46,.52],[-2.78,-2.76,.5],[-1.54,-2.65,-.19],[-.48,-2.67,-.598],[.79,-3.08,-1.56]],.72,18,.73)
adipose([[.35,1.36,-.57],[1.17,.29,-.57],[2.85,.24,-.37],[3.71,-1.09,-.45],[4.92,-1.18,-.59],[6.7,-1.39,-.44]],.845,2.9,.79)


// Deformation rig: the root is tethered to the cecum. The free part turns
// caudally out of the field and rises toward the viewer as it is retracted.
// Precomputed rest and tension states keep the membrane and vessels registered.
const rootU=.125,splitV=.545
let mainRig=[],stump,distalFlap,proximalFlap
let clampPressure=0,spread=0,grasp={s:.746,t:.317},lastLift=-1,gripOffset=0,lastSide=0
let currentTopology='',fluidSurface,clipApplied
let desiredLift=0,desiredSide=0,pressDepth=0
const root=V(-1.192,-.706,1.433)
function corePath(v,l){
 const nodes=v?[
   [-1.953,-.636,.914],[-1.192,-.706,1.433],[-.477,-.811,1.51],
   [.207,-1.04,1.44],[.948,-1.003,1.29],[1.658,-.803,1.215],
   [2.179,-.415,1.075],[2.49,.05,.877],[2.532,.537,.682]
 ]:[
   [-1.953,-.636,.914],[-1.192,-.706,1.433],[-.477,-.856,1.493],
   [.252,-1.164,1.274],[.984,-1.379,1.066],[1.727,-1.467,.996],
   [2.36,-1.302,.877],[2.878,-.917,.799],[3.057,-.467,.674]
 ]
 const tense=v?[
   [-1.953,-.636,.914],[-1.192,-.706,1.433],[-.55,-1.05,1.5795],
   [.003,-1.512,1.751],[.61,-1.944,1.982],[1.312,-2.124,2.13],
   [1.993,-2.018,1.988],[2.474,-1.687,1.664],[2.629,-1.246,1.341]
 ]:[
   [-1.953,-.636,.914],[-1.192,-.706,1.433],[-.568,-1.133,1.604],
   [-.005,-1.681,1.813],[.646,-2.14,2.014],[1.35,-2.365,2.087],
   [2.058,-2.348,1.915],[2.594,-2.046,1.614],[2.886,-1.644,1.202]
 ]
 return new T.CatmullRomCurve3(nodes.map((p,i)=>V(...p).lerp(V(...tense[i]),l)))
}
function basis(path,t){
 const p=path.getPoint(t),k=path.getTangent(t)
 const a=V(-k.y,k.x,0).normalize(),b=k.clone().cross(a).normalize()
 return {a,b,p,k}
}
function rootRadius(t){
 return (.225+.099*S(.099,.389,t)+.035*sin(11*t+2.97)+.061*S(.768,.853,t)+variant*(.066*S(.36,.69,t)+.023))
        *sqrt(max(.0006,1-sq(S(.902,1,t))))
}
function buildRing(path,t,part){
 let {a,b,p,k}=basis(path,t)
 let end=part===1?S(rootU-.081,rootU,t):part===2?1-S(rootU,rootU+.087,t):0
 let r=rootRadius(t)
 if(t<.092&&part!==2){
   // A skirt sampled on the actual cecal surface blends into the root.
   const tip=buildRing(path,.092,part)
   return v=>{
     const h=(v-.5)*TAU,c=cos(h),s=sin(h)
     const at=r=>pickPoint(cecum,.2844+.056*r*s,.3708+.047*r*c)
     let a=at(1.18),b=at(.57),d=tip(v),e=d.clone().addScaledVector(path.getTangent(.092),-.204)
     a.z-=.073;b.z+=.047
     let h0=t/.092,g=1-h0
     let out=a.multiplyScalar(g*g*g).addScaledVector(b,3*g*g*h0).addScaledVector(e,3*g*h0*h0).addScaledVector(d,h0*h0*h0)
     out.s=t;out.t=v;out.u=.041+.913*t;out.v=d.v
     out.a=0;out.b=0;out.ao=.973-.101*bell((h0-.68)/.14)
     return out
   }
 }
 if(part===2){
   p.x+=.318*end+.093;p.y-=.242*end+.066;p.z+=.125*end
   let h=S(.22,.146,t)
   a.lerp(V(0,1,0),h).normalize()
   b.lerp(V(0,0,1),h).normalize()
 }
 if(part===1){p.x-=end*.046;a.lerp(V(0,1,0),end);b.lerp(V(0,0,1),end)}
 return (v)=>{
    const h=TAU*(v-.5),c=cos(h),s=sin(h)
    const focal=variant?sq((t-.794)/.033)+sq((v-.461)/.066):400
    const defect=exp(-.94*focal)
    const irr=(.067*noise(17*t+2.33,s*2.33+c*2.7)+.027*noise(42*t+13,c*5.37+s*4.6)+.012*N(83*t-s*1.2,c*9-s*6))*(1+(.49+.36*variant)*S(.267,.758,t))
    const wrinkle=.046*sin(32*t+1.76*c+.46*sin(h*3))
    let radial=r*(1.+irr+wrinkle-.4*defect+.068*bell((focal-1.9)/1.5))
    let q=p.clone().addScaledVector(a,s*radial*(1+.17*end))
      .addScaledVector(b,c*radial*(1-.839*end))
    q.u=.041+.913*t;q.v=.256+.537*(v-.5)+variant*.442+.084*sin(t*4.86)
    q.s=t;q.t=v
    q.a=S(.073,.288,t)*(.87+.13*sin(7.14*t))
    q.b=variant?sat(.55*bell((t-.81)/.11)+.83*defect+.15*noise(36*t,s*3)):0
    q.ao=(.72+.3*S(-.66,.82,c))*(1-defect*.87)*(.88+.13*S(.014,.158,t))*(1+.56*irr)
    return q
 }
}
function buildRig(parent,name,m,n,k,sample,ring=false,reverse=false){
 const mesh=grid(parent,m,name,n,k,null,ring,reverse)
 const size=(n+1)*(k+1),a=mesh.geometry.attributes
 let rest=new Float32Array(size*3),delta=new Float32Array(size*3),weight=new Float32Array(size),pinch=new Float32Array(size)
 for(let i=0,z=0;i<=n;i++){
   let row=sample(i/n)
   for(let j=0;j<=k;j++,z++){
     let v=j/k,[p,q,w,f]=row(v)
     a.position.setXYZ(z,p.x,p.y,p.z)
     a.param.setXY(z,p.s,p.t);a.uv.setXY(z,p.u,p.v)
     a.tissue.setXYZ(z,p.a??0,p.b??0,p.ao??1)
     rest[z*3]=p.x;rest[z*3+1]=p.y;rest[z*3+2]=p.z
     delta[z*3]=q.x-p.x;delta[z*3+1]=q.y-p.y;delta[z*3+2]=q.z-p.z
     weight[z]=w;pinch[z]=f
   }
 }
 // Smooth sub-grid peaks from irregular folds. Keep the junction and
 // the section cut fixed. Use identical weights on rest and motion fields
 // to avoid a change in the attachment correspondence during traction.
 if(name==='meso'){
   const stride=3*(k+1)
   for(const src of [rest,delta]){
     const cache=new Float32Array(src.length)
     for(let pass=0;pass<4;pass++){
       cache.set(src)
       for(let i=0;i<=n;i++)for(let j=1;j<k;j++){
          const b=i*stride+3*j,edge=1-S(0,.29,min(i/n,1-i/n))
          const fac=(.088+.086*edge)*S(.011,.082,abs(j/k-splitV))
          for(let c=b;c<b+3;c++){
            const origin=cache[c]
            const u=cache[i?c-stride:c]+cache[i<n?c+stride:c]-2*origin
            const v=cache[c-3]+cache[c+3]-2*origin
            src[c]=origin+fac*(u+v)
          }
       }
     }
   }
   a.position.array.set(rest)
 }
 mesh.userData.fast=true
 mainRig.push({mesh,rest,delta,weight,pinch})
 return mesh
}
function makeVermiform(parent,part=0){
 const p=corePath(variant,0),q=corePath(variant,1)
 const t0=part===2?rootU:0,t1=part===1?rootU:1
 const shell=buildRig(parent,part===1?'stump':'appendix',red,part===1?24:132,50,u=>{
    let t=mix(t0,t1,u)
    const a=buildRing(p,t,part),b=buildRing(q,t,part)
    return v=>[a(v),b(v),S(.16,.57,t)*(.65+.35*bell((t-.58)/.29)),bell((t-rootU)/.061)*cos(TAU*(v-.5))]
 },true)
 const attr=shell.geometry.attributes,region=new Float32Array(attr.param.count*2)
 for(let i=0;i<attr.param.count;i++){
    const t=attr.param.getX(i),v=attr.param.getY(i)
    if(t>=.155||part===2)continue
    const h=TAU*(v-.5),r=mix(1.18,.57,S(0,.084,t))
    const p=.2844+.056*sin(h)*r,q=.3708+.047*cos(h)*r
    const j=Math.round(p*cecum.userData.uCount)*(cecum.userData.vCount+1)+Math.round(q*cecum.userData.vCount)
    let raw=cecum.geometry.attributes.tissue
    region[2*i]=raw.getX(j);region[2*i+1]=raw.getY(j)
    attr.tissue.setZ(i,mix(raw.getZ(j),attr.tissue.getZ(i),S(.016,.097,t)))
 }
 shell.geometry.setAttribute('contactField',new T.BufferAttribute(region,2))
 if(part!==1)depositsOnAppendix(shell,variant,part===2)
 return shell
}
function membrane(path,s,t,l,part){
 // S runs root to tip, T runs from appendix to the terminal-ileum mesentery.
 let arc=.194+.656*s, joint=path.getPoint(arc)
 const rootEnd=V(-1.151+1.937*s,1.19+.44*s,-.19+.147*sin(PI*s))
 const h=t*(.84+.16*t)
 const bow=sin(PI*t)
 let q=joint.clone().lerp(rootEnd,h)
 let wave=noise(3.27*s+2,t*2.2), crease=noise(17*s+4,t*3.17)
 let lobe=folds(s*3.18,t*2.73,12.08)
 q.x+=bow*(-.084-.39*sq(2*s-1)*(2*s-1)+.072*wave-.119*l*(1.-s))
 q.y+=bow*(.195*s-.248*(1.-s)+.081*wave+.05*crease+.398*l*(.5-s))
 q.z+=bow*(.47+.168*wave+.099*crease+.57*lobe-.082*l)+.038*wave
 q.z+=.089*S(.44,.65,s)*bow
 const boundary=(1-S(0,.102,min(s,1-s)))
 q.x+=.121*boundary*bow*sin(t*15+wave*2)+.04*wave
 q.z-=boundary*(.232+.038*crease)
 // Fat lobules flatten near the fixed attachment. A thin uneven edge
 // continues the curved silhouette into the areolar bridge.
 const slack=.47+.53*(1.-l)
 let gather=noise(s*9.21+.37*t+8.61,t*6.69+.53*wave)
 let tuck=sin((s*27.-t*9.2)+3.4*wave+2.18*crease)
 q.x+=boundary*bow*(.029*tuck+.078*gather)+bow*slack*.063*gather
 q.y+=bow*(.049*tuck+.083*gather)*slack
 q.z+=bow*(.54*lobe+slack*(.081*gather+.024*tuck))
 q.y+=.12*sin(s*12.4+.2)*bow
 if(!part){
   // As the fold is tensioned it straightens across the loaded jaw span.
   let f=bell((t-splitV)/.207)*l
   q.x=mix(q.x,-.876+2.122*s+.032*wave,f*.91)
   q.y=mix(q.y,-.352+.093*s+.054*wave+.024*crease+.053*variant,f*.879)
   q.z=mix(q.z,1.43+.293*s+.137*wave+.159*lobe,f*.86)
 }
 if(!part){
    const slip=(1.-S(.006,.275,s))*S(.09,.49,t)*(1.-.82*l)
    q.x=mix(q.x,-.824+.47*s+.189*sin(PI*t)+.022*crease,slip*.82)
    q.z-=slip*(.17+.11*sin(t*3.197))
    q.x+=.21*slip*S(.27,.59,t)
    q.z-=.32*slip*S(.43,.73,t)
    q.y-=slip*.065*cos(5.83*t)
    q.x+=.03*wave*sin(2.*PI*t)
 }
 // Fold along a narrow vascular pedicle; crimp at the sealed surface.
 if(part){
   const h=part===1?(1-t)/(1-splitV):t/splitV
   const left=part===1
   const destY=left?.06+.208*s-.075*sin(PI*s):-.723-.566*s-.136*sin(PI*s)
   const destZ=left?1.159+.067*sin(5.72*s):1.68+.34*sin(PI*s*.76)-.19*s*s
   const end=V(mix(left?-.735:-.732,left?1.111:1.65,s),destY+.041*crease,destZ+.024*wave)
   q=(left?rootEnd:joint).clone().lerp(end,h)
   q.z+=sin(PI*h)*((left?.295:.179)+.059*crease+.42*lobe)-.163*boundary
   q.y+=.064*wave*sin(PI*h)
   q.x+=.046*wave+.104*sin(s*4+1)*sin(PI*h)
   const outside=1-S(.002,.149,min(s,1-s))
   if(left){
     q.x+=.123*outside*(1-2*s)*(1.-h*h)-.108*sin(PI*s)*h
     q.y+=.084*outside*(1.-h)+.05*bell((s-.81)/.23)
     q.z+=.087*sin(PI*s)-.098*outside-.044*noise(s*14,t*9)
     q.z+=.066*bell((s-.36)/.147)*sin(h*PI)
   }else{
     const fold=S(.35,.72,s)
     q.y+=fold*h*(.37-.08*variant)
     q.z+=fold*(.143+.054*variant)*S(.01,.59,h)
     q.x-=.092*outside*(1-h)*s
   }
   if(!left&&cut){q.x+=.093+.117*bell(s/.216);q.y-=.066+.096*bell(s/.26)}
 }
 q.s=s;q.t=t
 q.u=.083+.68*s+.28*t+.024*gather+.011*wave
 q.v=.036+.6*t-.21*s+.018*gather+.025*wave
 q.a=.64*wave+.45*crease;q.b=sat(.31-.56*lobe)
 q.ao=.83+.174*lobe+.094*wave-.25*S(.63,1,t)-.105*(1-S(0,.173,t))
 return q
}
function makeMeso(parent,part=0){
 const path0=corePath(variant,0),path1=corePath(variant,1)
 let lo=part===1?splitV:0,hi=part===2?splitV:1
 const obj=buildRig(parent,part===1?'line':part===2?'flap':'meso',meso,96,part?35:68,s=>v=>{
   let t=mix(lo,hi,v)
   let a=membrane(path0,s,t,0,part),b=membrane(path1,s,t,1,part)
   return [a,b,S(.08,.59,s)*(1.-S(.15,.75,t)),bell((t-splitV)/.16)]
 })
 depositsOnMeso(obj,part,variant)
 return obj
}
function poseTissue(force=false){
 const squeeze=pressDepth
 if(!force&&abs(lift-lastLift)+abs(lastSide-gripOffset)+abs(clampPressure-squeeze)<.0005)return
 lastLift=lift;lastSide=gripOffset;clampPressure=squeeze
 for(let rig of mainRig){
   let {mesh,rest,delta,weight,pinch}=rig,a=mesh.geometry.attributes.position.array
   let press=mesh===primarySheet?squeeze*.014:mesh===appendix&&divided?squeeze*.038:0
   for(let i=0,j=0;i<weight.length;i++,j+=3){
      let w=weight[i]
      a[j]=rest[j]+lift*delta[j]+w*gripOffset
      a[j+1]=rest[j+1]+lift*delta[j+1]+abs(gripOffset)*w*.21
      a[j+2]=rest[j+2]+lift*delta[j+2]-press*pinch[i]
   }
   if(model?.active||mesh.geometry.attributes.strainField)model?.deform(rig)
   livingWall(rig)
   applyClosure(rig,squeeze)
   finishSurface(mesh)
   if(mesh===stump||mesh===appendix&&!cut)matchBase(mesh)
   poseIslands(mesh)
 }
 if(!removed){
   grip=pickPoint(divided?distalFlap:primarySheet,grasp.s,divided?grasp.t/splitV:grasp.t)
   if(primarySheet)foldTarget=pickPoint(primarySheet,.449,splitV)
   if(defectRim)placeDefect()
 }
 if(hems.length)updateHems()
 anteriorWall()
}
function matchBase(obj){
 const {uCount,vCount}=obj.userData
 const attr=obj.geometry.attributes,vals=attr.normal
 let n=cecum.geometry.attributes.normal
 for(let t=0;t<=vCount;t++){
    let a=(t/vCount-.5)*TAU,h=(.2844+.056*1.1*sin(a))*cecum.userData.uCount
    let x=(.3708+.047*1.1*cos(a))*cecum.userData.vCount
    let j=Math.round(h)*(cecum.userData.vCount+1)+Math.round(x),nr=V().fromBufferAttribute(n,j)
    for(let i=0;i<=uCount;i++){
       let k=i*(vCount+1)+t,u=attr.param.getX(k)
       if(u>.063)break
       let q=V().fromBufferAttribute(vals,k).lerp(nr,1-S(.025,.091,u)).normalize()
       vals.setXYZ(k,q.x,q.y,q.z)
    }
 }
 vals.needsUpdate=true
}
function veinAt(obj,bary){
 const arr=arteryMap.userData.samples
 if(!arr||obj!==primarySheet)return false
 let n=(min(1023,max(0,floor(bary.x*1024)))+min(767,max(0,floor(bary.y*768)))*1024)*4
 return max(arr[n],arr[n+2])>83
}
function paramAt(hit){
 const o=hit.object,a=o.geometry.attributes.param,f=hit.face
 if(!a||!f)return new T.Vector2()
 const p=o.worldToLocal(hit.point.clone()),A=o.geometry.attributes.position
 let w=T.Triangle.getBarycoord(p,V().fromBufferAttribute(A,f.a),V().fromBufferAttribute(A,f.b),V().fromBufferAttribute(A,f.c),V())
 if(!w)return new T.Vector2()
 return new T.Vector2(...['getX','getY'].map(k=>a[k](f.a)*w.x+a[k](f.b)*w.y+a[k](f.c)*w.z))
}
let defectRim=null
function makeDefect(){
 const rim=defectWall
 let g=group(dynamic)
 const n=56,k=12
 grid(g,rim,'hole',n,k,(u,v)=>{
   let angle=u*TAU, r=.9+.16*sin(angle*3)+.113*sin(angle*7+.3)+.048*sin(angle*13)
   let size=mix(.53,1.21,v)*r
   let p=V(.165*size*cos(angle),.099*size*sin(angle),-.038-.062*v+.041*sin(PI*v)+.017*sin(13*angle+v))
   p.ao=.51+.29*v;return p
 },false,true)
 ball(g,dark,[0,0,-.061],[.119,.081,.027],'hole')
 return g
}
function placeDefect(){
 let t=(.794-(cut?rootU:0))/(cut?1-rootU:1)
 let v=pickPoint(appendix,t,.461)
 let a=pickPoint(appendix,t-.025,.462),b=pickPoint(appendix,t+.025,.462)
 let c=pickPoint(appendix,t,.396),d=pickPoint(appendix,t,.53)
 let n=b.clone().sub(a).cross(d.sub(c)).normalize()
 if(n.z<0)n.negate()
 defectRim.position.copy(v).addScaledVector(n,.1)
 defectRim.quaternion.setFromUnitVectors(V(0,0,1),n)
}
const poolCenter=V(2.025,-1.59,-.065)
const baseWall=tissueMat(0,[.84,.64,.598],.86,colonMap)
function recessHeight(x,y){
 let k=Math.hypot(x*.761,(y-.276*x)*1.267)
 k+=.136*noise(x*1.81,y*1.39)+.048*noise(x*3.24,y*5.56)
 let n=noise(2*x+6,y*2)
 let trough=-.571+.595*S(.236,1.164,k)
 let h=trough+.183*n+.067*noise(x*4.43,y*3.83)+.099*bell((k-1.106)/.219)+.014*N(14*x,8*y)
 h-=2.8*S(1.077,2.81,k)
 return h
}
const floorPatch=grid(field,baseWall,'wall',112,96,(u,v)=>{
 let x=(u-.5)*7.19,y=(v-.5)*5.99
 let q=V(x+poolCenter.x,y+poolCenter.y,recessHeight(x,y))
 q.ao=.72+.157*noise(2*x+6,y*2);q.u=.56+.891*u;q.v=.1+.736*v
 return q
})
const apronMargins=omentalEdges(field)
seedMargins(apronMargins)
markPeritoneum(field)
const residualFilm=bindRecessFilm(floorPatch)
const liquidMaterial=makeShader(commonLight+`
 uniform sampler2D uDetail;
 uniform float amount,drawDown;
 uniform vec2 outlet;
 void main(){
   vec3 n=normalView(),v=normalize(cameraPosition-world),l=normalize(uLamp-world);
   // Film depth follows the local recess. A moving glint runs round the meniscus.
   vec2 p=texCoord-.5;
   vec2 rel=p-outlet;
   float dist=length(rel);
   float phase=sin(67.*dist+uTime*19.);
   p+=drawDown*(.11*rel+.064*vec2(rel.y,-rel.x))*(.46+.53*phase);
   vec4 a=texture2D(uRelief,p*1.48+vec2(.0018,-.0013)*uTime);
   vec4 b=texture2D(uDetail,p*.91+.065*vec2(a.rg-.5));
   vec4 e=texture2D(uDetail,p*vec2(1.63,1.42)+.052*(b.rg-.5));
   float h=feature.x;
   float depth=smoothstep(-.008,.27,h);
   float edge=exp(-sq((h-.039)/.055));
   vec2 swirl=drawDown*rel/max(.01,dist)*(.21*phase+.13)*exp(-6.*dist);
   vec3 wave=normalize(n+vec3((a.xy-.5)*(.075+.141*edge)+(b.ra-.5)*.078+swirl,0.));
   float vis=shade(2.7);
   float particles=sat(b.g*.57+.5*e.b+.54*smoothstep(.569,.769,e.r));
   float suspension=smoothstep(.17,.87,.55*b.r+.24*e.r+.27*a.b);
   vec3 base=mix(vec3(.553,.318,.189),vec3(.941,.803,.542),suspension);
   base=mix(base,vec3(.932,.842,.655),particles*.69);
   base=mix(vec3(.585,.268,.182),base,.55+.45*depth);
   vec3 H=normalize(l+v);
   float nh=sat(dot(wave,H));
   float s=pow(nh,856.);
   float glint=pow(sat(dot(wave,normalize(H+vec3(-.122,.094,.0)))),1107.);
   float fres=pow(1.-sat(dot(wave,v)),3.);
   float dist2=dot(uLamp-world,uLamp-world);
   vec3 c=pow(base,vec3(2.2))*(.245+vis*.95*uDist*uDist/dist2);
   c*=vec3(.888,.708,.971);
   float sparkle=s*5.9+.26*pow(nh,64.)+glint*3.2+fres*.43;
   c+=vis*sparkle*vec3(1.,.972,.961);
   float rim=(.148+.459*b.a)*edge*(.61+.38*e.a);
   c+=rim*vec3(.421,.347,.214);
   float alpha=(.168+.681*depth+.22*edge+.12*particles)*amount+.83*sparkle*amount;
   gl_FragColor=vec4(film(c),sat(alpha)*(1.-smoothstep(.81,.949,st.x)));
 }`,{amount:uni(.936),drawDown:uni(0),outlet:uni(new T.Vector2())},{transparent:true,depthWrite:false})
liquidMaterial.forceSinglePass=true
const airMaterial=makeShader(commonLight+`
 void main(){
   vec3 n=normalView(),v=normalize(cameraPosition-world),l=normalize(uLamp-world);
   float h=sat(dot(n,normalize(l+v)));
   float glint=pow(h,121.)+pow(sat(dot(n,normalize(l+v+vec3(.56,-.51,0.)))),172.);
   float rim=pow(1.-sat(dot(v,n)),.73);
   vec3 color=mix(vec3(.516,.293,.201),vec3(.952,.844,.629),smoothstep(.36,.884,rim));
   gl_FragColor=vec4(mix(color,vec3(1.,.986,.966),sat(3.6*glint)),sat(.06+.54*rim+2.09*glint));
 }`,{},{transparent:true,depthWrite:false})
airMaterial.forceSinglePass=true
function liquidHeight(x,y){
 const d=-.01-recessHeight(x,y)
 return -.014+.008*noise(x*4,y*2)+.048*bell((d-.025)/.065)
}
function makeFluid(){
 const p=group(staples)
 liquidMaterial.uniforms.amount.value=.936;liquidMaterial.uniforms.drawDown.value=0
 const surface=grid(p,liquidMaterial,'fluid',53,126,(s,t)=>{
   const a=(t-.5)*TAU,j=1.+.077*sin(3*a)+.049*cos(5*a)+.017*sin(13*a)
   const x=1.662*cos(a)*s*j,y=.993*sin(a)*s*j+.259*x
   const h=liquidHeight(x,y)
   const q=V(x,y,h-.89*pow(s,14))
   q.u=.5+x*.267;q.v=.5+y*.451;q.a=h-recessHeight(x,y)
   return q
 },true)
 surface.renderOrder=1
 const rng=prng(941)
 const bubbles=[],triangles=[]
 // Use a single batched surface for meniscus bubbles. No bubbles float above
 // the dry wall, and their parent contracts with the aspirated pool.
 for(const [u,v,r,count] of [[-.58,-.48,.06,9],[.051,-.588,.04,11],[.65,-.123,.081,10],[.71,.07,.044,9],[-.33,-.22,.026,4]]){
    const taken=[]
    for(let i=0;i<count*3&&taken.length<count;i++){
       const x=u+.447*(rng()-.5),y=v+.227*(rng()-.5)+.147*(x-u)
       const rad=r*(.25+.81*pow(rng(),2.38))
       const z=liquidHeight(x,y)
       if(recessHeight(x,y)>z-.038||taken.some(([xx,yy,rr])=>sq(xx-x)+sq(yy-y)<sq(rr+rad)*.82))continue
       taken.push([x,y,rad])
       const offset=bubbles.length/3
       for(let j=0;j<=5;j++)for(let k=0;k<13;k++){
          const a=k*TAU/13,b=j*PI*.513/5
          bubbles.push(x+rad*cos(a)*sin(b),y+rad*sin(a)*sin(b),z+.003+rad*.74*cos(b))
          if(j<5){
             const idx=offset+j*13+k,next=offset+j*13+(k+1)%13
             triangles.push(idx,idx+13,next,next,idx+13,next+13)
          }
       }
    }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(bubbles,3));g.setIndex(triangles);g.computeVertexNormals()
 const bubblesMesh=mesh(p,g,airMaterial)
 bubblesMesh.renderOrder=2;bubblesMesh.layers.set(3)
 p.position.copy(poolCenter)
 return p
}

function anatomy(){
 lens.uState.value.set(variant,fluid?1:0,bleed?1:0)
 lens.uMargin.value=divided?1:0
 for(const piece of residualFilm)piece.visible=!!variant
 let key=[variant,+divided,+cut,+removed,+fluid,+bleed].join('/')
 if(currentTopology===key){poseTissue(true);return}
 currentTopology=key
 hems=[];clear(dynamic);clear(staples);mainRig=[]
 appendix=primarySheet=stump=proximalFlap=distalFlap=defectRim=bleedingPoint=fluidSurface=clipApplied=null
 base=root.clone()
 red.uniforms.variation.value=variant?.92:.206
 grip=V(1,-.3,1.2)
 if(!removed){
   appendix=makeVermiform(dynamic,cut?2:0)
   if(variant)defectRim=makeDefect()
   if(!divided)primarySheet=makeMeso(dynamic)
   else distalFlap=makeMeso(dynamic,2)
 }
 if(divided)proximalFlap=makeMeso(staples,1)
 if(cut)stump=makeVermiform(staples,1)
 if(fluid)fluidSurface=makeFluid()
 rebuildElastic()
 poseTissue(true)
 prepareHems()
 if(divided&&typeof finishMargins==='function')finishMargins()
}
