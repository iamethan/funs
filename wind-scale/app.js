(()=>{var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Of=0,Ih=1,Bf=2;var qu=1,$c=2,vi=3,qi=0,In=1,on=2,Wi=0,qs=1,Io=2,Lh=3,Dh=4,kf=5,ss=100,zf=101,Hf=102,Vf=103,Gf=104,Wf=200,Xf=201,qf=202,Yf=203,bl=204,wl=205,Zf=206,$f=207,Kf=208,Jf=209,Qf=210,jf=211,tp=212,ep=213,np=214,Sl=0,Tl=1,Al=2,Ks=3,Rl=4,Cl=5,Pl=6,Il=7,Yu=0,ip=1,sp=2,Xi=0,rp=1,op=2,ap=3,Kc=4,lp=5,cp=6,hp=7;var Zu=300,Js=301,Qs=302,Ll=303,Dl=304,da=306,Ar=1e3,as=1001,Ul=1002,qn=1003,up=1004;var $r=1005;var Zn=1006,Ga=1007;var ls=1008;var bi=1009,$u=1010,Ku=1011,Rr=1012,Jc=1013,cs=1014,hi=1015,kr=1016,Qc=1017,jc=1018,js=1020,Ju=35902,Qu=1021,ju=1022,ii=1023,td=1024,ed=1025,Ys=1026,tr=1027,th=1028,eh=1029,nd=1030,nh=1031;var ih=1033,To=33776,Ao=33777,Ro=33778,Co=33779,Fl=35840,Nl=35841,Ol=35842,Bl=35843,kl=36196,zl=37492,Hl=37496,Vl=37808,Gl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,$l=37815,Kl=37816,Jl=37817,Ql=37818,jl=37819,tc=37820,ec=37821,Po=36492,nc=36494,ic=36495,id=36283,sc=36284,rc=36285,oc=36286;var Lo=2300,ac=2301,Wa=2302,Uh=2400,Fh=2401,Nh=2402;var dp=3200,fp=3201;var sd=0,pp=1,Gi="",Cn="srgb",or="srgb-linear",fa="linear",Oe="srgb";var Rs=7680;var Oh=519,mp=512,gp=513,xp=514,rd=515,_p=516,yp=517,vp=518,Mp=519,Bh=35044,oi=35048;var kh="300 es",Mi=2e3,Do=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Mr=Math.PI/180,Cr=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function xn(i,t,e){return Math.max(t,Math.min(e,i))}function sh(i,t){return(i%t+t)%t}function Ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bp(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function wp(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function Sp(i,t=1){return t-Math.abs(sh(i,t*2)-t)}function Tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ap(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cp(i,t){return i+Math.random()*(t-i)}function Pp(i){return i*(.5-Math.random())}function Ip(i){i!==void 0&&(zh=i);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lp(i){return i*Mr}function Dp(i){return i*Cr}function Up(i){return(i&i-1)===0&&i!==0}function Fp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var od={DEG2RAD:Mr,RAD2DEG:Cr,generateUUID:xs,clamp:xn,euclideanModulo:sh,mapLinear:Ep,inverseLerp:bp,lerp:Er,damp:wp,pingpong:Sp,smoothstep:Tp,smootherstep:Ap,randInt:Rp,randFloat:Cp,randFloatSpread:Pp,seededRandom:Ip,degToRad:Lp,radToDeg:Dp,isPowerOfTwo:Up,ceilPowerOfTwo:Fp,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Op,normalize:Un,denormalize:Gs},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],E=s[1],x=s[4],y=s[7],L=s[2],T=s[5],w=s[8];return r[0]=o*_+a*E+l*L,r[3]=o*m+a*x+l*T,r[6]=o*f+a*y+l*w,r[1]=c*_+h*E+u*L,r[4]=c*m+h*x+u*T,r[7]=c*f+h*y+u*w,r[2]=d*_+p*E+g*L,r[5]=d*m+p*x+g*T,r[8]=d*f+p*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new ge;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=Uo("canvas");return i.style.display="block",i}var Hh={};function yr(i){i in Hh||(Hh[i]=!0,console.warn(i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function zp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ae={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vh=[.64,.33,.3,.6,.15,.06],Gh=[.2126,.7152,.0722],Wh=[.3127,.329],Xh=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[or]:{primaries:Vh,whitePoint:Wh,transfer:fa,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:Gh,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:Vh,whitePoint:Wh,transfer:Oe,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:Gh,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var Cs,lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Uo("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gp=0,zn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=Zn,o=ls,a=ii,l=bi,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=xs(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Zu;zn.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,L=(f+1)/2,T=(h+d)/4,w=(u+_)/4,C=(g+m)/4;return x>y&&x>L?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=w/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=C/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=w/r,s=C/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var de=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*_,E=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let L=Math.sqrt(x),T=Math.atan2(L,f*E);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}let y=a*E;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ya.copy(this).projectOnVector(t),this.sub(Ya)}reflect(t){return this.sub(Ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new R,Yh=new de,Ti=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),Jr.subVectors(this.max,ur),Ps.subVectors(t.a,ur),Is.subVectors(t.b,ur),Ls.subVectors(t.c,ur),Oi.subVectors(Is,Ps),Bi.subVectors(Ls,Is),Ji.subVectors(Ps,Ls);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-Ji.z,Ji.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,Ji.z,0,-Ji.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-Ji.y,Ji.x,0];return!Za(e,Ps,Is,Ls,Jr)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,Ps,Is,Ls,Jr))?!1:(Qr.crossVectors(Oi,Bi),e=[Qr.x,Qr.y,Qr.z],Za(e,Ps,Is,Ls,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mi=[new R,new R,new R,new R,new R,new R,new R,new R],jn=new R,Kr=new Ti,Ps=new R,Is=new R,Ls=new R,Oi=new R,Bi=new R,Ji=new R,ur=new R,Jr=new R,Qr=new R,Qi=new R;function Za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wp=new Ti,dr=new R,$a=new R,Ai=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add($a)),this.expandByPoint(dr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new R,Ka=new R,jr=new R,ki=new R,Ja=new R,to=new R,Qa=new R,hs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ka.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(Ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=ki.dot(this.direction),l=-ki.dot(jr),c=ki.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ka).addScaledVector(jr,d),p}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){Ja.subVectors(e,t),to.subVectors(n,t),Qa.crossVectors(Ja,to);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let l=a*this.direction.dot(to.crossVectors(ki,to));if(l<0)return null;let c=a*this.direction.dot(Ja.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),zi.crossVectors(n,Wn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),zi.crossVectors(n,Wn)),zi.normalize(),eo.crossVectors(Wn,zi),s[0]=zi.x,s[4]=eo.x,s[8]=Wn.x,s[1]=zi.y,s[5]=eo.y,s[9]=Wn.y,s[2]=zi.z,s[6]=eo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],E=n[3],x=n[7],y=n[11],L=n[15],T=s[0],w=s[4],C=s[8],b=s[12],v=s[1],I=s[5],q=s[9],O=s[13],D=s[2],X=s[6],B=s[10],J=s[14],F=s[3],it=s[7],$=s[11],K=s[15];return r[0]=o*T+a*v+l*D+c*F,r[4]=o*w+a*I+l*X+c*it,r[8]=o*C+a*q+l*B+c*$,r[12]=o*b+a*O+l*J+c*K,r[1]=h*T+u*v+d*D+p*F,r[5]=h*w+u*I+d*X+p*it,r[9]=h*C+u*q+d*B+p*$,r[13]=h*b+u*O+d*J+p*K,r[2]=g*T+_*v+m*D+f*F,r[6]=g*w+_*I+m*X+f*it,r[10]=g*C+_*q+m*B+f*$,r[14]=g*b+_*O+m*J+f*K,r[3]=E*T+x*v+y*D+L*F,r[7]=E*w+x*I+y*X+L*it,r[11]=E*C+x*q+y*B+L*$,r[15]=E*b+x*O+y*J+L*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+_*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],E=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,x=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,y=h*_*c-g*u*c+g*a*p-o*_*p-h*a*f+o*u*f,L=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=e*E+n*x+s*y+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=E*w,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*w,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*f+n*l*f)*w,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*w,t[4]=x*w,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*w,t[8]=y*w,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*w,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*w,t[12]=L*w,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,E=l*c,x=l*h,y=l*u,L=n.x,T=n.y,w=n.z;return s[0]=(1-(_+f))*L,s[1]=(p+y)*L,s[2]=(g-x)*L,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(d+f))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+x)*w,s[9]=(m-E)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===Mi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Do)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,p=(n+s)*h,g,_;if(a===Mi)g=(o+r)*u,_=-2*u;else if(a===Do)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new R,ti=new re,Xp=new R(0,0,0),qp=new R(1,1,1),zi=new R,eo=new R,Wn=new R,Zh=new re,$h=new de,nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,Kh=new R,Us=new de,xi=new re,no=new R,fr=new R,Zp=new R,$p=new de,Jh=new R(1,0,0),Qh=new R(0,1,0),jh=new R(0,0,1),tu={type:"added"},Kp={type:"removed"},Fs={type:"childadded",child:null},ja={type:"childremoved",child:null},Mn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new nn,n=new de,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ge}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(fr,no,this.up):xi.lookAt(no,fr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(xi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new R(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new R,_i=new R,tl=new R,yi=new R,Ns=new R,Os=new R,eu=new R,el=new R,nl=new R,il=new R,sl=new Be,rl=new Be,ol=new Be,rs=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),_i.subVectors(n,e),tl.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(_i),l=ei.dot(tl),c=_i.dot(_i),h=_i.dot(tl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sl,r.x),o.addScaledVector(rl,r.y),o.addScaledVector(ol,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),_i.subVectors(t,e),ei.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ei.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Os.subVectors(r,n),el.subVectors(t,n);let l=Ns.dot(el),c=Os.dot(el);if(l<=0&&c<=0)return e.copy(n);nl.subVectors(t,s);let h=Ns.dot(nl),u=Os.dot(nl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);il.subVectors(t,r);let p=Ns.dot(il),g=Os.dot(il);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return eu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(eu,a);let f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ns,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},io={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=sh(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ae.fromWorkingColorSpace(Rn.copy(this),t),Math.round(xn(Rn.r*255,0,255))*65536+Math.round(xn(Rn.g*255,0,255))*256+Math.round(xn(Rn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Cn){Ae.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(io);let n=Er(Hi.h,io.h,e),s=Er(Hi.s,io.s,e),r=Er(Hi.l,io.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Wt;Wt.NAMES=ld;var Jp=0,Ri=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=xs(),this.name="",this.blending=qs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=wl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==wl&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ui=class extends Ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new R,so=new Dt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bh&&(t.usage=this.usage),t}};var Bo=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ke=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qp=0,Yn=new re,ll=new Mn,Bs=new R,Xn=new Ti,pr=new Ti,gn=new R,$e=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?ko:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(Xn.min,pr.min),Xn.expandByPoint(gn),gn.addVectors(Xn.max,pr.max),Xn.expandByPoint(gn)):(Xn.expandByPoint(pr.min),Xn.expandByPoint(pr.max))}Xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),gn.add(Bs)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new R,l[C]=new R;let c=new R,h=new R,u=new R,d=new Dt,p=new Dt,g=new Dt,_=new R,m=new R;function f(C,b,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[v].add(_),l[C].add(m),l[b].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,b=E.length;C<b;++C){let v=E[C],I=v.start,q=v.count;for(let O=I,D=I+q;O<D;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new R,y=new R,L=new R,T=new R;function w(C){L.fromBufferAttribute(s,C),T.copy(L);let b=a[C];x.copy(b),x.sub(L.multiplyScalar(L.dot(b))).normalize(),y.crossVectors(T,b);let I=y.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,b=E.length;C<b;++C){let v=E[C],I=v.start,q=v.count;for(let O=I,D=I+q;O<D;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new re,ji=new hs,ro=new Ai,iu=new R,oo=new R,ao=new R,lo=new R,cl=new R,co=new R,su=new R,ho=new R,Nt=class extends Mn{constructor(t=new $e,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(cl.fromBufferAttribute(u,t),o?co.addScaledVector(cl,h):co.addScaledVector(cl.sub(e),h))}e.add(co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(ro.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ro,iu)===null||ji.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,L=x;y<L;y+=3){let T=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);s=uo(this,f,t,n,c,h,u,T,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let E=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=uo(this,o,t,n,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,L=x;y<L;y+=3){let T=y,w=y+1,C=y+2;s=uo(this,f,t,n,c,h,u,T,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let E=m,x=m+1,y=m+2;s=uo(this,o,t,n,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jp(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qi,a),l===null)return null;ho.copy(a),ho.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:i}}function uo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oo),i.getVertexPosition(l,ao),i.getVertexPosition(c,lo);let h=jp(i,t,e,n,oo,ao,lo,su);if(h){let u=new R;rs.getBarycoord(su,oo,ao,lo,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,l,c,u,new Dt)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,l,c,u,new Dt)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};rs.getNormal(oo,ao,lo,d.normal),h.face=d,h.barycoord=u}return h}var ye=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function g(_,m,f,E,x,y,L,T,w,C,b){let v=y/w,I=L/C,q=y/2,O=L/2,D=T/2,X=w+1,B=C+1,J=0,F=0,it=new R;for(let $=0;$<B;$++){let K=$*I-O;for(let rt=0;rt<X;rt++){let U=rt*v-q;it[_]=U*E,it[m]=K*x,it[f]=D,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[f]=T>0?1:-1,h.push(it.x,it.y,it.z),u.push(rt/w),u.push(1-$/C),J+=1}}for(let $=0;$<C;$++)for(let K=0;K<w;K++){let rt=d+K+X*$,U=d+K+X*($+1),j=d+(K+1)+X*($+1),ht=d+(K+1)+X*$;l.push(rt,U,ht),l.push(U,j,ht),F+=6}a.addGroup(p,F,b),p+=F,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var em={clone:er,merge:Fn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new R,ru=new Dt,ou=new Dt,Pn=class extends zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,zs=1,uc=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(ks,zs,t,e);s.layers=this.layers,this.add(s);let r=new Pn(ks,zs,t,e);r.layers=this.layers,this.add(r);let o=new Pn(ks,zs,t,e);o.layers=this.layers,this.add(o);let a=new Pn(ks,zs,t,e);a.layers=this.layers,this.add(a);let l=new Pn(ks,zs,t,e);l.layers=this.layers,this.add(l);let c=new Pn(ks,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ho=class extends zn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Wi});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=Zn),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hl=new R,sm=new R,rm=new ge,ni=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rm.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Ai,fo=new R,Pr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],E=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+o,d+h,m+g,y+E).normalize(),n[3].setComponents(l-o,d-h,m-g,y-E).normalize(),n[4].setComponents(l-a,d-u,m-_,y-x).normalize(),e===Mi)n[5].setComponents(l+a,d+u,m+_,y+x).normalize();else if(e===Do)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function om(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qe=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let E=f*d-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-E,0),_.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){let x=E+c*f,y=E+c*(f+1),L=E+1+c*(f+1),T=E+1+c*f;p.push(x,y,T),p.push(y,L,T)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,o0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:dm,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:_m,bsdfs:ym,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Sm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Nm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:km,envmap_common_pars_fragment:zm,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:jm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:$m,lights_lambert_fragment:Km,lights_lambert_pars_fragment:Jm,lights_pars_begin:Qm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:o0,lights_fragment_maps:a0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:d0,map_fragment:f0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:_0,morphinstance_vertex:y0,morphcolor_vertex:v0,morphnormal_vertex:M0,morphtarget_pars_vertex:E0,morphtarget_vertex:b0,normal_fragment_begin:w0,normal_fragment_maps:S0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:N0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:Z0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:j0,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:_g,linedashed_frag:yg,meshbasic_vert:vg,meshbasic_frag:Mg,meshlambert_vert:Eg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Sg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ug,points_frag:Fg,shadow_vert:Ng,shadow_frag:Og,sprite_vert:Bg,sprite_frag:kg},Ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ci={basic:{uniforms:Fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Fn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Fn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Fn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Fn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Fn([Ht.points,Ht.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Fn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Fn([Ht.common,Ht.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Fn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Fn([Ht.sprite,Ht.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Fn([Ht.common,Ht.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Fn([Ht.lights,Ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ci.physical={uniforms:Fn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var po={r:0,b:0,g:0},es=new nn,zg=new re;function Hg(i,t,e,n,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function _(E){let x=!1,y=g(E);y===null?f(a,l):y&&y.isColor&&(f(y,1),x=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===da)?(h===void 0&&(h=new Nt(new ye(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:er(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),es.copy(x.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(es)),h.material.toneMapped=Ae.getTransfer(y.colorSpace)!==Oe,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Nt(new qe(2,2),new ln({name:"BackgroundMaterial",uniforms:er(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(y.colorSpace)!==Oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,x){E.getRGB(po,cd(i)),n.buffers.color.setClear(po.r,po.g,po.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(a,l)},render:_,addToRenderList:m}}function Vg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,I,q,O,D){let X=!1,B=u(O,q,I);r!==B&&(r=B,c(r.object)),X=p(v,O,q,D),X&&g(v,O,q,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(v,I,q,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,q){let O=q.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let X=D[I.id];X===void 0&&(X={},D[I.id]=X);let B=X[O];return B===void 0&&(B=d(l()),X[O]=B),B}function d(v){let I=[],q=[],O=[];for(let D=0;D<e;D++)I[D]=0,q[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,I,q,O){let D=r.attributes,X=I.attributes,B=0,J=q.getAttributes();for(let F in J)if(J[F].location>=0){let $=D[F],K=X[F];if(K===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function g(v,I,q,O){let D={},X=I.attributes,B=0,J=q.getAttributes();for(let F in J)if(J[F].location>=0){let $=X[F];$===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&($=v.instanceColor));let K={};K.attribute=$,$&&$.data&&(K.data=$.data),D[F]=K,B++}r.attributes=D,r.attributesNum=B,r.index=O}function _(){let v=r.newAttributes;for(let I=0,q=v.length;I<q;I++)v[I]=0}function m(v){f(v,0)}function f(v,I){let q=r.newAttributes,O=r.enabledAttributes,D=r.attributeDivisors;q[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),D[v]!==I&&(i.vertexAttribDivisor(v,I),D[v]=I)}function E(){let v=r.newAttributes,I=r.enabledAttributes;for(let q=0,O=I.length;q<O;q++)I[q]!==v[q]&&(i.disableVertexAttribArray(q),I[q]=0)}function x(v,I,q,O,D,X,B){B===!0?i.vertexAttribIPointer(v,I,q,D,X):i.vertexAttribPointer(v,I,q,O,D,X)}function y(v,I,q,O){_();let D=O.attributes,X=q.getAttributes(),B=I.defaultAttributeValues;for(let J in X){let F=X[J];if(F.location>=0){let it=D[J];if(it===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let $=it.normalized,K=it.itemSize,rt=t.get(it);if(rt===void 0)continue;let U=rt.buffer,j=rt.type,ht=rt.bytesPerElement,pt=j===i.INT||j===i.UNSIGNED_INT||it.gpuType===Jc;if(it.isInterleavedBufferAttribute){let mt=it.data,Bt=mt.stride,Yt=it.offset;if(mt.isInstancedInterleavedBuffer){for(let Tt=0;Tt<F.locationSize;Tt++)f(F.location+Tt,mt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)m(F.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Tt=0;Tt<F.locationSize;Tt++)x(F.location+Tt,K/F.locationSize,j,$,Bt*ht,(Yt+K/F.locationSize*Tt)*ht,pt)}else{if(it.isInstancedBufferAttribute){for(let mt=0;mt<F.locationSize;mt++)f(F.location+mt,it.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let mt=0;mt<F.locationSize;mt++)x(F.location+mt,K/F.locationSize,j,$,K*ht,K/F.locationSize*mt*ht,pt)}}else if(B!==void 0){let $=B[J];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}E()}function L(){C();for(let v in n){let I=n[v];for(let q in I){let O=I[q];for(let D in O)h(O[D].object),delete O[D];delete I[q]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let q in I){let O=I[q];for(let D in O)h(O[D].object),delete O[D];delete I[q]}delete n[v.id]}function w(v){for(let I in n){let q=n[I];if(q[v.id]===void 0)continue;let O=q[v.id];for(let D in O)h(O[D].object),delete O[D];delete q[v.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Gg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ii&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==bi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==hi&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:L,maxSamples:T}}function Xg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,x=E*4,y=f.clippingState||null;l.value=y,y=h(g,d,x,p);for(let L=0;L!==x;++L)y[L]=e[L];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qg(i){let t=new WeakMap;function e(o,a){return a===Ll?o.mapping=Js:a===Dl&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vo=class extends zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,au=[.125,.215,.35,.446,.526,.582],os=20,ul=new Vo,lu=new Wt,dl=null,fl=0,pl=0,ml=!1,is=(1+Math.sqrt(5))/2,Hs=1/is,cu=[new R(-is,Hs,0),new R(is,Hs,0),new R(-Hs,0,is),new R(Hs,0,is),new R(0,is,-Hs),new R(0,is,Hs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Go=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:kr,format:ii,colorSpace:or,depthBuffer:!1},s=hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=Zg(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,ul)}_sceneToCubeUV(t,e,n,s){let a=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(lu),h.toneMapping=Xi,h.autoClear=!1;let p=new ui({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new Nt(new ye,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(lu),_=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):E===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let x=this._cubeSize;mo(s,E*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Js||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Nt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let f=[],E=0;for(let w=0;w<os;++w){let C=w/_,b=Math.exp(-C*C/2);f.push(b),w===0?E+=b:w<m&&(E+=2*b)}for(let w=0;w<f.length;w++)f[w]=f[w]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let y=this._sizeLods[s],L=3*y*(s>x-Ws?s-x+Ws:0),T=4*(this._cubeSize-y);mo(e,L,T,3*y,2*y),l.setRenderTarget(e),l.render(u,ul)}};function Yg(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+au.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ws?l=au[o-i+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*p),x=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let T=0;T<p;T++){let w=T%3*2/3-1,C=T>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];E.set(b,_*g*T),x.set(d,m*g*T);let v=[T,T,T,T,T,T];y.set(v,f*g*T)}let L=new $e;L.setAttribute("position",new Ie(E,_)),L.setAttribute("uv",new Ie(x,m)),L.setAttribute("faceIndex",new Ie(y,f)),t.push(L),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hu(i,t,e){let n=new Si(i,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zg(i,t,e){let n=new Float32Array(os),s=new R(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function uu(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function du(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function $g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Dl,h=l===Js||l===Qs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Go(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Go(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let E=p.array;_=p.version;for(let x=0,y=E.length;x<y;x+=3){let L=E[x+0],T=E[x+1],w=E[x+2];d.push(L,T,T,w,w,L)}}else if(g!==void 0){let E=g.array;_=g.version;for(let x=0,y=E.length/3-1;x<y;x+=3){let L=x+0,T=x+1,w=x+2;d.push(L,T,T,w,w,L)}}else return;let m=new(ad(d)?ko:Bo)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*_[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*L*4*u),w=new No(T,y,L,u);w.type=hi,w.needsUpdate=!0;let C=x*4;for(let v=0;v<u;v++){let I=m[v],q=f[v],O=E[v],D=y*L*4*v;for(let X=0;X<I.count;X++){let B=X*C;p===!0&&(s.fromBufferAttribute(I,X),T[D+B+0]=s.x,T[D+B+1]=s.y,T[D+B+2]=s.z,T[D+B+3]=0),g===!0&&(s.fromBufferAttribute(q,X),T[D+B+4]=s.x,T[D+B+5]=s.y,T[D+B+6]=s.z,T[D+B+7]=0),_===!0&&(s.fromBufferAttribute(O,X),T[D+B+8]=s.x,T[D+B+9]=s.y,T[D+B+10]=s.z,T[D+B+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Dt(y,L)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ex(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Wo=class extends zn{constructor(t,e,n,s,r,o,a,l,c,h=Ys){if(h!==Ys&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=cs),n===void 0&&h===tr&&(n=js),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new zn,fu=new Wo(1,1),dd=new No,fd=new hc,pd=new Ho,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),_u=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pa(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),fn(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),fn(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),fn(e,n)}}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=rd,r=fu):r=ud,e.setTexture2D(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fd,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pd,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dd,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}function Ex(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function wx(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Sx(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ax(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rx(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Px(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function Lx(i,t){i.uniform4iv(this.addr,t)}function Dx(i,t){i.uniform1uiv(this.addr,t)}function Ux(i,t){i.uniform2uiv(this.addr,t)}function Fx(i,t){i.uniform3uiv(this.addr,t)}function Nx(i,t){i.uniform4uiv(this.addr,t)}function Ox(i,t,e){let n=this.cache,s=t.length,r=pa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ud,r[o])}function Bx(i,t,e){let n=this.cache,s=t.length,r=pa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fd,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=pa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pd,r[o])}function zx(i,t,e){let n=this.cache,s=t.length,r=pa(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dd,r[o])}function Hx(i){switch(i){case 5126:return Ex;case 35664:return bx;case 35665:return wx;case 35666:return Sx;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Ux;case 36295:return Fx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function yu(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),o=gl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yu(e,c===void 0?new fc(a,i,t):new pc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new mc(a),yu(e,u)),e=u}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Vx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Wx=0;function Xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mu=new ge;function qx(i){Ae._getMatrix(Mu,Ae.workingColorSpace,i);let t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xx(i.getShaderSource(t),o)}else return s}function Yx(i,t){let e=qx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zx(i,t){let e;switch(t){case rp:e="Linear";break;case op:e="Reinhard";break;case ap:e="Cineon";break;case Kc:e="ACESFilmic";break;case cp:e="AgX";break;case hp:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var go=new R;function $x(){Ae.getLuminanceCoefficients(go);let i=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vr(i){return i!==""}function bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(jx,e_)}var t_=new Map;function e_(i,t){let e=xe[t];if(e===void 0){let n=t_.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(n_,i_)}function i_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function s_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function r_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Qs:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function a_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yu:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function l_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=s_(e),c=r_(e),h=o_(e),u=a_(e),d=l_(e),p=Kx(e),g=Jx(r),_=s.createProgram(),m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),f.length>0&&(f+=`
`)):(m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),f=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),$x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=gc(o),o=bu(o,e),o=wu(o,e),a=gc(a),a=bu(a,e),a=wu(a,e),o=Su(o),a=Su(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=E+m+o,y=E+f+a,L=vu(s,s.VERTEX_SHADER,x),T=vu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(L).trim(),D=s.getShaderInfoLog(T).trim(),X=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,T);else{let J=Eu(s,L,"vertex"),F=Eu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+J+`
`+F)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(O===""||D==="")&&(B=!1);B&&(I.diagnostics={runnable:X,programLog:q,vertexShader:{log:O,prefix:m},fragmentShader:{log:D,prefix:f}})}s.deleteShader(L),s.deleteShader(T),C=new $s(s,_),b=Qx(s,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Gx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=T,this}var h_=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _c(t),e.set(t,n)),n}},_c=class{constructor(t){this.id=h_++,this.code=t,this.usedTimes=0}};function u_(i,t,e,n,s,r,o){let a=new Oo,l=new xc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,I,q,O){let D=q.fog,X=O.geometry,B=b.isMeshStandardMaterial?q.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),F=J&&J.mapping===da?J.image.height:null,it=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let $=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,K=$!==void 0?$.length:0,rt=0;X.morphAttributes.position!==void 0&&(rt=1),X.morphAttributes.normal!==void 0&&(rt=2),X.morphAttributes.color!==void 0&&(rt=3);let U,j,ht,pt;if(it){let Ut=ci[it];U=Ut.vertexShader,j=Ut.fragmentShader}else U=b.vertexShader,j=b.fragmentShader,l.update(b),ht=l.getVertexShaderID(b),pt=l.getFragmentShaderID(b);let mt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Yt=O.isInstancedMesh===!0,Tt=O.isBatchedMesh===!0,Xt=!!b.map,G=!!b.matcap,H=!!J,P=!!b.aoMap,wt=!!b.lightMap,ft=!!b.bumpMap,At=!!b.normalMap,gt=!!b.displacementMap,qt=!!b.emissiveMap,Et=!!b.metalnessMap,S=!!b.roughnessMap,M=b.anisotropy>0,z=b.clearcoat>0,et=b.dispersion>0,ct=b.iridescence>0,nt=b.sheen>0,Lt=b.transmission>0,yt=M&&!!b.anisotropyMap,tt=z&&!!b.clearcoatMap,Ct=z&&!!b.clearcoatNormalMap,dt=z&&!!b.clearcoatRoughnessMap,St=ct&&!!b.iridescenceMap,lt=ct&&!!b.iridescenceThicknessMap,xt=nt&&!!b.sheenColorMap,vt=nt&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,kt=!!b.specularColorMap,se=!!b.specularIntensityMap,V=Lt&&!!b.transmissionMap,_t=Lt&&!!b.thicknessMap,W=!!b.gradientMap,Q=!!b.alphaMap,Pt=b.alphaTest>0,Ot=!!b.alphaHash,k=!!b.extensions,st=Xi;b.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(st=i.toneMapping);let ut={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:U,fragmentShader:j,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&O._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&O.instanceColor!==null,instancingMorph:Yt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:or,alphaToCoverage:!!b.alphaToCoverage,map:Xt,matcap:G,envMap:H,envMapMode:H&&J.mapping,envMapCubeUVHeight:F,aoMap:P,lightMap:wt,bumpMap:ft,normalMap:At,displacementMap:d&&gt,emissiveMap:qt,normalMapObjectSpace:At&&b.normalMapType===pp,normalMapTangentSpace:At&&b.normalMapType===sd,metalnessMap:Et,roughnessMap:S,anisotropy:M,anisotropyMap:yt,clearcoat:z,clearcoatMap:tt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:dt,dispersion:et,iridescence:ct,iridescenceMap:St,iridescenceThicknessMap:lt,sheen:nt,sheenColorMap:xt,sheenRoughnessMap:vt,specularMap:Zt,specularColorMap:kt,specularIntensityMap:se,transmission:Lt,transmissionMap:V,thicknessMap:_t,gradientMap:W,opaque:b.transparent===!1&&b.blending===qs&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:Pt,alphaHash:Ot,combine:b.combine,mapUv:Xt&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:wt&&_(b.lightMap.channel),bumpMapUv:ft&&_(b.bumpMap.channel),normalMapUv:At&&_(b.normalMap.channel),displacementMapUv:gt&&_(b.displacementMap.channel),emissiveMapUv:qt&&_(b.emissiveMap.channel),metalnessMapUv:Et&&_(b.metalnessMap.channel),roughnessMapUv:S&&_(b.roughnessMap.channel),anisotropyMapUv:yt&&_(b.anisotropyMap.channel),clearcoatMapUv:tt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Zt&&_(b.specularMap.channel),specularColorMapUv:kt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:V&&_(b.transmissionMap.channel),thicknessMapUv:_t&&_(b.thicknessMap.channel),alphaMapUv:Q&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(At||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Xt||Q),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:rt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Xt&&b.map.isVideoTexture===!0&&Ae.getTransfer(b.map.colorSpace)===Oe,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(b.emissiveMap.colorSpace)===Oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===on,flipSided:b.side===In,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:k&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&b.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)v.push(I),v.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(E(v,b),x(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function x(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=g[b.type],I;if(v){let q=ci[v];I=em.clone(q.uniforms)}else I=b.uniforms;return I}function L(b,v){let I;for(let q=0,O=h.length;q<O;q++){let D=h[q];if(D.cacheKey===v){I=D,++I.usedTimes;break}}return I===void 0&&(I=new c_(i,v,b,r),h.push(I)),I}function T(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:L,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:C}}function d_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||f_),n.length>1&&n.sort(d||Au),s.length>1&&s.sort(d||Au)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function p_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ru,i.set(n,[o])):s>=r.length?(o=new Ru,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Wt};break;case"SpotLight":e={position:new R,direction:new R,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function g_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x_=0;function __(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y_(i){let t=new m_,e=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new re,o=new re;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,E=0,x=0,y=0,L=0,T=0,w=0;c.sort(__);for(let b=0,v=c.length;b<v;b++){let I=c[b],q=I.color,O=I.intensity,D=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=q.r*O,u+=q.g*O,d+=q.b*O;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],O);w++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=B,p++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(q).multiplyScalar(O),B.distance=D,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[_]=B;let J=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,J.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=X,y++}_++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(q).multiplyScalar(O),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let J=I.shadow,F=e.get(I);F.shadowIntensity=J.intensity,F.shadowBias=J.bias,F.shadowNormalBias=J.normalBias,F.shadowRadius=J.radius,F.shadowMapSize=J.mapSize,F.shadowCameraNear=J.camera.near,F.shadowCameraFar=J.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(O),B.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[f]=B,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==E||C.numPointShadows!==x||C.numSpotShadows!==y||C.numSpotMaps!==L||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=E,C.numPointShadows=x,C.numSpotShadows=y,C.numSpotMaps=L,C.numLightProbes=w,n.version=x_++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let x=c[f];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Cu(i){let t=new y_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function v_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cu(i),t.set(s,[a])):r>=o.length?(a=new Cu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yc=class extends Ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends Ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function b_(i,t,e){let n=new Pr,s=new Dt,r=new Dt,o=new Be,a=new yc({depthPacking:fp}),l=new vc,c={},h=e.maxTextureSize,u={[qi]:In,[In]:qi,[on]:on},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:M_,fragmentShader:E_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let f=this.type;this.render=function(T,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Wi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let O=f!==vi&&this.type===vi,D=f===vi&&this.type!==vi;for(let X=0,B=T.length;X<B;X++){let J=T[X],F=J.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let it=F.getFrameExtents();if(s.multiply(it),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,F.mapSize.y=r.y)),F.map===null||O===!0||D===!0){let K=this.type!==vi?{minFilter:qn,magFilter:qn}:{};F.map!==null&&F.map.dispose(),F.map=new Si(s.x,s.y,K),F.map.texture.name=J.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let $=F.getViewportCount();for(let K=0;K<$;K++){let rt=F.getViewport(K);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),q.viewport(o),F.updateMatrices(J,K),n=F.getFrustum(),y(w,C,F.camera,J,this.type)}F.isPointLightShadow!==!0&&this.type===vi&&E(F,C),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,I)};function E(T,w){let C=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,C,p,_,null)}function x(T,w,C,b){let v=null,I=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let q=v.uuid,O=w.uuid,D=c[q];D===void 0&&(D={},c[q]=D);let X=D[O];X===void 0&&(X=v.clone(),D[O]=X,w.addEventListener("dispose",L)),v=X}if(v.visible=w.visible,v.wireframe=w.wireframe,b===vi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=C}return v}function y(T,w,C,b,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===vi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let O=t.update(T),D=T.material;if(Array.isArray(D)){let X=O.groups;for(let B=0,J=X.length;B<J;B++){let F=X[B],it=D[F.materialIndex];if(it&&it.visible){let $=x(T,it,b,v);T.onBeforeShadow(i,T,w,C,O,$,F),i.renderBufferDirect(C,null,O,$,T,F),T.onAfterShadow(i,T,w,C,O,$,F)}}}else if(D.visible){let X=x(T,D,b,v);T.onBeforeShadow(i,T,w,C,O,X,null),i.renderBufferDirect(C,null,O,X,T,null),T.onAfterShadow(i,T,w,C,O,X,null)}}let q=T.children;for(let O=0,D=q.length;O<D;O++)y(q[O],w,C,b,v)}function L(T){T.target.removeEventListener("dispose",L);for(let C in c){let b=c[C],v=T.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var w_={[Sl]:Tl,[Al]:Pl,[Rl]:Il,[Ks]:Cl,[Tl]:Sl,[Pl]:Al,[Il]:Rl,[Cl]:Ks};function S_(i,t){function e(){let V=!1,_t=new Be,W=null,Q=new Be(0,0,0,0);return{setMask:function(Pt){W!==Pt&&!V&&(i.colorMask(Pt,Pt,Pt,Pt),W=Pt)},setLocked:function(Pt){V=Pt},setClear:function(Pt,Ot,k,st,ut){ut===!0&&(Pt*=st,Ot*=st,k*=st),_t.set(Pt,Ot,k,st),Q.equals(_t)===!1&&(i.clearColor(Pt,Ot,k,st),Q.copy(_t))},reset:function(){V=!1,W=null,Q.set(-1,0,0,0)}}}function n(){let V=!1,_t=!1,W=null,Q=null,Pt=null;return{setReversed:function(Ot){if(_t!==Ot){let k=t.get("EXT_clip_control");_t?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT);let st=Pt;Pt=null,this.setClear(st)}_t=Ot},getReversed:function(){return _t},setTest:function(Ot){Ot?mt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Ot){W!==Ot&&!V&&(i.depthMask(Ot),W=Ot)},setFunc:function(Ot){if(_t&&(Ot=w_[Ot]),Q!==Ot){switch(Ot){case Sl:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=Ot}},setLocked:function(Ot){V=Ot},setClear:function(Ot){Pt!==Ot&&(_t&&(Ot=1-Ot),i.clearDepth(Ot),Pt=Ot)},reset:function(){V=!1,W=null,Q=null,Pt=null,_t=!1}}}function s(){let V=!1,_t=null,W=null,Q=null,Pt=null,Ot=null,k=null,st=null,ut=null;return{setTest:function(Ut){V||(Ut?mt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Ut){_t!==Ut&&!V&&(i.stencilMask(Ut),_t=Ut)},setFunc:function(Ut,te,ae){(W!==Ut||Q!==te||Pt!==ae)&&(i.stencilFunc(Ut,te,ae),W=Ut,Q=te,Pt=ae)},setOp:function(Ut,te,ae){(Ot!==Ut||k!==te||st!==ae)&&(i.stencilOp(Ut,te,ae),Ot=Ut,k=te,st=ae)},setLocked:function(Ut){V=Ut},setClear:function(Ut){ut!==Ut&&(i.clearStencil(Ut),ut=Ut)},reset:function(){V=!1,_t=null,W=null,Q=null,Pt=null,Ot=null,k=null,st=null,ut=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,x=null,y=null,L=null,T=null,w=new Wt(0,0,0),C=0,b=!1,v=null,I=null,q=null,O=null,D=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=J>=1):F.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=J>=2);let it=null,$={},K=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),U=new Be().fromArray(K),j=new Be().fromArray(rt);function ht(V,_t,W,Q){let Pt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(V,Ot),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<W;k++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(_t+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Ot}let pt={};pt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(Ks),ft(!1),At(Ih),mt(i.CULL_FACE),P(Wi);function mt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Bt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Yt(V,_t){return u[V]!==_t?(i.bindFramebuffer(V,_t),u[V]=_t,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Tt(V,_t){let W=p,Q=!1;if(V){W=d.get(_t),W===void 0&&(W=[],d.set(_t,W));let Pt=V.textures;if(W.length!==Pt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,k=Pt.length;Ot<k;Ot++)W[Ot]=i.COLOR_ATTACHMENT0+Ot;W.length=Pt.length,Q=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Q=!0);Q&&i.drawBuffers(W)}function Xt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let G={[ss]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};G[Vf]=i.MIN,G[Gf]=i.MAX;let H={[Wf]:i.ZERO,[Xf]:i.ONE,[qf]:i.SRC_COLOR,[bl]:i.SRC_ALPHA,[Qf]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[wl]:i.ONE_MINUS_SRC_ALPHA,[Jf]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[jf]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function P(V,_t,W,Q,Pt,Ot,k,st,ut,Ut){if(V===Wi){_===!0&&(Bt(i.BLEND),_=!1);return}if(_===!1&&(mt(i.BLEND),_=!0),V!==kf){if(V!==m||Ut!==b){if((f!==ss||y!==ss)&&(i.blendEquation(i.FUNC_ADD),f=ss,y=ss),Ut)switch(V){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,x=null,L=null,T=null,w.set(0,0,0),C=0,m=V,b=Ut}return}Pt=Pt||_t,Ot=Ot||W,k=k||Q,(_t!==f||Pt!==y)&&(i.blendEquationSeparate(G[_t],G[Pt]),f=_t,y=Pt),(W!==E||Q!==x||Ot!==L||k!==T)&&(i.blendFuncSeparate(H[W],H[Q],H[Ot],H[k]),E=W,x=Q,L=Ot,T=k),(st.equals(w)===!1||ut!==C)&&(i.blendColor(st.r,st.g,st.b,ut),w.copy(st),C=ut),m=V,b=!1}function wt(V,_t){V.side===on?Bt(i.CULL_FACE):mt(i.CULL_FACE);let W=V.side===In;_t&&(W=!W),ft(W),V.blending===qs&&V.transparent===!1?P(Wi):P(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Q=V.stencilWrite;a.setTest(Q),Q&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),qt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function At(V){V!==Of?(mt(i.CULL_FACE),V!==I&&(V===Ih?i.cullFace(i.BACK):V===Bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),I=V}function gt(V){V!==q&&(B&&i.lineWidth(V),q=V)}function qt(V,_t,W){V?(mt(i.POLYGON_OFFSET_FILL),(O!==_t||D!==W)&&(i.polygonOffset(_t,W),O=_t,D=W)):Bt(i.POLYGON_OFFSET_FILL)}function Et(V){V?mt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function S(V){V===void 0&&(V=i.TEXTURE0+X-1),it!==V&&(i.activeTexture(V),it=V)}function M(V,_t,W){W===void 0&&(it===null?W=i.TEXTURE0+X-1:W=it);let Q=$[W];Q===void 0&&(Q={type:void 0,texture:void 0},$[W]=Q),(Q.type!==V||Q.texture!==_t)&&(it!==W&&(i.activeTexture(W),it=W),i.bindTexture(V,_t||pt[V]),Q.type=V,Q.texture=_t)}function z(){let V=$[it];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(V){U.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),U.copy(V))}function vt(V){j.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),j.copy(V))}function Zt(V,_t){let W=c.get(_t);W===void 0&&(W=new WeakMap,c.set(_t,W));let Q=W.get(V);Q===void 0&&(Q=i.getUniformBlockIndex(_t,V.name),W.set(V,Q))}function kt(V,_t){let Q=c.get(_t).get(V);l.get(_t)!==Q&&(i.uniformBlockBinding(_t,Q,V.__bindingPointIndex),l.set(_t,Q))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,$={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,x=null,y=null,L=null,T=null,w=new Wt(0,0,0),C=0,b=!1,v=null,I=null,q=null,O=null,D=null,U.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Bt,bindFramebuffer:Yt,drawBuffers:Tt,useProgram:Xt,setBlending:P,setMaterial:wt,setFlipSided:ft,setCullFace:At,setLineWidth:gt,setPolygonOffset:qt,setScissorTest:Et,activeTexture:S,bindTexture:M,unbindTexture:z,compressedTexImage2D:et,compressedTexImage3D:ct,texImage2D:St,texImage3D:lt,updateUBOMapping:Zt,uniformBlockBinding:kt,texStorage2D:Ct,texStorage3D:dt,texSubImage2D:nt,texSubImage3D:Lt,compressedTexSubImage2D:yt,compressedTexSubImage3D:tt,scissor:xt,viewport:vt,reset:se}}function Pu(i,t,e,n){let s=T_(n);switch(e){case Qu:return i*t;case td:return i*t;case ed:return i*t*2;case th:return i*t/s.components*s.byteLength;case eh:return i*t/s.components*s.byteLength;case nd:return i*t*2/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case ju:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case ih:return i*t*4/s.components*s.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case kl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case id:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(i){switch(i){case bi:case $u:return{byteLength:1,components:1};case Rr:case Ku:case kr:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case cs:case Jc:case hi:return{byteLength:4,components:1};case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return p?new OffscreenCanvas(S,M):Uo("canvas")}function _(S,M,z){let et=1,ct=Et(S);if((ct.width>z||ct.height>z)&&(et=z/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let nt=Math.floor(et*ct.width),Lt=Math.floor(et*ct.height);u===void 0&&(u=g(nt,Lt));let yt=M?g(nt,Lt):u;return yt.width=nt,yt.height=Lt,yt.getContext("2d").drawImage(S,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Lt+")."),yt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(S,M,z,et,ct=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let nt=M;if(M===i.RED&&(z===i.FLOAT&&(nt=i.R32F),z===i.HALF_FLOAT&&(nt=i.R16F),z===i.UNSIGNED_BYTE&&(nt=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.R8UI),z===i.UNSIGNED_SHORT&&(nt=i.R16UI),z===i.UNSIGNED_INT&&(nt=i.R32UI),z===i.BYTE&&(nt=i.R8I),z===i.SHORT&&(nt=i.R16I),z===i.INT&&(nt=i.R32I)),M===i.RG&&(z===i.FLOAT&&(nt=i.RG32F),z===i.HALF_FLOAT&&(nt=i.RG16F),z===i.UNSIGNED_BYTE&&(nt=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),z===i.UNSIGNED_INT&&(nt=i.RG32UI),z===i.BYTE&&(nt=i.RG8I),z===i.SHORT&&(nt=i.RG16I),z===i.INT&&(nt=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),z===i.UNSIGNED_INT&&(nt=i.RGB32UI),z===i.BYTE&&(nt=i.RGB8I),z===i.SHORT&&(nt=i.RGB16I),z===i.INT&&(nt=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),z===i.BYTE&&(nt=i.RGBA8I),z===i.SHORT&&(nt=i.RGBA16I),z===i.INT&&(nt=i.RGBA32I)),M===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),M===i.RGBA){let Lt=ct?fa:Ae.getTransfer(et);z===i.FLOAT&&(nt=i.RGBA32F),z===i.HALF_FLOAT&&(nt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(nt=Lt===Oe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(S,M){let z;return S?M===null||M===cs||M===js?z=i.DEPTH24_STENCIL8:M===hi?z=i.DEPTH32F_STENCIL8:M===Rr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===cs||M===js?z=i.DEPTH_COMPONENT24:M===hi?z=i.DEPTH_COMPONENT32F:M===Rr&&(z=i.DEPTH_COMPONENT16),z}function L(S,M){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==qn&&S.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function T(S){let M=S.target;M.removeEventListener("dispose",T),C(M),M.isVideoTexture&&h.delete(M)}function w(S){let M=S.target;M.removeEventListener("dispose",w),v(M)}function C(S){let M=n.get(S);if(M.__webglInit===void 0)return;let z=S.source,et=d.get(z);if(et){let ct=et[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(S),Object.keys(et).length===0&&d.delete(z)}n.remove(S)}function b(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let z=S.source,et=d.get(z);delete et[M.__cacheKey],o.memory.textures--}function v(S){let M=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let ct=0;ct<M.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)i.deleteFramebuffer(M.__webglFramebuffer[et]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=S.textures;for(let et=0,ct=z.length;et<ct;et++){let nt=n.get(z[et]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(z[et])}n.remove(S)}let I=0;function q(){I=0}function O(){let S=I;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),I+=1,S}function D(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function X(S,M){let z=n.get(S);if(S.isVideoTexture&&gt(S),S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){let et=S.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,S,M);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function B(S,M){let z=n.get(S);if(S.version>0&&z.__version!==S.version){j(z,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function J(S,M){let z=n.get(S);if(S.version>0&&z.__version!==S.version){j(z,S,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function F(S,M){let z=n.get(S);if(S.version>0&&z.__version!==S.version){ht(z,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let it={[Ar]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},$={[qn]:i.NEAREST,[up]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},K={[mp]:i.NEVER,[Mp]:i.ALWAYS,[gp]:i.LESS,[rd]:i.LEQUAL,[xp]:i.EQUAL,[vp]:i.GEQUAL,[_p]:i.GREATER,[yp]:i.NOTEQUAL};function rt(S,M){if(M.type===hi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Zn||M.magFilter===Ga||M.magFilter===$r||M.magFilter===ls||M.minFilter===Zn||M.minFilter===Ga||M.minFilter===$r||M.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,it[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,it[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,it[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,K[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qn||M.minFilter!==$r&&M.minFilter!==ls||M.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function U(S,M){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",T));let et=M.source,ct=d.get(et);ct===void 0&&(ct={},d.set(et,ct));let nt=D(M);if(nt!==S.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ct[nt].usedTimes++;let Lt=ct[S.__cacheKey];Lt!==void 0&&(ct[S.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(M)),S.__cacheKey=nt,S.__webglTexture=ct[nt].texture}return z}function j(S,M,z){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let ct=U(S,M),nt=M.source;e.bindTexture(et,S.__webglTexture,i.TEXTURE0+z);let Lt=n.get(nt);if(nt.version!==Lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+z);let yt=Ae.getPrimaries(Ae.workingColorSpace),tt=M.colorSpace===Gi?null:Ae.getPrimaries(M.colorSpace),Ct=M.colorSpace===Gi||yt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let dt=_(M.image,!1,s.maxTextureSize);dt=qt(M,dt);let St=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),xt=x(M.internalFormat,St,lt,M.colorSpace,M.isVideoTexture);rt(et,M);let vt,Zt=M.mipmaps,kt=M.isVideoTexture!==!0,se=Lt.__version===void 0||ct===!0,V=nt.dataReady,_t=L(M,dt);if(M.isDepthTexture)xt=y(M.format===tr,M.type),se&&(kt?e.texStorage2D(i.TEXTURE_2D,1,xt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,xt,dt.width,dt.height,0,St,lt,null));else if(M.isDataTexture)if(Zt.length>0){kt&&se&&e.texStorage2D(i.TEXTURE_2D,_t,xt,Zt[0].width,Zt[0].height);for(let W=0,Q=Zt.length;W<Q;W++)vt=Zt[W],kt?V&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,St,lt,vt.data):e.texImage2D(i.TEXTURE_2D,W,xt,vt.width,vt.height,0,St,lt,vt.data);M.generateMipmaps=!1}else kt?(se&&e.texStorage2D(i.TEXTURE_2D,_t,xt,dt.width,dt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,St,lt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,dt.width,dt.height,0,St,lt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){kt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,xt,Zt[0].width,Zt[0].height,dt.depth);for(let W=0,Q=Zt.length;W<Q;W++)if(vt=Zt[W],M.format!==ii)if(St!==null)if(kt){if(V)if(M.layerUpdates.size>0){let Pt=Pu(vt.width,vt.height,M.format,M.type);for(let Ot of M.layerUpdates){let k=vt.data.subarray(Ot*Pt/vt.data.BYTES_PER_ELEMENT,(Ot+1)*Pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,Ot,vt.width,vt.height,1,St,k)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,dt.depth,St,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,xt,vt.width,vt.height,dt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,dt.depth,St,lt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,xt,vt.width,vt.height,dt.depth,0,St,lt,vt.data)}else{kt&&se&&e.texStorage2D(i.TEXTURE_2D,_t,xt,Zt[0].width,Zt[0].height);for(let W=0,Q=Zt.length;W<Q;W++)vt=Zt[W],M.format!==ii?St!==null?kt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,xt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?V&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,St,lt,vt.data):e.texImage2D(i.TEXTURE_2D,W,xt,vt.width,vt.height,0,St,lt,vt.data)}else if(M.isDataArrayTexture)if(kt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,xt,dt.width,dt.height,dt.depth),V)if(M.layerUpdates.size>0){let W=Pu(dt.width,dt.height,M.format,M.type);for(let Q of M.layerUpdates){let Pt=dt.data.subarray(Q*W/dt.data.BYTES_PER_ELEMENT,(Q+1)*W/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,dt.width,dt.height,1,St,lt,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,St,lt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,dt.width,dt.height,dt.depth,0,St,lt,dt.data);else if(M.isData3DTexture)kt?(se&&e.texStorage3D(i.TEXTURE_3D,_t,xt,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,St,lt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,dt.width,dt.height,dt.depth,0,St,lt,dt.data);else if(M.isFramebufferTexture){if(se)if(kt)e.texStorage2D(i.TEXTURE_2D,_t,xt,dt.width,dt.height);else{let W=dt.width,Q=dt.height;for(let Pt=0;Pt<_t;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,xt,W,Q,0,St,lt,null),W>>=1,Q>>=1}}else if(Zt.length>0){if(kt&&se){let W=Et(Zt[0]);e.texStorage2D(i.TEXTURE_2D,_t,xt,W.width,W.height)}for(let W=0,Q=Zt.length;W<Q;W++)vt=Zt[W],kt?V&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,St,lt,vt):e.texImage2D(i.TEXTURE_2D,W,xt,St,lt,vt);M.generateMipmaps=!1}else if(kt){if(se){let W=Et(dt);e.texStorage2D(i.TEXTURE_2D,_t,xt,W.width,W.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,lt,dt)}else e.texImage2D(i.TEXTURE_2D,0,xt,St,lt,dt);m(M)&&f(et),Lt.__version=nt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function ht(S,M,z){if(M.image.length!==6)return;let et=U(S,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);let nt=n.get(ct);if(ct.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let Lt=Ae.getPrimaries(Ae.workingColorSpace),yt=M.colorSpace===Gi?null:Ae.getPrimaries(M.colorSpace),tt=M.colorSpace===Gi||Lt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let Ct=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!Ct&&!dt?St[Q]=_(M.image[Q],!0,s.maxCubemapSize):St[Q]=dt?M.image[Q].image:M.image[Q],St[Q]=qt(M,St[Q]);let lt=St[0],xt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),Zt=x(M.internalFormat,xt,vt,M.colorSpace),kt=M.isVideoTexture!==!0,se=nt.__version===void 0||et===!0,V=ct.dataReady,_t=L(M,lt);rt(i.TEXTURE_CUBE_MAP,M);let W;if(Ct){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,lt.width,lt.height);for(let Q=0;Q<6;Q++){W=St[Q].mipmaps;for(let Pt=0;Pt<W.length;Pt++){let Ot=W[Pt];M.format!==ii?xt!==null?kt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Ot.width,Ot.height,xt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Ot.width,Ot.height,xt,vt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Zt,Ot.width,Ot.height,0,xt,vt,Ot.data)}}}else{if(W=M.mipmaps,kt&&se){W.length>0&&_t++;let Q=Et(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(dt){kt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,xt,vt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,St[Q].width,St[Q].height,0,xt,vt,St[Q].data);for(let Pt=0;Pt<W.length;Pt++){let k=W[Pt].image[Q].image;kt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,k.width,k.height,xt,vt,k.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Zt,k.width,k.height,0,xt,vt,k.data)}}else{kt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt,vt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,xt,vt,St[Q]);for(let Pt=0;Pt<W.length;Pt++){let Ot=W[Pt];kt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,xt,vt,Ot.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Zt,xt,vt,Ot.image[Q])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function pt(S,M,z,et,ct,nt){let Lt=r.convert(z.format,z.colorSpace),yt=r.convert(z.type),tt=x(z.internalFormat,Lt,yt,z.colorSpace),Ct=n.get(M),dt=n.get(z);if(dt.__renderTarget=M,!Ct.__hasExternalTextures){let St=Math.max(1,M.width>>nt),lt=Math.max(1,M.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,tt,St,lt,M.depth,0,Lt,yt,null):e.texImage2D(ct,nt,tt,St,lt,0,Lt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,ct,dt.__webglTexture,0,ft(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,ct,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(S,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer){let et=M.depthTexture,ct=et&&et.isDepthTexture?et.type:null,nt=y(M.stencilBuffer,ct),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=ft(M);At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,nt,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,S)}else{let et=M.textures;for(let ct=0;ct<et.length;ct++){let nt=et[ct],Lt=r.convert(nt.format,nt.colorSpace),yt=r.convert(nt.type),tt=x(nt.internalFormat,Lt,yt,nt.colorSpace),Ct=ft(M);z&&At(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,tt,M.width,M.height):At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,tt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,tt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(M.depthTexture);et.__renderTarget=M,(!et.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let ct=et.__webglTexture,nt=ft(M);if(M.depthTexture.format===Ys)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(M.depthTexture.format===tr)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Yt(S){let M=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let et=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=et}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Bt(M.__webglFramebuffer,S)}else if(z){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=i.createRenderbuffer(),mt(M.__webglDepthbuffer[et],S,!1);else{let ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),mt(M.__webglDepthbuffer,S,!1);else{let et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(S,M,z){let et=n.get(S);M!==void 0&&pt(et.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Yt(S)}function Xt(S){let M=S.texture,z=n.get(S),et=n.get(M);S.addEventListener("dispose",w);let ct=S.textures,nt=S.isWebGLCubeRenderTarget===!0,Lt=ct.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,o.memory.textures++),nt){z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[yt]=[];for(let tt=0;tt<M.mipmaps.length;tt++)z.__webglFramebuffer[yt][tt]=i.createFramebuffer()}else z.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let yt=0;yt<M.mipmaps.length;yt++)z.__webglFramebuffer[yt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let yt=0,tt=ct.length;yt<tt;yt++){let Ct=n.get(ct[yt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&At(S)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let yt=0;yt<ct.length;yt++){let tt=ct[yt];z.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[yt]);let Ct=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),St=x(tt.internalFormat,Ct,dt,tt.colorSpace,S.isXRRenderTarget===!0),lt=ft(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,St,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,z.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(z.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),rt(i.TEXTURE_CUBE_MAP,M);for(let yt=0;yt<6;yt++)if(M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)pt(z.__webglFramebuffer[yt][tt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,tt);else pt(z.__webglFramebuffer[yt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let yt=0,tt=ct.length;yt<tt;yt++){let Ct=ct[yt],dt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),rt(i.TEXTURE_2D,Ct),pt(z.__webglFramebuffer,S,Ct,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Ct)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(yt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,et.__webglTexture),rt(yt,M),M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)pt(z.__webglFramebuffer[tt],S,M,i.COLOR_ATTACHMENT0,yt,tt);else pt(z.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,yt,0);m(M)&&f(yt),e.unbindTexture()}S.depthBuffer&&Yt(S)}function G(S){let M=S.textures;for(let z=0,et=M.length;z<et;z++){let ct=M[z];if(m(ct)){let nt=E(S),Lt=n.get(ct).__webglTexture;e.bindTexture(nt,Lt),f(nt),e.unbindTexture()}}}let H=[],P=[];function wt(S){if(S.samples>0){if(At(S)===!1){let M=S.textures,z=S.width,et=S.height,ct=i.COLOR_BUFFER_BIT,nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(S),yt=M.length>1;if(yt)for(let tt=0;tt<M.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let tt=0;tt<M.length;tt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[tt]);let Ct=n.get(M[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,ct,i.NEAREST),l===!0&&(H.length=0,P.length=0,H.push(i.COLOR_ATTACHMENT0+tt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(H.push(nt),P.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let tt=0;tt<M.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[tt]);let Ct=n.get(M[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ft(S){return Math.min(s.maxSamples,S.samples)}function At(S){let M=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gt(S){let M=o.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function qt(S,M){let z=S.colorSpace,et=S.format,ct=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==or&&z!==Gi&&(Ae.getTransfer(z)===Oe?(et!==ii||ct!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function Et(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=q,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=F,this.rebindTextures=Tt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=At}function R_(i,t){function e(n,s=Gi){let r,o=Ae.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ju)return i.RGB;if(n===ii)return i.RGBA;if(n===td)return i.LUMINANCE;if(n===ed)return i.LUMINANCE_ALPHA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===eh)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Nl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===zl||n===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===zl)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Kl||n===Jl||n===Ql||n===jl||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===id||n===sc||n===rc||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Mc=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=new Ec,m=e.getContextAttributes(),f=null,E=null,x=[],y=[],L=new Dt,T=null,w=new Pn;w.viewport=new Be;let C=new Pn;C.viewport=new Be;let b=[w,C],v=new Mc,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=x[j];return ht===void 0&&(ht=new br,x[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=x[j];return ht===void 0&&(ht=new br,x[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=x[j];return ht===void 0&&(ht=new br,x[j]=ht),ht.getHandSpace()};function O(j){let ht=y.indexOf(j.inputSource);if(ht===-1)return;let pt=x[ht];pt!==void 0&&(pt.update(j.inputSource,j.frame,c||o),pt.dispatchEvent({type:j.type,data:j.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",X);for(let j=0;j<x.length;j++){let ht=y[j];ht!==null&&(y[j]=null,x[j].disconnect(ht))}I=null,q=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Si(p.framebufferWidth,p.framebufferHeight,{format:ii,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,pt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?tr:Ys,pt=m.stencil?js:cs);let Bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Si(d.textureWidth,d.textureHeight,{format:ii,type:bi,depthTexture:new Wo(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(j){for(let ht=0;ht<j.removed.length;ht++){let pt=j.removed[ht],mt=y.indexOf(pt);mt>=0&&(y[mt]=null,x[mt].disconnect(pt))}for(let ht=0;ht<j.added.length;ht++){let pt=j.added[ht],mt=y.indexOf(pt);if(mt===-1){for(let Yt=0;Yt<x.length;Yt++)if(Yt>=y.length){y.push(pt),mt=Yt;break}else if(y[Yt]===null){y[Yt]=pt,mt=Yt;break}if(mt===-1)break}let Bt=x[mt];Bt&&Bt.connect(pt)}}let B=new R,J=new R;function F(j,ht,pt){B.setFromMatrixPosition(ht.matrixWorld),J.setFromMatrixPosition(pt.matrixWorld);let mt=B.distanceTo(J),Bt=ht.projectionMatrix.elements,Yt=pt.projectionMatrix.elements,Tt=Bt[14]/(Bt[10]-1),Xt=Bt[14]/(Bt[10]+1),G=(Bt[9]+1)/Bt[5],H=(Bt[9]-1)/Bt[5],P=(Bt[8]-1)/Bt[0],wt=(Yt[8]+1)/Yt[0],ft=Tt*P,At=Tt*wt,gt=mt/(-P+wt),qt=gt*-P;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(qt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Bt[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Et=Tt+gt,S=Xt+gt,M=ft-qt,z=At+(mt-qt),et=G*Xt/S*Et,ct=H*Xt/S*Et;j.projectionMatrix.makePerspective(M,z,et,ct,Et,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function it(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,pt=j.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(pt=_.depthFar)),v.near=C.near=w.near=ht,v.far=C.far=w.far=pt,(I!==v.near||q!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,q=v.far),w.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,v.layers.mask=w.layers.mask|C.layers.mask;let mt=j.parent,Bt=v.cameras;it(v,mt);for(let Yt=0;Yt<Bt.length;Yt++)it(Bt[Yt],mt);Bt.length===2?F(v,w,C):v.projectionMatrix.copy(w.projectionMatrix),$(j,v,mt)};function $(j,ht,pt){pt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Cr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let K=null;function rt(j,ht){if(h=ht.getViewerPose(c||o),g=ht,h!==null){let pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let mt=!1;pt.length!==v.cameras.length&&(v.cameras.length=0,mt=!0);for(let Yt=0;Yt<pt.length;Yt++){let Tt=pt[Yt],Xt=null;if(p!==null)Xt=p.getViewport(Tt);else{let H=u.getViewSubImage(d,Tt);Xt=H.viewport,Yt===0&&(t.setRenderTargetTextures(E,H.colorTexture,d.ignoreDepthValues?void 0:H.depthStencilTexture),t.setRenderTarget(E))}let G=b[Yt];G===void 0&&(G=new Pn,G.layers.enable(Yt),G.viewport=new Be,b[Yt]=G),G.matrix.fromArray(Tt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Tt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Yt===0&&(v.matrix.copy(G.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),mt===!0&&v.cameras.push(G)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Yt=u.getDepthInformation(pt[0]);Yt&&Yt.isValid&&Yt.texture&&_.init(t,Yt,s.renderState)}}for(let pt=0;pt<x.length;pt++){let mt=y[pt],Bt=x[pt];mt!==null&&Bt!==void 0&&Bt.update(mt,ht,c||o)}K&&K(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let U=new hd;U.setAnimationLoop(rt),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}},ns=new nn,L_=new re;function D_(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,cd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===In&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===In&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=t.get(f),x=E.envMap,y=E.envMapRotation;x&&(m.envMap.value=x,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(ns)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){let y=x.program;n.uniformBlockBinding(E,y)}function c(E,x){let y=s[E.id];y===void 0&&(g(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));let L=x.program;n.updateUBOMapping(E,L);let T=t.render.frame;r[E.id]!==T&&(d(E),r[E.id]=T)}function h(E){let x=u();E.__bindingPointIndex=x;let y=i.createBuffer(),L=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let x=s[E.id],y=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,w=y.length;T<w;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,v=C.length;b<v;b++){let I=C[b];if(p(I,T,b,L)===!0){let q=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],D=0;for(let X=0;X<O.length;X++){let B=O[X],J=_(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,q+D,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,x,y,L){let T=E.value,w=x+"_"+y;if(L[w]===void 0)return typeof T=="number"||typeof T=="boolean"?L[w]=T:L[w]=T.clone(),!0;{let C=L[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return L[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(E){let x=E.uniforms,y=0,L=16;for(let w=0,C=x.length;w<C;w++){let b=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,I=b.length;v<I;v++){let q=b[v],O=Array.isArray(q.value)?q.value:[q.value];for(let D=0,X=O.length;D<X;D++){let B=O[D],J=_(B),F=y%L,it=F%J.boundary,$=F+it;y+=it,$!==0&&L-$<J.storage&&(y+=L-$),q.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=J.storage}}}let T=y%L;return T>0&&(y+=L-T),E.__size=y,E.__cache={},this}function _(E){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function m(E){let x=E.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Xo=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Xi,this.toneMappingExposure=1;let y=this,L=!1,T=0,w=0,C=null,b=-1,v=null,I=new Be,q=new Be,O=null,D=new Wt(0),X=0,B=e.width,J=e.height,F=1,it=null,$=null,K=new Be(0,0,B,J),rt=new Be(0,0,B,J),U=!1,j=new Pr,ht=!1,pt=!1,mt=new re,Bt=new re,Yt=new R,Tt=new Be,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function H(){return C===null?F:1}let P=n;function wt(A,Z){return e.getContext(A,Z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),P===null){let Z="webgl2";if(P=wt(Z,A),P===null)throw wt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ft,At,gt,qt,Et,S,M,z,et,ct,nt,Lt,yt,tt,Ct,dt,St,lt,xt,vt,Zt,kt,se,V;function _t(){ft=new Kg(P),ft.init(),kt=new R_(P,ft),At=new Wg(P,ft,t,kt),gt=new S_(P,ft),At.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),qt=new jg(P),Et=new d_,S=new A_(P,ft,gt,Et,At,kt,qt),M=new qg(y),z=new $g(y),et=new om(P),se=new Vg(P,et),ct=new Jg(P,et,qt,se),nt=new ex(P,ct,et,qt),xt=new tx(P,At,S),dt=new Xg(Et),Lt=new u_(y,M,z,ft,At,se,dt),yt=new D_(y,Et),tt=new p_,Ct=new v_(ft),lt=new Hg(y,M,z,gt,nt,p,l),St=new b_(y,nt,At),V=new U_(P,qt,At,gt),vt=new Gg(P,ft,qt),Zt=new Qg(P,ft,qt),qt.programs=Lt.programs,y.capabilities=At,y.extensions=ft,y.properties=Et,y.renderLists=tt,y.shadowMap=St,y.state=gt,y.info=qt}_t();let W=new bc(y,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A!==void 0&&(F=A,this.setSize(B,J,!1))},this.getSize=function(A){return A.set(B,J)},this.setSize=function(A,Z,ot=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,J=Z,e.width=Math.floor(A*F),e.height=Math.floor(Z*F),ot===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(B*F,J*F).floor()},this.setDrawingBufferSize=function(A,Z,ot){B=A,J=Z,F=ot,e.width=Math.floor(A*ot),e.height=Math.floor(Z*ot),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(K)},this.setViewport=function(A,Z,ot,at){A.isVector4?K.set(A.x,A.y,A.z,A.w):K.set(A,Z,ot,at),gt.viewport(I.copy(K).multiplyScalar(F).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,Z,ot,at){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,Z,ot,at),gt.scissor(q.copy(rt).multiplyScalar(F).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(A){gt.setScissorTest(U=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(A=!0,Z=!0,ot=!0){let at=0;if(A){let Y=!1;if(C!==null){let Mt=C.texture.format;Y=Mt===ih||Mt===nh||Mt===eh}if(Y){let Mt=C.texture.type,zt=Mt===bi||Mt===cs||Mt===Rr||Mt===js||Mt===Qc||Mt===jc,$t=lt.getClearColor(),Kt=lt.getClearAlpha(),oe=$t.r,ue=$t.g,Jt=$t.b;zt?(g[0]=oe,g[1]=ue,g[2]=Jt,g[3]=Kt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=oe,_[1]=ue,_[2]=Jt,_[3]=Kt,P.clearBufferiv(P.COLOR,0,_))}else at|=P.COLOR_BUFFER_BIT}Z&&(at|=P.DEPTH_BUFFER_BIT),ot&&(at|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),tt.dispose(),Ct.dispose(),Et.dispose(),M.dispose(),z.dispose(),nt.dispose(),se.dispose(),V.dispose(),Lt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ge),W.removeEventListener("sessionend",Fe),le.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let A=qt.autoReset,Z=St.enabled,ot=St.autoUpdate,at=St.needsUpdate,Y=St.type;_t(),qt.autoReset=A,St.enabled=Z,St.autoUpdate=ot,St.needsUpdate=at,St.type=Y}function Ot(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function k(A){let Z=A.target;Z.removeEventListener("dispose",k),st(Z)}function st(A){ut(A),Et.remove(A)}function ut(A){let Z=Et.get(A).programs;Z!==void 0&&(Z.forEach(function(ot){Lt.releaseProgram(ot)}),A.isShaderMaterial&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,ot,at,Y,Mt){Z===null&&(Z=Xt);let zt=Y.isMesh&&Y.matrixWorld.determinant()<0,$t=en(A,Z,ot,at,Y);gt.setMaterial(at,zt);let Kt=ot.index,oe=1;if(at.wireframe===!0){if(Kt=ct.getWireframeAttribute(ot),Kt===void 0)return;oe=2}let ue=ot.drawRange,Jt=ot.attributes.position,Ee=ue.start*oe,Ne=(ue.start+ue.count)*oe;Mt!==null&&(Ee=Math.max(Ee,Mt.start*oe),Ne=Math.min(Ne,(Mt.start+Mt.count)*oe)),Kt!==null?(Ee=Math.max(Ee,0),Ne=Math.min(Ne,Kt.count)):Jt!=null&&(Ee=Math.max(Ee,0),Ne=Math.min(Ne,Jt.count));let We=Ne-Ee;if(We<0||We===1/0)return;se.setup(Y,at,$t,ot,Kt);let Qe,Ce=vt;if(Kt!==null&&(Qe=et.get(Kt),Ce=Zt,Ce.setIndex(Qe)),Y.isMesh)at.wireframe===!0?(gt.setLineWidth(at.wireframeLinewidth*H()),Ce.setMode(P.LINES)):Ce.setMode(P.TRIANGLES);else if(Y.isLine){let ie=at.linewidth;ie===void 0&&(ie=1),gt.setLineWidth(ie*H()),Y.isLineSegments?Ce.setMode(P.LINES):Y.isLineLoop?Ce.setMode(P.LINE_LOOP):Ce.setMode(P.LINE_STRIP)}else Y.isPoints?Ce.setMode(P.POINTS):Y.isSprite&&Ce.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ce.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ie=Y._multiDrawStarts,Jn=Y._multiDrawCounts,Pe=Y._multiDrawCount,kn=Kt?et.get(Kt).bytesPerElement:1,Fi=Et.get(at).currentProgram.getUniforms();for(let Xe=0;Xe<Pe;Xe++)Fi.setValue(P,"_gl_DrawID",Xe),Ce.render(ie[Xe]/kn,Jn[Xe])}else if(Y.isInstancedMesh)Ce.renderInstances(Ee,We,Y.count);else if(ot.isInstancedBufferGeometry){let ie=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Jn=Math.min(ot.instanceCount,ie);Ce.renderInstances(Ee,We,Jn)}else Ce.render(Ee,We)};function Ut(A,Z,ot){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=In,A.needsUpdate=!0,hn(A,Z,ot),A.side=qi,A.needsUpdate=!0,hn(A,Z,ot),A.side=on):hn(A,Z,ot)}this.compile=function(A,Z,ot=null){ot===null&&(ot=A),f=Ct.get(ot),f.init(Z),x.push(f),ot.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),A!==ot&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let at=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let $t=Mt[zt];Ut($t,ot,Y),at.add($t)}else Ut(Mt,ot,Y),at.add(Mt)}),x.pop(),f=null,at},this.compileAsync=function(A,Z,ot=null){let at=this.compile(A,Z,ot);return new Promise(Y=>{function Mt(){if(at.forEach(function(zt){Et.get(zt).currentProgram.isReady()&&at.delete(zt)}),at.size===0){Y(A);return}setTimeout(Mt,10)}ft.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let te=null;function ae(A){te&&te(A)}function Ge(){le.stop()}function Fe(){le.start()}let le=new hd;le.setAnimationLoop(ae),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(A){te=A,W.setAnimationLoop(A),A===null?le.stop():le.start()},W.addEventListener("sessionstart",Ge),W.addEventListener("sessionend",Fe),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(Z),Z=W.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,Z,C),f=Ct.get(A,x.length),f.init(Z),x.push(f),Bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(Bt),pt=this.localClippingEnabled,ht=dt.init(this.clippingPlanes,pt),m=tt.get(A,E.length),m.init(),E.push(m),W.enabled===!0&&W.isPresenting===!0){let Mt=y.xr.getDepthSensingMesh();Mt!==null&&Rt(Mt,Z,-1/0,y.sortObjects)}Rt(A,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(it,$),G=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,G&&lt.addToRenderList(m,A),this.info.render.frame++,ht===!0&&dt.beginShadows();let ot=f.state.shadowsArray;St.render(ot,A,Z),ht===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let at=m.opaque,Y=m.transmissive;if(f.setupLights(),Z.isArrayCamera){let Mt=Z.cameras;if(Y.length>0)for(let zt=0,$t=Mt.length;zt<$t;zt++){let Kt=Mt[zt];pe(at,Y,A,Kt)}G&&lt.render(A);for(let zt=0,$t=Mt.length;zt<$t;zt++){let Kt=Mt[zt];me(m,A,Kt,Kt.viewport)}}else Y.length>0&&pe(at,Y,A,Z),G&&lt.render(A),me(m,A,Z);C!==null&&(S.updateMultisampleRenderTarget(C),S.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(y,A,Z),se.resetDefaultState(),b=-1,v=null,x.pop(),x.length>0?(f=x[x.length-1],ht===!0&&dt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Rt(A,Z,ot,at){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){at&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Bt);let zt=nt.update(A),$t=A.material;$t.visible&&m.push(A,zt,$t,ot,Tt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){let zt=nt.update(A),$t=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),Tt.copy(zt.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(Bt)),Array.isArray($t)){let Kt=zt.groups;for(let oe=0,ue=Kt.length;oe<ue;oe++){let Jt=Kt[oe],Ee=$t[Jt.materialIndex];Ee&&Ee.visible&&m.push(A,zt,Ee,ot,Tt.z,Jt)}}else $t.visible&&m.push(A,zt,$t,ot,Tt.z,null)}}let Mt=A.children;for(let zt=0,$t=Mt.length;zt<$t;zt++)Rt(Mt[zt],Z,ot,at)}function me(A,Z,ot,at){let Y=A.opaque,Mt=A.transmissive,zt=A.transparent;f.setupLightsView(ot),ht===!0&&dt.setGlobalState(y.clippingPlanes,ot),at&&gt.viewport(I.copy(at)),Y.length>0&&De(Y,Z,ot),Mt.length>0&&De(Mt,Z,ot),zt.length>0&&De(zt,Z,ot),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function pe(A,Z,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[at.id]===void 0&&(f.state.transmissionRenderTarget[at.id]=new Si(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?kr:bi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));let Mt=f.state.transmissionRenderTarget[at.id],zt=at.viewport||I;Mt.setSize(zt.z,zt.w);let $t=y.getRenderTarget();y.setRenderTarget(Mt),y.getClearColor(D),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),G&&lt.render(ot);let Kt=y.toneMapping;y.toneMapping=Xi;let oe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),f.setupLightsView(at),ht===!0&&dt.setGlobalState(y.clippingPlanes,at),De(A,ot,at),S.updateMultisampleRenderTarget(Mt),S.updateRenderTargetMipmap(Mt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Jt=0,Ee=Z.length;Jt<Ee;Jt++){let Ne=Z[Jt],We=Ne.object,Qe=Ne.geometry,Ce=Ne.material,ie=Ne.group;if(Ce.side===on&&We.layers.test(at.layers)){let Jn=Ce.side;Ce.side=In,Ce.needsUpdate=!0,Ye(We,ot,at,Qe,Ce,ie),Ce.side=Jn,Ce.needsUpdate=!0,ue=!0}}ue===!0&&(S.updateMultisampleRenderTarget(Mt),S.updateRenderTargetMipmap(Mt))}y.setRenderTarget($t),y.setClearColor(D,X),oe!==void 0&&(at.viewport=oe),y.toneMapping=Kt}function De(A,Z,ot){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,Mt=A.length;Y<Mt;Y++){let zt=A[Y],$t=zt.object,Kt=zt.geometry,oe=at===null?zt.material:at,ue=zt.group;$t.layers.test(ot.layers)&&Ye($t,Z,ot,Kt,oe,ue)}}function Ye(A,Z,ot,at,Y,Mt){A.onBeforeRender(y,Z,ot,at,Y,Mt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(y,Z,ot,at,A,Mt),Y.transparent===!0&&Y.side===on&&Y.forceSinglePass===!1?(Y.side=In,Y.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,Y,A,Mt),Y.side=qi,Y.needsUpdate=!0,y.renderBufferDirect(ot,Z,at,Y,A,Mt),Y.side=on):y.renderBufferDirect(ot,Z,at,Y,A,Mt),A.onAfterRender(y,Z,ot,at,Y,Mt)}function hn(A,Z,ot){Z.isScene!==!0&&(Z=Xt);let at=Et.get(A),Y=f.state.lights,Mt=f.state.shadowsArray,zt=Y.state.version,$t=Lt.getParameters(A,Y.state,Mt,Z,ot),Kt=Lt.getProgramCacheKey($t),oe=at.programs;at.environment=A.isMeshStandardMaterial?Z.environment:null,at.fog=Z.fog,at.envMap=(A.isMeshStandardMaterial?z:M).get(A.envMap||at.environment),at.envMapRotation=at.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,oe===void 0&&(A.addEventListener("dispose",k),oe=new Map,at.programs=oe);let ue=oe.get(Kt);if(ue!==void 0){if(at.currentProgram===ue&&at.lightsStateVersion===zt)return li(A,$t),ue}else $t.uniforms=Lt.getUniforms(A),A.onBeforeCompile($t,y),ue=Lt.acquireProgram($t,Kt),oe.set(Kt,ue),at.uniforms=$t.uniforms;let Jt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=dt.uniform),li(A,$t),at.needsLights=Es(A),at.lightsStateVersion=zt,at.needsLights&&(Jt.ambientLightColor.value=Y.state.ambient,Jt.lightProbe.value=Y.state.probe,Jt.directionalLights.value=Y.state.directional,Jt.directionalLightShadows.value=Y.state.directionalShadow,Jt.spotLights.value=Y.state.spot,Jt.spotLightShadows.value=Y.state.spotShadow,Jt.rectAreaLights.value=Y.state.rectArea,Jt.ltc_1.value=Y.state.rectAreaLTC1,Jt.ltc_2.value=Y.state.rectAreaLTC2,Jt.pointLights.value=Y.state.point,Jt.pointLightShadows.value=Y.state.pointShadow,Jt.hemisphereLights.value=Y.state.hemi,Jt.directionalShadowMap.value=Y.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Jt.spotShadowMap.value=Y.state.spotShadowMap,Jt.spotLightMatrix.value=Y.state.spotLightMatrix,Jt.spotLightMap.value=Y.state.spotLightMap,Jt.pointShadowMap.value=Y.state.pointShadowMap,Jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),at.currentProgram=ue,at.uniformsList=null,ue}function Bn(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=$s.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function li(A,Z){let ot=Et.get(A);ot.outputColorSpace=Z.outputColorSpace,ot.batching=Z.batching,ot.batchingColor=Z.batchingColor,ot.instancing=Z.instancing,ot.instancingColor=Z.instancingColor,ot.instancingMorph=Z.instancingMorph,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function en(A,Z,ot,at,Y){Z.isScene!==!0&&(Z=Xt),S.resetTextureUnits();let Mt=Z.fog,zt=at.isMeshStandardMaterial?Z.environment:null,$t=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,Kt=(at.isMeshStandardMaterial?z:M).get(at.envMap||zt),oe=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ue=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Jt=!!ot.morphAttributes.position,Ee=!!ot.morphAttributes.normal,Ne=!!ot.morphAttributes.color,We=Xi;at.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(We=y.toneMapping);let Qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ce=Qe!==void 0?Qe.length:0,ie=Et.get(at),Jn=f.state.lights;if(ht===!0&&(pt===!0||A!==v)){let Ln=A===v&&at.id===b;dt.setState(at,A,Ln)}let Pe=!1;at.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Jn.state.version||ie.outputColorSpace!==$t||Y.isBatchedMesh&&ie.batching===!1||!Y.isBatchedMesh&&ie.batching===!0||Y.isBatchedMesh&&ie.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ie.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ie.instancing===!1||!Y.isInstancedMesh&&ie.instancing===!0||Y.isSkinnedMesh&&ie.skinning===!1||!Y.isSkinnedMesh&&ie.skinning===!0||Y.isInstancedMesh&&ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ie.instancingMorph===!1&&Y.morphTexture!==null||ie.envMap!==Kt||at.fog===!0&&ie.fog!==Mt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==dt.numPlanes||ie.numIntersection!==dt.numIntersection)||ie.vertexAlphas!==oe||ie.vertexTangents!==ue||ie.morphTargets!==Jt||ie.morphNormals!==Ee||ie.morphColors!==Ne||ie.toneMapping!==We||ie.morphTargetsCount!==Ce)&&(Pe=!0):(Pe=!0,ie.__version=at.version);let kn=ie.currentProgram;Pe===!0&&(kn=hn(at,Z,Y));let Fi=!1,Xe=!1,Sn=!1,be=kn.getUniforms(),_n=ie.uniforms;if(gt.useProgram(kn.program)&&(Fi=!0,Xe=!0,Sn=!0),at.id!==b&&(b=at.id,Xe=!0),Fi||v!==A){gt.buffers.depth.getReversed()?(mt.copy(A.projectionMatrix),zp(mt),Hp(mt),be.setValue(P,"projectionMatrix",mt)):be.setValue(P,"projectionMatrix",A.projectionMatrix),be.setValue(P,"viewMatrix",A.matrixWorldInverse);let Dn=be.map.cameraPosition;Dn!==void 0&&Dn.setValue(P,Yt.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&be.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&be.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,Xe=!0,Sn=!0)}if(Y.isSkinnedMesh){be.setOptional(P,Y,"bindMatrix"),be.setOptional(P,Y,"bindMatrixInverse");let Ln=Y.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),be.setValue(P,"boneTexture",Ln.boneTexture,S))}Y.isBatchedMesh&&(be.setOptional(P,Y,"batchingTexture"),be.setValue(P,"batchingTexture",Y._matricesTexture,S),be.setOptional(P,Y,"batchingIdTexture"),be.setValue(P,"batchingIdTexture",Y._indirectTexture,S),be.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(P,"batchingColorTexture",Y._colorsTexture,S));let pi=ot.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&xt.update(Y,ot,kn),(Xe||ie.receiveShadow!==Y.receiveShadow)&&(ie.receiveShadow=Y.receiveShadow,be.setValue(P,"receiveShadow",Y.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(_n.envMap.value=Kt,_n.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&Z.environment!==null&&(_n.envMapIntensity.value=Z.environmentIntensity),Xe&&(be.setValue(P,"toneMappingExposure",y.toneMappingExposure),ie.needsLights&&hr(_n,Sn),Mt&&at.fog===!0&&yt.refreshFogUniforms(_n,Mt),yt.refreshMaterialUniforms(_n,at,F,J,f.state.transmissionRenderTarget[A.id]),$s.upload(P,Bn(ie),_n,S)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&($s.upload(P,Bn(ie),_n,S),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&be.setValue(P,"center",Y.center),be.setValue(P,"modelViewMatrix",Y.modelViewMatrix),be.setValue(P,"normalMatrix",Y.normalMatrix),be.setValue(P,"modelMatrix",Y.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let Ln=at.uniformsGroups;for(let Dn=0,Qn=Ln.length;Dn<Qn;Dn++){let $i=Ln[Dn];V.update($i,kn),V.bind($i,kn)}}return kn}function hr(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function Es(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,Z,ot){Et.get(A.texture).__webglTexture=Z,Et.get(A.depthTexture).__webglTexture=ot;let at=Et.get(A);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ot===void 0,at.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,Z){let ot=Et.get(A);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,ot=0){C=A,T=Z,w=ot;let at=!0,Y=null,Mt=!1,zt=!1;if(A){let Kt=Et.get(A);if(Kt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(P.FRAMEBUFFER,null),at=!1;else if(Kt.__webglFramebuffer===void 0)S.setupRenderTarget(A);else if(Kt.__hasExternalTextures)S.rebindTextures(A,Et.get(A.texture).__webglTexture,Et.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(Kt.__boundDepthTexture!==Jt){if(Jt!==null&&Et.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(A)}}let oe=A.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(zt=!0);let ue=Et.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ue[Z])?Y=ue[Z][ot]:Y=ue[Z],Mt=!0):A.samples>0&&S.useMultisampledRTT(A)===!1?Y=Et.get(A).__webglMultisampledFramebuffer:Array.isArray(ue)?Y=ue[ot]:Y=ue,I.copy(A.viewport),q.copy(A.scissor),O=A.scissorTest}else I.copy(K).multiplyScalar(F).floor(),q.copy(rt).multiplyScalar(F).floor(),O=U;if(gt.bindFramebuffer(P.FRAMEBUFFER,Y)&&at&&gt.drawBuffers(A,Y),gt.viewport(I),gt.scissor(q),gt.setScissorTest(O),Mt){let Kt=Et.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Kt.__webglTexture,ot)}else if(zt){let Kt=Et.get(A.texture),oe=Z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,ot||0,oe)}b=-1},this.readRenderTargetPixels=function(A,Z,ot,at,Y,Mt,zt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&($t=$t[zt]),$t){gt.bindFramebuffer(P.FRAMEBUFFER,$t);try{let Kt=A.texture,oe=Kt.format,ue=Kt.type;if(!At.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-at&&ot>=0&&ot<=A.height-Y&&P.readPixels(Z,ot,at,Y,kt.convert(oe),kt.convert(ue),Mt)}finally{let Kt=C!==null?Et.get(C).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,ot,at,Y,Mt,zt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Et.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&($t=$t[zt]),$t){let Kt=A.texture,oe=Kt.format,ue=Kt.type;if(!At.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=A.width-at&&ot>=0&&ot<=A.height-Y){gt.bindFramebuffer(P.FRAMEBUFFER,$t);let Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,Mt.byteLength,P.STREAM_READ),P.readPixels(Z,ot,at,Y,kt.convert(oe),kt.convert(ue),0);let Ee=C!==null?Et.get(C).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,Ee);let Ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kp(P,Ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Mt),P.deleteBuffer(Jt),P.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,Z=null,ot=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1]);let at=Math.pow(2,-ot),Y=Math.floor(A.image.width*at),Mt=Math.floor(A.image.height*at),zt=Z!==null?Z.x:0,$t=Z!==null?Z.y:0;S.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,ot,0,0,zt,$t,Y,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(A,Z,ot=null,at=null,Y=0){A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,A=arguments[1],Z=arguments[2],Y=arguments[3]||0,ot=null);let Mt,zt,$t,Kt,oe,ue,Jt,Ee,Ne,We=A.isCompressedTexture?A.mipmaps[Y]:A.image;ot!==null?(Mt=ot.max.x-ot.min.x,zt=ot.max.y-ot.min.y,$t=ot.isBox3?ot.max.z-ot.min.z:1,Kt=ot.min.x,oe=ot.min.y,ue=ot.isBox3?ot.min.z:0):(Mt=We.width,zt=We.height,$t=We.depth||1,Kt=0,oe=0,ue=0),at!==null?(Jt=at.x,Ee=at.y,Ne=at.z):(Jt=0,Ee=0,Ne=0);let Qe=kt.convert(Z.format),Ce=kt.convert(Z.type),ie;Z.isData3DTexture?(S.setTexture3D(Z,0),ie=P.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(S.setTexture2DArray(Z,0),ie=P.TEXTURE_2D_ARRAY):(S.setTexture2D(Z,0),ie=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);let Jn=P.getParameter(P.UNPACK_ROW_LENGTH),Pe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),kn=P.getParameter(P.UNPACK_SKIP_PIXELS),Fi=P.getParameter(P.UNPACK_SKIP_ROWS),Xe=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,We.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,We.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ue);let Sn=A.isDataArrayTexture||A.isData3DTexture,be=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let _n=Et.get(A),pi=Et.get(Z),Ln=Et.get(_n.__renderTarget),Dn=Et.get(pi.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Ln.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Qn=0;Qn<$t;Qn++)Sn&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(A).__webglTexture,Y,ue+Qn),A.isDepthTexture?(be&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(Z).__webglTexture,Y,Ne+Qn),P.blitFramebuffer(Kt,oe,Mt,zt,Jt,Ee,Mt,zt,P.DEPTH_BUFFER_BIT,P.NEAREST)):be?P.copyTexSubImage3D(ie,Y,Jt,Ee,Ne+Qn,Kt,oe,Mt,zt):P.copyTexSubImage2D(ie,Y,Jt,Ee,Ne+Qn,Kt,oe,Mt,zt);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(ie,Y,Jt,Ee,Ne,Mt,zt,$t,Qe,Ce,We.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(ie,Y,Jt,Ee,Ne,Mt,zt,$t,Qe,We.data):P.texSubImage3D(ie,Y,Jt,Ee,Ne,Mt,zt,$t,Qe,Ce,We):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Y,Jt,Ee,Mt,zt,Qe,Ce,We.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Y,Jt,Ee,We.width,We.height,Qe,We.data):P.texSubImage2D(P.TEXTURE_2D,Y,Jt,Ee,Mt,zt,Qe,Ce,We);P.pixelStorei(P.UNPACK_ROW_LENGTH,Jn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xe),Y===0&&Z.generateMipmaps&&P.generateMipmap(ie),gt.unbindTexture()},this.copyTextureToTexture3D=function(A,Z,ot=null,at=null,Y=0){return A.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,at=arguments[1]||null,A=arguments[2],Z=arguments[3],Y=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,Z,ot,at,Y)},this.initRenderTarget=function(A){Et.get(A).__webglFramebuffer===void 0&&S.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,gt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var qo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yo=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wc=class extends zn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=qn,h=qn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new re,Iu=new re,xo=[],Lu=new Ti,F_=new re,mr=new Nt,gr=new Ai,En=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ze(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Lu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),gr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Iu.multiplyMatrices(n,Vs),mr.matrixWorld=Iu,mr.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){let l=xo[o];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(s*this.count),s,this.count,th,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nr=class extends Ri{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new R,$o=new R,Du=new re,xr=new hs,_o=new Ai,xl=new R,Uu=new R,Sc=class extends Mn{constructor(t=new $e,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),$o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zo.distanceTo($o);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Du.copy(s).invert(),xr.copy(t.ray).applyMatrix4(Du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=h.getX(_),E=h.getX(_+1),x=yo(this,t,xr,l,f,E);x&&e.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),f=yo(this,t,xr,l,_,m);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let f=yo(this,t,xr,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){let _=yo(this,t,xr,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Zo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),e.distanceSqToSegment(Zo,$o,xl,Uu)>n)return;xl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xl);if(!(l<t.near||l>t.far))return{distance:l,point:Uu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Fu=new R,Nu=new R,Ir=class extends Sc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Fu.fromBufferAttribute(e,s),Nu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fu.distanceTo(Nu);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tc=class extends Ri{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ou=new re,Ac=new hs,vo=new Ai,Mo=new R,Ko=class extends Mn{constructor(t=new $e,e=new Tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Ou.copy(s).invert(),Ac.copy(t.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){let m=c.getX(g);Mo.fromBufferAttribute(u,m),Bu(Mo,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Mo.fromBufferAttribute(u,g),Bu(Mo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bu(i,t,e,n,s,r,o){let a=Ac.distanceSqToPoint(i);if(a<e){let l=new R;Ac.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends zn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,s=[],r=[],o=[],a=new R,l=new re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(xn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends Lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Eo=new R,_l=new oh,yl=new oh,vl=new oh,Cc=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eo.subVectors(s[0],s[1]).add(s[0]),c=Eo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),_l.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),yl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),vl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_l.calc(l),yl.calc(l),vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function N_(i,t){let e=1-i;return e*e*t}function O_(i,t){return 2*(1-i)*i*t}function B_(i,t){return i*i*t}function wr(i,t,e,n){return N_(i,t)+O_(i,e)+B_(i,n)}function k_(i,t){let e=1-i;return e*e*e*t}function z_(i,t){let e=1-i;return 3*e*e*i*t}function H_(i,t){return 3*(1-i)*i*i*t}function V_(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return k_(i,t)+z_(i,e)+H_(i,n)+V_(i,s)}var Qo=class extends $n{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends $n{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends $n{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends $n{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends $n{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends $n{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ku(a,l.x,c.x,h.x,u.x),ku(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Cc,CubicBezierCurve:Qo,CubicBezierCurve3:Pc,EllipseCurve:Lr,LineCurve:jo,LineCurve3:Ic,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Lc,SplineCurve:ea}),Uc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}},na=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Lr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ir=class i extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new Dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;E(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2));function E(){let y=new R,L=new R,T=0,w=(e-t)/n;for(let C=0;C<=r;C++){let b=[],v=C/r,I=v*(e-t)+t;for(let q=0;q<=s;q++){let O=q/s,D=O*l+a,X=Math.sin(D),B=Math.cos(D);L.x=I*X,L.y=-v*n+m,L.z=I*B,u.push(L.x,L.y,L.z),y.set(X,w,B).normalize(),d.push(y.x,y.y,y.z),p.push(O,1-v),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let v=_[b][C],I=_[b+1][C],q=_[b+1][C+1],O=_[b][C+1];(t>0||b!==0)&&(h.push(v,I,O),T+=3),(e>0||b!==r-1)&&(h.push(I,q,O),T+=3)}c.addGroup(f,T,0),f+=T}function x(y){let L=g,T=new Dt,w=new R,C=0,b=y===!0?t:e,v=y===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let I=g;for(let q=0;q<=s;q++){let D=q/s*l+a,X=Math.cos(D),B=Math.sin(D);w.x=b*B,w.y=m*v,w.z=b*X,u.push(w.x,w.y,w.z),d.push(0,v,0),T.x=X*.5+.5,T.y=B*.5*v+.5,p.push(T.x,T.y),g++}for(let q=0;q<s;q++){let O=L+q,D=I+q;y===!0?h.push(D,D+1,O):h.push(D+1,D,O),C+=3}c.addGroup(f,C,y===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class i extends ve{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let x=new R,y=new R,L=new R;for(let T=0;T<e.length;T+=3)p(e[T+0],x),p(e[T+1],y),p(e[T+2],L),l(x,y,L,E)}function l(E,x,y,L){let T=L+1,w=[];for(let C=0;C<=T;C++){w[C]=[];let b=E.clone().lerp(y,C/T),v=x.clone().lerp(y,C/T),I=T-C;for(let q=0;q<=I;q++)q===0&&C===T?w[C][q]=b:w[C][q]=b.clone().lerp(v,q/I)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){let v=Math.floor(b/2);b%2===0?(d(w[C][v+1]),d(w[C+1][v]),d(w[C][v])):(d(w[C][v+1]),d(w[C+1][v+1]),d(w[C+1][v]))}}function c(E){let x=new R;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(E),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let E=new R;for(let x=0;x<r.length;x+=3){E.x=r[x+0],E.y=r[x+1],E.z=r[x+2];let y=m(E)/2/Math.PI+.5,L=f(E)/Math.PI+.5;o.push(y,1-L)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let x=o[E+0],y=o[E+2],L=o[E+4],T=Math.max(x,y,L),w=Math.min(x,y,L);T>.9&&w<.1&&(x<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),L<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,x){let y=E*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let E=new R,x=new R,y=new R,L=new R,T=new Dt,w=new Dt,C=new Dt;for(let b=0,v=0;b<r.length;b+=9,v+=6){E.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),L.copy(E).add(x).add(y).divideScalar(3);let I=m(L);_(T,v+0,E,I),_(w,v+2,x,I),_(C,v+4,y,I)}}function _(E,x,y,L){L<0&&E.x===1&&(o[x]=E.x-1),y.x===0&&y.z===0&&(o[x]=L/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ra=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class extends na{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}},G_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=md(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=Z_(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Dr(r,o,e,a,l,p,0),o}};function md(i,t,e,n,s){let r,o;if(s===ry(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zu(r,i[r],i[r+1],o);return o&&ma(o,o.next)&&(Fr(o),o=o.next),o}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||je(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&j_(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?X_(i,n,s,r):W_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Fr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q_(ds(i),t,e),Dr(i,t,e,n,s,r,2)):o===2&&Y_(i,t,e,n,s,r):Dr(ds(i),t,e,n,s,r,1);break}}}function W_(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Xs(s,a,r,l,o,c,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function X_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Fc(p,g,t,e,n),E=Fc(_,m,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=f&&y&&y.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Xs(a,h,l,u,c,d,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xs(a,h,l,u,c,d,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Xs(a,h,l,u,c,d,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=E;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xs(a,h,l,u,c,d,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ma(s,r)&&gd(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Fr(n),Fr(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function Y_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ny(o,a)){let l=xd(o,a);o=ds(o,o.next),l=ds(l,l.next),Dr(o,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z_(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=md(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ey(c));for(s.sort($_),r=0;r<s.length;r++)e=K_(s[r],e);return e}function $_(i,t){return i.x-t.x}function K_(i,t){let e=J_(i,t);if(!e)return t;let n=xd(e,i);return ds(n,n.next),ds(e,e.next)}function J_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ur(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Q_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Q_(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function j_(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ty(s)}function ty(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ey(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ny(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!iy(i,t)&&(Ur(i,t)&&Ur(t,i)&&sy(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||ma(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function gd(i,t,e,n){let s=wo(je(i,t,e)),r=wo(je(i,t,n)),o=wo(je(e,n,i)),a=wo(je(e,n,t));return!!(s!==r&&o!==a||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||o===0&&bo(e,i,n)||a===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function iy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function sy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xd(i,t){let e=new Nc(i.i,i.x,i.y),n=new Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=new Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hu(t),Vu(n,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vu(n,e[l]);let a=G_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sr=class i extends $e{constructor(t=new us([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:oy,x,y=!1,L,T,w,C;f&&(x=f.getSpacedPoints(h),y=!0,d=!1,L=f.computeFrenetFrames(h,!1),T=new R,w=new R,C=new R),d||(m=0,p=0,g=0,_=0);let b=a.extractPoints(c),v=b.shape,I=b.holes;if(!Tr.isClockWise(v)){v=v.reverse();for(let G=0,H=I.length;G<H;G++){let P=I[G];Tr.isClockWise(P)&&(I[G]=P.reverse())}}let O=Tr.triangulateShape(v,I),D=v;for(let G=0,H=I.length;G<H;G++){let P=I[G];v=v.concat(P)}function X(G,H,P){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(H,P)}let B=v.length,J=O.length;function F(G,H,P){let wt,ft,At,gt=G.x-H.x,qt=G.y-H.y,Et=P.x-G.x,S=P.y-G.y,M=gt*gt+qt*qt,z=gt*S-qt*Et;if(Math.abs(z)>Number.EPSILON){let et=Math.sqrt(M),ct=Math.sqrt(Et*Et+S*S),nt=H.x-qt/et,Lt=H.y+gt/et,yt=P.x-S/ct,tt=P.y+Et/ct,Ct=((yt-nt)*S-(tt-Lt)*Et)/(gt*S-qt*Et);wt=nt+gt*Ct-G.x,ft=Lt+qt*Ct-G.y;let dt=wt*wt+ft*ft;if(dt<=2)return new Dt(wt,ft);At=Math.sqrt(dt/2)}else{let et=!1;gt>Number.EPSILON?Et>Number.EPSILON&&(et=!0):gt<-Number.EPSILON?Et<-Number.EPSILON&&(et=!0):Math.sign(qt)===Math.sign(S)&&(et=!0),et?(wt=-qt,ft=gt,At=Math.sqrt(M)):(wt=gt,ft=qt,At=Math.sqrt(M/2))}return new Dt(wt/At,ft/At)}let it=[];for(let G=0,H=D.length,P=H-1,wt=G+1;G<H;G++,P++,wt++)P===H&&(P=0),wt===H&&(wt=0),it[G]=F(D[G],D[P],D[wt]);let $=[],K,rt=it.concat();for(let G=0,H=I.length;G<H;G++){let P=I[G];K=[];for(let wt=0,ft=P.length,At=ft-1,gt=wt+1;wt<ft;wt++,At++,gt++)At===ft&&(At=0),gt===ft&&(gt=0),K[wt]=F(P[wt],P[At],P[gt]);$.push(K),rt=rt.concat(K)}for(let G=0;G<m;G++){let H=G/m,P=p*Math.cos(H*Math.PI/2),wt=g*Math.sin(H*Math.PI/2)+_;for(let ft=0,At=D.length;ft<At;ft++){let gt=X(D[ft],it[ft],wt);mt(gt.x,gt.y,-P)}for(let ft=0,At=I.length;ft<At;ft++){let gt=I[ft];K=$[ft];for(let qt=0,Et=gt.length;qt<Et;qt++){let S=X(gt[qt],K[qt],wt);mt(S.x,S.y,-P)}}}let U=g+_;for(let G=0;G<B;G++){let H=d?X(v[G],rt[G],U):v[G];y?(w.copy(L.normals[0]).multiplyScalar(H.x),T.copy(L.binormals[0]).multiplyScalar(H.y),C.copy(x[0]).add(w).add(T),mt(C.x,C.y,C.z)):mt(H.x,H.y,0)}for(let G=1;G<=h;G++)for(let H=0;H<B;H++){let P=d?X(v[H],rt[H],U):v[H];y?(w.copy(L.normals[G]).multiplyScalar(P.x),T.copy(L.binormals[G]).multiplyScalar(P.y),C.copy(x[G]).add(w).add(T),mt(C.x,C.y,C.z)):mt(P.x,P.y,u/h*G)}for(let G=m-1;G>=0;G--){let H=G/m,P=p*Math.cos(H*Math.PI/2),wt=g*Math.sin(H*Math.PI/2)+_;for(let ft=0,At=D.length;ft<At;ft++){let gt=X(D[ft],it[ft],wt);mt(gt.x,gt.y,u+P)}for(let ft=0,At=I.length;ft<At;ft++){let gt=I[ft];K=$[ft];for(let qt=0,Et=gt.length;qt<Et;qt++){let S=X(gt[qt],K[qt],wt);y?mt(S.x,S.y+x[h-1].y,x[h-1].x+P):mt(S.x,S.y,u+P)}}}j(),ht();function j(){let G=s.length/3;if(d){let H=0,P=B*H;for(let wt=0;wt<J;wt++){let ft=O[wt];Bt(ft[2]+P,ft[1]+P,ft[0]+P)}H=h+m*2,P=B*H;for(let wt=0;wt<J;wt++){let ft=O[wt];Bt(ft[0]+P,ft[1]+P,ft[2]+P)}}else{for(let H=0;H<J;H++){let P=O[H];Bt(P[2],P[1],P[0])}for(let H=0;H<J;H++){let P=O[H];Bt(P[0]+B*h,P[1]+B*h,P[2]+B*h)}}n.addGroup(G,s.length/3-G,0)}function ht(){let G=s.length/3,H=0;pt(D,H),H+=D.length;for(let P=0,wt=I.length;P<wt;P++){let ft=I[P];pt(ft,H),H+=ft.length}n.addGroup(G,s.length/3-G,1)}function pt(G,H){let P=G.length;for(;--P>=0;){let wt=P,ft=P-1;ft<0&&(ft=G.length-1);for(let At=0,gt=h+m*2;At<gt;At++){let qt=B*At,Et=B*(At+1),S=H+wt+qt,M=H+ft+qt,z=H+ft+Et,et=H+wt+Et;Yt(S,M,z,et)}}}function mt(G,H,P){l.push(G),l.push(H),l.push(P)}function Bt(G,H,P){Tt(G),Tt(H),Tt(P);let wt=s.length/3,ft=E.generateTopUV(n,s,wt-3,wt-2,wt-1);Xt(ft[0]),Xt(ft[1]),Xt(ft[2])}function Yt(G,H,P,wt){Tt(G),Tt(H),Tt(wt),Tt(H),Tt(P),Tt(wt);let ft=s.length/3,At=E.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Xt(At[0]),Xt(At[1]),Xt(At[3]),Xt(At[1]),Xt(At[2]),Xt(At[3])}function Tt(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function Xt(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ay(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,t.options)}},oy={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,o),new Dt(a,l),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Dt(o,1-l),new Dt(c,1-u),new Dt(d,1-g),new Dt(_,1-f)]:[new Dt(a,1-l),new Dt(h,1-u),new Dt(p,1-g),new Dt(m,1-f)]}};function ay(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yi=class i extends sa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var si=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let E=[],x=f/n,y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let T=L/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+y,1-x),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let x=h[f][E+1],y=h[f][E],L=h[f+1][E],T=h[f+1][E+1];(f!==0||o>0)&&p.push(x,y,T),(f!==n-1||l<Math.PI)&&p.push(y,L,T)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nr=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,E=(s+1)*p+g;o.push(_,m,E),o.push(m,f,E)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ne=class extends Ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sd,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function So(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ly(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=t,a=2*e-n;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:o=t,l=2*n-e;break;case Nh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,E=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+E*o[c+L]+x*o[l+L]+y*o[u+L];return r}},Bc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ly(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ac;var fs=class extends ri{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Lo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends ri{};zc.prototype.ValueTypeName="color";var Hc=class extends ri{};Hc.prototype.ValueTypeName="number";var Vc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)de.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends ri{InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends ri{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Lo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends ri{};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},cy=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},aa=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ml=new re,Gu=new R,Wu=new R,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xu=new re,_r=new R,El=new R,qc=class extends la{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(t.matrixWorld),n.position.copy(_r),El.copy(n.position),El.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},ca=class extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Yc=class extends la{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zi=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ah="\\[\\]\\.:\\/",hy=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",uy="[^"+ah.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",lh),fy=/(WCOD+)?/.source.replace("WCOD",uy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),gy=new RegExp("^"+dy+fy+py+my+"$"),xy=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(t){let e=gy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Zc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pv=new Float32Array(1);var Br=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(xn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ua=class extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _d={type:"change"},hh={type:"start"},vd={type:"end"},ga=new hs,yd=new ni,_y=Math.cos(70*od.DEG2RAD),pn=new R,Vn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,xa=class extends ua{constructor(t,e=null){super(t,e),this.state=He.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new de,this._lastTargetPosition=new R,this._quat=new de().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Br,this._sphericalDelta=new Br,this._scale=1,this._panOffset=new R,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new R,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vy.bind(this),this._onPointerDown=yy.bind(this),this._onPointerUp=My.bind(this),this._onContextMenu=Ry.bind(this),this._onMouseWheel=wy.bind(this),this._onKeyDown=Sy.bind(this),this._onTouchStart=Ty.bind(this),this._onTouchMove=Ay.bind(this),this._onMouseDown=Ey.bind(this),this._onMouseMove=by.bind(this),this._interceptControlDown=Cy.bind(this),this._interceptControlUp=Py.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=He.NONE}update(t=null){let e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Vn:n>Math.PI&&(n-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=pn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ga.origin.copy(this.object.position),ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ga.direction))<_y?this.object.lookAt(this.target):(yd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ga.intersectPlane(yd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Vn/60*this.autoRotateSpeed*t:Vn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function yy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function vy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function My(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vd),this.state=He.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ey(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=He.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=He.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(hh)}function by(i){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function wy(i){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(i.preventDefault(),this.dispatchEvent(hh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vd))}function Sy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ty(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=He.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=He.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(hh)}function Ay(i){switch(this._trackPointer(i),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=He.NONE}}function Ry(i){this.enabled!==!1&&i.preventDefault()}function Cy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Py(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ci=[{name:"\u8F6F\u98CE",en:"Light air",mps:[.3,1.5],kmh:[1,5],land:"\u70DF\u80FD\u8868\u793A\u98CE\u5411\uFF0C\u4F46\u98CE\u5411\u6807\u4E0D\u52A8"},{name:"\u8F7B\u98CE",en:"Light breeze",mps:[1.6,3.3],kmh:[6,11],land:"\u4EBA\u9762\u611F\u89C9\u6709\u98CE\uFF0C\u6811\u53F6\u5FAE\u54CD\uFF0C\u98CE\u5411\u6807\u8F6C\u52A8"},{name:"\u5FAE\u98CE",en:"Gentle breeze",mps:[3.4,5.4],kmh:[12,19],land:"\u6811\u53F6\u53CA\u5C0F\u679D\u6447\u52A8\u4E0D\u606F\uFF0C\u65CC\u65D7\u5C55\u5F00"},{name:"\u548C\u98CE",en:"Moderate breeze",mps:[5.5,7.9],kmh:[20,28],land:"\u80FD\u5439\u8D77\u5730\u9762\u7070\u5C18\u548C\u7EB8\u5F20\uFF0C\u6811\u7684\u5C0F\u679D\u6447\u52A8"},{name:"\u6E05\u98CE",en:"Fresh breeze",mps:[8,10.7],kmh:[29,38],land:"\u6709\u53F6\u7684\u5C0F\u6811\u6447\u6446\uFF0C\u5185\u9646\u7684\u6C34\u9762\u6709\u5C0F\u6CE2"},{name:"\u5F3A\u98CE",en:"Strong breeze",mps:[10.8,13.8],kmh:[39,49],land:"\u5927\u6811\u679D\u6447\u52A8\uFF0C\u7535\u7EBF\u547C\u547C\u6709\u58F0\uFF0C\u4E3E\u4F1E\u56F0\u96BE"},{name:"\u75BE\u98CE",en:"Near gale",mps:[13.9,17.1],kmh:[50,61],land:"\u5168\u6811\u6447\u52A8\uFF0C\u8FCE\u98CE\u6B65\u884C\u611F\u89C9\u4E0D\u4FBF"},{name:"\u5927\u98CE",en:"Gale",mps:[17.2,20.7],kmh:[62,74],land:"\u5C0F\u679D\u6298\u65AD\uFF0C\u4EBA\u8FCE\u98CE\u524D\u884C\u611F\u89C9\u963B\u529B\u751A\u5927"},{name:"\u70C8\u98CE",en:"Strong gale",mps:[20.8,24.4],kmh:[75,88],land:"\u70DF\u56F1\u9876\u90E8\u53CA\u5C4B\u74E6\u79FB\u52A8\uFF0C\u5C0F\u5C4B\u906D\u53D7\u635F\u574F"},{name:"\u72C2\u98CE",en:"Storm",mps:[24.5,28.4],kmh:[89,102],land:"\u9646\u4E0A\u5C11\u89C1\uFF0C\u53EF\u4F7F\u6811\u6728\u8FDE\u6839\u62D4\u8D77\uFF0C\u5EFA\u7B51\u7269\u53D7\u635F\u4E25\u91CD"},{name:"\u66B4\u98CE",en:"Violent storm",mps:[28.5,32.6],kmh:[103,117],land:"\u9646\u4E0A\u5F88\u5C11\u89C1\uFF0C\u7834\u574F\u4E25\u91CD"},{name:"\u53F0\u98CE",en:"Typhoon",mps:[32.7,36.9],kmh:[118,133],land:"\u9646\u4E0A\u7EDD\u5C11\uFF0C\u6467\u6BC1\u529B\u6781\u5927"},{name:"\u53F0\u98CE",en:"Typhoon",mps:[37,41.4],kmh:[134,149],land:"\u9646\u4E0A\u7F55\u89C1\uFF0C\u6467\u6BC1\u529B\u6781\u5927"},{name:"\u5F3A\u53F0\u98CE",en:"Severe typhoon",mps:[41.5,46.1],kmh:[150,166],land:"\u9646\u4E0A\u7F55\u89C1\uFF0C\u6467\u6BC1\u529B\u6781\u5927"},{name:"\u5F3A\u53F0\u98CE",en:"Severe typhoon",mps:[46.2,50.9],kmh:[167,183],land:"\u9646\u4E0A\u7F55\u89C1\uFF0C\u6467\u6BC1\u529B\u6781\u5927"},{name:"\u8D85\u5F3A\u53F0\u98CE",en:"Super typhoon",mps:[51,56],kmh:[184,201],land:"\u9646\u4E0A\u7EDD\u5C11\uFF0C\u6467\u6BC1\u529B\u6781\u5927"},{name:"\u8D85\u5F3A\u53F0\u98CE",en:"Super typhoon",mps:[56.1,61.2],kmh:[202,220],land:"\u9646\u4E0A\u7EDD\u5C11\uFF0C\u6467\u6BC1\u529B\u6781\u5927"}],sn=1,cn=Ci.length,uh=3,dh=["#5cc97a","#5cc97a","#5cc97a","#f2c94c","#f2c94c","#f2c94c","#f2994a","#f2994a","#f2994a","#eb5757","#eb5757","#eb5757","#b45cf0","#b45cf0","#b45cf0","#b45cf0","#b45cf0"],Md={smoothK:4},fe={leaves:[1.6,6.8],dust:[3.8,6.2],paper:[3.8,5.6],twigs:[5.8,9.5],planks:[10.5,13],rubble:[9,12],streaks:[2.4,11],overcast:[5.2,9.2],storm:[9.5,14],rain:[8.6,12.5],shake:[7,15],lightning:11,tileMin:8.5,tileMax:12.8,tileHyst:1.2,chimneyCap:8.9,windowWindward:10,windowAll:11.5,fenceRattle:5.5,fenceFly:12,twigBreakMin:8,twigBreakSpan:1.2,twigHyst:1.5,treeFallHyst:1.5},Ke={flagpole:[-11,-2],cabin:[8.5,-4.5],anemometer:[-1.2,9.2],fence:{z:5.8,x0:-8.5,x1:1.2},trees:[{kind:"oak",pos:[-6,-7],height:9,trunkR:.5,segs:5,flexibility:.05,branches:4,fallLevel:10.8,leaf:[4164159,5217604,6270538]},{kind:"young",pos:[-2.5,3],height:5,trunkR:.22,segs:4,flexibility:.22,branches:3,fallLevel:9.5,leaf:[7323466,9424986,6270538]},{kind:"sapling",pos:[.8,-4.5],height:2.5,trunkR:.07,segs:4,flexibility:.7,branches:2,fallLevel:1/0,leaf:[10212442,9424986]}]},_s={fov:42,pos:[-7,6.2,25],target:[-.5,3.2,-2],minDistance:8,maxDistance:70},Iy={fov:42,pos:[-16,10,40],target:[-3,2.8,-3],minDistance:6,maxDistance:120},_a=[{id:"country",label:"\u4E61\u6751",camera:_s},{id:"city",label:"\u57CE\u5E02",camera:Iy}],ya={country:{shadow:30,fog:[90,450],rain:{mode:"box",x:[-30,30],y:[12,19],z:[-16,20],killX:32,rippleZ:[-14,16],len:.05,alpha:.55},bolt:{x:[-18,18],y:14,z:[-46,-12]}},city:{shadow:46,fog:[70,380],rain:{mode:"volume",land:[-26,34,-16,18],fall:3.5,killX:40,rippleZ:[-14,16],len:.032,alpha:.42},bolt:{x:[-30,30],y:55,z:[-70,-30]}}},Pi={w:2.8,h:1.8,nx:25,ny:17,poleH:8,mass:.2,drag:.175,stream:.0125,iterations:4,damping:.985},zr={size:260,segments:110},bn={grass:22e3,leaves:600,dust:500,paper:20,shards:60,debris:80,streaks:450,smoke:70,bags:80,rain:2e3,ripples:160,clouds:170,bgTrees:70},ai={skyClear:{top:3112928,bottom:13821942},skyOvercast:{top:6713726,bottom:10134701},skyStorm:{top:2501683,bottom:5661027},rain:12900070},Ii={stage:{carRock:6.5,carAlarm:9,carGlass:[11.6,12.8],carSlide:[12.4,13.4],vanTip:12.8,carTip:[14.3,14.9],carToss:[15.8,16.4],hyst:1.2,bikeSpin:3.2,bikeRattle:5,bikeFall:[6.5,7.9],bikeSlide:10.5,bikeFly:[11.8,12.8],ebikeRattle:6,ebikeAlarm:9,ebikeFall:[9.3,9.95],ebikeSlide:12.5,ebikeFly:[14.4,14.9],binLid:2.8,binRattle:6,binTip:[8.6,9.6],binRoll:9.8,binFly:12.8,window:[9.5,13.4],windowHyst:1.5,awningFlap:4.2,awningTear:[8.8,9.9],bladeSwing:4,bladeTear:[10.5,11.9],billboard:11.8,billboardHyst:1.5,shelterGlass:[11.8,12.8],poleSway:5},layout:{road:{x0:-70,x1:70,z0:-3,z1:6},walkH:.15,farWalk:[-8,-3],nearWalk:[6,11],buildingLine:-8,crosswalk:0,flagpole:[-27,-5.6],anemometer:[-25,12,-9.6],smoke:[-5,15.3,-11.5],buildings:[{x:-34,w:12,d:12,h:12,style:0,shop:"\u4FBF\u5229\u5E97",awning:["#2a9df4","#ffffff"],blade:"24h \u4FBF\u5229\u5E97"},{x:-22,w:12,d:14,h:21,style:1,shop:"\u5170\u5DDE\u62C9\u9762",awning:["#d7263d","#ffd84d"],blade:"\u5170\u5DDE\u62C9\u9762"},{x:-10,w:10,d:12,h:15,style:2,shop:"\u767E\u59D3\u836F\u623F",blade:"\u836F\u623F \u533B\u4FDD"},{x:0,w:12,d:12,h:15,style:3,shop:"\u5FEB\u9012\u9A7F\u7AD9",blade:"\u5FEB\u9012 \u9A7F\u7AD9",billboard:!0},{x:12,w:10,d:14,h:18,style:1,shop:"\u9C9C\u679C\u4E50\u56ED",awning:["#27ae60","#ffffff"]},{x:22,w:12,d:12,h:24,style:0,shop:"\u53D1\u578B\u8BBE\u8BA1",blade:"\u526A\u67D3 \u70EB"},{x:-48,w:14,d:14,h:18,style:2,shop:"\u4E94\u91D1\u4EA4\u7535"},{x:-62,w:14,d:12,h:27,style:3,shop:"\u70DF\u9152\u8D85\u5E02"},{x:34,w:14,d:14,h:15,style:2,shop:"\u56FE\u6587\u5FEB\u5370"},{x:48,w:14,d:12,h:21,style:0,shop:"\u624B\u673A\u7EF4\u4FEE"}],cars:[{kind:"sedan",color:15921904,x:-22,z:-.6,heading:90},{kind:"suv",color:2845872,x:-17,z:-.6,heading:90},{kind:"van",color:14277340,x:-6,z:-.5,heading:90},{kind:"hatch",color:12597547,x:14,z:-.6,heading:90},{kind:"sedan",color:4869975,x:19,z:-.6,heading:90},{kind:"sedan",color:4146252,x:-14,z:3.5,heading:0,strip:"lane"},{kind:"sedan",color:16053490,x:7.6,z:3.5,heading:0,strip:"lane"},{kind:"hatch",color:2792948,x:13.2,z:3.5,heading:0,strip:"lane"},{kind:"taxi",color:16171843,x:18.4,z:3.5,heading:0,strip:"lane"}],bikes:[{x:-17.5,z:9,color:14100029},{x:-16.25,z:9,color:2781896},{x:-15,z:9,color:2039587},{x:-13.75,z:9,color:15965202},{x:-12.5,z:9,color:2600544},{x:-20,z:10.4,color:9323693,lean:!0},{x:-8.2,z:10.4,color:3426654,lean:!0}],ebikes:[{x:7,z:9.3,color:15921904},{x:8.1,z:9.3,color:14100029},{x:9.2,z:9.3,color:2781896,box:!0},{x:10.3,z:9.3,color:2039587}],bins:[{x:-4.5,z:-4.8,color:2381513},{x:-3.5,z:-4.8,color:2792778},{x:-2.5,z:-4.8,color:13644844},{x:-1.5,z:-4.8,color:5988456},{x:-6.6,z:9.9,color:2792778},{x:-5.4,z:9.9,color:2381513},{x:-4.2,z:9.9,color:5988456}],lampsFar:[-25,-13,-1,11,23,31].map(i=>[i,-3.6]),lampsNear:[-26,22].map(i=>[i,6.7]),trafficLight:[16.6,6.7],busShelter:[7,-6.6],binShelter:[-3,-4.8],trees:[{kind:"street",pos:[-22.2,-5.2],height:6.5,trunkR:.16,segs:4,flexibility:.26,branches:3,fallLevel:9.7,leaf:[6270538,7323466,5217604]},{kind:"street",pos:[-10.3,-5.2],height:7,trunkR:.18,segs:4,flexibility:.22,branches:3,fallLevel:10.7,leaf:[5217604,6270538,4164159]},{kind:"street",pos:[-.2,-5.2],height:6,trunkR:.15,segs:4,flexibility:.3,branches:3,fallLevel:9.8,leaf:[9424986,7323466,10212442]},{kind:"street",pos:[11.8,-5.2],height:8,trunkR:.22,segs:5,flexibility:.14,branches:4,fallLevel:10.8,leaf:[4164159,5217604,6270538]},{kind:"street",pos:[21.8,-5.2],height:6.5,trunkR:.16,segs:4,flexibility:.26,branches:3,fallLevel:9.9,leaf:[7323466,9424986,6270538]},{kind:"plaza",pos:[-27,17.5],height:6,trunkR:.15,segs:4,flexibility:.3,branches:3,fallLevel:10.3,leaf:[8372298,10212442,7323466]},{kind:"plaza",pos:[25,16],height:6.5,trunkR:.16,segs:4,flexibility:.26,branches:3,fallLevel:10.5,leaf:[6270538,7323466,5217604]}]}};var Se=(i,t,e)=>i<t?t:i>e?e:i,_e=(i,t,e)=>i+(t-i)*e,ce=(i,t,e)=>{let n=Se((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ea=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function Ve(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function mn(i,t=0){return .55*Math.sin(i*.9+t*1.3)+.3*Math.sin(i*2.3+t*3.7+1.7)+.15*Math.sin(i*5.7+t*.7+4.1)}function va(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function ys(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=va(e,n),c=va(e+1,n),h=va(e,n+1),u=va(e+1,n+1);return _e(_e(l,c,o),_e(h,u,o),a)}var Li=class{constructor(t=0,e=120,n=14){this.x=t,this.v=0,this.target=t,this.k=e,this.c=n}update(t){let e=Math.min(t,.1);for(;e>0;){let n=Math.min(e,.008333333333333333);this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*n,this.x+=this.v*n,e-=n}return this.x}},fh=new R,Ly=new R,Ed=new de,Ma=new nn;function Kn(i,t,e,n){return{pos:i.clone(),vel:e.clone(),quat:t.clone(),angVel:n.clone(),restQuat:t.clone(),resting:!1,restT:0,bounced:!1}}function Gn(i,t,e,n={}){let s=n.drag??1.5,r=n.factor??.85,o=n.ground??.03;if(i.resting){i.restT+=t,i.restT<.35&&i.quat.slerp(i.restQuat,Math.min(1,t*10));return}e.atHeight(i.pos.y,fh),i.vel.x+=(fh.x*r-i.vel.x)*s*t,i.vel.z+=(fh.z*r-i.vel.z)*s*t,i.vel.y-=9.8*t,i.pos.addScaledVector(i.vel,t);let a=i.angVel.length();a>1e-4&&(Ed.setFromAxisAngle(Ly.copy(i.angVel).multiplyScalar(1/a),a*t),i.quat.premultiply(Ed)),i.pos.y<=o&&(i.pos.y=o,i.vel.y<-2&&!i.bounced?(i.vel.y*=-.3,i.vel.x*=.55,i.vel.z*=.55,i.angVel.multiplyScalar(.4),i.bounced=!0):(i.resting=!0,i.restT=0,i.vel.set(0,0,0),i.angVel.set(0,0,0),Ma.setFromQuaternion(i.quat,"YXZ"),Ma.x=0,Ma.z=0,i.restQuat.setFromEuler(Ma)))}var ba=Ci.map(i=>(i.mps[0]+i.mps[1])/2),Dy=Ci[Ci.length-1].mps[1];function bd(i){let t=Se(Math.floor(i-1),0,ba.length-2),e=Se(i-1-t,0,1);return ba[t]+(ba[t+1]-ba[t])*e}function wd(i){return Se(.3+.7*Math.pow(Se(i/10,0,1),.6),.3,1)}function Sd(){let i={level:sn,shown:sn,mean:0,speed:0,gust:0,intensity:0,time:0};function t(r,o=!1){i.level=Se(r,sn,cn),o&&(i.shown=i.level,i.mean=bd(i.shown))}function e(r){i.shown=Ea(i.shown,i.level,Md.smoothK,r),Math.abs(i.shown-i.level)<.002&&(i.shown=i.level),i.mean=bd(i.shown),i.intensity=Se(i.mean/Dy,0,1),i.time+=r*(.45+i.shown*.09);let o=.12+.33*i.intensity;i.gust=o*mn(i.time),i.speed=Math.max(i.mean*.3,i.mean*(1+i.gust))}function n(r,o){return o.set(i.speed*wd(r),0,0)}function s(r,o){let a=wd(r.y),l=.12+.3*i.intensity,c=Math.sin(r.x*1.3-i.time*6+r.z*.7)*.6+Math.sin(r.x*3.1-i.time*13)*.4,h=1+l*c+.6*l*i.gust;return o.set(i.speed*a*h,i.speed*l*.25*a*Math.sin(r.z*1.7+i.time*4.1),i.speed*l*.35*a*Math.sin(r.y*1.9-i.time*3.3+r.x*.5))}return{state:i,setLevel:t,update:e,atHeight:n,sample:s}}var Td=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Ad=`
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform float uSun;
uniform float uFlash;
uniform float uOvercast;
varying vec3 vWorld;
void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  float h = clamp(dir.y, 0.0, 1.0);
  // \u8D34\u8FD1\u5730\u5E73\u7EBF\u7684\u4E00\u6BB5\u4FDD\u6301\u96FE\u8272\uFF0C\u5F80\u4E0A\u624D\u9010\u6E10\u53D8\u6210\u5929\u9876\u8272\uFF0C\u548C\u8FDC\u5904\u5730\u9762\u7684\u96FE\u63A5\u5F97\u4E0A
  float k = smoothstep(0.0, mix(0.4, 0.12, uOvercast), h);
  vec3 col = mix(uBottom, uTop, k);
  float sd = max(dot(dir, uSunDir), 0.0);
  float glow = pow(sd, 4000.0) * 2.2 + pow(sd, 60.0) * 0.35 + pow(sd, 6.0) * 0.1;
  col += uSun * glow * vec3(1.0, 0.96, 0.88);
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Rd=`
attribute vec3 aOffset;
attribute float aScale;
attribute float aRot;
attribute float aAlpha;
attribute float aShade;
attribute float aPhase;
attribute float aStorm;
attribute vec2 aUv;
uniform float uGrow;
uniform float uTime;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float g0 = clamp((uGrow - aPhase * 0.6) / 0.4, 0.0, 1.0);
  float g = mix(1.0, 1.0 - pow(1.0 - g0, 3.0), aStorm);
  vec2 corner = position.xy;
  float c = cos(aRot);
  float s = sin(aRot);
  vec2 rc = mat2(c, -s, s, c) * corner * aScale * g;
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  mv.x += rc.x;
  mv.y += rc.y + sin(uTime * 0.3 + aPhase * 12.0) * 0.25 * g;
  gl_Position = projectionMatrix * mv;
  vUv = (uv + aUv) * 0.5;
  vAlpha = aAlpha * g;
  vShade = aShade;
  vCorner = corner;
}`,Cd=`
uniform sampler2D uMap;
uniform float uDark;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  vec3 col = mix(vec3(1.7), vec3(0.45, 0.5, 0.6), vShade);
  col *= 0.9 + 0.2 * (vCorner.y + 0.5); // \u4E0A\u4EAE\u4E0B\u6697
  col = mix(col, col * vec3(0.36, 0.38, 0.42), uDark);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Pd=`
attribute vec3 aOffset;
attribute vec3 aVel;
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  vec3 vv = (modelViewMatrix * vec4(aVel, 0.0)).xyz;
  vec2 dir = vv.xy;
  if (length(dir) < 1e-4) dir = vec2(0.0, 1.0);
  dir = normalize(dir);
  vec2 p = position.xy * vec2(2.6, 0.55) * aSize; // \u957F\u8FB9\u6CBF\u8FD0\u52A8\u65B9\u5411
  mv.x += dir.x * p.x - dir.y * p.y;
  mv.y += dir.y * p.x + dir.x * p.y;
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vColor = aColor;
  vAlpha = aAlpha;
}`,Id=`
uniform sampler2D uMap;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ld=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
uniform float uScale; // \u50CF\u7D20 / \u5355\u4F4D\u957F\u5EA6\uFF08\u5728\u6DF1\u5EA6 1 \u5904\uFF09
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(0.0, aSize * uScale / -mv.z);
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
  vAlpha = aAlpha;
}`,Dd=`
uniform sampler2D uMap;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float a = texture2D(uMap, gl_PointCoord).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ud=`
attribute vec3 aOffset;
attribute vec2 aRot; // cos, sin
attribute vec3 aParams; // \u9AD8\u5EA6, \u76F8\u4F4D, \u8272\u8C03
uniform float uTime;
uniform float uWind; // 0 ~ 1.5\uFF0C\u5DF2\u6309\u7EA7\u522B\u6620\u5C04
uniform float uWave; // \u884C\u6CE2\u901F\u5EA6
varying vec2 vUv;
varying float vTint;
varying vec3 vNormalW;
void main() {
  float h = aParams.x;
  float k = uv.y * uv.y;
  vec3 p = position; // \u5BBD 1\u3001\u9AD8 1 \u7684\u7AD6\u6761\uFF0C\u5E95\u8FB9\u5728 y = 0
  p.x *= 0.085 * (1.0 - uv.y * 0.8);
  p.y *= h;
  float t = uTime;
  float sway = sin(t * (1.5 + uWind * 5.0) + aParams.y) * 0.5 + sin(t * (3.1 + uWind * 9.0) + aParams.y * 2.3) * 0.3;
  float wave = sin(aOffset.x * 0.45 - t * uWave + aOffset.z * 0.1);
  float gust = max(wave, 0.0);
  float lean = 0.05 + uWind * (0.28 + 0.2 * sway + 0.35 * gust * gust);
  float c = aRot.x;
  float s = aRot.y;
  vec3 rp = vec3(p.x * c, p.y, -p.x * s);
  rp.x += lean * k * h;
  vec3 wp = aOffset + rp;
  vNormalW = vec3(s, 0.0, c);
  vUv = uv;
  vTint = aParams.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,Fd=`
uniform float uLight; // \u65E5\u5149 / \u534A\u7403\u5149\u7684\u6574\u4F53\u660E\u6697
uniform vec3 uSunDir;
varying vec2 vUv;
varying float vTint;
varying vec3 vNormalW;
void main() {
  vec3 dark = vec3(0.07, 0.21, 0.06);
  vec3 light = vec3(0.30, 0.58, 0.15);
  vec3 col = mix(dark, light, vUv.y * 0.85 + 0.15);
  col = mix(col, col * vec3(1.2, 1.05, 0.6), vTint * 0.45); // \u4E00\u90E8\u5206\u8349\u504F\u9EC4
  float l = 0.55 + 0.45 * abs(dot(normalize(vNormalW), uSunDir));
  gl_FragColor = vec4(col * l * uLight, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Nd=`
attribute vec3 aOffset;
attribute vec4 aQuat;
attribute vec2 aSize;
attribute vec3 aColor;
attribute float aAlpha;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vNormalW;
vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() {
  vec3 p = position * vec3(aSize.x, aSize.y, 1.0);
  vec3 wp = qrot(aQuat, p) + aOffset;
  vNormalW = qrot(aQuat, vec3(0.0, 0.0, 1.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  vUv = uv;
  vColor = aColor;
  vAlpha = aAlpha;
}`,Od=`
uniform float uLight;
uniform vec3 uSunDir;
uniform float uShape;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vNormalW;
void main() {
  float a = 1.0;
  if (uShape < 0.5) {
    float x = abs(vUv.x - 0.5) * 2.0;
    float halfW = sin(vUv.y * 3.14159);
    a = 1.0 - smoothstep(halfW - 0.14, halfW, x);
  }
  if (a * vAlpha < 0.02) discard;
  float l = 0.55 + 0.45 * abs(dot(normalize(vNormalW), uSunDir));
  gl_FragColor = vec4(vColor * l * uLight, a * vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Bd=`
attribute vec3 aOffset;
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying vec2 vUv;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  mv.xy += position.xy * aSize;
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vAlpha = aAlpha;
  vColor = aColor;
}`,kd=`
uniform sampler2D uMap;
uniform float uLight;
varying vec2 vUv;
varying float vAlpha;
varying vec3 vColor;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor * uLight, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function On(i,{mip:t=!1,repeat:e=!1}={}){let n=new Jo(i);return n.colorSpace=Cn,e&&(n.wrapS=n.wrapT=Ar),t||(n.minFilter=Zn,n.generateMipmaps=!1),n}function zd(i=64){let t=Nn(i,i),e=t.getContext("2d"),n=i/2,s=e.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,0.85)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,i,i),On(t)}function Hd(i=512){let t=Nn(i,i),e=t.getContext("2d"),n=i/2,s=Ve(7);e.globalCompositeOperation="lighter";for(let r=0;r<2;r++)for(let o=0;o<2;o++){let a=o*n+n/2,l=r*n+n/2,c=9+Math.floor(s()*4);for(let h=0;h<c;h++){let u=s()*Math.PI*2,d=s()*n*.22,p=a+Math.cos(u)*d,g=l+Math.sin(u)*d*.75,_=n*(.16+s()*.1),m=.5+s()*.35,f=e.createRadialGradient(p,g,0,p,g,_);f.addColorStop(0,`rgba(255,255,255,${m.toFixed(3)})`),f.addColorStop(.6,`rgba(255,255,255,${(m*.45).toFixed(3)})`),f.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=f,e.fillRect(p-_,g-_,_*2,_*2)}}return On(t,{mip:!0})}function Vd(i=64){let t=Nn(i,i),e=t.getContext("2d"),n=i/2,s=e.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.58,"rgba(255,255,255,0)"),s.addColorStop(.7,"rgba(255,255,255,0.9)"),s.addColorStop(.82,"rgba(255,255,255,0.3)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,i,i),On(t)}function Gd(i=128,t=32){let e=Nn(i,t),n=e.getContext("2d"),s=n.createImageData(i,t);for(let r=0;r<t;r++){let o=1-Math.abs((r+.5)/t-.5)*2;for(let a=0;a<i;a++){let l=Math.sin((a+.5)/i*Math.PI),c=Math.pow(l,1.6)*o*o,h=(r*i+a)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255,s.data[h+3]=Math.round(c*255)}}return n.putImageData(s,0,0),On(e)}function Wd(i=512,t=328){let e=Nn(i,t),n=e.getContext("2d"),s=Ve(21);n.fillStyle="#d7263d",n.fillRect(0,0,i,t);for(let o=0;o<t;o+=3)n.fillStyle=`rgba(255,255,255,${(.03+s()*.05).toFixed(3)})`,n.fillRect(0,o,i,1),n.fillStyle=`rgba(0,0,0,${(.02+s()*.05).toFixed(3)})`,n.fillRect(0,o+1,i,1);let r=n.createLinearGradient(0,0,i,0);return r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(60,0,10,0.22)"),n.fillStyle=r,n.fillRect(0,0,i,t),n.fillStyle="#fff6e8",n.beginPath(),n.arc(i*.2,t*.5,t*.26,0,Math.PI*2),n.fill(),n.fillStyle="#d7263d",n.beginPath(),n.arc(i*.2,t*.5,t*.19,0,Math.PI*2),n.fill(),n.fillStyle="#ffd84d",n.beginPath(),n.arc(i*.2,t*.5,t*.12,0,Math.PI*2),n.fill(),n.fillStyle="rgba(120,10,25,0.35)",n.fillRect(0,0,i,6),n.fillRect(0,t-6,i,6),On(e,{mip:!0})}var Hr='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';function lr(i,t,e,n,s,r,o=2){for(let a=0;a<s;a++)i.fillStyle=n()<.5?`rgba(255,255,255,${r})`:`rgba(0,0,0,${r})`,i.fillRect(n()*t,n()*e,1+n()*o,1+n()*o)}var ph=["#d8c7a8","#cfd2d6","#b9785f","#dde3e8"],mh=.492;function Xd(i){let e=Nn(128,128),n=e.getContext("2d"),s=Ve(300+i);if(n.fillStyle=ph[i%ph.length],n.fillRect(0,0,128,128),lr(n,128,128,s,260,.05),n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(0,123,128,5),i%ph.length===1){n.fillStyle="rgba(0,0,0,0.07)";for(let a=0;a<128;a+=16)n.fillRect(0,a,128,1)}let r=128*.215,o=128*.785;return n.fillStyle="#e9ecef",n.fillRect(r,r,o-r,o-r),n.fillStyle="#0f151c",n.fillRect(r+5,r+5,o-r-10,o-r-10),n.fillStyle="#d5d9dd",n.fillRect(128/2-2,r+5,4,o-r-10),On(e,{mip:!0,repeat:!0})}function qd(){let t=Nn(128,128),e=t.getContext("2d"),n=Ve(311);e.fillStyle="#b3bac1",e.fillRect(0,0,128,128),lr(e,128,128,n,200,.05),e.fillStyle="rgba(0,0,0,0.14)",e.fillRect(0,122,128,6);for(let[s,r]of[[14,40],[74,40]])e.fillStyle=n()<.3?"#e8d9a8":"#4d5c69",e.fillRect(s,34,r,58);return On(t,{mip:!0,repeat:!0})}function Yd(){let e=Nn(1024,256),n=e.getContext("2d"),s=Ve(322);n.fillStyle="#cfc8ba",n.fillRect(0,0,1024,256),lr(n,1024,256,s,500,.05),n.fillStyle="rgba(0,0,0,0.1)",n.fillRect(0,0,1024,62);let r=(o,a,l,c)=>{n.fillStyle="#8f959b",n.fillRect(o,l,a-o,c-l);let h=n.createLinearGradient(o,l,a,c);h.addColorStop(0,"#22313c"),h.addColorStop(1,"#3c5566"),n.fillStyle=h,n.fillRect(o+6,l+6,a-o-12,c-l-12),n.fillStyle="rgba(255,255,255,0.10)";let u=(o+a)/2;n.beginPath(),n.moveTo(u-70,c-6),n.lineTo(u-10,l+6),n.lineTo(u+30,l+6),n.lineTo(u-30,c-6),n.closePath(),n.fill()};for(let[o,a]of[[30,330],[560,994]]){r(o,a,74,250),n.save(),n.beginPath(),n.rect(o+6,74,a-o-12,176),n.clip();let l=["#c96a3a","#e0b34a","#5a9a6a","#d9d2c2","#3f6fa8"];for(let c=o+10;c<a-30;c+=26+s()*20){n.fillStyle=l[Math.floor(s()*l.length)],n.globalAlpha=.55;let h=16+s()*34;n.fillRect(c,244-h,14+s()*12,h),n.fillRect(c,176-h*.6,14+s()*12,h*.6)}n.restore(),n.globalAlpha=1,n.fillStyle="rgba(230,225,215,0.8)",n.fillRect(o+6,184,a-o-12,3)}return r(360,540,40,250),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(516,130,5,70),On(e,{mip:!0})}function gh(i,{bg:t="#d7263d",fg:e="#ffffff"}={}){let r=Nn(512,128),o=r.getContext("2d");o.fillStyle=t,o.fillRect(0,0,512,128);let a=o.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(255,255,255,0.2)"),a.addColorStop(1,"rgba(0,0,0,0.2)"),o.fillStyle=a,o.fillRect(0,0,512,128);let l=84;for(o.font=`700 ${l}px ${Hr}`;o.measureText(i).width>464&&l>30;)l-=4,o.font=`700 ${l}px ${Hr}`;return o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",o.fillText(i,512/2,128/2+4),o.strokeStyle="rgba(255,255,255,0.45)",o.lineWidth=5,o.strokeRect(7,7,498,114),On(r,{mip:!0})}function Zd(i,{bg:t="#d7263d",fg:e="#ffffff"}={}){let r=Nn(128,512),o=r.getContext("2d");o.fillStyle=t,o.fillRect(0,0,128,512);let a=o.createLinearGradient(0,0,128,0);a.addColorStop(0,"rgba(0,0,0,0.22)"),a.addColorStop(.5,"rgba(255,255,255,0.12)"),a.addColorStop(1,"rgba(0,0,0,0.22)"),o.fillStyle=a,o.fillRect(0,0,128,512);let l=[...i.replace(/\s/g,"")],c=l.length<=3?104:88;return o.font=`700 ${c}px ${Hr}`,o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",l.forEach((h,u)=>o.fillText(h,128/2,512/2+(u-(l.length-1)/2)*(c*1.12))),On(r,{mip:!0})}function $d(){let e=Nn(1024,432),n=e.getContext("2d"),s=n.createLinearGradient(0,0,1024,432);s.addColorStop(0,"#1b6fd0"),s.addColorStop(1,"#37c6d9"),n.fillStyle=s,n.fillRect(0,0,1024,432),n.fillStyle="#ffd84d",n.beginPath(),n.arc(1024*.8,432*.3,78,0,Math.PI*2),n.fill(),n.fillStyle="rgba(12,38,80,0.75)";for(let r=0;r<14;r++){let o=46+r*37%40,a=90+r*83%150;n.fillRect(40+r*70,432-a,o,a)}return n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",n.font=`700 150px ${Hr}`,n.fillText("\u57CE\u5E02\u5E7F\u573A",1024/2,432*.4),n.font=`500 52px ${Hr}`,n.fillStyle="rgba(255,255,255,0.9)",n.fillText("\u98CE\u91CC\u96E8\u91CC \xB7 \u5BB6\u5728\u8FD9\u91CC",1024/2,432*.66),On(e,{mip:!0})}function Kd(i){let n=Nn(2048,132),s=n.getContext("2d"),r=Ve(333),o=c=>(c+70)/140*2048,a=c=>(c+3)/9*132;s.fillStyle="#2e3236",s.fillRect(0,0,2048,132),lr(s,2048,132,r,7e3,.07,3),s.fillStyle="rgba(255,255,255,0.045)";for(let c of[2.5,4.4])s.fillRect(0,a(c-.3),2048,a(c+.3)-a(c-.3));let l=(c,h,u,d,p=.85)=>{s.fillStyle=`rgba(245,245,240,${p})`,s.fillRect(Math.min(o(c),o(u)),Math.min(a(h),a(d)),Math.abs(o(u)-o(c)),Math.abs(a(d)-a(h)))};l(-70,-2.8,70,-2.65),l(-70,5.65,70,5.8),l(-70,1.42,70,1.57);for(let c of i)l(c-.06,-2.65,c+.06,1.3);l(16.2,1.7,16.6,5.65);for(let c=-2.3;c<5.6;c+=.9)l(-1.5,c,1.5,c+.45,.9);return On(n,{mip:!0})}function Jd(){let t=Nn(256,256),e=t.getContext("2d"),n=Ve(344);e.fillStyle="#bcb9b3",e.fillRect(0,0,256,256);let s=4,r=256/s;for(let o=0;o<s;o++)for(let a=0;a<s;a++)e.fillStyle=`rgba(${n()<.5?"255,255,255":"0,0,0"},${(.02+n()*.05).toFixed(3)})`,e.fillRect(a*r,o*r,r,r);lr(e,256,256,n,900,.06),e.fillStyle="rgba(0,0,0,0.22)";for(let o=0;o<=s;o++)e.fillRect(o*r-1,0,2,256),e.fillRect(0,o*r-1,256,2);return On(t,{mip:!0,repeat:!0})}function Qd(){let t=Nn(128,128),e=t.getContext("2d");return e.fillStyle="#6d7276",e.fillRect(0,0,128,128),lr(e,128,128,Ve(355),1800,.07),On(t,{mip:!0,repeat:!0})}function jd(i,t){let s=Nn(128,64),r=s.getContext("2d"),o=8;for(let l=0;l<o;l++)r.fillStyle=l%2?t:i,r.fillRect(l*128/o,0,128/o,64);let a=r.createLinearGradient(0,0,0,64);return a.addColorStop(0,"rgba(0,0,0,0.22)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.16)"),r.fillStyle=a,r.fillRect(0,0,128,64),On(s,{mip:!0})}var wa=new R(-.4,.62,.68).normalize(),tf=.5;function Uy(i){return i<.06?1:i<.12?.25:i<.2?.85:Math.max(0,1-(i-.2)/(tf-.2))}function ef(i){let t=Ve(11);for(let tt=0;tt<371;tt++)t();let e={uTop:{value:new Wt(ai.skyClear.top)},uBottom:{value:new Wt(ai.skyClear.bottom)},uSunDir:{value:wa.clone()},uSun:{value:1},uFlash:{value:0},uOvercast:{value:0}},n=new Nt(new si(600,32,16),new ln({uniforms:e,vertexShader:Td,fragmentShader:Ad,side:In,depthWrite:!1}));n.frustumCulled=!1,i.add(n);let s=new qo(ai.skyClear.bottom,90,450);i.fog=s;let r=new aa(14478591,5205306,.9);i.add(r);let o=new ha(16773596,2.3);o.position.copy(wa).multiplyScalar(80),o.target.position.set(0,0,0),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let a=o.shadow.camera;a.near=20,a.far=170,o.shadow.bias=-5e-4,o.shadow.normalBias=.03,i.add(o,o.target);let l=bn.clouds,c=24,h=new Float32Array(l*3),u=new Float32Array(l),d=new Float32Array(l),p=new Float32Array(l),g=new Float32Array(l),_=new Float32Array(l),m=new Float32Array(l),f=new Float32Array(l*2);for(let tt=0;tt<l;tt++){let Ct=tt>=c?1:0;Ct?(h[tt*3]=-90+t()*180,h[tt*3+1]=13+t()*10,h[tt*3+2]=-95+t()*83,u[tt]=11+t()*11,p[tt]=.55+t()*.35,g[tt]=.45+t()*.4):(h[tt*3]=-130+t()*260,h[tt*3+1]=20+t()*10,h[tt*3+2]=-150+t()*90,u[tt]=6+t()*6,p[tt]=.35+t()*.25,g[tt]=.1+t()*.2),d[tt]=t()*Math.PI*2,_[tt]=t(),m[tt]=Ct,f[tt*2]=Math.floor(t()*2),f[tt*2+1]=Math.floor(t()*2)}let E=new qe(1,1),x=new Zi;x.index=E.index,x.setAttribute("position",E.attributes.position),x.setAttribute("uv",E.attributes.uv),x.setAttribute("aOffset",new ze(h,3).setUsage(oi)),x.setAttribute("aScale",new ze(u,1)),x.setAttribute("aRot",new ze(d,1)),x.setAttribute("aAlpha",new ze(p,1)),x.setAttribute("aShade",new ze(g,1)),x.setAttribute("aPhase",new ze(_,1)),x.setAttribute("aStorm",new ze(m,1)),x.setAttribute("aUv",new ze(f,2)),x.instanceCount=l;let y=new ln({uniforms:{uMap:{value:Hd()},uGrow:{value:0},uTime:{value:0},uDark:{value:0}},vertexShader:Rd,fragmentShader:Cd,transparent:!0,depthWrite:!1}),L=new Nt(x,y);L.frustumCulled=!1,L.renderOrder=4,i.add(L);let T=bn.rain,w=new Float32Array(T*6),C=new Float32Array(T),b=new Float32Array(T),v=new Float32Array(T),I=new Float32Array(T),q=new Uint8Array(T),O=new Uint8Array(T),D=new $e;D.setAttribute("position",new Ie(w,3).setUsage(oi));let X=new Ir(D,new nr({color:ai.rain,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}));X.frustumCulled=!1,X.renderOrder=5,i.add(X);function B(tt,Ct,dt,St){let lt=nt.rain;if(lt.mode==="volume"){let xt=St?lt.fall:Math.random()*lt.fall;C[tt]=lt.land[0]+Math.random()*(lt.land[1]-lt.land[0])-Ct*xt,b[tt]=-dt*xt,v[tt]=lt.land[2]+Math.random()*(lt.land[3]-lt.land[2])}else C[tt]=lt.x[0]+Math.random()*(lt.x[1]-lt.x[0]),b[tt]=lt.y[0]+Math.random()*(lt.y[1]-lt.y[0]),v[tt]=lt.z[0]+Math.random()*(lt.z[1]-lt.z[0]);q[tt]=1,O[tt]=0}let J=bn.ripples,F=new Float32Array(J*3),it=new Float32Array(J),$=new Float32Array(J),K=new Float32Array(J*3),rt=new Float32Array(J).fill(1),U=new Float32Array(J).fill(1),j=new Wt(13625599);for(let tt=0;tt<J;tt++)F[tt*3+1]=-100,K[tt*3]=j.r,K[tt*3+1]=j.g,K[tt*3+2]=j.b;let ht=new $e;ht.setAttribute("position",new Ie(F,3).setUsage(oi)),ht.setAttribute("aColor",new Ie(K,3)),ht.setAttribute("aSize",new Ie(it,1).setUsage(oi)),ht.setAttribute("aAlpha",new Ie($,1).setUsage(oi));let pt=new ln({uniforms:{uMap:{value:Vd()},uScale:{value:300}},vertexShader:Ld,fragmentShader:Dd,transparent:!0,depthWrite:!1}),mt=new Ko(ht,pt);mt.frustumCulled=!1,mt.renderOrder=3,i.add(mt);let Bt=0;function Yt(tt,Ct){let dt=Bt;Bt=(Bt+1)%J,rt[dt]=0,U[dt]=.4+Math.random()*.3,F[dt*3]=tt,F[dt*3+1]=.08,F[dt*3+2]=Ct}let Tt=60,Xt=new Float32Array(Tt*6),G=new $e;G.setAttribute("position",new Ie(Xt,3).setUsage(oi));let H=new Ir(G,new nr({color:16777215,transparent:!0,opacity:0,blending:Io,depthWrite:!1,toneMapped:!1}));H.frustumCulled=!1,H.renderOrder=6,i.add(H);let P=new ca(14083839,0,180,2);i.add(P);let wt=0,ft=99,At=0,gt=null;function qt(){let tt=Ve(5e3+wt),Ct=nt.bolt,dt=Ct.x[0]+tt()*(Ct.x[1]-Ct.x[0]),St=Ct.y,lt=Ct.z[0]+tt()*(Ct.z[1]-Ct.z[0]),xt=dt+(tt()-.5)*12,vt=lt+(tt()-.5)*6,Zt=[new R(dt,St,lt)],kt=14;for(let k=1;k<=kt;k++){let st=k/kt,ut=k<kt?1:0;Zt.push(new R(_e(dt,xt,st)+(tt()-.5)*2.4*(1-st*.5)*ut,_e(St,0,st),_e(lt,vt,st)+(tt()-.5)*1.2*ut))}let se=0,V=(k,st)=>{for(let ut of[0,.45,-.45])Xt[se++]=k.x+ut,Xt[se++]=k.y,Xt[se++]=k.z,Xt[se++]=st.x+ut,Xt[se++]=st.y,Xt[se++]=st.z};for(let k=0;k<kt;k++)V(Zt[k],Zt[k+1]);let _t=3+Math.floor(tt()*5),W=Zt[_t].x,Q=Zt[_t].y,Pt=Zt[_t].z,Ot=tt()<.5?-1:1;for(let k=0;k<5;k++){let st=W+Ot*(.8+tt()),ut=Q-1.2-tt()*1.5,Ut=Pt+(tt()-.5)*1.2;V(new R(W,Q,Pt),new R(st,ut,Ut)),W=st,Q=ut,Pt=Ut}G.setDrawRange(0,se/3),G.attributes.position.needsUpdate=!0,P.position.set((dt+xt)/2,Math.max(6,St*.6),lt)}let Et=new Wt(ai.skyClear.top),S=new Wt(ai.skyOvercast.top),M=new Wt(ai.skyStorm.top),z=new Wt(ai.skyClear.bottom),et=new Wt(ai.skyOvercast.bottom),ct=new Wt(ai.skyStorm.bottom),nt=null;function Lt(tt){nt=tt,a.left=-tt.shadow,a.right=tt.shadow,a.top=tt.shadow,a.bottom=-tt.shadow,a.updateProjectionMatrix();for(let Ct=0;Ct<T;Ct++)q[Ct]=0,O[Ct]=1,I[Ct]=Math.random()*.5,w[Ct*6+1]=w[Ct*6+4]=-100;X.material.opacity=tt.rain.alpha}function yt(tt,Ct,dt){let St=Ct.state.shown,lt=ce(fe.overcast[0],fe.overcast[1],St),xt=ce(fe.storm[0],fe.storm[1],St),vt=0;St>=fe.lightning&&(At-=tt,At<=0&&(wt+=1,qt(),ft=0,At=(2+Math.random()*7)*(12/(St-9)),gt&&gt(St))),ft+=tt,ft<tf&&(vt=Uy(ft)),H.material.opacity=vt,H.visible=vt>.01,P.intensity=vt*2600,e.uTop.value.copy(Et).lerp(S,lt).lerp(M,xt),e.uBottom.value.copy(z).lerp(et,lt).lerp(ct,xt),e.uSun.value=1-lt*.9,e.uFlash.value=vt*.55,e.uOvercast.value=lt,s.color.copy(e.uBottom.value),s.near=_e(nt.fog[0],22,xt),s.far=_e(nt.fog[1],150,xt),o.intensity=_e(2.3,.9,lt)*(1-.55*xt),r.intensity=_e(.9,.72,lt)*(1-.3*xt)+vt*2.2;let Zt=Se(o.intensity/2.3*.75+r.intensity/.9*.25,0,1.3);y.uniforms.uGrow.value=lt,y.uniforms.uTime.value=dt,y.uniforms.uDark.value=Math.max(.6*lt,xt);let kt=Ct.state.speed*tt;for(let W=0;W<l;W++)h[W*3]+=kt*(m[W]?.3:.45),h[W*3]>150&&(h[W*3]-=300);x.attributes.aOffset.needsUpdate=!0;let se=ce(fe.rain[0],fe.rain[1],St),V=Math.round(T*se);if(X.visible=V>0,V>0){let W=Ct.state.speed*.95,Q=-(9+3*Ct.state.intensity),Pt=nt.rain.len,Ot=nt.rain.killX,k=nt.rain.rippleZ;for(let st=0;st<T;st++){let ut=st*6;if(st>=V){q[st]&&(q[st]=0,w[ut+1]=w[ut+4]=-100);continue}if(!q[st]){if(I[st]-=tt,I[st]>0){w[ut+1]=w[ut+4]=-100;continue}B(st,W,Q,O[st]===1)}if(C[st]+=W*tt,b[st]+=Q*tt,b[st]<=.2||C[st]>Ot){b[st]<=.2&&v[st]>k[0]&&v[st]<k[1]&&Yt(C[st],v[st]),q[st]=0,I[st]=Math.random()*.5,w[ut+1]=w[ut+4]=-100;continue}w[ut]=C[st],w[ut+1]=b[st],w[ut+2]=v[st],w[ut+3]=C[st]-W*Pt,w[ut+4]=b[st]-Q*Pt,w[ut+5]=v[st]}D.attributes.position.needsUpdate=!0}let _t=!1;for(let W=0;W<J;W++){if(rt[W]>=U[W])continue;rt[W]+=tt;let Q=Se(rt[W]/U[W],0,1);it[W]=.25+.9*Q,$[W]=.5*(1-Q),_t=!0}return _t&&(ht.attributes.aSize.needsUpdate=!0,ht.attributes.aAlpha.needsUpdate=!0,ht.attributes.position.needsUpdate=!0),{overcast:lt,storm:xt,flash:vt,light:Zt,rain:se,sunDir:wa}}return{update:yt,sun:o,hemi:r,sunDir:wa,setOnBolt:tt=>gt=tt,setProfile:Lt,setParticleScale:tt=>{pt.uniforms.uScale.value=tt}}}function vs(i,t){let e=new qe(1,1),n=new Zi;n.index=e.index,n.setAttribute("position",e.attributes.position),n.setAttribute("uv",e.attributes.uv),n.instanceCount=i;let s=new Nt(n,t);return s.frustumCulled=!1,{mesh:s,geo:n}}function Je(i,t,e,n){let s=new ze(e,n);return s.setUsage(oi),i.setAttribute(t,s),s}function Sa(i){return new ln({uniforms:{uLight:{value:1},uSunDir:{value:new R(0,1,0)},uShape:{value:i}},vertexShader:Nd,fragmentShader:Od,transparent:!0,side:on})}function nf(){return new ln({uniforms:{uMap:{value:zd()},uLight:{value:1}},vertexShader:Bd,fragmentShader:kd,transparent:!0,depthWrite:!1})}function sf(i,t){let e=Ve(5),n=new R,s=new R,r=new nn,o=new de,a=new re,l=new R(1,1,1),c=[],h=[],u=bn.leaves,d=new Float32Array(u*3),p=new Float32Array(u*3),g=new Float32Array(u*3),_=new Float32Array(u*3),m=new Float32Array(u*3),f=new Float32Array(u),E=new Uint8Array(u),x=new Float32Array(u),y=new Float32Array(u),L=new Float32Array(u*3),T=new Float32Array(u*4),w=new Float32Array(u),C=new Float32Array(u*2),b=new Float32Array(u*3),v=[5217604,7323466,14272586,14715452,9071151].map(N=>new Wt(N)),I=Ke.trees.map(N=>N.pos),q=N=>{let ee,Qt;if(e()<.6){let jt=I[Math.floor(e()*I.length)],Ft=e()*Math.PI*2,It=.6+e()*4.5;ee=jt[0]+Math.cos(Ft)*It,Qt=jt[1]+Math.sin(Ft)*It}else ee=-16+e()*30,Qt=-12+e()*22;d[N*3]=ee,d[N*3+1]=.015,d[N*3+2]=Qt};for(let N=0;N<u;N++){q(N),p.set(d.subarray(N*3,N*3+3),N*3),_[N*3]=-Math.PI/2,_[N*3+1]=e()*Math.PI*2,m[N*3]=(e()-.5)*10,m[N*3+1]=(e()-.5)*10,m[N*3+2]=(e()-.5)*10,f[N]=e()*10,y[N]=e(),w[N]=.9;let ee=.1+e()*.08;C[N*2]=ee,C[N*2+1]=ee*1.6;let Qt=v[Math.floor(e()*v.length)];b[N*3]=Qt.r,b[N*3+1]=Qt.g,b[N*3+2]=Qt.b,o.setFromEuler(r.set(_[N*3],_[N*3+1],0)),T.set([o.x,o.y,o.z,o.w],N*4),L.set(d.subarray(N*3,N*3+3),N*3)}let O=Sa(0);c.push(O),h.push(O);let D=vs(u,O);D.mesh.renderOrder=1,i.add(D.mesh);let X=Je(D.geo,"aOffset",L,3),B=Je(D.geo,"aQuat",T,4),J=Je(D.geo,"aAlpha",w,1);D.geo.setAttribute("aSize",new ze(C,2)),D.geo.setAttribute("aColor",new ze(b,3));let F=0,it=0;function $(N,ee,Qt=1){for(let jt=0;jt<ee;jt++){let Ft=it;it=(it+1)%u;let It=Ft*3;p[It]=N.x+(Math.random()-.5)*Qt*2,p[It+1]=Math.max(.2,N.y+(Math.random()-.5)*Qt*2),p[It+2]=N.z+(Math.random()-.5)*Qt*2,g[It]=Math.random()*2,g[It+1]=Math.random()*3,g[It+2]=(Math.random()-.5)*4,E[Ft]=1,x[Ft]=2.5+Math.random()*1.5}}function K(N,ee,Qt,jt){let Ft=Math.round(u*ce(fe.leaves[0],fe.leaves[1],jt));F=Ft;let It=ee.state.speed,bt=1.7,Vt=.6+jt*.12,Te=.5+jt*.12,Ki=3+jt*.45,un=jt/17*.05;for(let we=0;we<u;we++){let Gt=we*3,Zr=we*4;if(x[we]>0&&(x[we]-=N),we<Ft||x[we]>0){E[we]===0&&(p.set(d.subarray(Gt,Gt+3),Gt),g[Gt]=It*.5,g[Gt+1]=1+Math.random()*2,g[Gt+2]=(Math.random()-.5)*2),E[we]=1,s.set(p[Gt],p[Gt+1],p[Gt+2]),ee.sample(s,n);let Va=.85+.3*y[we];g[Gt]+=(n.x*Va-g[Gt])*bt*N,g[Gt+1]+=(n.y*Va-1.2-g[Gt+1])*1.5*N+Math.sin(Qt*7+f[we])*Vt*N,g[Gt+2]+=(n.z*Va-g[Gt+2])*bt*N+Math.cos(Qt*5.3+f[we]*2)*.5*Vt*N,p[Gt]+=g[Gt]*N,p[Gt+1]+=g[Gt+1]*N,p[Gt+2]+=g[Gt+2]*N,p[Gt+1]<.05&&(p[Gt+1]=.05,g[Gt+1]=Math.abs(g[Gt+1])*.4),p[Gt+1]>Ki&&(p[Gt+1]=Ki),(p[Gt]>26||Math.abs(p[Gt+2])>16)&&(p[Gt]=-26-Math.random()*4,p[Gt+1]=.3+Math.random()*(2+jt*.4),p[Gt+2]=-14+Math.random()*30),_[Gt]+=m[Gt]*Te*N,_[Gt+1]+=m[Gt+1]*Te*N,_[Gt+2]+=m[Gt+2]*Te*N,w[we]=1}else E[we]===1&&(E[we]=2);E[we]===2&&(g[Gt]*=1-Math.min(1,2*N),g[Gt+2]*=1-Math.min(1,2*N),g[Gt+1]=Math.max(g[Gt+1]-6*N,-1.5),p[Gt]+=g[Gt]*N,p[Gt+1]+=g[Gt+1]*N,p[Gt+2]+=g[Gt+2]*N,_[Gt]+=m[Gt]*.4*N,p[Gt+1]<=.015&&(E[we]=0,d[Gt]=Se(p[Gt],-20,24),d[Gt+1]=.015,d[Gt+2]=Se(p[Gt+2],-14,14),_[Gt]=-Math.PI/2),w[we]=1),E[we]===0&&(p.set(d.subarray(Gt,Gt+3),Gt),_[Gt]=-Math.PI/2+un*Math.sin(Qt*11+f[we]),w[we]=.9),L[Gt]=p[Gt],L[Gt+1]=p[Gt+1],L[Gt+2]=p[Gt+2],r.set(_[Gt],_[Gt+1],_[Gt+2]),T[Zr]=o.setFromEuler(r).x,T[Zr+1]=o.y,T[Zr+2]=o.z,T[Zr+3]=o.w}X.needsUpdate=!0,B.needsUpdate=!0,J.needsUpdate=!0}let rt=bn.dust,U=new Float32Array(rt*3),j=new Float32Array(rt),ht=new Float32Array(rt),pt=new Float32Array(rt),mt=new Float32Array(rt),Bt=new Float32Array(rt),Yt=new Float32Array(rt*3),Tt=new Float32Array(rt),Xt=new Float32Array(rt),G=new Float32Array(rt*3);for(let N=0;N<rt;N++)U[N*3]=-30+e()*60,U[N*3+1]=.05+e()*1.2,U[N*3+2]=-16+e()*34,ht[N]=e()*5,pt[N]=2+e()*3,mt[N]=.6+e()*1.2,Bt[N]=e()*10,j[N]=0,Yt.set(U.subarray(N*3,N*3+3),N*3);let H=nf();c.push(H);let P=vs(rt,H);P.mesh.renderOrder=2,i.add(P.mesh);let wt=Je(P.geo,"aOffset",Yt,3),ft=Je(P.geo,"aSize",Tt,1),At=Je(P.geo,"aAlpha",Xt,1),gt=Je(P.geo,"aColor",G,3),qt=0;function Et(N,ee){U[N*3]=-30-Math.random()*6,U[N*3+1]=.05+Math.random()*(.4+ee*.12),U[N*3+2]=-16+Math.random()*34,ht[N]=2+Math.random()*3,pt[N]=ht[N],mt[N]=.6+Math.random()*1.2,j[N]=0}function S(N,ee,Qt,jt){let Ft=ce(fe.dust[0],fe.dust[1],jt),It=ce(9,13,jt);if(qt=Ft,P.mesh.visible=Ft>.001,!P.mesh.visible)return;let bt=.3*Ft*(1-.6*It)+.22*It,Vt=_e(.72,.85,It),Te=_e(.63,.88,It),Ki=_e(.48,.9,It);for(let un=0;un<rt;un++){let we=un*3;ht[un]-=N,(ht[un]<=0||U[we]>30)&&Et(un,jt),j[un]+=(ee.atHeight(U[we+1],n).x*.5-j[un])*1.2*N,U[we]+=j[un]*N,U[we+1]+=Math.sin(Qt*1.3+Bt[un])*.2*N;let Gt=1-ht[un]/pt[un];Yt[we]=U[we],Yt[we+1]=U[we+1],Yt[we+2]=U[we+2],Tt[un]=mt[un]*(.5+.5*Gt)*(1+.6*Ft),Xt[un]=bt*Math.sin(Math.PI*Se(ht[un]/pt[un],0,1)),G[we]=Vt,G[we+1]=Te,G[we+2]=Ki}wt.needsUpdate=!0,ft.needsUpdate=!0,At.needsUpdate=!0,gt.needsUpdate=!0}let M=bn.paper,z=new Float32Array(M*3),et=new Float32Array(M*3),ct=new Float32Array(M*3),nt=new Float32Array(M*3),Lt=new Float32Array(M*3),yt=new Float32Array(M*4),tt=new Float32Array(M).fill(0),Ct=new Float32Array(M*2),dt=new Float32Array(M*3);for(let N=0;N<M;N++)Ct[N*2]=.21,Ct[N*2+1]=.3,dt[N*3]=.92,dt[N*3+1]=.9,dt[N*3+2]=.82,yt[N*4+3]=1,Lt[N*3+1]=-100,nt[N*3]=(e()-.5)*12,nt[N*3+1]=(e()-.5)*12,nt[N*3+2]=(e()-.5)*12;let St=Sa(1);c.push(St),h.push(St);let lt=vs(M,St);lt.mesh.renderOrder=1,i.add(lt.mesh);let xt=Je(lt.geo,"aOffset",Lt,3),vt=Je(lt.geo,"aQuat",yt,4),Zt=Je(lt.geo,"aAlpha",tt,1);lt.geo.setAttribute("aSize",new ze(Ct,2)),lt.geo.setAttribute("aColor",new ze(dt,3));let kt=-1;function se(N){z[N*3]=-26-Math.random()*6,z[N*3+1]=.05+Math.random()*.5,z[N*3+2]=-14+Math.random()*30,et[N*3]=0,et[N*3+1]=0,et[N*3+2]=0}function V(N,ee,Qt,jt){let Ft=Math.round(M*ce(fe.paper[0],fe.paper[1],jt));lt.mesh.visible=Ft>0;for(let It=0;It<M;It++){let bt=It*3,Vt=It*4;if(It>=Ft){tt[It]=0,Lt[bt+1]=-100;continue}(tt[It]===0||z[bt]>26||Math.abs(z[bt+2])>16)&&(se(It),z[bt]=-26-Math.random()*30);let Te=ee.atHeight(z[bt+1],n);et[bt]+=(Te.x*.65-et[bt])*1.2*N,et[bt+2]+=(Te.z*.65-et[bt+2])*1.2*N,et[bt+1]-=9.8*N,z[bt]+=et[bt]*N,z[bt+1]+=et[bt+1]*N,z[bt+2]+=et[bt+2]*N,z[bt+1]<.02&&(z[bt+1]=.02,et[bt+1]=jt>4.2?1+Math.random()*2.5:0),ct[bt]+=nt[bt]*N,ct[bt+1]+=nt[bt+1]*N,ct[bt+2]+=nt[bt+2]*N,Lt[bt]=z[bt],Lt[bt+1]=z[bt+1],Lt[bt+2]=z[bt+2],r.set(ct[bt],ct[bt+1],ct[bt+2]),yt[Vt]=o.setFromEuler(r).x,yt[Vt+1]=o.y,yt[Vt+2]=o.z,yt[Vt+3]=o.w,tt[It]=1}kt=Ft,xt.needsUpdate=!0,vt.needsUpdate=!0,Zt.needsUpdate=!0}let _t=bn.shards,W=new Float32Array(_t*3),Q=new Float32Array(_t*3),Pt=new Float32Array(_t*3),Ot=new Float32Array(_t*3),k=new Float32Array(_t),st=new Float32Array(_t*3),ut=new Float32Array(_t*4),Ut=new Float32Array(_t),te=new Float32Array(_t*2),ae=new Float32Array(_t*3);for(let N=0;N<_t;N++){let ee=.07+e()*.09;te[N*2]=ee,te[N*2+1]=ee*(.6+e()*.8),ae[N*3]=.75,ae[N*3+1]=.89,ae[N*3+2]=.96,ut[N*4+3]=1,st[N*3+1]=-100}let Ge=Sa(1);c.push(Ge),h.push(Ge);let Fe=vs(_t,Ge);Fe.mesh.renderOrder=1,i.add(Fe.mesh);let le=Je(Fe.geo,"aOffset",st,3),Rt=Je(Fe.geo,"aQuat",ut,4),me=Je(Fe.geo,"aAlpha",Ut,1);Fe.geo.setAttribute("aSize",new ze(te,2)),Fe.geo.setAttribute("aColor",new ze(ae,3));let pe=0;function De(N,ee,Qt){for(let jt=0;jt<ee;jt++){let Ft=pe;pe=(pe+1)%_t;let It=Ft*3;W[It]=N.x,W[It+1]=N.y,W[It+2]=N.z,Q[It]=Qt.x*2+Math.random()*3,Q[It+1]=Qt.y*2+Math.random()*2.5,Q[It+2]=Qt.z*2+(Math.random()-.5)*3,k[Ft]=3+Math.random()*2;for(let bt=0;bt<3;bt++)Ot[It+bt]=(Math.random()-.5)*20}}function Ye(N,ee){let Qt=!1;for(let jt=0;jt<_t;jt++){let Ft=jt*3,It=jt*4;if(k[jt]<=0){Ut[jt]!==0&&(Ut[jt]=0,st[Ft+1]=-100,Qt=!0);continue}Qt=!0,k[jt]-=N;let bt=ee.atHeight(W[Ft+1],n);Q[Ft]+=(bt.x*.8-Q[Ft])*1.5*N,Q[Ft+2]+=(bt.z*.8-Q[Ft+2])*1.5*N,Q[Ft+1]-=9.8*N,W[Ft]+=Q[Ft]*N,W[Ft+1]+=Q[Ft+1]*N,W[Ft+2]+=Q[Ft+2]*N,W[Ft+1]<.02&&(W[Ft+1]=.02,Q[Ft+1]=Math.abs(Q[Ft+1])*.3,Ot[Ft]*=.5,Ot[Ft+2]*=.5),Pt[Ft]+=Ot[Ft]*N,Pt[Ft+1]+=Ot[Ft+1]*N,Pt[Ft+2]+=Ot[Ft+2]*N,st[Ft]=W[Ft],st[Ft+1]=W[Ft+1],st[Ft+2]=W[Ft+2],r.set(Pt[Ft],Pt[Ft+1],Pt[Ft+2]),ut[It]=o.setFromEuler(r).x,ut[It+1]=o.y,ut[It+2]=o.z,ut[It+3]=o.w,Ut[jt]=.85}Fe.mesh.visible=Qt,Qt&&(le.needsUpdate=!0,Rt.needsUpdate=!0,me.needsUpdate=!0)}let hn=bn.debris,Bn=30,li=20,en=new En(new ye(1,1,1),new ne({roughness:.9}),hn);en.frustumCulled=!1,en.castShadow=!0,i.add(en);let hr=[],Es=new re().makeScale(0,0,0),A=new Wt;for(let N=0;N<hn;N++){let ee,Qt;N<Bn?(ee=new R(.05,.05,.8),Qt=7031339):N<Bn+li?(ee=new R(.18,.04,1.5),Qt=13215353):(ee=new R(.22,.14,.2),Qt=9079430),hr.push({scale:ee,flyer:null,delay:e()*3,kind:N<Bn?0:N<Bn+li?1:2}),en.setMatrixAt(N,Es),en.setColorAt(N,A.setHex(Qt))}en.instanceColor.needsUpdate=!0;let Z=new Uint8Array(hn).fill(1);function ot(N,ee){let Qt=hr[N];Qt.flyer=Kn(s.set(-26-Math.random()*10,.4+Math.random()*(2+ee*.3),-14+Math.random()*30),o.setFromEuler(r.set(Math.random()*3,Math.random()*3,Math.random()*3)),new R(0,1+Math.random()*3,(Math.random()-.5)*3),new R((Math.random()-.5)*16,(Math.random()-.5)*10,(Math.random()-.5)*16)),Qt.delay=0}function at(N,ee,Qt){let jt=[Math.round(Bn*ce(fe.twigs[0],fe.twigs[1],Qt)),Math.round(li*ce(fe.planks[0],fe.planks[1],Qt)),Math.round((hn-Bn-li)*ce(fe.rubble[0],fe.rubble[1],Qt))],Ft=[0,0,0];for(let It=0;It<hn;It++){let bt=hr[It],Vt=bt.kind,Te=Ft[Vt]<jt[Vt];if(Ft[Vt]+=1,!Te){Z[It]||(en.setMatrixAt(It,Es),Z[It]=1,bt.flyer=null);continue}if(!bt.flyer){if(bt.delay-=N,bt.delay>0){en.setMatrixAt(It,Es),Z[It]=1;continue}ot(It,Qt),Z[It]=0}if(Gn(bt.flyer,N,ee,{factor:.8,drag:1.4,ground:.03}),bt.flyer.pos.x>34||Math.abs(bt.flyer.pos.z)>30||bt.flyer.resting&&bt.flyer.restT>2.5){bt.flyer=null,bt.delay=.3+Math.random()*2,en.setMatrixAt(It,Es),Z[It]=1;continue}a.compose(bt.flyer.pos,bt.flyer.quat,bt.scale),en.setMatrixAt(It,a),Z[It]=0}en.instanceMatrix.needsUpdate=!0}let Y=bn.streaks,Mt=new Float32Array(Y*3),zt=new Float32Array(Y),$t=new Float32Array(Y),Kt=new Float32Array(Y),oe=new Float32Array(Y*3),ue=new Float32Array(Y*3),Jt=new Float32Array(Y),Ee=new Float32Array(Y),Ne=new Float32Array(Y*3).fill(1);for(let N=0;N<Y;N++)Mt[N*3]=-32+e()*64,Mt[N*3+1]=.3+e()*e()*15,Mt[N*3+2]=-14+e()*30,zt[N]=e()*1.5,$t[N]=.8+e()*.9,Kt[N]=e(),oe.set(Mt.subarray(N*3,N*3+3),N*3);let We=new ln({uniforms:{uMap:{value:Gd()}},vertexShader:Pd,fragmentShader:Id,transparent:!0,depthWrite:!1}),Qe=vs(Y,We);Qe.mesh.renderOrder=3,i.add(Qe.mesh);let Ce=Je(Qe.geo,"aOffset",oe,3),ie=Je(Qe.geo,"aVel",ue,3),Jn=Je(Qe.geo,"aSize",Jt,1),Pe=Je(Qe.geo,"aAlpha",Ee,1);Qe.geo.setAttribute("aColor",new ze(Ne,3));let kn=0;function Fi(N,ee,Qt){let jt=ee.state.intensity,Ft=Math.round(Y*(.05+.95*ce(fe.streaks[0],fe.streaks[1],Qt)));if(kn=Ft,Qe.mesh.visible=Ft>0,Ft===0)return;let It=.25+.8*jt,bt=.05+.22*jt;for(let Vt=0;Vt<Y;Vt++){let Te=Vt*3;if(Vt>=Ft){Ee[Vt]=0;continue}zt[Vt]-=N,(zt[Vt]<=0||Mt[Te]>32)&&(Mt[Te]=-32-Math.random()*4,Mt[Te+1]=.3+Math.random()*Math.random()*12,Mt[Te+2]=-14+Math.random()*30,zt[Vt]=.8+Math.random()*.9,$t[Vt]=zt[Vt]),s.set(Mt[Te],Mt[Te+1],Mt[Te+2]),ee.sample(s,n),Mt[Te]+=n.x*N,Mt[Te+1]+=n.y*N,Mt[Te+2]+=n.z*N,oe[Te]=Mt[Te],oe[Te+1]=Mt[Te+1],oe[Te+2]=Mt[Te+2],ue[Te]=n.x,ue[Te+1]=n.y,ue[Te+2]=n.z,Jt[Vt]=It*(.7+.6*Kt[Vt]),Ee[Vt]=bt*Math.sin(Math.PI*Se(zt[Vt]/$t[Vt],0,1))}Ce.needsUpdate=!0,ie.needsUpdate=!0,Jn.needsUpdate=!0,Pe.needsUpdate=!0}let Xe=bn.smoke,Sn=new Float32Array(Xe*3),be=new Float32Array(Xe*3),_n=new Float32Array(Xe).fill(1e9),pi=new Float32Array(Xe).fill(1),Ln=new Float32Array(Xe),Dn=new Float32Array(Xe*3),Qn=new Float32Array(Xe),$i=new Float32Array(Xe),Gr=new Float32Array(Xe*3);for(let N=0;N<Xe;N++)Dn[N*3+1]=-100,Gr[N*3]=.62,Gr[N*3+1]=.62,Gr[N*3+2]=.64,Ln[N]=.35+e()*.2;let Sh=nf();c.push(Sh);let bs=vs(Xe,Sh);bs.mesh.renderOrder=3,i.add(bs.mesh);let Tf=Je(bs.geo,"aOffset",Dn,3),Af=Je(bs.geo,"aSize",Qn,1),Rf=Je(bs.geo,"aAlpha",$i,1),dv=Je(bs.geo,"aColor",Gr,3),Oa=0,Ba=0,Wr=new R(0,6,0),Th=!0;function Cf(N,ee,Qt,jt){let Ft=ce(5,9,jt);if(Ba-=N,Th&&Ba<=0){let It=Oa;Oa=(Oa+1)%Xe,Sn[It*3]=Wr.x+(Math.random()-.5)*.3,Sn[It*3+1]=Wr.y,Sn[It*3+2]=Wr.z+(Math.random()-.5)*.3,be[It*3]=0,be[It*3+1]=1.2,be[It*3+2]=0,_n[It]=0,pi[It]=5.5/(1+1.6*Ft),Ba=.1+.08*Ft}for(let It=0;It<Xe;It++){let bt=It*3;if(_n[It]>=pi[It]){$i[It]!==0&&($i[It]=0,Dn[bt+1]=-100);continue}_n[It]+=N,be[bt]+=(ee.atHeight(Sn[bt+1],n).x*.85-be[bt])*1.5*N,be[bt+1]+=(1-be[bt+1])*1*N,Sn[bt]+=be[bt]*N,Sn[bt+1]+=be[bt+1]*N,Sn[bt+2]+=be[bt+2]*N;let Vt=_n[It]/pi[It];Dn[bt]=Sn[bt],Dn[bt+1]=Sn[bt+1],Dn[bt+2]=Sn[bt+2],Qn[It]=Ln[It]+_n[It]*.55,$i[It]=.4*(1-Vt)*ce(0,.4,_n[It])*(1-.7*Ft)}Tf.needsUpdate=!0,Af.needsUpdate=!0,Rf.needsUpdate=!0}let Tn=bn.bags,yn=new Float32Array(Tn*3),vn=new Float32Array(Tn*3),ws=new Float32Array(Tn*3),Xr=new Float32Array(Tn*3),Ss=new Float32Array(Tn),Ah=new Float32Array(Tn).fill(1),Ts=new Float32Array(Tn*3),As=new Float32Array(Tn*4),qr=new Float32Array(Tn),ka=new Float32Array(Tn*2),Yr=new Float32Array(Tn*3),Rh=[16053488,16053488,1776415,1776415,2381513,15129796].map(N=>new Wt(N));for(let N=0;N<Tn;N++){let ee=.18+e()*.16;ka[N*2]=ee,ka[N*2+1]=ee*(.7+e()*.6);let Qt=Rh[Math.floor(e()*Rh.length)];Yr[N*3]=Qt.r,Yr[N*3+1]=Qt.g,Yr[N*3+2]=Qt.b,As[N*4+3]=1,Ts[N*3+1]=-100;for(let jt=0;jt<3;jt++)Xr[N*3+jt]=(e()-.5)*9}let za=Sa(1);c.push(za),h.push(za);let Ni=vs(Tn,za);Ni.mesh.renderOrder=1,i.add(Ni.mesh);let Pf=Je(Ni.geo,"aOffset",Ts,3),If=Je(Ni.geo,"aQuat",As,4),Lf=Je(Ni.geo,"aAlpha",qr,1);Ni.geo.setAttribute("aSize",new ze(ka,2)),Ni.geo.setAttribute("aColor",new ze(Yr,3));let Ha=0,Ch=0,Ph=!1;function Df(N,ee){for(let Qt=0;Qt<ee;Qt++){let jt=Ha;Ha=(Ha+1)%Tn;let Ft=jt*3;yn[Ft]=N.x+(Math.random()-.5)*.6,yn[Ft+1]=N.y+Math.random()*.5,yn[Ft+2]=N.z+(Math.random()-.5)*.6,vn[Ft]=Math.random()*2,vn[Ft+1]=1+Math.random()*3,vn[Ft+2]=(Math.random()-.5)*4,Ss[jt]=Ah[jt]=6+Math.random()*5}}function Uf(N,ee,Qt,jt){let Ft=Ph?Math.round(Tn*.3*ce(3.2,8,jt)):0,It=0;for(let bt=0;bt<Tn;bt++){let Vt=bt*3,Te=bt*4;if(Ss[bt]<=0)if(bt<Ft)yn[Vt]=-26-Math.random()*6,yn[Vt+1]=.1+Math.random()*1.2,yn[Vt+2]=-14+Math.random()*30,vn[Vt]=0,vn[Vt+1]=0,vn[Vt+2]=0,Ss[bt]=Ah[bt]=9+Math.random()*5;else{qr[bt]!==0&&(qr[bt]=0,Ts[Vt+1]=-100);continue}It+=1,Ss[bt]-=N;let Ki=ee.atHeight(yn[Vt+1],n);vn[Vt]+=(Ki.x*.8-vn[Vt])*1*N,vn[Vt+2]+=(Ki.z*.8+Math.sin(Qt*2.3+bt)*.6-vn[Vt+2])*1*N,vn[Vt+1]+=(-2.2+Math.sin(Qt*3.1+bt*1.7)*2.5-vn[Vt+1])*1.2*N,yn[Vt]+=vn[Vt]*N,yn[Vt+1]+=vn[Vt+1]*N,yn[Vt+2]+=vn[Vt+2]*N,yn[Vt+1]<.08&&(yn[Vt+1]=.08,vn[Vt+1]=Math.abs(vn[Vt+1])*.5+.5),(yn[Vt]>28||Math.abs(yn[Vt+2])>16)&&(Ss[bt]=0),ws[Vt]+=Xr[Vt]*N,ws[Vt+1]+=Xr[Vt+1]*N,ws[Vt+2]+=Xr[Vt+2]*N,Ts[Vt]=yn[Vt],Ts[Vt+1]=yn[Vt+1],Ts[Vt+2]=yn[Vt+2],r.set(ws[Vt],ws[Vt+1],ws[Vt+2]),As[Te]=o.setFromEuler(r).x,As[Te+1]=o.y,As[Te+2]=o.z,As[Te+3]=o.w,qr[bt]=Se(Ss[bt],0,1)*.75}Ch=It,Ni.mesh.visible=It>0,It>0&&(Pf.needsUpdate=!0,If.needsUpdate=!0,Lf.needsUpdate=!0)}function Ff(N,ee,Qt,jt){let Ft=ee.state.shown;K(N,ee,Qt,Ft),S(N,ee,Qt,Ft),V(N,ee,Qt,Ft),Ye(N,ee),at(N,ee,Ft),Fi(N,ee,Ft),Cf(N,ee,Qt,Ft),Uf(N,ee,Qt,Ft);for(let It of c)It.uniforms.uLight.value=jt.light;for(let It of h)It.uniforms.uSunDir.value.copy(jt.sunDir)}function Nf(N){let ee=N.trees||I;if(!(ee.length===I.length&&ee.every((jt,Ft)=>jt[0]===I[Ft][0]&&jt[1]===I[Ft][1]))){I=ee;for(let jt=0;jt<u;jt++)E[jt]===0&&q(jt)}Th=!!N.smoke,N.smoke&&Wr.copy(N.smoke),Ph=!!N.bags}return{update:Ff,burstLeaves:$,burstShards:De,burstBags:Df,setSources:Nf,stats:()=>({leavesAir:F,dust:+qt.toFixed(2),paper:kt,streaks:kn,bags:Ch})}}var Fy=new de,Ny=new R(1,0,0),rf=new de().setFromAxisAngle(Ny,-Math.PI/2),Oy=rf.clone().invert();function Ta(i,t,{trees:e,grass:n}){let s=Ve(42),r=new ne({color:7229235,roughness:.95}),o=new ne({color:4863264,roughness:1}),a=new ne({color:3878686,roughness:1}),l=new Map,c=w=>(l.has(w)||l.set(w,new ne({color:w,roughness:.9,flatShading:!0})),l.get(w));function h(w,C){let b=new Yi(w,1),v=b.attributes.position;for(let I=0;I<v.count;I++){let q=v.getX(I),O=v.getY(I),D=v.getZ(I),X=.78+.44*ys(q*2.3+C,O*2.3+D*1.7+C*.3);v.setXYZ(I,q*X,O*X*.85,D*X)}return b.computeVertexNormals(),b}function u(w,C,b,v,I){let q=new Nt(h(b,I),c(v.leaf[Math.floor(s()*v.leaf.length)]));return q.position.set((s()-.5)*b*.3,C,(s()-.5)*b*.3),q.castShadow=!0,w.add(q),q}function d(w,C,b,v){let I=new ve(b,C,v,7);I.translate(0,v/2,0);let q=new Nt(I,r);q.castShadow=!0,q.receiveShadow=!0,w.add(q)}function p(w,C){let[b,v]=w.pos,I=new Ue;I.position.set(b,0,v),i.add(I);let q=new Ue;I.add(q);let O=w.flexibility,D=[],X=[],B=G=>{let H=_e(14,40,Se(O/.7,0,1))/(1+.6*G),P=.6*Math.sqrt(H);return{down:new Li(0,H,P),side:new Li(0,H,P)}},J=(G,H,P,wt,ft)=>{let At=new Ue;At.position.copy(H),At.quaternion.copy(P),G.add(At);let gt=B(ft),qt={pivot:At,qBase:P.clone(),down:gt.down,side:gt.side,load:wt,phase:s()*10,detached:!1};return D.push(qt),At},F=(G,H)=>new de().setFromEuler(new nn(0,G,-H,"YZX")),$=w.height*.55/w.segs,K=q,rt=w.trunkR,U=[];for(let G=0;G<w.segs;G++){let H=(G+1)/w.segs,P=J(K,new R(0,G===0?0:$,0),Fy,O*(.25+1.2*H*H),0),wt=rt*(G===w.segs-1?.5:.82);d(P,rt,wt,$*1.02),U.push(P),K=P,rt=wt}u(K,$*.9,w.height*.2,w,C*7+1);let j=Math.max(1,Math.floor(w.segs*.4)),ht=rt,pt=w.fallLevel!==1/0,mt=pt?3:2;for(let G=0;G<w.branches;G++){let H=Math.min(w.segs-1,j+Math.floor(G/w.branches*(w.segs-j))),P=U[H],wt=G/w.branches*Math.PI*2+s()*.8+C,ft=.8+s()*.5,At=w.height*(.3+s()*.12),gt=Math.max(.04,ht*.75),qt=J(P,new R(0,$*.85,0),F(wt,ft),O*2.5,1);d(qt,gt,gt*.5,At),u(qt,At,w.height*.16,w,C*7+G*3+2);for(let Et=0;Et<mt;Et++){let S=F((Et%2?1:-1)*(.7+s()*.5),.55+s()*.4),M=J(qt,new R(0,At*(.45+.3*Et),0),S,O*4,2),z=w.height*(.12+s()*.06);d(M,gt*.45,gt*.12,z),u(M,z,w.height*.1,w,C*7+G*3+Et+4),pt&&X.push({node:D[D.length-1],pivot:M,parent:qt,localPos:M.position.clone(),localQuat:M.quaternion.clone(),breakLevel:fe.twigBreakMin+s()*fe.twigBreakSpan,flyer:null,worldQuat:new de})}}let Bt=w.trunkR*1.2+.15,Yt=w.trunkR*3+.4,Tt=new Nt(new ve(.08,w.trunkR*2.4,Yt,8),o);Tt.position.y=-Yt/2,Tt.visible=!1,q.add(Tt);let Xt=new Nt(new ir(w.trunkR*2.8+.4,14),a);return Xt.rotation.x=-Math.PI/2,Xt.position.y=.02,Xt.visible=!1,I.add(Xt),{spec:w,group:I,fallPivot:q,nodes:D,twigs:X,rootBall:Tt,crater:Xt,state:"standing",t:0,angle:0,maxAngle:1.45,fromAngle:0,twigsBroken:0,liftH:Bt}}let g=e.map((w,C)=>p(w,C)),_=new R,m=new nn,f=new de,E=new R;function x(w,C,b){let v=C.state.speed,I=C.state.shown,q=Math.pow(Se(v/26,0,1.5),1.35);for(let O of g){let D=O.state==="fallen"?.3:O.state==="falling"?.6:1;for(let F of O.twigs)F.flyer?(Gn(F.flyer,w,C,{factor:.7,drag:1.2,ground:.06}),F.pivot.position.copy(F.flyer.pos),F.pivot.quaternion.copy(F.flyer.quat).multiply(Oy),I<F.breakLevel-fe.twigHyst&&(F.parent.attach(F.pivot),F.pivot.position.copy(F.localPos),F.pivot.quaternion.copy(F.localQuat),F.node.detached=!1,F.flyer=null,O.twigsBroken-=1)):I>F.breakLevel&&(F.node.detached=!0,F.pivot.updateWorldMatrix(!0,!1),F.pivot.getWorldQuaternion(F.worldQuat),F.pivot.getWorldPosition(E),i.attach(F.pivot),F.flyer=Kn(E,F.worldQuat.clone().multiply(rf),new R(v*.6,2.5+Math.random()*3,(Math.random()-.5)*3),new R((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*14)),O.twigsBroken+=1,t.particles.burstLeaves(E,14,.6));let X=O.spec.fallLevel;if(O.state==="standing"&&I>X)O.state="falling",O.t=0,_.set(O.group.position.x,O.spec.height*.75,O.group.position.z),t.particles.burstLeaves(_,70,O.spec.height*.3);else if(O.state==="falling"){O.t+=w;let F=Math.min(1,O.t/1.4);O.angle=O.maxAngle*F*F,F>=1&&(O.state="fallen")}else if(O.state==="fallen"){O.t+=w;let F=O.t-1.4;O.angle=O.maxAngle+.06*Math.sin(F*9)*Math.exp(-F*3),I<X-fe.treeFallHyst&&(O.state="rising",O.t=0,O.fromAngle=O.angle)}else if(O.state==="rising"){O.t+=w;let F=ce(0,1,O.t/.7);O.angle=O.fromAngle*(1-F),F>=1&&(O.state="standing")}let B=ce(0,1,O.angle/O.maxAngle);O.fallPivot.rotation.z=-O.angle,O.group.position.y=B*O.liftH,O.rootBall.visible=B>.02,O.crater.visible=B>.3;let J=b*(.6+v*.03);for(let F of O.nodes){if(F.detached)continue;let it=1+.5*mn(J+F.phase);F.down.target=Math.min(1.5,F.load*q*it*D),F.side.target=.45*F.load*q*mn(b*.9+F.phase+7)*D,F.down.update(w),F.side.update(w),m.set(F.side.x,0,-F.down.x),f.setFromEuler(m),F.pivot.quaternion.copy(f).multiply(F.qBase)}}}let y=null;if(n){let{extent:w,keepOuts:C,heightFn:b}=n,v=bn.grass,I=new qe(1,1,1,3);I.translate(0,.5,0);let q=new Float32Array(v*3),O=new Float32Array(v*2),D=new Float32Array(v*3),X=(F,it)=>C.some($=>$.box?Math.abs(F-$.box[0])<$.box[2]&&Math.abs(it-$.box[1])<$.box[3]:Math.hypot(F-$[0],it-$[1])<$[2]);for(let F=0;F<v;F++){let it,$;do it=w[0]+s()*(w[1]-w[0]),$=w[2]+s()*(w[3]-w[2]);while(X(it,$));q[F*3]=it,q[F*3+1]=b(it,$),q[F*3+2]=$;let K=s()*Math.PI*2;O[F*2]=Math.cos(K),O[F*2+1]=Math.sin(K),D[F*3]=.26+s()*.4,D[F*3+1]=s()*10,D[F*3+2]=s()}let B=new Zi;B.index=I.index,B.setAttribute("position",I.attributes.position),B.setAttribute("uv",I.attributes.uv),B.setAttribute("aOffset",new ze(q,3)),B.setAttribute("aRot",new ze(O,2)),B.setAttribute("aParams",new ze(D,3)),B.instanceCount=v,y={uTime:{value:0},uWind:{value:0},uWave:{value:1.5},uLight:{value:1},uSunDir:{value:new R(0,1,0)}};let J=new Nt(B,new ln({uniforms:y,vertexShader:Ud,fragmentShader:Fd,side:on}));J.frustumCulled=!1,i.add(J)}function L(w,C,b,v){if(x(w,C,b),!y)return;let I=C.state.speed;y.uTime.value=b,y.uWind.value=Se(I/20,0,1.5),y.uWave.value=1.5+I*.25,y.uLight.value=v.light,y.uSunDir.value.copy(v.sunDir)}function T(){return g.map(w=>w.state)}return{update:L,states:T,trees:g,setSunDir:w=>y&&y.uSunDir.value.copy(w)}}var By=-9.8,xh=700;function Aa(i,{x:t,z:e}={}){let{w:n,h:s,nx:r,ny:o,iterations:a,damping:l}=Pi,c=n/(r-1),h=s/(o-1),u=r*o,d=t??Ke.flagpole[0],p=e??Ke.flagpole[1],g=.07,_=Pi.poleH-.2,m=c*h,f=Pi.mass*m,E=.6*Math.min(c,h),x=new Float32Array(u*3),y=new Float32Array(u*3),L=new Float32Array(u*3),T=new Uint8Array(u),w=(G,H)=>H*r+G,C=Ve(3);for(let G=0;G<o;G++)for(let H=0;H<r;H++){let P=w(H,G)*3;x[P]=d+g+.02+H*c,x[P+1]=_-G*h,x[P+2]=p+(C()-.5)*.12*Math.sin(H/(r-1)*Math.PI),y[P]=x[P]-.01,y[P+1]=x[P+1],y[P+2]=x[P+2]}T[w(0,0)]=1,T[w(0,o-1)]=1;let b=[],v=[],I=[],q=(G,H,P)=>{b.push(G,H),v.push(Math.hypot(x[G*3]-x[H*3],x[G*3+1]-x[H*3+1],x[G*3+2]-x[H*3+2])),I.push(P)};for(let G=0;G<o;G++)for(let H=0;H<r;H++)H+1<r&&q(w(H,G),w(H+1,G),1),G+1<o&&q(w(H,G),w(H,G+1),1),H+1<r&&G+1<o&&(q(w(H,G),w(H+1,G+1),1),q(w(H+1,G),w(H,G+1),1)),H+2<r&&q(w(H,G),w(H+2,G),.35),G+2<o&&q(w(H,G),w(H,G+2),.35);let O=new Int32Array(b.filter((G,H)=>H%2===0)),D=new Int32Array(b.filter((G,H)=>H%2===1)),X=new Float32Array(v),B=new Float32Array(I),J=X.length,F=[];for(let G=0;G<o-1;G++)for(let H=0;H<r-1;H++){let P=w(H,G),wt=w(H+1,G),ft=w(H+1,G+1),At=w(H,G+1);F.push(P,wt,ft,P,ft,At)}let it=F.length,$=new $e,K=new Float32Array(u*2);for(let G=0;G<o;G++)for(let H=0;H<r;H++)K[w(H,G)*2]=H/(r-1),K[w(H,G)*2+1]=1-G/(o-1);$.setAttribute("position",new Ie(x,3).setUsage(oi)),$.setAttribute("uv",new Ie(K,2)),$.setIndex(F);let rt=new Nt($,new ne({map:Wd(),side:on,roughness:.9,metalness:0}));rt.castShadow=!0,rt.frustumCulled=!1,i.add(rt);let U=new Nt(new ve(.05,.08,Pi.poleH,10),new ne({color:14278114,roughness:.35,metalness:.6}));U.position.set(d,Pi.poleH/2,p),U.castShadow=!0,i.add(U);let j=new Nt(new ve(.35,.45,.5,12),new ne({color:11119011,roughness:.95}));j.position.set(d,.25,p),j.castShadow=!0,j.receiveShadow=!0,i.add(j);let ht=new Nt(new si(.11,12,10),new ne({color:15844367,roughness:.3,metalness:.8}));ht.position.set(d,Pi.poleH+.08,p),i.add(ht);let pt=new R,mt=new R,Bt=0;function Yt(G,H){let P=Pi.drag,wt=Pi.stream,ft=f*xh;L.fill(0);for(let Et=0;Et<it;Et+=3){let S=F[Et]*3,M=F[Et+1]*3,z=F[Et+2]*3,et=x[M]-x[S],ct=x[M+1]-x[S+1],nt=x[M+2]-x[S+2],Lt=x[z]-x[S],yt=x[z+1]-x[S+1],tt=x[z+2]-x[S+2],Ct=ct*tt-nt*yt,dt=nt*Lt-et*tt,St=et*yt-ct*Lt,lt=Math.hypot(Ct,dt,St);if(lt<1e-9)continue;let xt=lt*.5;Ct/=lt,dt/=lt,St/=lt,mt.set((x[S]+x[M]+x[z])/3,(x[S+1]+x[M+1]+x[z+1])/3,(x[S+2]+x[M+2]+x[z+2])/3);let vt=(x[S]-y[S]+x[M]-y[M]+x[z]-y[z])/(3*G),Zt=(x[S+1]-y[S+1]+x[M+1]-y[M+1]+x[z+1]-y[z+1])/(3*G),kt=(x[S+2]-y[S+2]+x[M+2]-y[M+2]+x[z+2]-y[z+2])/(3*G);H.sample(mt,pt);let se=Math.sin(mt.x*2.1-H.state.time*9+mt.z*1.3),V=Math.sin(mt.x*4.3-H.state.time*15+2);pt.x*=1+.22*se,pt.y+=H.state.speed*.16*V,pt.z+=H.state.speed*.14*se;let _t=pt.x-vt,W=pt.y-Zt,Q=pt.z-kt,Pt=Math.hypot(_t,W,Q),Ot=Ct*_t+dt*W+St*Q,k=P*xt*Ot*Pt,st=wt*xt*Pt,ut=Ct*k+_t*st,Ut=dt*k+W*st,te=St*k+Q*st,ae=Math.hypot(ut,Ut,te);if(ae>ft){let Fe=ft/ae;ut*=Fe,Ut*=Fe,te*=Fe}let Ge=1/3;L[S]+=ut*Ge,L[S+1]+=Ut*Ge,L[S+2]+=te*Ge,L[M]+=ut*Ge,L[M+1]+=Ut*Ge,L[M+2]+=te*Ge,L[z]+=ut*Ge,L[z+1]+=Ut*Ge,L[z+2]+=te*Ge}let At=G*G,gt=1/f;for(let Et=0;Et<u;Et++){let S=Et*3;if(T[Et]){y[S]=x[S],y[S+1]=x[S+1],y[S+2]=x[S+2];continue}let M=L[S]*gt,z=L[S+1]*gt+By,et=L[S+2]*gt,ct=Math.hypot(M,z,et);if(ct>xh){let Ct=xh/ct;M*=Ct,z*=Ct,et*=Ct}let nt=(x[S]-y[S])*l+M*At,Lt=(x[S+1]-y[S+1])*l+z*At,yt=(x[S+2]-y[S+2])*l+et*At,tt=Math.hypot(nt,Lt,yt);if(tt>E){let Ct=E/tt;nt*=Ct,Lt*=Ct,yt*=Ct}y[S]=x[S],y[S+1]=x[S+1],y[S+2]=x[S+2],x[S]+=nt,x[S+1]+=Lt,x[S+2]+=yt}for(let Et=0;Et<a;Et++)for(let S=0;S<J;S++){let M=O[S],z=D[S],et=M*3,ct=z*3,nt=x[ct]-x[et],Lt=x[ct+1]-x[et+1],yt=x[ct+2]-x[et+2],tt=Math.hypot(nt,Lt,yt);if(tt<1e-9)continue;let Ct=T[M]?0:1,dt=T[z]?0:1,St=Ct+dt;if(!St)continue;let lt=(tt-X[S])/tt*B[S],xt=lt*Ct/St,vt=lt*dt/St;x[et]+=nt*xt,x[et+1]+=Lt*xt,x[et+2]+=yt*xt,x[ct]-=nt*vt,x[ct+1]-=Lt*vt,x[ct+2]-=yt*vt}let qt=g+.02;for(let Et=0;Et<u;Et++){let S=Et*3,M=x[S]-d,z=x[S+2]-p,et=Math.hypot(M,z);if(et<qt){let ct=et>1e-6?qt/et:0;x[S]=d+(et>1e-6?M*ct:qt),x[S+2]=p+(et>1e-6?z*ct:0)}x[S+1]<.03&&(x[S+1]=.03)}}function Tt(G,H){Bt=Math.min(Bt+G,.04);let P=1/120;for(;Bt>=P;)Yt(P,H),Bt-=P;$.attributes.position.needsUpdate=!0,$.computeVertexNormals()}function Xt(){let G=0,H=0;for(let P=4;P<=12;P++){let wt=w(0,P)*3,ft=w(r-1,P)*3,At=x[ft]-x[wt],gt=x[ft+1]-x[wt+1];G+=Math.atan2(At,-gt)*180/Math.PI,H+=1}return G/H}return{update:Tt,angle:Xt,mesh:rt,pos:x}}function Ra(i,[t,e,n]){let s=new ne({color:13620442,roughness:.35,metalness:.7}),r=new ne({color:15921906,roughness:.4,metalness:.15,side:on}),o=new Ue;o.position.set(t,e,n);let a=new Nt(new ve(.04,.06,3.6,8),s);a.position.y=1.8,a.castShadow=!0;let l=new Nt(new si(.08,10,8),s);l.position.y=3.6;let c=new Ue;c.position.y=3.6;let h=new ve(.014,.014,.4,6),u=new si(.16,12,6,0,Math.PI);for(let g=0;g<3;g++){let _=new Ue;_.rotation.y=g*Math.PI*2/3;let m=new Nt(h,s);m.rotation.z=Math.PI/2,m.position.x=.2,m.castShadow=!0;let f=new Nt(u,r);f.position.x=.42,f.rotation.y=Math.PI/2,f.castShadow=!0,_.add(m,f),c.add(_)}let d=new Nt(new ir(.58,24),new ui({color:15790320,transparent:!0,opacity:0,depthWrite:!1,side:on}));d.rotation.x=-Math.PI/2,d.position.y=3.6,o.add(a,l,c,d),i.add(o);let p={group:o,omega:0,update(g,_){p.omega=Ea(p.omega,Math.min(_*1.3,80),1.2,g),c.rotation.y+=p.omega*g,d.material.opacity=Se((p.omega-28)/40,0,.35)}};return p}var Vr=9,Ca=13,of=7.5;function af(i,t){let e=Ve(77),[n,s]=Ke.cabin,r=2.75,o=3.5,a=3.2,l=5,c=3.05,h=3.05,u=Math.hypot(c,l-h),d=c/u,p=(l-h)/u,g=new Ue;g.position.set(n,0,s),i.add(g);let _=new ne({color:15326404,roughness:.9}),m=new ne({color:7033144,roughness:.9}),f=new ne({color:4864038,roughness:.9}),E=new ne({color:9391676,roughness:.95}),x=new ne({color:5916208,roughness:.95}),y=new ne({color:3816770,roughness:.8}),L=new us;L.moveTo(-r,0),L.lineTo(r,0),L.lineTo(r,a),L.lineTo(0,l),L.lineTo(-r,a),L.closePath();let T=new sr(L,{depth:o*2,bevelEnabled:!1});T.translate(0,0,-o);let w=new Nt(T,_);w.castShadow=!0,w.receiveShadow=!0,g.add(w);let C=new Nt(new ye(r*2+.2,.4,o*2+.2),m);C.position.y=.2,C.castShadow=!0,C.receiveShadow=!0,g.add(C);let b=lt=>{let xt=new R(-lt*d,p,0),vt=new R(lt*p,d,0),Zt=new R().crossVectors(xt,vt),kt=new R(lt*c,h,0);return{U:xt,N:vt,Z:Zt,eave:kt}},v=new re,I=[-1,1].map(b);for(let lt of I){let xt=new Nt(new ye(u,.1,of),x),vt=lt.eave.clone().addScaledVector(lt.U,u/2).addScaledVector(lt.N,-.06);xt.matrix.makeBasis(lt.U,lt.N,lt.Z).setPosition(vt),xt.matrixAutoUpdate=!1,xt.receiveShadow=!0,g.add(xt)}let q=new Nt(new ye(.34,.14,of+.1),f);q.position.set(0,l+.03,0),q.castShadow=!0,g.add(q);let O=Vr*Ca*2,D=new ye(u/Vr*.96,.05,7.4/Ca*.96),X=new En(D,new ne({roughness:.85}),O);X.castShadow=!0,X.receiveShadow=!0,X.frustumCulled=!1,i.add(X);let B=[],J=new Wt,F=new R(n,0,s),it=1.5+1.2+2.2,$=0;for(let lt of[-1,1]){let xt=I[lt===-1?0:1];for(let vt=0;vt<Vr;vt++)for(let Zt=0;Zt<Ca;Zt++){let kt=xt.eave.clone().addScaledVector(xt.U,(vt+.5)*u/Vr).addScaledVector(xt.N,.05);kt.z=-3.7+(Zt+.5)*7.4/Ca,kt.add(F);let se=new re().makeBasis(xt.U,xt.N,xt.Z).setPosition(kt),V=e()*2.2+(lt>0?1.2:0)+(vt===0?0:vt===Vr-1?.9:1.5);B.push({home:se,level:fe.tileMin+V/it*(fe.tileMax-fe.tileMin),flyer:null}),X.setMatrixAt($,se),J.setHex(11883324).offsetHSL((e()-.5)*.02,0,(e()-.5)*.1),X.setColorAt($,J),$+=1}}X.instanceColor.needsUpdate=!0;let K=0,rt=-.9,U=-1.3,j=h+(c-Math.abs(rt))*(p/d),ht=new Nt(new ye(.8,1.9,.8),E);ht.position.set(rt,j+.45,U),ht.castShadow=!0,g.add(ht);let pt=new Nt(new ye(1,.12,1),y);pt.position.set(n+rt,j+1.46,s+U),pt.castShadow=!0,i.add(pt);let mt=pt.position.clone(),Bt=null,Yt=new R(n+rt,j+1.6,s+U),Tt=[],Xt=(lt,xt,vt,Zt)=>{let kt=new Ue;kt.position.copy(lt),kt.rotation.y=xt;let se=new Nt(new ye(1.3,1.4,.1),f);kt.add(se);let V=new Nt(new qe(1.1,1.2),new ne({color:1776930,roughness:1}));V.position.z=.01,kt.add(V);let _t=new ne({color:10474474,roughness:.12,metalness:.2,transparent:!0,opacity:.6,emissive:16761446,emissiveIntensity:0}),W=new Nt(new qe(1.1,1.2),_t);W.position.z=.06,kt.add(W);let Q=new Nt(new ye(.05,1.2,.03),f);Q.position.z=.07;let Pt=new Nt(new ye(1.1,.05,.03),f);Pt.position.z=.07,kt.add(Q,Pt),g.add(kt),Tt.push({grp:kt,glass:W,glassMat:_t,level:vt,broken:!1,outDir:Zt})};Xt(new R(-r,1.9,.6),-Math.PI/2,fe.windowWindward,new R(-1,.3,0)),Xt(new R(1.3,1.9,o),0,fe.windowAll,new R(0,.3,1)),Xt(new R(r,1.9,-.6),Math.PI/2,fe.windowAll,new R(1,.3,0)),Xt(new R(-1,1.9,-o),Math.PI,fe.windowAll,new R(0,.3,-1));let G=new Nt(new ye(1,2.1,.1),m);G.position.set(-.9,1.45,o+.03),g.add(G);let H=new Nt(new si(.05,8,8),new ne({color:13938487,roughness:.3,metalness:.8}));H.position.set(-.55,1.45,o+.1),g.add(H);let P=new Nt(new ye(1.4,.2,.5),_);P.position.set(-.9,.1,o+.3),P.receiveShadow=!0,g.add(P);let wt=Ke.fence,ft=20,At=(wt.x1-wt.x0)/(ft-1),gt=new En(new ye(.1,1.1,.04),new ne({color:9071173,roughness:.9}),ft);gt.castShadow=!0,gt.frustumCulled=!1,i.add(gt);let qt=[],Et=new de;for(let lt=0;lt<ft;lt++){let xt=new R(wt.x0+lt*At,.55,wt.z);qt.push({home:new re().compose(xt,Et.clone(),new R(1,1,1)),pos:xt,flyer:null}),gt.setMatrixAt(lt,qt[lt].home)}let S=wt.x1-wt.x0+.2;for(let lt of[.42,.9]){let xt=new Nt(new ye(S,.08,.04),gt.material);xt.position.set((wt.x0+wt.x1)/2,lt,wt.z-.04),xt.castShadow=!0,i.add(xt)}for(let lt of[wt.x0,wt.x1]){let xt=new Nt(new ye(.14,1.3,.14),gt.material);xt.position.set(lt,.65,wt.z),xt.castShadow=!0,i.add(xt)}let M=0,z=0,et=Ra(i,[Ke.anemometer[0],0,Ke.anemometer[1]]),ct=new re,nt=new de,Lt=new R,yt=new R(1,1,1),tt=new de,Ct=new R(0,0,1);function dt(lt,xt,vt){return Lt.setFromMatrixPosition(lt),nt.setFromRotationMatrix(lt),Kn(Lt,nt,new R(xt*.75,vt+Math.random()*4,(Math.random()-.5)*4),new R((Math.random()-.5)*20,(Math.random()-.5)*14,(Math.random()-.5)*20))}function St(lt,xt,vt,Zt){let kt=xt.state.shown,se=xt.state.speed,V={factor:.8,drag:1.5,ground:.035};for(let W=0;W<O;W++){let Q=B[W];if(Q.flyer){if(Gn(Q.flyer,lt,xt,V),(Q.flyer.pos.x>34||Math.abs(Q.flyer.pos.z)>30)&&(Q.flyer.pos.set(0,-100,0),Q.flyer.resting=!0),kt<Q.level-fe.tileHyst){Q.flyer=null,K-=1,X.setMatrixAt(W,Q.home);continue}}else if(kt>Q.level)Q.flyer=dt(Q.home,se,3),K+=1;else{X.setMatrixAt(W,Q.home);continue}ct.compose(Q.flyer.pos,Q.flyer.quat,yt),X.setMatrixAt(W,ct)}X.instanceMatrix.needsUpdate=!0,Bt?(Gn(Bt,lt,xt,{factor:.8,drag:1.5,ground:.06}),kt<fe.chimneyCap-1.5&&(Bt=null)):kt>fe.chimneyCap&&(Bt=dt(new re().compose(mt,nt.identity(),yt),se,5)),Bt?(pt.position.copy(Bt.pos),pt.quaternion.copy(Bt.quat)):(pt.position.copy(mt),pt.quaternion.identity());for(let W of Tt)W.broken?kt<W.level-1.5&&(W.broken=!1,W.glass.visible=!0):kt>W.level&&(W.broken=!0,W.glass.visible=!1,W.grp.getWorldPosition(Lt),t.particles.burstShards(Lt,18,W.outDir)),W.glassMat.emissiveIntensity=W.broken?0:2.2*ce(.35,.8,Zt.overcast)*(1-.5*Zt.storm);let _t=ce(fe.fenceRattle,fe.fenceRattle+4,kt);z-=lt;for(let W=0;W<ft;W++){let Q=qt[W];Q.flyer?(Gn(Q.flyer,lt,xt,{factor:.75,drag:1.4,ground:.02}),kt<fe.fenceFly-1.5?(Q.flyer=null,M-=1,tt.setFromAxisAngle(Ct,_t*.035*Math.sin(vt*23+W*1.7)),ct.compose(Q.pos,tt,yt)):ct.compose(Q.flyer.pos,Q.flyer.quat,yt)):kt>fe.fenceFly&&M<6&&z<=0&&Math.random()<.5?(Q.flyer=dt(Q.home,se,2.5),M+=1,z=2.5,ct.compose(Q.flyer.pos,Q.flyer.quat,yt)):(tt.setFromAxisAngle(Ct,_t*.035*Math.sin(vt*23+W*1.7)),ct.compose(Q.pos,tt,yt)),gt.setMatrixAt(W,ct)}gt.instanceMatrix.needsUpdate=!0,et.update(lt,se)}return{update:St,smokeOrigin:Yt,stats:()=>({tilesGone:K,tilesTotal:O,chimneyCapGone:!!Bt,windowsBroken:Tt.filter(lt=>lt.broken).length,windowsTotal:Tt.length,picketsGone:M,anemOmega:+et.omega.toFixed(2)})}}function _h(i,t){let e=Math.hypot(i,t),n=ce(30,95,e);return n*(2+5*ys(i*.025+3.1,t*.025+7.7))+n*n*12*ys(i*.011+9.2,t*.011+1.4)}function lf(i){let t=new Ue,e=Ve(11),n=new qe(zr.size,zr.size,zr.segments,zr.segments);n.rotateX(-Math.PI/2);let s=n.attributes.position,r=new Float32Array(s.count*3),o=new Wt(5018694),a=new Wt(7515468),l=new Wt(3111994),c=new Wt(10127970),h=new Wt,u=[[Ke.cabin[0],Ke.cabin[1],6.5],[Ke.flagpole[0],Ke.flagpole[1],2.2],[Ke.anemometer[0],Ke.anemometer[1],1.6]];for(let $=0;$<s.count;$++){let K=s.getX($),rt=s.getZ($);s.setY($,_h(K,rt)),h.lerpColors(o,a,ys(K*.08+4.4,rt*.08+1.2)).lerp(l,ys(K*.02+8.1,rt*.02+3.3)*.55);let U=0;for(let[j,ht,pt]of u)U=Math.max(U,1-ce(pt*.45,pt,Math.hypot(K-j,rt-ht)));h.lerp(c,U*.7),r[$*3]=h.r,r[$*3+1]=h.g,r[$*3+2]=h.b}n.setAttribute("color",new Ie(r,3)),n.computeVertexNormals();let d=new Nt(n,new ne({vertexColors:!0,roughness:.95,metalness:0}));d.receiveShadow=!0,t.add(d);let p=bn.bgTrees,g=new ia(1.6,4.2,7),_=new ve(.2,.28,1.5,6),m=new En(g,new ne({roughness:.9}),p),f=new En(_,new ne({color:7031339,roughness:.9}),p),E=new re,x=new de,y=new R,L=new R,T=new Wt,w=new R(0,1,0);for(let $=0;$<p;$++){let K=$<p*.6,rt=K?Math.PI+(e()-.5)*2.4:e()*Math.PI*2,U=36+e()*55,j=Math.cos(rt)*U,ht=Math.sin(rt)*U*(K?1:.8),pt=1.4+e()*1.6,mt=_h(j,ht);x.setFromAxisAngle(w,e()*Math.PI),E.compose(L.set(j,mt+.75*pt,ht),x,y.set(pt,pt,pt)),f.setMatrixAt($,E),E.compose(L.set(j,mt+(1.5+2.1)*pt,ht),x,y.set(pt,pt,pt)),m.setMatrixAt($,E),T.setHex(4164168).lerp(new Wt(7319114),e()),m.setColorAt($,T)}m.castShadow=!0,t.add(m,f);let C=new ra(1,0),b=new ne({color:9210500,roughness:.95,flatShading:!0});for(let[$,K,rt]of[[-13,8,.6],[12.5,3,.5],[-4,-11,.8],[3,9.5,.35],[14,-9,.7]]){let U=new Nt(C,b);U.position.set($,rt*.45,K),U.scale.set(rt,rt*.7,rt*1.1),U.rotation.set(e(),e()*3,e()),U.castShadow=!0,U.receiveShadow=!0,t.add(U)}let v=new Yi(1,1),I=new ne({color:5217604,roughness:.95,flatShading:!0});for(let[$,K,rt]of[[-9.5,1.5,.7],[-4.5,-3.5,.6],[13.5,-8.5,.9],[6.5,.5,.5],[-14.5,-5.5,.8],[2.2,-7.5,.55]]){let U=new Nt(v,I);U.position.set($,rt*.7,K),U.scale.set(rt,rt*.8,rt),U.rotation.y=e()*3,U.castShadow=!0,t.add(U)}let[q,O]=Ke.flagpole,D=Ta(t,i,{trees:Ke.trees,grass:{extent:[-40,40,-24,30],keepOuts:[{box:[Ke.cabin[0],Ke.cabin[1],3.4,4.2]},[q,O,.6],[Ke.anemometer[0],Ke.anemometer[1],.4]],heightFn:_h}}),X=Aa(t,{x:q,z:O}),B=af(t,i);function J($,K,rt,U){D.update($,K,rt,U),X.update($,K),B.update($,K,rt,U)}function F(){return{flagAngle:+X.angle().toFixed(1),trees:D.states(),twigsBroken:D.trees.reduce(($,K)=>$+K.twigsBroken,0),...B.stats()}}let it=_a.find($=>$.id==="country");return{id:it.id,group:t,camera:it.camera,profile:ya.country,sources:{trees:Ke.trees.map($=>$.pos),smoke:B.smokeOrigin},update:J,stats:F,cloth:X}}var yh=Math.PI/180,ky=new R,zy=new de,Hy=new nn,cf=new R,Vy=new R(0,1,0),Gy=new re;function Re(i,t,e=[0,0,0],n=[0,0,0],s=null,r=null){let o=new re().compose(ky.set(e[0],e[1],e[2]),zy.setFromEuler(Hy.set(n[0]*yh,n[1]*yh,n[2]*yh)),s?cf.set(s[0],s[1],s[2]):cf.set(1,1,1));return{geo:i,color:t,matrix:o,uvScale:r}}function he(i,t,e,n,s,r){return Re(new ye(i,t,e),n,s,r)}function Me(i,t,e,n,s=7){let r=new R().subVectors(t,i),o=r.length(),a=new ve(e,e,o,s),l=new de().setFromUnitVectors(Vy,r.normalize()),c=new R().addVectors(i,t).multiplyScalar(.5);return{geo:a,color:n,matrix:new re().compose(c,l,new R(1,1,1))}}var Pa=new Wt;function rn(i){let t=0,e=0,n=i.map(d=>{let p=d.geo.clone().applyMatrix4(d.matrix||Gy);if(!p.index){let g=p.attributes.position.count,_=new Uint32Array(g);for(let m=0;m<g;m++)_[m]=m;p.setIndex(new Ie(_,1))}if(d.uvScale){let g=p.attributes.uv;for(let _=0;_<g.count;_++)g.setXY(_,g.getX(_)*d.uvScale[0],g.getY(_)*d.uvScale[1])}return t+=p.attributes.position.count,e+=p.index.count,{geo:p,color:d.color}}),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*2),a=new Float32Array(t*3),l=new Uint32Array(e),c=0,h=0;for(let{geo:d,color:p}of n){let g=d.attributes.position.count;s.set(d.attributes.position.array,c*3),r.set(d.attributes.normal.array,c*3),o.set(d.attributes.uv.array,c*2),Pa.set(p??16777215);for(let m=0;m<g;m++)a[(c+m)*3]=Pa.r,a[(c+m)*3+1]=Pa.g,a[(c+m)*3+2]=Pa.b;let _=d.index.array;for(let m=0;m<_.length;m++)l[h+m]=_[m]+c;c+=g,h+=_.length}let u=new $e;return u.setAttribute("position",new Ie(s,3)),u.setAttribute("normal",new Ie(r,3)),u.setAttribute("uv",new Ie(o,2)),u.setAttribute("color",new Ie(a,3)),u.setIndex(new Ie(l,1)),u}function di(i=.7,t=.05){return new ne({vertexColors:!0,roughness:i,metalness:t})}function Ia(i,t,e,n,s=[0,0,0]){let[r,o,a]=s,l=i/n[0],c=t/n[1],h=e/n[0];return[Re(new qe(i,t),null,[r,o+t/2,a+e/2],[0,0,0],null,[l,c]),Re(new qe(i,t),null,[r,o+t/2,a-e/2],[0,180,0],null,[l,c]),Re(new qe(e,t),null,[r+i/2,o+t/2,a],[0,90,0],null,[h,c]),Re(new qe(e,t),null,[r-i/2,o+t/2,a],[0,-90,0],null,[h,c])]}var Da=new R(0,1,0),hf=new R(0,0,1),fi=Math.PI/2,vh=new R,cr=new de,Wy=new de,ff=new de,uf=new nn,Di=new R,Ui=new R,Xy=new R(1,1,1),qy=new re,df=new re;function Yy(i,t,e,n,s,r,o,a){Di.set(t.x+e+s.x*r,t.y,t.z+n+s.z*r),vh.set(s.z,0,-s.x),cr.setFromAxisAngle(vh,o),Ui.set(-s.x*r,0,-s.z*r).applyQuaternion(cr),i.pos.set(Di.x+Ui.x,Di.y+Ui.y,Di.z+Ui.z),i.quat.copy(cr).multiply(ff.setFromAxisAngle(Da,a))}function Ua(i){let t=i.n,e=i.hyst??1.2,n=i.lean||0,s={state:"up",t:0,angle:n,fromAngle:0,dx:0,dz:0,yaw:i.yaw,flyer:null},r={pos:new R,quat:new de},o=new de;{let u=new de().setFromAxisAngle(Da,i.yaw),d=new de().setFromAxisAngle(new R(t.z,0,-t.x),fi);o.copy(u).invert().multiply(d).multiply(u)}function a(){s.state="falling",s.t=0}function l(u,d,p,g){let _=p-i.slideLevel;if(!(_>0))return;let m=Math.min(.4+_*.8,4.5)*g*(.7+.3*Math.abs(d.state.gust));s.dx=Math.min(s.dx+m*u,i.maxSlide[0]+_*i.maxSlide[1]),s.dz=Se(s.dz+(Math.random()-.5)*.6*u,-.6,.6)}function c(u){s.state="fly",s.flyer=Kn(r.pos.clone(),new de().setFromAxisAngle(Da,s.yaw),new R(u*.45,2+Math.random()*3,(Math.random()-.5)*3),new R((Math.random()-.5)*9,(Math.random()-.5)*7,(Math.random()-.5)*9)),i.onFly&&i.onFly(r.pos)}function h(u,d,p,g){let _=d.state.shown,m=!1;if(s.state==="up"){let f=i.rattleLevel?ce(i.rattleLevel-2,i.rattleLevel+1.5,_):0;s.angle=n+f*(i.rattleAmp??.03)*mn(p*(5+d.state.speed*.35),i.seed),_>i.fallLevel&&a()}else if(s.state==="falling"){s.t+=u;let f=Math.min(1,s.t/.85);s.angle=_e(n,fi,f*f),i.slideLevel&&l(u,d,_,.4),f>=1&&(s.state="down",s.t=0,i.onDown&&i.onDown(r.pos),g&&g.sfx(i.sfx||"clank",.8))}else if(s.state==="down")s.t+=u,s.angle=fi-.07*Math.sin(s.t*9)*Math.exp(-s.t*3),i.slideLevel&&l(u,d,_,1),i.flyLevel&&_>i.flyLevel?c(d.state.speed):_<(i.resetLevel??i.fallLevel)-e&&(s.state="rising",s.t=0,s.fromAngle=s.angle);else if(s.state==="rising"){s.t+=u;let f=ce(0,1,s.t/.7);s.angle=n*f+s.fromAngle*(1-f),s.dx*=Math.max(0,1-3*u),s.dz*=Math.max(0,1-3*u),s.yaw+=(i.yaw-s.yaw)*Math.min(1,3*u),f>=1&&Math.abs(s.dx)<.01&&(s.state="up",s.dx=0,s.dz=0,s.yaw=i.yaw,s.angle=n)}else if(s.state==="fly"){m=!0;let f=s.flyer;Gn(f,u,d,{factor:.7,drag:1.3,ground:i.restH+i.home.y});let E=i.home.x+i.maxFly;f.pos.x>E&&(f.pos.x=E,f.vel.x=0),f.pos.z=Se(f.pos.z,i.home.z-3,i.home.z+3),f.resting&&_>i.flyLevel+.3&&Math.random()<u*.7&&(f.resting=!1,f.bounced=!1,f.vel.set(d.state.speed*.15,1.5+Math.random()*2.5,(Math.random()-.5)*2),f.angVel.set((Math.random()-.5)*6,(Math.random()-.5)*5,(Math.random()-.5)*6)),_<i.flyLevel-e?(uf.setFromQuaternion(f.quat,"YXZ"),s.yaw=uf.y,s.dx=f.pos.x-i.home.x-t.x*i.halfBase,s.dz=f.pos.z-i.home.z-t.z*i.halfBase,s.angle=fi,s.t=0,s.flyer=null,s.state="down"):(r.pos.copy(f.pos),r.quat.copy(f.quat).multiply(o))}return m||Yy(r,i.home,s.dx,s.dz,t,i.halfBase,s.angle,s.yaw),r}return{st:s,pose:r,update:h,fall:a}}var pf={sedan:{len:4.6,wid:1.8,wheelR:.33,wheelX:1.36,noseY:.6,tailY:.7,mirror:[1,1.08,0],lower:[[-2.3,.38],[-2.3,.82],[-1.6,.9],[1.35,.92],[2.05,.8],[2.3,.68],[2.3,.38]],cabin:[[-1.5,.9],[-1.1,1.42],[.3,1.44],[1,.92]]},hatch:{len:4.2,wid:1.76,wheelR:.31,wheelX:1.25,noseY:.62,tailY:.8,mirror:[.95,1.1,0],lower:[[-2.1,.36],[-2.1,.92],[1.25,.94],[1.9,.82],[2.1,.7],[2.1,.36]],cabin:[[-1.98,.92],[-1.55,1.5],[.25,1.52],[.95,.94]]},suv:{len:4.7,wid:1.88,wheelR:.37,wheelX:1.4,noseY:.76,tailY:.9,mirror:[1.25,1.25,0],lower:[[-2.35,.46],[-2.35,1.05],[1.3,1.08],[2,1],[2.35,.86],[2.35,.46]],cabin:[[-2.2,1.05],[-1.9,1.72],[.6,1.75],[1.25,1.08]]},van:{len:4.8,wid:1.9,wheelR:.34,wheelX:1.55,noseY:.72,tailY:1.72,mirror:[.8,1.5,.22],lower:[[-2.4,.4],[-2.4,1.95],[.9,1.95],[1.6,1.3],[2.2,1.05],[2.4,.8],[2.4,.4]],cabin:null,hgt:1.95}};for(let i of Object.values(pf)){i.hgt=i.hgt||Math.max(...i.cabin.map(e=>e[1]));let t=i.wid/2-.12;i.wheelPos=[[-i.wheelX,t],[i.wheelX,t],[-i.wheelX,-t],[i.wheelX,-t]],i.track=t+.11}function Zy(i){let t=new us;return i.forEach(([e,n],s)=>s?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t}function La(i,t){return new sr(Zy(i),{depth:t,bevelEnabled:!1}).translate(0,0,-t/2)}function $y(i,t){let e=i.reduce((s,r)=>s+r[0],0)/i.length,n=i.reduce((s,r)=>s+r[1],0)/i.length;return i.map(([s,r])=>[e+(s-e)*t,n+(r-n)*t])}function mf(i,t){let e=Ii.layout,n=Ii.stage,s=Ve(66),r={sfx:(D,X)=>t.sfx(D,X)},o=di(.42,.15),a=new ne({color:1581612,roughness:.1,metalness:.6}),l=di(.95,0),c=di(.55,.2),h=[0,1,2].map(()=>({head:new ne({color:15265525,emissive:16773840,emissiveIntensity:0,roughness:.3}),tail:new ne({color:12067866,emissive:16722458,emissiveIntensity:0,roughness:.3})})),u=new ne({color:3816770,emissive:16730682,emissiveIntensity:0,roughness:.4}),d=[],p=rn([Re(new ve(1,1,.22,16),1381914,[0,0,0],[90,0,0]),Re(new ve(.56,.56,.235,12),12172739,[0,0,0],[90,0,0]),Re(new ve(.2,.2,.24,8),4869458,[0,0,0],[90,0,0])]),g=new En(p,di(.75,.1),e.cars.length*4);g.castShadow=!0,g.frustumCulled=!1,i.add(g);function _(D,X,B,J){let F=new Ue,it=new Ue;F.add(it);let $=D.wid,K=[{geo:La(D.lower,$),color:X}];for(let Tt of[-1,1])K.push(he(.14,.26,$*.98,2105894,[Tt*(D.len/2+.02),.52,0]));K.push(he(.03,.14,.44,15330543,[D.len/2+.1,.6,0])),K.push(he(.03,.14,.44,2776496,[-D.len/2-.1,.6,0]));for(let Tt of[-1,1])K.push(he(.14,.09,.2,X,[D.mirror[0],D.mirror[1],Tt*($/2+.08+D.mirror[2])]));let rt=[],U=[];if(D.cabin){rt.push(Re(La(D.cabin,$*.9),null)),U.push(Re(La($y(D.cabin,.93),$*.84),null));let[Tt,Xt]=[D.cabin[1],D.cabin[2]];K.push(he(Xt[0]-Tt[0]+.16,.05,$*.86,X,[(Tt[0]+Xt[0])/2,(Tt[1]+Xt[1])/2+.005,0])),K.push(he(.09,Tt[1]-.9,$*.905,X,[(Tt[0]+Xt[0])/2-.15,(Tt[1]+.9)/2,0]))}else{let Tt={geo:new ye(.04,.98,$*.86),color:null},Xt={geo:new ye(.04,.98,$*.86),color:null},G=new re().compose(new R(1.25,1.625,0),new de().setFromEuler(new nn(0,0,-133*(Math.PI/180))),new R(1,1,1));Tt.matrix=G,Xt.matrix=G.clone().multiply(new re().makeTranslation(0,0,-.035)),rt.push(Tt),U.push(Xt);for(let H of[-1,1])for(let[P,wt]of[[0,.9],[-1.4,1.2]])rt.push(he(wt,.5,.04,null,[P,1.55,H*($/2-.005)])),U.push(he(wt,.5,.04,null,[P,1.55,H*($/2-.03)]))}let j=new Nt(rn(K),o),ht=new Nt(rn(U),l),pt=new Nt(rn(rt),a);for(let Tt of[j,ht,pt])Tt.castShadow=!0,it.add(Tt);let mt=h[J%3],Bt=new Nt(rn([-1,1].map(Tt=>({...he(.06,.13,.34,null,[D.len/2+.03,D.noseY,Tt*($/2-.3)])}))),mt.head),Yt=new Nt(rn([-1,1].map(Tt=>({...he(.06,.12,.3,null,[-D.len/2-.03,D.tailY,Tt*($/2-.3)])}))),mt.tail);if(it.add(Bt,Yt),B==="taxi"){let Tt=new Nt(rn([he(.56,.18,.24,16250866,[-.4,1.53,0]),he(.4,.06,.25,2064336,[-.4,1.53,0])]),o);it.add(Tt)}return i.add(F),{root:F,body:it,glass:pt}}let m={hatch:0,sedan:.5,taxi:.6,suv:.8,van:1};e.cars.forEach((D,X)=>{let B=D.kind==="taxi"?"sedan":D.kind,J=pf[B],F=_(J,D.color,D.kind,X),it=m[D.kind]??.5,$=()=>Se(it*.7+s()*.3,0,1),[K,rt]=n.carSlide;d.push({...F,spec:J,home:new R(D.x,0,D.z),heading:D.heading*(Math.PI/180),strip:D.strip||"bay",state:"parked",dx:0,dz:0,yaw:D.heading*(Math.PI/180),tip:0,fromTip:0,t:0,lift:0,vy:0,spin:0,spinWheel:0,prevDx:0,seed:s()*10,wheelBase:X*4,glassOn:!0,slideLevel:D.kind==="van"?K+(rt-K)*.3:_e(K,rt,$()),tipLevel:D.kind==="van"?n.vanTip:_e(n.carTip[0],n.carTip[1],$()),tossLevel:_e(n.carToss[0],n.carToss[1],$()),glassLevel:_e(n.carGlass[0],n.carGlass[1],s()),next:null})});for(let D of["bay","lane"]){let X=d.filter(B=>B.strip===D).sort((B,J)=>B.home.x-J.home.x);for(let B=0;B+1<X.length;B++)X[B].next=X[B+1]}function f(D){let X=Math.cos(D.yaw),B=Math.sin(D.yaw);return Math.abs(X)*(D.spec.len/2)+Math.abs(B)*((D.tip>.6?D.spec.hgt:D.spec.wid)/2)}let E=1710878,x=11843773,y=rn([Re(new Nr(.33,.04,7,22),E),Re(new Nr(.3,.018,5,20),x),...Array.from({length:8},(D,X)=>Re(new ye(.016,.58,.016),x,[0,0,0],[0,0,X*45])),Re(new ve(.045,.045,.09,8),9080468,[0,0,0],[90,0,0])]),L=di(.6,.2),T=(D,X,B)=>new R(D,X,B);function w(D){let X=new Ue;X.scale.setScalar(1.12);let B=.34,J=T(-.53,B,0),F=T(.53,B,0),it=T(-.06,.3,0),$=T(-.18,.96,0),K=T(.36,1.02,0),rt=T(.42,.7,0),U=[Me(J,$,.026,D),Me(T(J.x,J.y,.035),$,.026,D),Me(it,J,.026,D),Me(T(it.x,it.y,.04),T(J.x,J.y,.04),.026,D),Me(it,$,.034,D),Me($,K,.03,D),Me(it,rt,.036,D),Me(rt,K,.04,D),Me(rt,F,.022,x),Me(T(rt.x,rt.y,-.04),T(F.x,F.y,-.04),.022,x),Me($,T(-.2,1.08,0),.02,x),he(.3,.07,.17,E,[-.22,1.11,0]),Me(K,T(.38,1.14,0),.02,x),Me(T(.38,1.14,-.27),T(.38,1.14,.27),.02,E),he(.34,.25,.3,13225168,[.52,.92,0]),he(.38,.025,.17,x,[-.52,.74,0]),Me(T(-.5,.74,.05),T(-.53,.36,.05),.014,x),Me(T(-.5,.74,-.05),T(-.53,.36,-.05),.014,x),Me(T(-.04,.3,.03),T(-.1,0,.16),.016,E)],j=new Nt(rn(U),c),ht=new Nt(y,L),pt=new Nt(y,L);ht.position.copy(J),pt.position.copy(F);for(let mt of[j,ht,pt])mt.castShadow=!0;return X.add(j,ht,pt),i.add(X),{group:X,rear:ht,front:pt}}let C=e.bikes.map((D,X)=>{let B=w(D.color),J=D.lean?0:fi,F=Ua({home:new R(D.x,.15,D.z),yaw:J,n:D.lean?{x:0,z:-1}:{x:1,z:0},halfBase:.3,restH:.3,rattleLevel:n.bikeRattle,rattleAmp:.06,lean:D.lean?-.2:0,fallLevel:_e(n.bikeFall[0],n.bikeFall[1],X/(e.bikes.length-1)),slideLevel:n.bikeSlide,maxSlide:[1,.9],flyLevel:_e(n.bikeFly[0],n.bikeFly[1],X/(e.bikes.length-1)),maxFly:14+s()*8,seed:s()*10,sfx:"clank"});return{...B,tp:F,spin:s()*6}});function b(D){let X=new Ue,B=.22,J=D.color,it=[{geo:La([[-.32,.2],[-.32,.62],[-.72,.66],[-.85,.5],[-.85,.25]],.3),color:J},he(.6,.07,.36,J,[-.08,.22,0]),he(.05,.62,.42,J,[.36,.62,0],[0,0,-10]),he(.36,.05,.14,J,[.62,.5,0]),Me(T(.3,.25,0),T(.5,1.1,0),.04,J),he(.5,.1,.3,E,[-.2,.8,0]),Me(T(.5,1.12,-.33),T(.5,1.12,.33),.016,E),Me(T(.52,.95,.05),T(.62,B,.05),.018,x),Me(T(.52,.95,-.05),T(.62,B,-.05),.018,x),Me(T(.5,1.12,.26),T(.56,1.42,.3),.01,E),Me(T(.5,1.12,-.26),T(.56,1.42,-.3),.01,E),Re(new ve(.05,.05,.015,10),E,[.56,1.43,.3],[90,0,0]),Re(new ve(.05,.05,.015,10),E,[.56,1.43,-.3],[90,0,0]),Re(new ve(B,B,.09,14),E,[-.6,B,0],[90,0,0]),Re(new ve(B,B,.09,14),E,[.62,B,0],[90,0,0]),Re(new ve(.1,.1,.1,10),9080468,[-.6,B,0],[90,0,0]),Re(new ve(.1,.1,.1,10),9080468,[.62,B,0],[90,0,0]),Me(T(-.05,.2,.04),T(-.12,0,.2),.012,E),D.box?he(.5,.48,.46,16171843,[-.64,.9,0]):he(.42,.34,.36,2829875,[-.66,.84,0])];D.box&&it.push(he(.52,.1,.48,2064336,[-.64,.9,0]));let $=new Nt(rn(it),di(.5,.1)),K=new Nt(new ye(.08,.09,.16),u);return K.position.set(.56,1.02,0),$.castShadow=!0,X.add($,K),i.add(X),X}let v=e.ebikes.map((D,X)=>{let B=b(D),J=Ua({home:new R(D.x,.15,D.z),yaw:fi,n:{x:1,z:0},halfBase:.34,restH:.34,rattleLevel:n.ebikeRattle,rattleAmp:.08,fallLevel:_e(n.ebikeFall[0],n.ebikeFall[1],s()),slideLevel:n.ebikeSlide,maxSlide:[.8,.8],flyLevel:_e(n.ebikeFly[0],n.ebikeFly[1],X/(e.ebikes.length-1)),maxFly:8+s()*5,seed:s()*10,sfx:"clank"});return{group:B,tp:J}}),I=new R(0,1.2,0);function q(D,X,B){let J=X.state.shown,F=X.state.speed,it=X.state.gust,$=n.hyst,K=J>=n.carAlarm;for(let U=0;U<3;U++){let j=(B+U*.4)%1.2;h[U].head.emissiveIntensity=K&&j<.12?2.6:0,h[U].tail.emissiveIntensity=K&&j>.3&&j<.42?2.2:0}u.emissiveIntensity=J>=n.ebikeAlarm&&B*2.7%1<.18?2.2:0;for(let U of d){if(U.state==="parked")J>U.slideLevel&&(U.state="sliding");else if(U.state==="sliding"){let H=J-U.slideLevel,P=Math.min(.4+H*1.1,6)*(.55+.45*Math.abs(it))*(.75+.25*mn(B*3,U.seed));U.dx=Math.min(U.dx+P*D,1.5+H*1.6),U.dz=Se(U.dz+(Math.random()-.5)*.4*D*H,-.2,.2);let wt=U.strip==="lane"?1.25*ce(0,5,U.dx):.08*Math.sin(B*2+U.seed)*ce(0,2,U.dx);U.yaw=U.heading+wt,J>U.tipLevel?(U.state="tipping",U.t=0):J<U.slideLevel-$&&(U.state="returning")}else if(U.state==="tipping"){U.t+=D;let H=Math.min(1,U.t/1.3);U.tip=fi*H*H,H>=1&&(U.state="onSide",U.t=0,r.sfx("thud",1))}else if(U.state==="onSide"){let H=J-U.tipLevel;H>0&&(U.dx=Math.min(U.dx+Math.min(H,3)*.35*D,4+Math.max(J-U.slideLevel,0)*1.6)),J>U.tossLevel?(U.state="tossed",U.lift=0,U.vy=2.5+Math.random()*2,U.spin=2.4):J<U.tipLevel-$&&(U.state="righting",U.t=0,U.fromTip=U.tip)}else if(U.state==="righting"){U.t+=D;let H=ce(0,1,U.t/1.1);U.tip=U.fromTip*(1-H),H>=1&&(U.tip=0,U.state="sliding")}else if(U.state==="tossed"){if(U.vy-=11*D,U.lift+=U.vy*D,U.lift<=0){U.lift=0;let H=Se((J-U.tossLevel+.3)/.8,.25,1);U.vy=(2+Math.random()*3.5)*H,U.spin=(2.2+Math.random()*1.6)*(Math.random()<.15?-1:1),Math.random()<.4&&r.sfx("thud",.6)}if(U.tip+=U.spin*D,U.dx=Math.min(U.dx+1.4*D,7.5+Math.max(J-U.slideLevel,0)*1.6),U.yaw+=(Math.random()-.5)*.8*D,J<U.tossLevel-$){U.lift=0;let H=(Math.round(U.tip/fi)%4+4)%4;U.tip=H===3?-fi:H*fi,U.fromTip=U.tip,U.t=0,U.state=H%2===1?"onSide":"righting"}}else U.state==="returning"&&(U.dx>0&&(U.dx=Math.max(0,U.dx-2.5*D)),U.dz*=Math.max(0,1-2*D),U.yaw+=(U.heading-U.yaw)*Math.min(1,1.5*D),U.dx<=0&&Math.abs(U.yaw-U.heading)<.01?(U.state="parked",U.dx=0,U.yaw=U.heading):J>U.slideLevel&&(U.state="sliding"));if(U.next){let H=U.next.home.x-U.home.x+U.next.dx-f(U)-f(U.next)-.2;if(U.dx>H){let P=U.dx-H;U.dx=Math.max(0,H),U.state!=="parked"&&U.state!=="returning"&&(U.next.state==="parked"&&(U.next.state="sliding"),U.next.dx=Math.min(U.next.dx+P*.6,10))}}let j=Math.cos(U.yaw),ht=Math.sin(U.yaw),pt=ht>=0?1:-1,mt=U.spec.track/2;Di.set(U.home.x+U.dx,U.home.y+mt+U.lift,U.home.z+U.dz),cr.setFromAxisAngle(vh.set(j,0,-ht),pt*U.tip),Ui.set(0,-mt,0).applyQuaternion(cr),U.root.position.set(Di.x+Ui.x,Di.y+Ui.y,Di.z+Ui.z),U.root.quaternion.copy(cr).multiply(ff.setFromAxisAngle(Da,U.yaw));let Bt=U.state==="parked"||U.state==="sliding"||U.state==="returning"?1:.3,Yt=ce(n.carRock,n.carRock+3,J)*Bt,Tt=Math.pow(F/20,2)*(.6+.4*Math.abs(it)),Xt=Yt*Tt*(.06*(.6+.4*mn(B*6.5,U.seed))+.04*mn(B*13,U.seed+5)),G=Math.min(.12,Math.abs(Xt))*Math.sign(Xt)*Math.abs(ht);U.body.rotation.x=pt*G,U.body.position.z=-.45*Math.sin(G),U.body.rotation.z=-Math.min(.12,Yt*Tt*.024*Math.abs(mn(B*7.5,U.seed+9)))*(1-Math.abs(ht)),U.body.position.y=Yt*Tt*.02*mn(B*11,U.seed+3),U.spinWheel-=(U.dx-U.prevDx)/U.spec.wheelR,U.prevDx=U.dx,U.root.updateMatrix();for(let H=0;H<4;H++)df.compose(Di.set(U.spec.wheelPos[H][0],U.spec.wheelR,U.spec.wheelPos[H][1]),Wy.setFromAxisAngle(hf,U.spinWheel),Xy.set(U.spec.wheelR,U.spec.wheelR,1)),g.setMatrixAt(U.wheelBase+H,qy.multiplyMatrices(U.root.matrix,df));U.glassOn?J>U.glassLevel&&(U.glassOn=!1,U.glass.visible=!1,I.copy(U.root.position),I.y+=1.2,t.particles.burstShards(I,8,hf),t.particles.burstShards(I,8,Ui.set(0,.3,-1).normalize()),r.sfx("glass",.6)):J<U.glassLevel-$&&(U.glassOn=!0,U.glass.visible=!0)}g.instanceMatrix.needsUpdate=!0;let rt=ce(n.bikeSpin,n.bikeSpin+3,J)*(1.5+F*.25);for(let U of C){let j=U.tp.update(D,X,B,r);U.group.position.copy(j.pos),U.group.quaternion.copy(j.quat),U.front.rotation.z-=rt*D,U.rear.rotation.z-=rt*.6*D}for(let U of v){let j=U.tp.update(D,X,B,r);U.group.position.copy(j.pos),U.group.quaternion.copy(j.quat)}}function O(){let D=0,X=0,B=0,J=0;for(let it of d)J=Math.max(J,it.dx),it.dx>.05&&(D+=1),(it.state==="onSide"||it.state==="tossed"||it.tip>1.2)&&(X+=1),it.state==="tossed"&&(B+=1);let F=(it,$)=>it.filter($).length;return{cars:d.length,carsMoved:D,carsDown:X,carsTossed:B,carsGlassGone:d.filter(it=>!it.glassOn).length,maxCarDisp:+J.toFixed(2),carStates:d.map(it=>it.state),bikes:C.length,bikesDown:F(C,it=>it.tp.st.state!=="up"&&it.tp.st.state!=="rising"),bikesFlying:F(C,it=>it.tp.st.state==="fly"),ebikes:v.length,ebikesDown:F(v,it=>it.tp.st.state!=="up"&&it.tp.st.state!=="rising"),ebikesFlying:F(v,it=>it.tp.st.state==="fly")}}return{update:q,stats:O,cars:d,bikes:C,ebikes:v}}var Ky=Math.PI/2,Mh=1.14,gf=-.37,Eh=new re,xf=new re,_f=new re,Jy=new R(1,1,1),Qy=new R;function jy(i,t,e){let n=new ye(i,t,e),s=n.attributes.position;for(let r=0;r<s.count;r++)s.getY(r)>0&&(s.setX(r,s.getX(r)*1.08),s.setZ(r,s.getZ(r)*1.06));return n}function yf(i,t){let e=Ii.layout,n=Ii.stage,s=Ve(88),r={sfx:(_,m)=>t.sfx(_,m)},o=rn([Re(jy(.6,1.02,.74),16777215,[0,.12+.51,0]),Re(new ve(.1,.1,.1,10),1776671,[-.2,.1,-.26],[0,0,90]),Re(new ve(.1,.1,.1,10),1776671,[.2,.1,-.26],[0,0,90]),Re(new ve(.015,.015,.5,6),3816770,[0,.1,-.26],[0,0,90]),he(.5,.05,.05,2829875,[0,Mh-.02,gf]),he(.36,.05,.06,2829875,[0,Mh-.14,.4])]),a=rn([he(.66,.07,.8,16777215,[0,.035,.38]),he(.3,.03,.06,2829875,[0,.08,.74])]),l=new ne({vertexColors:!0,roughness:.75,metalness:.05}),c=new En(o,l,e.bins.length),h=new En(a,l,e.bins.length);for(let _ of[c,h])_.castShadow=!0,_.frustumCulled=!1,i.add(_);let u=e.bins.map(()=>_e(n.binTip[0],n.binTip[1],s())),d=e.bins.map((_,m)=>{let f=new Wt(_.color);c.setColorAt(m,f),h.setColorAt(m,f.clone().multiplyScalar(.86));let E=Math.min(...e.bins.filter((y,L)=>Math.abs(y.z-_.z)<.2).map((y,L)=>u[L])),x=Ua({home:new R(_.x,e.walkH,_.z),yaw:0,n:{x:1,z:0},halfBase:.3,restH:.3,rattleLevel:n.binRattle,rattleAmp:.08,fallLevel:u[m],resetLevel:E,slideLevel:n.binRoll,maxSlide:[.8,.7],flyLevel:n.binFly,maxFly:9+s()*4,seed:s()*10,sfx:"clank",onDown:y=>t.particles.burstBags(Qy.set(y.x+.5,y.y+.7,y.z),8+Math.floor(Math.random()*5))});return{i:m,x:_.x,z:_.z,tp:x,lidPhase:s()*6,pending:0,next:null}});for(let _ of d)for(let m of d)_!==m&&Math.abs(_.z-m.z)<.2&&m.x>_.x&&m.x-_.x<1.6&&(_.next=m);c.instanceColor.needsUpdate=!0,h.instanceColor.needsUpdate=!0;function p(_,m,f){let E=m.state.shown,x=ce(n.binLid,n.binLid+3.5,E),y=Math.abs(m.state.gust);for(let L of d){L.next&&L.tp.st.state==="falling"&&L.tp.st.angle>.5&&L.next.tp.st.state==="up"&&L.next.pending<=0&&(L.next.pending=.15+Math.random()*.15),L.pending>0&&(L.pending-=_,L.pending<=0&&L.tp.st.state==="up"&&L.tp.fall());let{pos:T,quat:w}=L.tp.update(_,m,f,r),C=L.tp.st.state,b=x*(.3+.22*Math.sin(f*8+L.lidPhase)+.2*y),v=C==="up"?b:C==="rising"?_e(1.9,b,1-L.tp.st.angle/Ky):1.9+.12*Math.sin(f*11+L.lidPhase);Eh.compose(T,w,Jy),c.setMatrixAt(L.i,Eh),xf.makeRotationX(-v).premultiply(_f.makeTranslation(0,Mh,gf)),h.setMatrixAt(L.i,_f.multiplyMatrices(Eh,xf))}c.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0}function g(){let _=m=>m.tp.st.state==="falling"||m.tp.st.state==="down"||m.tp.st.state==="fly";return{bins:d.length,binsTipped:d.filter(_).length,binsFlying:d.filter(m=>m.tp.st.state==="fly").length,binsGone:d.filter(m=>_(m)&&(m.tp.st.dx>.5||m.tp.st.state==="fly")).length}}return{update:p,stats:g,bins:d}}var Ms=Math.PI/2,tv=new R(0,1,0),vf=new R(1,0,0),Mf=new R(0,.3,1).normalize(),ev=new de,bM=new re,Fa=new R,Na=new de,bh=new Wt,Le=(i,t,e)=>new R(i,t,e);function Ef(i){let t=new Ue,e=Ii.layout,n=Ii.stage,s=Ve(99),r=e.walkH,o=e.buildingLine,a={sfx:(k,st)=>i.sfx(k,st)},l=di(.8,.05),c=di(.45,.6),h=Qd();h.repeat.set(140,140);let u=new Nt(new qe(900,900),new ne({map:h,roughness:1}));u.rotation.x=-Ms,u.receiveShadow=!0,t.add(u);let d=e.road,p=[-24.5,-19.5,-14.5,-9.5,-4.5,11.5,16.5,21.5],g=new Nt(new qe(d.x1-d.x0,d.z1-d.z0),new ne({map:Kd(p),roughness:.92}));g.rotation.x=-Ms,g.position.set((d.x0+d.x1)/2,.01,(d.z0+d.z1)/2),g.receiveShadow=!0,t.add(g);let _=Jd();function m(k,st,ut,Ut){let te=_.clone();te.repeat.set((st-k)/2,(Ut-ut)/2),te.needsUpdate=!0;let ae=new Nt(new ye(st-k,r,Ut-ut),new ne({map:te,roughness:.95}));ae.position.set((k+st)/2,r/2,(ut+Ut)/2),ae.receiveShadow=!0,t.add(ae)}m(d.x0,d.x1,e.farWalk[0],e.farWalk[1]),m(d.x0,d.x1,e.nearWalk[0],e.nearWalk[1]),m(-34,34,e.nearWalk[1],24);let f=3.3,E=3,x=4,y=["#d7263d","#1f7fd0","#27ae60","#e67e22","#5b3a8e"],L=[[],[],[],[]],T=[],w=[],C=[],b=[],v=[],I=[],q=[],O=[],D=null;e.buildings.forEach((k,st)=>{let ut=k.x+k.w/2,Ut=o-k.d/2,te=k.h-x,ae=Math.max(1,Math.round(te/E)),Ge=Math.max(1,Math.round(k.w/f)),Fe=k.w/Ge,le=te/ae;L[k.style%4].push(...Ia(k.w,te,k.d,[Fe,le],[ut,x,Ut])),L[k.style%4].push(...Ia(k.w,x,k.d,[Fe,E],[ut,0,Ut])),k.shop&&w.push(Re(new qe(k.w-.02,x),null,[ut,x/2,o+.015])),C.push(he(k.w+.3,.3,k.d+.3,4014407,[ut,k.h+.15,Ut])),C.push(he(k.w+.3,.9,.2,13617338,[ut,k.h+.75,o+.05]));for(let Rt of[-1,1])C.push(he(.2,.9,k.d+.3,13617338,[ut+Rt*(k.w/2+.05),k.h+.75,Ut]));C.push(he(k.w+.3,.9,.2,13617338,[ut,k.h+.75,o-k.d-.05])),st%2===0&&C.push(Re(new ve(1.1,1.1,1.6,12),14672870,[ut+k.w*.22,k.h+1.1,Ut-1])),C.push(he(1.3,.8,.9,12172739,[ut-k.w*.25,k.h+.7,Ut+1.5])),k.h>20&&C.push(Re(new ve(.03,.05,4,6),5988711,[ut-k.w*.3,k.h+2.3,Ut-2])),k.awning&&st===1&&C.push(he(.9,.9,.9,10133670,[e.smoke[0],e.smoke[1]-.45,e.smoke[2]]));for(let Rt=0;Rt<ae;Rt++)for(let me=0;me<Ge;me++)b.push({i:b.length,x:k.x+(me+.5)*Fe,y:x+(Rt+.5)*le,z:o+.02,w:Fe*mh,h:le*mh,level:_e(n.window[0],n.window[1],Se(.15+.6*((Rt+.5)/ae)+.35*s()-.12,0,1)),lit:s()<.45,broken:!1});if(k.shop){let Rt=gh(k.shop,{bg:y[st%y.length]}),me=new ne({map:Rt,emissive:16777215,emissiveMap:Rt,emissiveIntensity:0,roughness:.5}),pe=new Nt(new ye(Math.min(k.w-1.2,9),1,.22),me);pe.position.set(ut,x-.35,o+.11),pe.castShadow=!0,t.add(pe),q.push(me)}if(k.awning){let me=new qe(Math.min(k.w-2,9),1.6,10,3);me.rotateX(-Ms),me.translate(0,0,1.6/2);let pe=new Nt(me,new ne({map:jd(k.awning[0],k.awning[1]),roughness:.9,side:on}));pe.castShadow=!0;let De=Le(ut,3,o+.02),Ye=new de().setFromAxisAngle(vf,.3);pe.position.copy(De),pe.quaternion.copy(Ye),t.add(pe),v.push({mesh:pe,base:me.attributes.position.array.slice(),uv:me.attributes.uv,homePos:De,homeQ:Ye,level:_e(n.awningTear[0],n.awningTear[1],s()),flyer:null,phase:s()*6})}if(k.blade){let Rt=new Ue;Rt.position.set(k.x+k.w-.55,x+2.4,o+.05);let me=Zd(k.blade,{bg:y[st%y.length]}),pe=new ne({color:2829875,roughness:.6}),De=new ne({map:me,emissive:16777215,emissiveMap:me,emissiveIntensity:0,roughness:.4}),Ye=new Nt(new ye(.14,3.2,.78),[De,De,pe,pe,pe,pe]);Ye.position.set(0,-1.6,.95),Ye.castShadow=!0;let hn=new Nt(rn([Me(Le(0,.05,0),Le(0,.05,1.35),.03,9278361)]),c);hn.castShadow=!0,Rt.add(hn,Ye),t.add(Rt),I.push({arm:Rt,box:Ye,mat:De,level:_e(n.bladeTear[0],n.bladeTear[1],s()),flyer:null,phase:s()*6,seed:s()*10,spring:new Li(0,9,1.4),local:Ye.position.clone()})}if(k.billboard){let Rt=k.h+.3,me=o-1.2,pe=12,De=5,Ye=Rt+.3+De/2;for(let en of[-1,1])C.push(Me(Le(ut+en*4.6,Rt,me),Le(ut+en*4.6,Ye+De/2+.15,me),.14,5988711));C.push(Me(Le(ut-pe/2-.15,Ye-De/2-.1,me),Le(ut+pe/2+.15,Ye-De/2-.1,me),.08,5988711)),C.push(Me(Le(ut-pe/2-.15,Ye+De/2+.1,me),Le(ut+pe/2+.15,Ye+De/2+.1,me),.08,5988711));for(let en of[-1,1])C.push(Me(Le(ut+en*(pe/2+.1),Ye-De/2-.1,me),Le(ut+en*(pe/2+.1),Ye+De/2+.1,me),.08,5988711));for(let en of[-1,1])C.push(Me(Le(ut+en*4.6,Ye+De/2-.5,me),Le(ut+en*4.6,Rt,me-3),.07,5988711));let hn=new ne({color:3816770,roughness:.8}),Bn=new Nt(new ye(pe,De,.12),[hn,hn,hn,hn,new ne({map:$d(),roughness:.6}),hn]);Bn.castShadow=!0;let li=Le(ut,Ye,me+.15);Bn.position.copy(li),t.add(Bn),D={mesh:Bn,homePos:li,qB:new de().setFromAxisAngle(vf,-Ms),flyer:null}}});let X=(k,st)=>{k.forEach((ut,Ut)=>{ut.level=_e(st[0],st[1],k.length>1?Ut/(k.length-1):0)})};X(v,n.awningTear),X(I,n.bladeTear);let B=[];for(let k=0;k<26;k++)B.push([-120+s()*240,-42-s()*40,10+s()*14,10+s()*12,16+s()*30]);for(let k=0;k<8;k++)B.push([-110+s()*220,52+s()*38,10+s()*14,10+s()*12,14+s()*22]);for(let k=0;k<8;k++)B.push([(s()<.5?-1:1)*(80+s()*40),-30+s()*55,10+s()*14,10+s()*12,14+s()*24]);for(let[k,st,ut,Ut,te]of B)T.push(...Ia(ut,te,Ut,[3.6,3],[k,0,st])),C.push(he(ut+.2,.3,Ut+.2,3356476,[k,te+.15,st]));let J=[0,1,2,3].map(k=>new ne({map:Xd(k),roughness:.9,vertexColors:!0}));L.forEach((k,st)=>{if(!k.length)return;let ut=new Nt(rn(k),J[st]);ut.castShadow=!0,ut.receiveShadow=!0,t.add(ut)});let F=new Nt(rn(T),new ne({map:qd(),roughness:.9,vertexColors:!0}));t.add(F);let it=new Nt(rn(w),new ne({map:Yd(),roughness:.6,vertexColors:!0}));it.receiveShadow=!0,t.add(it);let $=new En(new qe(1,1),new ui({color:16777215}),b.length);$.frustumCulled=!1;let K=new re().makeScale(0,0,0),rt=b.map(k=>new re().compose(Le(k.x,k.y,k.z),ev,Le(k.w,k.h,1)));b.forEach(k=>$.setMatrixAt(k.i,rt[k.i])),t.add($);let U=0,j=-1,ht=-1,pt=new Wt(9416905),mt=new Wt(16761963),Bt=new Wt(724756);function Yt(k,st){for(let ut of b)ut.broken?$.setColorAt(ut.i,Bt):(bh.copy(pt).multiplyScalar(.55+.45*st),ut.lit&&bh.lerp(mt,k),$.setColorAt(ut.i,bh));$.instanceColor.needsUpdate=!0}function Tt(k,st){let ut=!1,Ut=0;for(let ae of b)ae.broken?k<ae.level-n.windowHyst&&(ae.broken=!1,U-=1,$.setMatrixAt(ae.i,rt[ae.i]),ut=!0):k>ae.level&&(ae.broken=!0,U+=1,$.setMatrixAt(ae.i,K),ut=!0,Ut<3&&(i.particles.burstShards(Fa.set(ae.x,ae.y,ae.z+.2),6,Mf),Ut+=1));Ut&&a.sfx("glass",.5),ut&&($.instanceMatrix.needsUpdate=!0);let te=ce(.35,.8,st.overcast)*(1-.5*st.storm);(Math.abs(te-j)>.02||Math.abs(st.light-ht)>.04)&&(j=te,ht=st.light,Yt(te,st.light))}let Xt=new Wt(3816770),G=new Wt(16773314),H=new ui({color:Xt.clone()}),P=[];function wt(k,st,ut,Ut,te,ae,Ge){let Fe=new Ue;Fe.position.set(k,r,st);let le=new Ue;Fe.add(le);let Rt=ut/2,me=new Nt(rn([Re(new ve(.1,.13,Rt,8),9278361,[0,Rt/2,0])]),c);me.castShadow=!0,le.add(me);let pe=new Ue;pe.position.y=Rt,le.add(pe);let De=new Nt(rn([Re(new ve(.07,.1,Rt,8),9278361,[0,Rt/2,0]),Me(Le(0,Rt-.05,0),Le(0,Rt+.3,Ut*te),.05,9278361),...Ge(Rt)]),c);De.castShadow=!0,pe.add(De),t.add(Fe);let Ye={lowerPivot:le,upperPivot:pe,s1:new Li(0,16,3),s2:new Li(0,11,2.5),seed:ae,stiff:1};return P.push(Ye),{root:Fe,upperPivot:pe,pole:Ye}}let ft=2.6;for(let[k,st,ut]of[...e.lampsFar.map(([Ut,te])=>[Ut,te,1]),...e.lampsNear.map(([Ut,te])=>[Ut,te,-1])]){let Ut=wt(k,st,8,ut,ft,s()*10,ae=>[he(.74,.14,.36,5988711,[0,ae+.3,ut*(ft+.3)])]),te=new Nt(new ye(.6,.03,.26),H);te.position.set(0,4.22,ut*(ft+.3)),Ut.upperPivot.add(te)}let[At,gt]=e.trafficLight,qt=wt(At,gt,7.2,-1,6.2,3.3,k=>[he(.36,1.1,.36,2829875,[0,k-.45,-5])]);qt.pole.stiff=.6;let Et=[[16726826,3806482],[16756768,3811850],[3526762,866844]],S=Et.map(([k,st],ut)=>{let Ut=new ui({color:st}),te=new Nt(new ve(.12,.12,.05,14),Ut);return te.rotation.z=Ms,te.position.set(-.2,3.15+(1-ut)*.34,-5),qt.upperPivot.add(te),Ut}),[M,z]=e.busShelter;for(let[k,st]of[[-2.6,-.9],[2.6,-.9],[-2.6,.9],[2.6,.9]])C.push(Me(Le(M+k,r,z+st),Le(M+k,r+2.7,z+st),.05,5988711));C.push(he(5.6,.12,2.2,3816770,[M,r+2.76,z])),C.push(he(4.8,.07,.45,9071173,[M,r+.45,z-.55]));for(let k of[-2,2])C.push(he(.08,.45,.4,2829875,[M+k,r+.225,z-.55]));let et=new ne({color:12574960,transparent:!0,opacity:.35,roughness:.1,metalness:.3,side:on});[{pos:Le(M,r+1.2,z-.9),rotY:0,w:4.9,dir:Mf},{pos:Le(M+2.6,r+1.2,z),rotY:Ms,w:1.8,dir:Le(1,.2,0).normalize()}].forEach((k,st)=>{let ut=new Nt(new qe(k.w,2.1),et);ut.position.copy(k.pos),ut.rotation.y=k.rotY,t.add(ut),O.push({mesh:ut,pos:k.pos,dir:k.dir,level:_e(n.shelterGlass[0],n.shelterGlass[1],st),broken:!1})});let ct=0,[nt,Lt]=e.binShelter;for(let[k,st]of[[-2.8,-.8],[2.8,-.8],[-2.8,.8],[2.8,.8]])C.push(Me(Le(nt+k,r,Lt+st),Le(nt+k,r+2.4,Lt+st),.04,3107663));C.push(he(6.2,.1,2,3107663,[nt,r+2.45,Lt]));let yt=new Nt(new ye(2.8,.5,.08),new ne({map:gh("\u5783\u573E\u5206\u7C7B \xB7 \u6295\u653E\u70B9",{bg:"#2f855a"}),roughness:.6}));yt.position.set(nt,r+2.85,Lt+.5),t.add(yt);for(let[k,st]of[[-60,-25],[-4,11],[22,60]]){for(let ut of[.75,.42])C.push(he(st-k,.12,.05,15921902,[(k+st)/2,ut,1.5]));for(let ut=k;ut<=st+.01;ut+=2)C.push(he(.08,.85,.08,15921902,[ut,.425,1.5]))}for(let k=0;k<6;k++){let st=-18.15+k*1.25;C.push(Me(Le(st-.28,r,8.5),Le(st-.28,r+.45,8.5),.02,11843773)),C.push(Me(Le(st+.28,r,8.5),Le(st+.28,r+.45,8.5),.02,11843773)),C.push(Me(Le(st-.28,r+.45,8.5),Le(st+.28,r+.45,8.5),.02,11843773))}for(let[k,st]of[[-20,11.05],[-8.2,11.05],[-24,14],[24,14],[-2,16],[12,15]])C.push(he(1.5,.6,.65,9075302,[k,r+.3,st])),C.push(Re(new Yi(.42,1),4165450,[k,r+.8,st],[0,s()*3,0],[1.5,.9,.7]));for(let[k,st]of[[-19,13.5],[11,14.5]]){C.push(he(1.8,.07,.45,9071173,[k,r+.45,st]));for(let ut of[-.7,.7])C.push(he(.08,.45,.4,2829875,[k+ut,r+.225,st]))}let tt=new Nt(rn(C),l);tt.castShadow=!0,tt.receiveShadow=!0,t.add(tt);let Ct=Ta(t,i,{trees:e.trees,grass:null}),dt=Aa(t,{x:e.flagpole[0],z:e.flagpole[1]}),St=Ra(t,e.anemometer),lt=mf(t,i),xt=yf(t,i),vt=0,Zt=0,kt=!1,se=!1,V=0,_t=new de().setFromAxisAngle(new R(0,0,1),Ms);function W(k,st,ut,Ut,te){let ae=ce(.4,.85,te.overcast)*(1-.6*te.storm);for(let Rt of q)Rt.emissiveIntensity=1.6*ae;for(let Rt of I)Rt.mat.emissiveIntensity=1.6*ae;let Ge=st.state.speed,Fe=ce(n.awningFlap,n.awningFlap+4,Ut);for(let Rt of v)if(Rt.flyer)Gn(Rt.flyer,k,st,{factor:.7,drag:1.2,ground:.03}),Ut<Rt.level-1.2?(Rt.flyer=null,vt-=1,Rt.mesh.position.copy(Rt.homePos),Rt.mesh.quaternion.copy(Rt.homeQ)):(Rt.mesh.position.copy(Rt.flyer.pos),Rt.mesh.quaternion.copy(Rt.flyer.quat));else{if(Ut>Rt.level){Rt.flyer=Kn(Rt.homePos.clone(),Rt.homeQ.clone(),new R(Ge*.6,2+Math.random()*3,1+Math.random()*2),new R((Math.random()-.5)*8,(Math.random()-.5)*4,3+Math.random()*5)),vt+=1,a.sfx("clank",.5);continue}let me=Rt.mesh.geometry.attributes.position;for(let pe=0;pe<me.count;pe++){let De=1-Rt.uv.getY(pe);me.setY(pe,Fe*(.22*De*De*Math.sin(ut*9+Rt.uv.getX(pe)*5+Rt.phase)+.06*De*Math.sin(ut*17+Rt.uv.getX(pe)*9)))}me.needsUpdate=!0,Rt.mesh.geometry.computeVertexNormals()}let le=ce(n.bladeSwing,n.bladeSwing+5,Ut);for(let Rt of I)if(Rt.flyer)Gn(Rt.flyer,k,st,{factor:.75,drag:1.2,ground:.07}),Ut<Rt.level-1.2?(Rt.flyer=null,Zt-=1,Rt.arm.add(Rt.box),Rt.box.position.copy(Rt.local),Rt.box.quaternion.identity()):(Rt.box.position.copy(Rt.flyer.pos),Rt.box.quaternion.copy(Rt.flyer.quat).multiply(_t));else{if(Ut>Rt.level){let me=Rt.arm.rotation.y;Na.setFromAxisAngle(tv,me),Fa.copy(Rt.local).applyQuaternion(Na).add(Rt.arm.position),Rt.flyer=Kn(Fa.clone(),Na.clone().multiply(_t.clone().invert()),new R(Ge*.5,1+Math.random()*2,1+Math.random()),new R((Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*7)),t.add(Rt.box),Rt.box.position.copy(Fa),Rt.box.quaternion.copy(Na),Zt+=1,a.sfx("clank",.7);continue}Rt.spring.target=le*(.35*Math.sin(ut*2.1+Rt.phase)+.2*Math.sin(ut*3.7+Rt.seed)+.25*st.state.gust),Rt.arm.rotation.y=Rt.spring.update(k)}return D&&!D.flyer?Ut>n.billboard&&(D.flyer=Kn(D.homePos.clone(),D.qB.clone().invert(),new R(Ge*.8,2.5,.5),new R(5+Math.random()*3,(Math.random()-.5)*3,(Math.random()-.5)*2)),kt=!0,a.sfx("thud",.8)):D&&(Gn(D.flyer,k,st,{factor:.85,drag:1.4,ground:.07}),Ut<n.billboard-n.billboardHyst?(D.flyer=null,kt=!1,D.mesh.position.copy(D.homePos),D.mesh.quaternion.identity()):(D.mesh.position.copy(D.flyer.pos),D.mesh.quaternion.copy(D.flyer.quat).multiply(D.qB))),ae}function Q(k,st,ut,Ut){let te=st.state.shown;Tt(te,Ut);let ae=W(k,st,ut,te,Ut),Ge=ce(n.poleSway,n.poleSway+9,te)*Math.pow(st.state.speed/45,1.5)*.09;for(let le of P)le.s1.target=Math.min(.06,Ge*(1+.6*mn(ut*1.7,le.seed)))*le.stiff,le.s2.target=2.2*le.s1.target*(1+.4*mn(ut*2.6,le.seed+2)),le.lowerPivot.rotation.z=-le.s1.update(k),le.upperPivot.rotation.z=-le.s2.update(k);H.color.copy(Xt).lerp(G,ae);let Fe=ut%17<8?2:ut%17<10?1:0;S.forEach((le,Rt)=>le.color.setHex(Rt===Fe?Et[Rt][0]:Et[Rt][1]));for(let le of O)le.broken?te<le.level-1.5&&(le.broken=!1,le.mesh.visible=!0,ct-=1):te>le.level&&(le.broken=!0,le.mesh.visible=!1,ct+=1,i.particles.burstShards(le.pos,16,le.dir),a.sfx("glass",.7));if(lt.update(k,st,ut),xt.update(k,st,ut),Ct.update(k,st,ut,Ut),dt.update(k,st),St.update(k,st.state.speed),te>=n.carAlarm){if(!se){se=!0;for(let le=0;le<4;le++)i.sfx("alarm",.6,le*.22);V=1.2}V-=k,V<=0&&(i.sfx("alarm",.4,0),V=1.3+Math.random()*1.5)}else se=!1}function Pt(){return{flagAngle:+dt.angle().toFixed(1),trees:Ct.states(),twigsBroken:Ct.trees.reduce((k,st)=>k+st.twigsBroken,0),anemOmega:+St.omega.toFixed(2),cityWindowsBroken:U,cityWindowsTotal:b.length,awningsGone:vt,awningsTotal:v.length,signsGone:Zt,signsTotal:I.length,billboardGone:kt,shelterGlassGone:ct,...lt.stats(),...xt.stats()}}let Ot=_a.find(k=>k.id==="city");return{id:Ot.id,group:t,camera:Ot.camera,profile:ya.city,sources:{trees:e.trees.map(k=>k.pos),smoke:Le(...e.smoke),bags:!0},update:Q,stats:Pt,cloth:dt}}function bf(){let i={enabled:!1},t=null,e=null,n=null,s=null,r=null,o=null,a=null;function l(){if(t)return!0;let E=window.AudioContext||window.webkitAudioContext;if(!E)return!1;t=new E,e=t.createDynamicsCompressor(),e.threshold.value=-16,e.knee.value=18,e.ratio.value=5,e.attack.value=.003,e.release.value=.25,n=t.createGain(),n.gain.value=0,e.connect(n),n.connect(t.destination),s=t.createBiquadFilter(),s.type="lowpass",s.frequency.value=800,s.Q.value=.5,s.connect(e);let x=t.sampleRate*2;a=t.createBuffer(1,x,t.sampleRate);let y=a.getChannelData(0);for(let T=0;T<x;T++)y[T]=Math.random()*2-1;let L=(T,w,C)=>{let b=t.createBufferSource();b.buffer=a,b.loop=!0;let v=t.createBiquadFilter();v.type=T,v.frequency.value=w,v.Q.value=C;let I=t.createGain();return I.gain.value=0,b.connect(v),v.connect(I),I.connect(s),b.start(),{f:v,g:I}};return r=L("bandpass",220,.7),o=L("bandpass",1600,6),!0}function c(E){if(E){if(!l()){i.enabled=!1;return}t.state==="suspended"&&t.resume()}i.enabled=E,t&&n.gain.setTargetAtTime(E?1:0,t.currentTime,.15)}function h(E){if(!t||!i.enabled)return;let x=E.state.intensity,y=Math.pow(x,1.15),L=E.state.gust,T=t.currentTime;n.gain.setTargetAtTime(.004+.996*Math.pow(y,1.3),T,.1),r.g.gain.setTargetAtTime(.08+.92*y,T,.1),o.g.gain.setTargetAtTime(.9*ce(.3,.7,x)*(.55+.45*Math.max(0,L)),T,.12),r.f.frequency.setTargetAtTime(160+640*y+120*L,T,.1),o.f.frequency.setTargetAtTime(1400+1200*y+300*L,T,.15),s.frequency.setTargetAtTime(500+6e3*y,T,.1)}function u(E,x){if(!t||!i.enabled)return;let y=t.currentTime+E,L=t.createBufferSource();L.buffer=a,L.loop=!0;let T=t.createBiquadFilter();T.type="lowpass",T.Q.value=.8,T.frequency.setValueAtTime(260,y),T.frequency.exponentialRampToValueAtTime(80,y+2.5);let w=t.createGain();w.gain.setValueAtTime(1e-4,y),w.gain.exponentialRampToValueAtTime(x,y+.08),w.gain.exponentialRampToValueAtTime(.6*x,y+.5),w.gain.exponentialRampToValueAtTime(1e-4,y+3.2),L.connect(T),T.connect(w),w.connect(e),L.start(y),L.stop(y+3.3)}let d={},p={clank:.1,glass:.18,thud:.3,alarm:.08};function g(E,x,y,L){let T=t.createGain();return T.gain.setValueAtTime(1e-4,E),T.gain.exponentialRampToValueAtTime(x,E+y),T.gain.exponentialRampToValueAtTime(1e-4,E+y+L),T.connect(e),T}function _(E,x,y,L,T,w,C,b){let v=t.createBufferSource();v.buffer=a;let I=t.createBiquadFilter();I.type=x,I.frequency.setValueAtTime(y,E),b&&I.frequency.exponentialRampToValueAtTime(b,E+w+C),I.Q.value=L,v.connect(I),I.connect(g(E,T,w,C)),v.start(E,Math.random()*1.5),v.stop(E+w+C+.05)}function m(E,x,y,L,T,w,C){let b=t.createOscillator();b.type=x,b.frequency.setValueAtTime(y,E),C&&b.frequency.exponentialRampToValueAtTime(C,E+T+w),b.connect(g(E,L,T,w)),b.start(E),b.stop(E+T+w+.05)}function f(E,x=1,y=0){if(!t||!i.enabled)return;let L=t.currentTime+y;if(!(L-(d[E]??-1)<(p[E]??0))){if(d[E]=L,E==="clank")_(L,"bandpass",1600+Math.random()*900,7,.32*x,.004,.2),m(L,"triangle",700+Math.random()*500,.1*x,.003,.3),m(L+.02,"sine",1900+Math.random()*900,.05*x,.003,.2);else if(E==="glass"){_(L,"highpass",3800,.8,.28*x,.003,.28);for(let T=0;T<4;T++)m(L+Math.random()*.14,"sine",2800+Math.random()*3400,.05*x,.002,.1+Math.random()*.16)}else if(E==="thud")_(L,"lowpass",200,.8,.55*x,.006,.32,90),m(L,"sine",78,.5*x,.005,.45,36);else if(E==="alarm"){let T=2500+Math.random()*800;m(L,"square",T,.04*x,.004,.08),m(L+.14,"square",T*1.12,.04*x,.004,.08)}}}return{setEnabled:c,update:h,thunder:u,play:f,state:i,ctxState:()=>t?t.state:"none"}}var wn=i=>document.getElementById(i);function wf(i){let t={on:!1,t:0,up:26,down:18,hold:1.5,log:[]};return t.update=e=>{if(!t.on)return;t.t+=e;let n=t.up+t.hold*2+t.down,s=t.t%n,r;s<t.up?r=_e(sn,cn,s/t.up):s<t.up+t.hold?r=cn:s<t.up+t.hold+t.down?r=_e(cn,sn,(s-t.up-t.hold)/t.down):r=sn,i.setLevel(r)},t.start=e=>{t.on=!0,t.t=(i.state.level-sn)/(cn-sn)*t.up,t.log.push(["start",e,Math.round(performance.now())])},t.cancel=e=>{t.on=!1,t.log.push(["cancel",e,Math.round(performance.now())])},t.toggle=e=>(t.on?t.cancel(e):t.start(e),t.on),t}function Sf({wind:i,auto:t,recorder:e,audio:n,onScene:s}){let r={ui:wn("ui"),slider:wn("wind"),ticks:wn("ticks"),num:wn("levelNum"),name:wn("levelName"),en:wn("levelEn"),range:wn("levelRange"),kmh:wn("levelKmh"),live:wn("levelLive"),liveKmh:wn("levelLiveKmh"),desc:wn("levelDesc"),auto:wn("auto"),sound:wn("sound"),record:wn("record"),fps:wn("fps")};for(let E=sn;E<=cn;E++){let x=document.createElement("span");x.style.left=`${(E-sn)/(cn-sn)*100}%`,x.dataset.label=String(E),x.style.setProperty("--c",dh[E-1]),r.ticks.appendChild(x)}let o=!1,a=null,l=()=>{a={from:i.state.level,to:Math.round(i.state.level),t:0}};r.slider.addEventListener("pointerdown",()=>{o=!0,a=null}),window.addEventListener("pointerup",()=>{o&&(o=!1,l())}),r.slider.addEventListener("input",()=>{t.cancel("slider"),a=null,i.setLevel(parseFloat(r.slider.value))}),r.slider.addEventListener("change",()=>{o||l()}),r.auto.addEventListener("click",()=>{t.toggle("button"),r.auto.blur()}),r.sound.addEventListener("click",()=>{n.setEnabled(!n.state.enabled),r.sound.blur()}),e?r.record.addEventListener("click",()=>{e.recording?e.stop():e.start(),r.record.blur()}):r.record.hidden=!0;let h=[...wn("sceneSeg").querySelectorAll("button")],u=null;for(let E of h)E.addEventListener("click",()=>{s(E.dataset.scene),E.blur()});function d(E){if(E!==u){u=E;for(let x of h)x.classList.toggle("on",x.dataset.scene===E);wn("sceneName").textContent=`${h.find(x=>x.dataset.scene===E).textContent}\u573A\u666F`}}let p=!1,g=E=>{t.cancel("key"),a=null,i.setLevel(Se(Math.round(i.state.level)+E,sn,cn))};window.addEventListener("keydown",E=>{p||(E.code==="Space"?(E.preventDefault(),t.toggle("space")):E.code==="ArrowRight"||E.code==="ArrowUp"?(E.preventDefault(),g(1)):E.code==="ArrowLeft"||E.code==="ArrowDown"?(E.preventDefault(),g(-1)):E.code==="Home"?g(-cn):E.code==="End"&&g(cn))});let _={num:null,fps:-1,auto:null,sound:null,rec:null},m=(E,x)=>{E.textContent!==x&&(E.textContent=x)};function f({fps:E,dt:x}){if(a){a.t+=x;let C=ce(0,1,a.t/.25);i.setLevel(_e(a.from,a.to,C)),a.t>=.25&&(a=null)}o||(r.slider.value=String(i.state.level)),r.slider.style.setProperty("--p",`${(i.state.level-sn)/(cn-sn)*100}%`);let y=Se(Math.round(i.state.shown),sn,cn),L=Ci[y-1];if(y!==_.num){r.num.textContent=String(y),r.name.textContent=L.name,r.en.textContent=L.en,r.range.textContent=`${L.mps[0]}\u2013${L.mps[1]} m/s`,r.kmh.textContent=`${L.kmh[0]}\u2013${L.kmh[1]} km/h`,r.desc.textContent=L.land,r.ui.style.setProperty("--lv",dh[y-1]);for(let C of r.ticks.children)C.classList.toggle("active",C.dataset.label===String(y));_.num=y}m(r.live,i.state.speed.toFixed(1)),m(r.liveKmh,`${Math.round(i.state.speed*3.6)} km/h`);let T=t.on?"\u275A\u275A \u6682\u505C\u6F14\u793A":"\u25B6 \u81EA\u52A8\u6F14\u793A";T!==_.auto&&(r.auto.textContent=T,r.auto.classList.toggle("on",t.on),_.auto=T);let w=n.state.enabled?"\u{1F50A} \u98CE\u58F0\uFF1A\u5F00":"\u{1F507} \u98CE\u58F0\uFF1A\u5173";if(w!==_.sound&&(r.sound.textContent=w,r.sound.classList.toggle("on",n.state.enabled),_.sound=w),e){let C=e.recording?`\u25A0 \u505C\u6B62 ${e.elapsed.toFixed(1)} s`:"\u25CF \u5F55\u5236";C!==_.rec&&(r.record.textContent=C,r.record.classList.toggle("on",e.recording),_.rec=C)}E&&Math.round(E)!==_.fps&&(r.fps.textContent=`${Math.round(E)} fps`,_.fps=Math.round(E))}return{frame:f,setScene:d,setIgnoreKeys:E=>p=E}}var tn=i=>document.getElementById(i),wh={lastError:null};window.addEventListener("error",i=>{wh.lastError=i.message;let t=document.createElement("div");t.id="boot-log",t.className="hidden",t.textContent="ERROR: "+i.message,document.body.appendChild(t)});function nv(i){console.error(i),tn("loading").classList.add("hidden"),tn("errorText").textContent=i&&i.message?i.message:String(i),tn("error").classList.remove("hidden");let t=document.createElement("div");t.id="boot-log",t.className="hidden",t.textContent="FATAL: "+(i&&i.stack||i),document.body.appendChild(t)}function iv(i){if(typeof MediaRecorder>"u"||!i.captureStream)return null;let t=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(r=>MediaRecorder.isTypeSupported(r));if(!t)return null;let e=null,n=[],s=0;return{get recording(){return!!e},get elapsed(){return e?(performance.now()-s)/1e3:0},start(){e||(n=[],e=new MediaRecorder(i.captureStream(60),{mimeType:t,videoBitsPerSecond:14e6}),e.ondataavailable=r=>{r.data.size&&n.push(r.data)},e.onstop=()=>{let r=new Blob(n,{type:t}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`\u98CE\u529B\u7B49\u7EA7\u6F14\u793A.${t.includes("mp4")?"mp4":"webm"}`,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e4)},e.start(250),s=performance.now())},stop(){if(!e)return;let r=e;e=null,r.stop()}}}function sv(){let i=tn("scene"),t;try{t=new Xo({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch{throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u521B\u5EFA WebGL \u4E0A\u4E0B\u6587\u3002\u8BF7\u4F7F\u7528\u6700\u65B0\u7248 Chrome / Edge / Safari / Firefox\uFF0C\u5E76\u786E\u8BA4\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002")}let e=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(e),t.outputColorSpace=Cn,t.toneMapping=Kc,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=$c,t.info.autoReset=!1;let n=new Yo,s=new Pn(_s.fov,1,.3,1200);s.position.set(..._s.pos);let r=new xa(s,i);r.target.set(..._s.target),r.enableDamping=!0,r.dampingFactor=.07,r.enablePan=!1,r.minDistance=_s.minDistance,r.maxDistance=_s.maxDistance,r.minPolarAngle=.15,r.maxPolarAngle=1.52,r.rotateSpeed=.6,r.zoomSpeed=.8;let o=Sd(),a=ef(n),l=sf(n),c=bf();a.setOnBolt(K=>c.thunder(.3+Math.random()*1.2,.5+.5*((K-10)/7)));let h={particles:l,audio:c,settling:!1};h.sfx=(K,rt,U)=>{h.settling||c.play(K,rt,U)};let u=[lf(h),Ef(h)],d=null;for(let K of u)K.group.visible=!1;n.add(...u.map(K=>K.group));let p=()=>{let K=window.innerWidth,rt=window.innerHeight;t.setSize(K,rt,!1),s.aspect=K/rt,s.updateProjectionMatrix(),a.setParticleScale(rt*e/2/Math.tan(s.fov*Math.PI/360))};window.addEventListener("resize",p),p();let g={paused:!1,t:0},_={overcast:0,storm:0,flash:0,light:1,rain:0,sunDir:a.sunDir};function m(K){g.t+=K,o.update(K),_=a.update(K,o,g.t),d.update(K,o,g.t,_),l.update(K,o,g.t,_),c.update(o)}function f(K){let rt=Math.round(K*60);for(let U=0;U<rt;U++)C.update(1/60),b.frame({fps:0,dt:1/60}),m(1/60)}function E(K,rt){if(d&&(d.group.visible=!1),d=K,d.group.visible=!0,a.setProfile(d.profile),l.setSources(d.sources),s.position.set(...d.camera.pos),r.target.set(...d.camera.target),r.minDistance=d.camera.minDistance,r.maxDistance=d.camera.maxDistance,r.update(),b.setScene(d.id),rt){h.settling=!0;for(let U=0;U<150;U++)m(1/60);h.settling=!1}}function x(K){let rt=u.find(U=>U.id===K);!rt||rt===d||E(rt,!0)}let y=new R,L=new R;function T(){let K=ce(fe.shake[0],fe.shake[1],o.state.shown),rt=.25*K*K*(.7+.5*Math.abs(o.state.gust));y.set(mn(g.t*9,1),mn(g.t*8.3,2)*.7,mn(g.t*7.1,3)).multiplyScalar(rt)}let w=iv(i),C=wf(o),b=Sf({wind:o,auto:C,recorder:w,audio:c,onScene:x}),v=window.location.hash,I=/scene=(\w+)/.exec(v);E(u.find(K=>K.id===(I&&I[1]))||u[0],!1);let q=/cam=([-\d.,]+)/.exec(v);if(q){let[K,rt,U,j,ht,pt]=q[1].split(",").map(Number);[K,rt,U,j,ht,pt].every(Number.isFinite)&&(s.position.set(K,rt,U),r.target.set(j,ht,pt),r.update())}let O=/level=([\d.]+)/.exec(v);O?(o.setLevel(parseFloat(O[1]),!0),v.includes("pause")&&(g.paused=!0)):o.setLevel(uh,!0),f(2.5),tn("loading").classList.add("hidden");let D=0,X=performance.now(),B=0,J=0;function F(K){try{t.info.reset(),b.frame({fps:D,dt:K}),g.paused||(C.update(K),m(K)),r.update(),L.copy(s.position),T(),s.position.add(y),s.updateMatrixWorld(),t.render(n,s),s.position.copy(L)}catch(rt){wh.lastError=rt&&rt.stack||String(rt)}}t.setAnimationLoop(()=>{let K=performance.now(),rt=Math.min((K-X)/1e3,.05);X=K,F(rt),B+=1,J+=rt,J>=.5&&(D=B/J,B=0,J=0)});function it(){return{scene:d.id,level:+o.state.level.toFixed(2),shown:+o.state.shown.toFixed(2),speed:+o.state.speed.toFixed(2),mean:+o.state.mean.toFixed(2),auto:C.on,autoLog:C.log.slice(-10),paused:g.paused,fps:+D.toFixed(0),calls:t.info.render.calls,rain:+_.rain.toFixed(2),overcast:+_.overcast.toFixed(2),storm:+_.storm.toFixed(2),...d.stats(),...l.stats(),audio:{enabled:c.state.enabled,ctx:c.ctxState()},lastError:wh.lastError,shaderErrors:t.info.programs.filter(K=>K.diagnostics).map(K=>K.diagnostics)}}let $={setLevel:(K,rt=!0)=>{C.cancel("api"),o.setLevel(K,rt)},play:()=>C.start("api"),pause:()=>C.cancel("api"),setScene:x,setIgnoreKeys:K=>b.setIgnoreKeys(K),setPaused:K=>{g.paused=K},settle:f,frame:()=>{X=performance.now(),F(1/60)},state:it,renderer:t,scenes:u};window.__demo=$,window.location.hash.startsWith("#autotest")&&setTimeout(rv,50)}function rv(){let i=window.__demo,t=location.hash,e=t.includes("=")?t.slice(t.indexOf("=")+1):"scale",n=tn("autotest-result"),s=r=>{n.textContent=JSON.stringify(r),n.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{let r=/[&?]scene=(\w+)/.exec(t);r&&i.setScene(r[1]);let o=e.replace(/[&?]scene=\w+/,"");o==="scale"?ov(s):o==="flow"?lv(s):o==="city"?av(s):o==="perf"?cv(s):o==="cloth"?hv(s):o.startsWith("shot:")?uv(o.slice(5)):s({error:"unknown mode "+e})}catch(r){s({error:String(r&&r.stack||r)})}}function ov(i){let t=window.__demo,e={checks:[],samples:[]},n=(a,l,c)=>e.checks.push({name:a,pass:!!l,info:c});t.setPaused(!1);for(let a=sn;a<=cn+1e-6;a+=.5){t.setLevel(a),t.settle(1.5);let l=0;for(let h=0;h<60;h++)t.settle(1/60),l+=t.state().flagAngle;let c=t.state();c.flagAvg=+(l/60).toFixed(1),e.samples.push(c)}let s=a=>e.samples.find(l=>Math.abs(l.level-a)<1e-6),r=!0;for(let a=sn;a<=cn;a++){let l=s(a),[c,h]=Ci[a-1].mps;(l.mean<c||l.mean>h)&&(r=!1)}n("mean speed within GB/T range at integer levels",r,e.samples.filter(a=>Number.isInteger(a.level)).map(a=>a.mean)),n("flag hangs at 2 (lift vs level 1 < 20deg)",s(2).flagAvg<s(1).flagAvg+20,[s(1).flagAvg,s(2).flagAvg]),n("flag ~45deg at 3",s(3).flagAvg>=40,[s(3).flagAvg,s(3).flagAngle]),n("flag streams at 5",s(5).flagAvg>=75,[s(5).flagAvg,s(5).flagAngle]),n("no leaves at 1",s(1).leavesAir===0,s(1).leavesAir),n("more leaves at 5 than 3",s(5).leavesAir>s(3).leavesAir&&s(3).leavesAir>0,[s(3).leavesAir,s(5).leavesAir]),n("no dust at 3, dust at 6",s(3).dust===0&&s(6).dust>.5,[s(3).dust,s(6).dust]),n("no tiles gone at 8, some at 10",s(8).tilesGone===0&&s(10).tilesGone>0,[s(8).tilesGone,s(10).tilesGone]),n("all tiles gone at 14",s(14).tilesGone===s(14).tilesTotal,s(14).tilesGone),n("chimney cap intact at 8, gone at 9",!s(8).chimneyCapGone&&s(9).chimneyCapGone,null),n("first tiles at 9",s(9).tilesGone>=1&&s(9).tilesGone<=12,s(9).tilesGone),n("no twigs broken at 7, some at 9",s(7).twigsBroken===0&&s(9).twigsBroken>0,[s(7).twigsBroken,s(9).twigsBroken]),n("trees standing at 9",s(9).trees.every(a=>a==="standing"),s(9).trees),n("young fallen at 11",s(11).trees[1]==="fallen",s(11).trees),n("oak fallen at 13",s(13).trees[0]==="fallen",s(13).trees),n("sapling never falls",s(17).trees[2]==="standing",s(17).trees),n("windows intact at 9, windward broken at 11",s(9).windowsBroken===0&&s(11).windowsBroken===1,[s(9).windowsBroken,s(11).windowsBroken]),n("all windows broken at 13",s(13).windowsBroken===4,s(13).windowsBroken),n("no rain at 8, rain at 11",s(8).rain===0&&s(11).rain>.3,[s(8).rain,s(11).rain]),n("overcast rises",s(5).overcast<.1&&s(9).overcast>.8,[s(5).overcast,s(9).overcast]),n("no plastic bags in the countryside",s(8).bags===0&&s(14).bags===0,[s(8).bags,s(14).bags]);let o=e.samples[e.samples.length-1];n("no runtime / shader errors",!o.lastError&&o.shaderErrors.length===0,{lastError:o.lastError,shaderErrors:o.shaderErrors}),e.pass=e.checks.every(a=>a.pass),i(e)}function av(i){let t=window.__demo,e={checks:[],samples:[]},n=(a,l,c)=>e.checks.push({name:a,pass:!!l,info:c});t.setScene("city"),t.setPaused(!1);for(let a=sn;a<=cn+1e-6;a+=.5)t.setLevel(a),t.settle(2.5),e.samples.push(t.state());let s=a=>e.samples.find(l=>Math.abs(l.level-a)<1e-6),r=a=>a.trees.filter(l=>l==="fallen"||l==="falling").length;n("scene is city",s(3).scene==="city",s(3).scene),n("flag ~45deg at 3 and streaming at 5 (city)",s(3).flagAngle>=40&&s(5).flagAngle>=75,[s(3).flagAngle,s(5).flagAngle]),n("nothing tipped, broken or sliding up to 6",s(6).binsTipped===0&&s(6).bikesDown===0&&s(6).ebikesDown===0&&s(6).maxCarDisp<.05&&s(6).cityWindowsBroken===0&&s(6).awningsGone===0,[s(6).binsTipped,s(6).bikesDown,s(6).ebikesDown,s(6).maxCarDisp,s(6).cityWindowsBroken]),n("bikes: first ones down at 7 (not all), all down at 8",s(7).bikesDown>=2&&s(7).bikesDown<s(7).bikes&&s(8).bikesDown===s(8).bikes,[s(7).bikesDown,s(8).bikesDown]),n("no twigs broken at 7, some at 9",s(7).twigsBroken===0&&s(9).twigsBroken>0,[s(7).twigsBroken,s(9).twigsBroken]),n("plastic bags: none at 3, a couple at 4, more at 6",s(3).bags===0&&s(4).bags>0&&s(4).bags<=3&&s(6).bags>s(4).bags,[s(3).bags,s(4).bags,s(6).bags]),n("bins: none tipped at 8, all tipped at 9, sliding at 10, all airborne at 13",s(8).binsTipped===0&&s(9).binsTipped===s(9).bins&&s(10).binsGone>=5&&s(13).binsFlying===s(13).bins,[s(8).binsTipped,s(9).binsTipped,s(10).binsGone,s(13).binsFlying]),n("e-bikes: all up at 9, all down at 10, all airborne at 15",s(9).ebikesDown===0&&s(10).ebikesDown===s(10).ebikes&&s(14).ebikesFlying===0&&s(15).ebikesFlying===s(15).ebikes,[s(9).ebikesDown,s(10).ebikesDown,s(14).ebikesFlying,s(15).ebikesFlying]),n("bikes: two airborne at 12 (not all), all at 13",s(12).bikesFlying>=2&&s(12).bikesFlying<s(12).bikes&&s(13).bikesFlying===s(13).bikes,[s(12).bikesFlying,s(13).bikesFlying]),n("cars: none moved at 12, sliding at 13",s(12).maxCarDisp<.05&&s(13).carsMoved>=4,[s(12).maxCarDisp,s(13).carsMoved]),n("car glass: intact at 11, some at 12, all at 13",s(11).carsGlassGone===0&&s(12).carsGlassGone>0&&s(12).carsGlassGone<s(12).cars&&s(13).carsGlassGone===s(13).cars,[s(11).carsGlassGone,s(12).carsGlassGone,s(13).carsGlassGone]),n("van on its side at 13, and still the only one at 14",s(13).carsDown===1&&s(13).carStates[2]==="onSide"&&s(14).carsDown===1,[s(13).carsDown,s(13).carStates,s(14).carsDown]),n("all cars on their side at 15",s(15).carsDown===s(15).cars,[s(15).carsDown,s(15).carStates]),n("cars tossed: some at 16, all at 17",s(16).carsTossed>=1&&s(17).carsTossed===s(17).cars,[s(16).carsTossed,s(17).carsTossed]),n("windows: intact at 9, first ones at 10, ~a third at 11, most at 12, all at 14",s(9).cityWindowsBroken===0&&s(10).cityWindowsBroken>0&&s(10).cityWindowsBroken<=.1*s(10).cityWindowsTotal&&s(11).cityWindowsBroken>=.2*s(11).cityWindowsTotal&&s(11).cityWindowsBroken<.5*s(11).cityWindowsTotal&&s(12).cityWindowsBroken>=.6*s(12).cityWindowsTotal&&s(14).cityWindowsBroken===s(14).cityWindowsTotal,[s(9).cityWindowsBroken,s(10).cityWindowsBroken,s(11).cityWindowsBroken,s(12).cityWindowsBroken,s(14).cityWindowsBroken,s(14).cityWindowsTotal]),n("trees: standing at 9, small ones down at 10 (not all), all down at 11",r(s(9))===0&&r(s(10))>=2&&r(s(10))<s(10).trees.length&&r(s(11))===s(11).trees.length,[s(9).trees,s(10).trees,s(11).trees]),n("awnings: intact at 8, first torn at 9, all gone at 10",s(8).awningsGone===0&&s(9).awningsGone>=1&&s(9).awningsGone<s(9).awningsTotal&&s(10).awningsGone===s(10).awningsTotal,[s(8).awningsGone,s(9).awningsGone,s(10).awningsGone]),n("blade signs: hanging at 10, first down at 11, all down at 12",s(10).signsGone===0&&s(11).signsGone>=1&&s(11).signsGone<s(11).signsTotal&&s(12).signsGone===s(12).signsTotal,[s(10).signsGone,s(11).signsGone,s(12).signsGone]),n("billboard intact at 11, gone at 12",!s(11).billboardGone&&s(12).billboardGone,null),n("shelter glass: whole at 11, one panel at 12, both at 13",s(11).shelterGlassGone===0&&s(12).shelterGlassGone===1&&s(13).shelterGlassGone===2,[s(11).shelterGlassGone,s(12).shelterGlassGone,s(13).shelterGlassGone]),n("same rain as the countryside",s(8).rain===0&&s(11).rain>.3,[s(8).rain,s(11).rain]),t.setLevel(3),t.settle(5);let o=t.state();n("back to 3 resets the city",o.binsTipped===0&&o.binsFlying===0&&o.bikesDown===0&&o.bikesFlying===0&&o.ebikesDown===0&&o.carsDown===0&&o.carsTossed===0&&o.maxCarDisp<.05&&o.carsGlassGone===0&&o.cityWindowsBroken===0&&!o.billboardGone&&o.awningsGone===0&&o.signsGone===0&&o.shelterGlassGone===0&&o.trees.every(a=>a==="standing")&&o.twigsBroken===0,o),n("no runtime / shader errors",!o.lastError&&o.shaderErrors.length===0,{lastError:o.lastError,shaderErrors:o.shaderErrors}),e.pass=e.checks.every(a=>a.pass),i(e)}async function lv(i){let t=window.__demo,e={checks:[],errors:[]},n=(r,o,a)=>e.checks.push({name:r,pass:!!o,info:a}),s=()=>new Promise(r=>setTimeout(r,0));try{let r=tn("wind");t.setPaused(!1),t.setLevel(3),t.settle(1),r.value="6.4",r.dispatchEvent(new Event("input",{bubbles:!0})),await s(),n("slider input sets level",Math.abs(t.state().level-6.4)<.01,t.state().level),r.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0})),window.dispatchEvent(new PointerEvent("pointerup",{bubbles:!0})),t.settle(.6),n("release snaps to integer",t.state().level===6,t.state().level),n("slider DOM follows level",Math.abs(parseFloat(r.value)-6)<.01,r.value),window.dispatchEvent(new KeyboardEvent("keydown",{code:"ArrowRight",key:"ArrowRight",bubbles:!0})),n("ArrowRight +1",t.state().level===7,t.state().level),window.dispatchEvent(new KeyboardEvent("keydown",{code:"ArrowLeft",key:"ArrowLeft",bubbles:!0})),n("ArrowLeft -1",t.state().level===6,t.state().level),tn("auto").click(),await s();let o=t.state().level;t.settle(3),n("auto demo on and rising",t.state().auto&&t.state().level>o,[o,t.state().level]),n("auto button label",tn("auto").classList.contains("on"),tn("auto").textContent),window.dispatchEvent(new KeyboardEvent("keydown",{code:"Space",key:" ",bubbles:!0})),await s(),n("space toggles auto off",!t.state().auto,t.state().auto),tn("sound").click(),await s(),n("sound enabled",t.state().audio.enabled,t.state().audio),tn("sound").click(),await s(),n("sound disabled",!t.state().audio.enabled,t.state().audio),tn("auto").click(),await s(),r.value="9",r.dispatchEvent(new Event("input",{bubbles:!0})),await s(),n("slider cancels auto demo",!t.state().auto&&t.state().level===9,[t.state().auto,t.state().level]),t.settle(1.5),n("readout shows level 9",tn("levelNum").textContent==="9"&&tn("levelName").textContent==="\u70C8\u98CE",[tn("levelNum").textContent,tn("levelName").textContent]),t.setLevel(13),t.settle(3);let a=t.state();n("level 13 damage",a.tilesGone>100&&a.windowsBroken===4&&a.trees[0]==="fallen"&&a.trees[1]==="fallen",a),t.setLevel(3),t.settle(3);let l=t.state();n("back to 3 resets everything",l.tilesGone===0&&l.windowsBroken===0&&!l.chimneyCapGone&&l.picketsGone===0&&l.trees.every(d=>d==="standing")&&l.twigsBroken===0,l),tn("sceneCity").click(),await s(),n("switch to city",t.state().scene==="city"&&tn("sceneCity").classList.contains("on")&&!tn("sceneCountry").classList.contains("on"),t.state().scene),t.setLevel(16),t.settle(3);let c=t.state();n("city damage at 16",c.carsDown===c.cars&&c.cityWindowsBroken>c.cityWindowsTotal*.8&&c.bikesDown===c.bikes&&c.binsTipped===c.bins,c),tn("sceneCountry").click(),await s();let h=t.state();n("switch back: country is already at the same wind",h.scene==="country"&&h.tilesGone===h.tilesTotal&&h.trees[0]==="fallen"&&h.trees[1]==="fallen",h),n("city had plastic bags at 16",c.bags>0,c.bags),t.settle(15),n("no plastic bags left in the countryside",t.state().scene==="country"&&t.state().bags===0,t.state().bags),t.setLevel(3),t.settle(3),tn("sceneCity").click(),await s();let u=t.state();n("back to 3 resets the city too",u.scene==="city"&&u.carsDown===0&&u.maxCarDisp<.05&&u.bikesDown===0&&u.binsTipped===0&&u.cityWindowsBroken===0&&!u.billboardGone,u),tn("sceneCountry").click(),await s(),n("no runtime / shader errors",!u.lastError&&u.shaderErrors.length===0,{lastError:u.lastError,shaderErrors:u.shaderErrors})}catch(r){e.errors.push(String(r&&r.stack||r))}e.pass=e.errors.length===0&&e.checks.every(r=>r.pass),i(e)}function cv(i){let t=window.__demo;t.setIgnoreKeys(!0),t.setPaused(!1),t.setLevel(cn),t.settle(2);let e=[],n=performance.now(),s=0,r=()=>{let o=performance.now();if(s>30&&e.push(o-n),n=o,s+=1,s<630){requestAnimationFrame(r);return}e.sort((c,h)=>c-h);let a=e.reduce((c,h)=>c+h,0)/e.length,l=t.state();i({scene:l.scene,frames:e.length,avgMs:+a.toFixed(2),fps:+(1e3/a).toFixed(1),p50:+e[Math.floor(e.length*.5)].toFixed(2),p95:+e[Math.floor(e.length*.95)].toFixed(2),max:+e[e.length-1].toFixed(2),over20ms:e.filter(c=>c>20).length,level:l.level,autoLog:l.autoLog,calls:l.calls,lastError:l.lastError,shaderErrors:l.shaderErrors})};requestAnimationFrame(r)}function hv(i){let t=window.__demo,e=[];t.setPaused(!1);for(let n of[1,2,3,4,5,6,8,12,17]){t.setLevel(n),t.settle(3);let s=t.scenes.find(l=>l.id===t.state().scene).cloth.pos,r=25,o=[];for(let l of[0,4,8,12,16,20,24]){let c=(8*r+l)*3;o.push([+s[c].toFixed(2),+s[c+1].toFixed(2),+s[c+2].toFixed(2)])}let a={minX:1e9,maxX:-1e9,minY:1e9,maxY:-1e9,minZ:1e9,maxZ:-1e9};for(let l=0;l<s.length;l+=3)a.minX=Math.min(a.minX,s[l]),a.maxX=Math.max(a.maxX,s[l]),a.minY=Math.min(a.minY,s[l+1]),a.maxY=Math.max(a.maxY,s[l+1]),a.minZ=Math.min(a.minZ,s[l+2]),a.maxZ=Math.max(a.maxZ,s[l+2]);for(let l of Object.keys(a))a[l]=+a[l].toFixed(2);e.push({L:n,angle:t.state().flagAngle,row8:o,bbox:a})}i({out:e,lastError:t.state().lastError,shaderErrors:t.state().shaderErrors})}function uv(i){let t=window.__demo,[e,n]=i.includes(":")?i.split(":"):[null,i];e&&t.setScene(e);let s=parseFloat(n)||uh;t.setLevel(Se(s,sn,cn)),t.settle(3),t.setPaused(!0),t.frame();let r=document.createElement("div");r.id="shot-info",r.className="hidden",r.textContent=JSON.stringify(t.state()),document.body.appendChild(r),document.title="SHOT_READY"}setTimeout(()=>{try{sv()}catch(i){nv(i)}},50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
