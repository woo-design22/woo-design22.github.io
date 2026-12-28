'use strict';
const Gallery=(()=>{
 const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
 function canvas(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 }
 function atlas(mesh,src){
  const {F,B,inner,w,h,ox,oy,ux,uy}=mesh.map;
  const scale=Math.min(5,Math.max(2,Math.round(Math.max(src.width,src.height)/Math.max(w,h))),1536/Math.max(w,h));
  const W=Math.round(w*scale),H=Math.round(h*scale);
  const a=canvas(W*2,H*(mesh.map.left?2:1)),x=a.getContext('2d',{alpha:false});
  const pix=canvas(w,h),p=pix.getContext('2d');
  function send(q){p.putImageData(new ImageData(q,w,h),0,0)}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  send(F);x.drawImage(pix,0,0,W,H);
  send(B);x.drawImage(pix,W,0,W,H);
  if(mesh.map.left){
   send(mesh.map.right);x.drawImage(pix,0,H,W,H);
   send(mesh.map.left);x.drawImage(pix,W,H,W,H)
  }
  const high=canvas(W,H),ctx=high.getContext('2d');
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const sx=src.width/src.workW,sy=src.height/src.workH;
  ctx.drawImage(src,(ox+.5-ux*.5)*sx,(oy+.5-uy*.5)*sy,w*ux*sx,h*uy*sy,0,0,W,H);
  const mask=new Uint8ClampedArray(w*h*4);
  for(let i=0;i<inner.length;i++)mask[4*i+3]=inner[i];
  send(mask);ctx.globalCompositeOperation='destination-in';ctx.drawImage(pix,0,0,W,H);
  x.drawImage(high,0,0);high.width=1;pix.width=1;
  return a
 }
 const vs='#version 300 es\n'+[
 'precision highp float;',
 'layout(location=0) in vec3 pos;',
 'layout(location=1) in vec3 normal;',
 'layout(location=2) in vec2 uv;',
 'layout(location=3) in float visible;',
 'uniform mat3 camera;',
 'uniform vec2 extent, offset;',
 'uniform float depth, center;',
 'out vec3 N,P;out vec2 UV;out float occ;',
 'void main(){',
 ' vec3 q=pos-vec3(0.,center,0.);',
 ' P=camera*q;',
 ' gl_Position=vec4(P.xy/extent+offset,-P.z/depth,1.);',
 ' N=camera*normal;UV=uv;occ=visible;',
 '}'].join('\n');
 const fs='#version 300 es\n'+[
 'precision highp float;',
 'uniform sampler2D tex;',
 'uniform float lighting;uniform int style;',
 'in vec3 N,P;in vec2 UV;in float occ;',
 'out vec4 frag;',
 'void main(){',
 ' vec3 n=normalize(N);vec3 pigment=texture(tex,UV).rgb;',
 ' vec3 L=normalize(vec3(-.54,.77,.76));',
 ' float key=smoothstep(-.52,1.,dot(n,L));',
 ' float bounce=max(0.,dot(n,normalize(vec3(.84,.28,.3))));',
 ' float up=clamp(n.y*.55+.49,0.,1.);',
 ' float rim=pow(clamp(dot(n,normalize(vec3(.62,.61,-.66))),0.,1.),1.7);',
 ' float edge=pow(1.-clamp(n.z,0.,1.),3.);',
 ' float spec=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),33.);',
 ' float access=clamp(occ*1.054,.25,1.);',
 ' vec3 light=vec3(.628,.645,.666)+vec3(.432,.415,.393)*key+(.09*up+.04*bounce);',
 ' vec3 ink=pigment*mix(vec3(1.),light,lighting)*(.80+.20*access)+vec3(.86,.958,1.)*(.175*rim+.036*spec+.04*edge)*lighting*access;',
 ' vec3 clay=vec3(.98,.918,.832)*(.445+.47*key+.08*bounce+.059*up)*access+vec3(.82,.94,1.)*(rim*.41+.086*spec+.069*edge)*access;',
 ' vec3 result=style==1?clay:style==2?pigment:ink;',
 ' frag=vec4(result,1.);',
 '}'].join('\n');
 class Scene{
  constructor(surface,change){
   this.canvas=surface;this.change=change;this.ids=new Map();this.gl=surface.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
   this.style=0;this.lighting=.71;this.dragging=false;this.reset();
   if(this.gl)this.setup();
   this.bind();
   new ResizeObserver(()=>this.queue()).observe(surface);
   surface.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;this.change(this)});
   surface.addEventListener('webglcontextrestored',()=>{this.lost=false;this.setup();if(this.stream)this.set(this.stream,this.texture,this.dim)})
  }
  setup(){
   const g=this.gl;
   const program=g.createProgram();
   for(const [type,code] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
    const s=g.createShader(type);g.shaderSource(s,code);g.compileShader(s);
    if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));
    g.attachShader(program,s);g.deleteShader(s)
   }
   g.linkProgram(program);
   if(!g.getProgramParameter(program,g.LINK_STATUS))throw Error(g.getProgramInfoLog(program));
   this.program=program;g.useProgram(program);
   this.uni={};for(const key of ['camera','extent','depth','center','offset','lighting','style'])this.uni[key]=g.getUniformLocation(program,key);
   this.tex=g.createTexture();
   this.buffers=Array.from({length:5},()=>g.createBuffer());
   g.enable(g.DEPTH_TEST);g.enable(g.CULL_FACE);g.cullFace(g.BACK);
   g.clearColor(0,0,0,0)
  }
  set(stream,texture,dimensions){
   this.stream=stream;this.texture=texture;this.dim=dimensions;
   const g=this.gl;
   if(!g||this.lost){this.change(this);return}
   g.useProgram(this.program);
   for(const [i,data,size] of [[0,stream.positions,3],[1,stream.norms,3],[2,stream.coords,2],[3,stream.occlusion,1]]){
    g.bindBuffer(g.ARRAY_BUFFER,this.buffers[i]);g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);
    g.enableVertexAttribArray(i);g.vertexAttribPointer(i,size,i===3?g.UNSIGNED_BYTE:g.FLOAT,i===3,0,0)
   }
   g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.buffers[4]);g.bufferData(g.ELEMENT_ARRAY_BUFFER,stream.indices,g.STATIC_DRAW);
   g.bindTexture(g.TEXTURE_2D,this.tex);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,texture);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
   g.generateMipmap(g.TEXTURE_2D);
   const ext=g.getExtension('EXT_texture_filter_anisotropic');
   if(ext)g.texParameterf(g.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,g.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
   this.draw()
  }
  draw(width,height){
   const g=this.gl;if(!g||!this.stream||this.lost)return;
   const canvas=this.canvas,el=canvas.getBoundingClientRect();
   if(el.width<1||el.height<1)return;
   const dpr=Math.min(this.dragging?1.12:2,Math.max(1.25,window.devicePixelRatio||1),2096/Math.max(el.width,el.height));
   const w=width||Math.round(el.width*dpr),h=height||Math.round(el.height*dpr);
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   const rad=Math.PI/180,a=this.az*rad,b=this.el*rad,c=Math.cos(a),s=Math.sin(a),j=Math.cos(b),k=Math.sin(b);
   const [W,H,D]=this.dim,pass=this.uni;
   const pad=el.width<537&&el.height>=278?Math.min(54,el.height*.162):0;
   const fit=pad?Math.max(.583,.5/(1-2*pad/el.height)):.583;
   const halfH=Math.max(H*fit,Math.max(W,D)*.574*h/w)/this.zoom;
   const m=new Float32Array([c,-s*k,s*j,0,j,k,-s,-c*k,c*j]);
   g.viewport(0,0,w,h);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
   g.uniformMatrix3fv(pass.camera,false,m);
   g.uniform2f(pass.extent,halfH*w/h,halfH);g.uniform1f(pass.depth,Math.max(W,H,D)*1.4);g.uniform1f(pass.center,H*.5);
   g.uniform2f(pass.offset,this.panX,this.panY);
   g.uniform1f(pass.lighting,this.lighting);g.uniform1i(pass.style,this.style);
   g.drawElements(g.TRIANGLES,this.stream.indices.length,g.UNSIGNED_INT,0);
   this.ground=50+(.5*H*j/halfH-this.panY)*50;
   this.footWidth=W*.49/halfH*h/w;
   this.change(this)
  }
  queue(){
   if(this.queued)return;
   this.queued=requestAnimationFrame(()=>{this.queued=0;this.draw()})
  }
  reset(){this.az=0;this.el=0;this.panX=this.panY=0;this.zoom=1;this.queue()}
  pose(a,e=0){this.az=a;this.el=e;this.panX=0;this.panY=0;this.zoom=1;this.queue()}
  zoomAt(f,x,y){
   const before=this.zoom;
   this.zoom=clamp(before*f,.52,5.5);
   const q=this.zoom/before;
   if(Number.isFinite(x)){
    this.panX=clamp(q*this.panX+(1-q)*x,-2.75,2.75);
    this.panY=clamp(q*this.panY+(1-q)*y,-2.75,2.75)
   }
   if(this.zoom<=1){this.panX=0;this.panY=0}
   this.queue()
  }
  bind(){
   const c=this.canvas,ids=this.ids;
   const midpoint=()=>{
    const [a,b]=Array.from(ids.values());
    if(!a)return null;
    return {x:b?(a.x+b.x)/2:a.x,y:b?(a.y+b.y)/2:a.y,d:b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):0}
   };
   let pan=false,last,tick=-5000;
   c.oncontextmenu=e=>e.preventDefault();
   c.onpointerdown=e=>{
    if(!this.stream)return;
    c.setPointerCapture(e.pointerId);ids.set(e.pointerId,{x:e.clientX,y:e.clientY});
    last=midpoint();pan=e.button!==0||e.shiftKey;this.dragging=true;
    if(e.pointerType==='touch'&&ids.size===1&&performance.now()-tick<260)this.reset();
    tick=performance.now()
   };
   c.onpointermove=e=>{
    if(!ids.has(e.pointerId)||!last)return;
    ids.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const p=midpoint(),dx=p.x-last.x,dy=p.y-last.y,rect=c.getBoundingClientRect();
    tick=-5000;
    if(ids.size>1||pan){
     if(p.d&&last.d)this.zoomAt(p.d/last.d,2*(p.x-rect.left)/rect.width-1,1-2*(p.y-rect.top)/rect.height);
     this.panX=clamp(this.panX+2*dx/rect.width,-2.75,2.75);
     this.panY=clamp(this.panY-2*dy/rect.height,-2.75,2.75)
    }else{
     this.az=(this.az-dx*245/Math.max(250,Math.min(800,rect.width))+540)%360-180;
     this.el=clamp(this.el+dy*180/Math.max(280,rect.height),-90,90)
    }
    last=p;this.queue()
   };
   c.onpointerup=c.onlostpointercapture=c.onpointercancel=e=>{ids.delete(e.pointerId);last=midpoint();this.dragging=!!last;this.queue()};
   c.ondblclick=()=>this.reset();
   c.addEventListener('wheel',e=>{e.preventDefault();const b=c.getBoundingClientRect();this.zoomAt(Math.exp(-e.deltaY*.0012),2*(e.clientX-b.left)/b.width-1,1-2*(e.clientY-b.top)/b.height)},{passive:false});
   c.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const step=e.shiftKey?1:5;
    switch(e.key){
     case 'ArrowUp':this.el=clamp(this.el+step,-90,90);break;
     case 'ArrowDown':this.el=clamp(this.el-step,-90,90);break;
     case 'ArrowLeft':this.az+=step;break;case 'ArrowRight':this.az-=step;break;
     case 'Home':this.reset();break;case '+':case '=':this.zoomAt(1.12);break;case '-':this.zoomAt(1/1.12);break;default:return
    }
    e.preventDefault();this.queue()
   }
  }
  async still(){
   const rect=this.canvas.getBoundingClientRect();
   const scale=2100/Math.max(rect.width,rect.height);
   this.draw(Math.round(rect.width*scale),Math.round(rect.height*scale));
   const c=canvas(this.canvas.width,this.canvas.height),x=c.getContext('2d');
   x.drawImage(this.canvas,0,0);this.draw();
   return new Promise(r=>c.toBlob(r,'image/png'))
  }
 }
 return {Scene,atlas}
})();
