(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hh=0,yl=1,uh=2;var Ml=1,ba=2,En=3,Vn=0,Xt=1,Dt=2,qn=0,Di=1,bl=2,Sl=3,wl=4,dh=5,oi=100,fh=101,ph=102,mh=103,gh=104,_h=200,xh=201,vh=202,yh=203,jr=204,ea=205,Mh=206,bh=207,Sh=208,wh=209,Th=210,Eh=211,Ah=212,Ch=213,Rh=214,Sa=0,wa=1,Ta=2,Ui=3,Ea=4,Aa=5,Ca=6,Ra=7,Tl=0,Ih=1,Ph=2,Yn=0,Lh=1,Dh=2,Uh=3,Nh=4,Fh=5,Oh=6,Bh=7;var El=300,Gi=301,Wi=302,Ia=303,Pa=304,ar=306,ta=1e3,ai=1001,na=1002,Jt=1003,zh=1004;var or=1005;var $t=1006,La=1007;var di=1008;var An=1009,Al=1010,Cl=1011,Ss=1012,Da=1013,Cn=1014,Rn=1015,ws=1016,Ua=1017,Na=1018,Xi=1020,Rl=35902,Il=1021,Pl=1022,Qt=1023,Ll=1024,Dl=1025,Li=1026,Ni=1027,Ul=1028,Fa=1029,Nl=1030,Oa=1031;var Ba=1033,lr=33776,cr=33777,hr=33778,ur=33779,za=35840,ka=35841,Va=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,Qa=37814,ja=37815,eo=37816,to=37817,no=37818,io=37819,so=37820,ro=37821,dr=36492,ao=36494,oo=36495,Fl=36283,lo=36284,co=36285,ho=36286;var Gs=2300,ia=2301,Qr=2302,ul=2400,dl=2401,fl=2402;var kh=3200,Vh=3201;var Ol=0,Hh=1,Zn="",Lt="srgb",Fi="srgb-linear",Ws="linear",rt="srgb";var Pi=7680;var pl=519,Gh=512,Wh=513,Xh=514,Bl=515,qh=516,Yh=517,Zh=518,Jh=519,ml=35044,uo=35048;var zl="300 es",wn=2e3,Xs=2001,Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,Vs=Math.PI/180,xs=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function kl(i,e){return(i%e+e)%e}function _d(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xd(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function vd(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function yd(i,e=1){return e-Math.abs(kl(i,e*2)-e)}function Md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wd(i,e){return i+Math.random()*(e-i)}function Td(i){return i*(.5-Math.random())}function Ed(i){i!==void 0&&(Hc=i);let e=Hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ad(i){return i*Vs}function Cd(i){return i*xs}function Rd(i){return(i&i-1)===0&&i!==0}function Id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ld(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fr={DEG2RAD:Vs,RAD2DEG:xs,generateUUID:Ts,clamp:Xe,euclideanModulo:kl,mapLinear:_d,inverseLerp:xd,lerp:Hs,damp:vd,pingpong:yd,smoothstep:Md,smootherstep:bd,randInt:Sd,randFloat:wd,randFloatSpread:Td,seededRandom:Ed,degToRad:Ad,radToDeg:Cd,isPowerOfTwo:Rd,ceilPowerOfTwo:Id,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:Ld,normalize:Gt,denormalize:gs},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],w=s[1],S=s[4],M=s[7],C=s[2],I=s[5],E=s[8];return r[0]=a*_+o*w+l*C,r[3]=a*m+o*S+l*I,r[6]=a*d+o*M+l*E,r[1]=c*_+h*w+f*C,r[4]=c*m+h*S+f*I,r[7]=c*d+h*M+f*E,r[2]=u*_+p*w+g*C,r[5]=u*m+p*S+g*I,r[8]=u*d+p*M+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new ke;function Vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $h(){let i=qs("canvas");return i.style.display="block",i}var Gc={};function qi(i){i in Gc||(Gc[i]=!0,console.warn(i))}function Kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Qh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Wc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rt&&(s.r=kn(s.r),s.g=kn(s.g),s.b=kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Ws:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var je=Dd();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ss===void 0&&(ss=qs("canvas")),ss.width=e.width,ss.height=e.height;let n=ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nd=0,Kt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=$t,a=di,o=Qt,l=An,c=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ts(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=El;Kt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(p+1)/2,C=(d+1)/2,I=(h+u)/4,E=(f+_)/4,D=(g+m)/4;return S>M&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=I/n,r=E/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=I/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=E/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Hn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ys(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==u||c!==p||h!==g){let m=1-o,d=l*u+c*p+h*g+f*_,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let C=Math.sqrt(S),I=Math.atan2(C,d*w);m=Math.sin(m*I)/C,o=Math.sin(o*I)/C}let M=o*w;if(l=l*m+u*M,c=c*m+p*M,h=h*m+g*M,f=f*m+_*M,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*p-c*u,e[t+1]=l*g+h*u+c*f-o*p,e[t+2]=c*g+h*p+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Go=new F,qc=new cn,li=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Ur.subVectors(this.max,Os),rs.subVectors(e.a,Os),as.subVectors(e.b,Os),os.subVectors(e.c,Os),jn.subVectors(as,rs),ei.subVectors(os,as),Ai.subVectors(rs,os);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-Ai.z,Ai.y,jn.z,0,-jn.x,ei.z,0,-ei.x,Ai.z,0,-Ai.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-Ai.y,Ai.x,0];return!Wo(t,rs,as,os,Ur)||(t=[1,0,0,0,1,0,0,0,1],!Wo(t,rs,as,os,Ur))?!1:(Nr.crossVectors(jn,ei),t=[Nr.x,Nr.y,Nr.z],Wo(t,rs,as,os,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Nn=[new F,new F,new F,new F,new F,new F,new F,new F],gn=new F,Dr=new li,rs=new F,as=new F,os=new F,jn=new F,ei=new F,Ai=new F,Os=new F,Ur=new F,Nr=new F,Ci=new F;function Wo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fd=new li,Bs=new F,Xo=new F,vs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Xo)),this.expandByPoint(Bs.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new F,qo=new F,Fr=new F,ti=new F,Yo=new F,Or=new F,Zo=new F,Js=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),ti.copy(this.origin).sub(qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fr),o=ti.dot(this.direction),l=-ti.dot(Fr),c=ti.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(qo).addScaledVector(Fr,u),p}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){Yo.subVectors(t,e),Or.subVectors(n,e),Zo.crossVectors(Yo,Or);let a=this.direction.dot(Zo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,e);let l=o*this.direction.dot(Or.crossVectors(ti,Or));if(l<0)return null;let c=o*this.direction.dot(Yo.cross(ti));if(c<0||l+c>a)return null;let h=-o*ti.dot(Zo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,u,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,g=c*h,_=c*f;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,g=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ni.crossVectors(n,en),ni.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ni.crossVectors(n,en)),ni.normalize(),Br.crossVectors(en,ni),s[0]=ni.x,s[4]=Br.x,s[8]=en.x,s[1]=ni.y,s[5]=Br.y,s[9]=en.y,s[2]=ni.z,s[6]=Br.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],w=n[3],S=n[7],M=n[11],C=n[15],I=s[0],E=s[4],D=s[8],b=s[12],y=s[1],R=s[5],W=s[9],N=s[13],k=s[2],q=s[6],V=s[10],$=s[14],H=s[3],te=s[7],ae=s[11],xe=s[15];return r[0]=a*I+o*y+l*k+c*H,r[4]=a*E+o*R+l*q+c*te,r[8]=a*D+o*W+l*V+c*ae,r[12]=a*b+o*N+l*$+c*xe,r[1]=h*I+f*y+u*k+p*H,r[5]=h*E+f*R+u*q+p*te,r[9]=h*D+f*W+u*V+p*ae,r[13]=h*b+f*N+u*$+p*xe,r[2]=g*I+_*y+m*k+d*H,r[6]=g*E+_*R+m*q+d*te,r[10]=g*D+_*W+m*V+d*ae,r[14]=g*b+_*N+m*$+d*xe,r[3]=w*I+S*y+M*k+C*H,r[7]=w*E+S*R+M*q+C*te,r[11]=w*D+S*W+M*V+C*ae,r[15]=w*b+S*N+M*$+C*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*p-n*l*p)+_*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+m*(+t*c*f-t*o*p-r*a*f+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*f+t*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],w=f*m*c-_*u*c+_*l*p-o*m*p-f*l*d+o*u*d,S=g*u*c-h*m*c-g*l*p+a*m*p+h*l*d-a*u*d,M=h*_*c-g*f*c+g*o*p-a*_*p-h*o*d+a*f*d,C=g*f*l-h*_*l-g*o*u+a*_*u+h*o*m-a*f*m,I=t*w+n*S+s*M+r*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/I;return e[0]=w*E,e[1]=(_*u*r-f*m*r-_*s*p+n*m*p+f*s*d-n*u*d)*E,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*d+n*l*d)*E,e[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*p-n*l*p)*E,e[4]=S*E,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*d+t*u*d)*E,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*E,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*E,e[8]=M*E,e[9]=(g*f*r-h*_*r-g*n*p+t*_*p+h*n*d-t*f*d)*E,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*E,e[11]=(h*o*r-a*f*r-h*n*c+t*f*c+a*n*p-t*o*p)*E,e[12]=C*E,e[13]=(h*_*s-g*f*s+g*n*u-t*_*u-h*n*m+t*f*m)*E,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*E,e[15]=(a*f*s-h*o*s+h*n*l-t*f*l-a*n*u+t*o*u)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,_=a*h,m=a*f,d=o*f,w=l*c,S=l*h,M=l*f,C=n.x,I=n.y,E=n.z;return s[0]=(1-(_+d))*C,s[1]=(p+M)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-M)*I,s[5]=(1-(u+d))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(g+S)*E,s[9]=(m-w)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);let c=1/r,h=1/a,f=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=wn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),p,g;if(o===wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(a-r),u=(t+e)*c,p=(n+s)*h,g,_;if(o===wn)g=(a+r)*f,_=-2*f;else if(o===Xs)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new F,_n=new ht,Od=new F(0,0,0),Bd=new F(1,1,1),ni=new F,Br=new F,en=new F,Yc=new ht,Zc=new cn,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zd=0,Jc=new F,cs=new cn,On=new ht,zr=new F,zs=new F,kd=new F,Vd=new cn,$c=new F(1,0,0),Kc=new F(0,1,0),Qc=new F(0,0,1),jc={type:"added"},Hd={type:"removed"},hs={type:"childadded",child:null},Jo={type:"childremoved",child:null},kt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new vn,n=new cn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ke}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(zs,zr,this.up):On.lookAt(zr,zs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(On),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hd),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Vd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new F,Bn=new F,$o=new F,zn=new F,us=new F,ds=new F,eh=new F,Ko=new F,Qo=new F,jo=new F,el=new mt,tl=new mt,nl=new mt,ri=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Bn.subVectors(n,t),$o.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Bn),l=xn.dot($o),c=Bn.dot(Bn),h=Bn.dot($o),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(el,r.x),a.addScaledVector(tl,r.y),a.addScaledVector(nl,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Bn.subVectors(e,t),xn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),xn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),Ko.subVectors(e,n);let l=us.dot(Ko),c=ds.dot(Ko);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,s);let h=us.dot(Qo),f=ds.dot(Qo);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(us,a);jo.subVectors(e,r);let p=us.dot(jo),g=ds.dot(jo);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ds,o);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return eh.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(eh,o);let d=1/(m+_+u);return a=_*d,o=u*d,t.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},kr={h:0,s:0,l:0};function il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=kl(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return je.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Xe(Bt.r*255,0,255))*65536+Math.round(Xe(Bt.g*255,0,255))*256+Math.round(Xe(Bt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Lt){je.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(kr);let n=Hs(ii.h,kr.h,t),s=Hs(ii.s,kr.s,t),r=Hs(ii.l,kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new qe;qe.NAMES=eu;var Gd=0,ci=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Di,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=ea,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oi=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new F,Vr=new Ze,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}};var $s=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tn=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wd=0,ln=new ht,sl=new kt,fs=new F,tn=new li,ks=new li,Ct=new F,hn=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vl(e)?Ks:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(tn.min,ks.min),tn.expandByPoint(Ct),Ct.addVectors(tn.max,ks.max),tn.expandByPoint(Ct)):(tn.expandByPoint(ks.min),tn.expandByPoint(ks.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ct.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Ct.add(fs)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;let c=new F,h=new F,f=new F,u=new Ze,p=new Ze,g=new Ze,_=new F,m=new F;function d(D,b,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),p.sub(u),g.sub(u);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(_),o[b].add(_),o[y].add(_),l[D].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,b=w.length;D<b;++D){let y=w[D],R=y.start,W=y.count;for(let N=R,k=R+W;N<k;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new F,M=new F,C=new F,I=new F;function E(D){C.fromBufferAttribute(s,D),I.copy(C);let b=o[D];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),M.crossVectors(I,b);let R=M.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,R)}for(let D=0,b=w.length;D<b;++D){let y=w[D],R=y.start,W=y.count;for(let N=R,k=R+W;N<k;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new xt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new ht,Ri=new Js,Hr=new vs,nh=new F,Gr=new F,Wr=new F,Xr=new F,rl=new F,qr=new F,ih=new F,Yr=new F,bt=class extends kt{constructor(e=new hn,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(rl.fromBufferAttribute(f,e),a?qr.addScaledVector(rl,h):qr.addScaledVector(rl.sub(t),h))}t.add(qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Hr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Hr,nh)===null||Ri.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,C=S;M<C;M+=3){let I=o.getX(M),E=o.getX(M+1),D=o.getX(M+2);s=Zr(this,d,e,n,c,h,f,I,E,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Zr(this,a,e,n,c,h,f,w,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,C=S;M<C;M+=3){let I=M,E=M+1,D=M+2;s=Zr(this,d,e,n,c,h,f,I,E,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,S=m+1,M=m+2;s=Zr(this,a,e,n,c,h,f,w,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xd(i,e,t,n,s,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vn,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);let h=Xd(i,e,t,n,Gr,Wr,Xr,ih);if(h){let f=new F;ri.getBarycoord(ih,Gr,Wr,Xr,f),s&&(h.uv=ri.getInterpolatedAttribute(s,o,l,c,f,new Ze)),r&&(h.uv1=ri.getInterpolatedAttribute(r,o,l,c,f,new Ze)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};ri.getNormal(Gr,Wr,Xr,u.normal),h.face=u,h.barycoord=f}return h}var Ms=class i extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(f,2));function g(_,m,d,w,S,M,C,I,E,D,b){let y=M/E,R=C/D,W=M/2,N=C/2,k=I/2,q=E+1,V=D+1,$=0,H=0,te=new F;for(let ae=0;ae<V;ae++){let xe=ae*R-N;for(let Oe=0;Oe<q;Oe++){let Je=Oe*y-W;te[_]=Je*w,te[m]=xe*S,te[d]=k,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[d]=I>0?1:-1,h.push(te.x,te.y,te.z),f.push(Oe/E),f.push(1-ae/D),$+=1}}for(let ae=0;ae<D;ae++)for(let xe=0;xe<E;xe++){let Oe=u+xe+q*ae,Je=u+xe+q*(ae+1),Y=u+(xe+1)+q*(ae+1),G=u+(xe+1)+q*ae;l.push(Oe,Je,G),l.push(Je,Y,G),H+=6}o.addGroup(p,H,b),p+=H,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var tu={clone:Yi,merge:Vt},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qs=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new F,sh=new Ze,rh=new Ze,zt=class extends Qs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,sh,rh),t.subVectors(rh,sh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,oa=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new zt(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new zt(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new zt(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new zt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new zt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},js=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Gi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ms(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:qn});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=$t),new oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Bi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var er=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Jt,h=Jt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var al=new F,Jd=new F,$d=new ke,Sn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=al.subVectors(n,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$d.getNormalMatrix(e),s=this.coplanarPoint(al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new vs,Jr=new F,bs=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],w=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,m-p,M-d).normalize(),n[1].setComponents(l+r,u+c,m+p,M+d).normalize(),n[2].setComponents(l+a,u+h,m+g,M+w).normalize(),n[3].setComponents(l-a,u-h,m-g,M-w).normalize(),n[4].setComponents(l-o,u-f,m-_,M-S).normalize(),t===wn)n[5].setComponents(l+o,u+f,m+_,M+S).normalize();else if(t===Xs)n[5].setComponents(o,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gn=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var zi=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,h=Li){if(h!==Li&&h!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=Cn),n===void 0&&h===Ni&&(n=Xi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ca=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ze:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,s=[],r=[],a=[],o=new F,l=new ht;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Xe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Gl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var $r=new F,ol=new Gl,ll=new Gl,cl=new Gl,tr=class extends ca{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),c=$r);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ol.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),ll.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),cl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ll.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),cl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ol.calc(l),ll.calc(l),cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Wn=class i extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*u-a;for(let S=0;S<c;S++){let M=S*f-r;g.push(M,-w,0),_.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let S=w+c*d,M=w+c*(d+1),C=w+1+c*(d+1),I=w+1+c*d;p.push(S,M,I),p.push(M,C,I)}this.setIndex(p),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(_,3)),this.setAttribute("uv",new Tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xn=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ha=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ua=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},da=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ul,endingEnd:ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dl:r=e,o=2*t-n;break;case fl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dl:a=e,l=2*n-t;break;case fl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,d=-u*m+2*u*_-u*g,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let C=0;C!==o;++C)r[C]=d*a[h+C]+w*a[c+C]+S*a[l+C]+M*a[f+C];return r}},fa=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},pa=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ia;var hi=class extends un{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Gs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends un{};ma.prototype.ValueTypeName="color";var ga=class extends un{};ga.prototype.ValueTypeName="number";var _a=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends un{InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends un{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Gs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends un{};xa.prototype.ValueTypeName="vector";var va=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},nu=new va,ya=class{constructor(e){this.manager=e!==void 0?e:nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sr=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hl=new ht,ah=new F,oh=new F,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vi=class extends Qs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_l=class extends gl{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hi=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new _l}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ma=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Wl="\\[\\]\\.:\\/",Qd=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",jd="[^"+Wl.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",Xl),tf=/(WCOD+)?/.source.replace("WCOD",jd),nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),rf=new RegExp("^"+ef+tf+nf+sf+"$"),af=["material","materials","bones","map"],xl=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(e){let t=rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);af.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=xl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var lh=new ht,rr=class{constructor(e,t,n=0,s=1/0){this.ray=new Js(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(e,t=!0,n=[]){return vl(e,this,n,t),n.sort(ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vl(e[s],this,n,t);return n.sort(ch),n}};function ch(i,e){return i.distance-e.distance}function vl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vl(r[a],e,t,!0)}}function ql(i,e,t,n){let s=of(n);switch(t){case Il:return i*e;case Ll:return i*e;case Dl:return i*e*2;case Ul:return i*e/s.components*s.byteLength;case Fa:return i*e/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Pl:return i*e*3/s.components*s.byteLength;case Qt:return i*e*4/s.components*s.byteLength;case Ba:return i*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case za:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dr:case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function of(i){switch(i){case An:case Al:return{byteLength:1,components:1};case Ss:case Cl:case ws:return{byteLength:2,components:1};case Ua:case Na:return{byteLength:2,components:4};case Cn:case Da:case Rn:return{byteLength:4,components:1};case Rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Eu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Df=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Uf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,np=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_m=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Im=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Um=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:hf,alphahash_pars_fragment:uf,alphamap_fragment:df,alphamap_pars_fragment:ff,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:_f,batching_pars_vertex:xf,batching_vertex:vf,begin_vertex:yf,beginnormal_vertex:Mf,bsdfs:bf,iridescence_fragment:Sf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:Af,clipping_planes_vertex:Cf,color_fragment:Rf,color_pars_fragment:If,color_pars_vertex:Pf,color_vertex:Lf,common:Df,cube_uv_reflection_fragment:Uf,defaultnormal_vertex:Nf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Vf,envmap_fragment:Hf,envmap_common_pars_fragment:Gf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:Qf,lights_lambert_fragment:jf,lights_lambert_pars_fragment:ep,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:_p,map_particle_fragment:xp,map_particle_pars_fragment:vp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:bp,morphcolor_vertex:Sp,morphnormal_vertex:wp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ep,normal_fragment_begin:Ap,normal_fragment_maps:Cp,normal_pars_fragment:Rp,normal_pars_vertex:Ip,normal_vertex:Pp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Fp,opaque_fragment:Op,packing:Bp,premultiplied_alpha_fragment:zp,project_vertex:kp,dithering_fragment:Vp,dithering_pars_fragment:Hp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:Zp,skinbase_vertex:Jp,skinning_pars_vertex:$p,skinning_vertex:Kp,skinnormal_vertex:Qp,specularmap_fragment:jp,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:_m,distanceRGBA_frag:xm,equirect_vert:vm,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:bm,meshbasic_vert:Sm,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Um,meshtoon_vert:Nm,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:km,sprite_vert:Vm,sprite_frag:Hm},oe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},In={basic:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Vt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Vt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Vt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Vt([oe.points,oe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Vt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Vt([oe.common,oe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Vt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Vt([oe.sprite,oe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Vt([oe.common,oe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Vt([oe.lights,oe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};In.physical={uniforms:Vt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var fo={r:0,b:0,g:0},Zi=new vn,Gm=new ht;function Wm(i,e,t,n,s,r,a){let o=new qe(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function _(S){let M=!1,C=g(S);C===null?d(o,l):C&&C.isColor&&(d(C,1),M=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){let C=g(M);C&&(C.isCubeTexture||C.mapping===ar)?(h===void 0&&(h=new bt(new Ms(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Yi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zi.copy(M.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Zi)),h.material.toneMapped=je.getTransfer(C.colorSpace)!==rt,(f!==C||u!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=C,u=C.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new bt(new Wn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Yi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=je.getTransfer(C.colorSpace)!==rt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||u!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=C,u=C.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,M){S.getRGB(fo,Hl(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:_,addToRenderList:m,dispose:w}}function Xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,R,W,N,k){let q=!1,V=f(N,W,R);r!==V&&(r=V,c(r.object)),q=p(y,N,W,k),q&&g(y,N,W,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(y,R,W,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,R,W){let N=W.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let q=k[R.id];q===void 0&&(q={},k[R.id]=q);let V=q[N];return V===void 0&&(V=u(l()),q[N]=V),V}function u(y){let R=[],W=[],N=[];for(let k=0;k<t;k++)R[k]=0,W[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:N,object:y,attributes:{},index:null}}function p(y,R,W,N){let k=r.attributes,q=R.attributes,V=0,$=W.getAttributes();for(let H in $)if($[H].location>=0){let ae=k[H],xe=q[H];if(xe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),ae===void 0||ae.attribute!==xe||xe&&ae.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function g(y,R,W,N){let k={},q=R.attributes,V=0,$=W.getAttributes();for(let H in $)if($[H].location>=0){let ae=q[H];ae===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor));let xe={};xe.attribute=ae,ae&&ae.data&&(xe.data=ae.data),k[H]=xe,V++}r.attributes=k,r.attributesNum=V,r.index=N}function _(){let y=r.newAttributes;for(let R=0,W=y.length;R<W;R++)y[R]=0}function m(y){d(y,0)}function d(y,R){let W=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;W[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),k[y]!==R&&(i.vertexAttribDivisor(y,R),k[y]=R)}function w(){let y=r.newAttributes,R=r.enabledAttributes;for(let W=0,N=R.length;W<N;W++)R[W]!==y[W]&&(i.disableVertexAttribArray(W),R[W]=0)}function S(y,R,W,N,k,q,V){V===!0?i.vertexAttribIPointer(y,R,W,k,q):i.vertexAttribPointer(y,R,W,N,k,q)}function M(y,R,W,N){_();let k=N.attributes,q=W.getAttributes(),V=R.defaultAttributeValues;for(let $ in q){let H=q[$];if(H.location>=0){let te=k[$];if(te===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){let ae=te.normalized,xe=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let Je=Oe.buffer,Y=Oe.type,G=Oe.bytesPerElement,ne=Y===i.INT||Y===i.UNSIGNED_INT||te.gpuType===Da;if(te.isInterleavedBufferAttribute){let j=te.data,de=j.stride,me=te.offset;if(j.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)d(H.location+Ee,j.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)m(H.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Ee=0;Ee<H.locationSize;Ee++)S(H.location+Ee,xe/H.locationSize,Y,ae,de*G,(me+xe/H.locationSize*Ee)*G,ne)}else{if(te.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)d(H.location+j,te.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let j=0;j<H.locationSize;j++)S(H.location+j,xe/H.locationSize,Y,ae,xe*G,xe/H.locationSize*j*G,ne)}}else if(V!==void 0){let ae=V[$];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}w()}function C(){D();for(let y in n){let R=n[y];for(let W in R){let N=R[W];for(let k in N)h(N[k].object),delete N[k];delete R[W]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let W in R){let N=R[W];for(let k in N)h(N[k].object),delete N[k];delete R[W]}delete n[y.id]}function E(y){for(let R in n){let W=n[R];if(W[y.id]===void 0)continue;let N=W[y.id];for(let k in N)h(N[k].object),delete N[k];delete W[y.id]}}function D(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function qm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,n,1)}function l(c,h,f,u){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Qt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Rn&&!D)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:C,maxSamples:I}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,M=d.clippingState||null;l.value=M,M=h(g,u,S,p);for(let C=0;C!==S;++C)M[C]=t[C];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=p;S!==_;++S,M+=4)a.copy(f[S]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Jm(i){let e=new WeakMap;function t(a,o){return o===Ia?a.mapping=Gi:o===Pa&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ia||o===Pa)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=4,iu=[.125,.215,.35,.446,.526,.582],Ki=20,Yl=new Vi,su=new qe,Zl=null,Jl=0,$l=0,Kl=!1,$i=(1+Math.sqrt(5))/2,Es=1/$i,ru=[new F(-$i,Es,0),new F($i,Es,0),new F(-Es,0,$i),new F(Es,0,$i),new F(0,$i,-Es),new F(0,$i,Es),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zl,Jl,$l),this._renderer.xr.enabled=Kl,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:ws,format:Qt,colorSpace:Fi,depthBuffer:!1},s=au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=Km(r,e,t)}return s}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,s){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(su),h.toneMapping=Yn,h.autoClear=!1;let p=new Oi({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new bt(new Ms,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(su),_=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;po(s,w*S,d>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gi||e.mapping===Wi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ou());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;po(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ru[(s-r-1)%ru.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new bt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],w=0;for(let E=0;E<Ki;++E){let D=E/_,b=Math.exp(-D*D/2);d.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<d.length;E++)d[E]=d[E]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let M=this._sizeLods[s],C=3*M*(s>S-As?s-S+As:0),I=4*(this._cubeSize-M);po(t,C,I,3*M,2*M),l.setRenderTarget(t),l.render(f,Yl)}};function $m(i){let e=[],t=[],n=[],s=i,r=i-As+1+iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-As?l=iu[a-i+As-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),S=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let I=0;I<p;I++){let E=I%3*2/3-1,D=I>2?0:-1,b=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];w.set(b,_*g*I),S.set(u,m*g*I);let y=[I,I,I,I,I,I];M.set(y,d*g*I)}let C=new hn;C.setAttribute("position",new xt(w,_)),C.setAttribute("uv",new xt(S,m)),C.setAttribute("faceIndex",new xt(M,d)),e.push(C),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function au(i,e,t){let n=new nn(i,e,t);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Km(i,e,t){let n=new Float32Array(Ki),s=new F(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ou(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function lu(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function oc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ia||l===Pa,h=l===Gi||l===Wi;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new go(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new go(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function jm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function eg(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(f){let u=[],p=f.index,g=f.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let S=0,M=w.length;S<M;S+=3){let C=w[S+0],I=w[S+1],E=w[S+2];u.push(C,I,I,E,E,C)}}else if(g!==void 0){let w=g.array;_=g.version;for(let S=0,M=w.length/3-1;S<M;S+=3){let C=S+0,I=S+1,E=S+2;u.push(C,I,I,E,E,C)}}else return;let m=new(Vl(u)?Ks:$s)(u,1);m.version=_;let d=r.get(f);d&&e.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function tg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(u,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ng(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let I=new Float32Array(M*C*4*f),E=new Zs(I,M,C,f);E.type=Rn,E.needsUpdate=!0;let D=S*4;for(let y=0;y<f;y++){let R=m[y],W=d[y],N=w[y],k=M*C*4*y;for(let q=0;q<R.count;q++){let V=q*D;p===!0&&(s.fromBufferAttribute(R,q),I[k+V+0]=s.x,I[k+V+1]=s.y,I[k+V+2]=s.z,I[k+V+3]=0),g===!0&&(s.fromBufferAttribute(W,q),I[k+V+4]=s.x,I[k+V+5]=s.y,I[k+V+6]=s.z,I[k+V+7]=0),_===!0&&(s.fromBufferAttribute(N,q),I[k+V+8]=s.x,I[k+V+9]=s.y,I[k+V+10]=s.z,I[k+V+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new Ze(M,C)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Au=new Kt,cu=new zi(1,1),Cu=new Zs,Ru=new aa,Iu=new js,hu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xo(i,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;pu.set(n),i.uniformMatrix2fv(this.addr,!1,pu),wt(t,n)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),wt(t,n)}}function ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),wt(t,n)}}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Bl,r=cu):r=Au,t.setTexture2D(e||r,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ru,s)}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Iu,s)}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cu,s)}function wg(i){switch(i){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Tg(i,e){i.uniform1fv(this.addr,e)}function Eg(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Ag(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Cg(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Rg(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ig(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pg(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lg(i,e){i.uniform1iv(this.addr,e)}function Dg(i,e){i.uniform2iv(this.addr,e)}function Ug(i,e){i.uniform3iv(this.addr,e)}function Ng(i,e){i.uniform4iv(this.addr,e)}function Fg(i,e){i.uniform1uiv(this.addr,e)}function Og(i,e){i.uniform2uiv(this.addr,e)}function Bg(i,e){i.uniform3uiv(this.addr,e)}function zg(i,e){i.uniform4uiv(this.addr,e)}function kg(i,e,t){let n=this.cache,s=e.length,r=xo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Au,r[a])}function Vg(i,e,t){let n=this.cache,s=e.length,r=xo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=xo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Iu,r[a])}function Gg(i,e,t){let n=this.cache,s=e.length,r=xo(t,s);St(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cu,r[a])}function Wg(i){switch(i){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var jl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}},ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wg(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function mu(i,e){i.seq.push(e),i.map[e.id]=e}function Xg(i,e,t){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mu(t,c===void 0?new jl(o,i,e):new ec(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new tc(o),mu(t,f)),t=f}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Xg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qg=37297,Yg=0;function Zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _u=new ke;function Jg(i){je._getMatrix(_u,je.workingColorSpace,i);let e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ws:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Zg(i.getShaderSource(e),a)}else return s}function $g(i,e){let t=Jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Kg(i,e){let t;switch(e){case Lh:t="Linear";break;case Dh:t="Reinhard";break;case Uh:t="Cineon";break;case Nh:t="ACESFilmic";break;case Oh:t="AgX";break;case Bh:t="Neutral";break;case Fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mo=new F;function Qg(){je.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function e0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pr(i){return i!==""}function vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(n0,s0)}var i0=new Map;function s0(i,e){let t=We[e];if(t===void 0){let n=i0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(r0,a0)}function a0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function o0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ba?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function l0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Wi:e="ENVMAP_TYPE_CUBE";break;case ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function c0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Wi&&(e="ENVMAP_MODE_REFRACTION"),e}function h0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ih:e="ENVMAP_BLENDING_MIX";break;case Ph:e="ENVMAP_BLENDING_ADD";break}return e}function u0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=o0(t),c=l0(t),h=c0(t),f=h0(t),u=u0(t),p=jg(t),g=e0(r),_=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pr).join(`
`),d.length>0&&(d+=`
`)):(m=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),d=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?We.tonemapping_pars_fragment:"",t.toneMapping!==Yn?Kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=nc(a),a=vu(a,t),a=yu(a,t),o=nc(o),o=vu(o,t),o=yu(o,t),a=Mu(a),o=Mu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=w+m+a,M=w+d+o,C=gu(s,s.VERTEX_SHADER,S),I=gu(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,I),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(I).trim(),q=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,I);else{let $=xu(s,C,"vertex"),H=xu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+$+`
`+H)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||k==="")&&(V=!1);V&&(R.diagnostics={runnable:q,programLog:W,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:d}})}s.deleteShader(C),s.deleteShader(I),D=new Cs(s,_),b=t0(s,_)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,qg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=I,this}var f0=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sc(e),t.set(e,n)),n}},sc=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function p0(i,e,t,n,s,r,a){let o=new ys,l=new ic,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,W,N){let k=W.fog,q=N.geometry,V=b.isMeshStandardMaterial?W.environment:null,$=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=$&&$.mapping===ar?$.image.height:null,te=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=ae!==void 0?ae.length:0,Oe=0;q.morphAttributes.position!==void 0&&(Oe=1),q.morphAttributes.normal!==void 0&&(Oe=2),q.morphAttributes.color!==void 0&&(Oe=3);let Je,Y,G,ne;if(te){let st=In[te];Je=st.vertexShader,Y=st.fragmentShader}else Je=b.vertexShader,Y=b.fragmentShader,l.update(b),G=l.getVertexShaderID(b),ne=l.getFragmentShaderID(b);let j=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),me=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,Ae=!!b.map,be=!!b.matcap,ze=!!$,A=!!b.aoMap,tt=!!b.lightMap,De=!!b.bumpMap,Te=!!b.normalMap,Se=!!b.displacementMap,at=!!b.emissiveMap,Ce=!!b.metalnessMap,T=!!b.roughnessMap,x=b.anisotropy>0,O=b.clearcoat>0,K=b.dispersion>0,ee=b.iridescence>0,J=b.sheen>0,we=b.transmission>0,ue=x&&!!b.anisotropyMap,_e=O&&!!b.clearcoatMap,Ke=O&&!!b.clearcoatNormalMap,se=O&&!!b.clearcoatRoughnessMap,ve=ee&&!!b.iridescenceMap,Ue=ee&&!!b.iridescenceThicknessMap,Ne=J&&!!b.sheenColorMap,ye=J&&!!b.sheenRoughnessMap,$e=!!b.specularMap,Ge=!!b.specularColorMap,ct=!!b.specularIntensityMap,P=we&&!!b.transmissionMap,ce=we&&!!b.thicknessMap,X=!!b.gradientMap,Q=!!b.alphaMap,pe=b.alphaTest>0,fe=!!b.alphaHash,Ve=!!b.extensions,gt=Yn;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(gt=i.toneMapping);let Ft={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:Je,fragmentShader:Y,defines:b.defines,customVertexShaderID:G,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:me,instancingColor:me&&N.instanceColor!==null,instancingMorph:me&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Fi,alphaToCoverage:!!b.alphaToCoverage,map:Ae,matcap:be,envMap:ze,envMapMode:ze&&$.mapping,envMapCubeUVHeight:H,aoMap:A,lightMap:tt,bumpMap:De,normalMap:Te,displacementMap:u&&Se,emissiveMap:at,normalMapObjectSpace:Te&&b.normalMapType===Hh,normalMapTangentSpace:Te&&b.normalMapType===Ol,metalnessMap:Ce,roughnessMap:T,anisotropy:x,anisotropyMap:ue,clearcoat:O,clearcoatMap:_e,clearcoatNormalMap:Ke,clearcoatRoughnessMap:se,dispersion:K,iridescence:ee,iridescenceMap:ve,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Ne,sheenRoughnessMap:ye,specularMap:$e,specularColorMap:Ge,specularIntensityMap:ct,transmission:we,transmissionMap:P,thicknessMap:ce,gradientMap:X,opaque:b.transparent===!1&&b.blending===Di&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:pe,alphaHash:fe,combine:b.combine,mapUv:Ae&&_(b.map.channel),aoMapUv:A&&_(b.aoMap.channel),lightMapUv:tt&&_(b.lightMap.channel),bumpMapUv:De&&_(b.bumpMap.channel),normalMapUv:Te&&_(b.normalMap.channel),displacementMapUv:Se&&_(b.displacementMap.channel),emissiveMapUv:at&&_(b.emissiveMap.channel),metalnessMapUv:Ce&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:ue&&_(b.anisotropyMap.channel),clearcoatMapUv:_e&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(b.sheenRoughnessMap.channel),specularMapUv:$e&&_(b.specularMap.channel),specularColorMapUv:Ge&&_(b.specularColorMap.channel),specularIntensityMapUv:ct&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:Q&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Te||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(Ae||Q),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:de,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ae&&b.map.isVideoTexture===!0&&je.getTransfer(b.map.colorSpace)===rt,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&je.getTransfer(b.emissiveMap.colorSpace)===rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Dt,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],R;if(y){let W=In[y];R=tu.clone(W.uniforms)}else R=b.uniforms;return R}function C(b,y){let R;for(let W=0,N=h.length;W<N;W++){let k=h[W];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new d0(i,y,b,r),h.push(R)),R}function I(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:C,releaseProgram:I,releaseShaderCache:E,programs:h,dispose:D}}function m0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function g0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Su(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,p,g,_,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=m),e++,d}function o(f,u,p,g,_,m){let d=a(f,u,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(f,u,p,g,_,m){let d=a(f,u,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(f,u){t.length>1&&t.sort(f||g0),n.length>1&&n.sort(u||Su),s.length>1&&s.sort(u||Su)}function h(){for(let f=e,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function _0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wu,i.set(n,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function x0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new qe};break;case"SpotLight":t={position:new F,direction:new F,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function v0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var y0=0;function M0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b0(i){let e=new x0,t=v0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new ht,a=new ht;function o(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,S=0,M=0,C=0,I=0,E=0;c.sort(M0);for(let b=0,y=c.length;b<y;b++){let R=c[b],W=R.color,N=R.intensity,k=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=W.r*N,f+=W.g*N,u+=W.b*N;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],N);E++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,H=t.get(R);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(W).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[_]=V;let $=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,$.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=$.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=q,M++}_++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(W).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let $=R.shadow,H=t.get(R);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==M||D.numSpotMaps!==C||D.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=C,D.numLightProbes=E,n.version=y0++)}function l(c,h){let f=0,u=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let S=c[d];if(S.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Tu(i){let e=new b0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function S0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Tu(i),e.set(s,[o])):r>=a.length?(o=new Tu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var w0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E0(i,e,t){let n=new bs,s=new Ze,r=new Ze,a=new mt,o=new ha({depthPacking:Vh}),l=new ua,c={},h=t.maxTextureSize,f={[Vn]:Xt,[Xt]:Vn,[Dt]:Dt},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:w0,fragmentShader:T0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let d=this.type;this.render=function(I,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),W=i.state;W.setBlending(qn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let N=d!==En&&this.type===En,k=d===En&&this.type!==En;for(let q=0,V=I.length;q<V;q++){let $=I[q],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();if(s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y)),H.map===null||N===!0||k===!0){let xe=this.type!==En?{minFilter:Jt,magFilter:Jt}:{};H.map!==null&&H.map.dispose(),H.map=new nn(s.x,s.y,xe),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ae=H.getViewportCount();for(let xe=0;xe<ae;xe++){let Oe=H.getViewport(xe);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),W.viewport(a),H.updateMatrices($,xe),n=H.getFrustum(),M(E,D,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===En&&w(H,D),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,R)};function w(I,E){let D=e.update(_);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new nn(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(E,null,D,u,_,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(E,null,D,p,_,null)}function S(I,E,D,b){let y=null,R=D.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let W=y.uuid,N=E.uuid,k=c[W];k===void 0&&(k={},c[W]=k);let q=k[N];q===void 0&&(q=y.clone(),k[N]=q,E.addEventListener("dispose",C)),y=q}if(y.visible=E.visible,y.wireframe=E.wireframe,b===En?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:f[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let W=i.properties.get(y);W.light=D}return y}function M(I,E,D,b,y){if(I.visible===!1)return;if(I.layers.test(E.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===En)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,I.matrixWorld);let N=e.update(I),k=I.material;if(Array.isArray(k)){let q=N.groups;for(let V=0,$=q.length;V<$;V++){let H=q[V],te=k[H.materialIndex];if(te&&te.visible){let ae=S(I,te,b,y);I.onBeforeShadow(i,I,E,D,N,ae,H),i.renderBufferDirect(D,null,N,ae,I,H),I.onAfterShadow(i,I,E,D,N,ae,H)}}}else if(k.visible){let q=S(I,k,b,y);I.onBeforeShadow(i,I,E,D,N,q,null),i.renderBufferDirect(D,null,N,q,I,null),I.onAfterShadow(i,I,E,D,N,q,null)}}let W=I.children;for(let N=0,k=W.length;N<k;N++)M(W[N],E,D,b,y)}function C(I){I.target.removeEventListener("dispose",C);for(let D in c){let b=c[D],y=I.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var A0={[Sa]:wa,[Ta]:Ca,[Ea]:Ra,[Ui]:Aa,[wa]:Sa,[Ca]:Ta,[Ra]:Ea,[Aa]:Ui};function C0(i,e){function t(){let P=!1,ce=new mt,X=null,Q=new mt(0,0,0,0);return{setMask:function(pe){X!==pe&&!P&&(i.colorMask(pe,pe,pe,pe),X=pe)},setLocked:function(pe){P=pe},setClear:function(pe,fe,Ve,gt,Ft){Ft===!0&&(pe*=gt,fe*=gt,Ve*=gt),ce.set(pe,fe,Ve,gt),Q.equals(ce)===!1&&(i.clearColor(pe,fe,Ve,gt),Q.copy(ce))},reset:function(){P=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let P=!1,ce=!1,X=null,Q=null,pe=null;return{setReversed:function(fe){if(ce!==fe){let Ve=e.get("EXT_clip_control");ce?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let gt=pe;pe=null,this.setClear(gt)}ce=fe},getReversed:function(){return ce},setTest:function(fe){fe?j(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(fe){X!==fe&&!P&&(i.depthMask(fe),X=fe)},setFunc:function(fe){if(ce&&(fe=A0[fe]),Q!==fe){switch(fe){case Sa:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case Ui:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=fe}},setLocked:function(fe){P=fe},setClear:function(fe){pe!==fe&&(ce&&(fe=1-fe),i.clearDepth(fe),pe=fe)},reset:function(){P=!1,X=null,Q=null,pe=null,ce=!1}}}function s(){let P=!1,ce=null,X=null,Q=null,pe=null,fe=null,Ve=null,gt=null,Ft=null;return{setTest:function(st){P||(st?j(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(st){ce!==st&&!P&&(i.stencilMask(st),ce=st)},setFunc:function(st,pn,Un){(X!==st||Q!==pn||pe!==Un)&&(i.stencilFunc(st,pn,Un),X=st,Q=pn,pe=Un)},setOp:function(st,pn,Un){(fe!==st||Ve!==pn||gt!==Un)&&(i.stencilOp(st,pn,Un),fe=st,Ve=pn,gt=Un)},setLocked:function(st){P=st},setClear:function(st){Ft!==st&&(i.clearStencil(st),Ft=st)},reset:function(){P=!1,ce=null,X=null,Q=null,pe=null,fe=null,Ve=null,gt=null,Ft=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,S=null,M=null,C=null,I=null,E=new qe(0,0,0),D=0,b=!1,y=null,R=null,W=null,N=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=$>=2);let te=null,ae={},xe=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Je=new mt().fromArray(xe),Y=new mt().fromArray(Oe);function G(P,ce,X,Q){let pe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(P,fe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<X;Ve++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ce+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return fe}let ne={};ne[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Ui),De(!1),Te(yl),j(i.CULL_FACE),A(qn);function j(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function de(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function me(P,ce){return f[P]!==ce?(i.bindFramebuffer(P,ce),f[P]=ce,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ce),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ee(P,ce){let X=p,Q=!1;if(P){X=u.get(ce),X===void 0&&(X=[],u.set(ce,X));let pe=P.textures;if(X.length!==pe.length||X[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ve=pe.length;fe<Ve;fe++)X[fe]=i.COLOR_ATTACHMENT0+fe;X.length=pe.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function Ae(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let be={[oi]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};be[mh]=i.MIN,be[gh]=i.MAX;let ze={[_h]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[jr]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[Sh]:i.DST_COLOR,[Mh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function A(P,ce,X,Q,pe,fe,Ve,gt,Ft,st){if(P===qn){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),P!==dh){if(P!==m||st!==b){if((d!==oi||M!==oi)&&(i.blendEquation(i.FUNC_ADD),d=oi,M=oi),st)switch(P){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,S=null,C=null,I=null,E.set(0,0,0),D=0,m=P,b=st}return}pe=pe||ce,fe=fe||X,Ve=Ve||Q,(ce!==d||pe!==M)&&(i.blendEquationSeparate(be[ce],be[pe]),d=ce,M=pe),(X!==w||Q!==S||fe!==C||Ve!==I)&&(i.blendFuncSeparate(ze[X],ze[Q],ze[fe],ze[Ve]),w=X,S=Q,C=fe,I=Ve),(gt.equals(E)===!1||Ft!==D)&&(i.blendColor(gt.r,gt.g,gt.b,Ft),E.copy(gt),D=Ft),m=P,b=!1}function tt(P,ce){P.side===Dt?de(i.CULL_FACE):j(i.CULL_FACE);let X=P.side===Xt;ce&&(X=!X),De(X),P.blending===Di&&P.transparent===!1?A(qn):A(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Q=P.stencilWrite;o.setTest(Q),Q&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),at(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function Te(P){P!==hh?(j(i.CULL_FACE),P!==R&&(P===yl?i.cullFace(i.BACK):P===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),R=P}function Se(P){P!==W&&(V&&i.lineWidth(P),W=P)}function at(P,ce,X){P?(j(i.POLYGON_OFFSET_FILL),(N!==ce||k!==X)&&(i.polygonOffset(ce,X),N=ce,k=X)):de(i.POLYGON_OFFSET_FILL)}function Ce(P){P?j(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+q-1),te!==P&&(i.activeTexture(P),te=P)}function x(P,ce,X){X===void 0&&(te===null?X=i.TEXTURE0+q-1:X=te);let Q=ae[X];Q===void 0&&(Q={type:void 0,texture:void 0},ae[X]=Q),(Q.type!==P||Q.texture!==ce)&&(te!==X&&(i.activeTexture(X),te=X),i.bindTexture(P,ce||ne[P]),Q.type=P,Q.texture=ce)}function O(){let P=ae[te];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ne(P){Je.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Je.copy(P))}function ye(P){Y.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function $e(P,ce){let X=c.get(ce);X===void 0&&(X=new WeakMap,c.set(ce,X));let Q=X.get(P);Q===void 0&&(Q=i.getUniformBlockIndex(ce,P.name),X.set(P,Q))}function Ge(P,ce){let Q=c.get(ce).get(P);l.get(ce)!==Q&&(i.uniformBlockBinding(ce,Q,P.__bindingPointIndex),l.set(ce,Q))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,ae={},f={},u=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,S=null,M=null,C=null,I=null,E=new qe(0,0,0),D=0,b=!1,y=null,R=null,W=null,N=null,k=null,Je.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:de,bindFramebuffer:me,drawBuffers:Ee,useProgram:Ae,setBlending:A,setMaterial:tt,setFlipSided:De,setCullFace:Te,setLineWidth:Se,setPolygonOffset:at,setScissorTest:Ce,activeTexture:T,bindTexture:x,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:ve,texImage3D:Ue,updateUBOMapping:$e,uniformBlockBinding:Ge,texStorage2D:Ke,texStorage3D:se,texSubImage2D:J,texSubImage3D:we,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:Ne,viewport:ye,reset:ct}}function R0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):qs("canvas")}function _(T,x,O){let K=1,ee=Ce(T);if((ee.width>O||ee.height>O)&&(K=O/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(K*ee.width),we=Math.floor(K*ee.height);f===void 0&&(f=g(J,we));let ue=x?g(J,we):f;return ue.width=J,ue.height=we,ue.getContext("2d").drawImage(T,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+we+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,x,O,K,ee=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=x;if(x===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),x===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),x===i.RGBA){let we=ee?Ws:je.getTransfer(K);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=we===rt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(T,x){let O;return T?x===null||x===Cn||x===Xi?O=i.DEPTH24_STENCIL8:x===Rn?O=i.DEPTH32F_STENCIL8:x===Ss&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===Xi?O=i.DEPTH_COMPONENT24:x===Rn?O=i.DEPTH_COMPONENT32F:x===Ss&&(O=i.DEPTH_COMPONENT16),O}function C(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Jt&&T.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function I(T){let x=T.target;x.removeEventListener("dispose",I),D(x),x.isVideoTexture&&h.delete(x)}function E(T){let x=T.target;x.removeEventListener("dispose",E),y(x)}function D(T){let x=n.get(T);if(x.__webglInit===void 0)return;let O=T.source,K=u.get(O);if(K){let ee=K[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(T),Object.keys(K).length===0&&u.delete(O)}n.remove(T)}function b(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let O=T.source,K=u.get(O);delete K[x.__cacheKey],a.memory.textures--}function y(T){let x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ee=0;ee<x.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(x.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let O=T.textures;for(let K=0,ee=O.length;K<ee;K++){let J=n.get(O[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(O[K])}n.remove(T)}let R=0;function W(){R=0}function N(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function k(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function q(T,x){let O=n.get(T);if(T.isVideoTexture&&Se(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,x);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function V(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function $(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,x);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function H(T,x){let O=n.get(T);if(T.version>0&&O.__version!==T.version){G(O,T,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let te={[ta]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},ae={[Jt]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},xe={[Gh]:i.NEVER,[Jh]:i.ALWAYS,[Wh]:i.LESS,[Bl]:i.LEQUAL,[Xh]:i.EQUAL,[Zh]:i.GEQUAL,[qh]:i.GREATER,[Yh]:i.NOTEQUAL};function Oe(T,x){if(x.type===Rn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===La||x.magFilter===or||x.magFilter===di||x.minFilter===$t||x.minFilter===La||x.minFilter===or||x.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,te[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,te[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,te[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ae[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ae[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Jt||x.minFilter!==or&&x.minFilter!==di||x.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(T,x){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",I));let K=x.source,ee=u.get(K);ee===void 0&&(ee={},u.set(K,ee));let J=k(x);if(J!==T.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[J].usedTimes++;let we=ee[T.__cacheKey];we!==void 0&&(ee[T.__cacheKey].usedTimes--,we.usedTimes===0&&b(x)),T.__cacheKey=J,T.__webglTexture=ee[J].texture}return O}function Y(T,x,O){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let ee=Je(T,x),J=x.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+O);let we=n.get(J);if(J.version!==we.__version||ee===!0){t.activeTexture(i.TEXTURE0+O);let ue=je.getPrimaries(je.workingColorSpace),_e=x.colorSpace===Zn?null:je.getPrimaries(x.colorSpace),Ke=x.colorSpace===Zn||ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let se=_(x.image,!1,s.maxTextureSize);se=at(x,se);let ve=r.convert(x.format,x.colorSpace),Ue=r.convert(x.type),Ne=S(x.internalFormat,ve,Ue,x.colorSpace,x.isVideoTexture);Oe(K,x);let ye,$e=x.mipmaps,Ge=x.isVideoTexture!==!0,ct=we.__version===void 0||ee===!0,P=J.dataReady,ce=C(x,se);if(x.isDepthTexture)Ne=M(x.format===Ni,x.type),ct&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ne,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ne,se.width,se.height,0,ve,Ue,null));else if(x.isDataTexture)if($e.length>0){Ge&&ct&&t.texStorage2D(i.TEXTURE_2D,ce,Ne,$e[0].width,$e[0].height);for(let X=0,Q=$e.length;X<Q;X++)ye=$e[X],Ge?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ye.width,ye.height,ve,Ue,ye.data):t.texImage2D(i.TEXTURE_2D,X,Ne,ye.width,ye.height,0,ve,Ue,ye.data);x.generateMipmaps=!1}else Ge?(ct&&t.texStorage2D(i.TEXTURE_2D,ce,Ne,se.width,se.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,ve,Ue,se.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,se.width,se.height,0,ve,Ue,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ge&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Ne,$e[0].width,$e[0].height,se.depth);for(let X=0,Q=$e.length;X<Q;X++)if(ye=$e[X],x.format!==Qt)if(ve!==null)if(Ge){if(P)if(x.layerUpdates.size>0){let pe=ql(ye.width,ye.height,x.format,x.type);for(let fe of x.layerUpdates){let Ve=ye.data.subarray(fe*pe/ye.data.BYTES_PER_ELEMENT,(fe+1)*pe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,fe,ye.width,ye.height,1,ve,Ve)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ye.width,ye.height,se.depth,ve,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ne,ye.width,ye.height,se.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ye.width,ye.height,se.depth,ve,Ue,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Ne,ye.width,ye.height,se.depth,0,ve,Ue,ye.data)}else{Ge&&ct&&t.texStorage2D(i.TEXTURE_2D,ce,Ne,$e[0].width,$e[0].height);for(let X=0,Q=$e.length;X<Q;X++)ye=$e[X],x.format!==Qt?ve!==null?Ge?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Ne,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ye.width,ye.height,ve,Ue,ye.data):t.texImage2D(i.TEXTURE_2D,X,Ne,ye.width,ye.height,0,ve,Ue,ye.data)}else if(x.isDataArrayTexture)if(Ge){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,Ne,se.width,se.height,se.depth),P)if(x.layerUpdates.size>0){let X=ql(se.width,se.height,x.format,x.type);for(let Q of x.layerUpdates){let pe=se.data.subarray(Q*X/se.data.BYTES_PER_ELEMENT,(Q+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,se.width,se.height,1,ve,Ue,pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Ue,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,se.width,se.height,se.depth,0,ve,Ue,se.data);else if(x.isData3DTexture)Ge?(ct&&t.texStorage3D(i.TEXTURE_3D,ce,Ne,se.width,se.height,se.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Ue,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,se.width,se.height,se.depth,0,ve,Ue,se.data);else if(x.isFramebufferTexture){if(ct)if(Ge)t.texStorage2D(i.TEXTURE_2D,ce,Ne,se.width,se.height);else{let X=se.width,Q=se.height;for(let pe=0;pe<ce;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ne,X,Q,0,ve,Ue,null),X>>=1,Q>>=1}}else if($e.length>0){if(Ge&&ct){let X=Ce($e[0]);t.texStorage2D(i.TEXTURE_2D,ce,Ne,X.width,X.height)}for(let X=0,Q=$e.length;X<Q;X++)ye=$e[X],Ge?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve,Ue,ye):t.texImage2D(i.TEXTURE_2D,X,Ne,ve,Ue,ye);x.generateMipmaps=!1}else if(Ge){if(ct){let X=Ce(se);t.texStorage2D(i.TEXTURE_2D,ce,Ne,X.width,X.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ue,se)}else t.texImage2D(i.TEXTURE_2D,0,Ne,ve,Ue,se);m(x)&&d(K),we.__version=J.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function G(T,x,O){if(x.image.length!==6)return;let K=Je(T,x),ee=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let J=n.get(ee);if(ee.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+O);let we=je.getPrimaries(je.workingColorSpace),ue=x.colorSpace===Zn?null:je.getPrimaries(x.colorSpace),_e=x.colorSpace===Zn||we===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ke=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!Ke&&!se?ve[Q]=_(x.image[Q],!0,s.maxCubemapSize):ve[Q]=se?x.image[Q].image:x.image[Q],ve[Q]=at(x,ve[Q]);let Ue=ve[0],Ne=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),$e=S(x.internalFormat,Ne,ye,x.colorSpace),Ge=x.isVideoTexture!==!0,ct=J.__version===void 0||K===!0,P=ee.dataReady,ce=C(x,Ue);Oe(i.TEXTURE_CUBE_MAP,x);let X;if(Ke){Ge&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,$e,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){X=ve[Q].mipmaps;for(let pe=0;pe<X.length;pe++){let fe=X[pe];x.format!==Qt?Ne!==null?Ge?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,fe.width,fe.height,Ne,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,$e,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,fe.width,fe.height,Ne,ye,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,$e,fe.width,fe.height,0,Ne,ye,fe.data)}}}else{if(X=x.mipmaps,Ge&&ct){X.length>0&&ce++;let Q=Ce(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,$e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(se){Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,Ne,ye,ve[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,ve[Q].width,ve[Q].height,0,Ne,ye,ve[Q].data);for(let pe=0;pe<X.length;pe++){let Ve=X[pe].image[Q].image;Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,Ve.width,Ve.height,Ne,ye,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,$e,Ve.width,Ve.height,0,Ne,ye,Ve.data)}}else{Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ne,ye,ve[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$e,Ne,ye,ve[Q]);for(let pe=0;pe<X.length;pe++){let fe=X[pe];Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,Ne,ye,fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,$e,Ne,ye,fe.image[Q])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),J.__version=ee.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ne(T,x,O,K,ee,J){let we=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),_e=S(O.internalFormat,we,ue,O.colorSpace),Ke=n.get(x),se=n.get(O);if(se.__renderTarget=x,!Ke.__hasExternalTextures){let ve=Math.max(1,x.width>>J),Ue=Math.max(1,x.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,_e,ve,Ue,x.depth,0,we,ue,null):t.texImage2D(ee,J,_e,ve,Ue,0,we,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Te(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,se.__webglTexture,0,De(x)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,se.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(T,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let K=x.depthTexture,ee=K&&K.isDepthTexture?K.type:null,J=M(x.stencilBuffer,ee),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=De(x);Te(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,T)}else{let K=x.textures;for(let ee=0;ee<K.length;ee++){let J=K[ee],we=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),_e=S(J.internalFormat,we,ue,J.colorSpace),Ke=De(x);O&&Te(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,_e,x.width,x.height):Te(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,_e,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_e,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);let ee=K.__webglTexture,J=De(x);if(x.depthTexture.format===Li)Te(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(x.depthTexture.format===Ni)Te(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function me(T){let x=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=K}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");de(x.__webglFramebuffer,T)}else if(O){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),j(x.__webglDepthbuffer[K],T,!1);else{let ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),j(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(T,x,O){let K=n.get(T);x!==void 0&&ne(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&me(T)}function Ae(T){let x=T.texture,O=n.get(T),K=n.get(x);T.addEventListener("dispose",E);let ee=T.textures,J=T.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),J){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let _e=0;_e<x.mipmaps.length;_e++)O.__webglFramebuffer[ue][_e]=i.createFramebuffer()}else O.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)O.__webglFramebuffer[ue]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(we)for(let ue=0,_e=ee.length;ue<_e;ue++){let Ke=n.get(ee[ue]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Te(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){let _e=ee[ue];O.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let Ke=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),ve=S(_e.internalFormat,Ke,se,_e.colorSpace,T.isXRRenderTarget===!0),Ue=De(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),j(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)ne(O.__webglFramebuffer[ue][_e],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else ne(O.__webglFramebuffer[ue],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ue=0,_e=ee.length;ue<_e;ue++){let Ke=ee[ue],se=n.get(Ke);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),Oe(i.TEXTURE_2D,Ke),ne(O.__webglFramebuffer,T,Ke,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(Ke)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,K.__webglTexture),Oe(ue,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)ne(O.__webglFramebuffer[_e],T,x,i.COLOR_ATTACHMENT0,ue,_e);else ne(O.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,ue,0);m(x)&&d(ue),t.unbindTexture()}T.depthBuffer&&me(T)}function be(T){let x=T.textures;for(let O=0,K=x.length;O<K;O++){let ee=x[O];if(m(ee)){let J=w(T),we=n.get(ee).__webglTexture;t.bindTexture(J,we),d(J),t.unbindTexture()}}}let ze=[],A=[];function tt(T){if(T.samples>0){if(Te(T)===!1){let x=T.textures,O=T.width,K=T.height,ee=i.COLOR_BUFFER_BIT,J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(T),ue=x.length>1;if(ue)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let Ke=n.get(x[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,ee,i.NEAREST),l===!0&&(ze.length=0,A.length=0,ze.push(i.COLOR_ATTACHMENT0+_e),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ze.push(J),A.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let Ke=n.get(x[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function De(T){return Math.min(s.maxSamples,T.samples)}function Te(T){let x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Se(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function at(T,x){let O=T.colorSpace,K=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Fi&&O!==Zn&&(je.getTransfer(O)===rt?(K!==Qt||ee!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=W,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Ee,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Te}function I0(i,e){function t(n,s=Zn){let r,a=je.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.BYTE;if(n===Cl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Pl)return i.RGB;if(n===Qt)return i.RGBA;if(n===Ll)return i.LUMINANCE;if(n===Dl)return i.LUMINANCE_ALPHA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Nl)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Va||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return a===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===eo||n===to||n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dr||n===ao||n===oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dr)return a===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===lo||n===co||n===ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var P0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,_=new rc,m=t.getContextAttributes(),d=null,w=null,S=[],M=[],C=new Ze,I=null,E=new zt;E.viewport=new mt;let D=new zt;D.viewport=new mt;let b=[E,D],y=new Ma,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let G=S[Y];return G===void 0&&(G=new mr,S[Y]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Y){let G=S[Y];return G===void 0&&(G=new mr,S[Y]=G),G.getGripSpace()},this.getHand=function(Y){let G=S[Y];return G===void 0&&(G=new mr,S[Y]=G),G.getHandSpace()};function N(Y){let G=M.indexOf(Y.inputSource);if(G===-1)return;let ne=S[G];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||a),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<S.length;Y++){let G=M[Y];G!==null&&(M[Y]=null,S[Y].disconnect(G))}R=null,W=null,_.reset(),e.setRenderTarget(d),p=null,u=null,f=null,s=null,w=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let G={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new nn(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:An,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let G=null,ne=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=m.stencil?Ni:Li,ne=m.stencil?Xi:Cn);let de={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new nn(u.textureWidth,u.textureHeight,{format:Qt,type:An,depthTexture:new zi(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(Y){for(let G=0;G<Y.removed.length;G++){let ne=Y.removed[G],j=M.indexOf(ne);j>=0&&(M[j]=null,S[j].disconnect(ne))}for(let G=0;G<Y.added.length;G++){let ne=Y.added[G],j=M.indexOf(ne);if(j===-1){for(let me=0;me<S.length;me++)if(me>=M.length){M.push(ne),j=me;break}else if(M[me]===null){M[me]=ne,j=me;break}if(j===-1)break}let de=S[j];de&&de.connect(ne)}}let V=new F,$=new F;function H(Y,G,ne){V.setFromMatrixPosition(G.matrixWorld),$.setFromMatrixPosition(ne.matrixWorld);let j=V.distanceTo($),de=G.projectionMatrix.elements,me=ne.projectionMatrix.elements,Ee=de[14]/(de[10]-1),Ae=de[14]/(de[10]+1),be=(de[9]+1)/de[5],ze=(de[9]-1)/de[5],A=(de[8]-1)/de[0],tt=(me[8]+1)/me[0],De=Ee*A,Te=Ee*tt,Se=j/(-A+tt),at=Se*-A;if(G.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(at),Y.translateZ(Se),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),de[10]===-1)Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Ce=Ee+Se,T=Ae+Se,x=De-at,O=Te+(j-at),K=be*Ae/T*Ce,ee=ze*Ae/T*Ce;Y.projectionMatrix.makePerspective(x,O,K,ee,Ce,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,G){G===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(G.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let G=Y.near,ne=Y.far;_.texture!==null&&(_.depthNear>0&&(G=_.depthNear),_.depthFar>0&&(ne=_.depthFar)),y.near=D.near=E.near=G,y.far=D.far=E.far=ne,(R!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,W=y.far),E.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,y.layers.mask=E.layers.mask|D.layers.mask;let j=Y.parent,de=y.cameras;te(y,j);for(let me=0;me<de.length;me++)te(de[me],j);de.length===2?H(y,E,D):y.projectionMatrix.copy(E.projectionMatrix),ae(Y,y,j)};function ae(Y,G,ne){ne===null?Y.matrix.copy(G.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(G.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xe=null;function Oe(Y,G){if(h=G.getViewerPose(c||a),g=G,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let j=!1;ne.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let me=0;me<ne.length;me++){let Ee=ne[me],Ae=null;if(p!==null)Ae=p.getViewport(Ee);else{let ze=f.getViewSubImage(u,Ee);Ae=ze.viewport,me===0&&(e.setRenderTargetTextures(w,ze.colorTexture,u.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(w))}let be=b[me];be===void 0&&(be=new zt,be.layers.enable(me),be.viewport=new mt,b[me]=be),be.matrix.fromArray(Ee.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ee.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),me===0&&(y.matrix.copy(be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(be)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){let me=f.getDepthInformation(ne[0]);me&&me.isValid&&me.texture&&_.init(e,me,s.renderState)}}for(let ne=0;ne<S.length;ne++){let j=M[ne],de=S[ne];j!==null&&de!==void 0&&de.update(j,G,c||a)}xe&&xe(Y,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let Je=new Eu;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(Y){xe=Y},this.dispose=function(){}}},Ji=new vn,U0=new ht;function N0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Hl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),S=w.envMap,M=w.envMapRotation;S&&(m.envMap.value=S,Ji.copy(M),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Ji)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let M=S.program;n.uniformBlockBinding(w,M)}function c(w,S){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let C=S.program;n.updateUBOMapping(w,C);let I=e.render.frame;r[w.id]!==I&&(u(w),r[w.id]=I)}function h(w){let S=f();w.__bindingPointIndex=S;let M=i.createBuffer(),C=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let S=s[w.id],M=w.uniforms,C=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let I=0,E=M.length;I<E;I++){let D=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,y=D.length;b<y;b++){let R=D[b];if(p(R,I,b,C)===!0){let W=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],k=0;for(let q=0;q<N.length;q++){let V=N[q],$=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,W+k,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,M,C){let I=w.value,E=S+"_"+M;if(C[E]===void 0)return typeof I=="number"||typeof I=="boolean"?C[E]=I:C[E]=I.clone(),!0;{let D=C[E];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return C[E]=I,!0}else if(D.equals(I)===!1)return D.copy(I),!0}return!1}function g(w){let S=w.uniforms,M=0,C=16;for(let E=0,D=S.length;E<D;E++){let b=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,R=b.length;y<R;y++){let W=b[y],N=Array.isArray(W.value)?W.value:[W.value];for(let k=0,q=N.length;k<q;k++){let V=N[k],$=_(V),H=M%C,te=H%$.boundary,ae=H+te;M+=te,ae!==0&&C-ae<$.storage&&(M+=C-ae),W.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=$.storage}}}let I=M%C;return I>0&&(M+=C-I),w.__size=M,w.__cache={},this}function _(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var _o=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Yn,this.toneMappingExposure=1;let M=this,C=!1,I=0,E=0,D=null,b=-1,y=null,R=new mt,W=new mt,N=null,k=new qe(0),q=0,V=t.width,$=t.height,H=1,te=null,ae=null,xe=new mt(0,0,V,$),Oe=new mt(0,0,V,$),Je=!1,Y=new bs,G=!1,ne=!1,j=new ht,de=new ht,me=new F,Ee=new mt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function ze(){return D===null?H:1}let A=n;function tt(v,L){return t.getContext(v,L)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),A===null){let L="webgl2";if(A=tt(L,v),A===null)throw tt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let De,Te,Se,at,Ce,T,x,O,K,ee,J,we,ue,_e,Ke,se,ve,Ue,Ne,ye,$e,Ge,ct,P;function ce(){De=new jm(A),De.init(),Ge=new I0(A,De),Te=new Ym(A,De,e,Ge),Se=new C0(A,De),Te.reverseDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),at=new ng(A),Ce=new m0,T=new R0(A,De,Se,Ce,Te,Ge,at),x=new Jm(M),O=new Qm(M),K=new cf(A),ct=new Xm(A,K),ee=new eg(A,K,at,ct),J=new sg(A,ee,K,at),Ne=new ig(A,Te,T),se=new Zm(Ce),we=new p0(M,x,O,De,Te,ct,se),ue=new N0(M,Ce),_e=new _0,Ke=new S0(De),Ue=new Wm(M,x,O,Se,J,p,l),ve=new E0(M,J,Te),P=new F0(A,at,Te,Se),ye=new qm(A,De,at),$e=new tg(A,De,at),at.programs=we.programs,M.capabilities=Te,M.extensions=De,M.properties=Ce,M.renderLists=_e,M.shadowMap=ve,M.state=Se,M.info=at}ce();let X=new ac(M,A);this.xr=X,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=De.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=De.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(V,$,!1))},this.getSize=function(v){return v.set(V,$)},this.setSize=function(v,L,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=v,$=L,t.width=Math.floor(v*H),t.height=Math.floor(L*H),B===!0&&(t.style.width=v+"px",t.style.height=L+"px"),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(V*H,$*H).floor()},this.setDrawingBufferSize=function(v,L,B){V=v,$=L,H=B,t.width=Math.floor(v*B),t.height=Math.floor(L*B),this.setViewport(0,0,v,L)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(xe)},this.setViewport=function(v,L,B,z){v.isVector4?xe.set(v.x,v.y,v.z,v.w):xe.set(v,L,B,z),Se.viewport(R.copy(xe).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(Oe)},this.setScissor=function(v,L,B,z){v.isVector4?Oe.set(v.x,v.y,v.z,v.w):Oe.set(v,L,B,z),Se.scissor(W.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(v){Se.setScissorTest(Je=v)},this.setOpaqueSort=function(v){te=v},this.setTransparentSort=function(v){ae=v},this.getClearColor=function(v){return v.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(v=!0,L=!0,B=!0){let z=0;if(v){let U=!1;if(D!==null){let ie=D.texture.format;U=ie===Ba||ie===Oa||ie===Fa}if(U){let ie=D.texture.type,he=ie===An||ie===Cn||ie===Ss||ie===Xi||ie===Ua||ie===Na,ge=Ue.getClearColor(),Me=Ue.getClearAlpha(),Fe=ge.r,Be=ge.g,Re=ge.b;he?(g[0]=Fe,g[1]=Be,g[2]=Re,g[3]=Me,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Fe,_[1]=Be,_[2]=Re,_[3]=Me,A.clearBufferiv(A.COLOR,0,_))}else z|=A.COLOR_BUFFER_BIT}L&&(z|=A.DEPTH_BUFFER_BIT),B&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ue.dispose(),_e.dispose(),Ke.dispose(),Ce.dispose(),x.dispose(),O.dispose(),J.dispose(),ct.dispose(),P.dispose(),we.dispose(),X.dispose(),X.removeEventListener("sessionstart",Nc),X.removeEventListener("sessionend",Fc),Ti.stop()};function Q(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let v=at.autoReset,L=ve.enabled,B=ve.autoUpdate,z=ve.needsUpdate,U=ve.type;ce(),at.autoReset=v,ve.enabled=L,ve.autoUpdate=B,ve.needsUpdate=z,ve.type=U}function fe(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ve(v){let L=v.target;L.removeEventListener("dispose",Ve),gt(L)}function gt(v){Ft(v),Ce.remove(v)}function Ft(v){let L=Ce.get(v).programs;L!==void 0&&(L.forEach(function(B){we.releaseProgram(B)}),v.isShaderMaterial&&we.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,B,z,U,ie){L===null&&(L=Ae);let he=U.isMesh&&U.matrixWorld.determinant()<0,ge=dd(v,L,B,z,U);Se.setMaterial(z,he);let Me=B.index,Fe=1;if(z.wireframe===!0){if(Me=ee.getWireframeAttribute(B),Me===void 0)return;Fe=2}let Be=B.drawRange,Re=B.attributes.position,Qe=Be.start*Fe,nt=(Be.start+Be.count)*Fe;ie!==null&&(Qe=Math.max(Qe,ie.start*Fe),nt=Math.min(nt,(ie.start+ie.count)*Fe)),Me!==null?(Qe=Math.max(Qe,0),nt=Math.min(nt,Me.count)):Re!=null&&(Qe=Math.max(Qe,0),nt=Math.min(nt,Re.count));let yt=nt-Qe;if(yt<0||yt===1/0)return;ct.setup(U,z,ge,B,Me);let _t,et=ye;if(Me!==null&&(_t=K.get(Me),et=$e,et.setIndex(_t)),U.isMesh)z.wireframe===!0?(Se.setLineWidth(z.wireframeLinewidth*ze()),et.setMode(A.LINES)):et.setMode(A.TRIANGLES);else if(U.isLine){let Pe=z.linewidth;Pe===void 0&&(Pe=1),Se.setLineWidth(Pe*ze()),U.isLineSegments?et.setMode(A.LINES):U.isLineLoop?et.setMode(A.LINE_LOOP):et.setMode(A.LINE_STRIP)}else U.isPoints?et.setMode(A.POINTS):U.isSprite&&et.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)et.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))et.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Pe=U._multiDrawStarts,Pt=U._multiDrawCounts,it=U._multiDrawCount,mn=Me?K.get(Me).bytesPerElement:1,is=Ce.get(z).currentProgram.getUniforms();for(let jt=0;jt<it;jt++)is.setValue(A,"_gl_DrawID",jt),et.render(Pe[jt]/mn,Pt[jt])}else if(U.isInstancedMesh)et.renderInstances(Qe,yt,U.count);else if(B.isInstancedBufferGeometry){let Pe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Pt=Math.min(B.instanceCount,Pe);et.renderInstances(Qe,yt,Pt)}else et.render(Qe,yt)};function st(v,L,B){v.transparent===!0&&v.side===Dt&&v.forceSinglePass===!1?(v.side=Xt,v.needsUpdate=!0,Lr(v,L,B),v.side=Vn,v.needsUpdate=!0,Lr(v,L,B),v.side=Dt):Lr(v,L,B)}this.compile=function(v,L,B=null){B===null&&(B=v),d=Ke.get(B),d.init(L),S.push(d),B.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),v!==B&&v.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let z=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ie=U.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){let ge=ie[he];st(ge,B,U),z.add(ge)}else st(ie,B,U),z.add(ie)}),S.pop(),d=null,z},this.compileAsync=function(v,L,B=null){let z=this.compile(v,L,B);return new Promise(U=>{function ie(){if(z.forEach(function(he){Ce.get(he).currentProgram.isReady()&&z.delete(he)}),z.size===0){U(v);return}setTimeout(ie,10)}De.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let pn=null;function Un(v){pn&&pn(v)}function Nc(){Ti.stop()}function Fc(){Ti.start()}let Ti=new Eu;Ti.setAnimationLoop(Un),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(v){pn=v,X.setAnimationLoop(v),v===null?Ti.stop():Ti.start()},X.addEventListener("sessionstart",Nc),X.addEventListener("sessionend",Fc),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,L,D),d=Ke.get(v,S.length),d.init(L),S.push(d),de.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y.setFromProjectionMatrix(de),ne=this.localClippingEnabled,G=se.init(this.clippingPlanes,ne),m=_e.get(v,w.length),m.init(),w.push(m),X.enabled===!0&&X.isPresenting===!0){let ie=M.xr.getDepthSensingMesh();ie!==null&&zo(ie,L,-1/0,M.sortObjects)}zo(v,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(te,ae),be=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,be&&Ue.addToRenderList(m,v),this.info.render.frame++,G===!0&&se.beginShadows();let B=d.state.shadowsArray;ve.render(B,v,L),G===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(d.setupLights(),L.isArrayCamera){let ie=L.cameras;if(U.length>0)for(let he=0,ge=ie.length;he<ge;he++){let Me=ie[he];Bc(z,U,v,Me)}be&&Ue.render(v);for(let he=0,ge=ie.length;he<ge;he++){let Me=ie[he];Oc(m,v,Me,Me.viewport)}}else U.length>0&&Bc(z,U,v,L),be&&Ue.render(v),Oc(m,v,L);D!==null&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(M,v,L),ct.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],G===!0&&se.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function zo(v,L,B,z){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Y.intersectsSprite(v)){z&&Ee.setFromMatrixPosition(v.matrixWorld).applyMatrix4(de);let he=J.update(v),ge=v.material;ge.visible&&m.push(v,he,ge,B,Ee.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Y.intersectsObject(v))){let he=J.update(v),ge=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ee.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ee.copy(he.boundingSphere.center)),Ee.applyMatrix4(v.matrixWorld).applyMatrix4(de)),Array.isArray(ge)){let Me=he.groups;for(let Fe=0,Be=Me.length;Fe<Be;Fe++){let Re=Me[Fe],Qe=ge[Re.materialIndex];Qe&&Qe.visible&&m.push(v,he,Qe,B,Ee.z,Re)}}else ge.visible&&m.push(v,he,ge,B,Ee.z,null)}}let ie=v.children;for(let he=0,ge=ie.length;he<ge;he++)zo(ie[he],L,B,z)}function Oc(v,L,B,z){let U=v.opaque,ie=v.transmissive,he=v.transparent;d.setupLightsView(B),G===!0&&se.setGlobalState(M.clippingPlanes,B),z&&Se.viewport(R.copy(z)),U.length>0&&Pr(U,L,B),ie.length>0&&Pr(ie,L,B),he.length>0&&Pr(he,L,B),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Bc(v,L,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new nn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?ws:An,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let ie=d.state.transmissionRenderTarget[z.id],he=z.viewport||R;ie.setSize(he.z,he.w);let ge=M.getRenderTarget();M.setRenderTarget(ie),M.getClearColor(k),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),be&&Ue.render(B);let Me=M.toneMapping;M.toneMapping=Yn;let Fe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),G===!0&&se.setGlobalState(M.clippingPlanes,z),Pr(v,B,z),T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie),De.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Re=0,Qe=L.length;Re<Qe;Re++){let nt=L[Re],yt=nt.object,_t=nt.geometry,et=nt.material,Pe=nt.group;if(et.side===Dt&&yt.layers.test(z.layers)){let Pt=et.side;et.side=Xt,et.needsUpdate=!0,zc(yt,B,z,_t,et,Pe),et.side=Pt,et.needsUpdate=!0,Be=!0}}Be===!0&&(T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie))}M.setRenderTarget(ge),M.setClearColor(k,q),Fe!==void 0&&(z.viewport=Fe),M.toneMapping=Me}function Pr(v,L,B){let z=L.isScene===!0?L.overrideMaterial:null;for(let U=0,ie=v.length;U<ie;U++){let he=v[U],ge=he.object,Me=he.geometry,Fe=z===null?he.material:z,Be=he.group;ge.layers.test(B.layers)&&zc(ge,L,B,Me,Fe,Be)}}function zc(v,L,B,z,U,ie){v.onBeforeRender(M,L,B,z,U,ie),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(M,L,B,z,v,ie),U.transparent===!0&&U.side===Dt&&U.forceSinglePass===!1?(U.side=Xt,U.needsUpdate=!0,M.renderBufferDirect(B,L,z,U,v,ie),U.side=Vn,U.needsUpdate=!0,M.renderBufferDirect(B,L,z,U,v,ie),U.side=Dt):M.renderBufferDirect(B,L,z,U,v,ie),v.onAfterRender(M,L,B,z,U,ie)}function Lr(v,L,B){L.isScene!==!0&&(L=Ae);let z=Ce.get(v),U=d.state.lights,ie=d.state.shadowsArray,he=U.state.version,ge=we.getParameters(v,U.state,ie,L,B),Me=we.getProgramCacheKey(ge),Fe=z.programs;z.environment=v.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(v.isMeshStandardMaterial?O:x).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Fe===void 0&&(v.addEventListener("dispose",Ve),Fe=new Map,z.programs=Fe);let Be=Fe.get(Me);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===he)return Vc(v,ge),Be}else ge.uniforms=we.getUniforms(v),v.onBeforeCompile(ge,M),Be=we.acquireProgram(ge,Me),Fe.set(Me,Be),z.uniforms=ge.uniforms;let Re=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Re.clippingPlanes=se.uniform),Vc(v,ge),z.needsLights=pd(v),z.lightsStateVersion=he,z.needsLights&&(Re.ambientLightColor.value=U.state.ambient,Re.lightProbe.value=U.state.probe,Re.directionalLights.value=U.state.directional,Re.directionalLightShadows.value=U.state.directionalShadow,Re.spotLights.value=U.state.spot,Re.spotLightShadows.value=U.state.spotShadow,Re.rectAreaLights.value=U.state.rectArea,Re.ltc_1.value=U.state.rectAreaLTC1,Re.ltc_2.value=U.state.rectAreaLTC2,Re.pointLights.value=U.state.point,Re.pointLightShadows.value=U.state.pointShadow,Re.hemisphereLights.value=U.state.hemi,Re.directionalShadowMap.value=U.state.directionalShadowMap,Re.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Re.spotShadowMap.value=U.state.spotShadowMap,Re.spotLightMatrix.value=U.state.spotLightMatrix,Re.spotLightMap.value=U.state.spotLightMap,Re.pointShadowMap.value=U.state.pointShadowMap,Re.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Be,z.uniformsList=null,Be}function kc(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Cs.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Vc(v,L){let B=Ce.get(v);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function dd(v,L,B,z,U){L.isScene!==!0&&(L=Ae),T.resetTextureUnits();let ie=L.fog,he=z.isMeshStandardMaterial?L.environment:null,ge=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Fi,Me=(z.isMeshStandardMaterial?O:x).get(z.envMap||he),Fe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Be=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!B.morphAttributes.position,Qe=!!B.morphAttributes.normal,nt=!!B.morphAttributes.color,yt=Yn;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(yt=M.toneMapping);let _t=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,et=_t!==void 0?_t.length:0,Pe=Ce.get(z),Pt=d.state.lights;if(G===!0&&(ne===!0||v!==y)){let Ht=v===y&&z.id===b;se.setState(z,v,Ht)}let it=!1;z.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Pt.state.version||Pe.outputColorSpace!==ge||U.isBatchedMesh&&Pe.batching===!1||!U.isBatchedMesh&&Pe.batching===!0||U.isBatchedMesh&&Pe.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Pe.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Pe.instancing===!1||!U.isInstancedMesh&&Pe.instancing===!0||U.isSkinnedMesh&&Pe.skinning===!1||!U.isSkinnedMesh&&Pe.skinning===!0||U.isInstancedMesh&&Pe.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Pe.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Pe.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Pe.instancingMorph===!1&&U.morphTexture!==null||Pe.envMap!==Me||z.fog===!0&&Pe.fog!==ie||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==Fe||Pe.vertexTangents!==Be||Pe.morphTargets!==Re||Pe.morphNormals!==Qe||Pe.morphColors!==nt||Pe.toneMapping!==yt||Pe.morphTargetsCount!==et)&&(it=!0):(it=!0,Pe.__version=z.version);let mn=Pe.currentProgram;it===!0&&(mn=Lr(z,L,U));let is=!1,jt=!1,Fs=!1,ft=mn.getUniforms(),an=Pe.uniforms;if(Se.useProgram(mn.program)&&(is=!0,jt=!0,Fs=!0),z.id!==b&&(b=z.id,jt=!0),is||y!==v){Se.buffers.depth.getReversed()?(j.copy(v.projectionMatrix),Qh(j),jh(j),ft.setValue(A,"projectionMatrix",j)):ft.setValue(A,"projectionMatrix",v.projectionMatrix),ft.setValue(A,"viewMatrix",v.matrixWorldInverse);let Zt=ft.map.cameraPosition;Zt!==void 0&&Zt.setValue(A,me.setFromMatrixPosition(v.matrixWorld)),Te.logarithmicDepthBuffer&&ft.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,jt=!0,Fs=!0)}if(U.isSkinnedMesh){ft.setOptional(A,U,"bindMatrix"),ft.setOptional(A,U,"bindMatrixInverse");let Ht=U.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),ft.setValue(A,"boneTexture",Ht.boneTexture,T))}U.isBatchedMesh&&(ft.setOptional(A,U,"batchingTexture"),ft.setValue(A,"batchingTexture",U._matricesTexture,T),ft.setOptional(A,U,"batchingIdTexture"),ft.setValue(A,"batchingIdTexture",U._indirectTexture,T),ft.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null&&ft.setValue(A,"batchingColorTexture",U._colorsTexture,T));let on=B.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Ne.update(U,B,mn),(jt||Pe.receiveShadow!==U.receiveShadow)&&(Pe.receiveShadow=U.receiveShadow,ft.setValue(A,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(an.envMap.value=Me,an.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(an.envMapIntensity.value=L.environmentIntensity),jt&&(ft.setValue(A,"toneMappingExposure",M.toneMappingExposure),Pe.needsLights&&fd(an,Fs),ie&&z.fog===!0&&ue.refreshFogUniforms(an,ie),ue.refreshMaterialUniforms(an,z,H,$,d.state.transmissionRenderTarget[v.id]),Cs.upload(A,kc(Pe),an,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Cs.upload(A,kc(Pe),an,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(A,"center",U.center),ft.setValue(A,"modelViewMatrix",U.modelViewMatrix),ft.setValue(A,"normalMatrix",U.normalMatrix),ft.setValue(A,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Ht=z.uniformsGroups;for(let Zt=0,ko=Ht.length;Zt<ko;Zt++){let Ei=Ht[Zt];P.update(Ei,mn),P.bind(Ei,mn)}}return mn}function fd(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function pd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,B){Ce.get(v.texture).__webglTexture=L,Ce.get(v.depthTexture).__webglTexture=B;let z=Ce.get(v);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||De.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,L){let B=Ce.get(v);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,B=0){D=v,I=L,E=B;let z=!0,U=null,ie=!1,he=!1;if(v){let Me=Ce.get(v);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(v);else if(Me.__hasExternalTextures)T.rebindTextures(v,Ce.get(v.texture).__webglTexture,Ce.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Re=v.depthTexture;if(Me.__boundDepthTexture!==Re){if(Re!==null&&Ce.has(Re)&&(v.width!==Re.image.width||v.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(v)}}let Fe=v.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);let Be=Ce.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Be[L])?U=Be[L][B]:U=Be[L],ie=!0):v.samples>0&&T.useMultisampledRTT(v)===!1?U=Ce.get(v).__webglMultisampledFramebuffer:Array.isArray(Be)?U=Be[B]:U=Be,R.copy(v.viewport),W.copy(v.scissor),N=v.scissorTest}else R.copy(xe).multiplyScalar(H).floor(),W.copy(Oe).multiplyScalar(H).floor(),N=Je;if(Se.bindFramebuffer(A.FRAMEBUFFER,U)&&z&&Se.drawBuffers(v,U),Se.viewport(R),Se.scissor(W),Se.setScissorTest(N),ie){let Me=Ce.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,B)}else if(he){let Me=Ce.get(v.texture),Fe=L||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Me.__webglTexture,B||0,Fe)}b=-1},this.readRenderTargetPixels=function(v,L,B,z,U,ie,he){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){Se.bindFramebuffer(A.FRAMEBUFFER,ge);try{let Me=v.texture,Fe=Me.format,Be=Me.type;if(!Te.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-z&&B>=0&&B<=v.height-U&&A.readPixels(L,B,z,U,Ge.convert(Fe),Ge.convert(Be),ie)}finally{let Me=D!==null?Ce.get(D).__webglFramebuffer:null;Se.bindFramebuffer(A.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(v,L,B,z,U,ie,he){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){let Me=v.texture,Fe=Me.format,Be=Me.type;if(!Te.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=v.width-z&&B>=0&&B<=v.height-U){Se.bindFramebuffer(A.FRAMEBUFFER,ge);let Re=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Re),A.bufferData(A.PIXEL_PACK_BUFFER,ie.byteLength,A.STREAM_READ),A.readPixels(L,B,z,U,Ge.convert(Fe),Ge.convert(Be),0);let Qe=D!==null?Ce.get(D).__webglFramebuffer:null;Se.bindFramebuffer(A.FRAMEBUFFER,Qe);let nt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Kh(A,nt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Re),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ie),A.deleteBuffer(Re),A.deleteSync(nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,L=null,B=0){v.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,v=arguments[1]);let z=Math.pow(2,-B),U=Math.floor(v.image.width*z),ie=Math.floor(v.image.height*z),he=L!==null?L.x:0,ge=L!==null?L.y:0;T.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,he,ge,U,ie),Se.unbindTexture()};let md=A.createFramebuffer(),gd=A.createFramebuffer();this.copyTextureToTexture=function(v,L,B=null,z=null,U=0,ie=null){v.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,v=arguments[1],L=arguments[2],ie=arguments[3]||0,B=null),ie===null&&(U!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=U,U=0):ie=0);let he,ge,Me,Fe,Be,Re,Qe,nt,yt,_t=v.isCompressedTexture?v.mipmaps[ie]:v.image;if(B!==null)he=B.max.x-B.min.x,ge=B.max.y-B.min.y,Me=B.isBox3?B.max.z-B.min.z:1,Fe=B.min.x,Be=B.min.y,Re=B.isBox3?B.min.z:0;else{let on=Math.pow(2,-U);he=Math.floor(_t.width*on),ge=Math.floor(_t.height*on),v.isDataArrayTexture?Me=_t.depth:v.isData3DTexture?Me=Math.floor(_t.depth*on):Me=1,Fe=0,Be=0,Re=0}z!==null?(Qe=z.x,nt=z.y,yt=z.z):(Qe=0,nt=0,yt=0);let et=Ge.convert(L.format),Pe=Ge.convert(L.type),Pt;L.isData3DTexture?(T.setTexture3D(L,0),Pt=A.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),Pt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),Pt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,L.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,L.unpackAlignment);let it=A.getParameter(A.UNPACK_ROW_LENGTH),mn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),is=A.getParameter(A.UNPACK_SKIP_PIXELS),jt=A.getParameter(A.UNPACK_SKIP_ROWS),Fs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,_t.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,_t.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Be),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Re);let ft=v.isDataArrayTexture||v.isData3DTexture,an=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let on=Ce.get(v),Ht=Ce.get(L),Zt=Ce.get(on.__renderTarget),ko=Ce.get(Ht.__renderTarget);Se.bindFramebuffer(A.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,ko.__webglFramebuffer);for(let Ei=0;Ei<Me;Ei++)ft&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ce.get(v).__webglTexture,U,Re+Ei),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ce.get(L).__webglTexture,ie,yt+Ei)),A.blitFramebuffer(Fe,Be,he,ge,Qe,nt,he,ge,A.DEPTH_BUFFER_BIT,A.NEAREST);Se.bindFramebuffer(A.READ_FRAMEBUFFER,null),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(U!==0||v.isRenderTargetTexture||Ce.has(v)){let on=Ce.get(v),Ht=Ce.get(L);Se.bindFramebuffer(A.READ_FRAMEBUFFER,md),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,gd);for(let Zt=0;Zt<Me;Zt++)ft?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,on.__webglTexture,U,Re+Zt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,on.__webglTexture,U),an?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ht.__webglTexture,ie,yt+Zt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ht.__webglTexture,ie),U!==0?A.blitFramebuffer(Fe,Be,he,ge,Qe,nt,he,ge,A.COLOR_BUFFER_BIT,A.NEAREST):an?A.copyTexSubImage3D(Pt,ie,Qe,nt,yt+Zt,Fe,Be,he,ge):A.copyTexSubImage2D(Pt,ie,Qe,nt,Fe,Be,he,ge);Se.bindFramebuffer(A.READ_FRAMEBUFFER,null),Se.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else an?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(Pt,ie,Qe,nt,yt,he,ge,Me,et,Pe,_t.data):L.isCompressedArrayTexture?A.compressedTexSubImage3D(Pt,ie,Qe,nt,yt,he,ge,Me,et,_t.data):A.texSubImage3D(Pt,ie,Qe,nt,yt,he,ge,Me,et,Pe,_t):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ie,Qe,nt,he,ge,et,Pe,_t.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ie,Qe,nt,_t.width,_t.height,et,_t.data):A.texSubImage2D(A.TEXTURE_2D,ie,Qe,nt,he,ge,et,Pe,_t);A.pixelStorei(A.UNPACK_ROW_LENGTH,it),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,mn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,is),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fs),ie===0&&L.generateMipmaps&&A.generateMipmap(Pt),Se.unbindTexture()},this.copyTextureToTexture3D=function(v,L,B=null,z=null,U=0){return v.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,v=arguments[2],L=arguments[3],U=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,L,B,z,U)},this.initRenderTarget=function(v){Ce.get(v).__webglFramebuffer===void 0&&T.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?T.setTextureCube(v,0):v.isData3DTexture?T.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?T.setTexture2DArray(v,0):T.setTexture2D(v,0),Se.unbindTexture()},this.resetState=function(){I=0,E=0,D=null,Se.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};function Pu(i){let e=new nn(8,8,{depthTexture:new zi(8,8,Cn),samples:2});e.texture.colorSpace=Lt;let t=new nn(8,8,{depthBuffer:!1}),n=new Bi,s=new Vi(-1,1,1,-1,0,1),r={base:{value:e.texture},depthMap:{value:e.depthTexture},occ:{value:t.texture},px:{value:new Ze(1,1)},lens:{value:new Ze(1,1)},focus:{value:2.5},power:{value:1}},a=`
 varying vec2 tc;
 uniform sampler2D depthMap;
 uniform vec2 px,lens;
 uniform float focus,power;
 float dz(vec2 v){return 2.25/(45.-44.95*texture2D(depthMap,v).r);}
 vec3 pos(vec2 v){float d=dz(v);return vec3((v*2.-1.)*lens*d,-d);}
 float noise(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711056,.00583715))));}
 `;function o(u){return new Wt({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:a+u})}let l=o(`
 void main(){
 vec3 p=pos(tc);float d=-p.z;
 vec2 a=vec2(px.x*1.5,0.),b=vec2(0.,px.y*1.5);
 vec3 vx=pos(tc+a)-p,vy=pos(tc+b)-p;
 vec3 wx=p-pos(tc-a),wy=p-pos(tc-b);
 vec3 n=normalize(cross(abs(vx.z)<abs(wx.z)?vx:wx,abs(vy.z)<abs(wy.z)?vy:wy));
 float radius=mix(.35,.126,power);
 float occlusion=0.;
 float angle=6.2831853*noise(gl_FragCoord.xy);
 vec2 dir=vec2(cos(angle),sin(angle));
 for(int i=0;i<16;i++){
  float f=(float(i)+.5)/16.;
  vec3 v=pos(tc+dir*(mix(.045,.95,f*f)*radius*.5)/(lens*d))-p;
  float r=length(v);
  occlusion+=max(0.,dot(n,v)/max(.0001,r)-.12)*(1.-smoothstep(.0,radius,r));
  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 float v=1.-clamp(occlusion*.158,0.,.69);
 gl_FragColor=vec4(v,v,v,1.);
 }`),c=o(`
 uniform sampler2D base,occ;
 void main(){
 float depth=dz(tc);
 float defocus=power*min(5.,max(0.,(abs(depth-focus)-.405)*4.25));
 vec3 c=texture2D(base,tc).rgb;
 vec3 sum=c*2.;float weight=2.;
 float ambient=texture2D(occ,tc).r*1.8,aw=1.8;
 vec2 dir=vec2(.525,.851);
 for(int k=0;k<10;k++){
  vec2 st=tc+dir*px*(1.6+float(k%2)*1.2);
  float w=1./(1.+abs(depth-dz(st))*22.);
  ambient+=texture2D(occ,st).r*w;aw+=w;
  if(defocus>.24){
   vec2 cu=tc+dir*px*defocus*sqrt((float(k)+.5)*.1);
   float cweight=1./(1.+abs(depth-dz(cu))*.85);
   sum+=texture2D(base,cu).rgb*cweight;
   weight+=cweight;
  }
  dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 float occl=ambient/aw;
 c=(sum/weight)*vec3(occl,.988*occl+.012,.947*occl+.053);
 float dark=1.-smoothstep(.03,.34,dot(c,vec3(.28,.59,.13)));
 c=c*vec3(1.052,1.021,1.016)+vec3(.0025,.0028,.006)*dark;
 c*=1.-.32*dot(tc-.5,tc-.5);
 c=c*(1.022+.052*smoothstep(.12,.59,c.g)) / (1.+max(c-.67,vec3(0.))*.32);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`),h=new bt(new Wn(2,2),l);h.frustumCulled=!1,n.add(h);function f(u,p,g,_){let m=i.domElement.width,d=i.domElement.height;(e.width!==m||e.height!==d)&&(e.setSize(m,d),t.setSize(Math.ceil(m*.5),Math.ceil(d*.5))),r.px.value.set(1/m,1/d);let w=Math.tan(p.fov*Math.PI/360);r.lens.value.set(w*p.aspect,w),r.focus.value=g,r.power.value=_,i.setRenderTarget(e),i.render(u,p),h.material=l,i.setRenderTarget(t),i.render(n,s),h.material=c,i.setRenderTarget(null),i.render(n,s)}return{render:f,target:e,ao:t}}var Qi=new Map;async function Lu(i){let e=await fetch(i+".bin");if(!e.ok)throw Error("3D \uD30C\uC77C\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. "+e.status);let t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0)+4,s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n-4))),r=n;function a(o,l,c){let h=new o(l*c),f=new o(t.slice(r,r+l*c*o.BYTES_PER_ELEMENT));r+=f.byteLength;for(let u=0;u<c;u++){let p=0;for(let g=0;g<l;g++)p+=f[u*l+g],h[g*c+u]=p}return h}for(let[o,l,c,h,f]of s){let u=new hn,p=a(Uint16Array,l,3),g=new Float32Array(l*3);for(let d=0;d<p.length;d++)g[d]=h[d%3]+f[d%3]*p[d]/65535;u.setAttribute("position",new xt(g,3)),u.setAttribute("normal",new xt(a(Int8Array,l,3),3,!0));let _=a(Uint8Array,l,3),m=new Float32Array(l*3);for(let d=0;d<_.length;d++)m[d]=Math.pow(_[d]/255,2.2);u.setAttribute("color",new xt(m,3)),u.setAttribute("finish",new xt(a(Uint8Array,l,1),1)),u.setIndex(new xt(a(l<65536?Uint16Array:Uint32Array,c,1),1)),u.computeBoundingSphere(),Qi.set(i==="lod"?"L"+o:o,u)}}var gr=new Xn({vertexColors:!0,roughness:.71,metalness:.04,side:Dt});gr.onBeforeCompile=i=>{let e=`varying float matID; varying vec3 localP;
`;i.vertexShader=`attribute float finish;
`+e+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
matID=finish;localP=position;`),i.fragmentShader=e+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 int code=int(matID+0.5);
 if (code==1) roughnessFactor=.56;
 if (code==3) roughnessFactor=.28;
 if (code==11)totalEmissiveRadiance+=diffuseColor.rgb*.56;
 if (code==4) totalEmissiveRadiance+=diffuseColor.rgb*1.35;
 if (code==5) roughnessFactor=.52;
 if (code==6) roughnessFactor=.27;
 if (code==2||code==7||code==8) {
  roughnessFactor=.91;
  float frequency=1450.;
  vec2 uv=(localP.xy+.56*localP.z)*frequency;
  float grain=cos(uv.x+sin(uv.y))*sin(uv.y);
  float aa=1./(1.+length(fwidth(uv))*.32);
  float nap=sin(dot(localP,vec3(347.,-93.,216.)))*cos(dot(localP,vec3(127.,558.,228.)));
  diffuseColor.rgb*=1.+.126*grain*aa+.047*nap;
  if(code==8||code==7)diffuseColor.rgb*=1.-.027*sin(177.*localP.y+190.*localP.z+sin(localP.x*82.)*3.);
  if(code==7){
    vec2 cell=(localP.xy+localP.z*vec2(.58,.26))*29.;
    cell.x+=mod(floor(cell.y),2.)*.5;
    vec2 u=fract(cell)-.5;
    float shape=abs(length(u)-.092);
    float leaf=min(shape, length(abs(u)-.09));
    diffuseColor.rgb*=1.-.65*(1.-smoothstep(.02,.038+.4*length(fwidth(cell)),leaf))/(1.+length(fwidth(cell))*4.);
  }
 }
 `).replace("#include <metalnessmap_fragment>",`
 #include <metalnessmap_fragment>
 if(code==3)metalnessFactor=.54;
 if(code==1||code==2||code==7)metalnessFactor=0.;
 `).replace("#include <opaque_fragment>",`
 float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
 if(code==1){
  outgoingLight+=diffuseColor.rgb*(vec3(.096,.059,.047)+vec3(.211,.08,.036)*edge);
 }
 if(code==5||code==2||code==7||code==8)outgoingLight+=edge*vec3(.049,.056,.067);
 if(code==5)outgoingLight*=.94+.038*cos(dot(localP,vec3(947.,165.,387.))+sin(96.*localP.y)*6.);
 if(code==6)outgoingLight+=vec3(.018)*edge;
 if(code==3)outgoingLight+=vec3(.22,.25,.29)*(.35+pow(abs(normal.y),7.)+.4*edge);
 #include <opaque_fragment>`)};var Z=(...i)=>new F(...i);function Pn(i,e=0,t=0,n=0){let s=new Gn;return i.add(s),s.position.set(e,t,n),s}function ot(i,e,t=0,n=0,s=0){let r=Qi.get(e);if(!r)throw Error("Missing mesh "+e);let a=new bt(r,gr);return a.name=e,a.castShadow=a.receiveShadow=!0,a.position.set(t,n,s),i.add(a),a}function Du(i){let e=new Hi(16773608,2.01);e.position.set(-2.5,6,3.4),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-2.5,right:2.5,bottom:-2.5,top:2.5,near:.1,far:19}),e.shadow.normalBias=.0024,e.shadow.bias=-15e-5,e.shadow.radius=3;let t=new Hi(14740991,1.86);t.position.set(1,2,-3);let n=new Hi(15529727,.64);return n.position.set(2,1,2),i.add(e,e.target,t,n,new sr(14871295,16241598,1.24)),e}function Uu(i,e){let t=Pn(i),n={};for(let r of["face","brow","lip","eye","shut","hair",...e===3?["tail"]:[]])n[r]=ot(t,r+e);function s(r,a,o,l){let c=n;c.eye.visible=r>.27,c.shut.visible=!c.eye.visible,c.eye.scale.y=.12+.88*r,c.brow.position.y=o*.004,c.lip.scale.y=.34+a*1.07,c.lip.position.y=(e>=3?-.065:-.066)*(1-c.lip.scale.y),c.tail&&(c.tail.rotation.x=l,c.tail.position.y=-.151*Math.sin(l),c.tail.position.z=-.07*Math.sin(l))}return s(e>=3?1:0,e>=3?.04:.42,0,0),{head:t,expression:s,meshes:n}}var Nu=new Wt({vertexColors:!0,side:Dt,vertexShader:`
 attribute float finish;varying vec3 c; varying vec3 pos; varying float detail;
 void main(){
  vec3 n=normalize(normalMatrix*normal);
  vec4 mv=modelViewMatrix*vec4(position,1.);
  float top=dot(n,normalize(vec3(-.56,.7,.6)));
  float edge=1.-abs(dot(n,normalize(-mv.xyz)));
  float skin=1.-step(.1,abs(finish-1.));
  float hair=1.-step(.1,abs(finish-5.));
  float metal=1.-step(.1,abs(finish-3.));
  vec3 l=vec3(.67,.69,.74)+max(.0,top)*vec3(.62,.59,.54)+max(-.0,n.y*.34);
  c=color*(l+skin*vec3(.09,.04,.024))+vec3(.064,.07,.08)*pow(edge,3.);
  c+=vec3(.05+metal*.48+hair*.075)*pow(max(0.,dot(n,normalize(vec3(-.19,.59,.77)))),16.);
  if(abs(finish-4.)<.1)c+=color;
  pos=position;detail=finish;
  gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`
 varying vec3 c; varying vec3 pos; varying float detail;
 void main(){
  vec3 result=c;
  if(abs(detail-7.)<.1){
    vec2 uv=fract((pos.xy+pos.z*vec2(.58,.26))*29.)-.5;
    result*=1.-.27*(1.-smoothstep(.055,.105,length(uv)));
  }
  gl_FragColor=vec4(result,1.);
  #include <colorspace_fragment>
 }`});var Iy=Z(1,0,0),lc=Z(0,1,0),Fu=Z(0,0,1),{sin:Ye,cos:vr,abs:_r,max:xr,min:yo,PI:hc}=Math,Is=i=>yo(1,xr(0,i)),yr=i=>(i=Is(i),i*i*(3-2*i)),Mo=new ht;function bo(i,e,t,n,s){let r=t.clone().sub(e),a=r.length();r.normalize();let o=Z().crossVectors(r,n).normalize(),l=Z().crossVectors(o,r);a>1e-4&&(i.position.copy(e),i.quaternion.setFromRotationMatrix(Mo.makeBasis(o,r,l)),i.scale.y=a/s)}function Bu(i,e,t,n){let s=t.clone().normalize(),r=Z().crossVectors(s,n).normalize(),a=r.clone().cross(s);i.position.copy(e),i.quaternion.setFromRotationMatrix(Mo.makeBasis(r,s,a))}function cc(i,e,t,n){return Z(e,t,n).applyQuaternion(i.quaternion).add(i.position)}function Ou(i,e,t){let n=ot(i,"arm"+e),s=ot(i,"fore"+e),r=Pn(i),a=ot(r,"hand"+e),o=e>=3?ot(r,"grip"+e):null;t===1&&(r.scale.x=-1),e<3&&t>0&&ot(s,"bracelet"+e);let l=Z(),c=Z(),h=s.geometry,f=s.geometry=h.clone(),u=Z(),p=Z(),g=new cn,_=h.attributes.position,m=h.attributes.normal,d=f.attributes.position,w=f.attributes.normal,S=new Map,M=Z();for(let E=0;E<_.count;E++){let D=_.getY(E);D>.068||(S.has(D)||S.set(D,[]),S.get(D).push(E))}function C(){let E=n.scale.y/s.scale.y;p.copy(lc).applyQuaternion(n.quaternion).applyQuaternion(g.copy(s.quaternion).invert()).normalize();let D=Math.acos(Math.max(-1,Math.min(1,p.y)));p.crossVectors(lc,p).normalize();for(let[b,y]of S){let R=yr(.5-b/.125);g.setFromAxisAngle(p,D*R);let{x:W,y:N,z:k,w:q}=g,V=1-2*(N*N+k*k),$=2*(W*N+k*q),H=2*(W*k-N*q),te=2*(W*N-k*q),ae=1-2*(W*W+k*k),xe=2*(N*k+W*q),Oe=2*(W*k+N*q),Je=2*(N*k-W*q),Y=1-2*(W*W+N*N),G=b<0?b*E:b;u.set(0,Math.min(0,G),0).applyAxisAngle(p,D),u.y+=Math.max(0,G);let ne=.013*Math.pow(Math.max(0,1-Math.abs(b)/.065),2);u.y+=ne,u.addScaledVector(M.copy(lc).applyAxisAngle(p,D),-ne);for(let j of y){let de=_.getX(j),me=_.getZ(j);d.setXYZ(j,u.x+V*de+Oe*me,u.y+($*de+Je*me)/s.scale.y,u.z+H*de+Y*me);let Ee=m.getX(j),Ae=m.getY(j),be=m.getZ(j);w.setXYZ(j,V*Ee+te*Ae+Oe*be,($*Ee+ae*Ae+Je*be)*s.scale.y,H*Ee+xe*Ae+Y*be)}}d.needsUpdate=w.needsUpdate=!0}f.boundingSphere.radius=.55;function I(E,D,b,y,R,W=!1){c.copy(D);let N=D.clone().sub(E),k=xr(.001,N.length());N.normalize();let q=yo(.296/k+.012,.54)*k,V=xr(.283,k*.521),$=Math.sqrt(xr(5e-4,V*V-q*q)),H=b.clone().addScaledVector(N,-b.dot(N)).normalize();l.copy(E).addScaledVector(N,q).addScaledVector(H,$),bo(n,E,l,R,.287),bo(s,l,c,R,.256),C(),Bu(r,D,y,R),o&&(o.visible=W,a.visible=!W)}return{pose:I,upper:n,lower:s,hand:r,elbow:l,wrist:c}}function fi(i,e,t=.004,n=20){let s=new hn,r=7,a=new Float32Array((n+1)*r*3),o=a.slice(),l=[];s.setAttribute("position",new xt(a,3).setUsage(uo)),s.setAttribute("normal",new xt(o,3).setUsage(uo));for(let w=0;w<n;w++)for(let S=0;S<r;S++){let M=w*r+S,C=w*r+(S+1)%r;l.push(M,C,C+r,M,C+r,M+r)}s.setIndex(l);let c=new bt(s,new Xn({color:e,roughness:.54,side:Dt}));c.frustumCulled=!1,i.add(c);let h=Z(),f=Z(),u=Z(),p=Z(),g=Z(),_=[],m=[],d=new tr;for(let w=0;w<r;w++)_.push(Ye(w*2*hc/r)),m.push(vr(w*2*hc/r));return{o:c,set(w){if(c.visible=!!w,!!w){d.points=w,p.set(1,0,0);for(let S=0;S<=n;S++){d.getPoint(S/n,h),d.getTangent(S/n,f),_r(p.dot(f))>.999&&p.set(0,1,0),u.crossVectors(p,f).normalize(),p.crossVectors(f,u);for(let M=0;M<r;M++){let C=3*(S*r+M);g.copy(p).multiplyScalar(_[M]).addScaledVector(u,m[M]),g.toArray(o,C),g.multiplyScalar(t).add(h).toArray(a,C)}}s.attributes.position.needsUpdate=s.attributes.normal.needsUpdate=!0}}}}function uc(i,e){let t=Pn(i),n=Pn(i),s=ot(n,"scrub"+e),{head:r,expression:a,meshes:o}=Uu(n,e);r.position.set(0,e<3?.697:.667,e<3?.047:.018);let l=[Ou(n,e,-1),Ou(n,e,1)],c=[Z(-.18,.474,0),Z(.18,.474,0)];e>=3&&ot(t,"hip"+e);let h=e>=3?[-1,1].map(u=>({s:u,thigh:ot(t,"leg"+e),calf:ot(t,"calf"+e)})):[];function f(u,p,g){for(let{s:_,thigh:m,calf:d}of h){let w=Ye(p)*_*g,S=Z(_*.084,0,0),M=Z(_*.095,-.426+w*w*.047,.015+w*.152),C=Z(_*.131,-.845+xr(0,_*vr(p))*.1*g,-.027+_*.062+w*.259);bo(m,S,M,Fu,.42),bo(d,M,C,Fu,.435)}}return{body:n,pelvis:t,uniform:s,head:r,meshes:o,expression:a,arms:l,shoulders:c,stand:f}}function dc(i,e){let t=(i*1.01+e*1.413)%(3.42+e*.06);return yr(_r(t-.15)/.086)}function zu(i,e){let t=Pn(i,0,.843,.061),n=uc(t,e),s=n.body,r=n.head;r.scale.setScalar(e===0?1.075:e===2?1.036:1);let a=ot(r,"mask",0,-.051,.121),o=ot(a,"maskShell");o.material=new Xn({color:12053488,roughness:.22,transparent:!0,opacity:.39,depthWrite:!1,side:Dt}),o.castShadow=!1;let l=fi(i,8502717,.0037),c=ot(n.arms[0].lower,"port",0,.158,.035),h=fi(i,16056319,.003),f=ot(n.arms[1].hand,"sensor",-.03,.138,.003),u=[[-.094,.403,.109],[.092,.403,.112],[.099,.198,.095]].map(([w,S,M])=>{let C=ot(s,"lead",w,S,M);return C.rotation.y=w*4.25,{o:C,line:fi(s,4410455,.0029,14)}}),p=ot(n.arms[1].upper,"cuff",0,.228,0),g=Z();function _(w,S={}){let{speaking:M=!1,stable:C=!1,distress:I=0,oxygen:E=!1,intervention:D="",monitor:b=0,access:y=!1}=S,R=Ye(w*(S.rr||[23,18,29][e])*.10472+e),W=M&&Ye(w*3.3)>-.64;s.rotation.x=-.745+R*(e===2?.016:.009),n.uniform.scale.z=1+R*.023;let N=I*(.5+.5*Ye(.918*w+e+.78*Ye(1.75*w)));r.rotation.set(.474+.025*Ye(1.7*w+e)-.124*N+.053*W,-.111+.068*vr(w*.93+e)-.165*W,.039*Ye(.69*w+.4*e)+.029*N),n.expression((C||M||Ye(.64*w+e*4)>.64?1:0)*dc(w,e+1),W?.62+.29*Ye(w*16):C?.03:.198+.24*(.5+.5*R)+.56*N+.23*I,.04+I*.5+.44*N+.16*R,0);let k=S.release??0,q=Z(-.236,.007,.076),V=Z(.24,.044,.051),$=Z(.091,.282,.151);e===1&&$.set(.08,.16,.142),e===2&&$.set(.218,.071,.077),V.lerp($,1-k),n.arms[0].pose(n.shoulders[0],q,Z(-.58,-.39,-.27),Z(-.025,-1,.31),Z(-.08,.21,1)),n.arms[1].pose(n.shoulders[1],V,Z(.55,-.43,-.26),Z(-1,.45*(e===1?-.55:1),-.074).lerp(Z(-.24,-1,.23),e===2?1:k),Z(0,0,1)),a.visible=E,c.visible=y||!!S.portAvailable,f.visible=!!S.clip,p.visible=!!S.cuff,E?(a.updateWorldMatrix(!0,!1),g.set(0,-.022,.061).applyMatrix4(a.matrixWorld),i.worldToLocal(g),l.set([g,Z(g.x-.018,g.y-.118,g.z+.118),Z(-.235,1.135,.092),Z(-.405,.977,-.003),Z(-.482,.783,-.343),Z(-.764,.655,-.806)])):l.set(null),y?(c.updateWorldMatrix(!0,!1),g.set(0,-.035,.015).applyMatrix4(c.matrixWorld),i.worldToLocal(g),h.set([g,Z(g.x-.072,g.y+.025,g.z+.041),Z(-.46,.82,.021),Z(-.531,.737,-.369),Z(-.653,1.1,-.754)])):h.set(null),u.forEach(({o:H,line:te},ae)=>{if(H.visible=b>ae,!H.visible){te.set(null);return}let xe=H.position.clone().add(Z(-.016,0,.022));te.set([xe,Z(xe.x-.047,xe.y-.081,.169),Z(-.24,.215,.171),Z(-.38,.143,.032),Z(-.401,.051,-.25),Z(-.426,.27,-.524)])}),t.updateMatrixWorld(!0)}let m=(w,S)=>w.localToWorld(S);function d(){return{face:m(r,Z(0,-.022,.115)),chest:m(s,Z(-.071,.368,.135)),abdomen:m(s,Z(-.066,.178,.113)),oxygen:m(r,Z(0,-.053,.127)),access:m(c,Z(0,.009,.027)),clip:m(n.arms[1].hand,Z(-.03,.138,.014)),left:m(s,Z(-.109,.362,.122)),right:m(s,Z(.086,.362,.123)),echo:[m(s,Z(.032,.39,.145)),m(s,Z(.049,.348,.139))],lung:[m(s,Z(-.108,.296,.097)),m(s,Z(.108,.296,.097))],fast:[m(s,Z(-.101,.233,.094)),m(s,Z(.011,.115,.126))],monitor:u.map(({o:w})=>m(w,Z(0,0,.009))),cuff:m(p,Z(0,0,.065)),wrist:m(n.arms[0].hand,Z(0,0,.035)),neck:m(s,Z(-.044,.527,.069))}}return{root:t,h:n,animate:_,targets:d}}function ku(i,e){let t=Pn(i,.824,.864,-.214),n=uc(t,4);e===1&&(n.meshes.hair.geometry=Qi.get("hair1"),n.meshes.hair.name="hair1",n.meshes.hair.scale.set(1.02,.92,1.03),n.meshes.hair.position.y=.016),t.rotation.y=-1.94,e===2&&(n.head.scale.setScalar(.972),n.meshes.hair.rotation.x=-.083);let s=ot(n.body,"tablet"),r=ot(n.body,"pen");function a(o,l={}){o+=e*3.72;let c=.5+.5*Ye(.79*o),h=.5+.5*Ye(o*1.53);n.stand(o,0,0),t.rotation.y=-1.32+.096*Ye(.49*o),n.body.rotation.x=.062+.015*Ye(2*o),n.head.rotation.set(.031+.33*c+.026*Ye(3*o),-.191-.191*Ye(o*.7),.029*Ye(o)),n.expression(dc(o,e+.2),l.call?.46+.33*Ye(o*16):.055,.13+.1*Ye(o*1.3),0),s.position.set(.002,.302+.017*c,.289),s.rotation.set(.31+.17*c,Math.PI-.184,.025);function f(u,p,g,_,m){_.normalize();let d=m.addScaledVector(_,-m.dot(_)).normalize();n.arms[u].pose(n.shoulders[u],p.addScaledVector(_,-.094).addScaledVector(d,.028),g,_,d,!0)}f(1,cc(s,-.109,-.071,.003),Z(.61,-1,-.31),Z(-.49,.76,.36),Z(.63,.17,.86)),r.position.copy(cc(s,-.01+.032*Ye(o*3),h*.047+.014,.027)),r.rotation.set(-.74,.03,.825+h*.24),f(0,cc(r,0,.055,0),Z(-.68,-1,-.46),Z(.86,.46,.41),Z(-.36,.91,.22))}return{root:t,h:n,animate:a}}function Vu(i){let e=Pn(i,-.76,.863,1.927),t=uc(e,3);e.rotation.y=2.1;let n={};for(let w of["scope","lead","mask","connector","penlight","sensor","cuff","probe"])n[w]=ot(i,w);let s=ot(n.mask,"maskShell");s.material=new Xn({color:9426396,transparent:!0,opacity:.47,roughness:.25,depthWrite:!1,side:Dt}),s.castShadow=!1;let r=[fi(i,2502727,.005,22),fi(i,2502727,.005,22)],a=fi(i,1910838,.0056,25),o=[fi(i,11648974,.0038,14),fi(i,11648974,.0038,14)],l=0,c=0,h=2.1,f=[],u=Z(-.76,.863,1.927),p=-1,g=Z(),_=Z();function m(w,S,M=!1){let C=.055;w<0?(C=1.926,S=-.76):S-=.638,p=w,f.length=0,e.position.z<1.65&&_r(S-e.position.x)>.21&&f.push(Z(e.position.x,.863,1.794)),w>=0&&_r(S-e.position.x)>.21&&f.push(Z(S,.863,1.794)),u.set(S,.863,C),f.push(u),M&&(f.length=0,e.position.copy(u),h=2.08)}function d(w,S,M={}){let{point:C,tool:I,contact:E=0,engage:D=0}=M,b=f.length>0;if(b){let Ae=f[0],be=Ae.clone().sub(e.position);be.y=0;let ze=be.length(),A=S*(1.95+Is(ze*.49)*2.51);if(ze>.008){let tt=Math.atan2(be.x,be.z);h+=Math.atan2(Ye(tt-h),vr(tt-h))*(1-Math.exp(-S*13)),e.position.addScaledVector(be,yo(A/ze,1)),l+=yo(ze,A)*5.25}ze<=A+.008&&f.shift()}else{let Ae=p<0?2.64:1.983+D*.062;h+=Math.atan2(Ye(Ae-h),vr(Ae-h))*(1-Math.exp(-S*9))}c+=((b?1:0)-c)*(1-Math.exp(-S*13)),e.rotation.y=h,e.position.y=.862+.019*c*_r(Ye(l))+.0038*Ye(2.1*w),t.stand(w,l,c);let y=p>=0&&!b,R=y?E:0,W=y?.119+.069*D+.205*R:.046;t.body.rotation.set(W+.011*Ye(w*2.4),.029*Ye(l)*c-.071*R,0),t.head.rotation.set((y?.126-.103*R-(I==="mask"?.222*R:0):.015)+.028*Ye(1.83*w),y?-.045+.085*Ye(w*.67):.096*Ye(w),.028*Ye(1.1*w)),t.expression(dc(w,2.06),M.speaking?.21+.19*Ye(13*w):.038,.3*D,.07*Ye(2*w)+c*.17*Ye(l)),t.body.updateWorldMatrix(!0,!0);let N=Ae=>Ae.applyMatrix4(t.body.matrixWorld),k=Ae=>t.body.worldToLocal(Ae.clone());_.copy(N(Z(-.129,.229,.199)));let q=(M.normal||Z(0,.711,.703)).clone().normalize(),V=Z(.88,.261,-.397),$=Z().crossVectors(V,q).normalize();V.crossVectors(q,$),g.copy(_),C&&y&&g.lerp(C,R).addScaledVector(q,.116*Ye(R*hc));let H=y&&I&&R>.01,te=H?I:"scope";for(let[Ae,be]of Object.entries(n))be.visible=te===Ae&&!M.placed;let ae=n[te]||n.scope;ae.position.copy(g),Bu(ae,g,V,q),te==="mask"&&ae.rotation.set(-.29,-.22,0),te==="penlight"&&ae.position.addScaledVector(q,.178);let xe=H&&te==="touch"?.029:te==="penlight"?.185:te==="mask"||te==="connector"?.09:te==="probe"?.118:.066,Oe=g.clone().addScaledVector(V,te==="touch"?-.127:-.088).addScaledVector(q,xe),Je=V.clone().transformDirection(Mo.copy(t.body.matrixWorld).invert()),Y=q.clone().transformDirection(Mo),G=k(Oe);G.lerp(Z(-.226,-.015,.147+.201*Ye(l)),c),t.arms[0].pose(t.shoulders[0],G,Z(-.53,-1,-.44),Je,Y,te!=="touch");let ne=Z(.225,-.022,.087-.19*Ye(l));y&&ne.lerp(k(Z(u.x+.338,1.173,-.329)),.87),t.arms[1].pose(t.shoulders[1],ne,Z(.93,-.9,-.74),Z(.08,-.733,.68),Z(.8,.22,.2));let j=N(Z(-.016,.326,.238));for(let Ae=0;Ae<2;Ae++){let be=Ae?1:-1,ze=t.head.localToWorld(Z(be*.097,-.017,.006)),A=N(Z(be*.097,.484,.15));o[Ae].set([ze,ze.clone().add(N(Z(.032*be,-.026,0)).sub(N(Z()))),N(Z(.136*be,.538,.111)),A]),r[Ae].set([A,N(Z(be*.081,.421,.178)),j])}n.scope.visible=te==="scope",n.scope.visible||(n.scope.visible=!0,n.scope.position.copy(N(Z(.047,.183,.123))),n.scope.quaternion.copy(t.body.getWorldQuaternion(new cn)));let de=n.scope.localToWorld(Z(-.065,.014,.032)),me=y&&te==="scope"?.249:.123,Ee=j.clone().lerp(de,.5).add(Z(.032,-me,.196));a.set([j,j.clone().lerp(Ee,.71).add(Z(-.035,.014,.01)),Ee,Ee.clone().lerp(de,.39).add(Z(.058,-.043,.048)),de])}return{root:e,h:t,animate:d,dock:m,tools:n,get ready(){return f.length===0},get current(){return g}}}var{PI:O0,min:Oy,max:Hu,abs:By,sin:pi,cos:Ps}=Math;function Gu(i,e,t,n,s,r=256,a=160){let o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0}),c=new er(new Uint8Array(r*a*4),r,a,Qt);c.flipY=!0,c.magFilter=$t,c.colorSpace=Lt,c.minFilter=$t,c.generateMipmaps=!1;let h=new bt(new Wn(e,t),new Oi({map:c}));return h.position.copy(n),h.rotation.y=s,i.add(h),{o:h,c:o,ctx:l,tex:c,commit(){c.image.data.set(l.getImageData(0,0,r,a).data),c.needsUpdate=!0}}}function fc(i,e,t,n,s,r="#60e5bb",a=0){let o=60/s;i.beginPath(),i.lineWidth=1.75,i.lineJoin="round",i.strokeStyle=r;for(let l=0;l<=e;l+=1){let c=(l/e*2.2+n)/o%1,h=(f,u)=>Math.exp(-(((c-f)/u)**2));i.lineTo(l,t*(.55-.08*h(.131,.041)+.123*h(.262,.016)-.49*h(.292,.012)+.195*h(.323,.019)-.149*h(.593,.087)+.02*pi(n*3+l/41)-a*h(.44,.136)))}i.stroke()}function So(i,e,t,n,s,r="#70cafa"){let a=60/s;i.beginPath(),i.lineWidth=2,i.strokeStyle=r,i.lineJoin="round";for(let o=0;o<=e;o++){let l=(o/e*2.2+n)/a%1,c=(f,u)=>Math.exp(-(((l-f)/u)**2)),h=.47*c(.253,.104)+.27*c(.48,.24)-.084*c(.425,.046);i.lineTo(o,t*(.83-h*(1+.055*pi(n*2+o/91))+.04*pi(n*2+o/116)))}i.stroke()}function B0(i,e){let t=Gu(i,.472,.267,Z(0,1.844,-1.44),0,384,192),n=t.ctx;n.fillStyle="#34465c",n.fillRect(0,0,384,192),n.font="bold 147px Arial",n.fillStyle="white",n.textAlign="center",n.fillText("0"+(1+e),192,149);let s=Gu(i,.401,.273,Z(.71,1.692,-.894),-.215,380,240);t.commit(),n=s.ctx;let r=-10;return(a,o,l)=>{if(a-r<(l?.64:.112)&&a>=r)return;r=a;let c=o.hr||[115,97,116][e],h=o.ox||[96,98,88][e],f=o.rr||21;n.fillStyle="#041725",n.fillRect(0,0,380,240),n.fillStyle="#b1d7db",n.font="bold 16px Arial",n.fillText("ED  /  0"+(e+1),12,20),n.fillText(o.monitor>=3?"ECG     II":"PULSE     PR",147,20);let u=o.beatTime??a;if(n.save(),n.translate(13,26),o.monitor>=3?fc(n,233,72,u,c):So(n,233,72,u,c),n.restore(),n.save(),n.translate(13,101),o.monitor>=3)So(n,233,59,u,c);else{n.strokeStyle="#a8cf91",n.lineWidth=1.6,n.beginPath();for(let p=0;p<233;p++)n.lineTo(p,31+15*pi(2*O0*(p/233*6.2+a)*f/60));n.stroke()}n.restore(),n.fillStyle="#5bf5a0",n.font="bold 64px Arial",n.fillText(c,258,78),n.fillStyle="#62d8fc",n.font="bold 56px Arial",n.fillText(h,266,151),n.fillStyle="#efdaa1",n.font="bold 39px Arial",n.fillText((o.bp||"120/80")+"       "+f,18,218),n.fillStyle="#86a2b1",n.font="bold 15px Arial",n.fillText("NIBP    mmHg                      RESP",17,181),n.fillText("SpO\u2082",324,107),s.commit()}}async function Wu(i,e=!1){let t=new _o({canvas:i,alpha:!1,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:e});t.shadowMap.enabled=!0,t.shadowMap.type=ba;let n=new Bi,s=new zt(35,1,.05,45),r=Du(n);n.background=new qe(1518656),await Promise.all(["heads","bodies","room","tools","lod"].map(Lu));let a=Pu(t);t.info.autoReset=!1;let o=ot(n,"ground");o.castShadow=!1;let l=[],c=[-3.5,0,3.5],h=[{},{},{}];for(let G=0;G<3;G++){let ne=c[G],j=Pn(n,ne),de=ot(j,"gurney"),me=ot(j,"bay"),Ee=ot(j,"basin"),Ae=zu(j,G),be=ku(j,G),ze=B0(j,G);me.castShadow=!1,l.push({x:ne,root:j,bed:de,wall:me,sink:Ee,target:Ae,assistant:be,screen:ze})}let f=[-5.215,-1.75,1.75,5.215].map(G=>ot(n,"curtain",G)),u=Vu(n),p=Z(),g=Z(),_=Z(),m=Z(),d=new rr,w=[],S=[];n.traverse(G=>{G.isMesh&&G.material===gr&&S.push(G);let ne=Qi.get("L"+G.name);G.isMesh&&ne&&!/^(?:tail|hand|grip|bracelet)/.test(G.name)&&w.push([G,G.geometry,ne])});let M=!1,C=-5,I=!1,E=!1;function D(G,ne){if(ne!==E){for(let j of S)j.material=ne?Nu:gr;C=-10}I=G,E=ne}t.shadowMap.autoUpdate=!1;let b=-1,y=0,R=0,W=1,N=0,k=0,q=1,V=0,$=null,H=0;function te(G,ne,j=1,de=G,me=ne){y=G,R=ne,W=j,s.aspect=G/ne,s.updateProjectionMatrix();let Ee=Math.floor(de*j),Ae=Math.floor(me*j);(i.width!==Ee||i.height!==Ae)&&t.setSize(Ee,Ae,!1)}function ae(G,ne=!1){b=G,u.dock(G,c[G]||0,ne),N=0,k=0,q=1,$=null,ne&&(V=G<0?0:1)}function xe(G,ne,j=!1){let de=j?1:1-Math.exp(-ne*6.9),me=b>=0,Ee=l[b],Ae=E||!me&&V<.22;if(M!==Ae){for(let[tt,De,Te]of w)tt.geometry=Ae?Te:De;M=Ae}V+=(Number(me)-V)*de;let be=null;for(let tt=0;tt<3;tt++){let De=l[tt],Te=h[tt],Se=!me||tt===b||Math.abs(p.x-Ee.x)>.08||V<.992||Math.abs(N)>.35||q<.9;if(De.root.visible=Se,!Se)continue;Te.release??=0,Te.release+=((b===tt&&$?$.zone==="chest"||$.zone==="face"?.16:1:0)-Te.release)*de;let at=Te.hr||110;Te.cycle=((Te.cycle||0)+ne*at/60)%1,Te.beatTime=Te.cycle*60/at,De.target.animate(G,Te),De.assistant.animate(G,Te),De.screen(G,Te,b!==tt),b===tt&&(be=De.target.targets())}let ze={engage:me?1:0,speaking:me&&h[b].asking};if($&&be&&(ze.point=$.world||be[$.zone],Array.isArray(ze.point)&&(ze.point=ze.point[$.slot||0]),ze.contact=$.progress,ze.tool=$.tool,ze.placed=!!$.placed,($.zone==="face"||$.zone==="oxygen")&&(ze.normal=Z(-.22,.31,.93))),u.animate(G,j?1:ne,ze),me){_.set(Ee.x-.017,1.26,-.207);let tt=.555+N,De=.11+k,Te=Hu(1,1.68/s.aspect)*2.76/q;m.set(pi(tt)*Ps(De),pi(De),Ps(tt)*Ps(De)).multiplyScalar(Te).add(_)}else{_.set(0,.79,.192);let tt=Hu(8.68,16.77/s.aspect)/q,De=N,Te=.733+k;m.set(pi(De)*Ps(Te),pi(Te),Ps(De)*Ps(Te)).multiplyScalar(tt).add(_)}g.lerp(m,de),p.lerp(_,de),s.fov=38-11*V,s.position.copy(g),s.lookAt(p),s.updateProjectionMatrix(),s.updateMatrixWorld(!0);let A=6.68-V*5.01;Object.assign(r.shadow.camera,{left:-A,right:A,top:A,bottom:-A}),r.shadow.camera.updateProjectionMatrix(),r.target.position.set(p.x,.86,-.2),r.position.copy(r.target.position).add(Z(-2.5,6,3.4)),t.shadowMap.needsUpdate=!E&&(j||G-C>(I?.07:1/90)||G<C),t.shadowMap.needsUpdate&&(C=G),t.info.reset(),E?t.render(n,s):a.render(n,s,g.distanceTo(p),V)}function Oe(G){let ne=G.clone().project(s);return{x:(ne.x+1)*y/2,y:(1-ne.y)*R/2,z:ne.z}}function Je(G,ne){d.setFromCamera({x:G*2/y-1,y:1-ne*2/R},s);let de=d.intersectObjects(l.flatMap(me=>[me.bed,me.target.root]),!0)[0]?.object;for(;de&&!l.some(me=>de===me.root);)de=de.parent;return l.findIndex(me=>me.root===de)}function Y(G,ne,j=1){N=fr.clamp(N+G,-.76,.63),k=fr.clamp(k+ne,-.12,.46),q=fr.clamp(q*j,.72,1.42)}return{budget:D,resetCamera(){N=0,k=0,q=1},frame:xe,select:ae,project:Oe,turn:Y,pick:Je,size:te,hero:u,bays:l,states:h,renderer:t,cam:s,scene:n,sun:r,curtains:f,parts:Qi,set work(G){$=G},get work(){return $},get target(){return l[b]?.target.targets()}}}var wo={usfast:["\uBBF8\uAD6D\uC751\uAE09\uC758\uD559\uD68C \xB7 FAST \uCD08\uC74C\uD30C","https://www.acep.org/sonoguide/basic/fast/"],uslung:["\uBBF8\uAD6D\uC751\uAE09\uC758\uD559\uD68C \xB7 \uD3D0 \uCD08\uC74C\uD30C","https://www.acep.org/sonoguide/basic/lung/"],usheart:["\uBBF8\uAD6D\uC751\uAE09\uC758\uD559\uD68C \xB7 \uC751\uAE09 \uC2EC\uC7A5 \uCD08\uC74C\uD30C","https://www.acep.org/sonoguide/basic/cardiac/"],esc:["\uC720\uB7FD\uC2EC\uC7A5\uD559\uD68C \xB7 \uAE09\uC131\uAD00\uC0C1\uB3D9\uB9E5\uC99D\uD6C4\uAD70 \uC9C4\uB8CC\uC9C0\uCE68","https://academic.oup.com/eurheartj/article/44/38/3720/7243210"],acc:["\uBBF8\uAD6D\uC2EC\uC7A5\uD559\uD68C \xB7 \uC751\uAE09\uC2E4 \uD749\uD1B5 \uD3C9\uAC00","https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2022/10/10/23/15/2022-ACC-Expert-Consensus-on-Chest-Pain"],aorta:["ACC\xB7AHA \xB7 \uB300\uB3D9\uB9E5\uC9C8\uD658 \uC9C4\uB8CC\uC9C0\uCE68","https://pmc.ncbi.nlm.nih.gov/articles/PMC9860464/"],acr:["\uBBF8\uAD6D\uC601\uC0C1\uC758\uD559\uD68C \xB7 \uAC00\uC784\uAE30 \uAE09\uC131 \uACE8\uBC18\uD1B5\uC758 \uC601\uC0C1\uAC80\uC0AC","https://www.radiologyinfo.org/en/info/acs-acute-pelvic-pain-reproductive-age"],rlq:["\uBBF8\uAD6D\uC601\uC0C1\uC758\uD559\uD68C \xB7 \uC6B0\uD558\uBCF5\uBD80 \uD1B5\uC99D\uC758 \uC601\uC0C1\uAC80\uC0AC","https://www.radiologyinfo.org/en/info/acs-right-lower-quadrant-pain"],wses:["\uC138\uACC4\uC751\uAE09\uC678\uACFC\uD559\uD68C \xB7 \uCDA9\uC218\uC5FC \uC9C4\uB8CC\uC9C0\uCE68","https://pubmed.ncbi.nlm.nih.gov/41604201/"],preg:["\uBBF8\uAD6D\uC751\uAE09\uC758\uD559\uD68C \xB7 \uCD08\uAE30 \uC784\uC2E0 \uCD08\uC74C\uD30C","https://www.acep.org/sonoguide/basic/early-pregnancy/"],ect:["\uBBF8\uAD6D\uC0B0\uBD80\uC778\uACFC\uD559\uD68C \xB7 \uB09C\uAD00 \uC784\uC2E0","https://pubmed.ncbi.nlm.nih.gov/29470343/"],cap:["\uBBF8\uAD6D\uAC10\uC5FC\uD559\uD68C \xB7 \uC9C0\uC5ED\uC0AC\uD68C\uD68D\uB4DD\uD3D0\uB834 \uC9C4\uB8CC \uACBD\uB85C","https://www.idsociety.org/globalassets/idsa/practice-guidelines/community-acquired-pneumonia-in-adults/cap-clinical-pathway-final-online.pdf"],ssc:["\uC911\uD658\uC790\uC758\uD559\uD68C \xB7 \uD328\uD608\uC99D \uBC0F \uD328\uD608\uC131 \uC1FC\uD06C \uC9C4\uB8CC\uC9C0\uCE68","https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"],bts:["\uC601\uAD6D\uD749\uBD80\uD559\uD68C \xB7 \uC751\uAE09 \uC0B0\uC18C\uC694\uBC95","https://www.brit-thoracic.org.uk/quality-improvement/guidelines/emergency-oxygen/"],gina:["GINA \xB7 \uCC9C\uC2DD \uAD00\uB9AC \uC694\uC57D \uC9C0\uCE68","https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf"]},mi={ecg:["12\uC720\uB3C4 \uC2EC\uC804\uB3C4",22],troponin:["\uACE0\uAC10\uB3C4 \uD2B8\uB85C\uD3EC\uB2CC",135],cxr:["\uC774\uB3D9\uC2DD \uD749\uBD80 X\uC120",58],echo:["\uCE68\uC0C1 \uC2EC\uC7A5 \uCD08\uC74C\uD30C",33],cta:["\uB300\uB3D9\uB9E5 CT \uD608\uAD00\uC870\uC601",118],hcg:["\uC784\uC2E0\uBC18\uC751\uAC80\uC0AC",26],cbc:["\uD608\uC561\xB7\uC2E0\uC7A5\uAE30\uB2A5",89],fast:["\uBCF5\uBD80\xB7\uACE8\uBC18 \uD604\uC7A5 \uCD08\uC74C\uD30C",23],tvus:["\uC0B0\uBD80\uC778\uACFC \uC9C8\uC2DD \uCD08\uC74C\uD30C",93],ct:["\uBCF5\uBD80 \uC870\uC601 CT",126],urine:["\uC18C\uBCC0\uAC80\uC0AC",47],abg:["\uB3D9\uB9E5\uD608 \uAC00\uC2A4\uBD84\uC11D",38],infect:["\uD608\uC561\uBC30\uC591\xB7\uC816\uC0B0",74],pef:["\uCD5C\uB300\uD638\uAE30\uC720\uC18D",17],lung:["\uD3D0 \uCD08\uC74C\uD30C",26],labs:["\uD608\uC561\xB7\uC804\uD574\uC9C8",76]},gi={face:["\uC758\uC2DD\xB7\uAE30\uB3C4 \uD655\uC778","face","penlight","\uC5BC\uAD74"],chest:["\uC2EC\uD3D0 \uCCAD\uC9C4","chest","scope","\uD749\uBD80"],abdomen:["\uBCF5\uBD80 \uC9C4\uCC30","abdomen","touch","\uBCF5\uBD80"],wrist:["\uB9D0\uCD08 \uAD00\uB958 \uD655\uC778","wrist","touch","\uC190\uBAA9"],pulse:["\uC591\uD314 \uD608\uC555\xB7\uB9E5\uBC15","cuff","cuff","\uC0C1\uC644"],monitor:["\uC2EC\uC804\uB3C4 \uAC10\uC2DC \uC5F0\uACB0","monitor","lead","\uAC10\uC2DC \uC804\uADF9"],oxygen:["\uC0B0\uC18C \uB9C8\uC2A4\uD06C \uC801\uC6A9","oxygen","mask","\uCF54\uC640 \uC785"],access:["\uC815\uB9E5 \uB77C\uC778 \uC5F0\uACB0","access","connector","\uC218\uC561 \uD3EC\uD2B8"],check:["\uCC98\uCE58 \uBC18\uC751 \uD655\uC778","chest","scope","\uD749\uBD80"]},Mr={monitor:"\uC2EC\uC804\uB3C4 \uAC10\uC2DC \uC5F0\uACB0",oxygen:"\uC0B0\uC18C \uB9C8\uC2A4\uD06C \uC801\uC6A9",access:"\uC815\uB9E5 \uB77C\uC778 \uC5F0\uACB0",check:"\uCC98\uCE58 \uBC18\uC751 \uD655\uC778",pci:"\uC2EC\uD608\uAD00 \uC911\uC7AC\uD300 \uD638\uCD9C",asa:"\uC544\uC2A4\uD53C\uB9B0 \uD22C\uC5EC \uAC80\uD1A0",aorta:"\uC2EC\uC7A5\uD608\uAD00\uD749\uBD80\uC678\uACFC \uD638\uCD9C",impulse:"\uB300\uB3D9\uB9E5 \uBD80\uB2F4 \uC644\uD654 \uCE58\uB8CC",surgery:"\uC678\uACFC \uD611\uC9C4 \uC694\uCCAD",npo:"\uAE08\uC2DD\xB7\uD1B5\uC99D \uC870\uC808",ob:"\uC0B0\uBD80\uC778\uACFC \uC751\uAE09 \uD638\uCD9C",blood:"\uCD9C\uD608 \uC18C\uC0DD\uD300 \uAC00\uB3D9",abx:"\uACBD\uD5D8\uC801 \uD56D\uC0DD\uC81C \uC2DC\uC791",icu:"\uC911\uD658\uC790\uD300 \uD638\uCD9C",neb:"\uD761\uC785 \uAE30\uAD00\uC9C0\uD655\uC7A5\uC81C",steroid:"\uC804\uC2E0 \uC2A4\uD14C\uB85C\uC774\uB4DC",repeat:"\uAE30\uAD00\uC9C0\uD655\uC7A5\uC81C \uBC18\uBCF5"},Xu=[{questions:["\uBC1C\uBCD1 \uC2DC\uC810\xB7\uD1B5\uC99D \uC591\uC0C1","\uBC29\uC0AC\uD1B5\xB7\uB3D9\uBC18 \uC99D\uC0C1","\uBCD1\uB825\xB7\uC57D\uBB3C\xB7\uCD9C\uD608 \uC704\uD5D8"],exam:["face","chest","pulse","abdomen"],tests:["ecg","troponin","echo","cta","cxr"],care:["monitor","access","pci","asa","aorta","impulse"],dx:["\uAE09\uC131 \uC804\uBCBD STEMI","\uAE09\uC131 A\uD615 \uB300\uB3D9\uB9E5\uBC15\uB9AC","\uAE09\uC131 \uC2EC\uB0AD\uC5FC","\uC704\uC2DD\uB3C4\uC5ED\uB958"],dest:["\uC751\uAE09 \uC2EC\uD608\uAD00\uC870\uC601\uC2E4","\uC2EC\uC7A5\uD608\uAD00\uD749\uBD80\uC678\uACFC \uC218\uC220\uC2E4","\uAD00\uCC30\uC2E4","\uADC0\uAC00"]},{questions:["\uD1B5\uC99D \uC704\uCE58\uC640 \uBCC0\uD654","\uB9C8\uC9C0\uB9C9 \uC0DD\uB9AC\xB7\uCD9C\uD608","\uB3D9\uBC18 \uC99D\uC0C1\xB7\uC54C\uB808\uB974\uAE30"],exam:["face","abdomen","wrist","chest"],tests:["hcg","fast","cbc","ct","tvus","urine"],care:["access","npo","blood","surgery","ob"],dx:["\uC790\uAD81\uC678\uC784\uC2E0 \uD30C\uC5F4 \uC758\uC2EC","\uAE09\uC131 \uCDA9\uC218\uC5FC","\uB2E8\uC21C \uBC29\uAD11\uC5FC","\uC694\uAD00\uACB0\uC11D"],dest:["\uC0B0\uBD80\uC778\uACFC \uC751\uAE09 \uC218\uC220\uC2E4","\uC678\uACFC \uC785\uC6D0\xB7\uC218\uC220 \uD3C9\uAC00","\uACBD\uACFC \uAD00\uCC30","\uADC0\uAC00"]},{questions:["\uD638\uD761\uACE4\uB780\uC758 \uACBD\uACFC","\uACFC\uAC70\uB825\xB7\uD3C9\uC18C \uC57D\uBB3C","\uC54C\uB808\uB974\uAE30\xB7\uB3D9\uBC18 \uC99D\uC0C1"],exam:["face","chest","wrist","abdomen"],tests:["cxr","abg","infect","pef","lung","labs"],care:["oxygen","access","neb","steroid","repeat","abx","icu"],dx:["\uAE09\uC131 \uD3D0\uBD80\uC885","\uC911\uC99D \uCC9C\uC2DD \uC545\uD654","\uC9C0\uC5ED\uC0AC\uD68C\uD68D\uB4DD\uD3D0\uB834","\uAE34\uC7A5\uC131 \uAE30\uD749"],dest:["\uC77C\uBC18 \uC678\uB798","\uD638\uD761\uAE30 \uC9D1\uC911 \uAD00\uCC30 \uBCD1\uC0C1","\uC911\uD658\uC790\uC2E4","\uADC0\uAC00"]}],qu=[{name:"\uD55C\uB3C4\uC724",age:"54\uC138 \uB0A8",cc:"\uAC00\uC2B4 \uD1B5\uC99D",intro:"\uAC00\uC2B4\uC774 \uB108\uBB34 \uC544\uD30C\uC694. \uC774\uB7F0 \uC801\uC740 \uCC98\uC74C\uC774\uC5D0\uC694."},{name:"\uC724\uC11C\uC9C4",age:"29\uC138 \uC5EC",cc:"\uC624\uB978\uCABD \uC544\uB7AB\uBC30 \uD1B5\uC99D",intro:"\uC544\uB7AB\uBC30\uAC00 \uB108\uBB34 \uC544\uD30C\uC11C \uC11C \uC788\uAE30\uB3C4 \uD798\uB4E4\uC5B4\uC694."},{name:"\uBC15\uC601\uC218",age:"68\uC138 \uB0A8",cc:"\uD638\uD761\uACE4\uB780",intro:"\uC228\uC774\u2026 \uC790\uAFB8 \uCC28\uC694."}],Yu={mi:{id:0,dx:0,dest:0,refs:["esc","acc","usheart"],v:[108,142,86,22,96,36.6],pain:8,hx:["35\uBD84 \uC804 \uACC4\uB2E8\uC744 \uC624\uB974\uB2E4 \uAC00\uC2B4 \uD55C\uAC00\uC6B4\uB370\uAC00 \uC870\uC774\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uC26C\uC5B4\uB3C4 \uAC00\uB77C\uC549\uC9C0 \uC54A\uC544\uC694.","\uC67C\uCABD \uD314\uACFC \uD131\uAE4C\uC9C0 \uBB35\uC9C1\uD574\uC694. \uC2DD\uC740\uB540\uC774 \uB098\uACE0 \uC18D\uB3C4 \uC6B8\uB801\uAC70\uB824\uC694.","\uB2F9\uB1E8\uC640 \uACE0\uD608\uC555\uC774 \uC788\uACE0 \uB2F4\uBC30\uB97C \uD53C\uC6CC\uC694. \uC544\uC2A4\uD53C\uB9B0 \uC54C\uB808\uB974\uAE30\uB098 \uCD5C\uADFC \uCD9C\uD608\uC740 \uC5C6\uC5B4\uC694."],exam:{face:"\uC758\uC2DD \uBA85\uB8CC. \uAE30\uB3C4\uB294 \uC5F4\uB824 \uC788\uACE0 \uC2DD\uC740\uB540\uC774 \uB09C\uB2E4.",chest:"\uBE48\uB9E5. \uC0C8 \uC2EC\uC7A1\uC74C\uC740 \uB4E4\uB9AC\uC9C0 \uC54A\uACE0 \uC591\uCABD \uD3D0\uC74C\uC740 \uAE68\uB057\uD558\uB2E4.",pulse:"\uC624\uB978\uD314 142/86, \uC67C\uD314 140/84 mmHg. \uC694\uACE8\uB9E5\uBC15\uC740 \uB300\uCE6D\uC774\uB2E4.",abdomen:"\uC555\uD1B5\uC774\uB098 \uBC15\uB3D9\uC131 \uC885\uAD34\uAC00 \uC5C6\uB2E4."},tests:{ecg:"\uB3D9\uC131\uBE48\uB9E5. V2\u2013V4\uC5D0\uC11C \uC5F0\uC18D\uB41C 2.5\u20133 mm ST \uC0C1\uC2B9, III\xB7aVF\uC5D0\uC11C \uAC70\uC6B8\uC0C1 ST \uD558\uAC15.",troponin:"hs-cTnT 9 ng/L. \uC774 \uAC80\uC0AC\uC2E4\uC758 99\uBC31\uBD84\uC704\uB294 14 ng/L. \uBC1C\uBCD1 \uCD08\uAE30 \uAC80\uCCB4\uB2E4.",echo:"\uC88C\uC2EC\uC2E4 \uB2E8\uCD95 \uC601\uC0C1\uC5D0\uC11C \uC804\uBCBD\uC758 \uAD6D\uC18C \uBCBD\uC6B4\uB3D9 \uC800\uD558\uAC00 \uC758\uC2EC\uB41C\uB2E4. \uC2EC\uB0AD\uC0BC\uCD9C \uC5C6\uC74C.",cta:"\uB300\uB3D9\uB9E5 \uB0B4\uB9C9\uD310\uC774\uB098 \uD30C\uC5F4 \uC18C\uACAC \uC5C6\uC74C. \uD749\uD1B5\uC740 \uACC4\uC18D\uB41C\uB2E4.",cxr:"\uC885\uACA9\uB3D9 \uD655\uC7A5\uC774\uB098 \uD3D0\uBD80\uC885\uC740 \uB69C\uB837\uD558\uC9C0 \uC54A\uB2E4."},actions:{pci:"\uC911\uC7AC\uD300\uC774 \uD638\uCD9C\uC744 \uBC1B\uC558\uB2E4. \uC2DC\uC220\uC2E4\uC744 \uC5F4\uACE0 \uC774\uC1A1 \uC911 \uBAA8\uB2C8\uD130\uB9C1\uC744 \uC900\uBE44\uD55C\uB2E4.",asa:"\uC54C\uB808\uB974\uAE30, \uCD9C\uD608 \uC704\uD5D8\uACFC \uC0BC\uD0B4\uC744 \uD655\uC778\uD55C \uB4A4 \uD56D\uD608\uC18C\uD310 \uCE58\uB8CC\uB97C \uC2DC\uC791\uD588\uB2E4. \uC911\uC7AC\uD300\uC774 \uD6C4\uC18D \uC57D\uC81C\uB97C \uC870\uC728\uD55C\uB2E4."},plan:["ecg","pci","asa","monitor","check"],evidence:["ecg","hx0","pulse"],urgent:"pci",limit:1460,reassess:"\uD1B5\uC99D\uC774 \uB0A8\uC544 \uC788\uB2E4. \uC2EC\uC804\uB3C4\uC0C1 ST \uC0C1\uC2B9\uB3C4 \uC9C0\uC18D\uB41C\uB2E4. \uC7AC\uAD00\uB958\uB97C \uBBF8\uB8E8\uC9C0 \uC54A\uACE0 \uAC10\uC2DC\uD558\uC5D0 \uC778\uACC4\uD55C\uB2E4.",outcome:"\uC2EC\uD608\uAD00\uC870\uC601\uC2E4\uC5D0\uC11C \uC804\uD558\uD589\uC9C0 \uD3D0\uC0C9\uC744 \uD655\uC778\uD558\uACE0 \uC751\uAE09 \uC911\uC7AC\uC220\uC744 \uC2DC\uD589\uD588\uB2E4.",explanation:"\uBC1C\uBCD1 \uCD08\uAE30\uC5D0\uB294 \uD2B8\uB85C\uD3EC\uB2CC\uC774 \uB0AE\uC744 \uC218 \uC788\uB2E4. \uC9C0\uC18D\uB418\uB294 \uD5C8\uD608 \uC99D\uC0C1\uACFC \uC804\uBCBD ST \uC0C1\uC2B9\uC774 \uC788\uC73C\uBA74 \uD608\uC561\uAC80\uC0AC \uACB0\uACFC\uB97C \uAE30\uB2E4\uB9AC\uC9C0 \uC54A\uACE0 \uC7AC\uAD00\uB958 \uACBD\uB85C\uB97C \uAC00\uB3D9\uD55C\uB2E4."},dis:{id:0,dx:1,dest:1,refs:["aorta","acc","usheart"],v:[112,186,98,24,96,36.4],pain:10,hx:["\uC0E4\uC6CC\uD558\uB358 \uC911 \uAC11\uC790\uAE30 \uC2DC\uC791\uD588\uC5B4\uC694. \uCC98\uC74C\uBD80\uD130 \uCC38\uC744 \uC218 \uC5C6\uC774 \uC544\uD320\uC5B4\uC694.","\uAC00\uC2B4\uC5D0\uC11C \uB0A0\uAC1C\uBF08 \uC0AC\uC774\uB85C \uCC22\uC5B4\uC9C0\uB294 \uB290\uB08C\uC774 \uC62E\uACA8 \uAC14\uC5B4\uC694. \uC67C\uC190\uC774 \uC800\uB9BD\uB2C8\uB2E4.","\uD608\uC555\uC57D\uC744 \uD55C \uB2EC\uC9F8 \uBABB \uBA39\uC5C8\uC5B4\uC694. \uCC9C\uC2DD\uC774\uB098 \uC57D\uBB3C \uC54C\uB808\uB974\uAE30, \uCD9C\uD608\uC740 \uC5C6\uC5B4\uC694."],exam:{face:"\uC758\uC2DD \uBA85\uB8CC. \uB69C\uB837\uD55C \uD3B8\uB9C8\uBE44\uB294 \uC5C6\uC73C\uB098 \uD1B5\uC99D\uC73C\uB85C \uC548\uC808\uBD80\uC808\uBABB\uD55C\uB2E4.",chest:"\uC2EC\uBC15\uB3D9\uC774 \uBE60\uB974\uB2E4. \uD3D0\uC74C\uC740 \uC591\uCE21\uC774 \uBE44\uC2B7\uD558\uACE0 \uC218\uD3EC\uC74C\uC740 \uB4E4\uB9AC\uC9C0 \uC54A\uB294\uB2E4.",pulse:"\uCD08\uC9C4 \uC624\uB978\uD314 186/98, \uC67C\uD314 146/82 mmHg. \uC67C\uCABD \uC694\uACE8\uB9E5\uBC15\uC774 \uC57D\uD558\uB2E4.",abdomen:"\uBC30\uB294 \uBD80\uB4DC\uB7FD\uACE0 \uD1B5\uC99D\uC740 \uC8FC\uB85C \uB4F1\uC5D0\uC11C \uB290\uAEF4\uC9C4\uB2E4."},tests:{ecg:"\uB3D9\uC131\uBE48\uB9E5\uACFC \uC88C\uC2EC\uC2E4 \uBE44\uB300. \uAE09\uC131 \uAD00\uC0C1\uB3D9\uB9E5 \uD3D0\uC0C9\uC744 \uC2DC\uC0AC\uD558\uB294 ST \uC0C1\uC2B9\uC740 \uC5C6\uB2E4.",troponin:"hs-cTnT 21 ng/L. \uC774 \uAC80\uC0AC\uC2E4\uC758 99\uBC31\uBD84\uC704\uB294 14 ng/L. \uB2E8\uC77C \uC0C1\uC2B9\uB9CC\uC73C\uB85C \uC6D0\uC778\uC744 \uC815\uD560 \uC218 \uC5C6\uB2E4.",echo:"\uB300\uB3D9\uB9E5 \uADFC\uBD80\uAC00 \uB298\uC5B4\uB098 \uC788\uB2E4. \uC0C1\uD589\uB300\uB3D9\uB9E5 \uC804\uCCB4\uB294 \uBCF4\uC774\uC9C0 \uC54A\uC73C\uBA70 \uC2EC\uC7A5\uB20C\uB9BC \uC18C\uACAC\uC740 \uC5C6\uB2E4.",cta:"\uC0C1\uD589\uB300\uB3D9\uB9E5\uBD80\uD130 \uB300\uB3D9\uB9E5\uAD81\uAE4C\uC9C0 \uB0B4\uB9C9\uD310\uC774 \uBCF4\uC778\uB2E4. \uC67C\uCABD \uC1C4\uACE8\uD558\uB3D9\uB9E5 \uAE30\uC2DC\uBD80\uAE4C\uC9C0 \uC774\uC5B4\uC9C4\uB2E4.",cxr:"\uC0C1\uBD80 \uC885\uACA9\uB3D9 \uC74C\uC601\uC774 \uB113\uB2E4. \uB2E8\uC21C \uC601\uC0C1\uB9CC\uC73C\uB85C \uC6D0\uC778\uC744 \uD655\uC815\uD560 \uC218 \uC5C6\uB2E4."},actions:{aorta:"\uD749\uBD80\uC678\uACFC\uAC00 \uC751\uAE09 \uC218\uC220 \uC900\uBE44\uC5D0 \uB4E4\uC5B4\uAC14\uB2E4. \uD608\uC561\uACFC \uC774\uC1A1\uD300\uC744 \uD655\uBCF4\uD55C\uB2E4.",impulse:"\uAD00\uB958\uC640 \uAE08\uAE30\uB97C \uD655\uC778\uD588\uB2E4. \uB3D9\uB9E5\uC555 \uAC10\uC2DC\uD558\uC5D0 \uD1B5\uC99D\uACFC \uC2EC\uBC15\uC218, \uD608\uC555\uC744 \uC870\uC808\uD55C\uB2E4."},plan:["pulse","cta","aorta","impulse","check"],evidence:["hx0","hx1","pulse","echo","cta"],urgent:"aorta",limit:1280,reassess:"\uC2EC\uBC15\uC218\uAC00 \uB0B4\uB824\uAC00\uACE0 \uC758\uC2DD\uC740 \uBA85\uB8CC\uD558\uB2E4. \uC591\uD314\uC758 \uB9E5\uBC15 \uCC28\uC774\uB294 \uB0A8\uC544 \uC788\uB2E4. \uC218\uC220\uD300\uC774 \uC989\uC2DC \uC218\uC6A9\uD55C\uB2E4.",outcome:"\uC0C1\uD589\uB300\uB3D9\uB9E5 \uCE68\uBC94\uC73C\uB85C \uC751\uAE09 \uC218\uC220\uC744 \uBC1B\uC558\uB2E4. \uC218\uC220\uD300\uC774 \uC67C\uD314 \uAD00\uB958\uB97C \uB2E4\uC2DC \uD3C9\uAC00\uD55C\uB2E4.",explanation:"\uB3CC\uC5F0 \uC2DC\uC791\uD55C \uADF9\uC2EC\uD55C \uD749\uD1B5, \uB4F1\uC73C\uB85C \uC62E\uACA8\uAC00\uB294 \uD1B5\uC99D\uACFC \uB9E5\uBC15 \uBE44\uB300\uCE6D\uC740 \uC704\uD5D8 \uC2E0\uD638\uB2E4. \uC774 \uC0AC\uB840\uB294 \uC601\uC0C1\uAC80\uC0AC\uAC00 \uAC00\uB2A5\uD55C \uD608\uC5ED\uD559 \uC0C1\uD0DC\uB2E4. \uC0C1\uD589\uB300\uB3D9\uB9E5 \uCE68\uBC94\uC740 \uC751\uAE09 \uC218\uC220 \uC801\uC751\uC99D\uC774\uB2E4."},app:{id:1,dx:1,dest:1,refs:["acr","rlq","wses","usfast"],v:[101,114,72,19,99,38.1],pain:7,hx:["\uC5B4\uC82F\uBC24 \uBC30\uAF3D \uADFC\uCC98\uAC00 \uC544\uD320\uB294\uB370 \uC9C0\uAE08\uC740 \uC624\uB978\uCABD \uC544\uB798\uAC00 \uB354 \uC544\uD30C\uC694. \uC6C0\uC9C1\uC774\uBA74 \uB354 \uC544\uD504\uACE0\uC694.","\uB9C8\uC9C0\uB9C9 \uC0DD\uB9AC\uB294 2\uC8FC \uC804\uC774\uACE0 \uCD9C\uD608\uC740 \uC5C6\uC5B4\uC694. \uC784\uC2E0 \uAC00\uB2A5\uC131\uC740 \uB0AE\uC544 \uBCF4\uC774\uC9C0\uB9CC \uD655\uC2E4\uD558\uC9C0 \uC54A\uC544\uC694.","\uC785\uB9DB\uC774 \uC5C6\uACE0 \uD55C \uBC88 \uD1A0\uD588\uC5B4\uC694. \uC124\uC0AC\uB098 \uBC30\uB1E8\uD1B5\uC740 \uC5C6\uACE0 \uC57D\uBB3C \uC54C\uB808\uB974\uAE30\uB3C4 \uC5C6\uC5B4\uC694."],exam:{face:"\uBA85\uB8CC\uD558\uAC8C \uB300\uB2F5\uD558\uACE0 \uAE30\uB3C4\uB294 \uC548\uC815\uC801\uC774\uB2E4.",abdomen:"\uC6B0\uD558\uBCF5\uBD80 \uAD6D\uC18C \uC555\uD1B5\uACFC \uBC29\uC5B4\uAC00 \uC788\uB2E4. \uAE30\uCE68\uD560 \uB54C \uAC19\uC740 \uACF3\uC758 \uD1B5\uC99D\uC774 \uC2EC\uD574\uC9C4\uB2E4.",wrist:"\uB9D0\uCD08\uB294 \uB530\uB73B\uD558\uACE0 \uB9E5\uBC15\uC774 \uADDC\uCE59\uC801\uC774\uB2E4.",chest:"\uC2EC\uC74C\uACFC \uD638\uD761\uC74C\uC5D0\uC11C \uD2B9\uC774 \uC18C\uACAC\uC740 \uC5C6\uB2E4."},tests:{hcg:"\uD608\uCCAD \u03B2-hCG \uC74C\uC131. \uAC80\uC0AC \uC218\uCE58 < 1 IU/L.",fast:"\uAC04\uC2E0\uC640\uC640 \uACE8\uBC18\uC5D0 \uC720\uC758\uD55C \uC720\uB9AC\uC561\uC740 \uC5C6\uB2E4. \uC774\uBC88 \uAC80\uC0AC\uB85C \uCDA9\uC218\uB294 \uD3C9\uAC00\uD558\uC9C0 \uBABB\uD588\uB2E4.",cbc:"\uBC31\uD608\uAD6C 15,400/\xB5L, \uD638\uC911\uAD6C 87%, Hb 12.9 g/dL. \uC2E0\uAE30\uB2A5 \uC815\uC0C1.",ct:"\uCDA9\uC218 \uC9C1\uACBD 11 mm. \uBCBD\uC774 \uB450\uAEBC\uC6CC\uC9C0\uACE0 \uC8FC\uBCC0 \uC9C0\uBC29 \uCE68\uC724\uC774 \uBCF4\uC778\uB2E4. \uB18D\uC591\xB7\uCC9C\uACF5 \uC18C\uACAC\uC740 \uC5C6\uB2E4.",tvus:"\uB09C\uC18C\uC5D0 \uB69C\uB837\uD55C \uC885\uAD34\uB098 \uB2E4\uB7C9\uC758 \uACE8\uBC18 \uB0B4 \uC720\uB9AC\uC561\uC740 \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4.",urine:"\uBC31\uD608\uAD6C\uC640 \uC544\uC9C8\uC0B0\uC5FC \uC74C\uC131. \uD608\uB1E8 \uC5C6\uC74C."},actions:{npo:"\uAE08\uC2DD\uACFC \uC9C4\uD1B5\uC744 \uC2DC\uC791\uD588\uB2E4. \uC9C4\uD1B5 \uC774\uD6C4\uC5D0\uB3C4 \uBCF5\uBD80 \uC18C\uACAC\uC744 \uB2E4\uC2DC \uD655\uC778\uD55C\uB2E4.",surgery:"\uC678\uACFC\uAC00 \uC9C4\uCC30\uACFC \uC601\uC0C1 \uC18C\uACAC\uC744 \uAC80\uD1A0\uD55C\uB2E4. \uC218\uC220 \uC5EC\uBD80\uC640 \uD56D\uC0DD\uC81C \uACC4\uD68D\uC744 \uD658\uC790\uC640 \uB17C\uC758\uD55C\uB2E4."},plan:["hcg","ct","npo","surgery","check"],evidence:["hx0","abdomen","hcg","ct"],urgent:"surgery",limit:3200,reassess:"\uD1B5\uC99D\uC774 \uC904\uC5C8\uC9C0\uB9CC \uC6B0\uD558\uBCF5\uBD80 \uC555\uD1B5\uC740 \uB0A8\uC544 \uC788\uB2E4. \uD608\uC555\uACFC \uAD00\uB958\uB294 \uC548\uC815\uC801\uC774\uB2E4.",outcome:"\uC678\uACFC\uC5D0\uC11C \uBE44\uC218\uC220 \uCE58\uB8CC\uC640 \uC218\uC220\uC758 \uC7A5\uB2E8\uC810\uC744 \uC124\uBA85\uD588\uB2E4. \uD658\uC790\uB294 \uBCF5\uAC15\uACBD \uC218\uC220\uC744 \uC120\uD0DD\uD588\uB2E4.",explanation:"\uBC30\uAF3D \uC8FC\uBCC0\uC5D0\uC11C \uC6B0\uD558\uBCF5\uBD80\uB85C \uC774\uB3D9\uD55C \uD1B5\uC99D\uC774 \uB2E8\uC11C\uB2E4. \uC784\uC2E0 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uACE0 \uC9C4\uCC30\uACFC \uC601\uC0C1\uC744 \uC885\uD569\uD55C\uB2E4. \uCD08\uC74C\uD30C\uC5D0\uC11C \uCDA9\uC218\uAC00 \uC548 \uBCF4\uC600\uB2E4\uB294 \uC774\uC720\uB9CC\uC73C\uB85C \uBC30\uC81C\uD560 \uC218 \uC5C6\uB2E4."},ect:{id:1,dx:0,dest:0,refs:["preg","ect","acr","usfast"],v:[119,98,62,24,98,36.5],pain:9,hx:["\uD55C \uC2DC\uAC04 \uC804 \uAC11\uC790\uAE30 \uC624\uB978\uCABD \uACE8\uBC18\uC774 \uCC22\uC5B4\uC9C0\uB4EF \uC544\uD320\uC5B4\uC694. \uC77C\uC5B4\uC11C\uB2E4\uAC00 \uB208\uC55E\uC774 \uCE84\uCE84\uD574\uC84C\uC5B4\uC694.","\uB9C8\uC9C0\uB9C9 \uC0DD\uB9AC\uAC00 7\uC8FC \uC804\uC774\uC5C8\uC5B4\uC694. \uC774\uD2C0\uC9F8 \uD53C\uAC00 \uC870\uAE08 \uBE44\uCE58\uACE0 \uC788\uC5B4\uC694.","\uB204\uC6B0\uBA74 \uC5B4\uAE68 \uB05D\uAE4C\uC9C0 \uC544\uD30C\uC694. \uC57D\uBB3C \uC54C\uB808\uB974\uAE30\uB294 \uC5C6\uC5B4\uC694."],exam:{face:"\uB300\uB2F5\uC740 \uD558\uC9C0\uB9CC \uC5BC\uAD74\uC774 \uCC3D\uBC31\uD558\uACE0 \uC2DD\uC740\uB540\uC774 \uB09C\uB2E4.",abdomen:"\uC6B0\uCE21 \uD558\uBCF5\uBD80 \uC555\uD1B5\uACFC \uBCF5\uB9C9 \uC790\uADF9 \uC18C\uACAC. \uBCF5\uBD80 \uC804\uBC18\uC5D0 \uD1B5\uC99D\uC744 \uD638\uC18C\uD55C\uB2E4.",wrist:"\uC190\uB05D\uC774 \uCC28\uACE0 \uC694\uACE8\uB9E5\uBC15\uC774 \uC57D\uD558\uB2E4. \uBAA8\uC138\uD608\uAD00 \uC7AC\uCDA9\uC804\uC774 \uB2A6\uB2E4.",chest:"\uC228\uC774 \uBE60\uB974\uC9C0\uB9CC \uC591\uCABD \uD638\uD761\uC74C\uC740 \uB300\uCE6D\uC774\uB2E4."},tests:{hcg:"\uD608\uCCAD \u03B2-hCG \uC591\uC131. \uC784\uC2E0 \uC704\uCE58\uB294 \uC218\uCE58\uB9CC\uC73C\uB85C \uD310\uB2E8\uD560 \uC218 \uC5C6\uB2E4.",fast:"\uACE8\uBC18\uACFC \uAC04\uC2E0\uC640\uC5D0 \uB2E4\uB7C9\uC758 \uBCF5\uAC15 \uB0B4 \uC720\uB9AC\uC561\uC774 \uBCF4\uC778\uB2E4. \uBCF5\uBD80 \uCD08\uC74C\uD30C\uB85C\uB294 \uC790\uAD81 \uB0B4 \uC784\uC2E0\uB0AD\uC744 \uD655\uC778\uD558\uC9C0 \uBABB\uD588\uB2E4.",cbc:"Hb 10.8 g/dL, \uD608\uC18C\uD310 224,000/\xB5L. \uAE09\uC131 \uCD9C\uD608\uB7C9\uC744 \uCD08\uAE30 Hb\uB9CC\uC73C\uB85C \uCD94\uC815\uD560 \uC218 \uC5C6\uB2E4.",tvus:"\uC624\uB978\uCABD \uBD80\uC18D\uAE30\uC5D0 \uB09C\uC18C\uC640 \uAD6C\uBD84\uB418\uB294 \uB09C\uAD00 \uC885\uAD34, \uBCF5\uD569\uC131 \uC720\uB9AC\uC561. \uC790\uAD81 \uC548\uC740 \uBE44\uC5B4 \uC788\uB2E4.",urine:"\uD608\uC561 \uBC18\uC751 \uC591\uC131. \uC9C8 \uCD9C\uD608\uC5D0 \uC758\uD55C \uC624\uC5FC \uAC00\uB2A5\uC131\uC774 \uC788\uB2E4."},actions:{blood:"\uB300\uAD6C\uACBD \uC815\uB9E5\uB85C\uC640 \uD608\uC561\uC744 \uD655\uBCF4\uD55C\uB2E4. \uCD9C\uD608 \uD504\uB85C\uD1A0\uCF5C\uC5D0 \uB530\uB77C \uC18C\uC0DD\uC744 \uC2DC\uC791\uD558\uACE0 \uC218\uC220\uC2E4\uC5D0 \uC5F0\uB77D\uD55C\uB2E4.",ob:"\uC0B0\uBD80\uC778\uACFC\uC640 \uB9C8\uCDE8\uD300\uC774 \uC989\uC2DC \uD569\uB958\uD55C\uB2E4. \uCD9C\uD608\uC744 \uBA48\uCD94\uAE30 \uC704\uD55C \uC751\uAE09 \uC218\uC220\uC744 \uC900\uBE44\uD55C\uB2E4.",npo:"\uAE08\uC2DD\uC744 \uC720\uC9C0\uD558\uBA70 \uD608\uC5ED\uD559 \uC0C1\uD0DC\uC5D0 \uB9DE\uCDB0 \uD1B5\uC99D\uC744 \uC870\uC808\uD55C\uB2E4."},plan:["hcg","fast","blood","ob","check"],evidence:["hx1","wrist","fast","hcg","tvus"],urgent:"blood",limit:790,reassess:"\uC18C\uC0DD\uC5D0 \uC77C\uC2DC\uC801\uC73C\uB85C \uBC18\uC751\uD588\uC9C0\uB9CC \uBE48\uB9E5\uC774 \uACC4\uC18D\uB41C\uB2E4. \uCD9C\uD608\uC6D0 \uD1B5\uC81C\uAC00 \uC2DC\uAE09\uD574 \uC218\uC220\uD300\uC5D0 \uBC14\uB85C \uC778\uACC4\uD55C\uB2E4.",outcome:"\uC218\uC220\uC5D0\uC11C \uC6B0\uCE21 \uB09C\uAD00 \uD30C\uC5F4\uACFC \uBCF5\uAC15 \uB0B4 \uCD9C\uD608\uC744 \uD655\uC778\uD588\uB2E4. \uC0B0\uBD80\uC778\uACFC\uAC00 \uCD9C\uD608\uC744 \uC870\uC808\uD588\uB2E4.",explanation:"\uC0DD\uB9AC \uC9C0\uC5F0, \uCD9C\uD608, \uAD00\uB958 \uC800\uD558\uC640 \uB2E4\uB7C9\uC758 \uBCF5\uAC15 \uB0B4 \uC720\uB9AC\uC561\uC774 \uD568\uAED8 \uBCF4\uC778\uB2E4. \uBE48 \uC790\uAD81\uB9CC\uC73C\uB85C \uC9C4\uB2E8\uD558\uC9C0 \uC54A\uB294\uB2E4. \uC18C\uC0DD\uACFC \uC0B0\uBD80\uC778\uACFC \uD638\uCD9C\uC744 \uB3D9\uC2DC\uC5D0 \uC9C4\uD589\uD558\uBA70 \uC815\uC2DD \uAC80\uC0AC\uB85C \uC218\uC220\uC744 \uB2A6\uCD94\uC9C0 \uC54A\uB294\uB2E4."},cap:{id:2,dx:2,dest:2,refs:["cap","bts","ssc","uslung"],v:[122,101,64,33,86,39.2],pain:3,hx:["\uC0AC\uD758\uC9F8 \uC624\uD55C\uC774 \uB098\uACE0 \uB204\uB7F0 \uAC00\uB798\uAC00 \uB098\uC640\uC694. \uC624\uB298 \uC544\uCE68\uBD80\uD130 \uC228\uC774 \uBD80\uCA4D \uAC00\uBE60\uC84C\uC5B4\uC694.","\uB2F9\uB1E8\uC57D\uC744 \uBA39\uACE0 \uC788\uC5B4\uC694. \uD3C9\uC18C \uC0B0\uC18C\uB97C \uC4F0\uC9C0\uB294 \uC54A\uC558\uC5B4\uC694.","\uC228\uC744 \uB4E4\uC774\uB9C8\uC2DC\uBA74 \uC624\uB978\uCABD \uAC00\uC2B4\uC774 \uC544\uD30C\uC694. \uCD5C\uADFC \uC785\uC6D0\uC774\uB098 \uD56D\uC0DD\uC81C \uC54C\uB808\uB974\uAE30\uB294 \uC5C6\uC5B4\uC694."],exam:{face:"\uAE30\uB3C4\uB294 \uC5F4\uB824 \uC788\uB2E4. \uC9E7\uC740 \uAD6C\uC808\uB85C\uB9CC \uB300\uB2F5\uD558\uACE0 \uBCF4\uC870 \uD638\uD761\uADFC\uC744 \uC4F4\uB2E4.",chest:"\uC6B0\uD558\uBD80\uC5D0\uC11C \uAD6D\uC18C \uC218\uD3EC\uC74C\uACFC \uAE30\uAD00\uC9C0 \uD638\uD761\uC74C\uC774 \uB4E4\uB9B0\uB2E4. \uC67C\uCABD\uC740 \uBE44\uAD50\uC801 \uAE68\uB057\uD558\uB2E4.",wrist:"\uB9E5\uBC15\uC740 \uBE60\uB974\uACE0 \uBAA8\uC138\uD608\uAD00 \uC7AC\uCDA9\uC804\uC774 \uB2E4\uC18C \uB2A6\uB2E4.",abdomen:"\uBCF5\uBD80\uB294 \uBD80\uB4DC\uB7FD\uACE0 \uAD6D\uC18C \uC555\uD1B5\uC740 \uC5C6\uB2E4."},tests:{cxr:"\uC6B0\uD558\uC5FD\uACFC \uC6B0\uC911\uC5FD\uC5D0 \uACF5\uAE30\uAE30\uAD00\uC9C0\uC74C\uC601\uC744 \uB3D9\uBC18\uD55C \uD3D0\uD3EC \uACBD\uACB0. \uAE30\uD749 \uC5C6\uC74C.",abg:"\uD638\uD761\uC131 \uC54C\uCE7C\uB9AC\uC99D\uACFC \uC0B0\uC18C\uD654 \uC7A5\uC560. pH 7.47, PaCO\u2082 31 mmHg. \uC0B0\uC18C \uC870\uAC74\uC744 \uD568\uAED8 \uAE30\uB85D\uD588\uB2E4.",infect:"\uC816\uC0B0 2.9 mmol/L. \uD608\uC561\uBC30\uC591 \uAC80\uCCB4\uB97C \uBCF4\uB0C8\uB2E4. \uADE0 \uB3D9\uC815\uC740 \uB2F9\uC9C1 \uC774\uD6C4 \uD655\uC778\uD55C\uB2E4.",pef:"\uD638\uD761\uACE4\uB780\uACFC \uAE30\uCE68 \uB54C\uBB38\uC5D0 \uD574\uC11D\uD560 \uB9CC\uD55C \uC218\uCE58\uB97C \uC5BB\uC9C0 \uBABB\uD588\uB2E4.",lung:"\uC624\uB978\uCABD \uAE30\uC800\uBD80 \uAD6D\uC18C \uACBD\uACB0\uACFC \uC6C0\uC9C1\uC774\uB294 \uACF5\uAE30\uAE30\uAD00\uC9C0\uC74C\uC601. \uC591\uCABD \uD3D0 \uBBF8\uB044\uB7FC\uC774 \uC720\uC9C0\uB41C\uB2E4.",labs:"\uBC31\uD608\uAD6C 19,500/\xB5L, BUN 29 mg/dL. \uD608\uC18C\uD310 158,000/\xB5L."},actions:{abx:"\uC54C\uB808\uB974\uAE30\uC640 \uB0B4\uC131\uADE0 \uC704\uD5D8\uC744 \uAC80\uD1A0\uD558\uACE0 \uC911\uC99D \uD3D0\uB834\uC5D0 \uB9DE\uB294 \uACBD\uD5D8\uC801 \uD56D\uC0DD\uC81C\uB97C \uC2DC\uC791\uD588\uB2E4.",icu:"\uC911\uD658\uC790\uD300\uC774 \uCE68\uC0C1\uC5D0\uC11C \uD638\uD761 \uBCF4\uC870 \uC218\uC900\uACFC \uC7A5\uAE30 \uAD00\uB958\uB97C \uD3C9\uAC00\uD55C\uB2E4."},plan:["oxygen","cxr","infect","abx","icu","check"],evidence:["hx0","chest","lung","cxr","labs"],urgent:"oxygen",limit:710,reassess:"\uC0B0\uC18C \uD22C\uC5EC \uD6C4\uC5D0\uB3C4 \uD638\uD761\uC218\uAC00 \uB192\uACE0 \uC0B0\uC18C \uC694\uAD6C\uB7C9\uC774 \uB0A8\uC544 \uC788\uB2E4. \uC911\uD658\uC790\uD300\uACFC \uD638\uD761 \uBCF4\uC870 \uD655\uB300 \uBC0F \uAD00\uB958 \uC7AC\uD3C9\uAC00 \uACC4\uD68D\uC744 \uC778\uACC4\uD55C\uB2E4.",outcome:"\uC911\uD658\uC790\uC2E4\uC5D0\uC11C \uACE0\uC720\uB7C9 \uC0B0\uC18C\uCE58\uB8CC\uB97C \uC774\uC5B4\uAC04\uB2E4. \uBC30\uC591 \uACB0\uACFC\uC640 \uACBD\uACFC\uC5D0 \uB530\uB77C \uD56D\uC0DD\uC81C\uB97C \uC870\uC815\uD560 \uC608\uC815\uC774\uB2E4.",explanation:"\uC800\uC0B0\uC18C\uC99D\uC744 \uBA3C\uC800 \uAD50\uC815\uD55C\uB2E4. \uAD6D\uC18C \uD3D0 \uC18C\uACAC\uACFC \uBC1C\uC5F4, \uB2E4\uC5FD \uCE68\uC724\uC740 \uD3D0\uB834\uC744 \uC9C0\uC9C0\uD55C\uB2E4. \uD328\uD608\uC99D\uC774 \uC758\uC2EC\uB418\uBA74 \uBC30\uC591\uACFC \uC816\uC0B0 \uAC80\uC0AC\uB97C \uBCD1\uD589\uD558\uB418 \uBC30\uC591 \uACB0\uACFC\uAC00 \uB098\uC62C \uB54C\uAE4C\uC9C0 \uD56D\uC0DD\uC81C\uB97C \uBBF8\uB8E8\uC9C0 \uC54A\uB294\uB2E4."},ast:{id:2,dx:1,dest:1,refs:["gina","bts","uslung"],v:[124,148,86,32,88,36.8],pain:2,hx:["\uCC3D\uACE0 \uCCAD\uC18C\uB97C \uD558\uACE0 \uB098\uC11C \uAC11\uC790\uAE30 \uC228\uC774 \uCC3C\uC5B4\uC694. \uC5F4\uC740 \uC5C6\uC5C8\uC5B4\uC694.","\uCC9C\uC2DD\uC73C\uB85C \uC785\uC6D0\uD55C \uC801\uC774 \uC788\uC5B4\uC694. \uC608\uBC29 \uD761\uC785\uC81C\uB294 \uD55C \uB2EC\uC9F8 \uBABB \uC37C\uC2B5\uB2C8\uB2E4.","\uB450\uB4DC\uB7EC\uAE30\uB098 \uC785\uC220 \uBD80\uC885\uC740 \uC5C6\uACE0, \uC74C\uC2DD\uC744 \uBA39\uAC70\uB098 \uC0C8 \uC57D\uC744 \uC4F0\uC9C0\uB294 \uC54A\uC558\uC5B4\uC694."],exam:{face:"\uAE30\uB3C4 \uBD80\uC885\uC740 \uC5C6\uB2E4. \uBCF4\uC870\uADFC\uC744 \uC4F0\uBA70 \uB2E8\uC5B4 \uB2E8\uC704\uB85C \uACA8\uC6B0 \uB2F5\uD55C\uB2E4.",chest:"\uC591\uCE21 \uD638\uAE30\uAC00 \uAE38\uACE0 \uCC9C\uBA85\uC74C\uC774 \uB4E4\uB9B0\uB2E4. \uACF5\uAE30 \uC720\uC785\uC774 \uC804\uBC18\uC801\uC73C\uB85C \uAC10\uC18C\uD588\uB2E4.",wrist:"\uBE48\uB9E5\uC774 \uC788\uC73C\uB098 \uB9D0\uCD08\uB294 \uB530\uB73B\uD558\uACE0 \uC591\uCABD \uB9E5\uBC15\uC774 \uBE44\uC2B7\uD558\uB2E4.",abdomen:"\uBCF5\uBD80\uC5D0 \uC555\uD1B5\uC740 \uC5C6\uB2E4. \uD638\uD761 \uBCF4\uC870\uADFC\uC744 \uD798\uAECF \uC4F0\uACE0 \uC788\uB2E4."},tests:{cxr:"\uACFC\uD33D\uCC3D. \uAD6D\uC18C \uCE68\uC724\uACFC \uAE30\uD749 \uC18C\uACAC\uC740 \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4.",abg:"pH 7.45, PaCO\u2082 33 mmHg. \uD638\uD761 \uB178\uB825\uC774 \uC2EC\uD55C \uC0C1\uD0DC\uC5D0\uC11C \uC774\uC0B0\uD654\uD0C4\uC18C \uCD94\uC774\uB97C \uAD00\uCC30\uD55C\uB2E4.",infect:"\uC816\uC0B0 1.9 mmol/L. \uD608\uC561\uBC30\uC591\uC744 \uC758\uB8B0\uD588\uC73C\uB098 \uD604\uC7AC \uC138\uADE0 \uAC10\uC5FC\uC744 \uB4B7\uBC1B\uCE68\uD558\uB294 \uC18C\uACAC\uC740 \uC801\uB2E4.",pef:"\uCD08\uAE30 \uCE58\uB8CC \uD6C4 \uCD5C\uB300\uD638\uAE30\uC720\uC18D\uC774 \uAC1C\uC778 \uCD5C\uACE0\uCE58\uC758 46%\uB2E4. \uD638\uD761\uACE4\uB780\uC774 \uB0A8\uC544 \uC788\uB2E4.",lung:"\uC591\uCE21 \uD3D0 \uBBF8\uB044\uB7FC\uC774 \uBCF4\uC778\uB2E4. \uAD6D\uC18C \uACBD\uACB0\uC774\uB098 \uC591\uCE21 \uBBF8\uB9CC\uC131 B\uC120\uC740 \uBCF4\uC774\uC9C0 \uC54A\uB294\uB2E4.",labs:"\uBC31\uD608\uAD6C 9,800/\xB5L, K 3.6 mmol/L. \uB69C\uB837\uD55C \uAC10\uC5FC \uB2E8\uC11C\uB294 \uC5C6\uB2E4."},actions:{neb:"\uC0B0\uC18C\uD654\uC640 \uD638\uD761 \uB178\uB825\uC744 \uAC10\uC2DC\uD558\uBA70 \uC18D\uD6A8\uC131 \uAE30\uAD00\uC9C0\uD655\uC7A5\uC81C\uC640 \uC774\uD504\uB77C\uD2B8\uB85C\uD4F8 \uD761\uC785\uC744 \uC2DC\uC791\uD588\uB2E4.",steroid:"\uAE08\uAE30\uB97C \uAC80\uD1A0\uD558\uACE0 \uC804\uC2E0 \uC2A4\uD14C\uB85C\uC774\uB4DC\uB97C \uC870\uAE30\uC5D0 \uD22C\uC5EC\uD588\uB2E4. \uD6A8\uACFC\uAC00 \uB098\uD0C0\uB098\uAE30\uAE4C\uC9C0 \uC2DC\uAC04\uC774 \uD544\uC694\uD558\uB2E4.",repeat:"\uC99D\uC0C1\uACFC \uACF5\uAE30 \uC720\uC785\uC744 \uB2E4\uC2DC \uD3C9\uAC00\uD574 \uD761\uC785 \uCE58\uB8CC\uB97C \uBC18\uBCF5\uD588\uB2E4.",icu:"\uC911\uD658\uC790\uD300\uC774 \uC758\uC2DD\uACFC \uD638\uD761 \uD53C\uB85C\uB97C \uD568\uAED8 \uD3C9\uAC00\uD55C\uB2E4."},plan:["oxygen","neb","steroid","check","repeat"],evidence:["hx1","chest","hx0","pef"],urgent:"oxygen",limit:680,reassess:"\uB9D0\uD560 \uC218 \uC788\uB294 \uBB38\uC7A5\uC774 \uAE38\uC5B4\uC84C\uB2E4. \uACF5\uAE30 \uC720\uC785\uC740 \uC88B\uC544\uC84C\uC9C0\uB9CC \uCC9C\uBA85\uACFC \uC0B0\uC18C \uC694\uAD6C\uB7C9\uC774 \uB0A8\uC544 \uC785\uC6D0 \uAD00\uCC30\uC774 \uD544\uC694\uD558\uB2E4.",outcome:"\uD638\uD761\uAE30 \uC9D1\uC911 \uAD00\uCC30 \uBCD1\uC0C1\uC5D0\uC11C \uD761\uC785 \uCE58\uB8CC\uC640 \uD3D0\uAE30\uB2A5 \uD3C9\uAC00\uB97C \uC774\uC5B4\uAC04\uB2E4. \uD1F4\uC6D0 \uC804 \uC870\uC808\uC81C\uC640 \uD761\uC785\uBC95\uC744 \uC810\uAC80\uD55C\uB2E4.",explanation:"\uC800\uC0B0\uC18C\uC99D\uACFC \uC9E7\uC740 \uB9D0, \uBCF4\uC870\uADFC \uC0AC\uC6A9\uC740 \uC911\uC99D\uB3C4 \uD310\uB2E8\uC758 \uB2E8\uC11C\uB2E4. \uC0B0\uC18C\uC640 \uD761\uC785 \uCE58\uB8CC\uB97C \uC9C0\uCCB4\uD558\uC9C0 \uC54A\uB294\uB2E4. \uCC9C\uBA85\uC74C\uC774 \uC904\uC5C8\uB354\uB77C\uB3C4 \uAE30\uB958\uC640 \uC758\uC2DD\uC774 \uB098\uBE60\uC9C4\uB2E4\uBA74 \uD638\uC804\uC73C\uB85C \uD574\uC11D\uD558\uBA74 \uC548 \uB41C\uB2E4."}},br=[["mi","app","cap"],["dis","ect","ast"]],pc={monitor:"\uC5EC\uAE30\uC11C \uBD80\uCC29\uD558\uB294 \uC804\uADF9\uC740 \uC5F0\uC18D \uAC10\uC2DC\uC6A9\uC785\uB2C8\uB2E4. \uC9C4\uB2E8\uC6A9 12\uC720\uB3C4 \uC2EC\uC804\uB3C4\uB294 \uAC80\uC0AC \uD0ED\uC5D0\uC11C \uB530\uB85C \uC758\uB8B0\uD558\uC138\uC694.",access:"\uAC04\uD638\uC0AC\uAC00 \uD655\uBCF4\uD55C \uC815\uB9E5\uB85C\uC758 \uC5F0\uACB0\uBD80\uB97C \uD655\uC778\uD569\uB2C8\uB2E4. \uC774 \uB3D9\uC791\uC740 \uC815\uB9E5 \uCC9C\uC790 \uACFC\uC815\uC744 \uC0DD\uB7B5\uD55C \uAC8C\uC784 \uD45C\uD604\uC785\uB2C8\uB2E4.",oxygen:"\uB9C8\uC2A4\uD06C\uB97C \uD658\uC790\uC758 \uCF54\uC640 \uC785\uC5D0 \uB9DE\uCD94\uC138\uC694. \uC7A5\uBE44\uC640 \uC0B0\uC18C \uB18D\uB3C4\uB294 \uD638\uD761 \uC0C1\uD0DC\uC5D0 \uB9DE\uCDB0 \uD300\uC774 \uC870\uC808\uD569\uB2C8\uB2E4.",check:"\uC0B0\uC18C\uD3EC\uD654\uB3C4\uC640 \uD638\uD761\uC218, \uD608\uC555, \uD658\uC790\uC758 \uD638\uC18C\uB97C \uD568\uAED8 \uC0B4\uD3B4\uBCF4\uC138\uC694."};var ji=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),mc=i=>[Math.floor(i/3600)%24,Math.floor(i/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),Ln=i=>mc(8040+i)+":"+String(Math.floor(i)%60).padStart(2,"0"),Ls=i=>i>=60?Math.floor(i/60)+"\uBD84 "+Math.ceil(i%60)+"\uCD08":Math.ceil(i)+"\uCD08",Rt=i=>Mr[i]||mi[i]?.[0]||gi[i]?.[0]||i,re=(i,e)=>Object.hasOwn(i.flags,e),es=(i,e)=>re(i,e)||!!i.pending[e];function gc(i){return i.c.plan.filter(e=>!(re(i,e)||e==="infect"&&(i.pending.infect||i.followUp?.includes(e))||e==="cxr"&&i.key==="cap"&&re(i,"lung")||e==="fast"&&i.key==="ect"&&re(i,"tvus")))}var _i=(i,...e)=>e.some(t=>re(i,t));function Zu(i){return i.done?i.done==="success"?3:4:i.ox<90||i.sbp<90||i.rr>=31||i.hr>=130?0:i.id===0||i.hr>112||i.sbp<101||i.rr>=23||i.ox<94?1:2}var Eo=["\uC704\uAE09","\uAE34\uAE09","\uAD00\uCC30","\uC778\uACC4 \uC644\uB8CC","\uC9C0\uC6D0\uD300 \uC778\uACC4"];function z0(i){let e=Yu[i],t=e.id,n={...qu[t],key:i,id:t,c:e,menu:Xu[t],flags:{},pending:{},notes:[],alerts:{},done:null,lead:0,diag:-1,dest:-1,caution:0,errors:[],seen:0,leave:0,baseline:e.v.slice(),reply:"",task:null,newResults:0,score:0,lines:[],timeline:[],lastHistory:-50,effect:0,safety:!1};return Ju(n,0),n}function Ju(i,e){let{key:t,c:n}=i,[s,r,a,o,l,c]=i.baseline,h=M=>re(i,M)?Math.max(0,e-i.flags[M]):0,f=(M,C)=>ji(h(M)/C),u=ji(e/n.limit),p=s,g=r,_=a,m=o,d=l,w=n.pain;if(t==="mi")re(i,"pci")&&(u=ji((i.flags.pci+.16*h("pci"))/n.limit)),p+=u*21,g-=u*33,_-=u*12,m+=u*6,d-=u*2;else if(t==="dis"){let M=f("impulse",148);u*=1-M*.84,p+=u*10-35*M,g+=u*12-70*M,_+=u*9-27*M,w-=5*M,m-=4*M}else if(t==="app"){let M=f("npo",160);w-=4*M,p+=u*12-8*M,m+=u*3-2*M}else if(t==="ect"){let M=f("blood",68);u=ji(e/(n.limit*1.14))*(1-M*.78),p+=u*28-14*M,g+=13*M-31*u,_+=6*M-16*u,m+=9*u-3*M,d-=3*u,w-=3*f("npo",94)}else{let M=f("oxygen",28);if(u*=1-.83*M,t==="cap"){if(p+=u*17-8*M,m+=u*10-4*M,d+=9*M-12*u,g-=u*10,_-=u*5,re(i,"oxygen")&&!re(i,"abx")){let C=ji((h("oxygen")-460)/1160);p+=11*C,g-=13*C,m+=6*C,d-=4*C}}else{let C=f("neb",105),I=f("repeat",78);if(p+=u*14+5*C-13*I,m+=10*u-7*C-4*I,d+=6*M+C*.7-u*10,g-=8*C,re(i,"oxygen")&&!re(i,"neb")){let E=ji((h("oxygen")-130)/500);m+=6*E,d-=6*E}}}let S=Math.sin(e/9+i.id)*.73+Math.sin(e/3)*.45;i.observed=e,i.hr=Math.round(p+S),i.sbp=Math.round(g),i.dbp=Math.round(_),i.rr=Math.round(m),i.ox=Math.round(ji(d,60,100)),i.temp=c,i.pain=Math.round(w),i.bp=i.sbp+"/"+i.dbp,i.risk=Zu(i),i.danger=u}function Ao(i){return{mi:["pci"],dis:["aorta","impulse"],app:["npo","surgery"],ect:["blood","ob"],cap:["oxygen","abx","icu"],ast:["oxygen","neb","steroid"]}[i.key].every(t=>re(i,t))}function k0(i){let e={mi:["ecg","pci","monitor"],dis:["aorta","cta","impulse"],app:["surgery","ct","npo"],ect:["blood","ob","hcg","fast"],cap:["oxygen","abx","icu"],ast:["oxygen","neb","steroid","repeat"]}[i.key].filter(t=>!re(i,t));return i.key==="cap"&&!_i(i,"cxr","lung")&&e.push("cxr"),i.key==="ect"&&re(i,"tvus")?e.filter(t=>t!=="fast"):e}function V0(i,e){let{key:t,hr:n,sbp:s,dbp:r,rr:a,ox:o,pain:l}=i;if(e==="pulse"){let c=t==="dis",h=Math.round(s*(c?.785:1)-(c?0:2))+"/"+Math.round(r*(c?.84:1)-(c?0:2));return"\uC624\uB978\uD314 "+i.bp+", \uC67C\uD314 "+h+" mmHg. "+(c?"\uC67C\uCABD \uC694\uACE8\uB9E5\uBC15\uC774 \uC57D\uD558\uB2E4.":"\uC591\uCABD \uC694\uACE8\uB9E5\uBC15\uC740 \uB300\uCE6D\uC774\uB2E4.")}if(e==="chest"){if(t==="dis"&&n<100)return"\uC2EC\uBC15\uC218\uB294 \uBD84\uB2F9 "+n+"\uD68C\uB2E4. \uC591\uCABD \uD3D0\uC5D0\uC11C \uC218\uD3EC\uC74C\uC740 \uB4E4\uB9AC\uC9C0 \uC54A\uB294\uB2E4.";if(t==="ast"&&re(i,"neb")&&a<29)return"\uC591\uCABD \uD3D0\uB85C \uACF5\uAE30\uAC00 \uB354 \uC798 \uB4E4\uC5B4\uAC04\uB2E4. \uD638\uAE30\uAC00 \uAE38\uACE0 \uCC9C\uBA85\uC74C\uC774 \uB0A8\uC544 \uC788\uB2E4. \uD638\uD761\uC218\uB294 \uBD84\uB2F9 "+a+"\uD68C\uB2E4.";if(t==="cap"&&re(i,"oxygen"))return"\uC624\uB978\uCABD \uC544\uB798\uC5D0\uC11C \uC218\uD3EC\uC74C\uACFC \uAE30\uAD00\uC9C0 \uD638\uD761\uC74C\uC774 \uB4E4\uB9B0\uB2E4. \uC0B0\uC18C \uD22C\uC5EC \uC911\uC5D0\uB3C4 \uD638\uD761\uC218\uAC00 \uBD84\uB2F9 "+a+"\uD68C\uB2E4."}return e==="face"&&i.id===2&&re(i,"oxygen")&&o>=92?(a>26?"\uC9E7\uAC8C \uB04A\uC5B4\uC11C \uB9D0\uD55C\uB2E4. \uC5EC\uC804\uD788 \uBCF4\uC870 \uD638\uD761\uADFC\uC744 \uC4F4\uB2E4.":"\uB9D0\uC744 \uB354 \uAE38\uAC8C \uC774\uC5B4\uAC04\uB2E4. \uC758\uC2DD\uC740 \uBA85\uB8CC\uD558\uACE0 \uAE30\uB3C4\uB294 \uC5F4\uB824 \uC788\uB2E4.")+" \uC0B0\uC18C \uD22C\uC5EC \uC911 SpO\u2082 "+o+"%.":e==="wrist"&&t==="ect"&&s>101&&re(i,"blood")?"\uC694\uACE8\uB9E5\uBC15\uC740 \uC774\uC804\uBCF4\uB2E4 \uC798 \uB9CC\uC838\uC9C0\uC9C0\uB9CC \uC190\uB05D\uC740 \uC5EC\uC804\uD788 \uCC28\uB2E4. \uB9E5\uBC15\uC740 \uBD84\uB2F9 "+n+"\uD68C\uB2E4.":e==="abdomen"&&t==="app"&&l<7?"\uD658\uC790\uAC00 \uD1B5\uC99D\uC744 "+l+"/10\uC73C\uB85C \uD45C\uD604\uD55C\uB2E4. \uC6B0\uD558\uBCF5\uBD80 \uAD6D\uC18C \uC555\uD1B5\uACFC \uADFC\uC721 \uACBD\uC9C1\uC740 \uB0A8\uC544 \uC788\uB2E4.":i.c.exam[e]}function H0(i){let{key:e,hr:t,sbp:n,rr:s,ox:r,pain:a}=i;return e==="app"&&a>=i.c.pain?"\uD1B5\uC99D\uC774 \uC544\uC9C1 "+a+"/10\uC774\uB2E4. \uC678\uACFC\uC5D0 \uD604\uC7AC \uD1B5\uC99D\uC744 \uC54C\uB9AC\uACE0 \uBCF5\uBD80 \uC18C\uACAC\uC744 \uC7AC\uD655\uC778\uD55C\uB2E4.":e==="dis"&&t>=108?"\uCE58\uB8CC\uB97C \uC2DC\uC791\uD588\uC73C\uB098 \uBE48\uB9E5\uACFC \uC591\uD314 \uB9E5\uBC15 \uCC28\uC774\uAC00 \uC9C0\uC18D\uB41C\uB2E4. \uAD00\uB958\uB97C \uC9C0\uCF1C\uBCF4\uBA70 \uC218\uC220\uD300\uC5D0 \uC989\uC2DC \uC778\uACC4\uD55C\uB2E4.":e==="ect"&&n<=98?"\uC18C\uC0DD \uC911\uC5D0\uB3C4 \uAD00\uB958\uAC00 \uBD88\uC548\uC815\uD558\uB2E4. \uD608\uC555\uC774 \uD68C\uBCF5\uB420 \uB54C\uAE4C\uC9C0 \uC218\uC220\uC744 \uBBF8\uB8E8\uC9C0 \uC54A\uB294\uB2E4.":e==="cap"&&r<90?"\uC0B0\uC18C \uACF5\uAE09 \uC911\uC5D0\uB3C4 \uC800\uC0B0\uC18C\uC99D\uC774 \uC9C0\uC18D\uB41C\uB2E4. \uC911\uD658\uC790\uD300\uC774 \uD638\uD761 \uBCF4\uC870\uB97C \uAC15\uD654\uD558\uBA70 \uC774\uC1A1\uD55C\uB2E4.":e==="ast"&&(!re(i,"repeat")||s>26||r<92)?"\uD638\uD761\uACE4\uB780\uACFC \uD638\uAE30 \uC5F0\uC7A5\uC774 \uB0A8\uC544 \uC788\uB2E4. \uAE30\uB958\uC640 \uC758\uC2DD \uC0C1\uD0DC\uB97C \uC0B4\uD53C\uBA70 \uD761\uC785 \uCE58\uB8CC\uB97C \uC774\uC5B4\uAC04\uB2E4.":i.c.reassess}function G0(i){return i.key==="mi"?re(i,"ecg"):i.key==="dis"?re(i,"cta"):i.key==="app"?re(i,"ct"):i.key==="ect"?re(i,"hcg")&&_i(i,"tvus","fast"):i.key==="cap"?_i(i,"cxr","lung"):re(i,"chest")&&re(i,"hx1")}var To=class{constructor(e="first",t=()=>{},n=null){this.emit=t,this.mode=e,this.time=0,this.active=!1,this.ended=!1,this.speed=1,this.pts=(n||(e==="first"?br[0]:e==="second"?br[1]:br[0].map((s,r)=>br[Math.random()<.5?0:1][r]))).map(z0),this.events=[],this.score=0}note(e,t,n,s="\uAE30\uB85D",r=!1){let a={at:this.time,title:t,text:n,cat:s,id:e.id,highlight:r};e.notes.unshift(a),this.events.unshift(a),this.emit("note",e,a)}mark(e,t,n,s="\uAE30\uB85D",r=!1){e.flags[t]=this.time,this.note(e,Rt(t),n,s,r)}block(e,t,n,s=0){return!e.errors.some(r=>r.k===t)&&s&&(e.errors.push({k:t,text:n,penalty:s,at:this.time}),e.caution+=s,this.note(e,"\uD300\uC758 \uC7AC\uD655\uC778",n,"\uC8FC\uC758",!0)),this.emit("warn",e,n),!1}bedside(e,t){return!e||e.done||this.ended||es(e,t)||t!==["echo","fast","lung"][e.id]?!1:(this.mark(e,t,e.c.tests[t],"\uACB0\uACFC"),!0)}run(e,t){if(!e||e.done||this.ended||es(e,t)&&t!=="check"&&!(t in e.c.exam))return!1;let n=(l,c="\uCC98\uCE58")=>(this.mark(e,t,l,c),!0),s=(l,c=0)=>this.block(e,t,l,c),r=e.c,a=e.id,o=e.key;if(t.startsWith("hx")){let l=Number(t[2]);return e.flags[t]=this.time,e.lastHistory=this.time,e.reply=r.hx[l],this.note(e,e.menu.questions[l],e.reply,"\uBB38\uC9C4"),!0}if(t in r.exam)return n(V0(e,t),"\uC9C4\uCC30");if(t in mi){if(!e.menu.tests.includes(t))return!1;if(t==="ct"){if(!re(e,"hcg"))return s("\uC548\uC815\uC801\uC778 \uBCF5\uD1B5 \uD658\uC790\uC758 \uC601\uC0C1 \uC120\uD0DD \uC804 \uC784\uC2E0 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uC138\uC694. \uCD9C\uD608\uACFC \uC1FC\uD06C\uAC00 \uC758\uC2EC\uB418\uBA74 \uCE68\uC0C1 \uD3C9\uAC00\uC640 \uC18C\uC0DD\uC744 \uBCD1\uD589\uD569\uB2C8\uB2E4.");if(o==="ect")return s("\uC774 \uD658\uC790\uB294 \uC784\uC2E0\uBC18\uC751 \uC591\uC131\uC5D0 \uAD00\uB958 \uC800\uD558\uAC00 \uC788\uC2B5\uB2C8\uB2E4. CT\uC2E4\uB85C \uC62E\uAE30\uAE30 \uC804 \uCD9C\uD608 \uC18C\uC0DD\uACFC \uC0B0\uBD80\uC778\uACFC \uD638\uCD9C\uC774 \uC6B0\uC120\uC785\uB2C8\uB2E4.",4)}if(t==="pef"&&(!re(e,"oxygen")||e.rr>30))return s("\uC9C0\uAE08\uC740 \uAC15\uC81C \uD638\uAE30 \uAC80\uC0AC\uB97C \uACAC\uB514\uAE30 \uC5B4\uB835\uC2B5\uB2C8\uB2E4. \uCD08\uAE30 \uD638\uD761 \uCE58\uB8CC\uB97C \uBA3C\uC800 \uC9C4\uD589\uD558\uC138\uC694.");if(t==="cta"&&o==="mi"&&re(e,"ecg")&&!re(e,"pci"))return s("\uC9C0\uC18D\uB418\uB294 \uC804\uBCBD ST \uC0C1\uC2B9\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uC751\uAE09 \uC6D0\uC778\uC758 \uADFC\uAC70\uAC00 \uC5C6\uB2E4\uBA74 \uC7AC\uAD00\uB958\uAC00 \uC9C0\uC5F0\uB418\uC9C0 \uC54A\uAC8C \uD558\uC138\uC694.",3);if(t==="tvus"&&o==="ect"&&(!re(e,"ob")||!re(e,"blood")))return s("\uD608\uC5ED\uD559\uC774 \uBD88\uC548\uC815\uD569\uB2C8\uB2E4. \uC815\uC2DD \uAC80\uC0AC\uB97C \uAE30\uB2E4\uB9AC\uC9C0 \uB9D0\uACE0 \uCE68\uC0C1 \uCD08\uC74C\uD30C\uC640 \uCD9C\uD608 \uB300\uC751\uC744 \uBA3C\uC800 \uC9C4\uD589\uD558\uC138\uC694.");let l=Rt(t),c=mi[t][1],h=t==="infect"?"\uBC30\uC591 \uAC80\uCCB4\uB97C \uC9C0\uAE08 \uCC44\uCDE8\uD558\uACE0 \uC816\uC0B0 \uC218\uCE58\uB97C \uD655\uC778\uD569\uB2C8\uB2E4.":t==="ecg"?"\uC804\uB2F4 \uAE30\uC0AC\uAC00 12\uC720\uB3C4\uB97C \uAE30\uB85D\uD569\uB2C8\uB2E4.":t==="cta"?"\uC870\uC601\uC81C \uC704\uD5D8\uACFC \uC774\uC1A1 \uAC00\uB2A5 \uC5EC\uBD80\uB97C \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4. \uAC10\uC2DC\uD558\uC5D0 \uCD2C\uC601\uD569\uB2C8\uB2E4.":t==="ct"?"\uC2E0\uAE30\uB2A5\uACFC \uC870\uC601\uC81C \uC704\uD5D8\uC744 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4.":"\uAC80\uC0AC\uD300\uC5D0 \uC758\uB8B0\uD588\uC2B5\uB2C8\uB2E4.";return e.pending[t]={start:this.time,end:this.time+c},this.note(e,l,h+" \uC608\uC0C1 "+Ls(c)+".","\uC758\uB8B0"),!0}if(t==="monitor")return n("\uC5F0\uC18D \uB9AC\uB4EC \uAC10\uC2DC\uC640 \uC81C\uC138\uB3D9\uAE30 \uC900\uBE44\uB97C \uB9C8\uCCE4\uB2E4. \uC9C4\uB2E8\uC6A9 12\uC720\uB3C4\uB294 \uBCC4\uB3C4 \uC758\uB8B0\uD55C\uB2E4.");if(t==="oxygen")return n("\uC0B0\uC18C\uB97C \uACF5\uAE09\uD558\uBA70 \uD3EC\uD654\uB3C4\uC640 \uD658\uAE30, \uC758\uC2DD \uC0C1\uD0DC\uB97C \uC9C0\uC18D\uD574\uC11C \uC0B4\uD540\uB2E4. \uC6D0\uC778 \uCE58\uB8CC\uB97C \uD568\uAED8 \uC9C4\uD589\uD55C\uB2E4.");if(t==="access")return n("\uC815\uB9E5\uB85C\uC758 \uAC1C\uD1B5\uACFC \uC5F0\uACB0, \uC8FC\uC785 \uBD80\uC704\uB97C \uD655\uC778\uD588\uB2E4. \uD544\uC694\uD55C \uC57D\uC81C\uC640 \uC218\uC561\uC740 \uBCC4\uB3C4\uB85C \uCC98\uBC29\uD55C\uB2E4.");if(t==="check")return Ao(e)?n(this.summary(e)+"\u3000"+H0(e),"\uC7AC\uD3C9\uAC00"):(this.note(e,"\uC911\uAC04 \uC7AC\uD3C9\uAC00",this.summary(e)+"\u3000\uD604\uC7AC \uC99D\uC0C1\uACFC \uAC80\uC0AC \uACB0\uACFC\uB97C \uAC80\uD1A0\uD574 \uCD94\uAC00 \uCC98\uCE58\uB97C \uACB0\uC815\uD55C\uB2E4.","\uC7AC\uD3C9\uAC00"),!0);if(t==="asa"){if(!re(e,"hx2")||!re(e,"hx0")||!re(e,"pulse"))return s("\uC54C\uB808\uB974\uAE30\uC640 \uCD9C\uD608 \uC704\uD5D8, \uD1B5\uC99D\uC758 \uC2DC\uC791 \uC591\uC0C1, \uC591\uD314 \uB9E5\uBC15\uC744 \uD655\uC778\uD558\uC138\uC694. \uC911\uC7AC\uD300 \uD638\uCD9C\uC744 \uB2A6\uCD9C \uD544\uC694\uB294 \uC5C6\uC2B5\uB2C8\uB2E4.");if(!re(e,"ecg"))return s("\uC2EC\uC804\uB3C4\uB97C \uD655\uC778\uD558\uACE0 \uCD9C\uD608\uC131 \uC9C8\uD658 \uAC00\uB2A5\uC131\uC744 \uAC80\uD1A0\uD558\uC138\uC694.");if(o==="dis")return s("\uCC22\uC5B4\uC9C0\uB294 \uD1B5\uC99D\uACFC \uB9E5\uBC15 \uCC28\uC774\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uB300\uB3D9\uB9E5\uBC15\uB9AC\uB97C \uBC30\uC81C\uD558\uC9C0 \uBABB\uD55C \uC0C1\uD0DC\uB77C \uD22C\uC5EC\uB97C \uBCF4\uB958\uD588\uC2B5\uB2C8\uB2E4.",9)}if(t==="pci"){if(!re(e,"ecg"))return s("\uC774 \uC2DC\uB098\uB9AC\uC624\uC5D0\uC11C\uB294 \uB3C4\uCC29 \uC2EC\uC804\uB3C4\uB97C \uD655\uC778\uD55C \uB4A4 \uC911\uC7AC\uD300\uC744 \uD65C\uC131\uD654\uD569\uB2C8\uB2E4.");if(o==="dis")return s("ST \uC0C1\uC2B9\uC774\uB098 \uD3D0\uC0C9\uC744 \uB4B7\uBC1B\uCE68\uD560 \uADFC\uAC70\uAC00 \uBD80\uC871\uD569\uB2C8\uB2E4. \uD1B5\uC99D \uC591\uC0C1\uACFC \uC591\uD314 \uAD00\uB958\uB97C \uB2E4\uC2DC \uD3C9\uAC00\uD558\uC138\uC694.",3)}if(t==="impulse"||t==="aorta"){if(!_i(e,"hx0","pulse","cta","hx1"))return s("\uD1B5\uC99D \uC591\uC0C1\uC774\uB098 \uD608\uC555 \uCC28\uC774 \uB4F1 \uB300\uB3D9\uB9E5\uC9C8\uD658\uC758 \uB2E8\uC11C\uB97C \uBA3C\uC800 \uD655\uBCF4\uD558\uC138\uC694.");if(o==="mi")return s("\uD604\uC7AC\uAE4C\uC9C0 \uB300\uB3D9\uB9E5\uBC15\uB9AC\uB97C \uAC15\uD558\uAC8C \uC2DC\uC0AC\uD558\uB294 \uC18C\uACAC\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC2EC\uC804\uB3C4\uB97C \uAC80\uD1A0\uD558\uC138\uC694.",t==="impulse"?4:0);if(t==="impulse"&&!re(e,"pulse"))return s("\uC0AC\uC9C0 \uAD00\uB958\uC640 \uC591\uD314 \uD608\uC555\uC744 \uBA3C\uC800 \uD655\uC778\uD558\uC138\uC694.")}if(t==="ob"||t==="blood"){if(!_i(e,"wrist","fast","hx1","hcg","tvus"))return s("\uBCF5\uD1B5\uACFC \uC2E4\uC2E0, \uC0DD\uB9AC \uC9C0\uC5F0, \uCD9C\uD608 \uB610\uB294 \uB9D0\uCD08 \uAD00\uB958\uB97C \uC6B0\uC120 \uD655\uC778\uD558\uC138\uC694.");if(o==="app")return s("\uB300\uB7C9 \uCD9C\uD608\uC774\uB098 \uC784\uC2E0 \uD569\uBCD1\uC99D\uC744 \uC9C0\uC9C0\uD558\uB294 \uB2E8\uC11C\uAC00 \uBD80\uC871\uD569\uB2C8\uB2E4. \uD1B5\uC99D \uC774\uB3D9\uACFC \uC6B0\uD558\uBCF5\uBD80\uB97C \uD655\uC778\uD558\uC138\uC694.",t==="blood"?4:0)}if(t==="surgery"){if(!_i(e,"abdomen","ct","hx0"))return s("\uD1B5\uC99D \uC704\uCE58\uB098 \uBCF5\uB9C9 \uC790\uADF9 \uC18C\uACAC\uC744 \uBA3C\uC800 \uD655\uC778\uD558\uC138\uC694.");if(o==="ect")return s("\uAC00\uC784\uAE30 \uD658\uC790\uC758 \uC21C\uD658\uC774 \uBD88\uC548\uC815\uD569\uB2C8\uB2E4. \uCD9C\uD608\uC5D0 \uB300\uC751\uD558\uBA70 \uC784\uC2E0 \uAD00\uB828 \uC6D0\uC778\uC744 \uD568\uAED8 \uD3C9\uAC00\uD558\uC138\uC694.")}if(t==="abx"){if(!_i(e,"hx0","chest","cxr","lung"))return s("\uAC10\uC5FC \uBCD1\uB825\uC774\uB098 \uAD6D\uC18C \uAC10\uC5FC \uC18C\uACAC\uC744 \uD655\uC778\uD558\uC138\uC694.");if(o==="ast")return s("\uC138\uADE0 \uAC10\uC5FC \uB2E8\uC11C\uAC00 \uBD80\uC871\uD569\uB2C8\uB2E4. \uD638\uD761\uC74C\uACFC \uCC9C\uC2DD \uBCD1\uB825\uC744 \uB2E4\uC2DC \uD3C9\uAC00\uD558\uC138\uC694.",3);es(e,"infect")||this.note(e,"\uBC30\uC591 \uC2DC\uC810","\uAC00\uB2A5\uD558\uBA74 \uD22C\uC5EC \uC804 \uBC30\uC591 \uAC80\uCCB4\uB97C \uD655\uBCF4\uD569\uB2C8\uB2E4. \uD56D\uC0DD\uC81C \uC9C0\uC5F0\uC744 \uB9C9\uAE30 \uC704\uD574 \uD22C\uC5EC\uB294 \uC9C4\uD589\uD588\uC2B5\uB2C8\uB2E4.","\uC8FC\uC758")}if(t==="neb"||t==="steroid"||t==="repeat"){if(!_i(e,"chest","hx1"))return s("\uD638\uD761\uC74C\uC774\uB098 \uAE30\uC800 \uAE30\uB3C4\uC9C8\uD658\uC744 \uD655\uC778\uD558\uC138\uC694. \uC0B0\uC18C \uACF5\uAE09\uC740 \uBC14\uB85C \uC2DC\uC791\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.");if(o==="cap")return s("\uAE30\uAD00\uC9C0 \uC218\uCD95\uBCF4\uB2E4 \uAD6D\uC18C \uD3D0 \uC18C\uACAC\uC774 \uB450\uB4DC\uB7EC\uC9D1\uB2C8\uB2E4. \uC774 \uD658\uC790\uC758 \uAC10\uC5FC\uACFC \uC0B0\uC18C\uD654\uB97C \uBA3C\uC800 \uD3C9\uAC00\uD558\uC138\uC694.");if(t==="repeat"&&!re(e,"neb"))return s("\uCCAB \uD761\uC785 \uCE58\uB8CC \uC804\uC785\uB2C8\uB2E4.");if(t==="repeat"&&this.time-e.flags.neb<45)return s("\uCCAB \uD761\uC785 \uCE58\uB8CC\uAC00 \uC9C4\uD589 \uC911\uC785\uB2C8\uB2E4. \uD638\uD761\uC74C\uACFC \uD3EC\uD654\uB3C4\uB97C \uC0B4\uD53C\uBA70 \uBC18\uC751\uC744 \uD655\uC778\uD558\uC138\uC694.")}return r.actions[t]?(t==="repeat"&&delete e.flags.check,n(r.actions[t])):!1}summary(e){return"\uB9E5\uBC15 "+e.hr+" \xB7 \uD608\uC555 "+e.bp+" \xB7 \uD638\uD761 "+e.rr+" \xB7 SpO\u2082 "+e.ox+"%"}handoff(e,t,n){if(e.done||this.ended)return!1;if(t<0||n<0)return this.block(e,"incomplete","\uAC00\uC7A5 \uC758\uC2EC\uD558\uB294 \uC9C8\uD658\uACFC \uC778\uACC4 \uC7A5\uC18C\uB97C \uBAA8\uB450 \uACE0\uB974\uC138\uC694.");if(!G0(e))return this.block(e,"evidence",["\uC2EC\uC804\uB3C4\uC640 \uAD00\uB958 \uC774\uC0C1\uC744 \uD655\uC778\uD558\uACE0 \uD544\uC694\uD55C \uC601\uC0C1\uC744 \uD655\uBCF4\uD558\uC138\uC694.","\uC784\uC2E0\uBC18\uC751\uAC80\uC0AC\uC640 \uC784\uC0C1 \uC0C1\uD669\uC5D0 \uB9DE\uB294 \uC601\uC0C1 \uC18C\uACAC\uC744 \uD655\uC778\uD558\uC138\uC694.","\uD638\uD761\uC74C\xB7\uBCD1\uB825\uACFC \uD544\uC694\uD55C \uCE68\uC0C1 \uB610\uB294 \uD749\uBD80 \uAC80\uC0AC\uB97C \uD655\uC778\uD558\uC138\uC694."][e.id]);if(t!==e.c.dx)return this.block(e,"dx"+t,"\uC120\uD0DD\uD55C \uC9C4\uB2E8\uC774 \uC8FC\uC694 \uC18C\uACAC\uACFC \uB9DE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. "+["\uD1B5\uC99D \uC591\uC0C1, \uB9E5\uBC15 \uCC28\uC774\uC640 \uC2EC\uC804\uB3C4\uB97C \uB300\uC870\uD558\uC138\uC694.","\uD1B5\uC99D\uC758 \uACBD\uACFC, \uC784\uC2E0 \uC5EC\uBD80\uC640 \uC601\uC0C1 \uC18C\uACAC\uC744 \uD568\uAED8 \uBCF4\uC138\uC694.","\uD638\uAE30 \uC5F0\uC7A5\uACFC \uAD6D\uC18C \uC218\uD3EC\uC74C\uC744 \uAD6C\uBD84\uD558\uACE0 \uBC1C\uC5F4 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uC138\uC694."][e.id],5);if(n!==e.c.dest)return this.block(e,"dest"+n,"\uD604\uC7AC \uD658\uC790\uC758 \uC704\uD5D8\uB3C4\uC640 \uD544\uC694\uD55C \uC2DC\uC220\uC744 \uACE0\uB824\uD574 \uC778\uACC4 \uC7A5\uC18C\uB97C \uB2E4\uC2DC \uC120\uD0DD\uD558\uC138\uC694.",4);let s=k0(e);return s.length?this.block(e,"missing","\uC778\uACC4 \uC804\uC5D0 \uD544\uC694\uD55C \uC870\uCE58\u3000"+s.map(Rt).join(" \xB7 ")):re(e,"check")?(this.finish(e,!0),!0):this.block(e,"check","\uCC98\uCE58 \uD0ED\uC5D0\uC11C \uD658\uC790\uC758 \uBC18\uC751\uC744 \uB2E4\uC2DC \uD655\uC778\uD55C \uB4A4 \uC778\uACC4\uD558\uC138\uC694.")}finish(e,t){e.done=t?"success":"backup",e.risk=Zu(e),e.followUp=Object.keys(e.pending),e.pending={},e.newResults=0,e.closed=this.time,e.score=t?Math.max(0,100-e.caution-gc(e).length*4-(e.c.evidence.filter(n=>re(e,n)).length<2?4:0)):0,e.followUp.length&&this.note(e,"\uBBF8\uACB0 \uAC80\uC0AC \uC778\uACC4","\uB2E4\uC74C \uD300\uC774 \uACB0\uACFC\uB97C \uD655\uC778\uD569\uB2C8\uB2E4.\u3000"+e.followUp.map(Rt).join(" \xB7 "),"\uC778\uACC4"),this.note(e,t?"\uC778\uACC4 \uC644\uB8CC":"\uC9C0\uC6D0\uD300 \uC778\uACC4",t?e.menu.dest[e.c.dest]+"\uC5D0 \uC778\uACC4\uD588\uC2B5\uB2C8\uB2E4.":"\uC9C0\uC5F0\uC73C\uB85C \uC0C1\uD669\uC774 \uC545\uD654\uB3FC \uC9C0\uC6D0\uD300\uC774 \uCC98\uCE58\uB97C \uC774\uC5B4\uBC1B\uC558\uC2B5\uB2C8\uB2E4.","\uC778\uACC4",!0),this.score=Math.round(this.pts.reduce((n,s)=>n+s.score,0)/3),this.ended=this.pts.every(n=>n.done),this.emit("finish",e)}tick(e){if(!(!this.active||this.ended)){this.time+=e*3*this.speed;for(let t of this.pts){if(t.done)continue;let n=this.time;for(let[a,o]of Object.entries(t.pending)){if(n<o.end)continue;delete t.pending[a],t.newResults++;let l=t.c.tests[a];a==="abg"&&(l+=" \uAC80\uC0AC \uC2DC\uC810 "+(re(t,"oxygen")&&t.flags.oxygen<=o.start?"\uC0B0\uC18C \uACF5\uAE09 \uC911.":"\uC2E4\uB0B4 \uACF5\uAE30.")),a==="pef"&&re(t,"repeat")&&t.flags.repeat<=o.start&&(l="\uCD94\uAC00 \uD761\uC785 \uD6C4 \uCD5C\uB300\uD638\uAE30\uC720\uC18D\uC740 \uAC1C\uC778 \uCD5C\uACE0\uCE58\uC758 62%\uB2E4."),this.mark(t,a,l,"\uACB0\uACFC",!0)}Ju(t,n),(!t.lines.length||n-t.lines.at(-1)[0]>=12)&&(t.lines.push([n,t.hr,t.ox,t.sbp,t.rr]),t.lines.length>1200&&t.lines.shift());let s=(a,o,l,c=0)=>{!o||t.alerts[a]||(t.alerts[a]=!0,t.caution+=c,c&&t.errors.push({k:a,text:l,penalty:c,at:n}),this.note(t,"\uAC04\uD638\uC0AC \uD638\uCD9C",l,"\uACBD\uACE0",!0))};s("hypoxia",t.id===2&&!re(t,"oxygen")&&n>84,"\uC800\uC0B0\uC18C\uC99D\uC774 \uC9C0\uC18D\uB429\uB2C8\uB2E4. \uC0B0\uC18C\uD654\uC640 \uD638\uD761 \uB178\uB825\uC744 \uC989\uC2DC \uD655\uC778\uD574 \uC8FC\uC138\uC694.",5),s("shock",t.key==="ect"&&!re(t,"blood")&&n>165,"\uD608\uC555\uC774 \uB5A8\uC5B4\uC9C0\uACE0 \uC190\uB05D\uC774 \uCC28\uAC11\uC2B5\uB2C8\uB2E4. \uCD9C\uD608\uACFC \uAD00\uB958\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",4),s("ecg",t.id===0&&!es(t,"ecg")&&n>325,"\uD749\uD1B5 \uD658\uC790\uC5D0\uAC8C \uC544\uC9C1 12\uC720\uB3C4 \uC2EC\uC804\uB3C4 \uC758\uB8B0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."),s("lateECG",t.id===0&&!re(t,"ecg")&&n>600,"\uCCAB \uC758\uB8CC \uC811\uCD09 \uD6C4 10\uBD84 \uC548\uC5D0 \uC2EC\uC804\uB3C4\uB97C \uD655\uBCF4\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",6),s("pci",t.key==="mi"&&re(t,"ecg")&&!re(t,"pci")&&n-t.flags.ecg>215,"ST \uC0C1\uC2B9\uC774 \uACC4\uC18D\uB429\uB2C8\uB2E4. \uC7AC\uAD00\uB958\uD300 \uD638\uCD9C \uC5EC\uBD80\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.",5),s("infection",t.key==="cap"&&n>840&&!re(t,"abx"),"\uBC1C\uC5F4\uACFC \uBE48\uD638\uD761\uC774 \uC9C0\uC18D\uB429\uB2C8\uB2E4. \uAC10\uC5FC\uC6D0\uACFC \uCE58\uB8CC\uB97C \uC7AC\uD3C9\uAC00\uD574 \uC8FC\uC138\uC694."),s("breathing",t.key==="ast"&&n>214&&!re(t,"neb"),"\uC228\uC744 \uAE38\uAC8C \uB0B4\uC26C\uC9C0 \uBABB\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uAE30\uB958\uB97C \uB2E4\uC2DC \uD3C9\uAC00\uD574 \uC8FC\uC138\uC694.",4),s("unresolved",n>t.c.limit*.73&&!re(t,t.c.urgent),"\uC0C1\uD0DC\uAC00 \uC545\uD654\uB418\uACE0 \uC788\uC2B5\uB2C8\uB2E4. \uCC98\uCE58\uAC00 \uC9C0\uC5F0\uB418\uBA74 \uC751\uAE09 \uC9C0\uC6D0\uD300\uC774 \uC774\uC5B4\uBC1B\uC2B5\uB2C8\uB2E4.");let r=n>t.c.limit&&!re(t,t.c.urgent);t.key==="ect"&&!re(t,"ob")&&n>1260&&(r=!0),t.key==="ast"&&!re(t,"neb")&&n>920&&(r=!0),t.key==="cap"&&!re(t,"abx")&&n>2950&&(r=!0),t.key==="dis"&&!re(t,"impulse")&&n>1840&&(r=!0),this.mode!=="practice"&&r&&this.finish(t,!1)}}}};var ts={echo:[["\uC67C\uCABD \uD749\uACE8 \uC606","\uD749\uACE8 \uC606 \uC7A5\uCD95"],["\uC88C\uC2EC\uC2E4 \uB2E8\uCD95","\uC88C\uC2EC\uC2E4 \uB2E8\uCD95"]],fast:[["\uC624\uB978\uCABD \uC717\uBC30","\uAC04\uC2E0\uC640"],["\uC544\uB7AB\uBC30 \uC911\uC559","\uACE8\uBC18"]],lung:[["\uC624\uB978\uCABD \uC606\uAC00\uC2B4","\uC624\uB978\uCABD \uD3D0 \uD558\uBD80"],["\uC67C\uCABD \uC606\uAC00\uC2B4","\uC67C\uCABD \uD3D0 \uD558\uBD80"]]};function Sr(i){return["echo","fast","lung"][i.id]}var{sin:Co,cos:$u,PI:Ds,max:W0,min:X0}=Math,_c;function q0(){if(_c)return _c;let i=document.createElement("canvas");i.width=468,i.height=340;let e=i.getContext("2d"),t=e.createImageData(i.width,i.height),n=97635;for(let s=0;s<t.data.length;s+=4){n=Math.imul(1664525,n)+1013904223>>>0;let r=n>>>24;t.data[s]=r,t.data[s+1]=r,t.data[s+2]=r,t.data[s+3]=255}return e.putImageData(t,0,0),_c=i,i}var Yt=(i,e,t=210,n=1.7)=>{i.lineWidth=n,i.strokeStyle="rgb("+t+","+t+","+t+")",i.stroke(typeof e=="string"?new Path2D(e):e)};function Dn(i,e,t,n=0){let s=typeof e=="string"?new Path2D(e):e;i.fillStyle="rgb("+t+","+t+","+t+")",i.fill(s),n&&Yt(i,s,X0(251,t+96),n)}function qt(i,e,t,n,s,r,a,o=0){let l=new Path2D;l.ellipse(e,t,n,s,r,0,Ds*2),Dn(i,l,a,o)}function Y0(i,e,t,n){if(i.translate(0,n*4),t===0){Dn(i,"M56 69 Q173 -11 336 42 L353 89 C292 116 208 94 147 136 Q96 159 58 131Z",97,2),Yt(i,"M96 143 C143 173 159 101 301 105",214,2.6),Yt(i,"M178 72 Q202 66 215 51 M192 66 L222 83 M207 57 L185 38",35,5.1),e.key==="ect"&&Dn(i,"M104 148 Q132 149 159 130 Q210 99 287 107 Q240 117 196 133 Q159 146 152 168 Q125 157 104 148",3),i.translate(0,e.key==="ect"?13:-4),qt(i,220,145,68,30,-.32,63,2),qt(i,222,147,49,14,-.34,165,1);for(let s=-3;s<4;s++)qt(i,219+s*13,130-4*s,5,6,-.46,38);Yt(i,"M68 84 Q72 132 122 173",216,3)}else Dn(i,"M90 66 C116 39 182 57 224 47 Q275 55 280 90 C241 119 134 102 116 100 Z",6,2),Dn(i,"M148 118 C155 87 231 94 244 121 Q267 152 275 157 L240 168 Q213 147 180 155 Q141 148 148 118",91,1.4),Yt(i,"M172 124 Q207 110 247 148",177,3.2),e.key==="ect"&&(Dn(i,"M89 133 Q131 156 144 127 Q147 167 204 155 Q234 151 253 167 Q270 168 292 143 L294 192 C213 170 169 203 105 179Z",6),qt(i,142,173,24,5,-.21,23),qt(i,213,175,12,4,0,17))}function Z0(i,e,t,n){let s=e.key==="cap"&&t===0;for(let r=0;r<4;r++)Yt(i,"M60 "+(8+6*r)+" Q188 "+(17+6*r)+" 311 "+(9+6*r),90+r*21,2);for(let r of[87,281])qt(i,r,46,18,9,0,100,2.1),Dn(i,"M"+(r-16)+" 47 h32 l10 196 h-55Z",9);if(i.save(),i.rect(104,0,160,230),i.clip(),i.translate(n*4,0),s){Dn(i,"M87 46 Q135 36 196 43 L245 43 C267 62 246 76 247 99 L227 110 L216 101 L198 135 L192 126 L171 143 L169 122 L139 145 L124 122 L102 128Z",87),Yt(i,"M103 127 L124 122 L139 145 L169 122 L171 143 L192 126 L198 135 L216 101 L227 110 L247 99",211,2.6);for(let r=0;r<4;r++){let a=134+r*25+n*3,o=64+12*(r%2);Yt(i,"M"+a+" "+o+" q5 16 "+(12+n*5)+" 32 m-7 -13 l-11 10",166,2);for(let l=0;l<5;l++)qt(i,a+2.7*l+n*l,o+6*l+n*4,2.6,1.8,0,240)}for(let r=0;r<3;r++){let a=143+r*35;Yt(i,"M"+a+" 140 l-2 76",130,5)}}else{for(let r=1;r<=4;r++){let a=r*49;Yt(i,"M71 "+a+" Q164 "+(a-3)+" 289 "+(a+3),220-r*20,2.3)}for(let r=0;r<12;r++)Yt(i,"M"+(104+r*13)+" 48 l"+(7+3*Co(r))+" 0",244,2.2)}i.restore()}function J0(i,e,t,n){let s=e.key==="dis";if(t===0)qt(i,160,47,49,24,-.1,22,2),qt(i,155,111,82,47,.07,112,2),qt(i,155,111,71-n*6,31-n*8,.07,16,1.5),qt(i,258,131,34,29,-.11,23,2),i.save(),i.translate(229,85),i.rotate(-.1),i.scale(1,s?1.48:1),Dn(i,"M-46 -6 Q4 -24 65 -14 L65 13 Q28 11 -38 13 Z",11),Yt(i,"M-50 -7 Q13 -22 67 -14 M-34 14 Q24 9 67 13",218,2.5),Yt(i,"M11 -14 L"+(2+12*n)+" "+(-3-8*n)+" M8 12 L"+(2+12*n)+" "+(2+7*n),206,1.6),i.restore(),Yt(i,"M215 109 l"+-20*(1-n)+" 12 M215 138 l-12 -10",204,2.7),Yt(i,"M88 159 Q187 196 297 156",203,3);else{qt(i,142,71,48,29,-.43,12,1.6),qt(i,188,120,67,61,.09,91,2.5);let r=new Path2D;for(let a=0;a<=80;a++){let o=2*Ds*a/80,l=45-14*n*(s?1:1-.9*W0(0,-Co(o))**3);r.lineTo(188+l*$u(o),120+l*Co(o))}r.closePath(),Dn(i,r,10,1.3),qt(i,159+7*n,137-8*n,9,10,0,91),qt(i,219-8*n,131-8*n,9,12,0,91)}}function Ro(i,e,t,n,s,r=1){if(!i)return;i.width!==368&&(i.width=368,i.height=228);let a=i.getContext("2d"),o=Co(s*Ds*2*(e.rr||22)/60);a.fillStyle="#03080c",a.fillRect(0,0,368,228),a.lineCap="round",a.save(),a.beginPath(),t==="lung"?a.rect(33,5,302,211):(a.arc(184,-35,257,.79,Ds-.79),a.arc(184,-35,50,Ds-.79,.79,!0)),a.closePath(),a.clip(),a.fillStyle=t==="lung"?"#373737":"#505050",a.fillRect(0,0,368,228),a.save(),a.globalAlpha=r,t==="fast"&&Y0(a,e,n,o),t==="lung"&&Z0(a,e,n,o),t==="echo"&&J0(a,e,n,.5-.5*$u(s*Ds*2*e.hr/60)),a.restore();let l=q0();a.globalCompositeOperation="overlay",a.globalAlpha=.61,a.drawImage(l,-44+o*3,-49+(t==="lung"?0:o*4)),a.globalCompositeOperation="screen",a.globalAlpha=.104+.31*(1-r),a.drawImage(l,-Math.floor(s*36)%87,-Math.floor(s*41)%78),a.restore(),a.fillStyle="#82d5db";for(let c=0;c<=22;c++)a.fillRect(350,6+9.5*c,c%5?4:9,1);a.font="bold 13px Consolas",a.fillText(["PLAX","PSAX"][n],10,t==="echo"?19:-20),a.fillText(t==="fast"?n?"PELVIS":"RUQ":t==="lung"?n?"LEFT":"RIGHT":"",9,19),a.fillStyle="#94aab2",a.font="11px Consolas",a.fillText("SIM",10,216)}function Ku(i){let e=[i.done?i.closed:i.observed,i.hr,i.ox,i.sbp,i.rr],t=[[0,i.c.v[0],i.c.v[4],i.c.v[1],i.c.v[3]],...i.lines,e],n=Math.max(1e-5,e[0]);function s(r,a,o,l){let c=t.map(_=>_[a]),h=Math.min(...c),f=Math.max(...c),u=Math.max(f-h,a===2?8:15),p=e[a]-c[0],g=t.map(_=>[(_[0]/n*200).toFixed(2),(16-(_[a]-(f+h)/2)/u*23).toFixed(2)]);return'<div class="trend"><span>'+r+'</span><svg viewBox="0 0 204 32" preserveAspectRatio="none"><path d="M0 16H201" stroke="#ffffff1f" stroke-dasharray="3 3"/><polyline points="'+g.map(_=>_.join(",")).join(" ")+'" fill="none" stroke="'+o+'" stroke-width="2"/><circle cx="'+g.at(-1)[0]+'" cy="'+g.at(-1)[1]+'" r="3" fill="'+o+'"/></svg><strong>'+e[a]+l+"</strong><small>"+(p===0?"\u2014":(p>0?"+":"")+p)+"</small></div>"}return'<div class="report"><div class="line"><b>\uD65C\uB825\uC9D5\uD6C4 \uCD94\uC774</b><small>\uC785\uC2E4 \uB300\uBE44 \uBCC0\uD654\uB7C9</small></div>'+s("\uC2EC\uBC15\uC218",1,"#60e6b9","")+s("SpO\u2082",2,"#7dd7ff","%")+s("\uC218\uCD95\uAE30 \uD608\uC555",3,"#ffc263","")+s("\uD638\uD761\uC218",4,"#d4abff","")+'<div class="line"><small>'+Ln(0)+"</small><small>\uCD5C\uADFC \uCE21\uC815 "+Ln(e[0])+"</small></div></div>"}function xc(i){let e=i.notes.filter(n=>["\uACB0\uACFC","\uBB38\uC9C4","\uC9C4\uCC30"].includes(n.cat)).slice(0,3),t=Object.keys(Mr).filter(n=>re(i,n)&&n!=="check");return'<div class="report"><b>\uC778\uACC4 \uBA54\uBAA8</b><p>'+i.name+" \xB7 "+i.age+" \xB7 "+i.cc+"<br>\uD608\uC555 "+i.bp+"\u3000\uB9E5\uBC15 "+i.hr+"\u3000\uD638\uD761 "+i.rr+"<br>SpO\u2082 "+i.ox+"% "+(re(i,"oxygen")?"(\uC0B0\uC18C \uD22C\uC5EC \uC911)":"(\uC2E4\uB0B4 \uACF5\uAE30)")+"\u3000\uCCB4\uC628 "+i.temp+"\u2103</p>"+(e.length?"<details><summary>\uCD5C\uADFC \uC18C\uACAC</summary>"+e.map(n=>"<p>"+n.title+"\u3000"+n.text+"</p>").join("")+"</details>":"")+"<p>\uC2DC\uD589\uD55C \uCC98\uCE58\u3000"+(t.map(n=>Mr[n]).join(" \xB7 ")||"\uC544\uC9C1 \uC5C6\uC74C")+"</p>"+(Object.keys(i.pending).length?"<p>\uCD94\uC801\uD560 \uAC80\uC0AC\u3000"+Object.keys(i.pending).map(n=>Rt(n)).join(" \xB7 ")+"</p>":"")+"<p>\uBC18\uC751 \uD655\uC778\u3000"+(re(i,"check")?Ln(i.flags.check):"\uC7AC\uD3C9\uAC00 \uD544\uC694")+"</p></div>"}var Tt,yn,yc;function Io(){if(!globalThis.AudioContext)return!1;if(!Tt){Tt=new AudioContext,yn=Tt.createGain(),yn.gain.value=.36,yn.connect(Tt.destination),yc=Tt.createBuffer(1,Tt.sampleRate*2,Tt.sampleRate);let i=yc.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1}return Tt.state==="suspended"&&Tt.resume(),yn.gain.value=.36,!0}function Mc(){yn&&(yn.gain.value=0)}function Jn(i,e,t,n=0,s=i){if(!Tt||!yn.gain.value)return;let r=Tt.currentTime+n,a=Tt.createOscillator(),o=Tt.createGain();a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(t,r+Math.min(.014,e*.4)),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o).connect(yn),a.start(r),a.stop(r+e+.01)}function vc(i,e,t,n){if(!Tt||!yn.gain.value)return;let s=Tt.currentTime+i,r=Tt.createBufferSource(),a=Tt.createBiquadFilter(),o=Tt.createGain();r.buffer=yc,a.type="bandpass",a.frequency.value=t,a.Q.value=.93,o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(n,s+e*.29),o.gain.linearRampToValueAtTime(0,s+e),r.connect(a).connect(o).connect(yn),r.start(s),r.stop(s+e+.02)}function xi(i,e){if(!(!Tt||!yn.gain.value)&&(i==="result"&&Jn(830,.19,.1),i==="call"&&(Jn(650,.19,.11),Jn(650,.19,.11,.21)),i==="oxygen"&&vc(.08,.94,1150,.31),i==="click"&&Jn(320,.063,.115,0,150),i==="monitor"&&Jn(825,.158,.095),i==="chest"||i==="check")){vc(.05,.75,483,.24),vc(.75,.74,253,.18);for(let t=0;t<1.25;t+=60/e.hr)Jn(103,.12,.23,t,48),Jn(119,.09,.18,t+.17,68);if(e.key==="cap")for(let t=0;t<17;t++)Jn(180+Math.random()*260,.03,.12,.32+Math.random()*.35,94);e.key==="ast"&&Jn(397,.86,.13,.73,295)}}var Qu={probe:"M10 2h4v8l3 3v2H7v-2l3-3ZM6 17q6 3 12 0M4 20q8 4 16 0",home:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",moon:"M20 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z",pause:"M8 5v14M16 5v14",play:"M6 4l14 8-14 8z",expand:"M4 9V4h5M15 4h5v5m0 6v5h-5M9 20H4v-5",exit:"M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 4 2.8c-1 .4-1 1.2-1 2M12 17h.01",chart:"M8 5H5v16h14V5h-3M9 3h6v4H9zM9 12h6M9 16h4",tick:"M4 12l5 5L20 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",close:"M6 6l12 12M6 18L18 6",back:"M15 5l-7 7 7 7",reset:"M4 10a8 8 0 1 1 1 7M4 4v6h6",next:"M9 6l6 6-6 6",face:"M4 20l4-1L21 6l-3-3L5 16l-1 4M14 7l3 3M8 14l3 3M4 13l-2-2M11 20l2 2",scope:"M6 3H3v6a5 5 0 0 0 10 0V3h-3M8 14v2a5 5 0 0 0 10 0v-3M21 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",touch:"M6 13V7a1.5 1.5 0 0 1 3 0v5-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v7q2-4 4-2l-4 7q-1 3-6 3H9q-4 0-5-5l-2-5q2-2 4 1Z",monitor:"M2 12h5l3-8 4 16 3-8h5",oxygen:"M6 10l3-5q3-4 6 0l3 5q4 7-3 8H9q-7-1-3-8M14 13a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 15v7M5 12H2M19 12h3",access:"M8 4h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M12 1v3M6 12h12M12 16v6M10 8h4M12 6v4",pulse:"M3 6h10v12H3zM8 6v12M13 12h4V8M20 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M17 12v6a2 2 0 0 0 4 0v-2",sound:"M3 9h5l5-5v16l-5-5H3zM17 8q4 4 0 8M20 5q6 7 0 14",silent:"M3 9h5l5-5v16l-5-5H3zM17 9l5 6M22 9l-5 6",warning:"M12 3L2 20h20ZM12 9v4M12 16h.01",seek:"M12 2v5m0 10v5M2 12h5m10 0h5M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0",flask:"M9 3h6M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10",handoff:"M4 4h9v4m0 8v4H4zM9 12h12m-4-4 4 4-4 4",talk:"M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-6 4v-4H3V6a2 2 0 0 1 2-2ZM7 10h.1M12 10h.1M17 10h.1"};function It(i,e=18){return'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(Qu[i]||Qu.scope)+'"/></svg>'}function bc(i,e){let t=i.getContext("2d"),n=i.width=1590,s=i.height=774;t.fillStyle="#fffef9",t.fillRect(0,0,n,s);for(let c=0;c<2;c++)for(let h=0;h<(c?s:n);h+=6)t.fillStyle=h%30===0?"#edb3aa":"#fae5df",c?t.fillRect(0,h,n,1):t.fillRect(h,0,1,s);let r=e==="mi",a=60/(r?108:112),o=[["I",.71,.1,.02,.22],["aVR",-.61,-.1,-.03,-.16],["V1",.21,.96,.04,-.13],["V4",1.06,.33,.26,.57],["II",1.05,.16,-.03,.24],["aVL",.33,.14,.07,.17],["V2",.28,1.1,.27,.53],["V5",1.19,.21,.08,.33],["III",.34,.08,-.1,.02],["aVF",.68,.15,-.09,.11],["V3",.62,.68,.31,.57],["V6",.88,.09,.01,.25]];t.fillStyle="#183141",t.font="bold 25px Arial",t.fillText("ED   /   12 LEAD       "+(r?"108":"112")+" bpm       25 mm/s     10 mm/mV",46,38);function l(c,h,f,u){let[p,g,_,m,d]=c;t.fillStyle="#112d3e",t.font="bold 22px Arial",t.fillText(p,h+8,f-66),r||(m=0,(p==="V5"||p==="V6")&&(g=1.83),(p==="V1"||p==="V2")&&(_=1.86)),t.beginPath(),t.strokeStyle="#152331",t.lineWidth=1.95;for(let w=0;w<u;w++){let S=(w+h)/150%a,M=(I,E)=>Math.exp(-(((S-I)/E)**2)),C=(g<0?-.1:.11)*M(.066,.022)-.074*M(.17,.009)+g*M(.194,.011)-_*M(.22,.011)+m/(1+Math.exp(-400*(S-.231)))/(1+Math.exp(80*(S-.329)))+d*M(.38,.055);t.lineTo(h+w,f-C*60)}t.stroke()}o.forEach((c,h)=>l(c,45+h%4*375,144+Math.floor(h/4)*175,375)),l(o[4],45,675,1500)}var Ie=i=>document.getElementById(i),At=(i,e)=>{Ie(i).innerHTML=e},pt=(i,e)=>{Ie(i).hidden=e},fn=(i,e)=>{Ie(i)&&Ie(i).textContent!==e&&(Ie(i).textContent=e)},id=(i,e,t="",n="",s="",r=!1)=>'<button data-a="'+i+'" data-v="'+t+'" class="'+n+'" '+(s?'aria-label="'+s+'" title="'+s+'"':"")+(r?" disabled":"")+">"+e+"</button>",yi=(i,e,t,n="flat",s="")=>id(i,It(e),s,n,t),lt=id,Mn=(i,e="")=>'<div class="legend">'+i+(e?"<small>"+e+"</small>":"")+"</div>",Kn=i=>"0"+(i+1),Uo=i=>'<span class="capsule level'+i.risk+'"><i class="circle"></i>'+Eo[i.risk]+"</span>",$0=i=>'<b class="name">'+i.name+"</b>",sd=i=>'<small class="age">'+i.age+"</small>",Ar=i=>'<div class="report '+(i.cat==="\uACBD\uACE0"||i.cat==="\uC8FC\uC758"?"warn":"")+'"><div class="line"><b>'+i.title+"</b><small>"+i.cat+"\u3000"+Ln(i.at)+"</small></div>"+i.text+"</div>",K0=i=>i.done?"\uC885\uB8CC":i.id===2&&!re(i,"oxygen")?"\uC800\uC0B0\uC18C\uC99D":i.id===0&&!es(i,"ecg")?"\uC2EC\uC804\uB3C4 \uBBF8\uC758\uB8B0":i.id===1&&i.sbp<100?"\uAD00\uB958 \uD655\uC778":"",ju=["\uCD08\uC9C4","\uAC80\uC0AC","\uCC98\uCE58","\uC778\uACC4"],Le,He,dt=-1,dn=0,Et=!1,$n=!1,Oo="",le=null,sn=null,Ut=null,wr=0,vi=new Map,Sc=0,vt=0,Tc=0,Pc=0,Lc=0,ns=!0;var Cr=0,Mi="auto",bn=1,Q0="",ed=!0,Us=null,Nt=()=>He.pts[dt];function bi(i,e=!1,t=3.2){Q0=i,fn("notice",i),Ie("notice").classList.toggle("alert",e),pt("notice",!1),Pc=vt+t}function Rr(i,e,t=5){At("caption","<em>"+i+"</em><p>"+e+"</p>"),pt("caption",!1),Lc=vt+t}function Ns(){pt("caption",!0),Lc=0}function j0(i,e,t){if(i==="warn"){bi(t,!0,5),xi("call");return}if(i==="note"){if(t.highlight){let n=t.cat==="\uACBD\uACE0";(!le||e.id!==dt||n)&&bi(Kn(e.id)+" "+e.name+"\u3000"+(n?t.text:t.title+(t.cat==="\uACB0\uACFC"?" \uACB0\uACFC \uB3C4\uCC29":"")),n,n?5:2.85),!n&&t.cat==="\uACB0\uACFC"?xi("result"):n&&xi("call")}e.id===dt&&t.cat==="\uACB0\uACFC"&&dn===1&&(e.newResults=0),ns=!0}i==="finish"&&(dt===e.id&&(wi(),Ns()),He.ended&&(Cr=vt+.7),ns=!0)}function Ir(){if(!Le)return;let i=Math.max(1,Ie("viewport").clientWidth),e=Math.max(1,Ie("viewport").clientHeight),t=innerWidth,n=innerHeight>innerWidth?Math.max(280,Math.floor(innerHeight*.54)):Math.max(1,innerHeight-(innerHeight>820?183:134)),s=Math.min(devicePixelRatio,Math.max(1,Math.sqrt(23e5/(t*n))),1.85);Le.budget(Mi==="low"||bn<.95,Mi==="low"||bn<.68);let r=Mi==="low"?.74:Mi==="high"?Math.min(1.5,devicePixelRatio):bn,a=Mi==="high"?39e5:174e4;Le.size(i,e,Math.min(Math.sqrt(a/(t*n)),s*r),t,n)}function No(){At("moon",It("moon",17)),At("commands",lt("speed",He.speed+"\xD7","","speed","\uC9C4\uD589 \uC18D\uB3C4 \uBCC0\uACBD")+lt("pause",It("pause",16)+"<span>\uC77C\uC2DC\uC815\uC9C0</span>","","","\uC77C\uC2DC\uC815\uC9C0 \uBC0F \uC124\uC815")+yi("sound",$n?"sound":"silent",$n?"\uC18C\uB9AC \uB044\uAE30":"\uC18C\uB9AC \uCF1C\uAE30")+yi("help","help","\uC870\uC791\uBC95\uACFC \uC9C4\uB8CC \uAE30\uC900")+yi("full",document.fullscreenElement?"exit":"expand","\uC804\uCCB4\uD654\uBA74 \uC804\uD658")),At("viewControls",yi("zoom","minus","\uCD95\uC18C","flat","out")+yi("view","seek","\uC2DC\uC810 \uCD08\uAE30\uD654")+yi("zoom","plus","\uD655\uB300","flat","in")),At("toWard",It("back",16)+"\uC751\uAE09\uC2E4 \uC804\uCCB4 <kbd>Esc</kbd>"),At("footerButtons",lt("log",It("chart",15)+"\uB2F9\uC9C1 \uAE30\uB85D","","flat")+"<small>\uAC00\uC0C1 \uC758\uB8CC \uC2DC\uBBAC\uB808\uC774\uC158</small>"),fn("shiftName",He.mode==="practice"?"\uC5F0\uC2B5 \uB2F9\uC9C1":He.mode==="random"?"\uBB34\uC791\uC704 \uB2F9\uC9C1":"\uC57C\uAC04 \uB2F9\uC9C1")}function Ec(i="first"){He=new To(i,j0),dt=-1,Et=!1,Cr=0,Oo="",vt=0,Pc=0,Tc=0,le=null,Ut=null,pt("backdrop",!0),pt("notice",!0),Ns(),Le.states.forEach(e=>{for(let t of Object.keys(e))delete e[t]}),Ie("main").classList.remove("close"),No(),Si(-1,!0),ns=!0}function Si(i,e=!1){if(!(Et||i>2||i<-1||!e&&dt===i)&&(i>=0&&(He.active=!0),wi(),Ns(),pt("notice",!0),dt=i,dn=i<0?0:Nt().lastTab||0,i>=0&&dn===1&&(Nt().newResults=0),Ie("main").classList.toggle("close",i>=0),pt("chart",i<0),pt("bedTags",i>=0),pt("toWard",i<0),pt("intro",He.active||i>=0),Le.select(i,e),Ir(),e_(),Qn(!1),ns=!1,Bo(),i>=0)){let t=Nt();!t.seen&&!t.done&&(Rr(t.name,"\u201C"+t.intro+"\u201D",4.5),t.lastHistory=He.time,t.seen=1)}}function e_(){At("bedTags",He.pts.map(i=>'<button class="tag level'+i.risk+'" data-a="select" data-v="'+i.id+'"><b>'+Kn(i.id)+"</b><span>"+Eo[i.risk]+"</span></button>").join("")),At("dock",He.pts.map(i=>lt("select",'<div class="line"><div class="row"><span class="no">'+Kn(i.id)+"</span>"+$0(i)+sd(i)+"</div>"+Uo(i)+'</div><div class="complaint">'+i.cc+'<span class="tip" id="tip'+i.id+'"></span></div><div class="vitals" id="v'+i.id+'"></div>',i.id,"card level"+i.risk+(dt===i.id?" focused":""),Kn(i.id)+" "+i.name+" "+i.cc)).join(""))}var Po=(i,e,t=!1)=>'<span class="'+(t?"bad":"")+'"><small>'+i+"</small>"+e+"</span>";function t_(i){let e=Object.keys(i.pending);return i.done?i.done==="success"?"\uC9C4\uB8CC \uC885\uB8CC":"\uD300 \uC778\uACC4":i.newResults?"\uC0C8 \uACB0\uACFC "+i.newResults+"\uAC74":e.length>0?"\uAC80\uC0AC "+e.length+"\uAC74 \uC9C4\uD589 \uC911":K0(i)}function Bo(){fn("clock",mc(8040+He.time));let e="\uC778\uACC4 \uC644\uB8CC\u3000<b>"+He.pts.filter(r=>r.done==="success").length+" / 3</b>";Ie("headline").innerHTML!==e&&At("headline",e);let t=He.events[0];fn("ticker",t?Ln(t.at)+"\u3000"+Kn(t.id)+"\uBC88\u3000"+t.title+"\u3000"+t.text:He.active?"\uBCD1\uC0C1 \uC804\uD658 1\u20133\u3000\xB7\u3000\uC804\uACBD Esc\u3000\xB7\u3000\uC77C\uC2DC\uC815\uC9C0 Space":"\uD654\uBA74\uC744 \uB4DC\uB798\uADF8\uD574 \uB458\uB7EC\uBCF4\uC138\uC694.\u3000\xB7\u3000\uB9C8\uC6B0\uC2A4 \uD720\uB85C \uD655\uB300\xB7\uCD95\uC18C");for(let r of He.pts){let a=Ie("bedTags").children[r.id],o=Ie("dock").children[r.id];a.classList.contains("level"+r.risk)||(a.className="tag level"+r.risk,a.lastElementChild.textContent=Eo[r.risk],o.className="card level"+r.risk+(r.id===dt?" focused":""),o.querySelector(".capsule").outerHTML=Uo(r),dt===r.id&&(ns=!0));let l=r.done?"<small>"+(r.done==="success"?r.menu.dest[r.c.dest]:"\uC9C0\uC6D0\uD300\uC774 \uC9C4\uB8CC \uC911\uC785\uB2C8\uB2E4.")+"</small>":Po(re(r,"monitor")?"HR":"PR",r.hr,r.hr>125)+Po("SpO\u2082",r.ox+"%",r.ox<90)+Po("BP",r.bp,r.sbp<90)+Po("RR",r.rr,r.rr>=30),c=Ie("v"+r.id);c.dataset.last!==l&&(c.innerHTML=l,c.dataset.last=l),fn("tip"+r.id,t_(r));let h=o.querySelector(".capsule");dt>=0&&r.newResults&&r.id!==dt?h.textContent="\uACB0\uACFC "+r.newResults:h.firstElementChild||(h.outerHTML=Uo(r))}if(dt<0)return;let n=Nt(),s=[[re(n,"monitor")?"HR":"PR",n.hr,n.hr>=130],["SpO\u2082",n.ox+"%",n.ox<90],["BP",n.bp,n.sbp<90],["RR",n.rr,n.rr>=30]];if(Ie("handover")){let r=Ie("handover"),a=xc(n);if(r.dataset.last!==a){let o=r.querySelector("details")?.open;r.dataset.last=a,r.innerHTML=a,o&&r.querySelector("details")&&(r.querySelector("details").open=!0)}}fn("painNow",n.pain+"/10"),At("numbers",s.map(([r,a,o])=>"<div><small>"+r+'</small><b class="'+(o?"bad":"")+'">'+a+"</b></div>").join(""));for(let r of document.querySelectorAll("[data-timer]")){let a=n.pending[r.dataset.timer];a&&(r.textContent=Ls(Math.max(0,a.end-He.time)))}}function Ac(i){dt<0||(wi(),Ns(),dn=i,Nt().lastTab=i,i===1&&(Nt().newResults=0),Qn(!1))}function Tr(i,e,t,n=!1){return'<div class="actions '+(n?"":"one")+'">'+i.map(s=>{let r=t==="test",a=t==="talk",o=a?e.menu.questions[+s[2]]:Rt(s),l=re(e,s),c=!!e.pending[s],h=gi[s],f=a?"talk":h?.[1]==="face"?"face":h?{scope:"scope",cuff:"pulse",touch:"touch",lead:"monitor",mask:"oxygen",connector:"access"}[h[2]]||"scope":r?"flask":"plus",u=l?It("tick",16):It(f,16),p=c?'<small data-timer="'+s+'"></small>':l?"":r?"<small>"+Ls(mi[s][1])+"</small>":n?"":It("next",15),g=l?"complete":c?"pending":le?.k===s?"selected":s==="oxygen"&&e.ox<90||s==="ecg"&&e.id===0?"priority":"";return lt(t,"<span>"+u+o+"</span>"+p,s,g+(n?"":" open"),"",c)}).join("")+"</div>"}function Cc(i){let e=Sr(i),t=!!i.pending[e];return'<div class="scanOrder">'+lt(re(i,e)?"cine":"scan",It("probe",18)+(re(i,e)?"\uCD08\uC74C\uD30C \uC601\uC0C1 \uB2E4\uC2DC \uBCF4\uAE30":t?"\uCD08\uC74C\uD30C \uAC80\uC0AC \uC9C4\uD589 \uC911":Rt(e).replace("\uBCF5\uBD80\xB7\uACE8\uBC18 \uD604\uC7A5","\uBCF5\uBD80\xB7\uACE8\uBC18")+" \uC9C1\uC811 \uD558\uAE30"),e,"wide "+(le?.scan?"selected":"subtle"),"",t)+"</div>"}function Qn(i=!0){if(dt<0)return;let e=Nt(),t=i?Ie("sheet").scrollTop:0;At("patient",'<div class="line"><div class="row level'+e.risk+'"><span class="id">'+Kn(dt)+"</span><h2>"+e.name+"</h2>"+sd(e)+Uo(e)+"</div>"+lt("record",It("chart",16)+"\uCC28\uD2B8","","flat")+'</div><div class="sub"><span>'+e.cc+"</span><span>"+e.temp+'\u2103</span><span>\uD1B5\uC99D <span id="painNow">'+e.pain+"/10</span></span></div>"),At("tabs",ju.map((s,r)=>lt("tab",s+(r===1&&e.newResults?" \u2022 "+e.newResults:""),r,dn===r?"sel":"")).join(""));let n="";if(e.done)n=ld(e)+lt("home","\uC751\uAE09\uC2E4\uB85C \uB3CC\uC544\uAC00\uAE30","","wide primary");else if(dn===0){let s=e.notes.find(r=>r.cat==="\uC9C4\uCC30"||r.cat==="\uBB38\uC9C4");n=Mn("\uBB38\uC9C4","\uD658\uC790\uC5D0\uAC8C \uC9C8\uBB38")+Tr(e.menu.questions.map((r,a)=>"hx"+a),e,"talk")+Mn("\uC2E0\uCCB4 \uC9C4\uCC30","\uBD80\uC704\uB97C \uC9C1\uC811 \uC120\uD0DD")+Tr(e.menu.exam,e,"do",!0)+Cc(e)+(s?Ar(s):'<div class="report">\u201C'+e.intro+"\u201D</div>")}else if(dn===1){let s=e.notes.filter(r=>r.cat==="\uACB0\uACFC");n=Mn("\uAC80\uC0AC \uC758\uB8B0","\uB2E4\uB978 \uBCD1\uC0C1 \uC9C4\uB8CC \uC911\uC5D0\uB3C4 \uC9C4\uD589")+Tr(e.menu.tests,e,"test")+Cc(e)+(s.length?Mn("\uAC80\uC0AC \uACB0\uACFC")+s.map(r=>Ar(r)+(r.title===Rt("ecg")?'<canvas id="ecgChart" tabindex="0" role="button" aria-label="\uC2EC\uC804\uB3C4 \uD655\uB300" data-a="ecg"></canvas>'+lt("ecg","\uC2EC\uC804\uB3C4 \uD06C\uAC8C \uBCF4\uAE30","","wide flat"):"")).join(""):"")}else if(dn===2){let s=e.menu.care.filter(l=>gi[l]),r=e.menu.care.filter(l=>!gi[l]),a=e.notes.find(l=>["\uCC98\uCE58","\uC7AC\uD3C9\uAC00"].includes(l.cat)),o=le&&pc[le.k]?'<div class="report">'+pc[le.k]+"</div>":"";n=Mn("\uCE68\uC0C1 \uCC98\uCE58","\uB3C4\uAD6C\uB97C \uD658\uC790\uC5D0\uAC8C \uC801\uC6A9")+Tr(s,e,"do",s.length>2)+o+Mn("\uD300\uC5D0 \uC9C0\uC2DC")+Tr(r,e,"order",!0)+'<div style="margin-top:12px">'+lt("do",It(re(e,"check")?"tick":"scope",17)+"\uCC98\uCE58 \uBC18\uC751 \uD655\uC778","check",(Ao(e)&&!re(e,"check")?"primary":"subtle")+" wide")+"</div>"+(a?Ar(a):"")}else{let s=(r,a,o)=>'<div class="actions">'+r.map((l,c)=>lt(a,l,c,o===c?"selected":"")).join("")+"</div>";n=(Object.keys(e.pending).length?'<div class="report note"><b>\uAC80\uC0AC \uC9C4\uD589 \uC911</b>'+Object.entries(e.pending).map(([r,a])=>'<div class="line">'+Rt(r)+'<small data-timer="'+r+'">'+Ls(a.end-He.time)+"</small></div>").join("")+"</div>":"")+Mn("\uAC00\uC7A5 \uC758\uC2EC\uD558\uB294 \uC9C8\uD658")+s(e.menu.dx,"dx",e.diag)+Mn("\uC778\uACC4 \uC7A5\uC18C")+s(e.menu.dest,"dest",e.dest)+'<div id="handover">'+xc(e)+"</div>"+lt("record","\uBB38\uC9C4\xB7\uAC80\uC0AC\xB7\uCC98\uCE58 \uAE30\uB85D \uBCF4\uAE30","","flat wide")}At("sheet",n),Ie("ecgChart")&&bc(Ie("ecgChart"),e.key),Ie("sheet").scrollTop=t,At("bottomChart",lt("record",It("chart",16)+"\uC9C4\uB8CC \uAE30\uB85D","","subtle")+(e.done?lt("home","\uC751\uAE09\uC2E4 \uC804\uCCB4","","primary"):dn===3?lt("send",It("handoff")+"\uB2F4\uB2F9 \uD300\uC5D0 \uC778\uACC4","","primary","",e.diag<0||e.dest<0):dn===2&&Ao(e)&&!re(e,"check")&&!le?lt("do",It("scope",16)+"\uCC98\uCE58 \uBC18\uC751 \uD655\uC778","check","primary"):lt("tab",ju[dn+1]+" \uD0ED "+It("next",16),dn+1,"primary")))}function rd(){ns&&(ns=!1,Qn(),Bo())}function ad(i){let e=Nt();if(!e||e.done)return;if(re(e,i)&&i!=="check"&&!(i in e.c.exam)){let n=e.notes.find(s=>s.title===Rt(i)||s.title===e.menu.questions[Number(i[2])]);if(i==="ecg")return rn("ecg");if(i in ts)return rn("cine");n&&Rr(n.title,n.text,6);return}if(i in gi)return Dc(i);wi(),Ns(),He.run(e,i)&&(i.startsWith("hx")?Rr(e.name,"\u201C"+e.reply+"\u201D"):mi[i]?bi(Rt(i)+" \uC758\uB8B0\u3000\xB7\u3000"+Ls(mi[i][1])+" \uD6C4 \uB3C4\uCC29"):Rr(Rt(i),e.notes[0].text))}function wi(){le=null,Ut=null,Le&&(Le.work=null),pt("dragGhost",!0),pt("tray",!0),pt("scanner",!0),At("points","");for(let i of document.querySelectorAll("#sheet button.selected"))i.dataset.a==="do"&&i.classList.remove("selected")}function Dc(i,e=!1){wi(),Ns(),pt("notice",!0);let t=Nt(),[n,s,r,a]=e?[Rt(i),i,"probe",ts[i][0][0]]:gi[i];if(e&&(t.done||es(t,i)))return;le={k:i,scan:e,zone:s,tool:r,target:a,name:n,slot:i==="monitor"?t.lead:0,started:null,out:!1},e&&(pt("scanner",!1),fn("viewName",ts[i][0][1]),Ro(Ie("sonogram"),t,i,0,vt,0));let o={probe:"probe",scope:"scope",cuff:"pulse",penlight:"face",touch:"touch",lead:"monitor",mask:"oxygen",connector:"access"}[r];Le.work={zone:s,slot:le.slot,tool:r,progress:0},At("points",'<button data-a="apply" class="spot" aria-label="'+a+'"><span>'+a+"</span></button>"),At("tray",'<button id="handle" data-a="apply" aria-label="\uB3C4\uAD6C \uC801\uC6A9">'+It(o,30)+'</button><div class="text"><b id="trayTitle">'+n+'</b><p id="trayHint"></p><div class="progress"><div id="progress"></div></div></div>'+yi("cancel","close","\uCDE8\uC18C")),At("dragGhost",It(o,31)),pt("tray",!1);let l=Ie("handle");l.onpointerdown=c=>{le&&!Et&&le.started===null&&(c.preventDefault(),Ut={x:c.clientX,y:c.clientY,id:c.pointerId,moved:!1},l.setPointerCapture(c.pointerId))},l.onpointermove=c=>{Ut&&Ut.id===c.pointerId&&n_(c)},l.onpointerup=c=>{if(!Ut)return;let h=Ut.moved&&Ut.inRange,f=Ut.moved;Ut=null,pt("dragGhost",!0),Le.work&&(Le.work.world=null,Le.work.progress=0),h||!f?Fo():(bi("\uD45C\uC2DC\uB41C \uC6D0 \uC548\uC5D0 \uB193\uC544 \uC8FC\uC138\uC694. \uC6D0\uC744 \uBC14\uB85C \uB20C\uB7EC\uB3C4 \uB429\uB2C8\uB2E4."),hd=performance.now()+320)},l.onpointercancel=()=>{Ut=null,pt("dragGhost",!0),Le.work&&(Le.work.world=null,Le.work.progress=0)},Qn(),od()}function Uc(){let i=Le.target;if(!le||!i)return null;let e=i[le.zone];return Array.isArray(e)?e[le.slot]:e}function n_(i){if(!le||!Le.work||le.started!==null||Math.hypot(i.clientX-Ut.x,i.clientY-Ut.y)<5&&!Ut.moved)return;Ut.moved=!0;let e=Ie("viewport").getBoundingClientRect(),t=i.clientX-e.left,n=i.clientY-e.top;Ie("dragGhost").style.left=t+"px",Ie("dragGhost").style.top=n+"px",pt("dragGhost",!1);let s=Uc(),r=Le.project(s),a=Math.hypot(t-r.x,n-r.y);Ut.inRange=a<Math.max(42,e.width*.052);let l=Z(2*t/e.width-1,1-2*n/e.height,r.z).unproject(Le.cam).sub(s).clampLength(0,.144);Le.work.world=s.clone().add(l),Le.work.progress=1-Is(a/(e.width*.62))*.45}function od(){if(!le||!Le.work||dt<0)return;let i=Ie("points").firstElementChild,e=Le.project(Uc());(!i.style.left||Math.hypot(parseFloat(i.style.left)-e.x,parseFloat(i.style.top)-e.y)>8)&&(i.style.left=Math.round(e.x)+"px",i.style.top=Math.round(e.y)+"px"),i.classList.toggle("ready",!!Ut?.inRange);let t=le.started!==null,n=Le.hero.ready;i.hidden=t||!n,fn("trayTitle",le.name+(le.k==="monitor"?"\u3000"+(le.slot+1)+"/3":le.scan?"\u3000"+(le.slot+1)+"/2":"")),le.scan&&(!le.lastScan||vt-le.lastScan>.056)&&(le.lastScan=vt,Ro(Ie("sonogram"),Nt(),le.k,le.slot,vt,Is((Le.work.progress-.59)*2.45))),fn("trayHint",n?t?le.scan?"\uCD08\uC74C\uD30C \uC601\uC0C1\uC744 \uAE30\uB85D\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.":"\uD658\uC790 \uBC18\uC751\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.":"\uB3C4\uAD6C\uB97C \uC6D0\uAE4C\uC9C0 \uB04C\uAC70\uB098 \uD45C\uC2DC\uB41C \uBD80\uC704\uB97C \uB204\uB974\uC138\uC694.":"\uC758\uC0AC\uAC00 \uBCD1\uC0C1\uC73C\uB85C \uC774\uB3D9\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4."),Ie("progress").style.transform="scaleX("+(t?Is((vt-le.started)/le.duration):0)+")"}function Fo(){if(!(!le||le.started!==null||Et)){if(!Le.hero.ready){bi("\uC758\uC0AC\uAC00 \uACE7 \uB3C4\uCC29\uD569\uB2C8\uB2E4.",!1,1.3);return}le.started=vt,le.duration=le.scan?2.06:["chest","check"].includes(le.k)?2.12:1.28,le.sound=!1}}function i_(){if(!le||le.started===null)return;let i=vt-le.started,e=i/le.duration,t=Nt(),n=le.k;if(Le.work.progress=yr(i/.39)*yr((le.duration-i)/.29),!le.sound&&i>.35&&(xi(n,t),le.sound=!0),!le.out&&i>=le.duration-.29&&(le.out=!0,Le.work.placed=["monitor","oxygen","access","pulse"].includes(n),n==="monitor"&&t.lead<2?t.lead++:n==="monitor"&&(le.lastLead=!0)),e<1)return;if(le.scan&&le.slot===0){le.slot=1,le.started=null,le.out=!1,Le.work.slot=1,le.target=ts[n][1][0],fn("viewName",ts[n][1][1]),Ie("points").firstElementChild.setAttribute("aria-label",le.target),Ie("points").querySelector("span").textContent=le.target;return}if(n==="monitor"&&!le.lastLead){le.slot=t.lead,le.started=null,le.out=!1,Le.work.slot=t.lead,Le.work.placed=!1;return}le.lastLead&&(t.lead=3);let s=le.scan;if(wi(),s?He.bedside(t,n):He.run(t,n)){let r=t.notes[0];Rr(r.title,r.text,6.1)}}function ld(i){let e=i.menu.dx[i.c.dx],t=i.done==="success",n=gc(i);return'<div class="outcome"><div class="line"><b>'+Kn(i.id)+"\u3000"+i.name+" \xB7 "+e+"</b><em>"+i.score+"\uC810</em></div><p>"+(t?i.c.outcome:"\uC0C1\uD0DC\uAC00 \uC545\uD654\uB3FC \uC9C0\uC6D0\uD300\uC774 \uC774\uC5B4\uBC1B\uC558\uC2B5\uB2C8\uB2E4.")+"</p><p>"+i.c.explanation+"</p>"+(t&&i.followUp?.length?"<p>\uBBF8\uACB0 \uAC80\uC0AC \uC778\uACC4\u3000"+i.followUp.map(Rt).join(" \xB7 ")+"</p>":"")+(t&&i.c.evidence.filter(s=>re(i,s)).length<2?'<p class="warn">\uC9C4\uB2E8\uC744 \uB4B7\uBC1B\uCE68\uD560 \uBCD1\uB825\uACFC \uC9C4\uCC30, \uAC80\uC0AC \uC18C\uACAC\uC744 \uB354 \uBAA8\uC544 \uBCF4\uC138\uC694. (\u22124)</p>':"")+(n.length?'<small class="warn">\uAC80\uD1A0\uD560 \uD56D\uBAA9\u3000'+n.map(Rt).join(" \xB7 ")+"</small>":"")+(t?"<details><summary>\uC8FC\uC694 \uCC98\uCE58 \uC2DC\uC810</summary>"+i.notes.filter(s=>["\uCC98\uCE58","\uC7AC\uD3C9\uAC00","\uC778\uACC4"].includes(s.cat)).reverse().map(s=>"<p>"+Ln(s.at)+"\u3000"+s.title+"</p>").join("")+"</details>":"")+(i.errors.length?"<details><summary>\uD310\uB2E8 \uAE30\uB85D "+i.errors.length+"\uAC74</summary>"+i.errors.map(s=>"<p>"+Ln(s.at)+"\u3000"+s.text+" (\u2212"+s.penalty+")</p>").join("")+"</details>":"")+"<details><summary>\uC774 \uC0AC\uB840\uC758 \uC9C4\uB8CC \uADFC\uAC70</summary>"+cd(i.c.refs)+"</details></div>"}function cd(i){return"<ul>"+i.map(e=>'<li><a href="'+wo[e][1]+'" rel="noreferrer noopener" target="_blank">'+wo[e][0]+" \u2197</a></li>").join("")+"</ul>"}function td(){return'<div class="actions">'+lt("restart","\uCCAB \uB2F9\uC9C1","first")+lt("restart","\uB450 \uBC88\uC9F8 \uB2F9\uC9C1","second")+lt("restart","\uBB34\uC791\uC704 \uB2F9\uC9C1","random")+lt("restart","\uC5F0\uC2B5 \xB7 \uAC15\uC81C \uC778\uACC4 \uC5C6\uC74C","practice")+"</div>"}function rn(i){Us||(Us=document.activeElement),Et=!0,Oo=i,Mc(),pt("backdrop",!1);let e=Nt(),t="",n="";if(i==="pause")t="\uC77C\uC2DC\uC815\uC9C0",n="<p>"+Ln(He.time)+"\u3000\xB7\u3000\uC778\uACC4 \uC644\uB8CC "+He.pts.filter(s=>s.done==="success").length+" / 3</p>"+lt("resume","\uACC4\uC18D \uC9C4\uB8CC\uD558\uAE30","","primary wide")+Mn("\uD654\uC9C8","\uB290\uB9B4 \uB54C\uB294 \uAC00\uBCBC\uC6C0\uC744 \uC120\uD0DD\uD558\uC138\uC694")+'<div class="row">'+["auto","high","low"].map((s,r)=>lt("quality",["\uC790\uB3D9","\uC138\uBC00\uD568","\uAC00\uBCBC\uC6C0"][r],s,Mi===s?"primary":"")).join("")+"</div>"+Mn("\uB2F9\uC9C1 \uBCC0\uACBD","\uC120\uD0DD\uD558\uBA74 \uD604\uC7AC \uB2F9\uC9C1\uC774 \uB05D\uB0A9\uB2C8\uB2E4")+td()+"<hr>"+lt("help","\uC870\uC791\uBC95\uACFC \uC9C4\uB8CC \uAE30\uC900","","wide subtle");else if(i==="record"&&e)t=Kn(e.id)+"\u3000"+e.name+" \xB7 \uC9C4\uB8CC \uAE30\uB85D",n="<p>"+e.age+"\u3000"+e.cc+"\u3000"+e.temp+"\u2103\u3000\uD1B5\uC99D "+e.pain+"/10</p>"+Ku(e)+'<div class="report">'+He.summary(e)+"</div>"+(re(e,"ecg")?lt("ecg","12\uC720\uB3C4 \uC2EC\uC804\uB3C4 \uBCF4\uAE30","","wide"):"")+(re(e,Sr(e))?Cc(e):"")+(e.notes.map(Ar).join("")||"<p>\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.</p>");else if(i==="cine"&&e){let s=Sr(e);t=Rt(s),n='<div class="cine">'+ts[s].map((r,a)=>"<div>"+r[1]+'<canvas id="cine'+a+'"></canvas></div>').join("")+"</div><p>"+e.c.tests[s]+"</p><small>\uAC8C\uC784\uC6A9 \uD569\uC131 \uC601\uC0C1\uC785\uB2C8\uB2E4. \uC601\uC0C1 \uD55C \uC7A5\uC73C\uB85C \uC9C8\uD658\uC744 \uD655\uC9C4\uD558\uAC70\uB098 \uBC30\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</small>"}else i==="ecg"?(t="12\uC720\uB3C4 \uC2EC\uC804\uB3C4",n='<canvas id="ecgLarge" width="1590" height="774"></canvas><p>'+e.c.tests.ecg+"</p><small>\uAC8C\uC784\uC6A9 \uD569\uC131 \uD30C\uD615\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uD658\uC790\uC758 \uCE21\uC815 \uAE30\uB85D\uC774 \uC544\uB2D9\uB2C8\uB2E4.</small>"):i==="log"?(t="\uB2F9\uC9C1 \uAE30\uB85D",n=He.events.map(s=>Ar({...s,title:Kn(s.id)+" "+He.pts[s.id].name+"\u3000\xB7\u3000"+s.title})).join("")||"<p>\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.</p>"):i==="help"?(t="\uC57C\uAC04 \uB2F9\uC9C1 \uC548\uB0B4",n="<h3>\uBA3C\uC800 \uBCFC \uD658\uC790\uB97C \uACE0\uB974\uC138\uC694</h3><p>\uCCAB \uD658\uC790\uB97C \uC120\uD0DD\uD558\uBA74 \uC138 \uBCD1\uC0C1\uC758 \uC2DC\uAC04\uC774 \uD568\uAED8 \uD750\uB985\uB2C8\uB2E4. \uC0B0\uC18C\uD654\uB098 \uC21C\uD658\uC774 \uBD88\uC548\uC815\uD558\uBA74 \uBB38\uC9C4\uACFC \uAC80\uC0AC\uB97C \uB9C8\uCE58\uAE30 \uC804\uC5D0\uB3C4 \uCC98\uCE58\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uAC80\uC0AC\uB97C \uB9E1\uAE30\uACE0 \uB2E4\uB978 \uBCD1\uC0C1\uC73C\uB85C \uC774\uB3D9\uD558\uC138\uC694.</p><h3>\uC9C1\uC811 \uC9C4\uCC30\uD558\uACE0 \uCC98\uCE58\uD558\uAE30</h3><p>\uCD08\uC9C4 \uB610\uB294 \uCC98\uCE58 \uD0ED\uC5D0\uC11C \uB3C4\uAD6C\uB97C \uC120\uD0DD\uD558\uC138\uC694. \uD654\uBA74 \uC544\uB798 \uB3C4\uAD6C\uB97C \uD658\uC790\uC758 \uC6D0\uC73C\uB85C \uB04C\uC5B4 \uB193\uAC70\uB098 \uC6D0\uC744 \uB204\uB974\uBA74 \uC758\uC0AC\uAC00 \uC6C0\uC9C1\uC785\uB2C8\uB2E4. \uAE30\uBCF8 \uD30C\uB780 \uD30C\uD615\uC740 \uB9E5\uBC15\uC0B0\uC18C\uCE21\uC815\uAE30 \uC2E0\uD638(PR)\uC785\uB2C8\uB2E4. \uAC10\uC2DC \uC804\uADF9 \uC138 \uAC1C\uB97C \uBD99\uC774\uBA74 \uB179\uC0C9 \uC2EC\uC804\uB3C4(II)\uAC00 \uBCF4\uC785\uB2C8\uB2E4. \uC9C4\uB2E8\uC6A9 12\uC720\uB3C4 \uC2EC\uC804\uB3C4\uB294 \uAC80\uC0AC \uD0ED\uC5D0\uC11C \uB530\uB85C \uC758\uB8B0\uD558\uC138\uC694.</p><h3>\uCE68\uC0C1 \uCD08\uC74C\uD30C</h3><p>\uCD08\uC9C4 \uB610\uB294 \uAC80\uC0AC\uC5D0\uC11C \uCD08\uC74C\uD30C\uB97C \uC9C1\uC811 \uC120\uD0DD\uD558\uBA74 \uD0D0\uCD09\uC790\uB85C \uB450 \uBD80\uC704\uB97C \uC0B4\uD3B4\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC2DC\uAC04\uC774 \uCD09\uBC15\uD558\uBA74 \uAC80\uC0AC\uD300\uC5D0 \uB9E1\uAE30\uACE0 \uB2E4\uB978 \uBCD1\uC0C1\uC744 \uBCF4\uC138\uC694. \uACB0\uACFC\uAC00 \uB098\uC624\uBA74 \uCC28\uD2B8\uC5D0\uC11C \uD569\uC131 \uC601\uC0C1\uC744 \uB2E4\uC2DC \uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.</p><h3>\uC7AC\uD3C9\uAC00\uC640 \uC778\uACC4</h3><p>\uCC98\uCE58 \uD6C4 \uBC18\uC751\uC744 \uD655\uC778\uD558\uACE0 \uC9C4\uB2E8\uACFC \uC778\uACC4 \uC7A5\uC18C\uB97C \uC120\uD0DD\uD558\uC138\uC694. \uAC01 \uC0AC\uB840\uB294 100\uC810\uC5D0\uC11C \uC2DC\uC791\uD569\uB2C8\uB2E4. \uC704\uD5D8\uD55C \uC120\uD0DD, \uC9C0\uC5F0, \uBE60\uB728\uB9B0 \uC9C4\uB8CC \uD56D\uBAA9\uC740 \uAC10\uC810\uB429\uB2C8\uB2E4. \uD658\uC790\uB97C \uC9C0\uC6D0\uD300\uC5D0 \uB118\uAE30\uBA74 \uD574\uB2F9 \uBCD1\uC0C1\uC740 0\uC810\uC785\uB2C8\uB2E4. \uC5F0\uC2B5 \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uAC15\uC81C \uC778\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.</p><h3>\uC870\uC791</h3><p>1\u20133 \uBCD1\uC0C1 \uC804\uD658\u3000\xB7\u3000Esc \uCDE8\uC18C \uBC0F \uC804\uACBD\u3000\xB7\u3000Space \uC77C\uC2DC\uC815\uC9C0<br>\uB4DC\uB798\uADF8\uB85C \uD68C\uC804\u3000\xB7\u3000\uD720\uC774\uB098 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300<br>\uAE30\uBCF8 \uC18D\uB3C4\uB294 \uC2E4\uC81C 1\uCD08\uC5D0 \uAC8C\uC784 3\uCD08\uC785\uB2C8\uB2E4. \uAC80\uC0AC\uC640 \uCE58\uB8CC \uC2DC\uAC04\uC740 \uD50C\uB808\uC774\uC5D0 \uB9DE\uCDB0 \uC555\uCD95\uD588\uC2B5\uB2C8\uB2E4.</p><hr><p>\uAC00\uC0C1\uC758 \uC131\uC778 \uD658\uC790\uB97C \uB2E4\uB8E8\uB294 \uAC8C\uC784\uC785\uB2C8\uB2E4. \uAE30\uAD6C \uC704\uCE58, \uD569\uC131 \uD30C\uD615\uACFC \uC74C\uD5A5, \uAC80\uC0AC \uC2DC\uAC04, \uCC98\uCE58 \uBC18\uC751, \uBCD1\uC0C1 \uBD84\uB958, \uC810\uC218\uB294 \uAC8C\uC784\uC744 \uC704\uD55C \uD45C\uD604\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uCC98\uCE58\uB098 \uAD50\uC721 \uD3C9\uAC00\uC5D0 \uC0AC\uC6A9\uD558\uC9C0 \uB9C8\uC138\uC694.</p><details><summary>\uCC38\uACE0\uD55C \uACF5\uAC1C \uC9C4\uB8CC\uC9C0\uCE68</summary>"+cd(Object.keys(wo))+"</details>"):i==="end"&&(t="\uB2F9\uC9C1 \uC885\uB8CC",n='<div class="line"><span>\uC778\uACC4 \uC644\uB8CC\u3000'+He.pts.filter(s=>s.done==="success").length+' / 3</span><span class="score">'+He.score+"\uC810</span></div>"+He.pts.map(ld).join("")+Mn("\uB2E4\uC74C \uB2F9\uC9C1")+td());At("modal",'<div class="line"><h2>'+t+"</h2>"+(i==="end"?"":yi("resume","close","\uB2EB\uAE30"))+"</div>"+n+(["pause","end"].includes(i)?"":lt("resume","\uC9C4\uB8CC \uD654\uBA74\uC73C\uB85C","","wide primary"))),Ie("ecgLarge")&&bc(Ie("ecgLarge"),e.key),Ie("modal").scrollTop=0,Ie("modal").focus(),Ie("main").inert=Ie("commands").inert=!0}function Do(){if(He.ended){rn("end");return}pt("backdrop",!0),Ie("main").inert=Ie("commands").inert=!1,Et=!1,Oo="",Us?.isConnected&&Us.focus({preventScroll:!0}),Us=null,$n&&Io()}var hd=0;function s_(i){let e=i.target.closest("[data-a]");if(!e||e.disabled)return;let t=e.dataset.a,n=e.dataset.v;if(!(Et&&!Ie("modal").contains(e))&&!(t==="apply"&&performance.now()<hd)){switch(!Et&&t!=="sound"&&xi("click"),t){case"select":Si(Number(n));break;case"home":Si(-1);break;case"tab":Ac(Number(n));break;case"scan":Dc(n,!0);break;case"cine":rn("cine");break;case"test":case"order":case"talk":case"do":ad(n);break;case"dx":Nt().diag=Number(n),Qn();break;case"dest":Nt().dest=Number(n),Qn();break;case"send":{let s=Nt();He.handoff(s,s.diag,s.dest)&&!He.ended&&(Si(-1),bi(s.name+"\u3000\xB7\u3000"+s.menu.dest[s.c.dest]+" \uC778\uACC4 \uC644\uB8CC"));break}case"apply":Fo();break;case"cancel":wi(),Qn();break;case"resume":Do();break;case"pause":case"help":case"record":case"log":case"ecg":rn(t);break;case"speed":He.speed=He.speed===1?2:He.speed===2?.5:1,No();break;case"quality":Mi=n,bn=1,Ir(),rn("pause");break;case"restart":Ie("main").inert=Ie("commands").inert=!1,Us=null,Ec(n),$n&&Io();break;case"sound":$n=!$n,$n?($n=Io(),xi("monitor")):Mc(),No();break;case"full":{let s=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();s?s.catch(()=>bi("\uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC804\uCCB4\uD654\uBA74\uC744 \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694.")):bi("\uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uC804\uCCB4\uD654\uBA74 \uC804\uD658\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");break}case"zoom":Le.turn(0,0,n==="in"?1.12:1/1.12);break;case"view":Le.resetCamera();break}rd()}}function r_(){document.addEventListener("click",s_),document.addEventListener("fullscreenchange",No),document.addEventListener("visibilitychange",()=>{document.hidden&&!Et&&He.active&&!He.ended&&rn("pause")}),window.addEventListener("keydown",e=>{if(!(e.repeat||e.altKey||e.ctrlKey||e.metaKey)){if(e.code==="Space"){e.preventDefault(),Et?Do():rn("pause");return}if(e.key==="Escape"){Et?Do():le?(wi(),Qn()):dt>=0?Si(-1):rn("pause");return}if(!Et){if(/^[123]$/.test(e.key)){Si(Number(e.key)-1);return}e.key==="Enter"&&le&&(e.preventDefault(),Fo()),e.key==="Enter"&&e.target.id==="ecgChart"&&rn("ecg")}}}),Ie("backdrop").addEventListener("click",e=>{e.target===Ie("backdrop")&&Do()});let i=Ie("gl");i.addEventListener("wheel",e=>{e.preventDefault(),Et||Le.turn(0,0,Math.exp(-e.deltaY*.0014))},{passive:!1}),i.onpointerdown=e=>{Et||(i.setPointerCapture(e.pointerId),vi.set(e.pointerId,[e.clientX,e.clientY]),wr=0,sn={x:e.clientX,y:e.clientY,moved:vi.size>1})},i.onpointermove=e=>{if(!sn||!vi.has(e.pointerId)||Et)return;if(vi.set(e.pointerId,[e.clientX,e.clientY]),vi.size===2){let[s,r]=[...vi.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);wr>0&&Le.turn(0,0,a/wr),wr=a,sn.moved=!0;return}let t=e.clientX-sn.x,n=e.clientY-sn.y;(Math.hypot(t,n)>4||sn.moved)&&(sn.moved=!0,Le.turn(-t*.004,n*.003),sn.x=e.clientX,sn.y=e.clientY)},i.onpointerup=e=>{let t=i.getBoundingClientRect();if(vi.delete(e.pointerId),!Et&&sn&&!sn.moved){let n=e.clientX-t.left,s=e.clientY-t.top;if(dt<0){let r=Le.pick(n,s);r>=0&&Si(r)}else if(le){let r=Le.project(Uc());Math.hypot(n-r.x,s-r.y)<66&&Fo()}}sn=null,wr=0},i.onpointercancel=e=>{vi.delete(e.pointerId),sn=null},i.addEventListener("webglcontextlost",e=>{e.preventDefault(),Et||rn("pause"),Ie("modal").insertAdjacentHTML("afterbegin",'<p class="warn">\uADF8\uB798\uD53D \uC5F0\uACB0\uC774 \uB04A\uACBC\uC2B5\uB2C8\uB2E4. \uBCF5\uAD6C\uB97C \uAE30\uB2E4\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4.</p>')}),i.addEventListener("webglcontextrestored",()=>{Ir(),rn("pause")}),new ResizeObserver(Ir).observe(Ie("viewport"))}function Rc(){for(let i of He.pts){let e=i.id===dt&&le?.out?le.k:"";Object.assign(Le.states[i.id],{clip:!0,hr:i.hr,bp:i.bp,rr:i.rr,ox:i.ox,stable:i.done==="success",distress:i.pain/10,speaking:!i.done&&dt===i.id&&He.time-i.lastHistory<9,asking:dt===i.id&&He.time-i.lastHistory<1.5,monitor:e==="monitor"&&le.lastLead?3:i.lead,oxygen:re(i,"oxygen")||e==="oxygen",access:re(i,"access")||re(i,"blood")||e==="access",cuff:re(i,"pulse")||e==="pulse",call:i.risk===0||!!i.newResults,portAvailable:i.id===dt&&le?.k==="access"})}}function Ic(){if(dt<0){let i=Ie("viewport").clientWidth,e=Ie("viewport").clientHeight;for(let t of Le.bays){let n=Le.project(Z(t.x,2.641,-1.304)),s=Ie("bedTags").children[Le.bays.indexOf(t)],r=Math.min(i/6,s.offsetWidth/2+7);s.style.left=Math.min(i-r,Math.max(r,n.x))+"px",s.style.top=Math.max(25,Math.min(n.y,e-26))+"px"}}else{let i=Nt(),e=Ie("rhythm").getContext("2d",{willReadFrequently:!0});e.clearRect(0,0,540,80);let t=re(i,"monitor");e.save(),e.fillStyle=t?"#75c6a7":"#70cafa",e.font="600 19px Consolas",e.fillText(t?"II":"PR",0,41),e.translate(32,0),(t?fc:So)(e,505,77,Le.states[dt].beatTime,i.hr),e.restore(),$n&&vt>Tc&&!i.done&&(xi("monitor"),Tc=vt+60/i.hr),od()}}var wc=0,nd=0,Er=0,Lo=[];function ud(i){let e=wc?(i-wc)*.001:.0167;if(wc=i,Et&&Oo==="cine"&&i-nd>55){nd=i;let t=Nt(),n=Sr(t);for(let s=0;s<2;s++)Ro(Ie("cine"+s),t,n,s,i*.001)}if(!Et){let t=Math.min(.15,e);if(vt+=t,He.tick(t),i_(),vt>Pc&&pt("notice",!0),vt>Lc&&pt("caption",!0),Cr&&vt>=Cr&&(Cr=0,rn("end")),(vt-Sc>.25||Sc>vt)&&(Bo(),Sc=vt),rd(),Rc(),Le.frame(vt,t,ed),Ic(),ed=!1,Mi==="auto"&&e>0&&e<.5&&(Lo.push(e),Lo.length>=54)){let n=Lo.sort((r,a)=>r-a),s=bn;n[25]>.046||n[44]>.085?(bn=.64,Er=0):n[35]>.026||n[46]>.044?(bn=Math.max(.64,bn-.18),Er=0):n[46]<.02&&n[53]<.042?++Er>=8&&(bn=Math.min(1,bn+.18),Er=0):Er=0,bn!==s&&Ir(),Lo=[]}}requestAnimationFrame(ud)}async function a_(){try{Le=await Wu(Ie("gl")),Ec(),Rc(),fn("loadText","\uC9C4\uB8CC \uAE30\uAD6C\uC640 \uC870\uBA85\uC744 \uC900\uBE44\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4."),Si(2,!0),Ac(2),Dc("oxygen"),Object.assign(Le.states[2],{oxygen:!0,monitor:3,access:!0,cuff:!0,clip:!0}),Le.work.progress=.68,Le.frame(0,.016,!0),Ic(),await new Promise(requestAnimationFrame),Le.work.progress=0,Le.frame(.02,.02,!0),Ic(),await new Promise(requestAnimationFrame),Ac(1),ad("cxr"),Qn(),Bo(),await new Promise(requestAnimationFrame),Ec(),Rc(),Le.frame(.04,.016,!0),await new Promise(requestAnimationFrame),r_(),pt("loading",!0),requestAnimationFrame(ud)}catch(i){console.error(i),fn("loadText","3D \uD654\uBA74\uC744 \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 Chrome \uB610\uB294 Edge\uC5D0\uC11C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694. "+i.message)}}a_();})();
