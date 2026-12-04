(()=>{var Ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,kc=1,Pd=2;var Zh=1,zl=2,On=3,ri=0,ze=1,Fn=2,ii=0,Qi=1,Vc=2,Hc=3,Gc=4,Id=5,_i=100,Ld=101,Dd=102,Ud=103,Nd=104,Od=200,Fd=201,Bd=202,zd=203,go=204,_o=205,kd=206,Vd=207,Hd=208,Gd=209,Wd=210,Xd=211,qd=212,$d=213,Yd=214,xo=0,yo=1,vo=2,is=3,bo=4,Mo=5,So=6,wo=7,Jh=0,Zd=1,Jd=2,si=0,Kd=1,jd=2,Qd=3,tf=4,ef=5,nf=6,sf=7;var Kh=300,ss=301,rs=302,Eo=303,To=304,ya=306,Os=1e3,vi=1001,Ao=1002,qe=1003,rf=1004;var ur=1005;var en=1006,Fa=1007;var bi=1008;var kn=1009,jh=1010,Qh=1011,Fs=1012,kl=1013,Mi=1014,Sn=1015,Zs=1016,Vl=1017,Hl=1018,as=1020,tu=35902,eu=1021,nu=1022,dn=1023,iu=1024,su=1025,ts=1026,os=1027,Gl=1028,Wl=1029,ru=1030,Xl=1031;var ql=1033,Fr=33776,Br=33777,zr=33778,kr=33779,Co=35840,Ro=35841,Po=35842,Io=35843,Lo=36196,Do=37492,Uo=37496,No=37808,Oo=37809,Fo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,$o=37820,Yo=37821,Vr=36492,Zo=36494,Jo=36495,au=36283,Ko=36284,jo=36285,Qo=36286;var Hr=2300,tl=2301,Ba=2302,Wc=2400,Xc=2401,qc=2402;var af=3200,of=3201;var ou=0,lf=1,ni="",Be="srgb",ds="srgb-linear",va="linear",ne="srgb";var Ni=7680;var $c=519,cf=512,hf=513,uf=514,lu=515,df=516,ff=517,pf=518,mf=519,Yc=35044,cu=35048;var Zc="300 es",Bn=2e3,Gr=2001,Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jc=1234567,Ps=Math.PI/180,Bs=180/Math.PI;function Ii(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function $l(n,t){return(n%t+t)%t}function gf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _f(n,t,e){return n!==t?(e-n)/(t-n):0}function Is(n,t,e){return(1-e)*n+e*t}function xf(n,t,e,i){return Is(n,t,1-Math.exp(-e*i))}function yf(n,t=1){return t-Math.abs($l(n,t*2)-t)}function vf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sf(n,t){return n+Math.random()*(t-n)}function wf(n){return n*(.5-Math.random())}function Ef(n){n!==void 0&&(Jc=n);let t=Jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tf(n){return n*Ps}function Af(n){return n*Bs}function Cf(n){return(n&n-1)===0&&n!==0}function Rf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function If(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hu={DEG2RAD:Ps,RAD2DEG:Bs,generateUUID:Ii,clamp:Te,euclideanModulo:$l,mapLinear:gf,inverseLerp:_f,lerp:Is,damp:xf,pingpong:yf,smoothstep:vf,smootherstep:bf,randInt:Mf,randFloat:Sf,randFloatSpread:wf,seededRandom:Ef,degToRad:Tf,radToDeg:Af,isPowerOfTwo:Cf,ceilPowerOfTwo:Rf,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:If,normalize:Ue,denormalize:Ji},dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],T=s[1],M=s[4],v=s[7],D=s[2],R=s[5],A=s[8];return r[0]=a*x+o*T+l*D,r[3]=a*m+o*M+l*R,r[6]=a*p+o*v+l*A,r[1]=c*x+h*T+u*D,r[4]=c*m+h*M+u*R,r[7]=c*p+h*v+u*A,r[2]=d*x+f*T+g*D,r[5]=d*m+f*M+g*R,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new Xt;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){let n=Wr("canvas");return n.style.display="block",n}var Kc={};function Cs(n){n in Kc||(Kc[n]=!0,console.warn(n))}function Df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Uf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(n.r=zn(n.r),n.g=zn(n.g),n.b=zn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(n.r=es(n.r),n.g=es(n.g),n.b=es(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ni?va:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jc=[.64,.33,.3,.6,.15,.06],Qc=[.2126,.7152,.0722],th=[.3127,.329],eh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[ds]:{primaries:jc,whitePoint:th,transfer:va,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Qc,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:jc,whitePoint:th,transfer:ne,toXYZ:eh,fromXYZ:nh,luminanceCoefficients:Qc,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var Oi,el=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Wr("canvas")),Oi.width=t.width,Oi.height=t.height;let i=Oi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zn(e[i]/255)*255):e[i]=zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ka(s[a].image)):r.push(ka(s[a]))}else r=ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ff=0,ke=class n extends Vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=vi,s=vi,r=en,a=bi,o=dn,l=kn,c=n.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ii(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Kh;ke.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,D=(p+1)/2,R=(h+d)/4,A=(u+x)/4,I=(g+m)/4;return M>v&&M>D?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=A/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=R/s,r=I/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=A/r,s=I/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Vn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends nl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qr=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let D=Math.sqrt(M),R=Math.atan2(D,p*T);m=Math.sin(m*R)/D,o=Math.sin(o*R)/D}let v=o*T;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new U,ih=new fn,Gn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dr.copy(i.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),fr.subVectors(this.max,Ms),Fi.subVectors(t.a,Ms),Bi.subVectors(t.b,Ms),zi.subVectors(t.c,Ms),Jn.subVectors(Bi,Fi),Kn.subVectors(zi,Bi),hi.subVectors(Fi,zi);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-hi.z,hi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,hi.z,0,-hi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-hi.y,hi.x,0];return!Ha(e,Fi,Bi,zi,fr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,Fi,Bi,zi,fr))?!1:(pr.crossVectors(Jn,Kn),e=[pr.x,pr.y,pr.z],Ha(e,Fi,Bi,zi,fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,dr=new Gn,Fi=new U,Bi=new U,zi=new U,Jn=new U,Kn=new U,hi=new U,Ms=new U,fr=new U,pr=new U,ui=new U;function Ha(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ui.fromArray(n,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=i.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bf=new Gn,Ss=new U,Ga=new U,Si=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Bf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ss,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Ga)),this.expandByPoint(Ss.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new U,Wa=new U,mr=new U,jn=new U,Xa=new U,gr=new U,qa=new U,zs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wa.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=jn.dot(this.direction),l=-jn.dot(mr),c=jn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wa).addScaledVector(mr,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,i,s,r){Xa.subVectors(e,t),gr.subVectors(i,t),qa.crossVectors(Xa,gr);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);let l=o*this.direction.dot(gr.crossVectors(jn,gr));if(l<0)return null;let c=o*this.direction.dot(Xa.cross(jn));if(c<0||l+c>a)return null;let h=-o*jn.dot(qa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,kf)}lookAt(t,e,i){let s=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Qn.crossVectors(i,We),Qn.lengthSq()===0&&(Math.abs(i.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Qn.crossVectors(i,We)),Qn.normalize(),_r.crossVectors(We,Qn),s[0]=Qn.x,s[4]=_r.x,s[8]=We.x,s[1]=Qn.y,s[5]=_r.y,s[9]=We.y,s[2]=Qn.z,s[6]=_r.z,s[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],T=i[3],M=i[7],v=i[11],D=i[15],R=s[0],A=s[4],I=s[8],w=s[12],b=s[1],P=s[5],Y=s[9],V=s[13],q=s[2],J=s[6],L=s[10],k=s[14],O=s[3],tt=s[7],it=s[11],ht=s[15];return r[0]=a*R+o*b+l*q+c*O,r[4]=a*A+o*P+l*J+c*tt,r[8]=a*I+o*Y+l*L+c*it,r[12]=a*w+o*V+l*k+c*ht,r[1]=h*R+u*b+d*q+f*O,r[5]=h*A+u*P+d*J+f*tt,r[9]=h*I+u*Y+d*L+f*it,r[13]=h*w+u*V+d*k+f*ht,r[2]=g*R+x*b+m*q+p*O,r[6]=g*A+x*P+m*J+p*tt,r[10]=g*I+x*Y+m*L+p*it,r[14]=g*w+x*V+m*k+p*ht,r[3]=T*R+M*b+v*q+D*O,r[7]=T*A+M*P+v*J+D*tt,r[11]=T*I+M*Y+v*L+D*it,r[15]=T*w+M*V+v*k+D*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],T=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,D=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,R=e*T+i*M+s*v+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return t[0]=T*A,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*A,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*A,t[4]=M*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*A,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*A,t[12]=D*A,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*A,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,T=l*c,M=l*h,v=l*u,D=i.x,R=i.y,A=i.z;return s[0]=(1-(x+p))*D,s[1]=(f+v)*D,s[2]=(g-M)*D,s[3]=0,s[4]=(f-v)*R,s[5]=(1-(d+p))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+M)*A,s[9]=(m-T)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ki.set(s[0],s[1],s[2]).length(),a=ki.set(s[4],s[5],s[6]).length(),o=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);let c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Bn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===Bn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===Bn)g=(a+r)*u,x=-2*u;else if(o===Gr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ki=new U,cn=new le,zf=new U(0,0,0),kf=new U(1,1,1),Qn=new U,_r=new U,We=new U,sh=new le,rh=new fn,nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vf=0,ah=new U,Vi=new fn,Dn=new le,xr=new U,ws=new U,Hf=new U,Gf=new fn,oh=new U(1,0,0),lh=new U(0,1,0),ch=new U(0,0,1),hh={type:"added"},Wf={type:"removed"},Hi={type:"childadded",child:null},$a={type:"childremoved",child:null},Ce=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new nn,i=new fn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xr.copy(t):xr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ws,xr,this.up):Dn.lookAt(xr,ws,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new U(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new U,Un=new U,Ya=new U,Nn=new U,Gi=new U,Wi=new U,uh=new U,Za=new U,Ja=new U,Ka=new U,ja=new me,Qa=new me,to=new me,xi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hn.subVectors(s,e),Un.subVectors(i,e),Ya.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(Un),l=hn.dot(Ya),c=Un.dot(Un),h=Un.dot(Ya),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ja.setScalar(0),Qa.setScalar(0),to.setScalar(0),ja.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,i),to.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(Qa,r.y),a.addScaledVector(to,r.z),a}static isFrontFacing(t,e,i,s){return hn.subVectors(i,e),Un.subVectors(t,e),hn.cross(Un).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),hn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,i),Wi.subVectors(r,i),Za.subVectors(t,i);let l=Gi.dot(Za),c=Wi.dot(Za);if(l<=0&&c<=0)return e.copy(i);Ja.subVectors(t,s);let h=Gi.dot(Ja),u=Wi.dot(Ja);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Gi,a);Ka.subVectors(t,r);let f=Gi.dot(Ka),g=Wi.dot(Ka);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Wi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return uh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(uh,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},yr={h:0,s:0,l:0};function eo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=$l(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eo(a,r,t+1/3),this.g=eo(a,r,t),this.b=eo(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Kt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Te(Ie.r*255,0,255))*65536+Math.round(Te(Ie.g*255,0,255))*256+Math.round(Te(Ie.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ie.copy(this),e);let i=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Be){Kt.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,i=Ie.g,s=Ie.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(yr);let i=Is(ti.h,yr.h,e),s=Is(ti.s,yr.s,e),r=Is(ti.l,yr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Jt;Jt.NAMES=du;var Xf=0,wi=class extends Vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ii(),this.name="",this.blending=Qi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==go&&(i.blendSrc=this.blendSrc),this.blendDst!==_o&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ei=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ge=new U,vr=new dt,$e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}};var Yr=class extends $e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zr=class extends $e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends $e{constructor(t,e,i){super(new Float32Array(t),e,i)}},qf=0,tn=new le,no=new Ce,Xi=new U,Xe=new Gn,Es=new Gn,Ee=new U,pn=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?Zr:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Xe.min,Es.min),Xe.expandByPoint(Ee),Ee.addVectors(Xe.max,Es.max),Xe.expandByPoint(Ee)):(Xe.expandByPoint(Es.min),Xe.expandByPoint(Es.max))}Xe.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Ee.add(Xi)),s=Math.max(s,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let c=new U,h=new U,u=new U,d=new dt,f=new dt,g=new dt,x=new U,m=new U;function p(I,w,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[I].add(x),o[w].add(x),o[b].add(x),l[I].add(m),l[w].add(m),l[b].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,w=T.length;I<w;++I){let b=T[I],P=b.start,Y=b.count;for(let V=P,q=P+Y;V<q;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new U,v=new U,D=new U,R=new U;function A(I){D.fromBufferAttribute(s,I),R.copy(D);let w=o[I];M.copy(w),M.sub(D.multiplyScalar(D.dot(w))).normalize(),v.crossVectors(R,w);let P=v.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,P)}for(let I=0,w=T.length;I<w;++I){let b=T[I],P=b.start,Y=b.count;for(let V=P,q=P+Y;V<q;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new le,di=new zs,br=new Si,fh=new U,Mr=new U,Sr=new U,wr=new U,io=new U,Er=new U,ph=new U,Tr=new U,Ae=class extends Ce{constructor(t=new pn,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(io.fromBufferAttribute(u,t),a?Er.addScaledVector(io,h):Er.addScaledVector(io.sub(e),h))}e.add(Er)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(br.containsPoint(di.origin)===!1&&(di.intersectSphere(br,fh)===null||di.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),di.copy(t.ray).applyMatrix4(dh),!(i.boundingBox!==null&&di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,D=M;v<D;v+=3){let R=o.getX(v),A=o.getX(v+1),I=o.getX(v+2);s=Ar(this,p,t,i,c,h,u,R,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=Ar(this,a,t,i,c,h,u,T,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,D=M;v<D;v+=3){let R=v,A=v+1,I=v+2;s=Ar(this,p,t,i,c,h,u,R,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let T=m,M=m+1,v=m+2;s=Ar(this,a,t,i,c,h,u,T,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $f(n,t,e,i,s,r,a,o){let l;if(t.side===ze?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ri,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:n}}function Ar(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Mr),n.getVertexPosition(l,Sr),n.getVertexPosition(c,wr);let h=$f(n,t,e,i,Mr,Sr,wr,ph);if(h){let u=new U;xi.getBarycoord(ph,Mr,Sr,wr,u),s&&(h.uv=xi.getInterpolatedAttribute(s,o,l,c,u,new dt)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,l,c,u,new dt)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};xi.getNormal(Mr,Sr,wr,d.normal),h.face=d,h.barycoord=u}return h}var ai=class n extends pn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(x,m,p,T,M,v,D,R,A,I,w){let b=v/A,P=D/I,Y=v/2,V=D/2,q=R/2,J=A+1,L=I+1,k=0,O=0,tt=new U;for(let it=0;it<L;it++){let ht=it*P-V;for(let Ft=0;Ft<J;Ft++){let $t=Ft*b-Y;tt[x]=$t*T,tt[m]=ht*M,tt[p]=q,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=R>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Ft/A),u.push(1-it/I),k+=1}}for(let it=0;it<I;it++)for(let ht=0;ht<A;ht++){let Ft=d+ht+J*it,$t=d+ht+J*(it+1),G=d+(ht+1)+J*(it+1),st=d+(ht+1)+J*it;l.push(Ft,$t,st),l.push($t,G,st),O+=6}o.addGroup(f,O,w),f+=O,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ne(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let s in i)t[s]=i[s]}return t}function Yf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Zf={clone:ls,merge:Ne},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Jr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new U,mh=new dt,gh=new dt,Oe=class extends Jr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ps*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qi=-90,$i=1,sl=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(qi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Oe(qi,$i,t,e);r.layers=this.layers,this.add(r);let a=new Oe(qi,$i,t,e);a.layers=this.layers,this.add(a);let o=new Oe(qi,$i,t,e);o.layers=this.layers,this.add(o);let l=new Oe(qi,$i,t,e);l.layers=this.layers,this.add(l);let c=new Oe(qi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Kr=class extends ke{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:ii});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=en),new sl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},so=new U,jf=new U,Qf=new Xt,un=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=so.subVectors(i,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(so),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Si,Cr=new U,ks=class{constructor(t=new un,e=new un,i=new un,s=new un,r=new un,a=new un){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],T=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+a,d+h,m+g,v+T).normalize(),i[3].setComponents(l-a,d-h,m-g,v-T).normalize(),i[4].setComponents(l-o,d-u,m-x,v-M).normalize(),e===Bn)i[5].setComponents(l+o,d+u,m+x,v+M).normalize();else if(e===Gr)i[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function tp(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cs=class n extends pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*d-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-T,0),x.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let M=T+c*p,v=T+c*(p+1),D=T+1+c*(p+1),R=T+1+c*p;f.push(M,v,R),f.push(v,D,R)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Qp=`struct PhysicalMaterial {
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:dp,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:vp,color_pars_fragment:bp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Np,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Fp,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:kp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:_m,normal_fragment_begin:xm,normal_fragment_maps:ym,normal_pars_fragment:vm,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Fm,shadowmap_vertex:Bm,shadowmask_pars_fragment:zm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:$m,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:Qm,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:_g,meshmatcap_vert:xg,meshmatcap_frag:yg,meshnormal_vert:vg,meshnormal_frag:bg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:wg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Cg,points_frag:Rg,shadow_vert:Pg,shadow_frag:Ig,sprite_vert:Lg,sprite_frag:Dg},xt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([xt.lights,xt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Mn.physical={uniforms:Ne([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Rr={r:0,b:0,g:0},pi=new nn,Ug=new le;function Ng(n,t,e,i,s,r,a){let o=new Jt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1,v=g(T);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===ya)?(h===void 0&&(h=new Ae(new ai(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ls(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(M.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(pi)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new cs(2,2),new En({name:"BackgroundMaterial",uniforms:ls(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(v.colorSpace)!==ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(Rr,fu(n)),i.buffers.color.setClear(Rr.r,Rr.g,Rr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(o,l)},render:x,addToRenderList:m}}function Og(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,P,Y,V,q){let J=!1,L=u(V,Y,P);r!==L&&(r=L,c(r.object)),J=f(b,V,Y,q),J&&g(b,V,Y,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(b,P,Y,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,Y){let V=Y.wireframe===!0,q=i[b.id];q===void 0&&(q={},i[b.id]=q);let J=q[P.id];J===void 0&&(J={},q[P.id]=J);let L=J[V];return L===void 0&&(L=d(l()),J[V]=L),L}function d(b){let P=[],Y=[],V=[];for(let q=0;q<e;q++)P[q]=0,Y[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:Y,attributeDivisors:V,object:b,attributes:{},index:null}}function f(b,P,Y,V){let q=r.attributes,J=P.attributes,L=0,k=Y.getAttributes();for(let O in k)if(k[O].location>=0){let it=q[O],ht=J[O];if(ht===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;L++}return r.attributesNum!==L||r.index!==V}function g(b,P,Y,V){let q={},J=P.attributes,L=0,k=Y.getAttributes();for(let O in k)if(k[O].location>=0){let it=J[O];it===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));let ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),q[O]=ht,L++}r.attributes=q,r.attributesNum=L,r.index=V}function x(){let b=r.newAttributes;for(let P=0,Y=b.length;P<Y;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let Y=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;Y[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),q[b]!==P&&(n.vertexAttribDivisor(b,P),q[b]=P)}function T(){let b=r.newAttributes,P=r.enabledAttributes;for(let Y=0,V=P.length;Y<V;Y++)P[Y]!==b[Y]&&(n.disableVertexAttribArray(Y),P[Y]=0)}function M(b,P,Y,V,q,J,L){L===!0?n.vertexAttribIPointer(b,P,Y,q,J):n.vertexAttribPointer(b,P,Y,V,q,J)}function v(b,P,Y,V){x();let q=V.attributes,J=Y.getAttributes(),L=P.defaultAttributeValues;for(let k in J){let O=J[k];if(O.location>=0){let tt=q[k];if(tt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let it=tt.normalized,ht=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;let $t=Ft.buffer,G=Ft.type,st=Ft.bytesPerElement,gt=G===n.INT||G===n.UNSIGNED_INT||tt.gpuType===kl;if(tt.isInterleavedBufferAttribute){let j=tt.data,bt=j.stride,Pt=tt.offset;if(j.isInstancedInterleavedBuffer){for(let Ot=0;Ot<O.locationSize;Ot++)p(O.location+Ot,j.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Ot=0;Ot<O.locationSize;Ot++)m(O.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let Ot=0;Ot<O.locationSize;Ot++)M(O.location+Ot,ht/O.locationSize,G,it,bt*st,(Pt+ht/O.locationSize*Ot)*st,gt)}else{if(tt.isInstancedBufferAttribute){for(let j=0;j<O.locationSize;j++)p(O.location+j,tt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let j=0;j<O.locationSize;j++)m(O.location+j);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let j=0;j<O.locationSize;j++)M(O.location+j,ht/O.locationSize,G,it,ht*st,ht/O.locationSize*j*st,gt)}}else if(L!==void 0){let it=L[k];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(O.location,it);break;case 3:n.vertexAttrib3fv(O.location,it);break;case 4:n.vertexAttrib4fv(O.location,it);break;default:n.vertexAttrib1fv(O.location,it)}}}}T()}function D(){I();for(let b in i){let P=i[b];for(let Y in P){let V=P[Y];for(let q in V)h(V[q].object),delete V[q];delete P[Y]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let Y in P){let V=P[Y];for(let q in V)h(V[q].object),delete V[q];delete P[Y]}delete i[b.id]}function A(b){for(let P in i){let Y=i[P];if(Y[b.id]===void 0)continue;let V=Y[b.id];for(let q in V)h(V[q].object),delete V[q];delete Y[b.id]}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Fg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:D,maxSamples:R}}function zg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new un,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:i,M=T*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let D=0;D!==M;++D)v[D]=e[D];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(n){let t=new WeakMap;function e(a,o){return o===Eo?a.mapping=ss:o===To&&(a.mapping=rs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Eo||o===To)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rl(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var jr=class extends Jr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ki=4,_h=[.125,.215,.35,.446,.526,.582],yi=20,ro=new jr,xh=new Jt,ao=null,oo=0,lo=0,co=!1,gi=(1+Math.sqrt(5))/2,Yi=1/gi,yh=[new U(-gi,Yi,0),new U(gi,Yi,0),new U(-Yi,0,gi),new U(Yi,0,gi),new U(0,gi,-Yi),new U(0,gi,Yi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Qr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,lo),this._renderer.xr.enabled=co,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:Zs,format:dn,colorSpace:ds,depthBuffer:!1},s=vh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Hg(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,ro)}_sceneToCubeUV(t,e,i,s){let o=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xh),h.toneMapping=si,h.autoClear=!1;let f=new Ei({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Ae(new ai,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(xh),x=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):T===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Pr(s,T*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Pr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ro)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yh[(s-r-1)%yh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ae(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*yi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let p=[],T=0;for(let A=0;A<yi;++A){let I=A/x,w=Math.exp(-I*I/2);p.push(w),A===0?T+=w:A<m&&(T+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[s],D=3*v*(s>M-Ki?s-M+Ki:0),R=4*(this._cubeSize-v);Pr(e,D,R,3*v,2*v),l.setRenderTarget(e),l.render(u,ro)}};function Vg(n){let t=[],e=[],i=[],s=n,r=n-Ki+1+_h.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ki?l=_h[a-n+Ki-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let R=0;R<f;R++){let A=R%3*2/3-1,I=R>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];T.set(w,x*g*R),M.set(d,m*g*R);let b=[R,R,R,R,R,R];v.set(b,p*g*R)}let D=new pn;D.setAttribute("position",new $e(T,x)),D.setAttribute("uv",new $e(M,m)),D.setAttribute("faceIndex",new $e(v,p)),t.push(D),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vh(n,t,e){let i=new Hn(n,t,e);return i.texture.mapping=ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Hg(n,t,e){let i=new Float32Array(yi),s=new U(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function bh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Mh(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function Gg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Eo||l===To,h=l===ss||l===rs;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Qr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Wg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Cs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xg(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let T=f.array;x=f.version;for(let M=0,v=T.length;M<v;M+=3){let D=T[M+0],R=T[M+1],A=T[M+2];d.push(D,R,R,A,A,D)}}else if(g!==void 0){let T=g.array;x=g.version;for(let M=0,v=T.length/3-1;M<v;M+=3){let D=M+0,R=M+1,A=M+2;d.push(D,R,R,A,A,D)}}else return;let m=new(uu(d)?Zr:Yr)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function qg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $g(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yg(n,t,e){let i=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*D*4*u),A=new qr(R,v,D,u);A.type=Sn,A.needsUpdate=!0;let I=M*4;for(let b=0;b<u;b++){let P=m[b],Y=p[b],V=T[b],q=v*D*4*b;for(let J=0;J<P.count;J++){let L=J*I;f===!0&&(s.fromBufferAttribute(P,J),R[q+L+0]=s.x,R[q+L+1]=s.y,R[q+L+2]=s.z,R[q+L+3]=0),g===!0&&(s.fromBufferAttribute(Y,J),R[q+L+4]=s.x,R[q+L+5]=s.y,R[q+L+6]=s.z,R[q+L+7]=0),x===!0&&(s.fromBufferAttribute(V,J),R[q+L+8]=s.x,R[q+L+9]=s.y,R[q+L+10]=s.z,R[q+L+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new dt(v,D)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ta=class extends ke{constructor(t,e,i,s,r,a,o,l,c,h=ts){if(h!==ts&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ts&&(i=Mi),i===void 0&&h===os&&(i=as),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new ke,Sh=new ta(1,1),gu=new qr,_u=new il,xu=new Kr,wh=[],Eh=[],Th=new Float32Array(16),Ah=new Float32Array(9),Ch=new Float32Array(4);function fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wh[s];if(r===void 0&&(r=new Float32Array(s),wh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ba(n,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;n.uniform2fv(this.addr,t),be(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;n.uniform3fv(this.addr,t),be(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;n.uniform4fv(this.addr,t),be(e,t)}}function t0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(ve(e,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),be(e,i)}}function e0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(ve(e,i))return;Ah.set(i),n.uniformMatrix3fv(this.addr,!1,Ah),be(e,i)}}function n0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(ve(e,i))return;Th.set(i),n.uniformMatrix4fv(this.addr,!1,Th),be(e,i)}}function i0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function s0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;n.uniform2iv(this.addr,t),be(e,t)}}function r0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;n.uniform3iv(this.addr,t),be(e,t)}}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;n.uniform4iv(this.addr,t),be(e,t)}}function o0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;n.uniform2uiv(this.addr,t),be(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;n.uniform3uiv(this.addr,t),be(e,t)}}function h0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;n.uniform4uiv(this.addr,t),be(e,t)}}function u0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sh.compareFunction=lu,r=Sh):r=mu,e.setTexture2D(t||r,s)}function d0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_u,s)}function f0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||xu,s)}function p0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gu,s)}function m0(n){switch(n){case 5126:return Jg;case 35664:return Kg;case 35665:return jg;case 35666:return Qg;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(n,t){n.uniform1fv(this.addr,t)}function _0(n,t){let e=fs(t,this.size,2);n.uniform2fv(this.addr,e)}function x0(n,t){let e=fs(t,this.size,3);n.uniform3fv(this.addr,e)}function y0(n,t){let e=fs(t,this.size,4);n.uniform4fv(this.addr,e)}function v0(n,t){let e=fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b0(n,t){let e=fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M0(n,t){let e=fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S0(n,t){n.uniform1iv(this.addr,t)}function w0(n,t){n.uniform2iv(this.addr,t)}function E0(n,t){n.uniform3iv(this.addr,t)}function T0(n,t){n.uniform4iv(this.addr,t)}function A0(n,t){n.uniform1uiv(this.addr,t)}function C0(n,t){n.uniform2uiv(this.addr,t)}function R0(n,t){n.uniform3uiv(this.addr,t)}function P0(n,t){n.uniform4uiv(this.addr,t)}function I0(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);ve(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mu,r[a])}function L0(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);ve(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_u,r[a])}function D0(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);ve(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||xu,r[a])}function U0(n,t,e){let i=this.cache,s=t.length,r=ba(e,s);ve(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function N0(n){switch(n){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return y0;case 35674:return v0;case 35675:return b0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return E0;case 35669:case 35673:return T0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return U0}}var al=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}},ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ho=/(\w+)(\])?(\[|\.)?/g;function Rh(n,t){n.seq.push(t),n.map[t.id]=t}function O0(n,t,e){let i=n.name,s=i.length;for(ho.lastIndex=0;;){let r=ho.exec(i),a=ho.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rh(e,c===void 0?new al(o,n,t):new ol(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ll(o),Rh(e,u)),e=u}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);O0(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ph(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F0=37297,B0=0;function z0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ih=new Xt;function k0(n){Kt._getMatrix(Ih,Kt.workingColorSpace,n);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+z0(n.getShaderSource(t),a)}else return s}function V0(n,t){let e=k0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H0(n,t){let e;switch(t){case Kd:e="Linear";break;case jd:e="Reinhard";break;case Qd:e="Cineon";break;case tf:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ir=new U;function G0(){Kt.getLuminanceCoefficients(Ir);let n=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function X0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function q0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Rs(n){return n!==""}function Dh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(n){return n.replace($0,Z0)}var Y0=new Map;function Z0(n,t){let e=qt[t];if(e===void 0){let i=Y0.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(n){return n.replace(J0,K0)}function K0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function j0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Q0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zd:t="ENVMAP_BLENDING_MIX";break;case Jd:t="ENVMAP_BLENDING_ADD";break}return t}function n_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function i_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=j0(e),c=Q0(e),h=t_(e),u=e_(e),d=n_(e),f=W0(e),g=X0(r),x=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?qt.tonemapping_pars_fragment:"",e.toneMapping!==si?H0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=cl(a),a=Dh(a,e),a=Uh(a,e),o=cl(o),o=Dh(o,e),o=Uh(o,e),a=Nh(a),o=Nh(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=T+m+a,v=T+p+o,D=Ph(s,s.VERTEX_SHADER,M),R=Ph(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(R).trim(),J=!0,L=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,D,R);else{let k=Lh(s,D,"vertex"),O=Lh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+k+`
`+O)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||q==="")&&(L=!1);L&&(P.diagnostics={runnable:J,programLog:Y,vertexShader:{log:V,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(D),s.deleteShader(R),I=new ns(s,x),w=q0(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,F0)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=R,this}var s_=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ul(t),e.set(t,i)),i}},ul=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function r_(n,t,e,i,s,r,a){let o=new $r,l=new hl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,P,Y,V){let q=Y.fog,J=V.geometry,L=w.isMeshStandardMaterial?Y.environment:null,k=(w.isMeshStandardMaterial?e:t).get(w.envMap||L),O=k&&k.mapping===ya?k.image.height:null,tt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let it=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ht=it!==void 0?it.length:0,Ft=0;J.morphAttributes.position!==void 0&&(Ft=1),J.morphAttributes.normal!==void 0&&(Ft=2),J.morphAttributes.color!==void 0&&(Ft=3);let $t,G,st,gt;if(tt){let ee=Mn[tt];$t=ee.vertexShader,G=ee.fragmentShader}else $t=w.vertexShader,G=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),gt=l.getFragmentShaderID(w);let j=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Pt=V.isInstancedMesh===!0,Ot=V.isBatchedMesh===!0,Yt=!!w.map,et=!!w.matcap,ct=!!k,C=!!w.aoMap,Rt=!!w.lightMap,ot=!!w.bumpMap,Et=!!w.normalMap,ft=!!w.displacementMap,Bt=!!w.emissiveMap,Tt=!!w.metalnessMap,y=!!w.roughnessMap,_=w.anisotropy>0,E=w.clearcoat>0,N=w.dispersion>0,$=w.iridescence>0,H=w.sheen>0,_t=w.transmission>0,at=_&&!!w.anisotropyMap,lt=E&&!!w.clearcoatMap,kt=E&&!!w.clearcoatNormalMap,rt=E&&!!w.clearcoatRoughnessMap,pt=$&&!!w.iridescenceMap,Ct=$&&!!w.iridescenceThicknessMap,Ut=H&&!!w.sheenColorMap,At=H&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Vt=!!w.specularColorMap,se=!!w.specularIntensityMap,F=_t&&!!w.transmissionMap,yt=_t&&!!w.thicknessMap,Z=!!w.gradientMap,nt=!!w.alphaMap,wt=w.alphaTest>0,Mt=!!w.alphaHash,Gt=!!w.extensions,pe=si;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Re={shaderID:tt,shaderType:w.type,shaderName:w.name,vertexShader:$t,fragmentShader:G,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&V._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&V.instanceColor!==null,instancingMorph:Pt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:et,envMap:ct,envMapMode:ct&&k.mapping,envMapCubeUVHeight:O,aoMap:C,lightMap:Rt,bumpMap:ot,normalMap:Et,displacementMap:d&&ft,emissiveMap:Bt,normalMapObjectSpace:Et&&w.normalMapType===lf,normalMapTangentSpace:Et&&w.normalMapType===ou,metalnessMap:Tt,roughnessMap:y,anisotropy:_,anisotropyMap:at,clearcoat:E,clearcoatMap:lt,clearcoatNormalMap:kt,clearcoatRoughnessMap:rt,dispersion:N,iridescence:$,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:H,sheenColorMap:Ut,sheenRoughnessMap:At,specularMap:Zt,specularColorMap:Vt,specularIntensityMap:se,transmission:_t,transmissionMap:F,thicknessMap:yt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Qi&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:wt,alphaHash:Mt,combine:w.combine,mapUv:Yt&&x(w.map.channel),aoMapUv:C&&x(w.aoMap.channel),lightMapUv:Rt&&x(w.lightMap.channel),bumpMapUv:ot&&x(w.bumpMap.channel),normalMapUv:Et&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:Bt&&x(w.emissiveMap.channel),metalnessMapUv:Tt&&x(w.metalnessMap.channel),roughnessMapUv:y&&x(w.roughnessMap.channel),anisotropyMapUv:at&&x(w.anisotropyMap.channel),clearcoatMapUv:lt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:kt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(w.sheenRoughnessMap.channel),specularMapUv:Zt&&x(w.specularMap.channel),specularColorMapUv:Vt&&x(w.specularColorMap.channel),specularIntensityMapUv:se&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:yt&&x(w.thicknessMap.channel),alphaMapUv:nt&&x(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Et||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(Yt||nt),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:V.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===ne,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Fn,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(T(b,w),M(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function T(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=g[w.type],P;if(b){let Y=Mn[b];P=Zf.clone(Y.uniforms)}else P=w.uniforms;return P}function D(w,b){let P;for(let Y=0,V=h.length;Y<V;Y++){let q=h[Y];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new i_(n,b,w,r),h.push(P)),P}function R(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:I}}function a_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function o_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||o_),i.length>1&&i.sort(d||Fh),s.length>1&&s.sort(d||Fh)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function l_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bh,n.set(i,[a])):s>=r.length?(a=new Bh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function c_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Jt};break;case"SpotLight":e={position:new U,direction:new U,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function h_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var u_=0;function d_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function f_(n){let t=new c_,e=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new le,a=new le;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,M=0,v=0,D=0,R=0,A=0;c.sort(d_);for(let w=0,b=c.length;w<b;w++){let P=c[w],Y=P.color,V=P.intensity,q=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=Y.r*V,u+=Y.g*V,d+=Y.b*V;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],V);A++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,O=e.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=J,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=L,f++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(Y).multiplyScalar(V),L.distance=q,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[x]=L;let k=P.shadow;if(P.map&&(i.spotLightMap[D]=P.map,D++,k.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=k.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=J,v++}x++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(Y).multiplyScalar(V),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=L,m++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let k=P.shadow,O=e.get(P);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=L,g++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(V),L.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==D||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+D-R,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=D,I.numLightProbes=A,i.version=u_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let M=c[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function zh(n){let t=new f_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function p_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zh(n),t.set(s,[o])):r>=a.length?(o=new zh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var dl=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function __(n,t,e){let i=new ks,s=new dt,r=new dt,a=new me,o=new dl({depthPacking:of}),l=new fl,c={},h=e.maxTextureSize,u={[ri]:ze,[ze]:ri,[Fn]:Fn},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let p=this.type;this.render=function(R,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ii),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let V=p!==On&&this.type===On,q=p===On&&this.type!==On;for(let J=0,L=R.length;J<L;J++){let k=R[J],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y)),O.map===null||V===!0||q===!0){let ht=this.type!==On?{minFilter:qe,magFilter:qe}:{};O.map!==null&&O.map.dispose(),O.map=new Hn(s.x,s.y,ht),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let it=O.getViewportCount();for(let ht=0;ht<it;ht++){let Ft=O.getViewport(ht);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),Y.viewport(a),O.updateMatrices(k,ht),i=O.getFrustum(),v(A,I,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===On&&T(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,P)};function T(R,A){let I=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Hn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,I,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,I,f,x,null)}function M(R,A,I,w){let b=null,P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=b.uuid,V=A.uuid,q=c[Y];q===void 0&&(q={},c[Y]=q);let J=q[V];J===void 0&&(J=b.clone(),q[V]=J,A.addEventListener("dispose",D)),b=J}if(b.visible=A.visible,b.wireframe=A.wireframe,w===On?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=n.properties.get(b);Y.light=I}return b}function v(R,A,I,w,b){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===On)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let V=t.update(R),q=R.material;if(Array.isArray(q)){let J=V.groups;for(let L=0,k=J.length;L<k;L++){let O=J[L],tt=q[O.materialIndex];if(tt&&tt.visible){let it=M(R,tt,w,b);R.onBeforeShadow(n,R,A,I,V,it,O),n.renderBufferDirect(I,null,V,it,R,O),R.onAfterShadow(n,R,A,I,V,it,O)}}}else if(q.visible){let J=M(R,q,w,b);R.onBeforeShadow(n,R,A,I,V,J,null),n.renderBufferDirect(I,null,V,J,R,null),R.onAfterShadow(n,R,A,I,V,J,null)}}let Y=R.children;for(let V=0,q=Y.length;V<q;V++)v(Y[V],A,I,w,b)}function D(R){R.target.removeEventListener("dispose",D);for(let I in c){let w=c[I],b=R.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var x_={[xo]:yo,[vo]:So,[bo]:wo,[is]:Mo,[yo]:xo,[So]:vo,[wo]:bo,[Mo]:is};function y_(n,t){function e(){let F=!1,yt=new me,Z=null,nt=new me(0,0,0,0);return{setMask:function(wt){Z!==wt&&!F&&(n.colorMask(wt,wt,wt,wt),Z=wt)},setLocked:function(wt){F=wt},setClear:function(wt,Mt,Gt,pe,Re){Re===!0&&(wt*=pe,Mt*=pe,Gt*=pe),yt.set(wt,Mt,Gt,pe),nt.equals(yt)===!1&&(n.clearColor(wt,Mt,Gt,pe),nt.copy(yt))},reset:function(){F=!1,Z=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,yt=!1,Z=null,nt=null,wt=null;return{setReversed:function(Mt){if(yt!==Mt){let Gt=t.get("EXT_clip_control");yt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let pe=wt;wt=null,this.setClear(pe)}yt=Mt},getReversed:function(){return yt},setTest:function(Mt){Mt?j(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Mt){Z!==Mt&&!F&&(n.depthMask(Mt),Z=Mt)},setFunc:function(Mt){if(yt&&(Mt=x_[Mt]),nt!==Mt){switch(Mt){case xo:n.depthFunc(n.NEVER);break;case yo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case bo:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case So:n.depthFunc(n.GREATER);break;case wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){wt!==Mt&&(yt&&(Mt=1-Mt),n.clearDepth(Mt),wt=Mt)},reset:function(){F=!1,Z=null,nt=null,wt=null,yt=!1}}}function s(){let F=!1,yt=null,Z=null,nt=null,wt=null,Mt=null,Gt=null,pe=null,Re=null;return{setTest:function(ee){F||(ee?j(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ee){yt!==ee&&!F&&(n.stencilMask(ee),yt=ee)},setFunc:function(ee,an,Rn){(Z!==ee||nt!==an||wt!==Rn)&&(n.stencilFunc(ee,an,Rn),Z=ee,nt=an,wt=Rn)},setOp:function(ee,an,Rn){(Mt!==ee||Gt!==an||pe!==Rn)&&(n.stencilOp(ee,an,Rn),Mt=ee,Gt=an,pe=Rn)},setLocked:function(ee){F=ee},setClear:function(ee){Re!==ee&&(n.clearStencil(ee),Re=ee)},reset:function(){F=!1,yt=null,Z=null,nt=null,wt=null,Mt=null,Gt=null,pe=null,Re=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,M=null,v=null,D=null,R=null,A=new Jt(0,0,0),I=0,w=!1,b=null,P=null,Y=null,V=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=k>=2);let tt=null,it={},ht=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),$t=new me().fromArray(ht),G=new me().fromArray(Ft);function st(F,yt,Z,nt){let wt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(F,Mt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<Z;Gt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(yt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Mt}let gt={};gt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(is),ot(!1),Et(kc),j(n.CULL_FACE),C(ii);function j(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function bt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Pt(F,yt){return u[F]!==yt?(n.bindFramebuffer(F,yt),u[F]=yt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=yt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function Ot(F,yt){let Z=f,nt=!1;if(F){Z=d.get(yt),Z===void 0&&(Z=[],d.set(yt,Z));let wt=F.textures;if(Z.length!==wt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Gt=wt.length;Mt<Gt;Mt++)Z[Mt]=n.COLOR_ATTACHMENT0+Mt;Z.length=wt.length,nt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Z)}function Yt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let et={[_i]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};et[Ud]=n.MIN,et[Nd]=n.MAX;let ct={[Od]:n.ZERO,[Fd]:n.ONE,[Bd]:n.SRC_COLOR,[go]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Hd]:n.DST_COLOR,[kd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[_o]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[Vd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Yd]:n.ONE_MINUS_CONSTANT_ALPHA};function C(F,yt,Z,nt,wt,Mt,Gt,pe,Re,ee){if(F===ii){x===!0&&(bt(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),F!==Id){if(F!==m||ee!==w){if((p!==_i||v!==_i)&&(n.blendEquation(n.FUNC_ADD),p=_i,v=_i),ee)switch(F){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,M=null,D=null,R=null,A.set(0,0,0),I=0,m=F,w=ee}return}wt=wt||yt,Mt=Mt||Z,Gt=Gt||nt,(yt!==p||wt!==v)&&(n.blendEquationSeparate(et[yt],et[wt]),p=yt,v=wt),(Z!==T||nt!==M||Mt!==D||Gt!==R)&&(n.blendFuncSeparate(ct[Z],ct[nt],ct[Mt],ct[Gt]),T=Z,M=nt,D=Mt,R=Gt),(pe.equals(A)===!1||Re!==I)&&(n.blendColor(pe.r,pe.g,pe.b,Re),A.copy(pe),I=Re),m=F,w=!1}function Rt(F,yt){F.side===Fn?bt(n.CULL_FACE):j(n.CULL_FACE);let Z=F.side===ze;yt&&(Z=!Z),ot(Z),F.blending===Qi&&F.transparent===!1?C(ii):C(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;o.setTest(nt),nt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function Et(F){F!==Rd?(j(n.CULL_FACE),F!==P&&(F===kc?n.cullFace(n.BACK):F===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),P=F}function ft(F){F!==Y&&(L&&n.lineWidth(F),Y=F)}function Bt(F,yt,Z){F?(j(n.POLYGON_OFFSET_FILL),(V!==yt||q!==Z)&&(n.polygonOffset(yt,Z),V=yt,q=Z)):bt(n.POLYGON_OFFSET_FILL)}function Tt(F){F?j(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function y(F){F===void 0&&(F=n.TEXTURE0+J-1),tt!==F&&(n.activeTexture(F),tt=F)}function _(F,yt,Z){Z===void 0&&(tt===null?Z=n.TEXTURE0+J-1:Z=tt);let nt=it[Z];nt===void 0&&(nt={type:void 0,texture:void 0},it[Z]=nt),(nt.type!==F||nt.texture!==yt)&&(tt!==Z&&(n.activeTexture(Z),tt=Z),n.bindTexture(F,yt||gt[F]),nt.type=F,nt.texture=yt)}function E(){let F=it[tt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function N(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(F){$t.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function At(F){G.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function Zt(F,yt){let Z=c.get(yt);Z===void 0&&(Z=new WeakMap,c.set(yt,Z));let nt=Z.get(F);nt===void 0&&(nt=n.getUniformBlockIndex(yt,F.name),Z.set(F,nt))}function Vt(F,yt){let nt=c.get(yt).get(F);l.get(yt)!==nt&&(n.uniformBlockBinding(yt,nt,F.__bindingPointIndex),l.set(yt,nt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,it={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,M=null,v=null,D=null,R=null,A=new Jt(0,0,0),I=0,w=!1,b=null,P=null,Y=null,V=null,q=null,$t.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:bt,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:Yt,setBlending:C,setMaterial:Rt,setFlipSided:ot,setCullFace:Et,setLineWidth:ft,setPolygonOffset:Bt,setScissorTest:Tt,activeTexture:y,bindTexture:_,unbindTexture:E,compressedTexImage2D:N,compressedTexImage3D:$,texImage2D:pt,texImage3D:Ct,updateUBOMapping:Zt,uniformBlockBinding:Vt,texStorage2D:kt,texStorage3D:rt,texSubImage2D:H,texSubImage3D:_t,compressedTexSubImage2D:at,compressedTexSubImage3D:lt,scissor:Ut,viewport:At,reset:se}}function kh(n,t,e,i){let s=v_(i);switch(e){case eu:return n*t;case iu:return n*t;case su:return n*t*2;case Gl:return n*t/s.components*s.byteLength;case Wl:return n*t/s.components*s.byteLength;case ru:return n*t*2/s.components*s.byteLength;case Xl:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case dn:return n*t*4/s.components*s.byteLength;case ql:return n*t*4/s.components*s.byteLength;case Fr:case Br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(n,16)*Math.max(t,8)/4;case Co:case Po:return Math.max(n,8)*Math.max(t,8)/2;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vr:case Zo:case Jo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case au:case Ko:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v_(n){switch(n){case kn:case jh:return{byteLength:1,components:1};case Fs:case Qh:case Zs:return{byteLength:2,components:1};case Vl:case Hl:return{byteLength:2,components:4};case Mi:case kl:case Sn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function b_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return f?new OffscreenCanvas(y,_):Wr("canvas")}function x(y,_,E){let N=1,$=Tt(y);if(($.width>E||$.height>E)&&(N=E/Math.max($.width,$.height)),N<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let H=Math.floor(N*$.width),_t=Math.floor(N*$.height);u===void 0&&(u=g(H,_t));let at=_?g(H,_t):u;return at.width=H,at.height=_t,at.getContext("2d").drawImage(y,0,0,H,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+_t+")."),at}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){n.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(y,_,E,N,$=!1){if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let H=_;if(_===n.RED&&(E===n.FLOAT&&(H=n.R32F),E===n.HALF_FLOAT&&(H=n.R16F),E===n.UNSIGNED_BYTE&&(H=n.R8)),_===n.RED_INTEGER&&(E===n.UNSIGNED_BYTE&&(H=n.R8UI),E===n.UNSIGNED_SHORT&&(H=n.R16UI),E===n.UNSIGNED_INT&&(H=n.R32UI),E===n.BYTE&&(H=n.R8I),E===n.SHORT&&(H=n.R16I),E===n.INT&&(H=n.R32I)),_===n.RG&&(E===n.FLOAT&&(H=n.RG32F),E===n.HALF_FLOAT&&(H=n.RG16F),E===n.UNSIGNED_BYTE&&(H=n.RG8)),_===n.RG_INTEGER&&(E===n.UNSIGNED_BYTE&&(H=n.RG8UI),E===n.UNSIGNED_SHORT&&(H=n.RG16UI),E===n.UNSIGNED_INT&&(H=n.RG32UI),E===n.BYTE&&(H=n.RG8I),E===n.SHORT&&(H=n.RG16I),E===n.INT&&(H=n.RG32I)),_===n.RGB_INTEGER&&(E===n.UNSIGNED_BYTE&&(H=n.RGB8UI),E===n.UNSIGNED_SHORT&&(H=n.RGB16UI),E===n.UNSIGNED_INT&&(H=n.RGB32UI),E===n.BYTE&&(H=n.RGB8I),E===n.SHORT&&(H=n.RGB16I),E===n.INT&&(H=n.RGB32I)),_===n.RGBA_INTEGER&&(E===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),E===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),E===n.UNSIGNED_INT&&(H=n.RGBA32UI),E===n.BYTE&&(H=n.RGBA8I),E===n.SHORT&&(H=n.RGBA16I),E===n.INT&&(H=n.RGBA32I)),_===n.RGB&&E===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),_===n.RGBA){let _t=$?va:Kt.getTransfer(N);E===n.FLOAT&&(H=n.RGBA32F),E===n.HALF_FLOAT&&(H=n.RGBA16F),E===n.UNSIGNED_BYTE&&(H=_t===ne?n.SRGB8_ALPHA8:n.RGBA8),E===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),E===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function v(y,_){let E;return y?_===null||_===Mi||_===as?E=n.DEPTH24_STENCIL8:_===Sn?E=n.DEPTH32F_STENCIL8:_===Fs&&(E=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Mi||_===as?E=n.DEPTH_COMPONENT24:_===Sn?E=n.DEPTH_COMPONENT32F:_===Fs&&(E=n.DEPTH_COMPONENT16),E}function D(y,_){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==qe&&y.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function R(y){let _=y.target;_.removeEventListener("dispose",R),I(_),_.isVideoTexture&&h.delete(_)}function A(y){let _=y.target;_.removeEventListener("dispose",A),b(_)}function I(y){let _=i.get(y);if(_.__webglInit===void 0)return;let E=y.source,N=d.get(E);if(N){let $=N[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(y),Object.keys(N).length===0&&d.delete(E)}i.remove(y)}function w(y){let _=i.get(y);n.deleteTexture(_.__webglTexture);let E=y.source,N=d.get(E);delete N[_.__cacheKey],a.memory.textures--}function b(y){let _=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(_.__webglFramebuffer[N]))for(let $=0;$<_.__webglFramebuffer[N].length;$++)n.deleteFramebuffer(_.__webglFramebuffer[N][$]);else n.deleteFramebuffer(_.__webglFramebuffer[N]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[N])}else{if(Array.isArray(_.__webglFramebuffer))for(let N=0;N<_.__webglFramebuffer.length;N++)n.deleteFramebuffer(_.__webglFramebuffer[N]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let N=0;N<_.__webglColorRenderbuffer.length;N++)_.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[N]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let E=y.textures;for(let N=0,$=E.length;N<$;N++){let H=i.get(E[N]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(E[N])}i.remove(y)}let P=0;function Y(){P=0}function V(){let y=P;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),P+=1,y}function q(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function J(y,_){let E=i.get(y);if(y.isVideoTexture&&ft(y),y.isRenderTargetTexture===!1&&y.version>0&&E.__version!==y.version){let N=y.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(E,y,_);return}}e.bindTexture(n.TEXTURE_2D,E.__webglTexture,n.TEXTURE0+_)}function L(y,_){let E=i.get(y);if(y.version>0&&E.__version!==y.version){G(E,y,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,E.__webglTexture,n.TEXTURE0+_)}function k(y,_){let E=i.get(y);if(y.version>0&&E.__version!==y.version){G(E,y,_);return}e.bindTexture(n.TEXTURE_3D,E.__webglTexture,n.TEXTURE0+_)}function O(y,_){let E=i.get(y);if(y.version>0&&E.__version!==y.version){st(E,y,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+_)}let tt={[Os]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},it={[qe]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[ur]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Fa]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},ht={[cf]:n.NEVER,[mf]:n.ALWAYS,[hf]:n.LESS,[lu]:n.LEQUAL,[uf]:n.EQUAL,[pf]:n.GEQUAL,[df]:n.GREATER,[ff]:n.NOTEQUAL};function Ft(y,_){if(_.type===Sn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===Fa||_.magFilter===ur||_.magFilter===bi||_.minFilter===en||_.minFilter===Fa||_.minFilter===ur||_.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,tt[_.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,tt[_.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,tt[_.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,it[_.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,it[_.minFilter]),_.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,ht[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===qe||_.minFilter!==ur&&_.minFilter!==bi||_.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let E=t.get("EXT_texture_filter_anisotropic");n.texParameterf(y,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function $t(y,_){let E=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",R));let N=_.source,$=d.get(N);$===void 0&&($={},d.set(N,$));let H=q(_);if(H!==y.__cacheKey){$[H]===void 0&&($[H]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,E=!0),$[H].usedTimes++;let _t=$[y.__cacheKey];_t!==void 0&&($[y.__cacheKey].usedTimes--,_t.usedTimes===0&&w(_)),y.__cacheKey=H,y.__webglTexture=$[H].texture}return E}function G(y,_,E){let N=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(N=n.TEXTURE_3D);let $=$t(y,_),H=_.source;e.bindTexture(N,y.__webglTexture,n.TEXTURE0+E);let _t=i.get(H);if(H.version!==_t.__version||$===!0){e.activeTexture(n.TEXTURE0+E);let at=Kt.getPrimaries(Kt.workingColorSpace),lt=_.colorSpace===ni?null:Kt.getPrimaries(_.colorSpace),kt=_.colorSpace===ni||at===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let rt=x(_.image,!1,s.maxTextureSize);rt=Bt(_,rt);let pt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Ut=M(_.internalFormat,pt,Ct,_.colorSpace,_.isVideoTexture);Ft(N,_);let At,Zt=_.mipmaps,Vt=_.isVideoTexture!==!0,se=_t.__version===void 0||$===!0,F=H.dataReady,yt=D(_,rt);if(_.isDepthTexture)Ut=v(_.format===os,_.type),se&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,pt,Ct,null));else if(_.isDataTexture)if(Zt.length>0){Vt&&se&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,Zt[0].width,Zt[0].height);for(let Z=0,nt=Zt.length;Z<nt;Z++)At=Zt[Z],Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,At.width,At.height,pt,Ct,At.data):e.texImage2D(n.TEXTURE_2D,Z,Ut,At.width,At.height,0,pt,Ct,At.data);_.generateMipmaps=!1}else Vt?(se&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,rt.width,rt.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,pt,Ct,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,pt,Ct,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Vt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ut,Zt[0].width,Zt[0].height,rt.depth);for(let Z=0,nt=Zt.length;Z<nt;Z++)if(At=Zt[Z],_.format!==dn)if(pt!==null)if(Vt){if(F)if(_.layerUpdates.size>0){let wt=kh(At.width,At.height,_.format,_.type);for(let Mt of _.layerUpdates){let Gt=At.data.subarray(Mt*wt/At.data.BYTES_PER_ELEMENT,(Mt+1)*wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,Mt,At.width,At.height,1,pt,Gt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,rt.depth,pt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Ut,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,rt.depth,pt,Ct,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Ut,At.width,At.height,rt.depth,0,pt,Ct,At.data)}else{Vt&&se&&e.texStorage2D(n.TEXTURE_2D,yt,Ut,Zt[0].width,Zt[0].height);for(let Z=0,nt=Zt.length;Z<nt;Z++)At=Zt[Z],_.format!==dn?pt!==null?Vt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,At.width,At.height,pt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Ut,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,At.width,At.height,pt,Ct,At.data):e.texImage2D(n.TEXTURE_2D,Z,Ut,At.width,At.height,0,pt,Ct,At.data)}else if(_.isDataArrayTexture)if(Vt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ut,rt.width,rt.height,rt.depth),F)if(_.layerUpdates.size>0){let Z=kh(rt.width,rt.height,_.format,_.type);for(let nt of _.layerUpdates){let wt=rt.data.subarray(nt*Z/rt.data.BYTES_PER_ELEMENT,(nt+1)*Z/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,pt,Ct,wt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ct,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,pt,Ct,rt.data);else if(_.isData3DTexture)Vt?(se&&e.texStorage3D(n.TEXTURE_3D,yt,Ut,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,Ct,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,pt,Ct,rt.data);else if(_.isFramebufferTexture){if(se)if(Vt)e.texStorage2D(n.TEXTURE_2D,yt,Ut,rt.width,rt.height);else{let Z=rt.width,nt=rt.height;for(let wt=0;wt<yt;wt++)e.texImage2D(n.TEXTURE_2D,wt,Ut,Z,nt,0,pt,Ct,null),Z>>=1,nt>>=1}}else if(Zt.length>0){if(Vt&&se){let Z=Tt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,yt,Ut,Z.width,Z.height)}for(let Z=0,nt=Zt.length;Z<nt;Z++)At=Zt[Z],Vt?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,pt,Ct,At):e.texImage2D(n.TEXTURE_2D,Z,Ut,pt,Ct,At);_.generateMipmaps=!1}else if(Vt){if(se){let Z=Tt(rt);e.texStorage2D(n.TEXTURE_2D,yt,Ut,Z.width,Z.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Ct,rt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,pt,Ct,rt);m(_)&&p(N),_t.__version=H.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function st(y,_,E){if(_.image.length!==6)return;let N=$t(y,_),$=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+E);let H=i.get($);if($.version!==H.__version||N===!0){e.activeTexture(n.TEXTURE0+E);let _t=Kt.getPrimaries(Kt.workingColorSpace),at=_.colorSpace===ni?null:Kt.getPrimaries(_.colorSpace),lt=_.colorSpace===ni||_t===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let kt=_.isCompressedTexture||_.image[0].isCompressedTexture,rt=_.image[0]&&_.image[0].isDataTexture,pt=[];for(let nt=0;nt<6;nt++)!kt&&!rt?pt[nt]=x(_.image[nt],!0,s.maxCubemapSize):pt[nt]=rt?_.image[nt].image:_.image[nt],pt[nt]=Bt(_,pt[nt]);let Ct=pt[0],Ut=r.convert(_.format,_.colorSpace),At=r.convert(_.type),Zt=M(_.internalFormat,Ut,At,_.colorSpace),Vt=_.isVideoTexture!==!0,se=H.__version===void 0||N===!0,F=$.dataReady,yt=D(_,Ct);Ft(n.TEXTURE_CUBE_MAP,_);let Z;if(kt){Vt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Zt,Ct.width,Ct.height);for(let nt=0;nt<6;nt++){Z=pt[nt].mipmaps;for(let wt=0;wt<Z.length;wt++){let Mt=Z[wt];_.format!==dn?Ut!==null?Vt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Mt.width,Mt.height,Ut,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,Mt.width,Mt.height,Ut,At,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,Zt,Mt.width,Mt.height,0,Ut,At,Mt.data)}}}else{if(Z=_.mipmaps,Vt&&se){Z.length>0&&yt++;let nt=Tt(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,pt[nt].width,pt[nt].height,Ut,At,pt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,pt[nt].width,pt[nt].height,0,Ut,At,pt[nt].data);for(let wt=0;wt<Z.length;wt++){let Gt=Z[wt].image[nt].image;Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Gt.width,Gt.height,Ut,At,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Zt,Gt.width,Gt.height,0,Ut,At,Gt.data)}}else{Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,At,pt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Ut,At,pt[nt]);for(let wt=0;wt<Z.length;wt++){let Mt=Z[wt];Vt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Ut,At,Mt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,Zt,Ut,At,Mt.image[nt])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),H.__version=$.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function gt(y,_,E,N,$,H){let _t=r.convert(E.format,E.colorSpace),at=r.convert(E.type),lt=M(E.internalFormat,_t,at,E.colorSpace),kt=i.get(_),rt=i.get(E);if(rt.__renderTarget=_,!kt.__hasExternalTextures){let pt=Math.max(1,_.width>>H),Ct=Math.max(1,_.height>>H);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,H,lt,pt,Ct,_.depth,0,_t,at,null):e.texImage2D($,H,lt,pt,Ct,0,_t,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,y),Et(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,$,rt.__webglTexture,0,ot(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,$,rt.__webglTexture,H),e.bindFramebuffer(n.FRAMEBUFFER,null)}function j(y,_,E){if(n.bindRenderbuffer(n.RENDERBUFFER,y),_.depthBuffer){let N=_.depthTexture,$=N&&N.isDepthTexture?N.type:null,H=v(_.stencilBuffer,$),_t=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=ot(_);Et(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,H,_.width,_.height):E?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,H,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,H,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,y)}else{let N=_.textures;for(let $=0;$<N.length;$++){let H=N[$],_t=r.convert(H.format,H.colorSpace),at=r.convert(H.type),lt=M(H.internalFormat,_t,at,H.colorSpace),kt=ot(_);E&&Et(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,lt,_.width,_.height):Et(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt,lt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,lt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function bt(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(_.depthTexture);N.__renderTarget=_,(!N.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),J(_.depthTexture,0);let $=N.__webglTexture,H=ot(_);if(_.depthTexture.format===ts)Et(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(_.depthTexture.format===os)Et(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Pt(y){let _=i.get(y),E=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let N=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),N){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,N.removeEventListener("dispose",$)};N.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=N}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(E)throw new Error("target.depthTexture not supported in Cube render targets");bt(_.__webglFramebuffer,y)}else if(E){_.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[N]),_.__webglDepthbuffer[N]===void 0)_.__webglDepthbuffer[N]=n.createRenderbuffer(),j(_.__webglDepthbuffer[N],y,!1);else{let $=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,H)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),j(_.__webglDepthbuffer,y,!1);else{let N=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(y,_,E){let N=i.get(y);_!==void 0&&gt(N.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),E!==void 0&&Pt(y)}function Yt(y){let _=y.texture,E=i.get(y),N=i.get(_);y.addEventListener("dispose",A);let $=y.textures,H=y.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=_.version,a.memory.textures++),H){E.__webglFramebuffer=[];for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0){E.__webglFramebuffer[at]=[];for(let lt=0;lt<_.mipmaps.length;lt++)E.__webglFramebuffer[at][lt]=n.createFramebuffer()}else E.__webglFramebuffer[at]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){E.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)E.__webglFramebuffer[at]=n.createFramebuffer()}else E.__webglFramebuffer=n.createFramebuffer();if(_t)for(let at=0,lt=$.length;at<lt;at++){let kt=i.get($[at]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),a.memory.textures++)}if(y.samples>0&&Et(y)===!1){E.__webglMultisampledFramebuffer=n.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let at=0;at<$.length;at++){let lt=$[at];E.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,E.__webglColorRenderbuffer[at]);let kt=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),pt=M(lt.internalFormat,kt,rt,lt.colorSpace,y.isXRRenderTarget===!0),Ct=ot(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,pt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,E.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(E.__webglDepthRenderbuffer=n.createRenderbuffer(),j(E.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,_);for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)gt(E.__webglFramebuffer[at][lt],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else gt(E.__webglFramebuffer[at],y,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,lt=$.length;at<lt;at++){let kt=$[at],rt=i.get(kt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),Ft(n.TEXTURE_2D,kt),gt(E.__webglFramebuffer,y,kt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(kt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(at=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,N.__webglTexture),Ft(at,_),_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)gt(E.__webglFramebuffer[lt],y,_,n.COLOR_ATTACHMENT0,at,lt);else gt(E.__webglFramebuffer,y,_,n.COLOR_ATTACHMENT0,at,0);m(_)&&p(at),e.unbindTexture()}y.depthBuffer&&Pt(y)}function et(y){let _=y.textures;for(let E=0,N=_.length;E<N;E++){let $=_[E];if(m($)){let H=T(y),_t=i.get($).__webglTexture;e.bindTexture(H,_t),p(H),e.unbindTexture()}}}let ct=[],C=[];function Rt(y){if(y.samples>0){if(Et(y)===!1){let _=y.textures,E=y.width,N=y.height,$=n.COLOR_BUFFER_BIT,H=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(y),at=_.length>1;if(at)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[lt]);let kt=i.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,E,N,0,0,E,N,$,n.NEAREST),l===!0&&(ct.length=0,C.length=0,ct.push(n.COLOR_ATTACHMENT0+lt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ct.push(H),C.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,C)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[lt]);let kt=i.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let _=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ot(y){return Math.min(s.maxSamples,y.samples)}function Et(y){let _=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ft(y){let _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function Bt(y,_){let E=y.colorSpace,N=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||E!==ds&&E!==ni&&(Kt.getTransfer(E)===ne?(N!==dn||$!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",E)),_}function Tt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=Ot,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Et}function M_(n,t){function e(i,s=ni){let r,a=Kt.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===Vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Fs)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Zs)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===dn)return n.RGBA;if(i===iu)return n.LUMINANCE;if(i===su)return n.LUMINANCE_ALPHA;if(i===ts)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Gl)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Fr||i===Br||i===zr||i===kr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Co||i===Ro||i===Po||i===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Do||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lo||i===Do)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===No||i===Oo||i===Fo||i===Bo||i===zo||i===ko||i===Vo||i===Ho||i===Go||i===Wo||i===Xo||i===qo||i===$o||i===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===Zo||i===Jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vr)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===Ko||i===jo||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var pl=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},S_={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new En({vertexShader:w_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends Vn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new ml,m=e.getContextAttributes(),p=null,T=null,M=[],v=[],D=new dt,R=null,A=new Oe;A.viewport=new me;let I=new Oe;I.viewport=new me;let w=[A,I],b=new pl,P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let st=M[G];return st===void 0&&(st=new Ls,M[G]=st),st.getTargetRaySpace()},this.getControllerGrip=function(G){let st=M[G];return st===void 0&&(st=new Ls,M[G]=st),st.getGripSpace()},this.getHand=function(G){let st=M[G];return st===void 0&&(st=new Ls,M[G]=st),st.getHandSpace()};function V(G){let st=v.indexOf(G.inputSource);if(st===-1)return;let gt=M[st];gt!==void 0&&(gt.update(G.inputSource,G.frame,c||a),gt.dispatchEvent({type:G.type,data:G.inputSource}))}function q(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let G=0;G<M.length;G++){let st=v[G];st!==null&&(v[G]=null,M[G].disconnect(st))}P=null,Y=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,T=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Hn(f.framebufferWidth,f.framebufferHeight,{format:dn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,gt=null,j=null;m.depth&&(j=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?os:ts,gt=m.stencil?as:Mi);let bt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Hn(d.textureWidth,d.textureHeight,{format:dn,type:kn,depthTexture:new ta(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(G){for(let st=0;st<G.removed.length;st++){let gt=G.removed[st],j=v.indexOf(gt);j>=0&&(v[j]=null,M[j].disconnect(gt))}for(let st=0;st<G.added.length;st++){let gt=G.added[st],j=v.indexOf(gt);if(j===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(gt),j=Pt;break}else if(v[Pt]===null){v[Pt]=gt,j=Pt;break}if(j===-1)break}let bt=M[j];bt&&bt.connect(gt)}}let L=new U,k=new U;function O(G,st,gt){L.setFromMatrixPosition(st.matrixWorld),k.setFromMatrixPosition(gt.matrixWorld);let j=L.distanceTo(k),bt=st.projectionMatrix.elements,Pt=gt.projectionMatrix.elements,Ot=bt[14]/(bt[10]-1),Yt=bt[14]/(bt[10]+1),et=(bt[9]+1)/bt[5],ct=(bt[9]-1)/bt[5],C=(bt[8]-1)/bt[0],Rt=(Pt[8]+1)/Pt[0],ot=Ot*C,Et=Ot*Rt,ft=j/(-C+Rt),Bt=ft*-C;if(st.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Bt),G.translateZ(ft),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),bt[10]===-1)G.projectionMatrix.copy(st.projectionMatrix),G.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Tt=Ot+ft,y=Yt+ft,_=ot-Bt,E=Et+(j-Bt),N=et*Yt/y*Tt,$=ct*Yt/y*Tt;G.projectionMatrix.makePerspective(_,E,N,$,Tt,y),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function tt(G,st){st===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(st.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let st=G.near,gt=G.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),b.near=I.near=A.near=st,b.far=I.far=A.far=gt,(P!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,Y=b.far),A.layers.mask=G.layers.mask|2,I.layers.mask=G.layers.mask|4,b.layers.mask=A.layers.mask|I.layers.mask;let j=G.parent,bt=b.cameras;tt(b,j);for(let Pt=0;Pt<bt.length;Pt++)tt(bt[Pt],j);bt.length===2?O(b,A,I):b.projectionMatrix.copy(A.projectionMatrix),it(G,b,j)};function it(G,st,gt){gt===null?G.matrix.copy(st.matrixWorld):(G.matrix.copy(gt.matrixWorld),G.matrix.invert(),G.matrix.multiply(st.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(st.projectionMatrix),G.projectionMatrixInverse.copy(st.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Bs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ht=null;function Ft(G,st){if(h=st.getViewerPose(c||a),g=st,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let j=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let Pt=0;Pt<gt.length;Pt++){let Ot=gt[Pt],Yt=null;if(f!==null)Yt=f.getViewport(Ot);else{let ct=u.getViewSubImage(d,Ot);Yt=ct.viewport,Pt===0&&(t.setRenderTargetTextures(T,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(T))}let et=w[Pt];et===void 0&&(et=new Oe,et.layers.enable(Pt),et.viewport=new me,w[Pt]=et),et.matrix.fromArray(Ot.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ot.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Pt===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(et)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Pt=u.getDepthInformation(gt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,s.renderState)}}for(let gt=0;gt<M.length;gt++){let j=v[gt],bt=M[gt];j!==null&&bt!==void 0&&bt.update(j,st,c||a)}ht&&ht(G,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}let $t=new pu;$t.setAnimationLoop(Ft),this.setAnimationLoop=function(G){ht=G},this.dispose=function(){}}},mi=new nn,T_=new le;function A_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,T,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),M=T.envMap,v=T.envMapRotation;M&&(m.envMap.value=M,mi.copy(v),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let v=M.program;i.uniformBlockBinding(T,v)}function c(T,M){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let D=M.program;i.updateUBOMapping(T,D);let R=t.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let M=u();T.__bindingPointIndex=M;let v=n.createBuffer(),D=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let M=s[T.id],v=T.uniforms,D=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,A=v.length;R<A;R++){let I=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,b=I.length;w<b;w++){let P=I[w];if(f(P,R,w,D)===!0){let Y=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],q=0;for(let J=0;J<V.length;J++){let L=V[J],k=x(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,Y+q,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,q),q+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,M,v,D){let R=T.value,A=M+"_"+v;if(D[A]===void 0)return typeof R=="number"||typeof R=="boolean"?D[A]=R:D[A]=R.clone(),!0;{let I=D[A];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return D[A]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(T){let M=T.uniforms,v=0,D=16;for(let A=0,I=M.length;A<I;A++){let w=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,P=w.length;b<P;b++){let Y=w[b],V=Array.isArray(Y.value)?Y.value:[Y.value];for(let q=0,J=V.length;q<J;q++){let L=V[q],k=x(L),O=v%D,tt=O%k.boundary,it=O+tt;v+=tt,it!==0&&D-it<k.storage&&(v+=D-it),Y.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=k.storage}}}let R=v%D;return R>0&&(v+=D-R),T.__size=v,T.__cache={},this}function x(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ea=class{constructor(t={}){let{canvas:e=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=si,this.toneMappingExposure=1;let v=this,D=!1,R=0,A=0,I=null,w=-1,b=null,P=new me,Y=new me,V=null,q=new Jt(0),J=0,L=e.width,k=e.height,O=1,tt=null,it=null,ht=new me(0,0,L,k),Ft=new me(0,0,L,k),$t=!1,G=new ks,st=!1,gt=!1,j=new le,bt=new le,Pt=new U,Ot=new me,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ct(){return I===null?O:1}let C=i;function Rt(S,B){return e.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),C===null){let B="webgl2";if(C=Rt(B,S),C===null)throw Rt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ot,Et,ft,Bt,Tt,y,_,E,N,$,H,_t,at,lt,kt,rt,pt,Ct,Ut,At,Zt,Vt,se,F;function yt(){ot=new Wg(C),ot.init(),Vt=new M_(C,ot),Et=new Bg(C,ot,t,Vt),ft=new y_(C,ot),Et.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Bt=new $g(C),Tt=new a_,y=new b_(C,ot,ft,Tt,Et,Vt,Bt),_=new kg(v),E=new Gg(v),N=new tp(C),se=new Og(C,N),$=new Xg(C,N,Bt,se),H=new Zg(C,$,N,Bt),Ut=new Yg(C,Et,y),rt=new zg(Tt),_t=new r_(v,_,E,ot,Et,se,rt),at=new A_(v,Tt),lt=new l_,kt=new p_(ot),Ct=new Ng(v,_,E,ft,H,f,l),pt=new __(v,H,Et),F=new C_(C,Bt,Et,ft),At=new Fg(C,ot,Bt),Zt=new qg(C,ot,Bt),Bt.programs=_t.programs,v.capabilities=Et,v.extensions=ot,v.properties=Tt,v.renderLists=lt,v.shadowMap=pt,v.state=ft,v.info=Bt}yt();let Z=new gl(v,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=ot.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ot.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(L,k,!1))},this.getSize=function(S){return S.set(L,k)},this.setSize=function(S,B,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=S,k=B,e.width=Math.floor(S*O),e.height=Math.floor(B*O),W===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(L*O,k*O).floor()},this.setDrawingBufferSize=function(S,B,W){L=S,k=B,O=W,e.width=Math.floor(S*W),e.height=Math.floor(B*W),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,B,W,X){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,B,W,X),ft.viewport(P.copy(ht).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(Ft)},this.setScissor=function(S,B,W,X){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,B,W,X),ft.scissor(Y.copy(Ft).multiplyScalar(O).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(S){ft.setScissorTest($t=S)},this.setOpaqueSort=function(S){tt=S},this.setTransparentSort=function(S){it=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(S=!0,B=!0,W=!0){let X=0;if(S){let z=!1;if(I!==null){let ut=I.texture.format;z=ut===ql||ut===Xl||ut===Wl}if(z){let ut=I.texture.type,St=ut===kn||ut===Mi||ut===Fs||ut===as||ut===Vl||ut===Hl,It=Ct.getClearColor(),Lt=Ct.getClearAlpha(),Ht=It.r,Wt=It.g,Dt=It.b;St?(g[0]=Ht,g[1]=Wt,g[2]=Dt,g[3]=Lt,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Ht,x[1]=Wt,x[2]=Dt,x[3]=Lt,C.clearBufferiv(C.COLOR,0,x))}else X|=C.COLOR_BUFFER_BIT}B&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),lt.dispose(),kt.dispose(),Tt.dispose(),_.dispose(),E.dispose(),H.dispose(),se.dispose(),F.dispose(),_t.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Lc),Z.removeEventListener("sessionend",Dc),ci.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let S=Bt.autoReset,B=pt.enabled,W=pt.autoUpdate,X=pt.needsUpdate,z=pt.type;yt(),Bt.autoReset=S,pt.enabled=B,pt.autoUpdate=W,pt.needsUpdate=X,pt.type=z}function Mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let B=S.target;B.removeEventListener("dispose",Gt),pe(B)}function pe(S){Re(S),Tt.remove(S)}function Re(S){let B=Tt.get(S).programs;B!==void 0&&(B.forEach(function(W){_t.releaseProgram(W)}),S.isShaderMaterial&&_t.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,X,z,ut){B===null&&(B=Yt);let St=z.isMesh&&z.matrixWorld.determinant()<0,It=Td(S,B,W,X,z);ft.setMaterial(X,St);let Lt=W.index,Ht=1;if(X.wireframe===!0){if(Lt=$.getWireframeAttribute(W),Lt===void 0)return;Ht=2}let Wt=W.drawRange,Dt=W.attributes.position,jt=Wt.start*Ht,re=(Wt.start+Wt.count)*Ht;ut!==null&&(jt=Math.max(jt,ut.start*Ht),re=Math.min(re,(ut.start+ut.count)*Ht)),Lt!==null?(jt=Math.max(jt,0),re=Math.min(re,Lt.count)):Dt!=null&&(jt=Math.max(jt,0),re=Math.min(re,Dt.count));let ae=re-jt;if(ae<0||ae===1/0)return;se.setup(z,X,It,W,Lt);let Fe,Qt=At;if(Lt!==null&&(Fe=N.get(Lt),Qt=Zt,Qt.setIndex(Fe)),z.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*ct()),Qt.setMode(C.LINES)):Qt.setMode(C.TRIANGLES);else if(z.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),ft.setLineWidth(Nt*ct()),z.isLineSegments?Qt.setMode(C.LINES):z.isLineLoop?Qt.setMode(C.LINE_LOOP):Qt.setMode(C.LINE_STRIP)}else z.isPoints?Qt.setMode(C.POINTS):z.isSprite&&Qt.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Qt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Nt=z._multiDrawStarts,Pn=z._multiDrawCounts,te=z._multiDrawCount,on=Lt?N.get(Lt).bytesPerElement:1,Ui=Tt.get(X).currentProgram.getUniforms();for(let Ge=0;Ge<te;Ge++)Ui.setValue(C,"_gl_DrawID",Ge),Qt.render(Nt[Ge]/on,Pn[Ge])}else if(z.isInstancedMesh)Qt.renderInstances(jt,ae,z.count);else if(W.isInstancedBufferGeometry){let Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pn=Math.min(W.instanceCount,Nt);Qt.renderInstances(jt,ae,Pn)}else Qt.render(jt,ae)};function ee(S,B,W){S.transparent===!0&&S.side===Fn&&S.forceSinglePass===!1?(S.side=ze,S.needsUpdate=!0,hr(S,B,W),S.side=ri,S.needsUpdate=!0,hr(S,B,W),S.side=Fn):hr(S,B,W)}this.compile=function(S,B,W=null){W===null&&(W=S),p=kt.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),S!==W&&S.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let It=ut[St];ee(It,W,z),X.add(It)}else ee(ut,W,z),X.add(ut)}),M.pop(),p=null,X},this.compileAsync=function(S,B,W=null){let X=this.compile(S,B,W);return new Promise(z=>{function ut(){if(X.forEach(function(St){Tt.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){z(S);return}setTimeout(ut,10)}ot.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let an=null;function Rn(S){an&&an(S)}function Lc(){ci.stop()}function Dc(){ci.start()}let ci=new pu;ci.setAnimationLoop(Rn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(S){an=S,Z.setAnimationLoop(S),S===null?ci.stop():ci.start()},Z.addEventListener("sessionstart",Lc),Z.addEventListener("sessionend",Dc),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,B,I),p=kt.get(S,M.length),p.init(B),M.push(p),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,gt),m=lt.get(S,T.length),m.init(),T.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Oa(ut,B,-1/0,v.sortObjects)}Oa(S,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(tt,it),et=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,et&&Ct.addToRenderList(m,S),this.info.render.frame++,st===!0&&rt.beginShadows();let W=p.state.shadowsArray;pt.render(W,S,B),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ut=B.cameras;if(z.length>0)for(let St=0,It=ut.length;St<It;St++){let Lt=ut[St];Nc(X,z,S,Lt)}et&&Ct.render(S);for(let St=0,It=ut.length;St<It;St++){let Lt=ut[St];Uc(m,S,Lt,Lt.viewport)}}else z.length>0&&Nc(X,z,S,B),et&&Ct.render(S),Uc(m,S,B);I!==null&&(y.updateMultisampleRenderTarget(I),y.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,B),se.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Oa(S,B,W,X){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){X&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(bt);let St=H.update(S),It=S.material;It.visible&&m.push(S,St,It,W,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let St=H.update(S),It=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ot.copy(St.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(bt)),Array.isArray(It)){let Lt=St.groups;for(let Ht=0,Wt=Lt.length;Ht<Wt;Ht++){let Dt=Lt[Ht],jt=It[Dt.materialIndex];jt&&jt.visible&&m.push(S,St,jt,W,Ot.z,Dt)}}else It.visible&&m.push(S,St,It,W,Ot.z,null)}}let ut=S.children;for(let St=0,It=ut.length;St<It;St++)Oa(ut[St],B,W,X)}function Uc(S,B,W,X){let z=S.opaque,ut=S.transmissive,St=S.transparent;p.setupLightsView(W),st===!0&&rt.setGlobalState(v.clippingPlanes,W),X&&ft.viewport(P.copy(X)),z.length>0&&cr(z,B,W),ut.length>0&&cr(ut,B,W),St.length>0&&cr(St,B,W),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Nc(S,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Hn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Zs:kn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let ut=p.state.transmissionRenderTarget[X.id],St=X.viewport||P;ut.setSize(St.z,St.w);let It=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(q),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),et&&Ct.render(W);let Lt=v.toneMapping;v.toneMapping=si;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),st===!0&&rt.setGlobalState(v.clippingPlanes,X),cr(S,W,X),y.updateMultisampleRenderTarget(ut),y.updateRenderTargetMipmap(ut),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Dt=0,jt=B.length;Dt<jt;Dt++){let re=B[Dt],ae=re.object,Fe=re.geometry,Qt=re.material,Nt=re.group;if(Qt.side===Fn&&ae.layers.test(X.layers)){let Pn=Qt.side;Qt.side=ze,Qt.needsUpdate=!0,Oc(ae,W,X,Fe,Qt,Nt),Qt.side=Pn,Qt.needsUpdate=!0,Wt=!0}}Wt===!0&&(y.updateMultisampleRenderTarget(ut),y.updateRenderTargetMipmap(ut))}v.setRenderTarget(It),v.setClearColor(q,J),Ht!==void 0&&(X.viewport=Ht),v.toneMapping=Lt}function cr(S,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ut=S.length;z<ut;z++){let St=S[z],It=St.object,Lt=St.geometry,Ht=X===null?St.material:X,Wt=St.group;It.layers.test(W.layers)&&Oc(It,B,W,Lt,Ht,Wt)}}function Oc(S,B,W,X,z,ut){S.onBeforeRender(v,B,W,X,z,ut),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(v,B,W,X,S,ut),z.transparent===!0&&z.side===Fn&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,S,ut),z.side=ri,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,S,ut),z.side=Fn):v.renderBufferDirect(W,B,X,z,S,ut),S.onAfterRender(v,B,W,X,z,ut)}function hr(S,B,W){B.isScene!==!0&&(B=Yt);let X=Tt.get(S),z=p.state.lights,ut=p.state.shadowsArray,St=z.state.version,It=_t.getParameters(S,z.state,ut,B,W),Lt=_t.getProgramCacheKey(It),Ht=X.programs;X.environment=S.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(S.isMeshStandardMaterial?E:_).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Gt),Ht=new Map,X.programs=Ht);let Wt=Ht.get(Lt);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===St)return Bc(S,It),Wt}else It.uniforms=_t.getUniforms(S),S.onBeforeCompile(It,v),Wt=_t.acquireProgram(It,Lt),Ht.set(Lt,Wt),X.uniforms=It.uniforms;let Dt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),Bc(S,It),X.needsLights=Cd(S),X.lightsStateVersion=St,X.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function Fc(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=ns.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Bc(S,B){let W=Tt.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Td(S,B,W,X,z){B.isScene!==!0&&(B=Yt),y.resetTextureUnits();let ut=B.fog,St=X.isMeshStandardMaterial?B.environment:null,It=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ds,Lt=(X.isMeshStandardMaterial?E:_).get(X.envMap||St),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,re=!!W.morphAttributes.color,ae=si;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ae=v.toneMapping);let Fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qt=Fe!==void 0?Fe.length:0,Nt=Tt.get(X),Pn=p.state.lights;if(st===!0&&(gt===!0||S!==b)){let Qe=S===b&&X.id===w;rt.setState(X,S,Qe)}let te=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Pn.state.version||Nt.outputColorSpace!==It||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Lt||X.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==rt.numPlanes||Nt.numIntersection!==rt.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Wt||Nt.morphTargets!==Dt||Nt.morphNormals!==jt||Nt.morphColors!==re||Nt.toneMapping!==ae||Nt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Nt.__version=X.version);let on=Nt.currentProgram;te===!0&&(on=hr(X,B,z));let Ui=!1,Ge=!1,vs=!1,oe=on.getUniforms(),bn=Nt.uniforms;if(ft.useProgram(on.program)&&(Ui=!0,Ge=!0,vs=!0),X.id!==w&&(w=X.id,Ge=!0),Ui||b!==S){ft.buffers.depth.getReversed()?(j.copy(S.projectionMatrix),Uf(j),Nf(j),oe.setValue(C,"projectionMatrix",j)):oe.setValue(C,"projectionMatrix",S.projectionMatrix),oe.setValue(C,"viewMatrix",S.matrixWorldInverse);let Yn=oe.map.cameraPosition;Yn!==void 0&&Yn.setValue(C,Pt.setFromMatrixPosition(S.matrixWorld)),Et.logarithmicDepthBuffer&&oe.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&oe.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Ge=!0,vs=!0)}if(z.isSkinnedMesh){oe.setOptional(C,z,"bindMatrix"),oe.setOptional(C,z,"bindMatrixInverse");let Qe=z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),oe.setValue(C,"boneTexture",Qe.boneTexture,y))}z.isBatchedMesh&&(oe.setOptional(C,z,"batchingTexture"),oe.setValue(C,"batchingTexture",z._matricesTexture,y),oe.setOptional(C,z,"batchingIdTexture"),oe.setValue(C,"batchingIdTexture",z._indirectTexture,y),oe.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&oe.setValue(C,"batchingColorTexture",z._colorsTexture,y));let bs=W.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Ut.update(z,W,on),(Ge||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,oe.setValue(C,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(bn.envMap.value=Lt,bn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),Ge&&(oe.setValue(C,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Ad(bn,vs),ut&&X.fog===!0&&at.refreshFogUniforms(bn,ut),at.refreshMaterialUniforms(bn,X,O,k,p.state.transmissionRenderTarget[S.id]),ns.upload(C,Fc(Nt),bn,y)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ns.upload(C,Fc(Nt),bn,y),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&oe.setValue(C,"center",z.center),oe.setValue(C,"modelViewMatrix",z.modelViewMatrix),oe.setValue(C,"normalMatrix",z.normalMatrix),oe.setValue(C,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Qe=X.uniformsGroups;for(let Yn=0,Zn=Qe.length;Yn<Zn;Yn++){let zc=Qe[Yn];F.update(zc,on),F.bind(zc,on)}}return on}function Ad(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Cd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,B,W){Tt.get(S.texture).__webglTexture=B,Tt.get(S.depthTexture).__webglTexture=W;let X=Tt.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,B){let W=Tt.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,W=0){I=S,R=B,A=W;let X=!0,z=null,ut=!1,St=!1;if(S){let Lt=Tt.get(S);if(Lt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)y.setupRenderTarget(S);else if(Lt.__hasExternalTextures)y.rebindTextures(S,Tt.get(S.texture).__webglTexture,Tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&Tt.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(St=!0);let Wt=Tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][W]:z=Wt[B],ut=!0):S.samples>0&&y.useMultisampledRTT(S)===!1?z=Tt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[W]:z=Wt,P.copy(S.viewport),Y.copy(S.scissor),V=S.scissorTest}else P.copy(ht).multiplyScalar(O).floor(),Y.copy(Ft).multiplyScalar(O).floor(),V=$t;if(ft.bindFramebuffer(C.FRAMEBUFFER,z)&&X&&ft.drawBuffers(S,z),ft.viewport(P),ft.scissor(Y),ft.setScissorTest(V),ut){let Lt=Tt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,W)}else if(St){let Lt=Tt.get(S.texture),Ht=B||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,Ht)}w=-1},this.readRenderTargetPixels=function(S,B,W,X,z,ut,St){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){ft.bindFramebuffer(C.FRAMEBUFFER,It);try{let Lt=S.texture,Ht=Lt.format,Wt=Lt.type;if(!Et.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-X&&W>=0&&W<=S.height-z&&C.readPixels(B,W,X,z,Vt.convert(Ht),Vt.convert(Wt),ut)}finally{let Lt=I!==null?Tt.get(I).__webglFramebuffer:null;ft.bindFramebuffer(C.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,X,z,ut,St){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){let Lt=S.texture,Ht=Lt.format,Wt=Lt.type;if(!Et.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=S.width-X&&W>=0&&W<=S.height-z){ft.bindFramebuffer(C.FRAMEBUFFER,It);let Dt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Dt),C.bufferData(C.PIXEL_PACK_BUFFER,ut.byteLength,C.STREAM_READ),C.readPixels(B,W,X,z,Vt.convert(Ht),Vt.convert(Wt),0);let jt=I!==null?Tt.get(I).__webglFramebuffer:null;ft.bindFramebuffer(C.FRAMEBUFFER,jt);let re=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Df(C,re,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Dt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ut),C.deleteBuffer(Dt),C.deleteSync(re),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,B=null,W=0){S.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1]);let X=Math.pow(2,-W),z=Math.floor(S.image.width*X),ut=Math.floor(S.image.height*X),St=B!==null?B.x:0,It=B!==null?B.y:0;y.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,St,It,z,ut),ft.unbindTexture()},this.copyTextureToTexture=function(S,B,W=null,X=null,z=0){S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let ut,St,It,Lt,Ht,Wt,Dt,jt,re,ae=S.isCompressedTexture?S.mipmaps[z]:S.image;W!==null?(ut=W.max.x-W.min.x,St=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Ht=W.min.y,Wt=W.isBox3?W.min.z:0):(ut=ae.width,St=ae.height,It=ae.depth||1,Lt=0,Ht=0,Wt=0),X!==null?(Dt=X.x,jt=X.y,re=X.z):(Dt=0,jt=0,re=0);let Fe=Vt.convert(B.format),Qt=Vt.convert(B.type),Nt;B.isData3DTexture?(y.setTexture3D(B,0),Nt=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(y.setTexture2DArray(B,0),Nt=C.TEXTURE_2D_ARRAY):(y.setTexture2D(B,0),Nt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=C.getParameter(C.UNPACK_ROW_LENGTH),te=C.getParameter(C.UNPACK_IMAGE_HEIGHT),on=C.getParameter(C.UNPACK_SKIP_PIXELS),Ui=C.getParameter(C.UNPACK_SKIP_ROWS),Ge=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ae.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ae.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Lt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Wt);let vs=S.isDataArrayTexture||S.isData3DTexture,oe=B.isDataArrayTexture||B.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let bn=Tt.get(S),bs=Tt.get(B),Qe=Tt.get(bn.__renderTarget),Yn=Tt.get(bs.__renderTarget);ft.bindFramebuffer(C.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Zn=0;Zn<It;Zn++)vs&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(S).__webglTexture,z,Wt+Zn),S.isDepthTexture?(oe&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,z,re+Zn),C.blitFramebuffer(Lt,Ht,ut,St,Dt,jt,ut,St,C.DEPTH_BUFFER_BIT,C.NEAREST)):oe?C.copyTexSubImage3D(Nt,z,Dt,jt,re+Zn,Lt,Ht,ut,St):C.copyTexSubImage2D(Nt,z,Dt,jt,re+Zn,Lt,Ht,ut,St);ft.bindFramebuffer(C.READ_FRAMEBUFFER,null),ft.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else oe?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Nt,z,Dt,jt,re,ut,St,It,Fe,Qt,ae.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Nt,z,Dt,jt,re,ut,St,It,Fe,ae.data):C.texSubImage3D(Nt,z,Dt,jt,re,ut,St,It,Fe,Qt,ae):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,z,Dt,jt,ut,St,Fe,Qt,ae.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,z,Dt,jt,ae.width,ae.height,Fe,ae.data):C.texSubImage2D(C.TEXTURE_2D,z,Dt,jt,ut,St,Fe,Qt,ae);C.pixelStorei(C.UNPACK_ROW_LENGTH,Pn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,te),C.pixelStorei(C.UNPACK_SKIP_PIXELS,on),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ui),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge),z===0&&B.generateMipmaps&&C.generateMipmap(Nt),ft.unbindTexture()},this.copyTextureToTexture3D=function(S,B,W=null,X=null,z=0){return S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,S=arguments[2],B=arguments[3],z=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,B,W,X,z)},this.initRenderTarget=function(S){Tt.get(S).__webglFramebuffer===void 0&&y.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?y.setTextureCube(S,0):S.isData3DTexture?y.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?y.setTexture2DArray(S,0):y.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){R=0,A=0,I=null,ft.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var na=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _l=class extends ke{constructor(t=null,e=1,i=1,s,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ia=class extends $e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zi=new le,Vh=new le,Lr=[],Hh=new Gn,R_=new le,Ts=new Ae,As=new Si,sa=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),Hh.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zi),As.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(i),t.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Vh.multiplyMatrices(i,Zi),Ts.matrixWorld=Vh,Ts.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){let l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(s*this.count),s,this.count,Gl,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ra=class extends ke{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new U,s=[],r=[],a=[],o=new U,l=new le;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vs=class extends sn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends Vs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zl(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Dr=new U,uo=new Zl,fo=new Zl,po=new Zl,yl=class extends sn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),c=Dr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),uo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),fo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),po.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),po.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(uo.calc(l),fo.calc(l),po.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function P_(n,t){let e=1-n;return e*e*t}function I_(n,t){return 2*(1-n)*n*t}function L_(n,t){return n*n*t}function Ds(n,t,e,i){return P_(n,t)+I_(n,e)+L_(n,i)}function D_(n,t){let e=1-n;return e*e*e*t}function U_(n,t){let e=1-n;return 3*e*e*n*t}function N_(n,t){return 3*(1-n)*n*n*t}function O_(n,t){return n*n*n*t}function Us(n,t,e,i,s){return D_(n,t)+U_(n,e)+N_(n,i)+O_(n,s)}var aa=class extends sn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends sn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(t,s.x,r.x,a.x,o.x),Us(t,s.y,r.y,a.y,o.y),Us(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends sn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends sn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends sn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends sn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ds(t,s.x,r.x,a.x),Ds(t,s.y,r.y,a.y),Ds(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Gh(o,l.x,c.x,h.x,u.x),Gh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:yl,CubicBezierCurve:aa,CubicBezierCurve3:vl,EllipseCurve:Vs,LineCurve:oa,LineCurve3:bl,QuadraticBezierCurve:la,QuadraticBezierCurve3:Ml,SplineCurve:ca}),wl=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}},ha=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new oa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new la(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new aa(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ca(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Vs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ua=class n extends pn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class n extends pn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;T(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function T(){let v=new U,D=new U,R=0,A=(e-t)/i;for(let I=0;I<=r;I++){let w=[],b=I/r,P=b*(e-t)+t;for(let Y=0;Y<=s;Y++){let V=Y/s,q=V*l+o,J=Math.sin(q),L=Math.cos(q);D.x=P*J,D.y=-b*i+m,D.z=P*L,u.push(D.x,D.y,D.z),v.set(J,A,L).normalize(),d.push(v.x,v.y,v.z),f.push(V,1-b),w.push(g++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let b=x[w][I],P=x[w+1][I],Y=x[w+1][I+1],V=x[w][I+1];(t>0||w!==0)&&(h.push(b,P,V),R+=3),(e>0||w!==r-1)&&(h.push(P,Y,V),R+=3)}c.addGroup(p,R,0),p+=R}function M(v){let D=g,R=new dt,A=new U,I=0,w=v===!0?t:e,b=v===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let P=g;for(let Y=0;Y<=s;Y++){let q=Y/s*l+o,J=Math.cos(q),L=Math.sin(q);A.x=w*L,A.y=m*b,A.z=w*J,u.push(A.x,A.y,A.z),d.push(0,b,0),R.x=J*.5+.5,R.y=L*.5*b+.5,f.push(R.x,R.y),g++}for(let Y=0;Y<s;Y++){let V=D+Y,q=P+Y;v===!0?h.push(q,q+1,V):h.push(q+1,q,V),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},da=class n extends hs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hs=class extends ha{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ha().fromJSON(s))}return this}},F_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=yu(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=H_(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Gs(r,a,e,o,l,f,0),a}};function yu(n,t,e,i,s){let r,a;if(s===Q_(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Wh(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Wh(r,n[r],n[r+1],a);return a&&Ma(a,a.next)&&(Xs(a),a=a.next),a}function Ti(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ma(e,e.next)||fe(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gs(n,t,e,i,s,r,a){if(!n)return;!a&&r&&$_(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?z_(n,i,s,r):B_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Xs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=k_(Ti(n),t,e),Gs(n,t,e,i,s,r,2)):a===2&&V_(n,t,e,i,s,r):Gs(Ti(n),t,e,i,s,r,1);break}}}function B_(n){let t=n.prev,e=n,i=n.next;if(fe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ji(s,o,r,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z_(n,t,e,i){let s=n.prev,r=n,a=n.next;if(fe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=El(f,g,t,e,i),T=El(x,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=T;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ji(o,h,l,u,c,d,M.x,M.y)&&fe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ji(o,h,l,u,c,d,v.x,v.y)&&fe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ji(o,h,l,u,c,d,M.x,M.y)&&fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&ji(o,h,l,u,c,d,v.x,v.y)&&fe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function k_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ma(s,r)&&vu(s,i,i.next,r)&&Ws(s,r)&&Ws(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Xs(i),Xs(i.next),i=n=r),i=i.next}while(i!==n);return Ti(i)}function V_(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J_(a,o)){let l=bu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Gs(a,t,e,i,s,r,0),Gs(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function H_(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=yu(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Z_(c));for(s.sort(G_),r=0;r<s.length;r++)e=W_(s[r],e);return e}function G_(n,t){return n.x-t.x}function W_(n,t){let e=X_(n,t);if(!e)return t;let i=bu(e,n);return Ti(i,i.next),Ti(e,e.next)}function X_(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ji(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Ws(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&q_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function q_(n,t){return fe(n.prev,n,t.prev)<0&&fe(t.next,n,n.next)<0}function $_(n,t,e,i){let s=n;do s.z===0&&(s.z=El(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y_(s)}function Y_(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function El(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Z_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ji(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function J_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!K_(n,t)&&(Ws(n,t)&&Ws(t,n)&&j_(n,t)&&(fe(n.prev,n,t.prev)||fe(n,t.prev,t))||Ma(n,t)&&fe(n.prev,n,n.next)>0&&fe(t.prev,t,t.next)>0)}function fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ma(n,t){return n.x===t.x&&n.y===t.y}function vu(n,t,e,i){let s=Nr(fe(n,t,e)),r=Nr(fe(n,t,i)),a=Nr(fe(e,i,n)),o=Nr(fe(e,i,t));return!!(s!==r&&a!==o||s===0&&Ur(n,e,t)||r===0&&Ur(n,i,t)||a===0&&Ur(e,n,i)||o===0&&Ur(e,t,i))}function Ur(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nr(n){return n>0?1:n<0?-1:0}function K_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ws(n,t){return fe(n.prev,n,n.next)<0?fe(n,t,n.next)>=0&&fe(n,n.prev,t)>=0:fe(n,t,n.prev)<0||fe(n,n.next,t)<0}function j_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bu(n,t){let e=new Tl(n.i,n.x,n.y),i=new Tl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wh(n,t,e,i){let s=new Tl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q_(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xh(t),qh(i,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,qh(i,e[l]);let o=F_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Xh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fa=class n extends pn{constructor(t=new Hs([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:tx,M,v=!1,D,R,A,I;p&&(M=p.getSpacedPoints(h),v=!0,d=!1,D=p.computeFrenetFrames(h,!1),R=new U,A=new U,I=new U),d||(m=0,f=0,g=0,x=0);let w=o.extractPoints(c),b=w.shape,P=w.holes;if(!Ns.isClockWise(b)){b=b.reverse();for(let et=0,ct=P.length;et<ct;et++){let C=P[et];Ns.isClockWise(C)&&(P[et]=C.reverse())}}let V=Ns.triangulateShape(b,P),q=b;for(let et=0,ct=P.length;et<ct;et++){let C=P[et];b=b.concat(C)}function J(et,ct,C){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,C)}let L=b.length,k=V.length;function O(et,ct,C){let Rt,ot,Et,ft=et.x-ct.x,Bt=et.y-ct.y,Tt=C.x-et.x,y=C.y-et.y,_=ft*ft+Bt*Bt,E=ft*y-Bt*Tt;if(Math.abs(E)>Number.EPSILON){let N=Math.sqrt(_),$=Math.sqrt(Tt*Tt+y*y),H=ct.x-Bt/N,_t=ct.y+ft/N,at=C.x-y/$,lt=C.y+Tt/$,kt=((at-H)*y-(lt-_t)*Tt)/(ft*y-Bt*Tt);Rt=H+ft*kt-et.x,ot=_t+Bt*kt-et.y;let rt=Rt*Rt+ot*ot;if(rt<=2)return new dt(Rt,ot);Et=Math.sqrt(rt/2)}else{let N=!1;ft>Number.EPSILON?Tt>Number.EPSILON&&(N=!0):ft<-Number.EPSILON?Tt<-Number.EPSILON&&(N=!0):Math.sign(Bt)===Math.sign(y)&&(N=!0),N?(Rt=-Bt,ot=ft,Et=Math.sqrt(_)):(Rt=ft,ot=Bt,Et=Math.sqrt(_/2))}return new dt(Rt/Et,ot/Et)}let tt=[];for(let et=0,ct=q.length,C=ct-1,Rt=et+1;et<ct;et++,C++,Rt++)C===ct&&(C=0),Rt===ct&&(Rt=0),tt[et]=O(q[et],q[C],q[Rt]);let it=[],ht,Ft=tt.concat();for(let et=0,ct=P.length;et<ct;et++){let C=P[et];ht=[];for(let Rt=0,ot=C.length,Et=ot-1,ft=Rt+1;Rt<ot;Rt++,Et++,ft++)Et===ot&&(Et=0),ft===ot&&(ft=0),ht[Rt]=O(C[Rt],C[Et],C[ft]);it.push(ht),Ft=Ft.concat(ht)}for(let et=0;et<m;et++){let ct=et/m,C=f*Math.cos(ct*Math.PI/2),Rt=g*Math.sin(ct*Math.PI/2)+x;for(let ot=0,Et=q.length;ot<Et;ot++){let ft=J(q[ot],tt[ot],Rt);j(ft.x,ft.y,-C)}for(let ot=0,Et=P.length;ot<Et;ot++){let ft=P[ot];ht=it[ot];for(let Bt=0,Tt=ft.length;Bt<Tt;Bt++){let y=J(ft[Bt],ht[Bt],Rt);j(y.x,y.y,-C)}}}let $t=g+x;for(let et=0;et<L;et++){let ct=d?J(b[et],Ft[et],$t):b[et];v?(A.copy(D.normals[0]).multiplyScalar(ct.x),R.copy(D.binormals[0]).multiplyScalar(ct.y),I.copy(M[0]).add(A).add(R),j(I.x,I.y,I.z)):j(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<L;ct++){let C=d?J(b[ct],Ft[ct],$t):b[ct];v?(A.copy(D.normals[et]).multiplyScalar(C.x),R.copy(D.binormals[et]).multiplyScalar(C.y),I.copy(M[et]).add(A).add(R),j(I.x,I.y,I.z)):j(C.x,C.y,u/h*et)}for(let et=m-1;et>=0;et--){let ct=et/m,C=f*Math.cos(ct*Math.PI/2),Rt=g*Math.sin(ct*Math.PI/2)+x;for(let ot=0,Et=q.length;ot<Et;ot++){let ft=J(q[ot],tt[ot],Rt);j(ft.x,ft.y,u+C)}for(let ot=0,Et=P.length;ot<Et;ot++){let ft=P[ot];ht=it[ot];for(let Bt=0,Tt=ft.length;Bt<Tt;Bt++){let y=J(ft[Bt],ht[Bt],Rt);v?j(y.x,y.y+M[h-1].y,M[h-1].x+C):j(y.x,y.y,u+C)}}}G(),st();function G(){let et=s.length/3;if(d){let ct=0,C=L*ct;for(let Rt=0;Rt<k;Rt++){let ot=V[Rt];bt(ot[2]+C,ot[1]+C,ot[0]+C)}ct=h+m*2,C=L*ct;for(let Rt=0;Rt<k;Rt++){let ot=V[Rt];bt(ot[0]+C,ot[1]+C,ot[2]+C)}}else{for(let ct=0;ct<k;ct++){let C=V[ct];bt(C[2],C[1],C[0])}for(let ct=0;ct<k;ct++){let C=V[ct];bt(C[0]+L*h,C[1]+L*h,C[2]+L*h)}}i.addGroup(et,s.length/3-et,0)}function st(){let et=s.length/3,ct=0;gt(q,ct),ct+=q.length;for(let C=0,Rt=P.length;C<Rt;C++){let ot=P[C];gt(ot,ct),ct+=ot.length}i.addGroup(et,s.length/3-et,1)}function gt(et,ct){let C=et.length;for(;--C>=0;){let Rt=C,ot=C-1;ot<0&&(ot=et.length-1);for(let Et=0,ft=h+m*2;Et<ft;Et++){let Bt=L*Et,Tt=L*(Et+1),y=ct+Rt+Bt,_=ct+ot+Bt,E=ct+ot+Tt,N=ct+Rt+Tt;Pt(y,_,E,N)}}}function j(et,ct,C){l.push(et),l.push(ct),l.push(C)}function bt(et,ct,C){Ot(et),Ot(ct),Ot(C);let Rt=s.length/3,ot=T.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);Yt(ot[0]),Yt(ot[1]),Yt(ot[2])}function Pt(et,ct,C,Rt){Ot(et),Ot(ct),Ot(Rt),Ot(ct),Ot(C),Ot(Rt);let ot=s.length/3,Et=T.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);Yt(Et[0]),Yt(Et[1]),Yt(Et[3]),Yt(Et[1]),Yt(Et[2]),Yt(Et[3])}function Ot(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ex(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sl[s.type]().fromJSON(s)),new n(i,t.options)}},tx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-u),new dt(d,1-g),new dt(x,1-p)]:[new dt(o,1-l),new dt(h,1-u),new dt(f,1-g),new dt(m,1-p)]}};function ex(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pa=class n extends pn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let T=[],M=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let R=D/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-M),T.push(c++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){let M=h[p][T+1],v=h[p][T],D=h[p+1][T],R=h[p+1][T+1];(p!==0||a>0)&&f.push(M,v,R),(p!==i-1||l<Math.PI)&&f.push(v,D,R)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Or(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,o=2*e-i;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=t,l=2*i-e;break;case qc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+T*a[c+D]+M*a[l+D]+v*a[u+D];return r}},Cl=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Rl=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=tl;var Ai=class extends mn{constructor(t,e,i){super(t,e,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Hr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends mn{};Pl.prototype.ValueTypeName="color";var Il=class extends mn{};Il.prototype.ValueTypeName="number";var Ll=class extends us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ma=class extends mn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends mn{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Hr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends mn{};Dl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},ix=new Ul,Nl=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_a=class extends ga{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},mo=new le,$h=new U,Yh=new U,Ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fl=class extends Ol{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Jl="\\[\\]\\.:\\/",sx=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",rx="[^"+Jl.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Kl),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Bl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);var Ys=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xa=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Mu={type:"change"},tc={type:"start"},wu={type:"end"},Sa=new zs,Su=new un,dx=Math.cos(70*hu.DEG2RAD),Me=new U,Ve=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ql=1e-6,wa=class extends xa{constructor(t,e=null){super(t,e),this.state=ie.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new fn,this._lastTargetPosition=new U,this._quat=new fn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ys,this._sphericalDelta=new Ys,this._scale=1,this._panOffset=new U,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new U,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=px.bind(this),this._onPointerDown=fx.bind(this),this._onPointerUp=mx.bind(this),this._onContextMenu=Mx.bind(this),this._onMouseWheel=xx.bind(this),this._onKeyDown=yx.bind(this),this._onTouchStart=vx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=gx.bind(this),this._onMouseMove=_x.bind(this),this._interceptControlDown=Sx.bind(this),this._interceptControlUp=wx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Mu),this.update(),this.state=ie.NONE}update(t=null){let e=this.object.position;Me.copy(e).sub(this.target),Me.applyQuaternion(this._quat),this._spherical.setFromVector3(Me),this.autoRotate&&this.state===ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ve:i>Math.PI&&(i-=Ve),s<-Math.PI?s+=Ve:s>Math.PI&&(s-=Ve),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Me.setFromSpherical(this._spherical),Me.applyQuaternion(this._quatInverse),e.copy(this.target).add(Me),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Me.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Me.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sa.origin.copy(this.object.position),Sa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sa.direction))<dx?this.object.lookAt(this.target):(Su.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sa.intersectPlane(Su,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ql||this._lastTargetPosition.distanceToSquared(this.target)>Ql?(this.dispatchEvent(Mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Me.setFromMatrixColumn(e,0),Me.multiplyScalar(-t),this._panOffset.add(Me)}_panUp(t,e){this.screenSpacePanning===!0?Me.setFromMatrixColumn(e,1):(Me.setFromMatrixColumn(e,0),Me.crossVectors(this.object.up,Me)),Me.multiplyScalar(t),this._panOffset.add(Me)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Me.copy(s).sub(this.target);let r=Me.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function fx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function px(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function mx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wu),this.state=ie.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ie.DOLLY;break;case Ri.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ie.ROTATE}break;case Ri.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ie.PAN}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(tc)}function _x(n){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function xx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE||(n.preventDefault(),this.dispatchEvent(tc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(wu))}function yx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function vx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ie.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ie.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(tc)}function bx(n){switch(this._trackPointer(n),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ie.NONE}}function Mx(n){this.enabled!==!1&&n.preventDefault()}function Sx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ea=(n,t,e)=>n<t?t:n>e?e:n,Js=(n,t,e)=>n+(t-n)*e,ec=n=>1-Math.pow(1-n,3),gn=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Eu=n=>1+2.70158*Math.pow(n-1,3)+1.70158*Math.pow(n-1,2),Ta=n=>String(Math.round(n*100)/100);function nc(n){if(typeof n=="number")return n;let t=String(n??"").trim();return t?(t=t.replace(/[０-９．]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/。/g,".").replace(/\s+/g,""),/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)?parseFloat(t):NaN):NaN}var Tu=(n,t)=>Math.abs(n-t)<1e-6;function ce(n,t=8,e=.56,{y:i=0,rowGap:s=e}={}){let r=Math.ceil(n/t),a=[];for(let o=0;o<n;o++){let l=Math.floor(o/t),c=o%t,h=Math.min(t,n-l*t);a.push([(c-(h-1)/2)*e,i,(l-(r-1)/2)*s])}return a}function _n(n,t,e=.56,i=.56,{y:s=0}={}){let r=[];for(let a=0;a<n;a++)for(let o=0;o<t;o++)r.push([(o-(t-1)/2)*e,s,(a-(n-1)/2)*i]);return r}function Au(n,t=.12,{x:e=0,z:i=0,y0:s=0}={}){return Array.from({length:n},(r,a)=>[e,s+a*t+t/2,i])}function Se(n,[t,e,i]=[0,0,0]){return n.map(([s,r,a])=>[s+t,r+e,a+i])}var Cu={a:"#2f7de1",b:"#f08a24",c:"#2fae63",x:"#8b5cf6",n:"#ec4899",s:"#0d9488",v:"#e11d48",t:"#a16207",m:"#6366f1",C:"#9333ea",S:"#db2777"},Q={...Cu,ink:"#2b3445",num:"#475569",gray:"#aab4c2",dark:"#3b4252",white:"#ffffff",cream:"#fff3d6",wood:"#d9a066",gold:"#f6c445",road:"#5b6270",grass:"#9fd67f",orange:"#ff9f43",red:"#ff6b6b",pink:"#ff9ecb",yellow:"#ffd93d",mint:"#7fe0b0",purple:"#b892ff",blue:"#7cb5ff",skin:"#ffd9b3"},ic=["#ff6b6b","#ffd93d","#7cb5ff","#7fe0b0","#ff9ecb","#b892ff","#ff9f43"];function Ru(n=document.documentElement){for(let[t,e]of Object.entries(Cu))n.style.setProperty(`--v-${t}`,e)}var ps=new Map,Pu='Georgia, "Times New Roman", "Songti SC", serif',Ex='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';function sc(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function rc(n,{repeat:t=!1}={}){let e=new ra(n);return e.colorSpace=Be,t&&(e.wrapS=e.wrapT=Os),e.minFilter=en,e.generateMipmaps=!1,e}function Tx(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.lineTo(t+i-r,e),n.quadraticCurveTo(t+i,e,t+i,e+r),n.lineTo(t+i,e+s-r),n.quadraticCurveTo(t+i,e+s,t+i-r,e+s),n.lineTo(t+r,e+s),n.quadraticCurveTo(t,e+s,t,e+s-r),n.lineTo(t,e+r),n.quadraticCurveTo(t,e,t+r,e),n.closePath()}function Iu(n,t=Q[n]||Q.ink){let e="glyph:"+n+":"+t;if(ps.has(e))return ps.get(e);let i=sc(256,256),s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,256,256);let r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,"rgba(255,255,255,0.26)"),r.addColorStop(1,"rgba(0,0,0,0.14)"),s.fillStyle=r,s.fillRect(0,0,256,256),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle";let a="+\u2212\xD7\xF7=".includes(n)?200:172;s.font=`italic 700 ${a}px ${Pu}`,s.fillText(n,128,140);let o=rc(i);return ps.set(e,o),o}function Lu(n,{bg:t="#ffffff",fg:e=Q.ink,w:i=256,h:s=160,font:r=60,border:a=null}={}){let o="sign:"+JSON.stringify([n,t,e,i,s,r,a]);if(ps.has(o))return ps.get(o);let l=sc(i,s),c=l.getContext("2d");Tx(c,6,6,i-12,s-12,24),c.fillStyle=t,c.fill(),a&&(c.lineWidth=10,c.strokeStyle=a,c.stroke()),c.fillStyle=e,c.textAlign="center",c.textBaseline="middle";let h=Array.isArray(n)?n:[n],u=Math.min(r*1.25,(s-40)/h.length);h.forEach((f,g)=>{let x=/^[a-zA-Z]$/.test(f);c.font=`${x?"italic 700 ":"700 "}${x?r*1.3:r}px ${x?Pu:Ex}`,c.fillText(f,i/2,s/2+(g-(h.length-1)/2)*u+(x?r*.08:r*.04))});let d=rc(l);return ps.set(o,d),d}function Du(){let n=sc(512,512),t=n.getContext("2d"),e=t.createRadialGradient(256,256,10,256,256,256);return e.addColorStop(0,"#eef6d8"),e.addColorStop(.35,"#c9e6a0"),e.addColorStop(1,"#86bf63"),t.fillStyle=e,t.fillRect(0,0,512,512),rc(n)}var ms={pos:[0,7.2,12.5],target:[0,.6,0]},ac=new Map,Uu=(n,t)=>(ac.has(n)||ac.set(n,t()),ac.get(n));function oc(n,t,e,i,s){let r=new Hs,a=n/2-s,o=t/2-s;r.moveTo(-a+i,-o),r.lineTo(a-i,-o),r.quadraticCurveTo(a,-o,a,-o+i),r.lineTo(a,o-i),r.quadraticCurveTo(a,o,a-i,o),r.lineTo(-a+i,o),r.quadraticCurveTo(-a,o,-a,o-i),r.lineTo(-a,-o+i),r.quadraticCurveTo(-a,-o,-a+i,-o);let l=new fa(r,{depth:e-2*s,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:3,curveSegments:6});return l.rotateX(-Math.PI/2),l.center(),l}var Ax={cube:()=>oc(.5,.5,.5,.11,.05),tile:()=>oc(.94,.94,.1,.12,.025),slab:()=>oc(1,.7,.1,.06,.02),ground:()=>new ua(70,72),box:()=>new ai(1,1,1),ball:()=>new pa(.5,28,18),cyl:()=>new hs(.5,.5,1,32),cone:()=>new da(.5,1,24),plane:()=>new cs(1,1),confetti:()=>new ai(.14,.14,.03)},lc=n=>Uu("geo:"+n,Ax[n]),gs=new Map;function Ye(n,{roughness:t=.6,metalness:e=0,map:i=null}={}){let s=`${n}|${t}|${e}|${i?i.uuid:""}`;return gs.has(s)||gs.set(s,new qs({color:new Jt(n),roughness:t,metalness:e,map:i})),gs.get(s)}function Cx(n){let t="unlit|"+n.uuid;return gs.has(t)||gs.set(t,new Ei({map:n,toneMapped:!1})),gs.get(t)}function cc(n,t){let e=n.userData.base;n.scale.set(e.x*t,e.y*t,e.z*t)}function Nu({canvas:n,renderer:t,labelsEl:e}){let i=!!t,s=[],r=new Set,a=new Map,o=new Map,l={w:1,h:1,x:0,y:0},c={gen:0,time:0},h=new na,u=new Oe(36,1,.1,200);u.position.set(...ms.pos);let d=new wn;h.add(d);let f=null,g=null;if(i){f=new wa(u,n),f.enableDamping=!0,f.dampingFactor=.08,f.enablePan=!1,f.minDistance=4,f.maxDistance=34,f.minPolarAngle=.15,f.maxPolarAngle=1.47,f.minAzimuthAngle=-1.25,f.maxAzimuthAngle=1.25,f.rotateSpeed=.6,f.zoomSpeed=.8,f.target.set(...ms.target),h.add(new _a(16777215,13625013,1.1));let y=new $s(16774114,1.7);y.position.set(7,13,8),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.camera.left=-16,y.shadow.camera.right=16,y.shadow.camera.top=16,y.shadow.camera.bottom=-16,y.shadow.camera.near=1,y.shadow.camera.far=45,y.shadow.camera.updateProjectionMatrix(),y.shadow.bias=-4e-4,y.shadow.normalBias=.03,h.add(y);let _=new $s(14478591,.35);_.position.set(-9,6,-5),h.add(_);let E=new Ae(lc("ground"),new qs({map:Du(),roughness:1}));E.rotation.x=-Math.PI/2,E.receiveShadow=!0,h.add(E);let N=new Ae(Uu("geo:mat",()=>new hs(7.2,7.2,.04,96)),Ye("#fff8e6",{roughness:1}));N.position.y=.02,N.receiveShadow=!0,h.add(N),g=et(),h.add(g.mesh)}function x(y,_){let E=new Ae(lc(y),_);return E.castShadow=!0,E.receiveShadow=!0,E.userData.base=new U(1,1,1),E}let m=(y,_=.5)=>{let E=x("cube",Ye(y));return E.userData.base.setScalar(_/.5),E.scale.copy(E.userData.base),E},p=y=>x("tile",Ye(y,{roughness:.75})),T=y=>x("slab",Ye(y,{roughness:.7})),M=(y,_=.5)=>{let E=x("ball",Ye(y,{roughness:.45}));return E.userData.base.setScalar(_),E.scale.copy(E.userData.base),E},v=(y,_,E,N)=>{let $=x("box",Ye(y));return $.userData.base.set(_,E,N),$.scale.set(_,E,N),$},D=(y,_,E)=>{let N=x("cyl",Ye(y));return N.userData.base.set(_*2,E,_*2),N.scale.set(_*2,E,_*2),N},R=(y,_,E)=>{let N=x("cone",Ye(y));return N.userData.base.set(_*2,E,_*2),N.scale.set(_*2,E,_*2),N},A=(y,_=1,E,N=!1)=>{let $=Ye("#ffffff",{map:Iu(y,E)}),H=x("box",N?[$,$,Ye(E),Ye(E),$,$]:$);return H.userData.base.setScalar(_),H.scale.setScalar(_),H},I=(y,_,E)=>{let N=x("plane",Ye(y,{roughness:.9}));return N.rotation.x=-Math.PI/2,N.userData.base.set(_,E,1),N.scale.set(_,E,1),N.castShadow=!1,N},w=(y,_={},E=1.6)=>{let N=Lu(y,_),$=x("plane",Cx(N)),H=E*N.image.height/N.image.width;return $.userData.base.set(E,H,1),$.scale.set(E,H,1),$.castShadow=!1,$},b=(y,_)=>{y.material=Ye(_)},P=()=>{let y=new wn;return y.userData.base=new U(1,1,1),y};function Y(y){if(!o.has(y)){let _=new wn;_.name=y,d.add(_),o.set(y,_)}return o.get(y)}function V(y,_,E){let N=Number.isFinite(_)?Math.max(0,Math.floor(_)):0;for(;y.children.length<N;){let $=E(y.children.length);$.userData.base||($.userData.base=$.scale.clone()),$.userData.fresh=!0,cc($,0),y.add($)}for(;y.children.length>N;)y.remove(y.children[y.children.length-1]);return y.children}function q(y,_,{dur:E=.36,stagger:N=.015,instant:$=!1}={}){y.children.forEach((H,_t)=>{let at=_[Math.min(_t,_.length-1)]||[0,0,0];if($){H.position.set(at[0],at[1],at[2]),cc(H,1),H.userData.fresh=!1;return}let lt=H.userData.fresh?Math.min(_t*N,.6):0;H.userData.fresh&&H.position.set(at[0],at[1]+1.4,at[2]),k(H,at[0],at[1],at[2],{dur:E,delay:lt}),H.userData.fresh&&tt(H,{dur:.5,delay:lt}),H.userData.fresh=!1})}function J({dur:y=.4,delay:_=0,ease:E=ec,update:N=()=>{},done:$}){let H={t:-_,dur:Math.max(y,1e-4),ease:E,update:N,done:$,dead:!1};return s.push(H),H}let L=y=>new Promise(_=>J({dur:y,update:()=>{},done:_}));function k(y,_,E,N,{dur:$=.4,delay:H=0,ease:_t}={}){y.userData.moveTw&&(y.userData.moveTw.dead=!0);let at=y.position.clone(),lt=new U(_,E,N),kt=J({dur:$,delay:H,ease:_t,update:rt=>y.position.lerpVectors(at,lt,rt)});return y.userData.moveTw=kt,kt}function O(y,_,{dur:E=.35,delay:N=0,ease:$=Eu}={}){y.userData.scaleTw&&(y.userData.scaleTw.dead=!0);let H=y.scale.x/(y.userData.base.x||1),_t=J({dur:E,delay:N,ease:$,update:at=>cc(y,Js(H,_,at))});return y.userData.scaleTw=_t,_t}let tt=(y,_)=>O(y,1,_),it=(y,_={})=>O(y,0,{ease:ec,dur:.4,..._});function ht(y,_,E,N,{dur:$=.6,ease:H=gn}={}){let _t=y.rotation.clone(),at=new nn(_,E,N);return J({dur:$,ease:H,update:lt=>y.rotation.set(Js(_t.x,at.x,lt),Js(_t.y,at.y,lt),Js(_t.z,at.z,lt))})}let Ft=y=>r.add(y);function $t({pos:y=ms.pos,target:_=ms.target}={}){u.position.set(...y),f&&f.target.set(..._)}function G({pos:y,target:_}={},{dur:E=.9}={}){let N=u.position.clone(),$=new U(...y||u.position.toArray()),H=null,_t=null;return f&&_&&(H=f.target.clone(),_t=new U(..._)),J({dur:E,ease:gn,update:at=>{u.position.lerpVectors(N,$,at),H&&f.target.lerpVectors(H,_t,at)}})}function st(y,_={}){let E=a.get(y);if(!E){let N=document.createElement("div");e.appendChild(N),E={el:N,html:null,anchor:[0,1,0],cls:"",dx:0,dy:0,color:null,hidden:!1},a.set(y,E)}return"html"in _&&_.html!==E.html&&(E.html=_.html,E.el.innerHTML=_.html),"anchor"in _&&(E.anchor=_.anchor),"cls"in _&&(E.cls=_.cls),"dx"in _&&(E.dx=_.dx),"dy"in _&&(E.dy=_.dy),"color"in _&&(E.color=_.color),"hidden"in _&&(E.hidden=_.hidden),E.el.className="lbl "+E.cls+(E.hidden?" hidden":""),E.el.style.setProperty("--c",E.color||""),E.el}let gt=(y,_,{pop:E=!0}={})=>{let N=a.get(y);N&&(N.el.innerHTML=_,E&&(N.el.classList.remove("pop"),N.el.offsetWidth,N.el.classList.add("pop")))},j=y=>{let _=a.get(y);_&&(_.hidden=!0,_.el.classList.add("hidden"))},bt=y=>{let _=a.get(y);_&&(_.hidden=!1,_.el.classList.remove("hidden"))},Pt=new U;function Ot(y,_){return y?typeof y=="function"?_.copy(y()):Array.isArray(y)?_.set(y[0],y[1],y[2]):y.isObject3D?y.getWorldPosition(_):_.copy(y):_.set(0,0,0)}function Yt(){if(i)for(let y of a.values()){if(y.hidden)continue;if(Ot(y.anchor,Pt),Pt.y+=y.dy,Pt.project(u),Pt.z>1||Pt.z<-1){y.el.style.visibility="hidden";continue}y.el.style.visibility="";let _=(Pt.x+1)/2*l.w+y.dx,E=(1-Pt.y)/2*l.h;y.el.style.transform=`translate(-50%, -100%) translate(${_.toFixed(1)}px, ${E.toFixed(1)}px)`}}function et(){let _=new sa(lc("confetti"),new Ei({color:16777215,toneMapped:!1}),150);_.instanceMatrix.setUsage(cu),_.frustumCulled=!1;let E={pos:new Float32Array(450),vel:new Float32Array(450),rot:new Float32Array(450),spin:new Float32Array(450),life:new Float32Array(150)},N=new Ce,$=new Jt;for(let lt=0;lt<150;lt++)_.setColorAt(lt,$.set(ic[lt%ic.length]));_.instanceColor.needsUpdate=!0;let H=()=>{E.life.fill(0),N.scale.setScalar(0),N.updateMatrix();for(let lt=0;lt<150;lt++)_.setMatrixAt(lt,N.matrix);_.instanceMatrix.needsUpdate=!0},_t=lt=>{let kt=!1;for(let rt=0;rt<150;rt++){if(E.life[rt]<=0)continue;kt=!0,E.life[rt]-=lt;let pt=rt*3;E.vel[pt+1]-=9.8*lt;for(let Ct=0;Ct<3;Ct++)E.pos[pt+Ct]+=E.vel[pt+Ct]*lt,E.rot[pt+Ct]+=E.spin[pt+Ct]*lt;E.pos[pt+1]<.05&&(E.pos[pt+1]=.05,E.vel[pt+1]*=-.3,E.vel[pt]*=.7,E.vel[pt+2]*=.7),N.position.set(E.pos[pt],E.pos[pt+1],E.pos[pt+2]),N.rotation.set(E.rot[pt],E.rot[pt+1],E.rot[pt+2]),N.scale.setScalar(Ea(E.life[rt]/.3,0,1)),N.updateMatrix(),_.setMatrixAt(rt,N.matrix)}kt&&(_.instanceMatrix.needsUpdate=!0)},at=(lt=0,kt=1.5,rt=0,pt=110)=>{for(let Ct=0;Ct<pt;Ct++){let Ut=Ct*3,At=Math.random()*Math.PI*2,Zt=.8+Math.random()*3.6;E.pos[Ut]=lt,E.pos[Ut+1]=kt,E.pos[Ut+2]=rt,E.vel[Ut]=Math.cos(At)*Zt,E.vel[Ut+1]=4.5+Math.random()*5,E.vel[Ut+2]=Math.sin(At)*Zt;for(let Vt=0;Vt<3;Vt++)E.spin[Ut+Vt]=(Math.random()-.5)*16;E.rot[Ut]=Math.random()*6,E.rot[Ut+1]=Math.random()*6,E.rot[Ut+2]=Math.random()*6,E.life[Ct]=1.7+Math.random()*.9}};return H(),{mesh:_,step:_t,burst:at,clear:H}}function ct(){u.aspect=l.w/l.h,l.x||l.y?u.setViewOffset(l.w,l.h,-l.x,-l.y,l.w,l.h):u.clearViewOffset(),u.updateProjectionMatrix()}function C(y,_){l.w=y,l.h=_,i&&t.setSize(y,_,!1),ct()}function Rt(y,_){l.x=y,l.y=_,ct()}function ot(){for(let y of o.values())d.remove(y);o.clear();for(let y of a.values())y.el.remove();a.clear(),s.length=0,r.clear(),c.gen+=1,g&&g.clear()}function Et(){let y={};for(let[E,N]of o)y[E]=N.children.length;let _={};for(let[E,N]of a)_[E]=N.el.textContent;return{groups:y,labels:_}}function ft(y){c.time+=y;let _=s.splice(0,s.length);for(let E of _){if(E.dead)continue;if(E.t+=y,E.t<0){s.push(E);continue}let N=Math.min(1,E.t/E.dur);E.update(E.ease(N)),N>=1?E.done&&E.done():s.push(E)}for(let E of Array.from(r))E(y,c.time);g&&g.step(y),f&&f.update(),Yt()}return{ok:i,st:c,scene:h,camera:u,controls:f,group:Y,ensureCount:V,place:q,tween:J,wait:L,move:k,scaleTo:O,popIn:tt,shrink:it,rotateTo:ht,tick:Ft,setCamera:$t,cameraTo:G,label:st,setLabel:gt,hideLabel:j,showLabel:bt,burst:(y,_,E,N)=>g&&g.burst(y,_,E,N),resize:C,shift:Rt,reset:ot,stats:Et,update:ft,settle:y=>{let _=Math.round(y*60);for(let E=0;E<_;E++)ft(1/60)},render:()=>{i&&t.render(h,u)},cube:m,tile:p,slab:T,ball:M,box:v,cyl:D,cone:R,glyph:A,flat:I,sign:w,setColor:b,node:P}}function Ou(){let n={enabled:!0},t=null,e=null;function i(){if(t)return!0;let l=window.AudioContext||window.webkitAudioContext;return l?(t=new l,e=t.createGain(),e.gain.value=.9,e.connect(t.destination),!0):!1}function s(l,c,{type:h="sine",gain:u=.18,delay:d=0,to:f=null}={}){let g=t.currentTime+d,x=t.createOscillator(),m=t.createGain();x.type=h,x.frequency.setValueAtTime(l,g),f&&x.frequency.exponentialRampToValueAtTime(f,g+c),m.gain.setValueAtTime(1e-4,g),m.gain.exponentialRampToValueAtTime(u,g+.012),m.gain.exponentialRampToValueAtTime(1e-4,g+c),x.connect(m),m.connect(e),x.start(g),x.stop(g+c+.02)}let r={click:()=>s(720,.08,{type:"triangle",gain:.1}),pop:()=>s(440,.1,{gain:.14,to:880}),ok:()=>{s(523.25,.14),s(659.25,.14,{delay:.11}),s(783.99,.26,{delay:.22})},no:()=>s(220,.22,{type:"triangle",gain:.14,to:165}),win:()=>[523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5].forEach((l,c)=>s(l,.18,{delay:c*.12}))};function a(l){!n.enabled||!r[l]||i()&&(t.state==="suspended"&&t.resume(),r[l]())}function o(l){n.enabled=l,l&&i()}return document.addEventListener("pointerdown",()=>{n.enabled&&i()},{passive:!0}),{play:a,setEnabled:o,state:n,ctxState:()=>t?t.state:"none"}}var Fu="letter-math.v1";function Bu(){let n={},t=!0;try{n=JSON.parse(localStorage.getItem(Fu)||"{}")||{}}catch{t=!1,n={}}function e(){if(t)try{localStorage.setItem(Fu,JSON.stringify(n))}catch{t=!1}}return{stars:i=>n[i]||0,setStars(i,s){return s>(n[i]||0)&&(n[i]=s,e()),n[i]||0},total:i=>i.reduce((s,r)=>s+(n[r]||0),0),get persistent(){return t}}}function mt(n,t,...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t||{}))r==null||r===!1||(s==="class"?i.className=r:s==="html"?i.innerHTML=r:s==="style"?i.style.cssText=r:s==="dataset"?Object.assign(i.dataset,r):s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r===!0?"":r));for(let s of e.flat(1/0))s==null||s===!1||i.append(s instanceof Node?s:String(s));return i}var Rx=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function K(n){return Rx(n).replace(/&[a-z]+;|&#\d+;|[A-Za-z]²?/g,t=>t[0]==="&"?t:`<i class="v" data-v="${t[0]}">${t}</i>`).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")}var Aa=(n,t=3,e="stars")=>`<span class="${e}">${"\u2605".repeat(n)}<span class="off">${"\u2605".repeat(Math.max(0,t-n))}</span></span>`,zu={"+":{sym:"\uFF0B",name:"\u52A0\u6CD5",color:"#e11d48"},"\u2212":{sym:"\u2212",name:"\u51CF\u6CD5",color:"#2f7de1"},"\xD7":{sym:"\xD7",name:"\u4E58\u6CD5",color:"#2fae63"},"\xF7":{sym:"\xF7",name:"\u9664\u6CD5",color:"#f08a24"},mix:{sym:"\u2605",name:"\u7EFC\u5408",color:"#8b5cf6"}},ku=n=>{let t=zu[n]||zu.mix;return`<span class="op-badge" style="--c:${t.color}">${t.sym} ${t.name}</span>`};function Vu(n,t,e){let i=mt("input",{type:"range",id:`ctl-${n.id}`,min:n.min,max:n.max,step:n.step||1,value:n.value,"aria-label":n.name||n.label}),s=mt("span",{class:"ctl-val"}),r=mt("label",{class:"ctl",style:`--c:${t}`},mt("span",{class:"ctl-name"+(n.plain?" plain":""),html:n.label}),i,s),a=o=>{let l=parseFloat(i.min),c=parseFloat(i.max);i.value=o,i.style.setProperty("--p",`${(o-l)/(c-l||1)*100}%`),s.innerHTML=`${o}${n.unit?`<span class="unit">${n.unit}</span>`:""}`};return a(n.value),i.addEventListener("input",()=>{let o=parseFloat(i.value);a(o),e(o)}),{el:r,input:i,paint:a}}function Hu(n,t={}){let e={index:0,tries:0,wrong:0,firstTry:0,correct:!1,done:!1,stars:0},i=()=>e.wrong===0?3:e.wrong<=2?2:1;function s(o=0){e.index=Math.max(0,Math.min(o,n.length-1)),e.tries=0,e.wrong=0,e.firstTry=0,e.correct=!1,e.done=!1,e.stars=0,t.question?.(e.index,n[e.index])}function r(o){return e.done||e.correct?e.correct:(e.tries+=1,o?(e.correct=!0,e.tries===1&&(e.firstTry+=1),t.correct?.(e.index,n[e.index]),!0):(e.wrong+=1,t.wrong?.(e.index,n[e.index]),!1))}function a(){return e.done||!e.correct?!1:e.index>=n.length-1?(e.done=!0,e.stars=i(),t.finish?.(e.stars),!0):(e.index+=1,e.tries=0,e.correct=!1,t.question?.(e.index,n[e.index]),!1)}return{state:e,start:s,answer:r,next:a}}var Ks=["lesson1","lesson2","lesson3","lesson4","lesson5"],Px={pos:[0,5.6,8.8],target:[0,.6,0]};function Gu({stage:n,topbar:t,panel:e,audio:i,store:s,lesson:r,debug:a}){let o={},l={step:0,mode:"learn"},c=new Map,h=null,u=null,d=null,f=()=>r.steps[l.step],g=L=>typeof L=="function"?L(o):L,x=L=>Q[L.color]||L.color||Q.ink;function m(L,{disabled:k=null,label:O=null,primary:tt=null}={}){let it=c.get(L);!it||!it.classList||it.tagName!=="BUTTON"||(k!==null&&(it.disabled=k),O!==null&&(it.innerHTML=K(O)),tt!==null&&it.classList.toggle("primary",tt))}function p(){if(l.mode!=="learn"||!u)return;let L=g(f().formula)??[];u.innerHTML=(Array.isArray(L)?L:[L]).map(k=>{let O=typeof k=="string"?{text:k}:k;return`<div class="formula${O.small?" small":""}">${K(g(O.text)??"")}${O.note?`<span class="note">${K(g(O.note))}</span>`:""}</div>`}).join(""),f().refresh?.(T)}let T={stage:n,values:o,local:{},lesson:r,audio:i,COLORS:Q,refresh:p,setButton:m,reveal(L,k,{color:O=null,cls:tt=null}={}){n.label(L,{html:K(k),cls:tt||(O?"tint":"big"),color:O}),n.setLabel(L,K(k))},burst:(L,k,O,tt)=>n.burst(L,k,O,tt),setSlider(L,k){let O=c.get(L);!O||!O.input||(O.input.value=k,O.paint(k),o[L]=k)},setLimit(L,k){let O=c.get(L);O&&O.input&&(O.input.max=k)},seq(){let L=n.st.gen;return{ok:()=>n.st.gen===L,wait:k=>n.wait(k)}}};function M(L,k){o[L]=k,f().change?.(T,L,k),p()}function v(L,{instant:k=!1}={}){l.step=Ea(L,0,r.steps.length-1),l.mode="learn",n.reset(),c.clear(),T.local={};for(let O of f().controls||[])O.type==="slider"&&(o[O.id]=O.value);Y(),R(),f().enter?.(T,{instant:k}),p()}function D(){l.step<r.steps.length-1?(i.play("click"),v(l.step+1)):I(0)}function R(){let L=f(),k=r.steps.length;u=mt("div",{class:"formulas"});let O=mt("div",{class:"controls"}),tt=mt("div",{class:"actions"});for(let G of L.controls||[])if(G.type==="slider"){let st=Vu(G,x(G),gt=>M(G.id,gt));c.set(G.id,st),O.append(st.el)}else if(G.type==="button"){let st=mt("button",{class:"btn"+(G.primary?" primary":"")+(G.small?" small":""),type:"button",id:`btn-${G.id}`,html:K(G.label),onclick:()=>{i.play("click");let gt=L.click?.(T,G.id);gt&&typeof gt.catch=="function"&&gt.catch(j=>a.lastError=String(j&&j.stack||j)),p()}});c.set(G.id,st),tt.append(st),G.stack&&tt.classList.add("stack")}tt.children.length&&O.append(tt);let it=l.step===k-1,ht=mt("button",{class:"btn",type:"button",id:"prev",style:l.step>0?"":"visibility:hidden",onclick:()=>v(l.step-1)},"\u25C0 \u4E0A\u4E00\u6B65"),Ft=mt("button",{class:"btn primary",type:"button",id:"next",onclick:D},it?"\u53BB\u505A\u5C0F\u7EC3\u4E60 \u25B6":"\u4E0B\u4E00\u6B65 \u25B6");h=mt("section",{class:"card",id:"card"},mt("div",{class:"kicker"},`\u7B2C ${l.step+1} \u6B65 \xB7 \u5171 ${k} \u6B65`),mt("h2",{html:K(L.title)}),mt("div",{class:"text",html:K(g(L.text))+(L.tip?`<div class="tip">${K(g(L.tip))}</div>`:"")}),u,O,mt("div",{class:"card-nav"},ht,Ft));let $t=mt("button",{class:"quiz-entry",type:"button",id:"quiz-entry",onclick:()=>I(0)},mt("span",{},"\u270F\uFE0F \u505A\u5C0F\u7EC3\u4E60"),mt("span",{class:"kicker"},`${r.questions.length} \u9898`),mt("span",{class:"stars",html:Aa(s.stars(r.id))}));e.replaceChildren(h,$t)}let A=Hu(r.questions,{question:w,correct:(L,k)=>{k.reveal?.(T),n.burst(0,1.6,0,36),i.play("ok")},wrong:()=>i.play("no"),finish:L=>{s.setStars(r.id,L),i.play("win"),P(L)}});function I(L=0,{instant:k=!1}={}){l.mode="quiz",n.reset(),c.clear(),u=null,Y(),A.start(L),k&&n.settle(1.5)}function w(L,k){n.reset(),c.clear(),T.local={},l.mode="quiz",n.setCamera(Px),k.scene?.(T);let O=mt("div",{class:"feedback hidden",id:"feedback"}),tt=mt("button",{class:"btn primary",id:"nextq",type:"button",disabled:!0,onclick:()=>A.next()},L===r.questions.length-1?"\u770B\u6210\u7EE9 \u25B6":"\u4E0B\u4E00\u9898 \u25B6"),it=(G,st)=>{O.className="feedback "+(G?"ok":"no"),O.innerHTML=st},ht=k.type||"choice",Ft,$t=null;if(ht==="choice"||ht==="judge"){let G=ht==="judge"?["\u5BF9","\u9519"]:k.options,st=ht==="judge"?k.answer?0:1:k.answer,gt=G.some(bt=>bt.length>6),j=G.map((bt,Pt)=>mt("button",{class:"opt"+(gt?" small":""),type:"button","data-i":Pt,html:ht==="judge"?Pt===0?"\u2713 \u5BF9":"\u2717 \u9519":K(bt)}));j.forEach((bt,Pt)=>bt.addEventListener("click",()=>{A.state.correct||(A.answer(Pt===st)?(j.forEach((Ot,Yt)=>{Ot.disabled=!0,Yt!==Pt&&Ot.classList.add("dim")}),bt.classList.add("right"),it(!0,`<b>\u7B54\u5BF9\u5566\uFF01</b> ${K(k.explain||"")}`),tt.disabled=!1):(bt.classList.add("wrong"),bt.disabled=!0,setTimeout(()=>bt.classList.add("dim"),350),it(!1,`<b>\u518D\u60F3\u60F3\uFF1A</b> ${K(k.hint||"\u6362\u4E00\u4E2A\u8BD5\u8BD5\u770B\u3002")}`)))})),Ft=mt("div",{class:"options"+(gt||G.length<=2?" one":""),id:"options"},j)}else{let G=k.inputs.map((gt,j)=>{let bt=mt("input",{class:"num-input",id:`ans-${j}`,type:"text",inputmode:"decimal",autocomplete:"off","aria-label":gt.label});return bt.addEventListener("input",()=>bt.classList.remove("wrong","right")),{input:bt,inp:gt}}),st=mt("button",{class:"btn primary",id:"submit",type:"button"},"\u786E\u5B9A");$t=()=>{if(A.state.correct)return;let gt=G.map(j=>nc(j.input.value));if(gt.some(Number.isNaN)){G.forEach(j=>j.input.classList.toggle("wrong",Number.isNaN(nc(j.input.value)))),it(!1,"<b>\u5148\u586B\u597D\u6570\u5B57\uFF1A</b> \u6BCF\u4E2A\u7A7A\u683C\u90FD\u8981\u586B\u4E00\u4E2A\u6570\u54E6\u3002");return}A.answer(gt.every((j,bt)=>Tu(j,G[bt].inp.answer)))?(G.forEach(j=>{j.input.classList.add("right"),j.input.disabled=!0}),st.disabled=!0,it(!0,`<b>\u7B54\u5BF9\u5566\uFF01</b> ${K(k.explain||"")}`),tt.disabled=!1):(G.forEach(j=>{j.input.classList.remove("wrong"),j.input.offsetWidth,j.input.classList.add("wrong")}),it(!1,`<b>\u518D\u60F3\u60F3\uFF1A</b> ${K(k.hint||"\u68C0\u67E5\u4E00\u4E0B\u7B97\u5F0F\u3002")}`))},st.addEventListener("click",$t),Ft=mt("div",{class:"fill"},G.map(({input:gt,inp:j})=>mt("div",{class:"fill-row"},mt("span",{html:K(j.label)}),gt,j.unit?mt("span",{class:"kicker"},j.unit):null)),mt("div",{class:"actions"},st))}h=mt("section",{class:"card",id:"card"},mt("div",{class:"kicker"},`\u5C0F\u7EC3\u4E60 \xB7 \u7B2C ${L+1} / ${r.questions.length} \u9898 `,mt("span",{html:ku(k.op)})),mt("p",{class:"q-text",id:"qtext",html:K(k.text)}),Ft,O,mt("div",{class:"card-nav"},mt("button",{class:"btn",type:"button",id:"back",onclick:()=>v(l.step,{instant:!0})},"\u25C0 \u56DE\u770B\u8BB2\u89E3"),tt)),h.addEventListener("keydown",G=>{G.key==="Enter"&&($t&&!A.state.correct?(G.preventDefault(),$t()):A.state.correct&&!tt.disabled&&(G.preventDefault(),A.next()))}),e.replaceChildren(h)}function b(){let L=r.letters||"abc",k=n.group("finale");L.split("").forEach((tt,it)=>{let ht=n.glyph(tt,1.1);ht.position.set((it-(L.length-1)/2)*1.7,1.3,0),ht.userData.phase=it*1.3,k.add(ht)});let O=0;n.tick((tt,it)=>{for(let ht of k.children)ht.position.y=1.3+Math.sin(it*2.2+ht.userData.phase)*.18,ht.rotation.y=Math.sin(it*1.3+ht.userData.phase)*.35;it>=O&&(n.burst(0,1.2,0,90),O=it+1.4)}),n.burst(0,1.2,0),n.setCamera(ms)}function P(L){l.mode="result",n.reset(),c.clear(),u=null,Y(),b();let k=r.questions.length,O=A.state.firstTry,[tt,it]=L===3?["\u592A\u5389\u5BB3\u4E86\uFF01",`${k} \u9898\u5168\u90E8\u4E00\u6B21\u7B54\u5BF9\uFF0C\u8FD9\u4E00\u8BFE\u4F60\u5B66\u4F1A\u5566\uFF01`]:L===2?["\u771F\u68D2\uFF01",`${k} \u9898\u91CC\u6709 ${O} \u9898\u4E00\u6B21\u7B54\u5BF9\u3002\u518D\u7EC3\u4E00\u6B21\uFF0C\u51B2 3 \u9897\u661F\uFF01`]:["\u5B8C\u6210\u5566\uFF01","\u8FD9\u5957\u9898\u505A\u5B8C\u4E86\u3002\u518D\u7EC3\u4E00\u6B21\uFF0C\u4F60\u4F1A\u505A\u5F97\u66F4\u597D\u3002"],ht=Ks[Ks.indexOf(r.id)+1];h=mt("section",{class:"card",id:"card"},mt("div",{class:"result"},mt("div",{class:"kicker"},`\u7B2C ${r.num} \u8BFE \xB7 \u5C0F\u7EC3\u4E60\u6210\u7EE9`),mt("div",{class:"big-stars",html:`${"\u2605".repeat(L)}<span class="off">${"\u2605".repeat(3-L)}</span>`}),mt("h2",{},tt),mt("p",{},it)),mt("div",{class:"actions"},mt("button",{class:"btn",type:"button",id:"retry",onclick:()=>I(0)},"\u{1F501} \u518D\u7EC3\u4E00\u6B21"),mt("button",{class:"btn",type:"button",id:"review",onclick:()=>v(0)},"\u25C0 \u56DE\u770B\u8BB2\u89E3")),mt("div",{class:"card-nav"},null,ht?mt("a",{class:"btn primary",id:"nextlesson",href:`${ht}.html`},"\u4E0B\u4E00\u8BFE \u25B6"):mt("a",{class:"btn primary",id:"nextlesson",href:"index.html"},"\u{1F393} \u56DE\u5230\u76EE\u5F55"))),e.replaceChildren(h)}function Y(){let L=Ks.indexOf(r.id),k=Ks[L-1],O=Ks[L+1];d=mt("button",{class:"btn small",id:"sound",type:"button",onclick:()=>{i.setEnabled(!i.state.enabled),i.play("click"),d.textContent=i.state.enabled?"\u{1F50A} \u58F0\u97F3":"\u{1F507} \u58F0\u97F3"}},i.state.enabled?"\u{1F50A} \u58F0\u97F3":"\u{1F507} \u58F0\u97F3"),t.replaceChildren(mt("a",{class:"btn small",href:"index.html",id:"home"},"\u{1F3E0} \u76EE\u5F55"),mt("div",{class:"brand"},mt("span",{},`\u7B2C ${r.num} \u8BFE`),mt("b",{html:K(r.title)})),mt("div",{class:"dots",id:"dots"},r.steps.map((tt,it)=>mt("span",{class:l.mode==="learn"?it<l.step?"done":it===l.step?"on":"":"done",title:`\u7B2C ${it+1} \u6B65\uFF1A${tt.title}`,onclick:()=>v(it)}))),mt("div",{class:"spacer"}),mt("div",{class:"nav"},k?mt("a",{class:"btn small",id:"prevlesson",href:`${k}.html`},"\u25C0 \u4E0A\u4E00\u8BFE"):null,O?mt("a",{class:"btn small",id:"nextlesson",href:`${O}.html`},"\u4E0B\u4E00\u8BFE \u25B6"):mt("a",{class:"btn small",id:"nextlesson",href:"index.html"},"\u56DE\u5230\u76EE\u5F55"),d))}function V(){let L=window.location.hash,k=/(?:^|[&#])quiz=(\d+)/.exec(L),O=/(?:^|[&#])step=(\d+)/.exec(L);k?(v(0,{instant:!0}),I(parseInt(k[1],10)-1,{instant:!0})):O?v(parseInt(O[1],10)-1,{instant:!0}):v(0)}function q(L){if(l.mode!=="quiz")return null;let k=r.questions[A.state.index],O=k.type||"choice";if(O==="input"){let tt=Array.isArray(L)?L:[L];k.inputs.forEach((it,ht)=>{document.getElementById(`ans-${ht}`).value=String(tt[ht])}),document.getElementById("submit").click()}else{let tt=L;O==="judge"&&(tt=typeof L=="number"?L:L?0:1);let it=e.querySelector(`#options .opt[data-i="${tt}"]`);it&&it.click()}return A.state.correct}return{page:r.id,lesson:r,start:V,state:()=>({page:r.id,step:l.step,steps:r.steps.length,mode:l.mode,values:{...o},quiz:{...A.state},total:r.questions.length,stars:s.stars(r.id),scene:n.stats(),formula:l.mode==="learn"&&u?[...u.children].map(L=>L.textContent):[],nextDisabled:document.getElementById("nextq")?document.getElementById("nextq").disabled:null,lastError:a.lastError}),goto:(L,k=!0)=>v(L,{instant:k}),next:D,prev:()=>v(l.step-1),set(L,k){let O=c.get(L);return!O||!O.input?!1:(O.input.value=k,O.paint(k),M(L,k),!0)},click:L=>{c.get(L)?.click?.()},startQuiz:(L=0,k=!0)=>I(L,{instant:k}),answer:q,nextQuestion:()=>A.next(),stage:n,store:s}}var hc=["a","+","b","x","\xD7","c","s","\u2212","v","n","\xF7","t"];function Wu({stage:n,topbar:t,panel:e,list:i,store:s,audio:r,debug:a}){let o=null;o=mt("button",{class:"btn small",id:"sound",type:"button",onclick:()=>{r.setEnabled(!r.state.enabled),r.play("click"),o.textContent=r.state.enabled?"\u{1F50A} \u58F0\u97F3":"\u{1F507} \u58F0\u97F3"}},r.state.enabled?"\u{1F50A} \u58F0\u97F3":"\u{1F507} \u58F0\u97F3"),t.replaceChildren(mt("div",{class:"brand"},mt("span",{},"Three.js \xB7 3D \u5C0F\u8BFE\u5802"),mt("b",{},"\u4E94\u5E74\u7EA7\u6570\u5B66")),mt("div",{class:"spacer"}),o);let l=n.group("letters");hc.forEach((g,x)=>{let m=/[a-z]/.test(g)?n.glyph(g,1):n.glyph(g,.8,Q.dark),p=(x+.5)/hc.length*Math.PI*2;m.userData.home=[Math.cos(p)*5.3,1.7+Math.sin(x*1.7)*.35,Math.sin(p)*3.4],m.position.set(...m.userData.home),m.userData.phase=x*.9,m.userData.boost=0,l.add(m)}),n.tick((g,x)=>{for(let m of l.children){let[p,T,M]=m.userData.home;m.userData.boost=Math.max(0,m.userData.boost-g*2.2),m.position.y=T+Math.sin(x*1.4+m.userData.phase)*.22+Math.sin(Math.min(1,m.userData.boost)*Math.PI)*.9,m.position.x=p,m.position.z=M,m.rotation.y=Math.sin(x*.7+m.userData.phase)*.5,m.rotation.x=Math.cos(x*.5+m.userData.phase)*.15}});let c=g=>{let x=l.children.find(m=>m.userData.glyph===g);x&&(x.userData.boost=1)};for(let g of l.children)g.userData.glyph=hc[l.children.indexOf(g)];n.setCamera({pos:[0,9.5,13.5],target:[0,1.3,0]});let h=i.map(g=>g.id),u=mt("p",{class:"home-total"}),d=()=>{u.innerHTML=`\u5DF2\u7ECF\u62FF\u5230 ${s.total(h)} / ${h.length*3} \u9897\u661F \xB7 \u62D6\u52A8\u53F3\u8FB9\u7684\u753B\u9762\u53EF\u4EE5\u8F6C\u52A8`},f=i.map(g=>mt("button",{class:"lesson-card",type:"button",style:`--c:${g.color}`,dataset:{href:`${g.id}.html`},onclick:()=>{r.play("click"),window.location.href=`${g.id}.html`},onmouseenter:()=>c(g.letters[0])},mt("span",{class:"num"},String(g.num)),mt("span",{},mt("div",{class:"name",html:K(g.title)}),mt("div",{class:"sub"},g.subtitle)),mt("span",{class:"stars",html:Aa(s.stars(g.id))})));return e.replaceChildren(mt("section",{class:"card home",id:"card"},mt("div",{class:"home-head"},mt("div",{class:"kicker"},"\u4E94\u5E74\u7EA7\u6570\u5B66 \xB7 \u7528\u5B57\u6BCD\u8868\u793A\u6570"),mt("h1",{},"\u7528\u5B57\u6BCD\u8868\u793A\u6570\u91CF\u5173\u7CFB"),mt("p",{},"5 \u8282 3D \u5C0F\u8BFE\uFF0C\u6BCF\u8BFE\u51E0\u5206\u949F\u3002\u5148\u62D6\u4E00\u62D6\u3001\u770B\u4E00\u770B\uFF0C\u518D\u505A\u51E0\u9053\u5C0F\u7EC3\u4E60\u3002")),mt("div",{class:"lesson-list"},f),u)),d(),{page:"home",start(){},refresh:d,state:()=>({page:"home",mode:"home",cards:f.length,stars:Object.fromEntries(h.map(g=>[g,s.stars(g)])),scene:n.stats(),lastError:a.lastError}),stage:n,store:s}}var xe=.56;function Ze(n,t,e,i,s={}){let{perRow:r=8,x:a=0,z:o=0,gap:l=xe,size:c=.5,instant:h=!1,make:u=null,y:d=null}=s,f=n.stage,g=f.group(t);return f.ensureCount(g,e,u||(()=>f.cube(i,c))),f.place(g,Se(ce(e,r,l,{y:d??c/2}),[a,0,o]),{instant:h}),g}function vt(n,t,e,i,s={}){return n.stage.label(t,{html:K(e),anchor:i,...s})}function zt(n,{pos:t,target:e},i=!1){i?n.stage.setCamera({pos:t,target:e}):n.stage.cameraTo({pos:t,target:e})}function Xu(n,t,e,i,s,r,a={}){let{perRow:o=8,x:l=0,z:c=0,gap:h=xe,size:u=.5,instant:d=!1}=a,f=n.stage,g=ce(e+i,o,h,{y:u/2}),x=f.group(t);f.ensureCount(x,e,()=>f.cube(s,u)),f.place(x,Se(g.slice(0,e),[l,0,c]),{instant:d});let m=null;return i>0&&(m=f.group(t+"b"),f.ensureCount(m,i,()=>f.cube(r,u)),f.place(m,Se(g.slice(e),[l,0,c]),{instant:d})),{g1:x,g2:m}}function _s(n,{keep:t,take:e,color:i,x:s=0,z:r=0,gap:a=xe,perRow:o=12,instant:l=!1,id:c="cubes"}){let h=n.stage,u=ce(t+e,o,a,{y:.25}),d=h.group(c);h.ensureCount(d,t,()=>h.cube(i)),h.place(d,Se(u.slice(0,t),[s,0,r]),{instant:l});let f=h.group(c+"away");return h.ensureCount(f,e,()=>h.cube(Q.gray)),h.place(f,Se(u.slice(t),[s,0,r]),{instant:l}),{keepG:d,awayG:f}}function uc(n,{x:t=0,z:e=0,parts:i,instant:s=!1,pitch:r=.12}){let a=n.stage,o=0;for(let l of i){let c=a.group(l.id);a.ensureCount(c,l.n,()=>a.slab(l.color)),a.place(c,Au(l.n,r,{x:t,z:e,y0:o}),{instant:s}),o+=l.n*r}return o}function dc(n,t,{x:e=0,z:i=0,h:s=1.3,color:r=Q.blue,hair:a=Q.dark}){let o=n.stage,l=o.group(t),c=s*.28,h=s-c,u=o.box(r,c*1.5,h,c);u.position.set(e,h/2,i);let d=o.ball(Q.skin,c);d.position.set(e,h+c/2,i);let f=o.ball(a,c);return f.userData.base.set(c*1.04,c*.6,c*1.04),f.scale.copy(f.userData.base),f.position.set(e,h+c*.66,i),l.add(u,d,f),l}function Je(n,t,e,i,s,r={}){let{gap:a=xe,x:o=0,z:l=0,instant:c=!1,size:h=.5,tile:u=!1}=r,d=n.stage,f=d.group(t);if(d.ensureCount(f,e*i,()=>u?d.tile(s):d.cube(s,h)),u){let g=a/1;for(let x of f.children)x.userData.base.set(g,1,g),x.scale.copy(x.userData.base)}return d.place(f,Se(_n(e,i,a,a,{y:u?.05:h/2}),[o,0,l]),{instant:c}),f}function Li(n,{total:t,plates:e,color:i,mode:s="done",make:r=null,plateColor:a=Q.white,plateR:o=.85,spacing:l=2,z:c=-.4,rest:h=0}){let u=n.stage,d=u.group("plates");u.ensureCount(d,e,()=>u.cyl(a,o,.08));let f=Array.from({length:e},(M,v)=>[(v-(e-1)/2)*l,.04,c]);u.place(d,f,{instant:!0});let g=.34,x=4,m=u.group("cubes");u.ensureCount(m,t+h,r||(()=>u.cube(i,.3)));let p=Se(ce(t+h,8,g,{y:.15}),[0,0,c+3.6]),T=[];for(let M=0;M<t;M++){let v=M%e,D=Math.floor(M/e),R=D%x,A=Math.floor(D/x)%x,I=Math.floor(D/(x*x));T.push([f[v][0]+(R-(x-1)/2)*g,.08+.15+I*.3,c+(A-(x-1)/2)*g])}for(let M=0;M<h;M++)T.push(p[t+M]);return s==="done"?u.place(m,T,{instant:!0}):(u.place(m,p,{instant:!0}),s==="animate"&&u.place(m,T,{dur:.5,stagger:.025})),{cubes:m,targets:T,platePos:f,source:p}}function xn(n,t,e,{y:i=.7,z:s=0,size:r=1,gap:a=1.25,x:o=0,instant:l=!1}={}){let c=n.stage,h=c.group(t),u=[...e.replace(/ /g,"")];c.ensureCount(h,u.length,f=>{let g=u[f];return/[a-zA-Z]/.test(g)?c.glyph(g,r):c.glyph(g,r,Q.dark)});let d=u.map((f,g)=>[o+(g-(u.length-1)/2)*a,i,s]);return c.place(h,d,{instant:l}),h}var fc=.12,Ix={pos:[0,5.8,12.8],target:[0,2.3,0]},qu=.72,Ca=3.6;function $u(n,t,e){Ze(n,"candies",t,Q.a,{perRow:6,size:qu,gap:.82,instant:e,make:()=>n.stage.ball(Q.a,qu)})}function ju(n,t){let e=n.values.a,i=uc(n,{x:-1.4,parts:[{id:"kidBar",n:e,color:Q.a}],instant:t,pitch:fc}),s=uc(n,{x:1.4,parts:[{id:"dadA",n:e,color:Q.a},{id:"dad30",n:30,color:Q.orange}],instant:t,pitch:fc});return{a:e,kidTop:i,dadTop:s,split:e*fc}}function Yu(n,t,e){let{stage:i}=n;dc(n,"kid",{x:-2.6,z:1,h:1.1,color:Q.pink}),dc(n,"dad",{x:3.4,z:1,h:1.9,color:Q.blue});let s=ju(n,t);return vt(n,"kidName","\u5C0F\u7EA2",[-2.6,1.12,1],{cls:"small"}),vt(n,"dadName","\u7238\u7238",[3.4,1.95,1],{cls:"small"}),i.label("kidLbl",{html:K(e.kid(s)),anchor:[-1.4,s.kidTop+.2,0],cls:"big tint",color:Q.a}),i.label("dadLbl",{html:K(e.dad(s)),anchor:[1.4,s.dadTop+.2,0],cls:"big"}),i.label("more",{html:"\u603B\u662F\u591A 30",anchor:[2,s.split+1.8,0],cls:"small tint",color:Q.orange,dx:58}),zt(n,Ix,t),s}function Zu(n,t){let e=ju(n,!1),{stage:i}=n;i.label("kidLbl",{html:K(t.kid(e)),anchor:[-1.4,e.kidTop+.2,0]}),i.label("dadLbl",{html:K(t.dad(e)),anchor:[1.4,e.dadTop+.2,0]}),i.label("more",{anchor:[2,e.split+1.8,0]})}function pc(n,t,e){let{stage:i}=n,s=n.values.a,r=i.group("cubes");i.ensureCount(r,3*s,()=>i.cube(Q.a));let a;if(t)a=ce(3*s,9,xe,{y:.25});else{a=[];for(let o=0;o<3;o++)a.push(...Se(ce(s,4,xe,{y:.25}),[(o-1)*Ca,0,0]))}i.place(r,a,{instant:e})}function Ju(n,t,e){let{stage:i}=n;for(let s=0;s<3;s++){let r="a"+s;i.label(r,{html:K("a"),anchor:[(s-1)*Ca,.85,0],cls:"tint",color:Q.a}),t?i.hideLabel(r):i.showLabel(r)}i.label("three",{html:K("3a"),anchor:[0,1.5,0],cls:"big tint",color:Q.a,hidden:!t}),t&&e&&i.setLabel("three",K("3a"));for(let s of i.group("plus").children)t?i.shrink(s):i.popIn(s)}function Ku(n,t){let{stage:e}=n,i=n.values.a;Je(n,"tiles",i,i,Q.a,{gap:1,tile:!0,instant:t});let s=i/2;e.label("top",{html:K("a"),anchor:[0,.3,-s-.55],cls:"tint",color:Q.a}),e.label("left",{html:K("a"),anchor:[-s-.6,.3,0],cls:"tint",color:Q.a}),e.label("area",{html:K("a\xB2"),anchor:[s+.9,.4,s+.4],cls:"big tint",color:Q.a})}var Qu={id:"lesson1",num:1,title:"\u5B57\u6BCD\u662F\u4E2A\u9B54\u6CD5\u76D2",subtitle:"\u7528\u5B57\u6BCD\u8868\u793A\u6570",color:Q.a,letters:"a",steps:[{title:"a \u662F\u4E2A\u9B54\u6CD5\u76D2",text:"\u76D2\u5B50\u91CC\u7684\u7CD6\u679C\u8FD8\u4E0D\u77E5\u9053\u6709\u51E0\u9897\u3002\u6CA1\u5173\u7CFB\uFF0C\u7528\u4E00\u4E2A\u5B57\u6BCD **a** \u6765\u8868\u793A\u5B83\uFF1Aa \u53EF\u4EE5\u662F 1\u30012\u30013\u2026\u2026\u4EFB\u4F55\u4E00\u4E2A\u6570\u3002",tip:"\u62D6\u4E00\u62D6\u6ED1\u5757\uFF0C\u770B\u770B a \u80FD\u53D8\u6210\u54EA\u4E9B\u6570\u3002",formula:n=>`${n.a} \u9897\u7CD6\uFF0C\u53EF\u4EE5\u8BF4\u6210\uFF1Aa \u9897\u7CD6`,controls:[{type:"slider",id:"a",label:"a",name:"a \u7B49\u4E8E\u51E0",min:1,max:12,value:3,color:"a"}],enter(n,{instant:t}){let{stage:e}=n;$u(n,n.values.a,t),e.label("a",{html:K("a"),anchor:[0,2,0],cls:"big tint",color:Q.a}),e.label("now",{html:K(`a = ${n.values.a}`),anchor:[0,1.35,0],cls:"ghost"}),zt(n,{pos:[0,5.4,7],target:[0,.5,0]},t)},change(n,t,e){$u(n,e,!1),n.stage.setLabel("now",K(`a = ${e}`),{pop:!1})}},{title:"\u7238\u7238\u6BD4\u5C0F\u7EA2\u5927 30 \u5C81",text:"\u5C0F\u7EA2\u4ECA\u5E74 a \u5C81\uFF0C\u7238\u7238\u6BD4\u5C0F\u7EA2\u5927 30 \u5C81\u3002\u7238\u7238\u7684\u5E74\u9F84\u4E0D\u7528\u5355\u72EC\u53BB\u731C\u2014\u2014\u5B83\u603B\u662F **a + 30** \u5C81\u3002",tip:"\u62D6\u52A8 a\uFF1A\u4E24\u6839\u67F1\u5B50\u4E00\u8D77\u957F\u9AD8\uFF0C\u6A59\u8272\u7684\u201C30\u201D\u5374\u4E00\u76F4\u4E0D\u53D8\u3002",formula:n=>[{text:"\u7238\u7238\u7684\u5E74\u9F84\uFF1Aa + 30\uFF08\u5C81\uFF09"},{small:!0,text:`a = ${n.a} \u65F6\uFF0C\u7238\u7238 ${n.a} + 30 = ${n.a+30} \u5C81`}],controls:[{type:"slider",id:"a",label:"a",name:"\u5C0F\u7EA2\u7684\u5E74\u9F84 a",min:1,max:12,value:9,color:"a"}],enter(n,{instant:t}){Yu(n,t,{kid:()=>"a",dad:()=>"a + 30"})},change(n){Zu(n,{kid:()=>"a",dad:()=>"a + 30"})}},{title:"\u628A\u6570\u4EE3\u8FDB\u53BB\u7B97\u4E00\u7B97",text:"\u77E5\u9053 a \u662F\u51E0\uFF0C\u5C31\u628A\u5B83**\u4EE3\u8FDB\u53BB**\uFF1Aa + 30 = 11 + 30 = 41\u3002a \u6362\u4E00\u4E2A\u6570\uFF0C\u7238\u7238\u7684\u5E74\u9F84\u4E5F\u8DDF\u7740\u53D8\u3002",tip:"\u62D6\u52A8 a\uFF0C\u5148\u81EA\u5DF1\u7B97\u4E00\u7B97\u7238\u7238\u591A\u5C11\u5C81\uFF0C\u518D\u770B\u67F1\u5B50\u4E0A\u7684\u7B54\u6848\u3002",formula:n=>`a + 30 = ${n.a} + 30 = ${n.a+30}\uFF08\u5C81\uFF09`,controls:[{type:"slider",id:"a",label:"a",name:"\u5C0F\u7EA2\u7684\u5E74\u9F84 a",min:1,max:12,value:11,color:"a"}],enter(n,{instant:t}){Yu(n,t,{kid:e=>`a = ${e.a}`,dad:e=>`a + 30 = ${e.a} + 30 = ${e.a+30}`})},change(n){Zu(n,{kid:t=>`a = ${t.a}`,dad:t=>`a + 30 = ${t.a} + 30 = ${t.a+30}`})}},{title:"a \xD7 3 \u53EF\u4EE5\u5199\u6210 3a",text:"\u4E09\u5806\u7CD6\u679C\uFF0C\u6BCF\u5806 a \u9897\uFF0C\u5408\u8D77\u6765\u662F a + a + a\uFF0C\u4E5F\u5C31\u662F a \xD7 3\u3002\u5B57\u6BCD\u548C\u6570\u76F8\u4E58\uFF0C\u4E58\u53F7\u53EF\u4EE5\u7701\u7565\uFF0C\u5199\u6210 **3a**\u2014\u2014\u6570\u5B57\u8981\u5199\u5728\u5B57\u6BCD\u524D\u9762\u3002",tip:"\u70B9\u201C\u5408\u8D77\u6765\u201D\uFF0C\u4E09\u5806\u53D8\u4E00\u5806\uFF1B\u518D\u70B9\u201C\u5206\u5F00\u201D\u53D8\u56DE\u53BB\u3002",formula:n=>[{text:"a \xD7 3 = 3 \xB7 a = 3a"},{small:!0,text:`\u73B0\u5728\uFF1A3 \xD7 ${n.a} = ${3*n.a} \u9897`}],controls:[{type:"slider",id:"a",label:"a",name:"\u6BCF\u5806\u7684\u7CD6\u679C\u6570 a",min:1,max:8,value:4,color:"a"},{type:"button",id:"act",label:"\u5408\u8D77\u6765 \u25B6",primary:!0}],enter(n,{instant:t}){let{stage:e}=n,i=e.group("plus");for(let s of[-Ca/2,Ca/2]){let r=e.glyph("+",.8,Q.dark,!0);r.position.set(s,.5,0),i.add(r)}n.local.merged=!1,pc(n,!1,t),Ju(n,!1,!1),zt(n,{pos:[0,7.4,12.6],target:[0,.5,0]},t)},change(n){pc(n,n.local.merged,!1)},click(n){let{stage:t}=n;n.local.merged=!n.local.merged,pc(n,n.local.merged,!1),Ju(n,n.local.merged,!0),n.setButton("act",{label:n.local.merged?"\u25C0 \u5206\u5F00":"\u5408\u8D77\u6765 \u25B6"}),n.local.merged&&t.burst(0,1.2,0,60)}},{title:"a \xD7 a \u5199\u6210 a\xB2",text:"a \xD7 a \u53EF\u4EE5\u5199\u6210 **a\xB2**\uFF0C\u8BFB\u4F5C\u201Ca \u7684\u5E73\u65B9\u201D\u3002\u5B83\u5C31\u662F\u8FB9\u957F\u4E3A a \u7684\u6B63\u65B9\u5F62\u7684\u9762\u79EF\u2014\u2014\u6570\u4E00\u6570\uFF0C\u6B63\u597D\u6709 a \xD7 a \u4E2A\u5C0F\u683C\u5B50\u3002",tip:"\u62D6\u52A8 a\uFF0C\u6570\u4E00\u6570\u683C\u5B50\u6709\u591A\u5C11\u4E2A\u3002",formula:n=>[{text:"a \xD7 a = a\xB2"},{small:!0,text:`a = ${n.a}\uFF1A${n.a} \xD7 ${n.a} = ${n.a*n.a} \u4E2A\u683C\u5B50`},{small:!0,text:"\u53E6\u5916\uFF1A1 \xD7 a \u5C31\u5199 a"}],controls:[{type:"slider",id:"a",label:"a",name:"\u6B63\u65B9\u5F62\u7684\u8FB9\u957F a",min:1,max:8,value:5,color:"a"}],enter(n,{instant:t}){Ku(n,t),zt(n,{pos:[0,9.4,9.4],target:[0,0,0]},t)},change(n){Ku(n,!1)}}],questions:[{op:"+",type:"choice",text:"\u5C0F\u660E\u6709 n \u5F20\u8D34\u7EB8\uFF0C\u5C0F\u7EA2\u6BD4\u4ED6\u591A 5 \u5F20\u3002\u5C0F\u7EA2\u6709\uFF08 \uFF09\u5F20\u8D34\u7EB8\u3002",options:["n + 5","5n","n \u2212 5","5 \u2212 n"],answer:0,hint:"\u201C\u6BD4\u4ED6\u591A 5 \u5F20\u201D\u5C31\u662F\u5728 n \u7684\u57FA\u7840\u4E0A\u518D\u52A0 5\uFF0C\u7528\u52A0\u6CD5\u3002",explain:"\u5C0F\u7EA2\u7684\u8D34\u7EB8 = \u5C0F\u660E\u7684 n \u5F20 + \u591A\u51FA\u6765\u7684 5 \u5F20\uFF0C\u5199\u4F5C n + 5\u3002",scene(n){Xu(n,"p",4,5,Q.n,Q.orange,{perRow:9}),vt(n,"p","n",[-1.4,1,0],{cls:"tint",color:Q.n}),vt(n,"q","?",[1.12,1,0],{cls:"tint",color:Q.orange})},reveal(n){n.reveal("q","n + 5",{color:Q.n})}},{op:"\u2212",type:"choice",text:"\u4E00\u672C\u4E66\u6709 m \u9875\uFF0C\u5DF2\u7ECF\u770B\u4E86 20 \u9875\uFF0C\u8FD8\u5269\uFF08 \uFF09\u9875\u6CA1\u770B\u3002",options:["20 \u2212 m","m \u2212 20","m + 20","20m"],answer:1,hint:"\u4ECE\u603B\u6570 m \u9875\u91CC\u53BB\u6389\u770B\u8FC7\u7684 20 \u9875\uFF0C\u7528\u51CF\u6CD5\uFF1B\u662F m \u2212 20\uFF0C\u4E0D\u662F 20 \u2212 m\u3002",explain:"\u5269\u4E0B\u7684\u9875\u6570 = \u603B\u9875\u6570 m \u2212 \u770B\u8FC7\u7684 20 \u9875 = m \u2212 20\u3002",scene(n){_s(n,{keep:20,take:20,color:Q.m,perRow:10}),vt(n,"all","m",[0,1.65,0],{cls:"tint",color:Q.m}),vt(n,"q","?",[0,1.05,-.56],{cls:"tint",color:Q.m}),vt(n,"read","\u770B\u4E86 20",[0,1.05,.56],{cls:"small tint",color:Q.gray})},reveal(n){n.reveal("q","m \u2212 20",{color:Q.m})}},{op:"\xD7",type:"choice",text:"\u4E00\u652F\u94C5\u7B14 a \u5143\uFF0C\u4E70 4 \u652F\u4E00\u5171\u8981\uFF08 \uFF09\u5143\u3002",options:["a4","4 + a","4a","4 \u2212 a"],answer:2,hint:"4 \u652F\u5C31\u662F 4 \u4E2A a \u5143\uFF1Aa \xD7 4\u3002\u7701\u7565\u4E58\u53F7\u65F6\uFF0C\u6570\u5B57\u8981\u5199\u5728\u5B57\u6BCD\u524D\u9762\u3002",explain:"a \xD7 4 = 4a\u3002\u201C4 + a\u201D \u53EA\u4E70\u4E86\u4E00\u652F\u591A\u4E00\u70B9\uFF0C\u201Ca4\u201D \u7684\u5199\u6CD5\u4E0D\u5BF9\u3002",scene(n){let{stage:t}=n,e=t.group("pencils"),i=[];for(let s=0;s<4;s++)i.push(...Se(ce(3,3,xe,{y:.25}),[(s-1.5)*2.6,0,0]));t.ensureCount(e,12,()=>t.cube(Q.a)),t.place(e,i);for(let s=0;s<4;s++)vt(n,"a"+s,"a",[(s-1.5)*2.6,1,0],{cls:"tint",color:Q.a});vt(n,"ans","?",[0,2,0],{cls:"big tint",color:Q.a})},reveal(n){n.reveal("ans","4a",{color:Q.a})}},{op:"\xF7",type:"choice",text:"\u628A 12 \u4E2A\u82F9\u679C\u5E73\u5747\u5206\u7ED9 x \u4E2A\u5C0F\u670B\u53CB\uFF0C\u6BCF\u4EBA\u5206\u5230\uFF08 \uFF09\u4E2A\u3002",options:["12x","x \xF7 12","12 \u2212 x","12 \xF7 x"],answer:3,hint:"\u201C\u5E73\u5747\u5206\u201D\u8981\u7528\u9664\u6CD5\uFF1A\u603B\u6570 \xF7 \u4EFD\u6570 = \u6BCF\u4EFD\u3002\u9664\u53F7\u4E0D\u80FD\u7701\u7565\u3002",explain:"\u6BCF\u4EBA\u5206\u5230\u7684\u4E2A\u6570 = \u82F9\u679C\u603B\u6570 12 \xF7 \u4EBA\u6570 x = 12 \xF7 x\u3002",scene(n){Li(n,{total:12,plates:3,color:Q.red,mode:"animate",make:()=>n.stage.ball(Q.red,.3)}),vt(n,"ans","?",[0,1.4,-.4],{cls:"big tint",color:Q.red})},reveal(n){n.reveal("ans","12 \xF7 x",{color:Q.red})}},{op:"\xD7",type:"judge",text:"b \xD7 1 \u53EF\u4EE5\u5199\u4F5C b\u3002",answer:!0,hint:"\u60F3\u4E00\u60F3\uFF1A1 \u548C\u5B57\u6BCD\u76F8\u4E58\u65F6\uFF0C1 \u53EF\u4EE5\u7701\u7565\u4E0D\u5199\u5417\uFF1F",explain:"\u5BF9\u7684\uFF011 \xD7 b \u548C b \xD7 1 \u90FD\u5199\u4F5C b\uFF0C\u56E0\u4E3A b \u4E58 1 \u8FD8\u7B49\u4E8E b \u672C\u8EAB\u3002",scene(n){xn(n,"expr","b \xD7 1"),vt(n,"ans","?",[0,1.9,0],{cls:"big tint",color:Q.b})},reveal(n){n.reveal("ans","b",{color:Q.b})}},{op:"\xD7",type:"input",text:"\u5F53 a = 6 \u65F6\uFF0C\u7B97\u4E00\u7B97\u4E0B\u9762\u4E24\u4E2A\u5F0F\u5B50\u7684\u7ED3\u679C\u3002",inputs:[{label:"2a =",answer:12},{label:"a\xB2 =",answer:36}],hint:"2a \u662F 2 \u4E2A a \u76F8\u52A0\uFF1Ba\xB2 \u662F a \xD7 a\u3002",explain:"2a = 2 \xD7 6 = 12\uFF1Ba\xB2 = 6 \xD7 6 = 36\u3002",scene(n){Ze(n,"six",6,Q.a,{perRow:3,x:-3.6,z:.6}),vt(n,"sixLbl","a = 6",[-3.6,1.5,.6],{cls:"big tint",color:Q.a}),zt(n,{pos:[0,8.4,11],target:[0,.3,0]},!0)},reveal(n){let{stage:t}=n,e=t.group("two");t.ensureCount(e,12,()=>t.cube(Q.a,.4)),t.place(e,ce(12,6,.46,{y:.2}).map(s=>[s[0]+2.4,s[1],s[2]-2]));let i=t.group("sq");t.ensureCount(i,36,()=>t.cube(Q.a,.34)),t.place(i,_n(6,6,.4,.4,{y:.17}).map(s=>[s[0]+2.4,s[1],s[2]+2])),vt(n,"twoLbl","2a = 12",[2.4,1,-2],{cls:"tint",color:Q.a}),vt(n,"sqLbl","a\xB2 = 36",[2.4,1,2],{cls:"tint",color:Q.a})}},{op:"\xD7",type:"judge",text:"a \xD7 7 \u53EF\u4EE5\u5199\u4F5C a7\u3002",answer:!1,hint:"\u7701\u7565\u4E58\u53F7\u65F6\uFF0C\u6570\u5B57\u548C\u5B57\u6BCD\u8C01\u5199\u5728\u524D\u9762\uFF1F",explain:"\u4E0D\u5BF9\u3002\u6570\u5B57\u8981\u5199\u5728\u5B57\u6BCD\u524D\u9762\uFF0C\u5E94\u8BE5\u5199\u4F5C 7a\u3002",scene(n){xn(n,"expr","a \xD7 7"),vt(n,"ans","?",[0,1.9,0],{cls:"big tint",color:Q.a})},reveal(n){n.reveal("ans","7a",{color:Q.a})}}]};var{a:he,b:we,c:tr}=Q;function mc(n,t,e){let{stage:i}=n,{a:s,b:r}=n.values,a=i.group("cubes");i.ensureCount(a,s+r,()=>i.cube(he)),a.children.forEach((l,c)=>i.setColor(l,c<s?he:we));let o=t?ce(s+r,9,xe,{y:.25}):[...Se(ce(s,4,xe,{y:.25}),[-3.2,0,0]),...Se(ce(r,4,xe,{y:.25}),[3.2,0,0])];i.place(a,o,{instant:e})}function gc(n,t,e){let{stage:i}=n;i.label("la",{html:K("a"),anchor:[-3.2,1,0],cls:"tint",color:he,hidden:t}),i.label("lb",{html:K("b"),anchor:[3.2,1,0],cls:"tint",color:we,hidden:t}),i.label("sum",{html:K("a + b"),anchor:[0,1.5,0],cls:"big",hidden:!t}),t&&e&&i.setLabel("sum",K("a + b"));for(let s of i.group("plus").children)t?i.shrink(s):i.popIn(s)}function nd(n){let{stage:t}=n;t.group("cubesaway").children.forEach((e,i)=>{t.move(e,e.position.x+1.5,4.2+i%3*.3,-3.5,{dur:.8,delay:i*.05,ease:gn}),t.shrink(e,{dur:.45,delay:.45+i*.05})})}function _c(n,t){let{stage:e}=n,{a:i,b:s}=n.values;if(_s(n,{keep:i-s,take:s,color:he,perRow:12,instant:t}),!t)for(let r of e.group("cubesaway").children)e.popIn(r);e.label("la",{html:K("a"),anchor:[0,1,0],cls:"tint",color:he}),e.showLabel("la"),e.label("gray",{html:K("\u7070\u8272\u7684\u662F\u8981\u62FF\u8D70\u7684 b \u4E2A"),anchor:[0,.85,1],cls:"small"}),e.showLabel("gray"),e.hideLabel("diff"),e.hideLabel("took")}function Lx(n){let{stage:t}=n,{b:e}=n.values;nd(n),t.place(t.group("cubes"),ce(t.group("cubes").children.length,12,xe,{y:.25}),{dur:.6}),t.hideLabel("la"),t.hideLabel("gray"),t.label("diff",{html:K("a \u2212 b"),anchor:[0,1.2,0],cls:"big tint",color:he}),t.setLabel("diff",K("a \u2212 b")),t.label("took",{html:K(`\u62FF\u8D70\u4E86 ${e} \u4E2A`),anchor:[3.6,3.7,-3.2],cls:"small"})}function td(n,t){let{stage:e}=n,{a:i,b:s}=n.values;Je(n,"grid",s,i,he,{instant:t,gap:.7});let r=(i-1)/2*.7+.62;for(let a=0;a<8;a++){let o="row"+a;a<s?(e.label(o,{html:K("a"),anchor:[r,.5,(a-(s-1)/2)*.7],cls:"small tint",color:he}),e.showLabel(o)):e.hideLabel(o)}e.label("rows",{html:K("b \u884C"),anchor:[-r,.5,0],cls:"small tint",color:we,dx:-46}),e.label("prod",{html:K("ab"),anchor:[0,1.5,-((s-1)/2)*.7-.3],cls:"big tint",color:tr})}function Dx(n){let t=n.a%n.b;return t===0?`\u73B0\u5728\uFF1A${n.a} \xF7 ${n.b} = ${Ta(n.a/n.b)} \u4E2A`:`\u73B0\u5728\uFF1A\u6BCF\u76D8 ${Math.floor(n.a/n.b)} \u4E2A\uFF0C\u8FD8\u5269 ${t} \u4E2A\u5206\u4E0D\u5B8C`}function xc(n,t,e){let{stage:i}=n,{a:s,b:r}=n.values,a=s%r;Li(n,{total:s-a,plates:r,color:he,rest:a,mode:t?e?"done":"animate":"source"}),i.label("ans",{html:K(t?"a \xF7 b":"a \u4E2A\u65B9\u5757"),anchor:t?[0,1.5,-.4]:[0,1,3.2],cls:"big tint",color:he}),i.label("rest",{html:a?`\u8FD8\u5269 ${a} \u4E2A\uFF0C\u5206\u4E0D\u5B8C`:"",anchor:[0,.9,3.2],cls:"small tint",color:we,hidden:!(t&&a>0)}),zt(n,{pos:[0,6+r*.8,6.5+r*1],target:[0,.3,.8]},e)}function ed(n,t){let{stage:e}=n,{a:i,b:s}=n.values;Ze(n,"pa",i,he,{perRow:6,x:-2,instant:t}),Ze(n,"pb",s,we,{perRow:6,x:2,instant:t}),e.label("la",{html:K("a"),anchor:[-2,1,0],cls:"tint",color:he}),e.label("lb",{html:K("b"),anchor:[2,1,0],cls:"tint",color:we}),[[`a + b = ${i+s}`,[-2.8,3.6,-1.6],he],[`a \u2212 b = ${i-s}`,[2.8,3.6,-1.6],he],[`ab = ${i*s}`,[-2.8,2.4,-1.6],tr],[`a \xF7 b = ${Ta(i/s)}`,[2.8,2.4,-1.6],tr]].forEach(([a,o,l],c)=>e.label("r"+c,{html:K(a),anchor:o,cls:"big tint",color:l}))}var js=(n,t,e)=>({type:"slider",id:"a",label:"a",name:e,min:1,max:t,value:n,color:"a"}),Qs=(n,t,e)=>({type:"slider",id:"b",label:"b",name:e,min:1,max:t,value:n,color:"b"}),yc=(n,t)=>({type:"button",id:n,label:t,primary:!0}),id={id:"lesson2",num:2,title:"\u52A0\u51CF\u4E58\u9664\u56DB\u5144\u5F1F",subtitle:"\u7528\u5B57\u6BCD\u5199\u7B97\u5F0F",color:we,letters:"ab",steps:[{title:"\u52A0\u6CD5\uFF1Aa + b",text:"\u5DE6\u8FB9\u6709 a \u4E2A\u65B9\u5757\uFF0C\u53F3\u8FB9\u6709 b \u4E2A\u65B9\u5757\u3002\u5408\u8D77\u6765\u4E00\u5171\u6709\u591A\u5C11\u4E2A\uFF1F\u2014\u2014**a + b** \u4E2A\u3002\u52A0\u6CD5\u8868\u793A\u201C\u5408\u8D77\u6765\u3001\u4E00\u5171\u6709\u591A\u5C11\u201D\uFF0C\u4E5F\u53EF\u4EE5\u8868\u793A\u201C\u6BD4 a \u591A b\u201D\u3002",tip:"\u70B9\u201C\u5408\u8D77\u6765\u201D\uFF0C\u4E24\u5806\u53D8\u4E00\u5806\uFF1B\u62D6\u52A8 a \u548C b \u8BD5\u8BD5\u3002",formula:n=>[{text:"a + b"},{small:!0,text:`\u73B0\u5728\uFF1A${n.a} + ${n.b} = ${n.a+n.b} \u4E2A`}],controls:[js(3,8,"\u5DE6\u8FB9\u7684\u65B9\u5757\u6570 a"),Qs(2,8,"\u53F3\u8FB9\u7684\u65B9\u5757\u6570 b"),yc("act","\u5408\u8D77\u6765 \u25B6")],enter(n,{instant:t}){let e=n.stage.group("plus"),i=n.stage.glyph("+",.8,Q.dark,!0);i.position.set(0,.5,0),e.add(i),n.local.merged=!1,mc(n,!1,t),gc(n,!1,!1),zt(n,{pos:[0,6.6,11],target:[0,.6,0]},t)},change(n){n.local.merged=!1,n.setButton("act",{label:"\u5408\u8D77\u6765 \u25B6"}),mc(n,!1,!1),gc(n,!1,!1)},click(n){n.local.merged=!n.local.merged,mc(n,n.local.merged,!1),gc(n,n.local.merged,!0),n.setButton("act",{label:n.local.merged?"\u25C0 \u5206\u5F00":"\u5408\u8D77\u6765 \u25B6"})}},{title:"\u51CF\u6CD5\uFF1Aa \u2212 b",text:"\u4E00\u6392\u6709 a \u4E2A\u65B9\u5757\uFF0C\u62FF\u8D70 b \u4E2A\uFF0C\u8FD8\u5269\u591A\u5C11\u4E2A\uFF1F\u2014\u2014**a \u2212 b** \u4E2A\u3002\u51CF\u6CD5\u8868\u793A\u201C\u62FF\u8D70\u540E\u8FD8\u5269\u591A\u5C11\u201D\uFF0C\u4E5F\u53EF\u4EE5\u8868\u793A\u201C\u6BD4 a \u5C11 b\u201D\u3002",tip:"\u62D6\u52A8 a \u548C b\uFF0C\u518D\u70B9\u201C\u62FF\u8D70\u201D\uFF0C\u770B\u7070\u8272\u7684\u65B9\u5757\u98DE\u8D70\u3002",formula:n=>[{text:"a \u2212 b"},{small:!0,text:`\u73B0\u5728\uFF1A${n.a} \u2212 ${n.b} = ${n.a-n.b} \u4E2A`}],controls:[js(7,12,"\u4E00\u5171\u6709\u51E0\u4E2A a"),Qs(3,12,"\u62FF\u8D70\u51E0\u4E2A b"),yc("act","\u62FF\u8D70 \u25B6")],enter(n,{instant:t}){n.setLimit("b",n.values.a),n.local.taken=!1,_c(n,t),zt(n,{pos:[0,6.4,10.8],target:[0,.9,0]},t)},change(n){n.setLimit("b",n.values.a),n.values.b>n.values.a&&n.setSlider("b",n.values.a),n.local.taken=!1,n.setButton("act",{label:"\u62FF\u8D70 \u25B6"}),_c(n,!1)},click(n){n.local.taken=!n.local.taken,n.local.taken?(Lx(n),n.setButton("act",{label:"\u25C0 \u653E\u56DE\u53BB"})):(n.setButton("act",{label:"\u62FF\u8D70 \u25B6"}),_c(n,!1))}},{title:"\u4E58\u6CD5\uFF1Aa \xD7 b = ab",text:"\u6BCF\u884C\u6446 a \u4E2A\u65B9\u5757\uFF0C\u6446 b \u884C\uFF1A\u4E00\u5171\u662F b \u4E2A a \u76F8\u52A0\uFF0C\u5199\u6210 **a \xD7 b**\u3002\u5B57\u6BCD\u548C\u5B57\u6BCD\u76F8\u4E58\uFF0C\u4E58\u53F7\u4E5F\u53EF\u4EE5\u7701\u7565\uFF0C\u5199\u6210 **ab**\u3002",tip:"\u62D6\u52A8 a \u548C b\uFF0C\u6570\u4E00\u6570\u4E00\u5171\u591A\u5C11\u4E2A\u3002",formula:n=>[{text:"a \xD7 b = a \xB7 b = ab"},{small:!0,text:`\u73B0\u5728\uFF1A${n.a} \xD7 ${n.b} = ${n.a*n.b} \u4E2A`}],controls:[js(4,8,"\u6BCF\u884C\u51E0\u4E2A a"),Qs(3,6,"\u6446\u51E0\u884C b")],enter(n,{instant:t}){td(n,t),zt(n,{pos:[0,8.6,9.2],target:[0,.2,0]},t)},change(n){td(n,!1)}},{title:"\u9664\u6CD5\uFF1Aa \xF7 b",text:"\u628A a \u4E2A\u65B9\u5757\u5E73\u5747\u5206\u5230 b \u4E2A\u76D8\u5B50\u91CC\uFF0C\u6BCF\u4E2A\u76D8\u5B50\u5206\u5230\u591A\u5C11\u4E2A\uFF1F\u2014\u2014**a \xF7 b** \u4E2A\u3002\u9664\u6CD5\u8868\u793A\u201C\u5E73\u5747\u5206\uFF0C\u6BCF\u4EFD\u662F\u591A\u5C11\u201D\u3002**\u9664\u53F7\u4E0D\u80FD\u7701\u7565\uFF01**",tip:"\u70B9\u201C\u5E73\u5747\u5206\u201D\uFF0C\u770B\u65B9\u5757\u4E00\u4E2A\u4E2A\u98DE\u5230\u76D8\u5B50\u91CC\u3002\u5206\u4E0D\u5B8C\u4F1A\u5269\u4E0B\u51E0\u4E2A\uFF1F",formula:n=>[{text:"a \xF7 b"},{small:!0,text:Dx(n)}],controls:[js(12,24,"\u4E00\u5171\u51E0\u4E2A a"),Qs(3,6,"\u51E0\u4E2A\u76D8\u5B50 b"),yc("act","\u5E73\u5747\u5206 \u25B6")],enter(n,{instant:t}){n.local.shared=!1,xc(n,!1,t)},change(n){n.local.shared=!1,n.setButton("act",{label:"\u5E73\u5747\u5206 \u25B6"}),xc(n,!1,!1)},click(n){n.local.shared=!n.local.shared,n.setButton("act",{label:n.local.shared?"\u25C0 \u6536\u56DE\u6765":"\u5E73\u5747\u5206 \u25B6"}),xc(n,n.local.shared,!1)}},{title:"\u6C42\u503C\u673A\uFF1A\u4E00\u4E2A\u5F0F\u5B50\u7BA1\u6240\u6709\u60C5\u51B5",text:"\u7ED9 a \u548C b \u6362\u4E0D\u540C\u7684\u6570\uFF0C\u56DB\u4E2A\u7B97\u5F0F\u7684\u7ED3\u679C\u90FD\u8DDF\u7740\u53D8\u3002\u8FD9\u5C31\u662F\u7528\u5B57\u6BCD\u8868\u793A\u6570\u7684\u5389\u5BB3\u4E4B\u5904\uFF1A**\u4E00\u4E2A\u5F0F\u5B50\uFF0C\u7BA1\u6240\u6709\u7684\u60C5\u51B5**\u3002",tip:"\u62D6\u52A8 a \u548C b\uFF0C\u770B\u56DB\u4E2A\u7ED3\u679C\u600E\u4E48\u4E00\u8D77\u53D8\u3002",formula:n=>[{small:!0,text:`a + b = ${n.a+n.b}\u3000\u3000a \u2212 b = ${n.a-n.b}`},{small:!0,text:`ab = ${n.a*n.b}\u3000\u3000a \xF7 b = ${Ta(n.a/n.b)}`}],controls:[js(8,12,"a \u7B49\u4E8E\u51E0"),Qs(2,6,"b \u7B49\u4E8E\u51E0")],enter(n,{instant:t}){ed(n,t),zt(n,{pos:[0,5.4,11],target:[0,1.8,0]},t)},change(n){ed(n,!1)}}],questions:[{op:"+",type:"choice",text:"\u679C\u56ED\u91CC\u6709 a \u68F5\u82F9\u679C\u6811\u548C b \u68F5\u68A8\u6811\uFF0C\u4E00\u5171\u6709\uFF08 \uFF09\u68F5\u6811\u3002",options:["a + b","ab","a \u2212 b","b \u2212 a"],answer:0,hint:"\u4E24\u79CD\u6811\u5408\u5728\u4E00\u8D77\u6570\uFF0C\u7528\u52A0\u6CD5\u3002",explain:"\u4E00\u5171\u7684\u68F5\u6570 = \u82F9\u679C\u6811 a \u68F5 + \u68A8\u6811 b \u68F5 = a + b\u3002",scene(n){Ze(n,"pa",3,he,{perRow:3,x:-2.4}),Ze(n,"pb",2,we,{perRow:2,x:2.4}),vt(n,"la","a",[-2.4,1,0],{cls:"tint",color:he}),vt(n,"lb","b",[2.4,1,0],{cls:"tint",color:we}),vt(n,"ans","?",[0,2.2,0],{cls:"big"})},reveal(n){n.reveal("ans","a + b");let t=ce(5,9,xe,{y:.25});n.stage.place(n.stage.group("pa"),t.slice(0,3)),n.stage.place(n.stage.group("pb"),t.slice(3)),n.stage.hideLabel("la"),n.stage.hideLabel("lb")}},{op:"+",type:"input",text:"\u5F53 a = 8\uFF0Cb = 5 \u65F6\uFF0C\u7B97\u4E00\u7B97 a + b\u3002",inputs:[{label:"a + b =",answer:13}],hint:"8 \u52A0 5\uFF1A\u53EF\u4EE5\u4ECE 8 \u5F80\u540E\u6570 5 \u4E2A\u3002",explain:"a + b = 8 + 5 = 13\u3002",scene(n){Ze(n,"pa",8,he,{perRow:4,x:-1.8}),Ze(n,"pb",5,we,{perRow:5,x:2.8}),vt(n,"la","a = 8",[-1.8,1.8,0],{cls:"tint",color:he}),vt(n,"lb","b = 5",[2.8,1.2,0],{cls:"tint",color:we}),vt(n,"ans","a + b = ?",[0,2.9,-.5],{cls:"big"})},reveal(n){n.reveal("ans","a + b = 13"),n.stage.label("ans",{anchor:[0,1.2,-.5]});let t=ce(13,13,xe,{y:.25});n.stage.place(n.stage.group("pa"),t.slice(0,8)),n.stage.place(n.stage.group("pb"),t.slice(8)),n.stage.hideLabel("la"),n.stage.hideLabel("lb")}},{op:"\u2212",type:"choice",text:"\u4E00\u6839\u7EF3\u5B50\u957F a \u7C73\uFF0C\u526A\u53BB b \u7C73\uFF0C\u8FD8\u5269\uFF08 \uFF09\u7C73\u3002",options:["b \u2212 a","a \u2212 b","a + b","ab"],answer:1,hint:"\u4ECE\u957F\u957F\u7684 a \u7C73\u91CC\u53BB\u6389 b \u7C73\uFF0C\u662F a \u2212 b\uFF0C\u4E0D\u662F b \u2212 a\u3002",explain:"\u5269\u4E0B\u7684\u7C73\u6570 = \u539F\u6765\u7684 a \u7C73 \u2212 \u526A\u53BB\u7684 b \u7C73 = a \u2212 b\u3002",scene(n){_s(n,{keep:4,take:3,color:we,perRow:7}),vt(n,"all","a",[0,1.1,0],{cls:"tint",color:we}),vt(n,"cut","\u526A\u53BB b",[1.68,.85,.9],{cls:"small"}),vt(n,"ans","?",[-.84,.85,.9],{cls:"big tint",color:we})},reveal(n){n.reveal("ans","a \u2212 b",{color:we})}},{op:"\u2212",type:"input",text:"\u5F53 a = 9\uFF0Cb = 4 \u65F6\uFF0C\u7B97\u4E00\u7B97 a \u2212 b\u3002",inputs:[{label:"a \u2212 b =",answer:5}],hint:"\u4ECE 9 \u4E2A\u91CC\u62FF\u8D70 4 \u4E2A\uFF0C\u6570\u4E00\u6570\u8FD8\u5269\u51E0\u4E2A\u3002",explain:"a \u2212 b = 9 \u2212 4 = 5\u3002",scene(n){_s(n,{keep:5,take:4,color:he,perRow:9}),vt(n,"all","a = 9",[0,1.1,0],{cls:"tint",color:he}),vt(n,"cut","\u62FF\u8D70 b = 4",[1.68,.85,.9],{cls:"small"}),vt(n,"ans","a \u2212 b = ?",[-1.12,.85,.9],{cls:"big tint",color:he})},reveal(n){n.reveal("ans","a \u2212 b = 5"),nd(n),n.stage.place(n.stage.group("cubes"),ce(5,12,xe,{y:.25}),{dur:.6}),n.stage.hideLabel("all"),n.stage.hideLabel("cut")}},{op:"\xD7",type:"choice",text:"\u6BCF\u76D2\u88C5 a \u9897\u5DE7\u514B\u529B\uFF0Cb \u76D2\u4E00\u5171\u88C5\uFF08 \uFF09\u9897\u3002",options:["a + b","ab","a \xF7 b","b \u2212 a"],answer:1,hint:"b \u76D2\u5C31\u662F b \u4E2A a \u76F8\u52A0\uFF1Aa \xD7 b\u3002",explain:"\u4E00\u5171\u7684\u9897\u6570 = \u6BCF\u76D2 a \u9897 \xD7 \u76D2\u6570 b = ab\u3002",scene(n){Je(n,"grid",3,4,we,{gap:.7}),vt(n,"box","\u6BCF\u884C a \u9897\uFF0C\u5171 b \u76D2",[0,1.5,-1.4],{cls:"small"}),vt(n,"ans","?",[0,1.05,0],{cls:"big tint",color:we})},reveal(n){n.reveal("ans","ab",{color:tr})}},{op:"\xD7",type:"judge",text:"a \xD7 b \u53EF\u4EE5\u7701\u7565\u4E58\u53F7\uFF0C\u5199\u6210 ab\u3002",answer:!0,hint:"\u60F3\u4E00\u60F3\uFF1A\u5B57\u6BCD\u548C\u5B57\u6BCD\u76F8\u4E58\uFF0C\u4E58\u53F7\u80FD\u4E0D\u80FD\u7701\u7565\uFF1F",explain:"\u5BF9\u7684\uFF01a \xD7 b = a \xB7 b = ab\u3002\u53EA\u6709\u4E58\u53F7\u53EF\u4EE5\u7701\u7565\uFF0C\u52A0\u53F7\u3001\u51CF\u53F7\u3001\u9664\u53F7\u90FD\u4E0D\u884C\u3002",scene(n){xn(n,"expr","a \xD7 b"),vt(n,"ans","?",[0,1.9,0],{cls:"big"})},reveal(n){n.reveal("ans","ab",{color:tr})}},{op:"\xF7",type:"choice",text:"20 \u4E2A\u76AE\u7403\u5E73\u5747\u88C5\u8FDB x \u4E2A\u76D2\u5B50\uFF0C\u6BCF\u4E2A\u76D2\u5B50\u88C5\uFF08 \uFF09\u4E2A\u3002",options:["20x","20 \xF7 x","x \xF7 20","20 \u2212 x"],answer:1,hint:"\u201C\u5E73\u5747\u88C5\u201D\u5C31\u662F\u5E73\u5747\u5206\uFF1A\u603B\u6570 \xF7 \u4EFD\u6570 = \u6BCF\u4EFD\u3002",explain:"\u6BCF\u76D2\u7684\u4E2A\u6570 = \u76AE\u7403\u603B\u6570 20 \xF7 \u76D2\u6570 x = 20 \xF7 x\u3002",scene(n){Li(n,{total:12,plates:4,color:Q.blue,mode:"animate",make:()=>n.stage.ball(Q.blue,.3),spacing:1.8,plateR:.75}),vt(n,"ans","?",[0,1.4,-.4],{cls:"big tint",color:Q.x})},reveal(n){n.reveal("ans","20 \xF7 x",{color:Q.x})}},{op:"\xF7",type:"input",text:"\u5F53 a = 12\uFF0Cb = 3 \u65F6\uFF0C\u7B97\u4E00\u7B97 a \xF7 b\u3002",inputs:[{label:"a \xF7 b =",answer:4}],hint:"\u628A 12 \u4E2A\u65B9\u5757\u5E73\u5747\u5206\u5230 3 \u4E2A\u76D8\u5B50\uFF0C\u6BCF\u4E2A\u76D8\u5B50\u51E0\u4E2A\uFF1F",explain:"a \xF7 b = 12 \xF7 3 = 4\u3002",scene(n){Li(n,{total:12,plates:3,color:he,mode:"source"}),vt(n,"ans","a \xF7 b = ?",[0,1,3.2],{cls:"big tint",color:he})},reveal(n){Li(n,{total:12,plates:3,color:he,mode:"animate"}),n.stage.label("ans",{html:K("a \xF7 b = 4"),anchor:[0,1.4,-.4],cls:"big tint",color:he}),n.stage.setLabel("ans",K("a \xF7 b = 4"))}},{op:"mix",type:"choice",text:"\u4E00\u4E2A\u6570\u6BD4 x \u7684 3 \u500D\u591A 2\uFF0C\u8FD9\u4E2A\u6570\u662F\uFF08 \uFF09\u3002",options:["3x + 2","3(x + 2)","3x \u2212 2","x + 5"],answer:0,hint:"\u5148\u7B97 x \u7684 3 \u500D\uFF083x\uFF09\uFF0C\u518D\u591A 2 \u5C31\u518D\u52A0 2\u3002",explain:"x \u7684 3 \u500D\u662F 3x\uFF0C\u6BD4\u5B83\u591A 2 \u5C31\u662F 3x + 2\u3002",scene(n){Je(n,"grid",3,2,Q.x,{gap:.7}),Ze(n,"extra",2,we,{perRow:2,x:2.6,gap:.7}),vt(n,"part","3 \u4E2A x",[0,1.5,-1.1],{cls:"small tint",color:Q.x}),vt(n,"more","\u591A 2",[2.6,1,0],{cls:"small tint",color:we}),vt(n,"ans","?",[0,2.3,0],{cls:"big"})},reveal(n){n.reveal("ans","3x + 2",{color:Q.x})}}]};var{s:Tn,v:Hy,a:ys,x:rd,c:Ra,b:Ux}=Q,Nx=.0145,nr=-4.6,Wn=n=>nr+n*Nx,ad={pos:[0,6.4,13.2],target:[0,.5,0]};function od(n){let{stage:t}=n,e=t.group("road"),i=t.flat(Q.road,10.4,2.6);i.position.set(-.2,.05,0),e.add(i);for(let s=-5.2;s<=4.9;s+=.7){let r=t.box(Q.yellow,.36,.012,.08);r.position.set(s,.062,0),e.add(r)}for(let s=0;s<=6;s++){let r=Wn(s*100),a=t.cyl(Q.white,.07,.7);a.position.set(r,.35,1.7);let o=t.ball(Q.red,.18);o.position.set(r,.76,1.7),e.add(a,o),t.label("km"+s,{html:`${s*100} \u5343\u7C73`,anchor:[r,1.05,1.7],cls:"small"})}}function ld(n){let{stage:t}=n,e=t.group("car"),i=t.box(Q.red,1.15,.32,.62);i.position.y=.34;let s=t.box(Q.white,.58,.28,.54);s.position.set(-.08,.63,0),e.add(i,s),e.userData.wheels=[];for(let[a,o]of[[-.36,-.31],[.36,-.31],[-.36,.31],[.36,.31]]){let l=t.cyl(Q.dark,.17,.12);l.rotation.x=Math.PI/2,l.position.set(a,.17,o),e.add(l),e.userData.wheels.push(l)}e.position.set(nr,0,0);let r=t.box(Q.yellow,1,.02,.22);return t.group("trail").add(r),t.tick(a=>{if(n.local.driving)for(let l of e.userData.wheels)l.rotation.y-=a*18;let o=Math.max(.001,e.position.x-nr);r.scale.set(o,.02,.22),r.position.set(nr+o/2,.065,0)}),e}function cd(n,t,e,i){let{stage:s}=n,r=s.group("flags");s.ensureCount(r,t,()=>{let l=s.cyl(Q.white,.04,.9);l.position.y=.45;let c=s.cone(Q.red,.15,.3);c.position.y=1;let h=s.node();return h.add(l,c),h});let a=r.children[t-1],o=Wn(e*t);a.position.set(o,0,-1.8),i?(a.scale.set(1,1,1),a.userData.fresh=!1):s.popIn(a),s.label("h"+t,{html:`${e*t}`,anchor:[o,1.3,-1.8],cls:"small tint",color:Q.red})}function Mc(n){let{stage:t}=n;t.ensureCount(t.group("flags"),0,()=>null);for(let e=1;e<=5;e++)t.hideLabel("h"+e);t.group("car").position.set(nr,0,0),t.hideLabel("s")}function hd(n,t,e){for(let i=1;i<=e;i++)cd(n,i,t,!0);n.stage.group("car").position.set(Wn(t*e),0,0)}async function Ox(n){let{stage:t}=n,{v:e,t:i}=n.values;Mc(n),n.local.driving=!0;let s=.5+.55*i;t.move(t.group("car"),Wn(e*i),0,0,{dur:s,ease:o=>o});for(let o=1;o<=i;o++)t.tween({dur:.01,delay:s*o/i,update:()=>{},done:()=>cd(n,o,e,!1)});let r=n.seq();if(await t.wait(s+.1),!r.ok())return;n.local.driving=!1;let a=`s = ${e} \xD7 ${i} = ${e*i} \u5343\u7C73`;t.label("s",{html:K(a),anchor:[Wn(e*i),1.5,0],cls:"big tint",color:Tn}),t.setLabel("s",K(a)),t.burst(Wn(e*i),1.2,0,60),n.setButton("go",{label:"\u25C0 \u56DE\u5230\u8D77\u70B9"})}function vc(n,t,e){n.local.driving=!1,od(n),ld(n),hd(n,t,e),zt(n,ad,!0)}function ud(n){let t=n.stage.cyl(Q.yellow,.12,.8);t.position.y=.4;let e=n.stage.cone(Q.pink,.12,.2);e.position.y=.9;let i=n.stage.node();return i.add(t,e),i}function Sc(n,t,e,i,s=!0){let r=n.stage.group("shelf");return n.stage.ensureCount(r,1,()=>n.stage.box(Q.wood,t,.14,e)),n.stage.place(r,[[0,.11,i]],{instant:s}),r}function xs(n,t,e){let{stage:i}=n,{a:s,x:r}=n.values;Sc(n,6.6,1,-2.2,e);let a=i.group("pencils");i.ensureCount(a,r,()=>ud(n)),i.place(a,_n(1,r,.44,.44,{y:.18}).map(h=>[h[0],.18,-2.2]),{instant:e}),i.label("price",{html:K(`\u6BCF\u652F a = ${s} \u5143`),anchor:[0,2,-2.2],cls:"big tint",color:ys}),i.label("count",{html:K(`\u4E70 x = ${r} \u652F`),anchor:[0,1.5,-2.2],cls:"small tint",color:rd});let o=t?s*r:0,l=i.group("coins");i.ensureCount(l,o,()=>i.cyl(Q.gold,.19,.06)),o&&i.place(l,Se(ce(o,10,.46,{y:.07,rowGap:.46}),[0,0,1.5]),{instant:e});let c=`c = ${s} \xD7 ${r} = ${s*r} \u5143`;i.label("total",{html:K(t?c:"\u4E00\u5171\u8981\u591A\u5C11\u94B1\uFF1F"),anchor:[0,1,2.4],cls:t?"big tint":"big",color:Ra}),t&&!e&&i.setLabel("total",K(c))}function Fx(n,t){let{stage:e}=n;for(let i=0;i<4;i++)Ze(n,"row"+i,3,Q.gold,{perRow:3,x:(i-1.5)*1.9,y:.08,instant:t,make:()=>e.cyl(Q.gold,.3,.08)}),e.label("g"+i,{html:"\u6BCF\u4EFD 3 \u4E2A",anchor:[(i-1.5)*1.9,.8,0],cls:"small"});e.label("n",{html:"\u4E00\u5171 4 \u4EFD",anchor:[0,.75,1.5],cls:"small tint",color:rd}),e.label("top",{html:"\u6BCF\u4EFD\u7684\u91CF \xD7 \u4EFD\u6570 = \u4E00\u5171\u7684\u91CF",anchor:[0,2.3,0],cls:"big tint",color:Ra})}var wc={s:"s = vt = 60 \xD7 3 = 180",v:"v = s \xF7 t = 180 \xF7 3 = 60",t:"t = s \xF7 v = 180 \xF7 60 = 3"},sd={pos:[0,5.4,12.6],target:[0,1.7,0]};function bc(n,t,e,i=null){let{stage:s}=n,r=s.group("tri"),a=(h,u,d,f,g)=>{let x=s.glyph(h,g);x.position.set(u,d,f),r.add(x)},o={v:[-3.3,.6,.6],t:[3.3,.6,.6],s:[0,2.5,-1.4]},l=h=>t===h?1.2:.9;a("v",...o.v,l("v")),a("t",...o.t,l("t")),a("s",...o.s,l("s")),a("\xD7",0,.45,.6,.55);let c=s.cyl(Q.yellow,t==="s"?1:.78,.04);c.position.set(o[t][0],.03,o[t][2]),r.add(c),s.label("lv",{html:"\u6BCF\u5C0F\u65F6 60 \u5343\u7C73",anchor:[-3.3,.05,1.7],cls:"small"}),s.label("lt",{html:"\u5F00\u4E86 3 \u5C0F\u65F6",anchor:[3.3,.05,1.7],cls:"small"}),s.label("ls",{html:"\u4E00\u5171 180 \u5343\u7C73",anchor:[1.5,2.5,-1.4],cls:"small",dx:70}),s.label("f",{html:K(i||wc[t]),anchor:[0,4.2,-1.4],cls:"big tint",color:Tn})}var Bx=()=>({type:"slider",id:"v",label:"v",name:"\u901F\u5EA6 v\uFF08\u5343\u7C73/\u65F6\uFF09",min:20,max:120,step:20,value:60,unit:" \u5343\u7C73/\u65F6",color:"v"}),zx=()=>({type:"slider",id:"t",label:"t",name:"\u65F6\u95F4 t\uFF08\u5C0F\u65F6\uFF09",min:1,max:5,value:3,unit:" \u65F6",color:"t"}),kx=()=>({type:"slider",id:"a",label:"a",name:"\u5355\u4EF7 a\uFF08\u5143\uFF09",min:1,max:10,value:3,unit:" \u5143",color:"a"}),Vx=()=>({type:"slider",id:"x",label:"x",name:"\u6570\u91CF x\uFF08\u652F\uFF09",min:1,max:10,value:4,unit:" \u652F",color:"x"}),er=(n,t,e=!0)=>({type:"button",id:n,label:t,primary:e}),dd={id:"lesson3",num:3,title:"\u8DEF\u7A0B\u548C\u603B\u4EF7\u7684\u79D8\u5BC6",subtitle:"\u7528\u5B57\u6BCD\u8868\u793A\u6570\u91CF\u5173\u7CFB",color:Tn,letters:"svt",steps:[{title:"\u8DEF\u7A0B = \u901F\u5EA6 \xD7 \u65F6\u95F4",text:"\u6C7D\u8F66\u6BCF\u5C0F\u65F6\u884C v \u5343\u7C73\uFF0C\u884C\u4E86 t \u5C0F\u65F6\uFF0C\u4E00\u5171\u884C\u4E86 s \u5343\u7C73\u3002\u7528\u5B57\u6BCD\u5199\u51FA\u6765\u5C31\u662F **s = vt**\u2014\u2014\u8FD9\u5C31\u662F\u201C\u8DEF\u7A0B = \u901F\u5EA6 \xD7 \u65F6\u95F4\u201D\u3002",tip:"\u8C03\u597D\u901F\u5EA6\u548C\u65F6\u95F4\uFF0C\u70B9\u201C\u51FA\u53D1\u201D\uFF0C\u5C0F\u6C7D\u8F66\u6BCF\u5C0F\u65F6\u4F1A\u5728\u8DEF\u8FB9\u63D2\u4E00\u9762\u5C0F\u65D7\u3002",formula:n=>[{text:"\u8DEF\u7A0B = \u901F\u5EA6 \xD7 \u65F6\u95F4"},{text:"s = vt"},{small:!0,text:`\u73B0\u5728\uFF1As = ${n.v} \xD7 ${n.t} = ${n.v*n.t}\uFF08\u5343\u7C73\uFF09`}],controls:[Bx(),zx(),er("go","\u51FA\u53D1 \u25B6")],enter(n,{instant:t}){n.local.driving=!1,od(n),ld(n),n.local.done=t,t&&(hd(n,n.values.v,n.values.t),n.setButton("go",{label:"\u25C0 \u56DE\u5230\u8D77\u70B9"})),zt(n,ad,t)},change(n){n.local.driving=!1,n.local.done=!1,n.setButton("go",{label:"\u51FA\u53D1 \u25B6"}),Mc(n)},async click(n){if(n.local.done){n.local.done=!1,Mc(n),n.setButton("go",{label:"\u51FA\u53D1 \u25B6"});return}n.local.done=!0,await Ox(n)}},{title:"\u603B\u4EF7 = \u5355\u4EF7 \xD7 \u6570\u91CF",text:"\u4E00\u652F\u94C5\u7B14 a \u5143\uFF0C\u4E70 x \u652F\uFF0C\u603B\u4EF7 c \u5143\uFF1A**c = ax**\u3002\u5B83\u548C s = vt \u957F\u5F97\u4E00\u6A21\u4E00\u6837\uFF01",tip:"\u8C03\u597D\u5355\u4EF7\u548C\u6570\u91CF\uFF0C\u70B9\u201C\u4ED8\u94B1\u201D\u3002\u6BCF\u4E00\u679A\u91D1\u5E01\u662F 1 \u5143\u3002",formula:n=>[{text:"\u603B\u4EF7 = \u5355\u4EF7 \xD7 \u6570\u91CF"},{text:"c = ax"},{small:!0,text:`\u73B0\u5728\uFF1Ac = ${n.a} \xD7 ${n.x} = ${n.a*n.x}\uFF08\u5143\uFF09`}],controls:[kx(),Vx(),er("pay","\u4ED8\u94B1 \u25B6")],enter(n,{instant:t}){n.local.paid=!1,xs(n,!1,t),zt(n,{pos:[0,6.4,10.2],target:[0,.7,.2]},t)},change(n){n.local.paid=!1,n.setButton("pay",{label:"\u4ED8\u94B1 \u25B6"}),xs(n,!1,!1)},click(n){n.local.paid=!n.local.paid,n.setButton("pay",{label:n.local.paid?"\u25C0 \u9000\u56DE\u53BB":"\u4ED8\u94B1 \u25B6"}),xs(n,n.local.paid,!1)}},{title:"\u5B83\u4EEC\u7684\u79D8\u5BC6\uFF1A\u957F\u5F97\u4E00\u6A21\u4E00\u6837",text:"\u901F\u5EA6 \xD7 \u65F6\u95F4 = \u8DEF\u7A0B\uFF0C\u5355\u4EF7 \xD7 \u6570\u91CF = \u603B\u4EF7\uFF0C\u6BCF\u5206\u949F\u5199\u7684\u5B57\u6570 \xD7 \u5206\u949F\u6570 = \u4E00\u5171\u5199\u7684\u5B57\u6570\u2026\u2026\u770B\u8D77\u6765\u662F\u4E09\u4EF6\u4E8B\uFF0C\u5176\u5B9E\u662F\u540C\u4E00\u4E2A\u5173\u7CFB\uFF1A**\u6BCF\u4EFD\u7684\u91CF \xD7 \u4EFD\u6570 = \u4E00\u5171\u7684\u91CF**\u3002\u6240\u4EE5\u5B83\u4EEC\u7684\u5B57\u6BCD\u516C\u5F0F\u4E5F\u957F\u5F97\u4E00\u6A21\u4E00\u6837\u3002",tip:"\u53F3\u8FB9\u7684\u753B\u9762\uFF1A\u6BCF\u4EFD 3 \u4E2A\uFF0C\u6709 4 \u4EFD\uFF0C\u4E00\u5171\u5C31\u662F 3 \xD7 4 \u4E2A\u3002",formula:()=>[{small:!0,text:"\u901F\u5EA6 \xD7 \u65F6\u95F4 = \u8DEF\u7A0B\uFF1As = vt"},{small:!0,text:"\u5355\u4EF7 \xD7 \u6570\u91CF = \u603B\u4EF7\uFF1Ac = ax"},{small:!0,text:"\u6BCF\u5206\u949F\u5199\u7684\u5B57\u6570 \xD7 \u5206\u949F\u6570 = \u603B\u5B57\u6570\uFF1Aa \xD7 t = at"}],controls:[],enter(n,{instant:t}){Fx(n,t),zt(n,{pos:[0,6.8,9.6],target:[0,.7,0]},t)}},{title:"\u53CD\u8FC7\u6765\u6C42\uFF1A\u77E5\u9053\u4E24\u4E2A\u6C42\u7B2C\u4E09\u4E2A",text:"\u77E5\u9053\u901F\u5EA6\u548C\u65F6\u95F4\uFF0C\u7528\u4E58\u6CD5\u6C42\u8DEF\u7A0B\uFF1B\u77E5\u9053\u8DEF\u7A0B\u548C\u65F6\u95F4\uFF0C\u5C31\u7528\u9664\u6CD5\u6C42\u901F\u5EA6\u2014\u2014**v = s \xF7 t**\uFF0C**t = s \xF7 v**\u3002\u5355\u4EF7\u3001\u6570\u91CF\u3001\u603B\u4EF7\u4E5F\u4E00\u6837\uFF1Aa = c \xF7 x\uFF0Cx = c \xF7 a\u3002",tip:"\u70B9\u4E0B\u9762\u7684\u6309\u94AE\uFF0C\u770B\u6BCF\u4E00\u6B21\u8981\u6C42\u7684\u662F\u54EA\u4E00\u4E2A\uFF08\u9EC4\u8272\u5708\u91CC\u7684\u90A3\u4E2A\uFF09\u3002",formula:n=>[{text:wc[n.which]||wc.s},{small:!0,text:"\u603B\u4EF7\u4E5F\u4E00\u6837\uFF1Aa = c \xF7 x\uFF0Cx = c \xF7 a"}],controls:[{...er("bs","\u77E5\u9053 v \u548C t\uFF0C\u6C42 s"),stack:!0},er("bv","\u77E5\u9053 s \u548C t\uFF0C\u6C42 v",!1),er("bt","\u77E5\u9053 s \u548C v\uFF0C\u6C42 t",!1)],enter(n,{instant:t}){n.values.which="s",bc(n,"s",t),zt(n,sd,t)},click(n,t){n.values.which=t[1];let{stage:e}=n;e.ensureCount(e.group("tri"),0,()=>null),bc(n,n.values.which,!1);for(let i of["s","v","t"])n.setButton("b"+i,{primary:i===n.values.which})}}],questions:[{op:"\xD7",type:"choice",text:"\u4E00\u8F86\u6C7D\u8F66\u6BCF\u5C0F\u65F6\u884C v \u5343\u7C73\uFF0Ct \u5C0F\u65F6\u884C\uFF08 \uFF09\u5343\u7C73\u3002",options:["v + t","vt","v \u2212 t","v \xF7 t"],answer:1,hint:"\u8DEF\u7A0B = \u901F\u5EA6 \xD7 \u65F6\u95F4\uFF0C\u5C31\u662F v \xD7 t\uFF1B\u4E58\u53F7\u53EF\u4EE5\u7701\u7565\u3002",explain:"\u8DEF\u7A0B = \u901F\u5EA6 v \xD7 \u65F6\u95F4 t = vt\u3002",scene(n){vc(n,60,3),vt(n,"ans","?",[Wn(180),1.5,0],{cls:"big tint",color:Tn})},reveal(n){n.reveal("ans","vt",{color:Tn})}},{op:"\xD7",type:"choice",text:"\u5C0F\u660E\u6BCF\u5206\u949F\u5199 a \u4E2A\u5B57\uFF0C\u5199\u4E86 t \u5206\u949F\uFF0C\u4E00\u5171\u5199\u4E86\uFF08 \uFF09\u4E2A\u5B57\u3002",options:["a + t","a \u2212 t","at","a \xF7 t"],answer:2,hint:"\u6BCF\u5206\u949F a \u4E2A\uFF0Ct \u5206\u949F\u5C31\u662F t \u4E2A a \u76F8\u52A0\u3002",explain:"\u603B\u5B57\u6570 = \u6BCF\u5206\u949F\u7684\u5B57\u6570 a \xD7 \u5206\u949F\u6570 t = at\u3002\u5B83\u548C s = vt \u662F\u540C\u4E00\u79CD\u5173\u7CFB\u3002",scene(n){Je(n,"grid",3,4,Q.yellow,{gap:.7}),vt(n,"rows","t \u5206\u949F",[-1.7,.6,0],{cls:"small tint",color:Q.t}),vt(n,"cols","\u6BCF\u5206\u949F a \u4E2A",[0,1.5,-1.2],{cls:"small tint",color:ys}),vt(n,"ans","?",[0,1,0],{cls:"big"})},reveal(n){n.reveal("ans","at",{color:Ra})}},{op:"\xD7",type:"input",text:"\u4E00\u8F86\u6C7D\u8F66\u6BCF\u5C0F\u65F6\u884C 80 \u5343\u7C73\uFF0C\u884C\u4E86 4 \u5C0F\u65F6\u3002s = vt\uFF0C\u8DEF\u7A0B s \u662F\u591A\u5C11\u5343\u7C73\uFF1F",inputs:[{label:"s =",answer:320,unit:"\u5343\u7C73"}],hint:"s = vt = 80 \xD7 4\u3002",explain:"s = vt = 80 \xD7 4 = 320\uFF08\u5343\u7C73\uFF09\u3002",scene(n){vc(n,80,4),vt(n,"ans","s = ?",[Wn(320),1.5,0],{cls:"big tint",color:Tn})},reveal(n){n.reveal("ans","s = 320 \u5343\u7C73",{color:Tn})}},{op:"\xF7",type:"choice",text:"\u4E00\u8F86\u6C7D\u8F66\u884C\u4E86 s \u5343\u7C73\uFF0C\u7528\u4E86 t \u5C0F\u65F6\u3002\u5B83\u7684\u901F\u5EA6\u662F\uFF08 \uFF09\u5343\u7C73/\u65F6\u3002",options:["st","s \u2212 t","s \xF7 t","t \xF7 s"],answer:2,hint:"\u901F\u5EA6 = \u8DEF\u7A0B \xF7 \u65F6\u95F4\u3002\u60F3\u4E00\u60F3 180 \xF7 3 = 60\u3002",explain:"\u56E0\u4E3A s = vt\uFF0C\u6240\u4EE5 v = s \xF7 t\uFF1A\u8DEF\u7A0B\u9664\u4EE5\u65F6\u95F4\u5C31\u662F\u901F\u5EA6\u3002",scene(n){bc(n,"v",!0,"?"),zt(n,sd,!0)},reveal(n){n.reveal("f","v = s \xF7 t",{color:Tn})}},{op:"\xD7",type:"choice",text:"\u4E00\u672C\u7EC3\u4E60\u672C a \u5143\uFF0C\u4E70 6 \u672C\u4E00\u5171\u8981\uFF08 \uFF09\u5143\u3002",options:["6 + a","a6","6a","6 \xF7 a"],answer:2,hint:"6 \u672C\u5C31\u662F 6 \u4E2A a \u5143\uFF1Aa \xD7 6\u3002\u6570\u5B57\u8981\u5199\u5728\u5B57\u6BCD\u524D\u9762\u3002",explain:"\u603B\u4EF7 = \u5355\u4EF7 a \xD7 \u6570\u91CF 6 = 6a\u3002",scene(n){let{stage:t}=n;Sc(n,7.4,1.3,-1.2);let e=t.group("books");t.ensureCount(e,6,()=>t.box(Q.purple,.5,.1,.7)),t.place(e,_n(1,6,.75,.75,{y:.23}).map(i=>[i[0],.23,-1.2])),vt(n,"price","\u6BCF\u672C a \u5143",[0,1,-1.2],{cls:"big tint",color:ys}),vt(n,"ans","?",[0,.7,1.3],{cls:"big"})},reveal(n){n.reveal("ans","6a",{color:ys})}},{op:"\xF7",type:"choice",text:"\u4E70\u7B14\u7528\u4E86 c \u5143\uFF0C\u4E00\u5171\u4E70\u4E86 x \u652F\u3002\u6BCF\u652F\u7B14\uFF08 \uFF09\u5143\u3002",options:["cx","c \xF7 x","x \xF7 c","c \u2212 x"],answer:1,hint:"\u5355\u4EF7 = \u603B\u4EF7 \xF7 \u6570\u91CF\u3002\u60F3\u4E00\u60F3 12 \xF7 3 = 4\u3002",explain:"\u56E0\u4E3A c = ax\uFF0C\u6240\u4EE5 a = c \xF7 x\uFF1A\u603B\u4EF7\u9664\u4EE5\u6570\u91CF\u5C31\u662F\u5355\u4EF7\u3002",scene(n){n.values.a=4,n.values.x=3,xs(n,!0,!0),n.stage.hideLabel("price"),n.stage.label("total",{html:K(`\u4E00\u5171 c = ${n.values.a*n.values.x} \u5143`),color:Ra})},reveal(n){let{a:t,x:e}=n.values;n.reveal("price",`\u6BCF\u652F = c \xF7 x = ${t*e} \xF7 ${e} = ${t} \u5143`,{color:ys}),n.stage.showLabel("price")}},{op:"\xD7",type:"input",text:"\u4E00\u652F\u94C5\u7B14 3 \u5143\uFF0C\u4E70 5 \u652F\u3002c = ax\uFF0C\u603B\u4EF7 c \u662F\u591A\u5C11\u5143\uFF1F",inputs:[{label:"c =",answer:15,unit:"\u5143"}],hint:"c = ax = 3 \xD7 5\u3002",explain:"c = ax = 3 \xD7 5 = 15\uFF08\u5143\uFF09\u3002",scene(n){n.values.a=3,n.values.x=5,xs(n,!1,!0),zt(n,{pos:[0,6.4,10.2],target:[0,.7,.2]},!0)},reveal(n){xs(n,!0,!1)}},{op:"+",type:"choice",text:"\u5C0F\u660E\u4E70\u4E86 3 \u652F a \u5143\u7684\u94C5\u7B14\u548C 1 \u5757 b \u5143\u7684\u6A61\u76AE\uFF0C\u4E00\u5171\u8981\uFF08 \uFF09\u5143\u3002",options:["3a + b","3(a + b)","ab + 3","3a \u2212 b"],answer:0,hint:"\u5148\u7B97 3 \u652F\u94C5\u7B14\u8981 3a \u5143\uFF0C\u518D\u52A0\u4E0A\u4E00\u5757\u6A61\u76AE\u7684 b \u5143\u3002",explain:"\u94C5\u7B14 3a \u5143 + \u6A61\u76AE b \u5143 = 3a + b \u5143\u3002",scene(n){let{stage:t}=n;Sc(n,6.6,1,-2.2);let e=t.group("pens");t.ensureCount(e,3,()=>ud(n)),t.place(e,_n(1,3,.5,.5,{y:.18}).map(s=>[s[0]-1.4,.18,-2.2]));let i=t.box(Q.pink,.7,.22,.45);i.position.set(1.6,.29,-2.2),t.group("eraser").add(i),vt(n,"pa","\u6BCF\u652F a \u5143",[-1.4,1.6,-2.2],{cls:"small tint",color:ys}),vt(n,"pb","\u6BCF\u5757 b \u5143",[1.6,1.1,-2.2],{cls:"small tint",color:Ux}),vt(n,"ans","?",[0,1.1,1.4],{cls:"big"})},reveal(n){n.reveal("ans","3a + b")}},{op:"\u2212",type:"choice",text:"\u5C0F\u660E\u5BB6\u5230\u5B66\u6821\u6709 s \u5343\u7C73\uFF0C\u4ED6\u5DF2\u7ECF\u8D70\u4E86 m \u5343\u7C73\uFF0C\u8FD8\u5269\uFF08 \uFF09\u5343\u7C73\u3002",options:["s \u2212 m","m \u2212 s","sm","s + m"],answer:0,hint:"\u5269\u4E0B\u7684 = \u603B\u8DEF\u7A0B \u2212 \u5DF2\u7ECF\u8D70\u8FC7\u7684\u3002",explain:"\u5269\u4E0B\u7684\u8DEF\u7A0B = \u603B\u8DEF\u7A0B s \u2212 \u8D70\u8FC7\u7684 m = s \u2212 m\u3002",scene(n){vc(n,60,2),vt(n,"ans","\u8FD8\u5269 ? \u5343\u7C73",[Wn(330),1.5,0],{cls:"big tint",color:Tn})},reveal(n){n.reveal("ans","s \u2212 m",{color:Tn})}}]};var{a:Ke,b:ir,c:md,C:Cn,S:Xn}=Q,An={pos:[0,9.6,9.6],target:[0,0,.2]};function yn(n,{a:t,b:e=t,color:i=Ke,gap:s=1,x:r=0,z:a=0,instant:o=!0}){return Je(n,"tiles",e,t,i,{gap:s,x:r,z:a,instant:o,tile:!0})}function Di(n,t,e=t,{colorX:i=Ke,colorZ:s=ir,gap:r=1,x:a=0,z:o=0,instant:l=!0}={}){let{stage:c}=n,h=c.group("fence"),u=t*r/2,d=e*r/2,f=m=>m===0||m===2?[t*r+.14,.1,.14]:[.14,.1,e*r+.14];c.ensureCount(h,4,()=>c.box(i,1,.1,.14));let g=[[a,.17,o-d],[a+u,.17,o],[a,.17,o+d],[a-u,.17,o]];h.children.forEach((m,p)=>{m.userData.base.set(...f(p)),c.setColor(m,p===0||p===2?i:s)}),c.place(h,g,{instant:l}),l||h.children.forEach(m=>c.scaleTo(m,1,{dur:.35}));let x=c.group("posts");c.ensureCount(x,4,()=>c.ball(Q.dark,.26)),c.place(x,[[a-u,.2,o-d],[a+u,.2,o-d],[a+u,.2,o+d],[a-u,.2,o+d]],{instant:l})}function oi(n,t,e=t,i=1,s=0,r=0,{hidden:a=!1}={}){let{stage:o}=n,l=t*i/2,c=e*i/2,h=.55;o.label("top",{html:K("a"),anchor:[s,.5,r-c-h],cls:"tint",color:Ke,hidden:a}),o.label("bot",{html:K("a"),anchor:[s,.5,r+c+h],cls:"tint",color:Ke,hidden:a});let u=e===t?"a":"b",d=e===t?Ke:ir;o.label("left",{html:K(u),anchor:[s-l-h,.5,r],cls:"tint",color:d,hidden:a}),o.label("right",{html:K(u),anchor:[s+l+h,.5,r],cls:"tint",color:d,hidden:a})}function Hx(n,t,e){let{stage:i}=n,s=i.group("walker");return i.ensureCount(s,1,()=>i.ball(Q.yellow,.44)),i.place(s,[[-t/2,.34,-t/2]],{instant:e}),s.children[0]}function Ec(n,t){let e=n.values.a;yn(n,{a:e,instant:t}),Di(n,e,e,{colorZ:Ke,instant:t}),oi(n,e),Hx(n,e,t);let{stage:i}=n;i.label("S",{html:K("S = a\xB2"),anchor:[0,.25,0],cls:"big tint",color:Xn}),i.label("cnt",{anchor:[0,.25,e/2+1.2],cls:"big tint",color:md,hidden:!0}),i.label("C",{html:K("C = 4a"),anchor:[0,1.6,e/2+1.2],cls:"big tint",color:Cn,hidden:!0})}async function Gx(n){let{stage:t}=n,i=n.values.a/2,s=[[-i,-i],[i,-i],[i,i],[-i,i],[-i,-i]],r=t.group("fence").children,a=t.group("walker").children[0];a.position.set(-i,.34,-i);let o=n.seq();t.label("cnt",{anchor:[0,.25,i+1.2],hidden:!1});let l=["1 \u6761\u8FB9\uFF1Aa","2 \u6761\u8FB9\uFF1Aa + a = 2a","3 \u6761\u8FB9\uFF1Aa + a + a = 3a","4 \u6761\u8FB9\uFF1Aa + a + a + a = 4a"];for(let c=0;c<4;c++){if(t.move(a,s[c+1][0],.34,s[c+1][1],{dur:.6,ease:gn}),await t.wait(.62),!o.ok())return;t.setColor(r[c],md),t.setLabel("cnt",K(l[c]))}t.label("C",{html:K("C = 4a"),anchor:[0,1.6,i+1.2],cls:"big tint",color:Cn}),t.setLabel("C",K("C = 4a")),t.burst(0,1.2,0,50),n.setButton("walk",{label:"\u25C0 \u518D\u8D70\u4E00\u6B21"})}function Wx(n,t,e,i){let{stage:s}=n,r=s.group("units"),a=t/2,o=e/2,l=[];for(let c=0;c<t;c++)l.push([-a+.5+c,.42,-o]);for(let c=0;c<e;c++)l.push([a,.42,-o+.5+c]);for(let c=t-1;c>=0;c--)l.push([-a+.5+c,.42,o]);for(let c=e-1;c>=0;c--)l.push([-a,.42,-o+.5+c]);s.ensureCount(r,l.length,()=>s.cube(ir,.34)),s.place(r,l,{instant:i,stagger:.035})}function Tc(n,t,e){let{stage:i}=n,{a:s,b:r}=n.values;yn(n,{a:s,b:r,color:t==="area"?Ke:Q.blue,instant:e}),Di(n,s,r,{instant:e}),t==="area"?(i.ensureCount(i.group("units"),0,()=>null),i.label("ans",{html:K(`S = ${s} \xD7 ${r} = ${s*r} \u4E2A\u683C\u5B50`),anchor:[0,.25,0],cls:"big tint",color:Xn})):(Wx(n,s,r,e),i.label("ans",{html:K(`C = ${s} + ${r} + ${s} + ${r} = ${2*(s+r)} \u6BB5`),anchor:[0,.25,r/2+1.2],cls:"big tint",color:Cn}))}function Ac(n,t){let{stage:e}=n,i=n.values.a,s=.8,r=i*s/2+.9;yn(n,{a:i,color:Ke,gap:s,x:-r,instant:t}),Je(n,"strip",2,i,ir,{gap:s,x:r,instant:t,tile:!0}),e.label("sq",{html:K(`a\xB2 = ${i*i}`),anchor:[-r,.8,-r-.2],cls:"big tint",color:Ke}),e.label("two",{html:K(`2a = ${2*i}`),anchor:[r,.8,-r-.2],cls:"big tint",color:ir}),e.label("d1",{html:K("a \xD7 a\uFF1Aa \u884C\uFF0C\u6BCF\u884C a \u4E2A"),anchor:[-r,.7,r+.4],cls:"small"}),e.label("d2",{html:K("2 \xD7 a\uFF1A2 \u884C\uFF0C\u6BCF\u884C a \u4E2A"),anchor:[r,.7,r+.4],cls:"small"})}var Pa=(n,t,e)=>({type:"slider",id:"a",label:"a",name:e,min:2,max:t,value:n,color:"a"}),fd=()=>({type:"slider",id:"b",label:"b",name:"\u5BBD b\uFF08\u6BCF\u683C 1\uFF09",min:1,max:6,value:3,color:"b"}),gd={id:"lesson4",num:4,title:"\u56FE\u5F62\u7684\u516C\u5F0F",subtitle:"\u5468\u957F\u548C\u9762\u79EF",color:Xn,letters:"ab",steps:[{title:"\u6B63\u65B9\u5F62\uFF1AC = 4a\uFF0CS = a\xB2",text:"\u8FB9\u957F\u4E3A a \u7684\u6B63\u65B9\u5F62\uFF1A\u5468\u957F\u662F 4 \u6761\u8FB9\u52A0\u8D77\u6765\uFF0C**C = 4a**\uFF1B\u9762\u79EF\u662F a \xD7 a\uFF0C**S = a\xB2**\u3002\u6570\u4E00\u6570\u683C\u5B50\uFF0C\u6B63\u597D a \xD7 a \u4E2A\u3002",tip:"\u70B9\u201C\u8D70\u4E00\u5708\u201D\uFF0C\u5C0F\u9EC4\u7403\u4F1A\u6CBF\u7740\u56F4\u680F\u8D70\uFF0C\u6BCF\u8D70\u4E00\u6761\u8FB9\u5C31\u53D8\u6210\u7EFF\u8272\u3002",formula:n=>[{text:"\u5468\u957F\uFF1AC = 4a"},{text:"\u9762\u79EF\uFF1AS = a \xD7 a = a\xB2"},{small:!0,text:`a = ${n.a}\uFF1AC = ${4*n.a}\uFF0CS = ${n.a*n.a}`}],controls:[{...Pa(4,8,"\u8FB9\u957F a\uFF08\u6BCF\u683C 1\uFF09"),min:1},{type:"button",id:"walk",label:"\u8D70\u4E00\u5708 \u25B6",primary:!0}],enter(n,{instant:t}){n.local.walked=!1,Ec(n,t),zt(n,An,t)},change(n){n.local.walked=!1,n.setButton("walk",{label:"\u8D70\u4E00\u5708 \u25B6"}),Ec(n,!1)},async click(n){if(n.local.walked){n.local.walked=!1,n.setButton("walk",{label:"\u8D70\u4E00\u5708 \u25B6"}),Ec(n,!1);return}n.local.walked=!0,await Gx(n)}},{title:"\u957F\u65B9\u5F62\uFF1AS = ab\uFF0CC = 2(a + b)",text:"\u957F a\u3001\u5BBD b \u7684\u957F\u65B9\u5F62\uFF1A\u9762\u79EF\u662F\u957F \xD7 \u5BBD\uFF0C**S = ab**\uFF1B\u5468\u957F\u662F\u4E24\u6761\u957F\u52A0\u4E24\u6761\u5BBD\uFF0C**2a + 2b**\uFF0C\u4E5F\u53EF\u4EE5\u5199\u6210 **2(a + b)**\u3002",tip:"\u62D6\u52A8 a \u548C b\uFF0C\u770B\u84DD\u8272\u7684\u957F\u8FB9\u548C\u6A59\u8272\u7684\u5BBD\u8FB9\u600E\u4E48\u53D8\u3002",formula:n=>[{text:"\u9762\u79EF\uFF1AS = ab"},{text:"\u5468\u957F\uFF1AC = 2(a + b) = 2a + 2b"},{small:!0,text:`a = ${n.a}\uFF0Cb = ${n.b}\uFF1AS = ${n.a*n.b}\uFF0CC = ${2*(n.a+n.b)}`}],controls:[Pa(5,8,"\u957F a\uFF08\u6BCF\u683C 1\uFF09"),fd()],enter(n,{instant:t}){pd(n,t),zt(n,An,t)},change(n){pd(n,!1)}},{title:"\u6570\u4E00\u6570\uFF1A\u683C\u5B50\u662F\u9762\u79EF\uFF0C\u8FB9\u662F\u5468\u957F",text:"\u9762\u79EF\u6570\u7684\u662F**\u683C\u5B50**\uFF08\u6BCF\u4E2A\u683C\u5B50 1 \u5E73\u65B9\u5355\u4F4D\uFF09\uFF0C\u5468\u957F\u6570\u7684\u662F**\u8FB9**\uFF08\u6BCF\u6BB5 1 \u4E2A\u5355\u4F4D\u957F\uFF09\u3002\u4E24\u79CD\u6570\u6CD5\uFF0C\u6570\u7684\u4E1C\u897F\u4E0D\u4E00\u6837\u3002",tip:"\u70B9\u6309\u94AE\uFF0C\u5728\u201C\u6570\u683C\u5B50\u201D\u548C\u201C\u6570\u8FB9\u201D\u4E4B\u95F4\u5207\u6362\u3002",formula:n=>[{small:!0,text:`\u6570\u683C\u5B50\uFF1A${n.a} \xD7 ${n.b} = ${n.a*n.b} \u4E2A \u2192 S = ab`},{small:!0,text:`\u6570\u8FB9\uFF1A${n.a} + ${n.b} + ${n.a} + ${n.b} = ${2*(n.a+n.b)} \u6BB5 \u2192 C = 2(a + b)`}],controls:[Pa(5,8,"\u957F a\uFF08\u6BCF\u683C 1\uFF09"),fd(),{type:"button",id:"mode",label:"\u6570\u4E00\u6570\u8FB9\uFF08\u5468\u957F\uFF09\u25B6",primary:!0}],enter(n,{instant:t}){n.local.mode="area",n.setButton("mode",{label:"\u6570\u4E00\u6570\u8FB9\uFF08\u5468\u957F\uFF09\u25B6"}),Tc(n,"area",t),zt(n,An,t)},change(n){Tc(n,n.local.mode,!1)},click(n){n.local.mode=n.local.mode==="area"?"perim":"area",n.setButton("mode",{label:n.local.mode==="area"?"\u6570\u4E00\u6570\u8FB9\uFF08\u5468\u957F\uFF09\u25B6":"\u6570\u4E00\u6570\u683C\u5B50\uFF08\u9762\u79EF\uFF09\u25B6"}),Tc(n,n.local.mode,!1)}},{title:"a\xB2 \u4E0D\u662F 2a",text:"a\xB2 \u662F a \xD7 a\uFF08\u4E24\u4E2A a \u76F8\u4E58\uFF09\uFF0C2a \u662F a + a\uFF08\u4E24\u4E2A a \u76F8\u52A0\uFF09\u3002\u5B83\u4EEC\u5DEE\u5F97\u8FDC\u5462\u2014\u2014a = 5 \u65F6\uFF0Ca\xB2 = 25\uFF0C2a = 10\u3002",tip:"\u62D6\u52A8 a\uFF0C\u6BD4\u4E00\u6BD4\u4E24\u5757\u5730\u7816\u54EA\u4E2A\u5927\u3002",formula:n=>[{text:"a\xB2 = a \xD7 a"},{text:"2a = a + a"},{small:!0,text:`a = ${n.a}\uFF1Aa\xB2 = ${n.a*n.a}\uFF0C2a = ${2*n.a}`}],controls:[{...Pa(5,6,"a \u7B49\u4E8E\u51E0"),min:2}],enter(n,{instant:t}){Ac(n,t),zt(n,{pos:[0,10.2,10.2],target:[0,0,.4]},t)},change(n){Ac(n,!1)}}],questions:[{op:"\xD7",type:"choice",text:"\u6B63\u65B9\u5F62\u7684\u8FB9\u957F\u662F a\uFF0C\u5B83\u7684\u5468\u957F\u662F\uFF08 \uFF09\u3002",options:["a\xB2","4a","2a","a + 4"],answer:1,hint:"\u5468\u957F\u662F 4 \u6761\u4E00\u6837\u957F\u7684\u8FB9\u52A0\u8D77\u6765\uFF1Aa + a + a + a\u3002",explain:"C = a + a + a + a = 4 \xD7 a = 4a\u3002",scene(n){yn(n,{a:4}),Di(n,4,4,{colorZ:Ke}),oi(n,4),vt(n,"ans","?",[0,.25,3.1],{cls:"big tint",color:Cn}),zt(n,An,!0)},reveal(n){n.reveal("ans","C = 4a",{color:Cn})}},{op:"\xD7",type:"choice",text:"\u6B63\u65B9\u5F62\u7684\u8FB9\u957F\u662F a\uFF0C\u5B83\u7684\u9762\u79EF\u662F\uFF08 \uFF09\u3002",options:["2a","4a","a\xB2","a + a"],answer:2,hint:"\u9762\u79EF = \u8FB9\u957F \xD7 \u8FB9\u957F\u3002\u6570\u4E00\u6570\u683C\u5B50\uFF1A\u6BCF\u884C a \u4E2A\uFF0C\u6709 a \u884C\u3002",explain:"S = a \xD7 a = a\xB2\u3002",scene(n){yn(n,{a:4}),oi(n,4),vt(n,"ans","?",[0,.25,0],{cls:"big tint",color:Xn}),zt(n,An,!0)},reveal(n){n.reveal("ans","S = a\xB2",{color:Xn})}},{op:"\xD7",type:"input",text:"\u6B63\u65B9\u5F62\u7684\u8FB9\u957F a = 6\u3002\u7B97\u4E00\u7B97\u5B83\u7684\u5468\u957F C \u548C\u9762\u79EF S\u3002",inputs:[{label:"C = 4a =",answer:24},{label:"S = a\xB2 =",answer:36}],hint:"C = 4 \xD7 6\uFF1BS = 6 \xD7 6\u3002",explain:"C = 4a = 4 \xD7 6 = 24\uFF1BS = a\xB2 = 6 \xD7 6 = 36\u3002",scene(n){yn(n,{a:6}),Di(n,6,6,{colorZ:Ke}),oi(n,6),vt(n,"per","C = ?",[0,.25,4.1],{cls:"big tint",color:Cn}),vt(n,"area","S = ?",[0,.25,0],{cls:"big tint",color:Xn}),zt(n,An,!0)},reveal(n){n.reveal("per","C = 24",{color:Cn}),n.reveal("area","S = 36",{color:Xn})}},{op:"\xD7",type:"choice",text:"\u957F\u65B9\u5F62\u7684\u957F\u662F a\u3001\u5BBD\u662F b\uFF0C\u5B83\u7684\u9762\u79EF\u662F\uFF08 \uFF09\u3002",options:["a + b","2(a + b)","4a","ab"],answer:3,hint:"\u9762\u79EF = \u957F \xD7 \u5BBD\u3002",explain:"S = \u957F \xD7 \u5BBD = a \xD7 b = ab\u3002",scene(n){yn(n,{a:5,b:3}),oi(n,5,3),vt(n,"ans","?",[0,.25,0],{cls:"big tint",color:Xn}),zt(n,An,!0)},reveal(n){n.reveal("ans","S = ab",{color:Xn})}},{op:"+",type:"choice",text:"\u957F\u65B9\u5F62\u7684\u957F\u662F a\u3001\u5BBD\u662F b\uFF0C\u5B83\u7684\u5468\u957F\u662F\uFF08 \uFF09\u3002",options:["2(a + b)","ab","a + b","a \u2212 b"],answer:0,hint:"\u4E24\u6761\u957F\u52A0\u4E24\u6761\u5BBD\uFF1Aa + a + b + b\uFF0C\u4E5F\u5C31\u662F 2 \u4E2A (a + b)\u3002",explain:"C = a + a + b + b = 2a + 2b = 2(a + b)\u3002",scene(n){yn(n,{a:5,b:3}),Di(n,5,3),oi(n,5,3),vt(n,"ans","?",[0,.25,3.1],{cls:"big tint",color:Cn}),zt(n,An,!0)},reveal(n){n.reveal("ans","C = 2(a + b)",{color:Cn})}},{op:"\u2212",type:"choice",text:"\u957F\u65B9\u5F62\u957F a \u5398\u7C73\u3001\u5BBD b \u5398\u7C73\uFF08a \u6BD4 b \u5927\uFF09\u3002\u957F\u6BD4\u5BBD\u591A\uFF08 \uFF09\u5398\u7C73\u3002",options:["b \u2212 a","a \u2212 b","a + b","ab"],answer:1,hint:"\u201C\u591A\u591A\u5C11\u201D\u7528\u957F\u7684\u51CF\u53BB\u5BBD\u7684\u3002",explain:"\u957F\u6BD4\u5BBD\u591A a \u2212 b \u5398\u7C73\u3002",scene(n){yn(n,{a:6,b:2}),oi(n,6,2),vt(n,"ans","?",[0,.2,3.1],{cls:"big"}),zt(n,An,!0)},reveal(n){n.reveal("ans","a \u2212 b")}},{op:"\xF7",type:"choice",text:"\u4E00\u4E2A\u6B63\u65B9\u5F62\u7684\u5468\u957F\u662F C\uFF0C\u5B83\u7684\u8FB9\u957F\u662F\uFF08 \uFF09\u3002",options:["C \xF7 4","4C","C \u2212 4","C \xD7 4"],answer:0,hint:"\u56E0\u4E3A C = 4a\uFF0C\u6240\u4EE5 a = C \xF7 4\u3002\u60F3\u4E00\u60F3\uFF1A\u5468\u957F 20 \u7684\u6B63\u65B9\u5F62\uFF0C\u8FB9\u957F\u662F 5\u3002",explain:"C = 4a\uFF0C\u53CD\u8FC7\u6765\uFF1Aa = C \xF7 4\u3002",scene(n){yn(n,{a:4}),Di(n,4,4,{colorZ:Ke}),vt(n,"per","\u5468\u957F C",[0,.9,3.1],{cls:"big tint",color:Cn}),vt(n,"ans","?",[0,.5,-2.55],{cls:"big"}),zt(n,An,!0)},reveal(n){n.reveal("ans","C \xF7 4",{color:Ke})}},{op:"\xD7",type:"judge",text:"a\xB2 \u548C 2a \u76F8\u7B49\u3002",answer:!1,hint:"a\xB2 \u662F a \xD7 a\uFF0C2a \u662F a + a\u3002\u62FF a = 5 \u8BD5\u4E00\u8BD5\u3002",explain:"\u4E0D\u5BF9\u3002a = 5 \u65F6 a\xB2 = 25\uFF0C2a = 10\uFF0C\u5B83\u4EEC\u4E0D\u76F8\u7B49\uFF08\u53EA\u6709 a = 2 \u65F6\u624D\u78B0\u5DE7\u76F8\u7B49\uFF09\u3002",scene(n){n.values.a=5,Ac(n,!0),zt(n,{pos:[0,10.2,10.2],target:[0,0,.4]},!0)},reveal(n){n.stage.label("cmp",{html:K("a\xB2 \u2260 2a"),anchor:[0,.3,3.4],cls:"big",color:Q.red}),n.stage.setLabel("cmp",K("a\xB2 \u2260 2a"))}}]};function pd(n,t){let{a:e,b:i}=n.values;yn(n,{a:e,b:i,instant:t}),Di(n,e,i,{instant:t}),oi(n,e,i)}var{a:ue,b:ye,c:De}=Q,Da=n=>n.a+n.b+n.c,Xx=["#2f7de1","#5b9bf0","#8fbcf6","#c4dcf9"],rn={big:-1,small:1.5,src:3.9,pitch:.72};function vn(n,t,e,i,s,r){let a=n.stage.group(t);return n.stage.ensureCount(a,e,()=>n.stage.cube(i)),n.stage.place(a,s,{instant:r}),a}var je=(n,t,e=4)=>Se(ce(n,e,xe,{y:.25}),[t,0,0]);function Ia(n,t,e,i){let s=n.stage.group("op");n.stage.ensureCount(s,1,()=>n.stage.glyph(t,.9,Q.dark,!0)),n.stage.place(s,[[e,.45,0]],{instant:i})}function xd(n,t,e,i,s,{dur:r=.9,delay:a=0}={}){let o=(l,c,h)=>[l[0]+(c[0]-l[0])*h,l[1]+(c[1]-l[1])*h,l[2]+(c[2]-l[2])*h];t.userData.moveTw&&(t.userData.moveTw.dead=!0),t.userData.moveTw=n.tween({dur:r,delay:a,ease:l=>l,update:l=>{let c=l<.5?o(e,i,gn(l*2)):o(i,s,gn(l*2-1));t.position.set(c[0],c[1],c[2])}})}function Ua(n,t,e,i,s,r){let a=n.stage,o=a.group(t);a.ensureCount(o,e,()=>a.cube(i)),o.children.forEach((l,c)=>{let h=s[Math.min(c,s.length-1)];xd(a,l,[l.position.x,l.position.y,l.position.z],[h[0],h[1],r],h,{delay:c*.02})})}function Cc(n,t,e=!1){let{stage:i}=n,{a:s,b:r}=n.values,a=n.local.swapped,o=a?2.4:-2.4,l=a?-2.4:2.4;e?(Ua(n,"pa",s,ue,je(s,o),-2.3),Ua(n,"pb",r,ye,je(r,l),2.3)):(vn(n,"pa",s,ue,je(s,o),t),vn(n,"pb",r,ye,je(r,l),t)),i.label("la",{html:K("a"),anchor:[o,1,0],cls:"tint",color:ue}),i.label("lb",{html:K("b"),anchor:[l,1,0],cls:"tint",color:ye}),i.label("sum",{html:K(a?"b + a":"a + b"),anchor:[0,2.1,-.6],cls:"big"}),i.label("tot",{html:`\u4E00\u5171 ${s+r} \u4E2A\uFF0C\u6CA1\u6709\u53D8`,anchor:[0,.1,1.9],cls:"small"})}function La(n,t,e=!1){let{stage:i}=n,{a:s,b:r,c:a}=n.values,o=n.local.mode,l=o===1?{pa:-2.75,pb:-.85,pc:2.75,op:.8}:{pa:-2.75,pb:.85,pc:2.75,op:-.8};vn(n,"pa",s,ue,je(s,l.pa,3),t),vn(n,"pb",r,ye,je(r,l.pb,3),t),vn(n,"pc",a,De,je(a,l.pc,3),t);let c=i.group("op").children[0];e&&c?xd(i,c,[c.position.x,c.position.y,c.position.z],[l.op,1.4,0],[l.op,.45,0]):i.place(i.group("op"),[[l.op,.45,0]],{instant:t}),i.label("la",{html:K("a"),anchor:[l.pa,1,0],cls:"tint",color:ue}),i.label("lb",{html:K("b"),anchor:[l.pb,1,0],cls:"tint",color:ye}),i.label("lc",{html:K("c"),anchor:[l.pc,1,0],cls:"tint",color:De}),i.label("br",{html:K(o===1?"(a + b)":"(b + c)"),anchor:[o===1?(l.pa+l.pb)/2:(l.pb+l.pc)/2,.15,2.1],cls:"tint",color:o===1?ue:ye}),i.label("sum",{html:K(o===1?`(a + b) + c = ${Da(n.values)}`:`a + (b + c) = ${Da(n.values)}`),anchor:[0,2,-.6],cls:"big"})}function Rc(n,t){let e=Je(n,"grid",n.values.b,n.values.a,ue,{instant:t,gap:.7}),i=n.local.turned?Math.PI/2:0;t?e.rotation.y=i:n.stage.rotateTo(e,0,i,0,{dur:.6}),yd(n)}function yd(n){let{stage:t}=n,{a:e,b:i}=n.values,s=n.local.turned,r=s?e:i,a=s?i:e,o=.7,l=(a-1)/2*o+.62;for(let c=0;c<8;c++){let h="row"+c;c<r?(t.label(h,{html:K(s?"b":"a"),anchor:[l,.5,(c-(r-1)/2)*o],cls:"small tint",color:s?ye:ue}),t.showLabel(h)):t.hideLabel(h)}t.label("rows",{html:K(s?"a \u884C":"b \u884C"),anchor:[-l,.5,0],cls:"small tint",color:s?ue:ye,dx:-46}),t.label("prod",{html:K(s?"ba":"ab"),anchor:[0,.9,-((r-1)/2)*o-.4],cls:"big tint",color:De})}function sr(n,t){let{stage:e}=n,{a:i,b:s,c:r}=n.values,a=n.local.mode==="layer",o=.62,l=o+.1,c=a?l:l+.5,h=a?l+.5:l,u=e.group("cuboid");e.ensureCount(u,i*s*r,()=>e.cube(ue,o));let d=[],f=0;for(let m=0;m<r;m++)for(let p=0;p<s;p++)for(let T=0;T<i;T++)d.push([(T-(i-1)/2)*c,o/2+m*h,(p-(s-1)/2)*l]),e.setColor(u.children[f],Xx[a?m:T]),f+=1;e.place(u,d,{instant:t});let g=(i-1)/2*c+o/2+.5,x=o/2+(r-1)*h;for(let m=0;m<3;m++){let p="L"+m;a&&m<r?(e.label(p,{html:K("a \xD7 b"),anchor:[g,o/2+m*h,0],cls:"small tint",color:De}),e.showLabel(p)):e.hideLabel(p)}for(let m=0;m<4;m++){let p="S"+m;!a&&m<i?(e.label(p,{html:K("b \xD7 c"),anchor:[(m-(i-1)/2)*c,x+.42,0],cls:"small tint",color:ye}),e.showLabel(p)):e.hideLabel(p)}e.label("side",{html:K(a?`\u4E00\u5171 ${r} \u5C42`:`\u4E00\u5171 ${i} \u6392`),anchor:[-g,x/2,0],cls:"small tint",color:a?De:ye,dx:-46}),e.label("top",{html:K(a?`\u6BCF\u5C42 a \xD7 b \u4E2A\uFF1A(a \xD7 b) \xD7 c = ${i*s*r}`:`\u6BCF\u6392 b \xD7 c \u4E2A\uFF1Aa \xD7 (b \xD7 c) = ${i*s*r}`),anchor:[0,x+(a?.75:.85),-.2],cls:"big tint",color:a?De:ye})}function rr(n,t){let{stage:e}=n,{a:i,b:s,c:r}=n.values,a=n.local.cut,o=.58,l=a?-(s*o)/2-.7-i*o/2:-(s*o)/2,c=a?i*o/2+.7+s*o/2:i*o/2;vn(n,"ga",i*r,ue,_n(r,i,o,o,{y:.25}).map(u=>[u[0]+l,u[1],u[2]]),t),vn(n,"gb",s*r,ye,_n(r,s,o,o,{y:.25}).map(u=>[u[0]+c,u[1],u[2]]),t);let h=-((r-1)/2)*o-.55;e.label("la",{html:K(a?`a \xD7 c = ${i*r}`:"a"),anchor:[l,1,h],cls:a?"big tint":"tint",color:ue}),e.label("lb",{html:K(a?`b \xD7 c = ${s*r}`:"b"),anchor:[c,1,h],cls:a?"big tint":"tint",color:ye}),e.label("lc",{html:K("c \u884C"),anchor:[l-i*o/2-.6,.5,0],cls:"small tint",color:De,dx:-46}),e.label("top",{html:K(a?`(a + b) \xD7 c = a \xD7 c + b \xD7 c = ${(i+s)*r}`:`(a + b) \xD7 c = ${(i+s)*r}`),anchor:[0,2.2,h-.3],cls:"big"})}var qx=(n,t,e)=>[["keep",n-t-e,ue,0,0],["awayB",t,ye,n-t-e,1],["awayC",e,De,n-e,2]];function Pc(n,t){let{stage:e}=n,{a:i,b:s,c:r}=n.values,a=n.local.phase,o=ce(i,12,xe,{y:.25});for(let[l,c,h,u,d]of qx(i,s,r)){let f=e.group(l);e.ensureCount(f,c,()=>e.cube(h)),e.place(f,o.slice(u,u+c),{instant:!0});let g=d>0&&a>=d;for(let x of f.children)x.scale.copy(x.userData.base),x.userData.fresh=!1,g?x.scale.set(0,0,0):!t&&d>0&&e.popIn(x)}vd(n),bd(n)}function vd(n){let{stage:t}=n,{a:e,b:i,c:s}=n.values,r=n.local.phase,a=ce(e,12,xe,{y:.25}),o=(l,c)=>(a[l][0]+a[l+c-1][0])/2;t.label("la",{html:K("a"),anchor:[0,1.05,0],cls:"tint",color:ue,hidden:r>0}),t.label("lb",{html:K("b"),anchor:[o(e-i-s,i),1.05,0],cls:"tint",color:ye,hidden:r>=1}),t.label("lc",{html:K("c"),anchor:[o(e-s,s),1.05,0],cls:"tint",color:De,hidden:r>=2})}function bd(n){let{stage:t}=n,{a:e,b:i,c:s}=n.values,r=n.local.phase,a=K(r===0?"a \u2212 b \u2212 c":r===1?`a \u2212 b = ${e} \u2212 ${i} = ${e-i}`:`a \u2212 b \u2212 c = ${e} \u2212 ${i} \u2212 ${s} = ${e-i-s}`);t.label("eq",{html:a,anchor:[0,1.95,-.5],cls:"big tint",color:ue}),t.setLabel("eq",a),t.label("eq2",{html:K(`a \u2212 (b + c) = ${e} \u2212 (${i} + ${s}) = ${e-i-s}`),anchor:[0,1.4,-.5],cls:"big tint",color:De,hidden:r<2})}async function $x(n){let{stage:t}=n;if(n.local.phase>=2){n.local.phase=0,Pc(n,!1),n.setButton("go",{label:"\u5148\u62FF\u8D70 b \u25B6"});return}let e=n.seq();n.setButton("go",{disabled:!0}),t.group(n.local.phase===0?"awayB":"awayC").children.forEach((s,r)=>{t.move(s,s.position.x+1.2,3.6+r%3*.35,-3.2,{dur:.7,delay:r*.06,ease:gn}),t.shrink(s,{dur:.4,delay:.35+r*.06})}),await t.wait(1.1),e.ok()&&(n.local.phase+=1,vd(n),bd(n),n.setButton("go",{disabled:!1,label:n.local.phase===1?"\u518D\u62FF\u8D70 c \u25B6":"\u25C0 \u653E\u56DE\u53BB"}))}function Yx(n){let{a:t,b:e,c:i}=n.values,s=Math.max(2.2,i*rn.pitch+.34),r=h=>(h-(e-1)/2)*s,a=(h,u)=>r(h)+(u-(i-1)/2)*rn.pitch,o=Se(ce(t,8,.3,{y:.12}),[0,0,rn.src]),l=[],c=[];for(let h=0;h<t;h++){let u=h%e,d=Math.floor(h/e);l.push([r(u)+(d%4-1.5)*.3,.08+.14+Math.floor(d/16)*.28,rn.big+(Math.floor(d/4)%4-1.5)*.3]);let f=Math.floor(d/i);c.push([a(u,d%i)+(f%2-.5)*.3,.06+.14+Math.floor(f/4)*.28,rn.small+(Math.floor(f/2)%2-.5)*.3])}return{src:o,onBig:l,onSmall:c,bigX:r,smallX:a,each:t/(e*i)}}function Na(n,t,e=!1){let{stage:i}=n,{a:s,b:r,c:a}=n.values,o=n.local.phase,l=Yx(n),c=i.group("big");i.ensureCount(c,r,()=>i.cyl(Q.white,.9,.08)),i.place(c,Array.from({length:r},(x,m)=>[l.bigX(m),.04,rn.big]),{instant:!0});let h=i.group("small");i.ensureCount(h,r*a,()=>i.cyl(Q.mint,.34,.06)),i.place(h,Array.from({length:r*a},(x,m)=>[l.smallX(Math.floor(m/a),m%a),.03,rn.small]),{instant:!0});let u=i.group("cubes");i.ensureCount(u,s,()=>i.cube(ue,.28));let d=[l.src,l.onBig,l.onSmall][o];e?(i.place(u,[l.src,l.onBig][o-1],{instant:!0}),i.place(u,d,{dur:.55,stagger:.03})):i.place(u,d,{instant:!0}),i.label("nb",{html:`\u5927\u76D8 ${r} \u4E2A`,anchor:[-(l.bigX(r-1)+.9)-.8,.3,rn.big],cls:"small"}),i.label("ns",{html:`\u5C0F\u76D8 ${r*a} \u4E2A`,anchor:[l.smallX(r-1,a-1)+.34+.7,.25,rn.small],cls:"small"}),i.label("count",{html:`${s} \u4E2A\u65B9\u5757`,anchor:[1.85,.3,rn.src],cls:"small tint",color:ue,hidden:o>0});let f=K(o===0?"a \xF7 b \xF7 c":o===1?`a \xF7 b = ${s} \xF7 ${r} = ${s/r}`:`a \xF7 b \xF7 c = ${s} \xF7 ${r} \xF7 ${a} = ${l.each}`);i.label("eq",{html:f,anchor:[0,1.95,rn.big],cls:"big tint",color:ue}),i.setLabel("eq",f);let g=K(`a \xF7 (b \xD7 c) = ${s} \xF7 ${r*a} = ${l.each}`);i.label("eq2",{html:g,anchor:[0,1.4,rn.big],cls:"big tint",color:De,hidden:o<2}),o>=2&&i.setLabel("eq2",g)}async function Zx(n){let{stage:t}=n;if(n.local.phase>=2){n.local.phase=0,Na(n,!1),n.setButton("go",{label:"\u5148\u5206\u5230\u5927\u76D8 \u25B6"});return}let e=n.seq();n.local.phase+=1,Na(n,!1,!0),n.setButton("go",{disabled:!0}),await t.wait(1.3),e.ok()&&n.setButton("go",{disabled:!1,label:n.local.phase===1?"\u518D\u5206\u5230\u5C0F\u76D8 \u25B6":"\u25C0 \u6536\u56DE\u6765"})}function Md(n){let t=n.values.b*n.values.c,e=n.values.a,i=12;for(let s=Math.ceil(12/t);s*t<=24;s++)Math.abs(s*t-e)<Math.abs(i-e)&&(i=s*t);n.setSlider("a",i)}function _d(n,t,e){let{stage:i}=n;i.reset(),n.local.which=t,n.values.which=t,n.local.phase=0,t==="sub"?(Pc(n,e),n.setButton("go",{label:"\u5148\u62FF\u8D70 b \u25B6"}),zt(n,{pos:[0,5.4,9.2],target:[0,.6,0]},e)):(Md(n),Na(n,e),n.setButton("go",{label:"\u5148\u5206\u5230\u5927\u76D8 \u25B6"}),zt(n,{pos:[0,7,9.8],target:[0,.3,.8]},e)),n.setButton("sub",{primary:t==="sub"}),n.setButton("div",{primary:t==="div"})}var Le=(n,t,e,i,s=1)=>({type:"slider",id:n,label:n,name:i,min:s,max:e,value:t,color:n}),qn=(n,t,e=!0)=>({type:"button",id:n,label:t,primary:e}),Sd={id:"lesson5",num:5,title:"\u6C38\u8FDC\u6210\u7ACB\u7684\u5B9A\u5F8B",subtitle:"\u7528\u5B57\u6BCD\u8868\u793A\u8FD0\u7B97\u5B9A\u5F8B",color:De,letters:"abc",steps:[{title:"\u52A0\u6CD5\u4EA4\u6362\u5F8B",text:"\u4EA4\u6362\u4E24\u4E2A\u52A0\u6570\u7684\u4F4D\u7F6E\uFF0C\u7ED3\u679C\u4E0D\u53D8\uFF1A**a + b = b + a**\uFF0C\u8FD9\u53EB\u52A0\u6CD5\u4EA4\u6362\u5F8B\u3002\u7528\u5B57\u6BCD\u5199\u51FA\u6765\uFF0C\u4E0D\u7BA1 a \u548C b \u662F\u51E0\u90FD\u6210\u7ACB\u3002",tip:"\u70B9\u201C\u4EA4\u6362\u4F4D\u7F6E\u201D\uFF0C\u770B\u4E24\u5806\u65B9\u5757\u6362\u8FB9\uFF1B\u518D\u62D6\u52A8 a \u548C b \u8BD5\u8BD5\u3002",formula:n=>[{text:"a + b = b + a"},{small:!0,text:`\u73B0\u5728\uFF1A${n.a} + ${n.b} = ${n.b} + ${n.a} = ${n.a+n.b}`}],controls:[Le("a",3,8,"a \u7B49\u4E8E\u51E0"),Le("b",5,8,"b \u7B49\u4E8E\u51E0"),qn("swap","\u4EA4\u6362\u4F4D\u7F6E \u25B6")],enter(n,{instant:t}){Ia(n,"+",0,t),n.local.swapped=!1,n.setButton("swap",{label:"\u4EA4\u6362\u4F4D\u7F6E \u25B6"}),Cc(n,t),zt(n,{pos:[0,5,8.6],target:[0,.5,0]},t)},change(n){Cc(n,!1)},click(n){n.local.swapped=!n.local.swapped,Cc(n,!1,!0),n.stage.setLabel("sum",K(n.local.swapped?"b + a":"a + b"))}},{title:"\u52A0\u6CD5\u7ED3\u5408\u5F8B",text:"\u4E09\u4E2A\u6570\u76F8\u52A0\uFF0C\u5148\u628A\u524D\u4E24\u4E2A\u76F8\u52A0\uFF0C\u6216\u8005\u5148\u628A\u540E\u4E24\u4E2A\u76F8\u52A0\uFF0C\u7ED3\u679C\u4E0D\u53D8\uFF1A**(a + b) + c = a + (b + c)**\uFF0C\u8FD9\u53EB\u52A0\u6CD5\u7ED3\u5408\u5F8B\u3002",tip:"\u70B9\u201C\u6362\u4E00\u79CD\u5206\u6CD5\u201D\uFF0C\u770B\u54EA\u4E24\u5806\u5148\u5408\u5728\u4E00\u8D77\uFF1B\u70B9\u201C\u6362\u4E2A\u6570\u8BD5\u8BD5\u201D\u968F\u673A\u6362\u4E09\u4E2A\u6570\u3002",formula:n=>[{text:"(a + b) + c = a + (b + c)"},{small:!0,text:`(${n.a} + ${n.b}) + ${n.c} = ${n.a+n.b+n.c}\u3000${n.a} + (${n.b} + ${n.c}) = ${n.a+n.b+n.c}`}],controls:[Le("a",3,6,"a \u7B49\u4E8E\u51E0"),Le("b",4,6,"b \u7B49\u4E8E\u51E0"),Le("c",2,6,"c \u7B49\u4E8E\u51E0"),qn("group","\u6362\u4E00\u79CD\u5206\u6CD5 \u25B6"),qn("rand","\u6362\u4E2A\u6570\u8BD5\u8BD5 \u{1F3B2}",!1)],enter(n,{instant:t}){Ia(n,"+",.8,t),n.local.mode=1,La(n,t),zt(n,{pos:[0,4.7,8.2],target:[0,.6,0]},t)},change(n){La(n,!1)},click(n,t){if(t==="rand"){for(let e of["a","b","c"])n.setSlider(e,1+Math.floor(Math.random()*6));La(n,!1)}else n.local.mode=n.local.mode===1?2:1,La(n,!1,!0),n.stage.setLabel("sum",K(n.local.mode===1?`(a + b) + c = ${Da(n.values)}`:`a + (b + c) = ${Da(n.values)}`))}},{title:"\u4E58\u6CD5\u4EA4\u6362\u5F8B",text:"\u4EA4\u6362\u4E24\u4E2A\u4E58\u6570\u7684\u4F4D\u7F6E\uFF0C\u7ED3\u679C\u4E0D\u53D8\uFF1A**a \xD7 b = b \xD7 a**\uFF0C\u8FD9\u53EB\u4E58\u6CD5\u4EA4\u6362\u5F8B\u3002\u65B9\u9635\u8F6C\u4E00\u4E0B\uFF0C\u6BCF\u884C\u7684\u4E2A\u6570\u548C\u884C\u6570\u4E92\u6362\u4E86\uFF0C\u603B\u6570\u6CA1\u53D8\u3002",tip:"\u70B9\u201C\u8F6C\u4E00\u4E0B\u201D\uFF0C\u770B\u65B9\u9635\u600E\u4E48\u53D8\u3002",formula:n=>[{text:"a \xD7 b = b \xD7 a"},{small:!0,text:`ab = ba = ${n.a*n.b}`}],controls:[Le("a",4,6,"\u6BCF\u884C\u51E0\u4E2A a"),Le("b",3,6,"\u51E0\u884C b"),qn("turn","\u8F6C\u4E00\u4E0B \u25B6")],enter(n,{instant:t}){n.local.turned=!1,n.setButton("turn",{label:"\u8F6C\u4E00\u4E0B \u25B6"}),Rc(n,t),zt(n,{pos:[0,6,7.2],target:[0,.2,0]},t)},change(n){Rc(n,!1)},async click(n){n.local.turned=!n.local.turned,n.setButton("turn",{disabled:!0,label:n.local.turned?"\u518D\u8F6C\u56DE\u6765 \u25B6":"\u8F6C\u4E00\u4E0B \u25B6"});let t=n.seq();Rc(n,!1),await t.wait(.65),t.ok()&&(n.setButton("turn",{disabled:!1}),yd(n),n.stage.setLabel("prod",K(n.local.turned?"ba":"ab")))}},{title:"\u4E58\u6CD5\u7ED3\u5408\u5F8B",text:"\u4E09\u4E2A\u6570\u76F8\u4E58\uFF0C\u5148\u628A\u524D\u4E24\u4E2A\u76F8\u4E58\uFF0C\u6216\u8005\u5148\u628A\u540E\u4E24\u4E2A\u76F8\u4E58\uFF0C\u7ED3\u679C\u4E0D\u53D8\uFF1A**(a \xD7 b) \xD7 c = a \xD7 (b \xD7 c)**\uFF0C\u8FD9\u53EB\u4E58\u6CD5\u7ED3\u5408\u5F8B\u3002\u6570\u4E00\u6570\u8FD9\u5757\u79EF\u6728\uFF1A\u4E00\u5C42\u4E00\u5C42\u6570\uFF0C\u6216\u8005\u4E00\u6392\u4E00\u6392\u6570\uFF0C\u603B\u6570\u4E00\u6837\u3002",tip:"\u70B9\u6309\u94AE\uFF0C\u5728\u201C\u6309\u5C42\u770B\u201D\u548C\u201C\u6309\u6392\u770B\u201D\u4E4B\u95F4\u5207\u6362\u3002",formula:n=>[{text:"(a \xD7 b) \xD7 c = a \xD7 (b \xD7 c)"},{small:!0,text:`(${n.a} \xD7 ${n.b}) \xD7 ${n.c} = ${n.a*n.b*n.c}\u3000${n.a} \xD7 (${n.b} \xD7 ${n.c}) = ${n.a*n.b*n.c}`}],controls:[Le("a",3,4,"\u6BCF\u6392\u51E0\u4E2A a"),Le("b",2,3,"\u6BCF\u5C42\u51E0\u6392 b"),Le("c",2,3,"\u51E0\u5C42 c"),qn("mode","\u6309\u6392\u770B \u25B6")],enter(n,{instant:t}){n.local.mode="layer",n.setButton("mode",{label:"\u6309\u6392\u770B \u25B6"}),sr(n,t),zt(n,{pos:[0,6.2,9],target:[0,1.2,0]},t)},change(n){sr(n,!1)},click(n){n.local.mode=n.local.mode==="layer"?"slice":"layer",n.setButton("mode",{label:n.local.mode==="layer"?"\u6309\u6392\u770B \u25B6":"\u6309\u5C42\u770B \u25B6"}),sr(n,!1)}},{title:"\u4E58\u6CD5\u5206\u914D\u5F8B",text:"\u4E24\u4E2A\u6570\u7684\u548C\u4E58\u4E00\u4E2A\u6570\uFF0C\u7B49\u4E8E\u628A\u5B83\u4EEC\u5206\u522B\u4E58\u8FD9\u4E2A\u6570\u518D\u76F8\u52A0\uFF1A**(a + b) \xD7 c = a \xD7 c + b \xD7 c**\uFF0C\u8FD9\u53EB\u4E58\u6CD5\u5206\u914D\u5F8B\u3002\u628A\u5927\u957F\u65B9\u5F62\u526A\u6210\u4E24\u5757\uFF0C\u4E24\u5757\u7684\u9762\u79EF\u52A0\u8D77\u6765\u8FD8\u662F\u539F\u6765\u90A3\u4E48\u591A\u3002",tip:"\u70B9\u201C\u526A\u5F00\u201D\uFF0C\u957F\u65B9\u5F62\u53D8\u6210\u84DD\u8272\u548C\u6A59\u8272\u4E24\u5757\u3002",formula:n=>[{text:"(a + b) \xD7 c = a \xD7 c + b \xD7 c"},{small:!0,text:`(${n.a} + ${n.b}) \xD7 ${n.c} = ${n.a*n.c} + ${n.b*n.c} = ${(n.a+n.b)*n.c}`}],controls:[Le("a",3,6,"\u84DD\u8272\u51E0\u5217 a"),Le("b",2,6,"\u6A59\u8272\u51E0\u5217 b"),Le("c",2,4,"\u51E0\u884C c"),qn("cut","\u526A\u5F00 \u25B6")],enter(n,{instant:t}){n.local.cut=!1,n.setButton("cut",{label:"\u526A\u5F00 \u25B6"}),rr(n,t),zt(n,{pos:[0,5.8,9],target:[0,.4,0]},t)},change(n){rr(n,!1)},click(n){n.local.cut=!n.local.cut,n.setButton("cut",{label:n.local.cut?"\u25C0 \u62FC\u56DE\u53BB":"\u526A\u5F00 \u25B6"}),rr(n,!1)}},{title:"\u51CF\u6CD5\u548C\u9664\u6CD5\u7684\u6027\u8D28",text:"\u8FDE\u7EED\u51CF\u53BB\u4E24\u4E2A\u6570\uFF0C\u7B49\u4E8E\u4E00\u6B21\u51CF\u53BB\u5B83\u4EEC\u7684\u548C\uFF1B\u8FDE\u7EED\u9664\u4EE5\u4E24\u4E2A\u6570\uFF0C\u7B49\u4E8E\u4E00\u6B21\u9664\u4EE5\u5B83\u4EEC\u7684\u79EF\u3002\u8FD9\u5C31\u662F\u51CF\u6CD5\u548C\u9664\u6CD5\u7684\u6027\u8D28\u3002",tip:"\u5148\u70B9\u201C\u770B\u51CF\u6CD5\u201D\u6216\u201C\u770B\u9664\u6CD5\u201D\uFF0C\u518D\u70B9\u7B2C\u4E09\u4E2A\u6309\u94AE\u3002",formula:n=>[{text:"a \u2212 b \u2212 c = a \u2212 (b + c)"},{text:"a \xF7 b \xF7 c = a \xF7 (b \xD7 c)"},{small:!0,text:t=>t.which==="div"?`${t.a} \xF7 ${t.b} \xF7 ${t.c} = ${t.a/t.b/t.c}\u3000${t.a} \xF7 (${t.b} \xD7 ${t.c}) = ${t.a/(t.b*t.c)}`:`${t.a} \u2212 ${t.b} \u2212 ${t.c} = ${t.a-t.b-t.c}\u3000${t.a} \u2212 (${t.b} + ${t.c}) = ${t.a-t.b-t.c}`}],controls:[Le("a",12,24,"\u4E00\u5171\u51E0\u4E2A a",12),Le("b",2,3,"\u62FF\u8D70\u51E0\u4E2A b"),Le("c",2,3,"\u518D\u62FF\u8D70\u51E0\u4E2A c"),qn("sub","\u770B\u51CF\u6CD5"),qn("div","\u770B\u9664\u6CD5",!1),qn("go","\u5148\u62FF\u8D70 b \u25B6")],enter(n,{instant:t}){_d(n,"sub",t)},change(n){n.local.phase=0,n.local.which==="sub"?(Pc(n,!1),n.setButton("go",{label:"\u5148\u62FF\u8D70 b \u25B6"})):(Md(n),Na(n,!1),n.setButton("go",{label:"\u5148\u5206\u5230\u5927\u76D8 \u25B6"}))},async click(n,t){t==="sub"||t==="div"?_d(n,t,!1):n.local.which==="sub"?await $x(n):await Zx(n)}},{title:"0 \u548C 1 \u7684\u79D8\u5BC6",text:"0 \u548C 1 \u5F88\u7279\u522B\uFF1Aa \u52A0 0 \u8FD8\u662F a\uFF0Ca \u51CF a \u7B49\u4E8E 0\uFF0Ca \u4E58 0 \u7B49\u4E8E 0\uFF0Ca \u9664\u4EE5 1 \u8FD8\u662F a\u3002\u7528\u5B57\u6BCD\u5199\u4E00\u904D\uFF0C\u4E00\u773C\u5C31\u8BB0\u4F4F\u3002",tip:"\u8BFB\u4E00\u8BFB\u53F3\u8FB9\u7684\u56DB\u4E2A\u5F0F\u5B50\u3002",formula:()=>[{small:!0,text:"a + 0 = a\u3000\u3000a \u2212 a = 0"},{small:!0,text:"a \xD7 0 = 0\u3000\u3000a \xF7 1 = a"}],controls:[],enter(n,{instant:t}){let e=["a + 0","a \xD7 0","a \u2212 a","a \xF7 1"],i=["= a","= 0","= 0","= a"];e.forEach((s,r)=>{let a=r%2===0?-2.5:1.6,o=r<2?-1.3:1;xn(n,"r"+r,s,{y:.4,z:o,x:a,size:.75,gap:.9,instant:t}),vt(n,"k"+r,i[r],[a+1.75,.5,o],{cls:"big tint",color:De})}),zt(n,{pos:[0,5.8,9.4],target:[0,.3,0]},t)}}],questions:[{op:"+",type:"choice",text:"\u5728\u62EC\u53F7\u91CC\u586B\u4E0A\u5408\u9002\u7684\u5B57\u6BCD\uFF1Aa + b =\uFF08 \uFF09+ a",options:["b","a","a + b","ab"],answer:0,hint:"\u52A0\u6CD5\u4EA4\u6362\u5F8B\uFF1A\u4EA4\u6362\u4E24\u4E2A\u52A0\u6570\u7684\u4F4D\u7F6E\uFF0C\u7ED3\u679C\u4E0D\u53D8\u3002",explain:"a + b = b + a\uFF0C\u8FD9\u662F\u52A0\u6CD5\u4EA4\u6362\u5F8B\u3002",scene(n){Ia(n,"+",0,!0),vn(n,"pa",3,ue,je(3,-2.4),!0),vn(n,"pb",2,ye,je(2,2.4),!0),vt(n,"la","a",[-2.4,1,0],{cls:"tint",color:ue}),vt(n,"lb","b",[2.4,1,0],{cls:"tint",color:ye}),vt(n,"ans","?",[0,2,-.6],{cls:"big"}),zt(n,{pos:[0,5,8.6],target:[0,.5,0]},!0)},reveal(n){n.reveal("ans","b + a"),Ua(n,"pa",3,ue,je(3,2.4),-2.3),Ua(n,"pb",2,ye,je(2,-2.4),2.3),n.stage.label("la",{anchor:[2.4,1,0]}),n.stage.label("lb",{anchor:[-2.4,1,0]})}},{op:"+",type:"input",text:"\u5F53 a = 2\uFF0Cb = 3 \u65F6\uFF0C\u5206\u522B\u7B97\u4E00\u7B97 a + b \u548C b + a\u3002",inputs:[{label:"a + b =",answer:5},{label:"b + a =",answer:5}],hint:"2 + 3 \u548C 3 + 2\uFF0C\u4EA4\u6362\u4F4D\u7F6E\u7ED3\u679C\u4E00\u6837\u3002",explain:"a + b = 2 + 3 = 5\uFF0Cb + a = 3 + 2 = 5\u3002\u4E24\u8FB9\u76F8\u7B49\uFF0C\u8FD9\u5C31\u662F\u52A0\u6CD5\u4EA4\u6362\u5F8B\u3002",scene(n){Ia(n,"+",0,!0),vn(n,"pa",2,ue,je(2,-1.6),!0),vn(n,"pb",3,ye,je(3,1.6),!0),vt(n,"la","a = 2",[-1.6,1,0],{cls:"tint",color:ue}),vt(n,"lb","b = 3",[1.6,1,0],{cls:"tint",color:ye}),vt(n,"ans","?",[0,2,-.6],{cls:"big"})},reveal(n){n.reveal("ans","\u90FD\u662F 5",{color:De})}},{op:"\xD7",type:"choice",text:"(a \xD7 b) \xD7 c = a \xD7\uFF08 \uFF09",options:["b \xD7 c","b + c","c \xF7 b","b \u2212 c"],answer:0,hint:"\u4E58\u6CD5\u7ED3\u5408\u5F8B\uFF1A\u5148\u628A\u540E\u4E24\u4E2A\u6570\u76F8\u4E58\uFF0C\u7ED3\u679C\u4E0D\u53D8\u3002",explain:"(a \xD7 b) \xD7 c = a \xD7 (b \xD7 c)\uFF0C\u8FD9\u662F\u4E58\u6CD5\u7ED3\u5408\u5F8B\u3002",scene(n){n.values.a=3,n.values.b=2,n.values.c=2,n.local.mode="layer",sr(n,!0),zt(n,{pos:[0,6.2,9],target:[0,1.2,0]},!0)},reveal(n){n.local.mode="slice",sr(n,!1),n.stage.setLabel("top",K("a \xD7 (b \xD7 c)"))}},{op:"\xD7",type:"choice",text:"(a + b) \xD7 c = a \xD7 c +\uFF08 \uFF09",options:["a \xD7 c","b \xD7 c","a + b","b + c"],answer:1,hint:"\u4E58\u6CD5\u5206\u914D\u5F8B\uFF1A\u62EC\u53F7\u91CC\u7684\u6BCF\u4E00\u9879\u90FD\u8981\u5206\u522B\u4E58 c\u3002",explain:"(a + b) \xD7 c = a \xD7 c + b \xD7 c\uFF0C\u8FD9\u662F\u4E58\u6CD5\u5206\u914D\u5F8B\u3002",scene(n){n.values.a=3,n.values.b=2,n.values.c=2,n.local.cut=!1,rr(n,!0),zt(n,{pos:[0,5.8,9],target:[0,.4,0]},!0)},reveal(n){n.local.cut=!0,rr(n,!1)}},{op:"\u2212",type:"judge",text:"a \u2212 b \u2212 c = a \u2212 (b \u2212 c)",answer:!1,hint:"\u8FDE\u7EED\u51CF\u53BB\u4E24\u4E2A\u6570\uFF0C\u7B49\u4E8E\u4E00\u6B21\u51CF\u53BB\u8FD9\u4E24\u4E2A\u6570\u7684\u548C\u3002\u62FF 10 \u2212 2 \u2212 3 \u8BD5\u4E00\u8BD5\u3002",explain:"\u4E0D\u5BF9\uFF0C\u5E94\u8BE5\u662F a \u2212 b \u2212 c = a \u2212 (b + c)\u3002\u4F8B\u5982 10 \u2212 2 \u2212 3 = 5\uFF0C10 \u2212 (2 + 3) = 5\u3002",scene(n){xn(n,"expr","a \u2212 b \u2212 c",{gap:1.12}),vt(n,"ans","?",[0,1.9,0],{cls:"big"})},reveal(n){n.reveal("ans","= a \u2212 (b + c)",{color:ue})}},{op:"\xF7",type:"judge",text:"a \xF7 b \xF7 c = a \xF7 (b \xD7 c)",answer:!0,hint:"\u8FDE\u7EED\u9664\u4EE5\u4E24\u4E2A\u6570\uFF0C\u7B49\u4E8E\u4E00\u6B21\u9664\u4EE5\u8FD9\u4E24\u4E2A\u6570\u7684\u79EF\u3002\u62FF 12 \xF7 2 \xF7 3 \u8BD5\u4E00\u8BD5\u3002",explain:"\u5BF9\u7684\uFF01\u4F8B\u5982 12 \xF7 2 \xF7 3 = 2\uFF0C12 \xF7 (2 \xD7 3) = 2\u3002",scene(n){xn(n,"expr","a \xF7 b \xF7 c",{gap:1.12}),vt(n,"ans","?",[0,1.9,0],{cls:"big"})},reveal(n){n.reveal("ans","= a \xF7 (b \xD7 c)",{color:ue})}},{op:"\xD7",type:"input",text:"\u7528\u4E58\u6CD5\u5206\u914D\u5F8B\u7B97\u4E00\u7B97\uFF1A25 \xD7 (4 + 8) = 25 \xD7 4 + 25 \xD7 8 = \uFF1F",inputs:[{label:"\u7ED3\u679C =",answer:300}],hint:"25 \xD7 4 = 100\uFF0C25 \xD7 8 = 200\uFF0C\u518D\u76F8\u52A0\u3002",explain:"25 \xD7 4 + 25 \xD7 8 = 100 + 200 = 300\u3002",scene(n){xn(n,"expr","25 \xD7 (4 + 8)",{gap:.9,size:.8}),vt(n,"ans","?",[0,1.9,0],{cls:"big"})},reveal(n){n.reveal("ans","= 300",{color:De})}},{op:"mix",type:"choice",text:"\u4E0B\u9762\u54EA\u4E00\u4E2A\u5F0F\u5B50\u662F\u5BF9\u7684\uFF1F",options:["a + 0 = a","a \xD7 1 = 1","a \u2212 a = a","a \xF7 1 = 1"],answer:0,hint:"\u4EFB\u4F55\u6570\u52A0 0 \u8FD8\u662F\u5B83\u81EA\u5DF1\u3002\u518D\u60F3\u60F3 a \xD7 1\u3001a \u2212 a\u3001a \xF7 1 \u5404\u7B49\u4E8E\u51E0\uFF1F",explain:"a + 0 = a \u662F\u5BF9\u7684\u3002\u53E6\u5916\u4E09\u4E2A\u5E94\u8BE5\u662F\uFF1Aa \xD7 1 = a\uFF0Ca \u2212 a = 0\uFF0Ca \xF7 1 = a\u3002",scene(n){xn(n,"expr","a + 0"),vt(n,"ans","?",[0,1.9,0],{cls:"big"})},reveal(n){n.reveal("ans","= a",{color:De})}}]};var ar=[Qu,id,dd,gd,Sd],wd=Object.fromEntries(ar.map(n=>[n.id,n]));var li=n=>document.getElementById(n),He=()=>new Promise(n=>setTimeout(n,0));function or(n,t){let e=n.questions[t],i=e.type||"choice";return i==="input"?e.inputs.map(s=>s.answer):i==="judge"?!!e.answer:e.answer}function Ic(n,t,e=0){let i=n.questions[t],s=i.type||"choice";return s==="input"?i.inputs.map(r=>r.answer+1+e):s==="judge"?!i.answer:(i.answer+1+e)%i.options.length}var Jx=n=>(n.type||"choice")==="input"||(n.type||"choice")==="choice"&&n.options.length>=4;function Ed({app:n,setPaused:t,settle:e,frame:i}){let s=location.hash,r=s.includes("=")?s.slice(s.indexOf("=")+1):"logic",a=li("autotest-result"),o=d=>{a.textContent=JSON.stringify(d),a.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{r==="logic"?c(o):r==="flow"?h(o):r.startsWith("shot:")?u(r.slice(5)):o({error:"unknown mode "+r})}catch(d){o({error:String(d&&d.stack||d)})}async function l(d){let f=n.state().total,g=[];for(let x=0;x<f;x++)d||(n.answer(Ic(n.lesson,x)),e(.3),await He(),g.push(n.state().quiz.correct)),n.answer(or(n.lesson,x)),e(.3),await He(),g.push(n.state().quiz.correct),n.nextQuestion(),e(.8),await He();return g}async function c(d){let f={page:n.page,checks:[],bank:{},steps:[]},g=(x,m,p)=>f.checks.push({name:x,pass:!!m,info:p});try{t(!1);let x=["+","\u2212","\xD7","\xF7"];for(let p of ar){let T={},M=[];p.questions.forEach((v,D)=>{let R=`${p.id} \u7B2C ${D+1} \u9898`,A=v.type||"choice";if(["choice","judge","input"].includes(A)||M.push(R+" \u9898\u578B\u4E0D\u5BF9"),v.op||M.push(R+" \u6CA1\u6709\u8FD0\u7B97\u6807\u8BB0"),T[v.op]=(T[v.op]||0)+1,v.text||M.push(R+" \u6CA1\u6709\u9898\u5E72"),v.explain||M.push(R+" \u6CA1\u6709\u89E3\u6790"),A==="input")(!v.inputs||!v.inputs.length||v.inputs.some(I=>typeof I.answer!="number"))&&M.push(R+" \u586B\u7A7A\u7B54\u6848\u4E0D\u5BF9");else{let I=A==="judge"?2:(v.options||[]).length;A==="choice"&&(!v.options||I<2||new Set(v.options).size!==I)&&M.push(R+" \u9009\u9879\u4E0D\u5BF9"),(A==="judge"?typeof v.answer!="boolean":!(Number.isInteger(v.answer)&&v.answer>=0&&v.answer<I))&&M.push(R+" \u6B63\u786E\u7B54\u6848\u4E0D\u5BF9")}}),f.bank[p.id]={questions:p.questions.length,steps:p.steps.length,ops:T,errors:M},g(`${p.id} \u9898\u5E93\u6709\u6548`,M.length===0,M),g(`${p.id} \u52A0\u51CF\u4E58\u9664\u90FD\u6709\u9898`,x.every(v=>T[v]>0),T)}if(n.page!=="home"){let p=n.state().steps;for(let D=0;D<p;D++){n.goto(D,!0),e(2);let R=[...document.querySelectorAll("input[type=range]")];for(let b of R)for(let P of[b.min,b.max])b.value=P,b.dispatchEvent(new Event("input",{bubbles:!0})),e(1.5);await He();let A=n.state();f.steps.push({step:D+1,sliders:R.map(b=>b.id),values:A.values,formula:A.formula,scene:A.scene}),g(`\u7B2C ${D+1} \u6B65\uFF1A\u8FDB\u5165`,A.step===D&&A.mode==="learn",A.step),g(`\u7B2C ${D+1} \u6B65\uFF1A\u516C\u5F0F\u6709\u5185\u5BB9`,A.formula.length>0&&A.formula.every(Boolean),A.formula);let I=[...document.querySelectorAll(".actions button")];for(let b of I)for(let P=0;P<2&&!(!b.isConnected||b.disabled);P++)b.click(),e(1.6),await He();let w=I[I.length-1];for(let b of I.slice(0,-1))!b.isConnected||b.disabled||(b.click(),e(.6),await He(),w.isConnected&&!w.disabled&&(w.click(),e(1.8),await He()));A=n.state(),g(`\u7B2C ${D+1} \u6B65\uFF1A\u70B9\u5B8C ${I.length} \u4E2A\u6309\u94AE`,A.mode==="learn"&&A.step===D,I.map(b=>b.id)),g(`\u7B2C ${D+1} \u6B65\uFF1A\u6CA1\u6709\u62A5\u9519`,!A.lastError,A.lastError)}n.startQuiz(0,!0),e(1.5);let T=n.state().total;for(let D=0;D<T;D++){let R=n.state();g(`\u7B2C ${D+1} \u9898\uFF1A\u663E\u793A`,R.mode==="quiz"&&R.quiz.index===D&&R.nextDisabled===!0,R.quiz),g(`\u7B2C ${D+1} \u9898\uFF1A\u4E0B\u4E00\u9898\u6309\u94AE\u5148\u4E0D\u53EF\u70B9`,document.getElementById("nextq").disabled===!0,null),n.answer(or(n.lesson,D)),e(.5),await He(),g(`\u7B2C ${D+1} \u9898\uFF1A\u7B54\u5BF9`,n.state().quiz.correct&&document.getElementById("feedback").classList.contains("ok"),li("feedback").textContent),g(`\u7B2C ${D+1} \u9898\uFF1A\u4E0B\u4E00\u9898\u6309\u94AE\u89E3\u9501`,document.getElementById("nextq").disabled===!1,null),n.nextQuestion(),e(1.2),await He()}let M=n.state();g("\u5168\u90E8\u4E00\u6B21\u7B54\u5BF9 \u2192 3 \u9897\u661F",M.mode==="result"&&M.quiz.stars===3&&M.stars===3,{mode:M.mode,quiz:M.quiz,stars:M.stars}),g("\u6210\u7EE9\u9875\u663E\u793A 3 \u9897\u661F",document.querySelector(".big-stars").textContent==="\u2605\u2605\u2605",document.querySelector(".big-stars").textContent);let v=n.lesson.questions.findIndex(Jx);g("\u6709\u4E00\u9053\u80FD\u8FDE\u7740\u7B54\u9519\u591A\u6B21\u7684\u9898",v>=0,v);for(let[D,R]of[[1,2],[3,1]]){n.startQuiz(Math.max(0,v),!0),e(1);for(let I=0;I<D;I++)n.answer(Ic(n.lesson,v,I)),e(.3),await He();g(`\u9519 ${D} \u6B21\uFF1A\u63D0\u793A\u4E3A"\u518D\u60F3\u60F3"`,!n.state().quiz.correct&&li("feedback").classList.contains("no")&&document.getElementById("nextq").disabled===!0,li("feedback").textContent);let A=[];for(let I=Math.max(0,v);I<T;I++)n.answer(or(n.lesson,I)),e(.3),await He(),A.push(n.state().quiz.correct),n.nextQuestion(),e(.8),await He();M=n.state(),g(`\u9519 ${D} \u6B21 \u2192 ${R} \u9897\u661F`,M.quiz.stars===R&&A.every(Boolean)&&M.stars===3,{quiz:M.quiz,trail:A,stars:M.stars})}n.startQuiz(0,!0),e(1),await l(!1),M=n.state(),g("\u6BCF\u9898\u5148\u9519\u540E\u5BF9 \u2192 1 \u9897\u661F",M.mode==="result"&&M.quiz.stars===1&&M.quiz.firstTry===0,M.quiz),n.startQuiz(2,!0),e(1),g("\u6DF1\u94FE\u6253\u5F00\u7B2C 3 \u9898",n.state().quiz.index===2&&n.state().mode==="quiz",n.state().quiz)}let m=n.state();g("\u6CA1\u6709\u8FD0\u884C\u65F6 / \u7740\u8272\u5668\u9519\u8BEF",!m.lastError&&m.shaderErrors.length===0,{lastError:m.lastError,shaderErrors:m.shaderErrors})}catch(x){f.errors=[String(x&&x.stack||x)]}f.pass=!f.errors&&f.checks.every(x=>x.pass),d(f)}async function h(d){let f={page:n.page,checks:[]},g=(m,p,T)=>f.checks.push({name:m,pass:!!p,info:T}),x=m=>m.dispatchEvent(new MouseEvent("click",{bubbles:!0}));try{if(t(!1),n.page!=="home"){n.goto(0,!0),e(1);let p=n.state().steps;for(let v=0;v<p-1;v++)x(document.getElementById("next")),e(1.5),g(`\u4E0B\u4E00\u6B65 \u2192 \u7B2C ${v+2} \u6B65`,n.state().step===v+1&&n.state().mode==="learn",n.state().step);x(document.getElementById("next")),e(1.5),g("\u6700\u540E\u4E00\u6B65\u518D\u70B9 \u2192 \u8FDB\u5165\u5C0F\u7EC3\u4E60",n.state().mode==="quiz"&&n.state().quiz.index===0,n.state().mode),x(document.getElementById("back")),e(1),g("\u56DE\u770B\u8BB2\u89E3 \u2192 \u56DE\u5230\u8BB2\u89E3",n.state().mode==="learn"&&n.state().step===p-1,[n.state().mode,n.state().step]),x(document.getElementById("dots").children[0]),e(1),g("\u70B9\u7B2C 1 \u4E2A\u5706\u70B9 \u2192 \u7B2C 1 \u6B65",n.state().step===0,n.state().step);let T=document.querySelector("input[type=range]");if(T){let v=String(parseInt(T.max,10));T.value=v,T.dispatchEvent(new Event("input",{bubbles:!0})),e(1.5),g("\u6ED1\u5757 input \u4E8B\u4EF6 \u2192 \u72B6\u6001\u548C\u663E\u793A\u540C\u6B65",String(n.state().values[T.id.replace("ctl-","")])===v&&document.querySelector("label[style] .ctl-val").textContent.startsWith(v),n.state().values)}x(document.getElementById("quiz-entry")),e(1.5),g('\u70B9"\u505A\u5C0F\u7EC3\u4E60" \u2192 \u7B2C 1 \u9898',n.state().mode==="quiz"&&n.state().quiz.index===0,n.state().mode);let M=n.state().total;for(let v=0;v<M;v++){let D=n.lesson.questions[v],R=D.type||"choice";if(v===0){let I=Ic(n.lesson,0);R==="input"?D.inputs.forEach((w,b)=>document.getElementById(`ans-${b}`).value=String(I[b])):x(document.querySelector(`#options .opt[data-i="${R==="judge"?I?0:1:I}"]`)),R==="input"&&x(document.getElementById("submit")),e(.4),g("\u7B2C 1 \u9898\uFF1A\u7B54\u9519\u6709\u63D0\u793A",li("feedback").classList.contains("no")&&document.getElementById("nextq").disabled===!0,li("feedback").textContent)}let A=or(n.lesson,v);R==="input"?(D.inputs.forEach((I,w)=>{let b=document.getElementById(`ans-${w}`);b.value=String(A[w]),b.dispatchEvent(new Event("input",{bubbles:!0}))}),x(document.getElementById("submit"))):x(document.querySelector(`#options .opt[data-i="${R==="judge"?A?0:1:A}"]`)),e(.4),g(`\u7B2C ${v+1} \u9898\uFF1A\u70B9\u5BF9\u4E86`,n.state().quiz.correct&&li("feedback").classList.contains("ok"),li("feedback").textContent),x(document.getElementById("nextq")),e(1.2)}g("\u7B54\u5B8C \u2192 \u6210\u7EE9\u9875 2 \u9897\u661F",n.state().mode==="result"&&n.state().quiz.stars===2,n.state().quiz),x(document.getElementById("retry")),e(1),g("\u518D\u7EC3\u4E00\u6B21 \u2192 \u56DE\u5230\u7B2C 1 \u9898",n.state().mode==="quiz"&&n.state().quiz.index===0&&n.state().quiz.wrong===0,n.state().quiz)}else{let p=[...document.querySelectorAll(".lesson-card")];g("\u76EE\u5F55\u6709 5 \u5F20\u8BFE\u7A0B\u5361\u7247",p.length===5,p.length),g("\u5361\u7247\u94FE\u63A5\u6B63\u786E",p.every((T,M)=>T.dataset.href===`lesson${M+1}.html`),p.map(T=>T.dataset.href))}let m=n.state();g("\u6CA1\u6709\u8FD0\u884C\u65F6 / \u7740\u8272\u5668\u9519\u8BEF",!m.lastError&&m.shaderErrors.length===0,{lastError:m.lastError,shaderErrors:m.shaderErrors})}catch(m){f.errors=[String(m&&m.stack||m)]}f.pass=!f.errors&&f.checks.every(m=>m.pass),d(f)}async function u(d){let f=/^q(\d+)(r?)$/.exec(d),g=/^(\d+)(?:@([\w,]+))?$/.exec(d);if(f&&n.page!=="home")n.startQuiz(parseInt(f[1],10)-1,!0),e(2),f[2]&&(n.answer(or(n.lesson,n.state().quiz.index)),e(.8));else if(g&&n.page!=="home"){n.goto(parseInt(g[1],10)-1,!0),e(2.5);for(let m of g[2]?g[2].split(","):[])n.click(m),e(1.8),await He();for(let m=0;m<8;m++)e(1),await He()}t(!0),i();let x=document.createElement("div");x.id="shot-info",x.className="hidden",x.textContent=JSON.stringify(n.state()),document.body.appendChild(x),document.title="SHOT_READY"}}var $n=n=>document.getElementById(n),lr={lastError:null};window.addEventListener("error",n=>{lr.lastError=n.message;let t=document.createElement("div");t.id="boot-log",t.className="hidden",t.textContent="ERROR: "+n.message,document.body.appendChild(t)});window.addEventListener("unhandledrejection",n=>{lr.lastError=String(n.reason&&n.reason.stack||n.reason)});function Kx(n){console.error(n),$n("loading").classList.add("hidden"),$n("errorText").textContent=n&&n.message?n.message:String(n),$n("error").classList.remove("hidden")}function jx(){Ru();let n=document.body.dataset.page||"home",t=$n("scene"),e=$n("topbar"),i=$n("panel"),s=null;try{s=new ea({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{s=null}let r=Nu({canvas:t,renderer:s,labelsEl:$n("labels")});s?(s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setClearColor(0,0),s.shadowMap.enabled=!0,s.shadowMap.type=zl,s.info.autoReset=!1):$n("nogl").classList.remove("hidden");let a=Ou(),o=Bu(),l=n==="home"?Wu({stage:r,topbar:e,panel:i,list:ar,store:o,audio:a,debug:lr}):Gu({stage:r,topbar:e,panel:i,audio:a,store:o,lesson:wd[n],debug:lr});l.start();let c=()=>{let m=window.innerWidth,p=window.innerHeight;r.resize(m,p);let T=i.getBoundingClientRect();T.width<m*.5?r.shift(Math.max(0,(T.right+24)/2),0):r.shift(0,-Math.max(0,(p-T.top)/2+8))};window.addEventListener("resize",c),new ResizeObserver(c).observe(i),c();let h={paused:window.location.hash.includes("pause")},u=performance.now();function d(m){try{s&&s.info.reset(),h.paused||r.update(m),r.render()}catch(p){lr.lastError=p&&p.stack||String(p)}}let f=m=>{let p=Math.min((m-u)/1e3,.05);u=m,d(p),requestAnimationFrame(f)};requestAnimationFrame(f);let g=l.state,x={...l,state:()=>({...g(),calls:s?s.info.render.calls:0,shaderErrors:s?s.info.programs.filter(m=>m.diagnostics).map(m=>m.diagnostics):[],audio:{enabled:a.state.enabled,ctx:a.ctxState()},webgl2:s?s.capabilities.isWebGL2:!1}),setPaused:m=>{h.paused=m},settle:m=>{r.settle(m),d(0)},frame:()=>{u=performance.now(),d(1/60)},renderer:s,stage:r,audio:a};window.__demo=x,$n("loading").classList.add("hidden"),window.location.hash.startsWith("#autotest")&&setTimeout(()=>Ed({app:x,setPaused:x.setPaused,settle:x.settle,frame:x.frame}),50)}setTimeout(()=>{try{jx()}catch(n){Kx(n)}},50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
