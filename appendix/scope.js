'use strict'
// Pan and optical zoom share the picking model with the endoscope.
const focusOffset=V()
let touchView=null,taps=new Map(),focusTTL=0
function zeroScope(){
 focusOffset.set(0,0,0);taps.clear();touchView=null
}
function clampScope(){
 focusOffset.x=clamp(focusOffset.x,-2.6,2.72)
 focusOffset.y=clamp(focusOffset.y,-1.88,1.87)
 focusOffset.z=0
}
function shiftScope(x,y){
 const z=((10.22/(freeMotion||revision?1:scopeApproach(zoom)))*max(1,1.18/max(.706,cam.aspect))/zoom)*2*Math.tan(PI*.125)/max(2,canvas.clientHeight)
 const h=V(-x*z,y*z,0).applyQuaternion(cam.quaternion)
 focusOffset.x+=h.x;focusOffset.y+=h.y;clampScope()
}
function scopeZoom(value,clientX=null,clientY=null){
 const before=zoom
 zoom=clamp(value,.78,2.46)
 if(clientX!=null&&clientY!=null){
    const r=canvas.getBoundingClientRect()
    const dx=clientX-r.x-.5*r.width,dy=clientY-r.y-.5*r.height
    shiftScope(dx*(1-zoom/before),dy*(1-zoom/before))
 }
 hideAim()
}
function touchStart(e){
 if(e.pointerType!=='touch'||!inside)return false
 taps.set(e.pointerId,[e.clientX,e.clientY])
 if(taps.size<2)return false
 if(drag)cancel()
 canvas.setPointerCapture(e.pointerId)
 requestHover=null;hideAim()
 const [a,b]=[...taps.values()]
 touchView={x:(a[0]+b[0])*.5,y:(a[1]+b[1])*.5,dist:max(5,Math.hypot(a[0]-b[0],a[1]-b[1])),start:zoom}
 return true
}
function pinch(e){
 if(!taps.has(e.pointerId))return false
 taps.set(e.pointerId,[e.clientX,e.clientY])
 if(!touchView||taps.size<2)return false
 const [a,b]=[...taps.values()],x=(a[0]+b[0])*.5,y=(a[1]+b[1])*.5
 const distance=max(5,Math.hypot(a[0]-b[0],a[1]-b[1]))
 scopeZoom(touchView.start*distance/touchView.dist,x,y)
 shiftScope(x-touchView.x,y-touchView.y)
 touchView.x=x;touchView.y=y
 return true
}
function touchEnds(e){
 taps.delete(e.pointerId)
 if(taps.size<2)touchView=null
}
canvas.addEventListener('pointerup',touchEnds,true)
canvas.addEventListener('pointercancel',touchEnds,true)
canvas.addEventListener('lostpointercapture',touchEnds,true)
window.addEventListener('blur',()=>{taps.clear();touchView=null})
function centerOnTarget(){
 if(drag||!inside||revision||!needed.hasOwnProperty(step))return
 let q=attachmentAt(step)
 focusOffset.set(q.x,q.y+.31,0);clampScope()
 yaw=0;pitch=-.06;zoom=1.58;hideAim()
}

// A reversible enlarged view on the same canvas, without opening a window.
let wideView=false
function focusView(on=!wideView){
  if(on&&(!inside||drag))return
  picker(false)
  wideView=on
  document.body.classList.toggle('wide-view',on)
  const b=$('wideToggle')
  b.title=b.ariaLabel=on?'기본 화면으로 돌아가기 (F)':'수술 시야 크게 보기 (F)'
  b.setAttribute('aria-pressed',String(on))
  document.querySelector('aside').inert=on
  document.querySelector('header').inert=on
  document.querySelector('footer').inert=on
  b.innerHTML=ico(on?'exitIcon':'expandIcon')
  resize()
  if(on)requestAnimationFrame(()=>{if(wideView)resize()})
}
const frameTimes=[]
let nextGrade=0,missedFrames=0
function resetFrameWindow(){
 missedFrames=0;frameTimes.length=0
}
document.addEventListener('visibilitychange',resetFrameWindow)
canvas.addEventListener('webglcontextlost',resetFrameWindow)
function balance(t){
 if(!inside||document.hidden||!lightingReady||lastFrameT===0){resetFrameWindow();return}
 if(t<nextGrade)return
 const elapsed=t-lastFrameT
 if(elapsed<=0)return
 // A single long frame may be a tab change or a shader compilation.
 // Several in a row must count, even if all exceed the old 168 ms cutoff.
 missedFrames=elapsed>85?missedFrames+1:0
 frameTimes.push(min(500,elapsed))
 const urgent=missedFrames>=4
 if(!urgent&&frameTimes.length<53)return
 const ms=urgent?elapsed:frameTimes.sort((a,b)=>a-b)[26]
 resetFrameWindow()
 let q=quality
 const floorQ=cpuRaster?.64:.47
 if(urgent)q=max(floorQ,q*.72)
 else if(ms>41&&q>.59)q=max(.58,q*.8)
 else if(ms>31&&q>.74)q=max(.73,q*.87)
 else if(ms<18.8&&q<maxQuality-.001)q=min(maxQuality,q+.089)
 q=clamp(q,floorQ,maxQuality)
 if(abs(quality-q)>.001){
   quality=q
   resize()
   nextGrade=t+(urgent?720:4400)
 }
}
