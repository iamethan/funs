(()=>{var eu=0,Xl=1,nu=2;var th=1,ml=2,Pn=3,ti=0,Re=1,cn=2,jn=0,Xi=1,tn=2,$l=3,Yl=4,iu=5,mi=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,Za=204,Ka=205,du=206,fu=207,pu=208,mu=209,gu=210,xu=211,_u=212,yu=213,vu=214,Ja=0,ja=1,Qa=2,Ki=3,to=4,eo=5,no=6,io=7,eh=0,Mu=1,bu=2,Qn=0,Su=1,wu=2,Eu=3,gl=4,Tu=5,Au=6,Ru=7;var nh=300,Ji=301,ji=302,so=303,ro=304,Jr=306,Ps=1e3,xi=1001,ao=1002,qe=1003,Cu=1004;var Ys=1005;var xn=1006,_a=1007;var _i=1008;var Nn=1009,ih=1010,sh=1011,Is=1012,xl=1013,yi=1014,_n=1015,Fs=1016,_l=1017,yl=1018,Qi=1020,rh=35902,ah=1021,oh=1022,un=1023,lh=1024,ch=1025,$i=1026,ts=1027,vl=1028,Ml=1029,hh=1030,bl=1031;var Sl=1033,br=33776,Sr=33777,wr=33778,Er=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37808,go=37809,xo=37810,_o=37811,yo=37812,vo=37813,Mo=37814,bo=37815,So=37816,wo=37817,Eo=37818,To=37819,Ao=37820,Ro=37821,Tr=36492,Co=36494,Po=36495,uh=36283,Io=36284,Lo=36285,Do=36286;var Ar=2300,Uo=2301,ya=2302,Zl=2400,Kl=2401,Jl=2402;var Pu=3200,Iu=3201;var dh=0,Lu=1,Kn="",Oe="srgb",bn="srgb-linear",jr="linear",jt="srgb";var Ti=7680;var jl=519,Du=512,Uu=513,Nu=514,fh=515,Fu=516,Ou=517,ku=518,Bu=519,No=35044,ph=35048;var Ql="300 es",Ln=2e3,Rr=2001,ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tc=1234567,As=Math.PI/180,es=180/Math.PI;function Dn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function De(s,t,e){return Math.max(t,Math.min(e,s))}function wl(s,t){return(s%t+t)%t}function zu(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Hu(s,t,e){return s!==t?(e-s)/(t-s):0}function Rs(s,t,e){return(1-e)*s+e*t}function Vu(s,t,e,n){return Rs(s,t,1-Math.exp(-e*n))}function Gu(s,t=1){return t-Math.abs(wl(s,t*2)-t)}function Wu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function qu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Xu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $u(s,t){return s+Math.random()*(t-s)}function Yu(s){return s*(.5-Math.random())}function Zu(s){s!==void 0&&(tc=s);let t=tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ku(s){return s*As}function Ju(s){return s*es}function ju(s){return(s&s-1)===0&&s!==0}function Qu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function td(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ed(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var mh={DEG2RAD:As,RAD2DEG:es,generateUUID:Dn,clamp:De,euclideanModulo:wl,mapLinear:zu,inverseLerp:Hu,lerp:Rs,damp:Vu,pingpong:Gu,smoothstep:Wu,smootherstep:qu,randInt:Xu,randFloat:$u,randFloatSpread:Yu,seededRandom:Zu,degToRad:Ku,radToDeg:Ju,isPowerOfTwo:ju,ceilPowerOfTwo:Qu,floorPowerOfTwo:td,setQuaternionFromProperEuler:ed,normalize:Jt,denormalize:hn},It=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],w=i[4],_=i[7],C=i[2],T=i[5],A=i[8];return r[0]=a*x+o*v+l*C,r[3]=a*m+o*w+l*T,r[6]=a*p+o*_+l*A,r[1]=c*x+h*v+u*C,r[4]=c*m+h*w+u*T,r[7]=c*p+h*_+u*A,r[2]=d*x+f*v+g*C,r[5]=d*m+f*w+g*T,r[8]=d*p+f*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new Nt;function gh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nd(){let s=Cr("canvas");return s.style.display="block",s}var ec={};function Es(s){s in ec||(ec[s]=!0,console.warn(s))}function id(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function sd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xt={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?jr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nc=[.64,.33,.3,.6,.15,.06],ic=[.2126,.7152,.0722],sc=[.3127,.329],rc=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[bn]:{primaries:nc,whitePoint:sc,transfer:jr,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:nc,whitePoint:sc,transfer:jt,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var Ai,Fo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Cr("canvas")),Ai.width=t.width,Ai.height=t.height;let n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ad=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ma(i[a].image)):r.push(Ma(i[a]))}else r=Ma(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ma(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,ke=class s extends ei{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=xi,i=xi,r=xn,a=_i,o=un,l=Nn,c=s.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Dn(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=nh;ke.DEFAULT_ANISOTROPY=1;var Qt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(f+1)/2,C=(p+1)/2,T=(h+d)/4,A=(u+x)/4,P=(g+m)/4;return w>_&&w>C?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=A/n):_>C?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=P/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=P/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let C=Math.sqrt(w),T=Math.atan2(C,p*v);m=Math.sin(m*T)/C,o=Math.sin(o*T)/C}let _=o*v;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba=new L,oc=new Ue,On=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Ks.subVectors(this.max,ms),Ri.subVectors(t.a,ms),Ci.subVectors(t.b,ms),Pi.subVectors(t.c,ms),Wn.subVectors(Ci,Ri),qn.subVectors(Pi,Ci),li.subVectors(Ri,Pi);let e=[0,-Wn.z,Wn.y,0,-qn.z,qn.y,0,-li.z,li.y,Wn.z,0,-Wn.x,qn.z,0,-qn.x,li.z,0,-li.x,-Wn.y,Wn.x,0,-qn.y,qn.x,0,-li.y,li.x,0];return!Sa(e,Ri,Ci,Pi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,Ri,Ci,Pi,Ks))?!1:(Js.crossVectors(Wn,qn),e=[Js.x,Js.y,Js.z],Sa(e,Ri,Ci,Pi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},En=[new L,new L,new L,new L,new L,new L,new L,new L],an=new L,Zs=new On,Ri=new L,Ci=new L,Pi=new L,Wn=new L,qn=new L,li=new L,ms=new L,Ks=new L,Js=new L,ci=new L;function Sa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ci.fromArray(s,r);let o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ld=new On,gs=new L,wa=new L,ni=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(wa)),this.expandByPoint(gs.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new L,Ea=new L,js=new L,Xn=new L,Ta=new L,Qs=new L,Aa=new L,Lr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Ea);let r=t.distanceTo(e)*.5,a=-this.direction.dot(js),o=Xn.dot(this.direction),l=-Xn.dot(js),c=Xn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ea).addScaledVector(js,d),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),i=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,i,r){Ta.subVectors(e,t),Qs.subVectors(n,t),Aa.crossVectors(Ta,Qs);let a=this.direction.dot(Aa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);let l=o*this.direction.dot(Qs.crossVectors(Xn,Qs));if(l<0)return null;let c=o*this.direction.dot(Ta.cross(Xn));if(c<0||l+c>a)return null;let h=-o*Xn.dot(Aa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),$n.crossVectors(n,Ge),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),$n.crossVectors(n,Ge)),$n.normalize(),tr.crossVectors(Ge,$n),i[0]=$n.x,i[4]=tr.x,i[8]=Ge.x,i[1]=$n.y,i[5]=tr.y,i[9]=Ge.y,i[2]=$n.z,i[6]=tr.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],w=n[7],_=n[11],C=n[15],T=i[0],A=i[4],P=i[8],b=i[12],M=i[1],I=i[5],B=i[9],z=i[13],O=i[2],H=i[6],W=i[10],Q=i[14],q=i[3],st=i[7],ht=i[11],Mt=i[15];return r[0]=a*T+o*M+l*O+c*q,r[4]=a*A+o*I+l*H+c*st,r[8]=a*P+o*B+l*W+c*ht,r[12]=a*b+o*z+l*Q+c*Mt,r[1]=h*T+u*M+d*O+f*q,r[5]=h*A+u*I+d*H+f*st,r[9]=h*P+u*B+d*W+f*ht,r[13]=h*b+u*z+d*Q+f*Mt,r[2]=g*T+x*M+m*O+p*q,r[6]=g*A+x*I+m*H+p*st,r[10]=g*P+x*B+m*W+p*ht,r[14]=g*b+x*z+m*Q+p*Mt,r[3]=v*T+w*M+_*O+C*q,r[7]=v*A+w*I+_*H+C*st,r[11]=v*P+w*B+_*W+C*ht,r[15]=v*b+w*z+_*Q+C*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,w=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,C=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=e*v+n*w+i*_+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=w*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=_*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=C*A,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,w=l*h,_=l*u,C=n.x,T=n.y,A=n.z;return i[0]=(1-(x+p))*C,i[1]=(f+_)*C,i[2]=(g-w)*C,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(m+v)*T,i[7]=0,i[8]=(g+w)*A,i[9]=(m-v)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ii.set(i[0],i[1],i[2]).length(),a=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);let c=1/r,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Ln){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(o===Ln)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Rr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ln){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,g,x;if(o===Ln)g=(a+r)*u,x=-2*u;else if(o===Rr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ii=new L,on=new zt,cd=new L(0,0,0),hd=new L(1,1,1),$n=new L,tr=new L,Ge=new L,lc=new zt,cc=new Ue,Be=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Be.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,hc=new L,Li=new Ue,An=new zt,er=new L,xs=new L,dd=new L,fd=new Ue,uc=new L(1,0,0),dc=new L(0,1,0),fc=new L(0,0,1),pc={type:"added"},pd={type:"removed"},Di={type:"childadded",child:null},Ra={type:"childremoved",child:null},ue=class s extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Be,n=new Ue,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Nt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(xs,er,this.up):An.lookAt(er,xs,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(An),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ue.DEFAULT_UP=new L(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new L,Rn=new L,Ca=new L,Cn=new L,Ui=new L,Ni=new L,mc=new L,Pa=new L,Ia=new L,La=new L,Da=new Qt,Ua=new Qt,Na=new Qt,Jn=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),Rn.subVectors(n,e),Ca.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Rn),l=ln.dot(Ca),c=Rn.dot(Rn),h=Rn.dot(Ca),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Da.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Da,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Na,r.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Rn.subVectors(t,e),ln.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),ln.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ui.subVectors(i,n),Ni.subVectors(r,n),Pa.subVectors(t,n);let l=Ui.dot(Pa),c=Ni.dot(Pa);if(l<=0&&c<=0)return e.copy(n);Ia.subVectors(t,i);let h=Ui.dot(Ia),u=Ni.dot(Ia);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ui,a);La.subVectors(t,r);let f=Ui.dot(La),g=Ni.dot(La);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ni,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mc.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(mc,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Ui,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Fa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=wl(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fa(a,r,t+1/3),this.g=Fa(a,r,t),this.b=Fa(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Xt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(De(Ae.r*255,0,255))*65536+Math.round(De(Ae.g*255,0,255))*256+Math.round(De(Ae.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Ae.copy(this),e);let n=Ae.r,i=Ae.g,r=Ae.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Oe){Xt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,i=Ae.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(nr);let n=Rs(Yn.h,nr.h,e),i=Rs(Yn.s,nr.s,e),r=Rs(Yn.l,nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Et;Et.NAMES=xh;var md=0,kn=class extends ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Dn(),this.name="",this.blending=Xi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ka,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new L,ir=new It,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=No,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ir.fromBufferAttribute(this,e),ir.applyMatrix3(t),this.setXY(e,ir.x,ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==No&&(t.usage=this.usage),t}};var Ur=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=0,Qe=new zt,Oa=new ue,Fi=new L,We=new On,_s=new On,ve=new L,Pe=class s extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(We.min,_s.min),We.expandByPoint(ve),ve.addVectors(We.max,_s.max),We.expandByPoint(ve)):(We.expandByPoint(_s.min),We.expandByPoint(_s.max))}We.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ve.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(t,c),ve.add(Fi)),i=Math.max(i,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new It,f=new It,g=new It,x=new L,m=new L;function p(P,b,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(x),o[b].add(x),o[M].add(x),l[P].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,b=v.length;P<b;++P){let M=v[P],I=M.start,B=M.count;for(let z=I,O=I+B;z<O;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let w=new L,_=new L,C=new L,T=new L;function A(P){C.fromBufferAttribute(i,P),T.copy(C);let b=o[P];w.copy(b),w.sub(C.multiplyScalar(C.dot(b))).normalize(),_.crossVectors(T,b);let I=_.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,b=v.length;P<b;++P){let M=v[P],I=M.start,B=M.count;for(let z=I,O=I+B;z<O;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=new zt,hi=new Lr,sr=new ni,xc=new L,rr=new L,ar=new L,or=new L,ka=new L,lr=new L,_c=new L,cr=new L,Pt=class extends ue{constructor(t=new Pe,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ka.fromBufferAttribute(u,t),a?lr.addScaledVector(ka,h):lr.addScaledVector(ka.sub(e),h))}e.add(lr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(sr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(sr,xc)===null||hi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,C=w;_<C;_+=3){let T=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);i=hr(this,p,t,n,c,h,u,T,A,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);i=hr(this,a,t,n,c,h,u,v,w,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,C=w;_<C;_+=3){let T=_,A=_+1,P=_+2;i=hr(this,p,t,n,c,h,u,T,A,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,w=m+1,_=m+2;i=hr(this,a,t,n,c,h,u,v,w,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function xd(s,t,e,n,i,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ti,o),l===null)return null;cr.copy(o),cr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(cr);return c<e.near||c>e.far?null:{distance:c,point:cr.clone(),object:s}}function hr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,rr),s.getVertexPosition(l,ar),s.getVertexPosition(c,or);let h=xd(s,t,e,n,rr,ar,or,_c);if(h){let u=new L;Jn.getBarycoord(_c,rr,ar,or,u),i&&(h.uv=Jn.getInterpolatedAttribute(i,o,l,c,u,new It)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,l,c,u,new It)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Jn.getNormal(rr,ar,or,d.normal),h.face=d,h.barycoord=u}return h}var be=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,m,p,v,w,_,C,T,A,P,b){let M=_/A,I=C/P,B=_/2,z=C/2,O=T/2,H=A+1,W=P+1,Q=0,q=0,st=new L;for(let ht=0;ht<W;ht++){let Mt=ht*I-z;for(let kt=0;kt<H;kt++){let ee=kt*M-B;st[x]=ee*v,st[m]=Mt*w,st[p]=O,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=T>0?1:-1,h.push(st.x,st.y,st.z),u.push(kt/A),u.push(1-ht/P),Q+=1}}for(let ht=0;ht<P;ht++)for(let Mt=0;Mt<A;Mt++){let kt=d+Mt+H*ht,ee=d+Mt+H*(ht+1),Y=d+(Mt+1)+H*(ht+1),et=d+(Mt+1)+H*ht;l.push(kt,ee,et),l.push(ee,Y,et),q+=6}o.addGroup(f,q,b),f+=q,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Le(s){let t={};for(let e=0;e<s.length;e++){let n=ns(s[e]);for(let i in n)t[i]=n[i]}return t}function _d(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _h(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var yd={clone:ns,merge:Le},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fr=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new L,yc=new It,vc=new It,Me=class extends Fr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return es*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,yc,vc),e.subVectors(vc,yc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(As*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oi=-90,ki=1,Bo=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Me(Oi,ki,t,e);i.layers=this.layers,this.add(i);let r=new Me(Oi,ki,t,e);r.layers=this.layers,this.add(r);let a=new Me(Oi,ki,t,e);a.layers=this.layers,this.add(a);let o=new Me(Oi,ki,t,e);o.layers=this.layers,this.add(o);let l=new Me(Oi,ki,t,e);l.layers=this.layers,this.add(l);let c=new Me(Oi,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends ke{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zo=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Or(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:jn});r.uniforms.tEquirect.value=e;let a=new Pt(i,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=xn),new Bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ba=new L,bd=new L,Sd=new Nt,In=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ba.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sd.getNormalMatrix(t),i=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new ni,ur=new L,Ls=class{constructor(t=new In,e=new In,n=new In,i=new In,r=new In,a=new In){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],v=i[13],w=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+v).normalize(),n[3].setComponents(l-a,d-h,m-g,_-v).normalize(),n[4].setComponents(l-o,d-u,m-x,_-w).normalize(),e===Ln)n[5].setComponents(l+o,d+u,m+x,_+w).normalize();else if(e===Rr)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ur.x=i.normal.x>0?t.max.x:t.min.x,ur.y=i.normal.y>0?t.max.y:t.min.y,ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wd(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var yn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let w=0;w<c;w++){let _=w*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,_=v+c*(p+1),C=v+1+c*(p+1),T=v+1+c*p;f.push(w,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dd=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Dp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,Zp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Id,aomap_pars_fragment:Ld,batching_pars_vertex:Dd,batching_vertex:Ud,begin_vertex:Nd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:kd,bumpmap_pars_fragment:Bd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:qd,color_pars_vertex:Xd,color_vertex:$d,common:Yd,cube_uv_reflection_fragment:Zd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:Jd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:_f,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:df,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:xf,lights_toon_fragment:yf,lights_toon_pars_fragment:vf,lights_phong_fragment:Mf,lights_phong_pars_fragment:bf,lights_physical_fragment:Sf,lights_physical_pars_fragment:wf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Af,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:If,map_fragment:Lf,map_pars_fragment:Df,map_particle_fragment:Uf,map_particle_pars_fragment:Nf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:kf,morphcolor_vertex:Bf,morphnormal_vertex:zf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Vf,normal_fragment_begin:Gf,normal_fragment_maps:Wf,normal_pars_fragment:qf,normal_pars_vertex:Xf,normal_vertex:$f,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:np,dithering_fragment:ip,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:up,skinning_pars_vertex:dp,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:xp,tonemapping_pars_fragment:_p,transmission_fragment:yp,transmission_pars_fragment:vp,uv_pars_fragment:Mp,uv_pars_vertex:bp,uv_vertex:Sp,worldpos_vertex:wp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Ip,depth_frag:Lp,distanceRGBA_vert:Dp,distanceRGBA_frag:Up,equirect_vert:Np,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:kp,meshbasic_vert:Bp,meshbasic_frag:zp,meshlambert_vert:Hp,meshlambert_frag:Vp,meshmatcap_vert:Gp,meshmatcap_frag:Wp,meshnormal_vert:qp,meshnormal_frag:Xp,meshphong_vert:$p,meshphong_frag:Yp,meshphysical_vert:Zp,meshphysical_frag:Kp,meshtoon_vert:Jp,meshtoon_frag:jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},nt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},gn={basic:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Le([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Le([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Le([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Le([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Le([nt.points,nt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Le([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Le([nt.common,nt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Le([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Le([nt.sprite,nt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Le([nt.common,nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Le([nt.lights,nt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};gn.physical={uniforms:Le([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var dr={r:0,b:0,g:0},di=new Be,rm=new zt;function am(s,t,e,n,i,r,a){let o=new Et(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function x(v){let w=!1,_=g(v);_===null?p(o,l):_&&_.isColor&&(p(_,1),w=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,w){let _=g(w);_&&(_.isCubeTexture||_.mapping===Jr)?(h===void 0&&(h=new Pt(new be(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ns(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(w.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(di)),h.material.toneMapped=Xt.getTransfer(_.colorSpace)!==jt,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pt(new yn(2,2),new en({name:"BackgroundMaterial",uniforms:ns(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(_.colorSpace)!==jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,w){v.getRGB(dr,_h(s)),n.buffers.color.setClear(dr.r,dr.g,dr.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m}}function om(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(M,I,B,z,O){let H=!1,W=u(z,B,I);r!==W&&(r=W,c(r.object)),H=f(M,z,B,O),H&&g(M,z,B,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(M,I,B,z),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,B){let z=B.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let H=O[I.id];H===void 0&&(H={},O[I.id]=H);let W=H[z];return W===void 0&&(W=d(l()),H[z]=W),W}function d(M){let I=[],B=[],z=[];for(let O=0;O<e;O++)I[O]=0,B[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,I,B,z){let O=r.attributes,H=I.attributes,W=0,Q=B.getAttributes();for(let q in Q)if(Q[q].location>=0){let ht=O[q],Mt=H[q];if(Mt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),ht===void 0||ht.attribute!==Mt||Mt&&ht.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(M,I,B,z){let O={},H=I.attributes,W=0,Q=B.getAttributes();for(let q in Q)if(Q[q].location>=0){let ht=H[q];ht===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let Mt={};Mt.attribute=ht,ht&&ht.data&&(Mt.data=ht.data),O[q]=Mt,W++}r.attributes=O,r.attributesNum=W,r.index=z}function x(){let M=r.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let B=r.newAttributes,z=r.enabledAttributes,O=r.attributeDivisors;B[M]=1,z[M]===0&&(s.enableVertexAttribArray(M),z[M]=1),O[M]!==I&&(s.vertexAttribDivisor(M,I),O[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let B=0,z=I.length;B<z;B++)I[B]!==M[B]&&(s.disableVertexAttribArray(B),I[B]=0)}function w(M,I,B,z,O,H,W){W===!0?s.vertexAttribIPointer(M,I,B,O,H):s.vertexAttribPointer(M,I,B,z,O,H)}function _(M,I,B,z){x();let O=z.attributes,H=B.getAttributes(),W=I.defaultAttributeValues;for(let Q in H){let q=H[Q];if(q.location>=0){let st=O[Q];if(st===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let ht=st.normalized,Mt=st.itemSize,kt=t.get(st);if(kt===void 0)continue;let ee=kt.buffer,Y=kt.type,et=kt.bytesPerElement,xt=Y===s.INT||Y===s.UNSIGNED_INT||st.gpuType===xl;if(st.isInterleavedBufferAttribute){let rt=st.data,Tt=rt.stride,Lt=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<q.locationSize;Bt++)p(q.location+Bt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)m(q.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Bt=0;Bt<q.locationSize;Bt++)w(q.location+Bt,Mt/q.locationSize,Y,ht,Tt*et,(Lt+Mt/q.locationSize*Bt)*et,xt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<q.locationSize;rt++)p(q.location+rt,st.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<q.locationSize;rt++)m(q.location+rt);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let rt=0;rt<q.locationSize;rt++)w(q.location+rt,Mt/q.locationSize,Y,ht,Mt*et,Mt/q.locationSize*rt*et,xt)}}else if(W!==void 0){let ht=W[Q];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(q.location,ht);break;case 3:s.vertexAttrib3fv(q.location,ht);break;case 4:s.vertexAttrib4fv(q.location,ht);break;default:s.vertexAttrib1fv(q.location,ht)}}}}v()}function C(){P();for(let M in n){let I=n[M];for(let B in I){let z=I[B];for(let O in z)h(z[O].object),delete z[O];delete I[B]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let B in I){let z=I[B];for(let O in z)h(z[O].object),delete z[O];delete I[B]}delete n[M.id]}function A(M){for(let I in n){let B=n[I];if(B[M.id]===void 0)continue;let z=B[M.id];for(let O in z)h(z[O].object),delete z[O];delete B[M.id]}}function P(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function lm(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function hm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new In,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,_=p.clippingState||null;l.value=_,_=h(g,d,w,f);for(let C=0;C!==w;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=f;w!==x;++w,_+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function um(s){let t=new WeakMap;function e(a,o){return o===so?a.mapping=Ji:o===ro&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===so||o===ro)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new zo(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var kr=class extends Fr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qi=4,Mc=[.125,.215,.35,.446,.526,.582],gi=20,za=new kr,bc=new Et,Ha=null,Va=0,Ga=0,Wa=!1,pi=(1+Math.sqrt(5))/2,Bi=1/pi,Sc=[new L(-pi,Bi,0),new L(pi,Bi,0),new L(-Bi,0,pi),new L(Bi,0,pi),new L(0,pi,-Bi),new L(0,pi,Bi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Br=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,t.scissorTest=!1,fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Fs,format:un,colorSpace:bn,depthBuffer:!1},i=wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dm(r)),this._blurMaterial=fm(r,t,e)}return i}_compileMaterial(t){let e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,i){let o=new Me(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bc),h.toneMapping=Qn,h.autoClear=!1;let f=new xe({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),g=new Pt(new be,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(bc),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let w=this._cubeSize;fr(i,v*w,p>2?w:0,w,w),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ji||t.mapping===ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;fr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,za)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Sc[(i-r-1)%Sc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);let p=[],v=0;for(let A=0;A<gi;++A){let P=A/x,b=Math.exp(-P*P/2);p.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let _=this._sizeLods[i],C=3*_*(i>w-qi?i-w+qi:0),T=4*(this._cubeSize-_);fr(e,C,T,3*_,2*_),l.setRenderTarget(e),l.render(u,za)}};function dm(s){let t=[],e=[],n=[],i=s,r=s-qi+1+Mc.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-qi?l=Mc[a-s+qi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),w=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,P=T>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(b,x*g*T),w.set(d,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let C=new Pe;C.setAttribute("position",new Ce(v,x)),C.setAttribute("uv",new Ce(w,m)),C.setAttribute("faceIndex",new Ce(_,p)),t.push(C),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wc(s,t,e){let n=new Fn(s,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function fm(s,t,e){let n=new Float32Array(gi),i=new L(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:El(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ec(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Tc(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function pm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===so||l===ro,h=l===Ji||l===ji;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Br(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Br(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gm(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let w=0,_=v.length;w<_;w+=3){let C=v[w+0],T=v[w+1],A=v[w+2];d.push(C,T,T,A,A,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,_=v.length/3-1;w<_;w+=3){let C=w+0,T=w+1,A=w+2;d.push(C,T,T,A,A,C)}}else return;let m=new(gh(d)?Nr:Ur)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function xm(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _m(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ym(s,t,e){let n=new WeakMap,i=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let _=o.attributes.position.count*w,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*C*4*u),A=new Ir(T,_,C,u);A.type=_n,A.needsUpdate=!0;let P=w*4;for(let M=0;M<u;M++){let I=m[M],B=p[M],z=v[M],O=_*C*4*M;for(let H=0;H<I.count;H++){let W=H*P;f===!0&&(i.fromBufferAttribute(I,H),T[O+W+0]=i.x,T[O+W+1]=i.y,T[O+W+2]=i.z,T[O+W+3]=0),g===!0&&(i.fromBufferAttribute(B,H),T[O+W+4]=i.x,T[O+W+5]=i.y,T[O+W+6]=i.z,T[O+W+7]=0),x===!0&&(i.fromBufferAttribute(z,H),T[O+W+8]=i.x,T[O+W+9]=i.y,T[O+W+10]=i.z,T[O+W+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new It(_,C)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vm(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var zr=class extends ke{constructor(t,e,n,i,r,a,o,l,c,h=$i){if(h!==$i&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=yi),n===void 0&&h===ts&&(n=Qi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vh=new ke,Ac=new zr(1,1),Mh=new Ir,bh=new ko,Sh=new Or,Rc=[],Cc=[],Pc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function cs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Rc[i];if(r===void 0&&(r=new Float32Array(i),Rc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qr(s,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Mm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function Sm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function Em(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Lc.set(n),s.uniformMatrix2fv(this.addr,!1,Lc),ye(e,n)}}function Tm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Ic.set(n),s.uniformMatrix3fv(this.addr,!1,Ic),ye(e,n)}}function Am(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Pc.set(n),s.uniformMatrix4fv(this.addr,!1,Pc),ye(e,n)}}function Rm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function Im(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function Lm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function Um(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function Nm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function Fm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ac.compareFunction=fh,r=Ac):r=vh,e.setTexture2D(t||r,i)}function Om(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bh,i)}function km(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sh,i)}function Bm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Mh,i)}function zm(s){switch(s){case 5126:return Mm;case 35664:return bm;case 35665:return Sm;case 35666:return wm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return Cm;case 35668:case 35672:return Pm;case 35669:case 35673:return Im;case 5125:return Lm;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Bm}}function Hm(s,t){s.uniform1fv(this.addr,t)}function Vm(s,t){let e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Gm(s,t){let e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Wm(s,t){let e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function qm(s,t){let e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xm(s,t){let e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $m(s,t){let e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ym(s,t){s.uniform1iv(this.addr,t)}function Zm(s,t){s.uniform2iv(this.addr,t)}function Km(s,t){s.uniform3iv(this.addr,t)}function Jm(s,t){s.uniform4iv(this.addr,t)}function jm(s,t){s.uniform1uiv(this.addr,t)}function Qm(s,t){s.uniform2uiv(this.addr,t)}function t0(s,t){s.uniform3uiv(this.addr,t)}function e0(s,t){s.uniform4uiv(this.addr,t)}function n0(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||vh,r[a])}function i0(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bh,r[a])}function s0(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Sh,r[a])}function r0(s,t,e){let n=this.cache,i=t.length,r=Qr(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function a0(s){switch(s){case 5126:return Hm;case 35664:return Vm;case 35665:return Gm;case 35666:return Wm;case 35674:return qm;case 35675:return Xm;case 35676:return $m;case 5124:case 35670:return Ym;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return jm;case 36294:return Qm;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}var Ho=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}},Vo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a0(e.type)}},Go=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Dc(s,t){s.seq.push(t),s.map[t.id]=t}function o0(s,t,e){let n=s.name,i=n.length;for(qa.lastIndex=0;;){let r=qa.exec(n),a=qa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Dc(e,c===void 0?new Ho(o,s,t):new Vo(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Go(o),Dc(e,u)),e=u}}}var Zi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);o0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Uc(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var l0=37297,c0=0;function h0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nc=new Nt;function u0(s){Xt._getMatrix(Nc,Xt.workingColorSpace,s);let t=`mat3( ${Nc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(s)){case jr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Fc(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+h0(s.getShaderSource(t),a)}else return i}function d0(s,t){let e=u0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f0(s,t){let e;switch(t){case Su:e="Linear";break;case wu:e="Reinhard";break;case Eu:e="Cineon";break;case gl:e="ACESFilmic";break;case Au:e="AgX";break;case Ru:e="Neutral";break;case Tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pr=new L;function p0(){Xt.getLuminanceCoefficients(pr);let s=pr.x.toFixed(4),t=pr.y.toFixed(4),e=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function g0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ts(s){return s!==""}function Oc(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(s){return s.replace(_0,v0)}var y0=new Map;function v0(s,t){let e=Ot[t];if(e===void 0){let n=y0.get(t);if(n!==void 0)e=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wo(e)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(s){return s.replace(M0,b0)}function b0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function S0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case ji:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function T0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case bu:t="ENVMAP_BLENDING_ADD";break}return t}function A0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function R0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S0(e),c=w0(e),h=E0(e),u=T0(e),d=A0(e),f=m0(e),g=g0(r),x=i.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Qn?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),a=Wo(a),a=Oc(a,e),a=kc(a,e),o=Wo(o),o=Oc(o,e),o=kc(o,e),a=Bc(a),o=Bc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+m+a,_=v+p+o,C=Uc(i,i.VERTEX_SHADER,w),T=Uc(i,i.FRAGMENT_SHADER,_);i.attachShader(x,C),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(C).trim(),O=i.getShaderInfoLog(T).trim(),H=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,T);else{let Q=Fc(i,C,"vertex"),q=Fc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+Q+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||O==="")&&(W=!1);W&&(I.diagnostics={runnable:H,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(C),i.deleteShader(T),P=new Zi(i,x),b=x0(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,l0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var C0=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xo(t),e.set(t,n)),n}},Xo=class{constructor(t){this.id=C0++,this.code=t,this.usedTimes=0}};function P0(s,t,e,n,i,r,a){let o=new Dr,l=new qo,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,B,z){let O=B.fog,H=z.geometry,W=b.isMeshStandardMaterial?B.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),q=Q&&Q.mapping===Jr?Q.image.height:null,st=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Mt=ht!==void 0?ht.length:0,kt=0;H.morphAttributes.position!==void 0&&(kt=1),H.morphAttributes.normal!==void 0&&(kt=2),H.morphAttributes.color!==void 0&&(kt=3);let ee,Y,et,xt;if(st){let Kt=gn[st];ee=Kt.vertexShader,Y=Kt.fragmentShader}else ee=b.vertexShader,Y=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),xt=l.getFragmentShaderID(b);let rt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Bt=z.isBatchedMesh===!0,de=!!b.map,Wt=!!b.matcap,pe=!!Q,F=!!b.aoMap,Je=!!b.lightMap,Ht=!!b.bumpMap,Vt=!!b.normalMap,St=!!b.displacementMap,re=!!b.emissiveMap,bt=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,Z=b.dispersion>0,J=b.iridescence>0,$=b.sheen>0,_t=b.transmission>0,at=S&&!!b.anisotropyMap,ut=k&&!!b.clearcoatMap,qt=k&&!!b.clearcoatNormalMap,j=k&&!!b.clearcoatRoughnessMap,dt=J&&!!b.iridescenceMap,wt=J&&!!b.iridescenceThicknessMap,At=$&&!!b.sheenColorMap,ft=$&&!!b.sheenRoughnessMap,Gt=!!b.specularMap,Ft=!!b.specularColorMap,ne=!!b.specularIntensityMap,D=_t&&!!b.transmissionMap,it=_t&&!!b.thicknessMap,X=!!b.gradientMap,K=!!b.alphaMap,ct=b.alphaTest>0,ot=!!b.alphaHash,Dt=!!b.extensions,fe=Qn;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(fe=s.toneMapping);let Ee={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:Y,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:bn,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:Wt,envMap:pe,envMapMode:pe&&Q.mapping,envMapCubeUVHeight:q,aoMap:F,lightMap:Je,bumpMap:Ht,normalMap:Vt,displacementMap:d&&St,emissiveMap:re,normalMapObjectSpace:Vt&&b.normalMapType===Lu,normalMapTangentSpace:Vt&&b.normalMapType===dh,metalnessMap:bt,roughnessMap:R,anisotropy:S,anisotropyMap:at,clearcoat:k,clearcoatMap:ut,clearcoatNormalMap:qt,clearcoatRoughnessMap:j,dispersion:Z,iridescence:J,iridescenceMap:dt,iridescenceThicknessMap:wt,sheen:$,sheenColorMap:At,sheenRoughnessMap:ft,specularMap:Gt,specularColorMap:Ft,specularIntensityMap:ne,transmission:_t,transmissionMap:D,thicknessMap:it,gradientMap:X,opaque:b.transparent===!1&&b.blending===Xi&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:ot,combine:b.combine,mapUv:de&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:Je&&x(b.lightMap.channel),bumpMapUv:Ht&&x(b.bumpMap.channel),normalMapUv:Vt&&x(b.normalMap.channel),displacementMapUv:St&&x(b.displacementMap.channel),emissiveMapUv:re&&x(b.emissiveMap.channel),metalnessMapUv:bt&&x(b.metalnessMap.channel),roughnessMapUv:R&&x(b.roughnessMap.channel),anisotropyMapUv:at&&x(b.anisotropyMap.channel),clearcoatMapUv:ut&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(b.sheenRoughnessMap.channel),specularMapUv:Gt&&x(b.specularMap.channel),specularColorMapUv:Ft&&x(b.specularColorMap.channel),specularIntensityMapUv:ne&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:it&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Vt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(de||K),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===jt,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(b.emissiveMap.colorSpace)===jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===Re,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(M,b),w(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function w(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let M=g[b.type],I;if(M){let B=gn[M];I=yd.clone(B.uniforms)}else I=b.uniforms;return I}function C(b,M){let I;for(let B=0,z=h.length;B<z;B++){let O=h[B];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new R0(s,M,b,r),h.push(I)),I}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function I0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function L0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Hc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Vc(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||L0),n.length>1&&n.sort(d||Hc),i.length>1&&i.sort(d||Hc)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function D0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Vc,s.set(n,[a])):i>=r.length?(a=new Vc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function U0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Et};break;case"SpotLight":e={position:new L,direction:new L,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function N0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var F0=0;function O0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k0(s){let t=new U0,e=N0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new zt,a=new zt;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,w=0,_=0,C=0,T=0,A=0;c.sort(O0);for(let b=0,M=c.length;b<M;b++){let I=c[b],B=I.color,z=I.intensity,O=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*z,u+=B.g*z,d+=B.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);A++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,q=e.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(B).multiplyScalar(z),W.distance=O,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[x]=W;let Q=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,Q.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=Q.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=H,_++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(B).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Q=I.shadow,q=e.get(I);q.shadowIntensity=Q.intensity,q.shadowBias=Q.bias,q.shadowNormalBias=Q.normalBias,q.shadowRadius=Q.radius,q.shadowMapSize=Q.mapSize,q.shadowCameraNear=Q.camera.near,q.shadowCameraFar=Q.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=A,n.version=F0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let w=c[p];if(w.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(w.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Gc(s){let t=new k0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function B0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Gc(s),t.set(i,[o])):r>=a.length?(o=new Gc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $o=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function V0(s,t,e){let n=new Ls,i=new It,r=new It,a=new Qt,o=new $o({depthPacking:Iu}),l=new Yo,c={},h=e.maxTextureSize,u={[ti]:Re,[Re]:ti,[cn]:cn},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:z0,fragmentShader:H0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(T,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),B=s.state;B.setBlending(jn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=p!==Pn&&this.type===Pn,O=p===Pn&&this.type!==Pn;for(let H=0,W=T.length;H<W;H++){let Q=T[H],q=Q.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let st=q.getFrameExtents();if(i.multiply(st),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,q.mapSize.y=r.y)),q.map===null||z===!0||O===!0){let Mt=this.type!==Pn?{minFilter:qe,magFilter:qe}:{};q.map!==null&&q.map.dispose(),q.map=new Fn(i.x,i.y,Mt),q.map.texture.name=Q.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let ht=q.getViewportCount();for(let Mt=0;Mt<ht;Mt++){let kt=q.getViewport(Mt);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),B.viewport(a),q.updateMatrices(Q,Mt),n=q.getFrustum(),_(A,P,q.camera,Q,this.type)}q.isPointLightShadow!==!0&&this.type===Pn&&v(q,P),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,M,I)};function v(T,A){let P=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,P,f,x,null)}function w(T,A,P,b){let M=null,I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=P.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=M.uuid,z=A.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let H=O[z];H===void 0&&(H=M.clone(),O[z]=H,A.addEventListener("dispose",C)),M=H}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Pn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=s.properties.get(M);B.light=P}return M}function _(T,A,P,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let z=t.update(T),O=T.material;if(Array.isArray(O)){let H=z.groups;for(let W=0,Q=H.length;W<Q;W++){let q=H[W],st=O[q.materialIndex];if(st&&st.visible){let ht=w(T,st,b,M);T.onBeforeShadow(s,T,A,P,z,ht,q),s.renderBufferDirect(P,null,z,ht,T,q),T.onAfterShadow(s,T,A,P,z,ht,q)}}}else if(O.visible){let H=w(T,O,b,M);T.onBeforeShadow(s,T,A,P,z,H,null),s.renderBufferDirect(P,null,z,H,T,null),T.onAfterShadow(s,T,A,P,z,H,null)}}let B=T.children;for(let z=0,O=B.length;z<O;z++)_(B[z],A,P,b,M)}function C(T){T.target.removeEventListener("dispose",C);for(let P in c){let b=c[P],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var G0={[Ja]:ja,[Qa]:no,[to]:io,[Ki]:eo,[ja]:Ja,[no]:Qa,[io]:to,[eo]:Ki};function W0(s,t){function e(){let D=!1,it=new Qt,X=null,K=new Qt(0,0,0,0);return{setMask:function(ct){X!==ct&&!D&&(s.colorMask(ct,ct,ct,ct),X=ct)},setLocked:function(ct){D=ct},setClear:function(ct,ot,Dt,fe,Ee){Ee===!0&&(ct*=fe,ot*=fe,Dt*=fe),it.set(ct,ot,Dt,fe),K.equals(it)===!1&&(s.clearColor(ct,ot,Dt,fe),K.copy(it))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,it=!1,X=null,K=null,ct=null;return{setReversed:function(ot){if(it!==ot){let Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let fe=ct;ct=null,this.setClear(fe)}it=ot},getReversed:function(){return it},setTest:function(ot){ot?rt(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(ot){X!==ot&&!D&&(s.depthMask(ot),X=ot)},setFunc:function(ot){if(it&&(ot=G0[ot]),K!==ot){switch(ot){case Ja:s.depthFunc(s.NEVER);break;case ja:s.depthFunc(s.ALWAYS);break;case Qa:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case to:s.depthFunc(s.EQUAL);break;case eo:s.depthFunc(s.GEQUAL);break;case no:s.depthFunc(s.GREATER);break;case io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ot}},setLocked:function(ot){D=ot},setClear:function(ot){ct!==ot&&(it&&(ot=1-ot),s.clearDepth(ot),ct=ot)},reset:function(){D=!1,X=null,K=null,ct=null,it=!1}}}function i(){let D=!1,it=null,X=null,K=null,ct=null,ot=null,Dt=null,fe=null,Ee=null;return{setTest:function(Kt){D||(Kt?rt(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(Kt){it!==Kt&&!D&&(s.stencilMask(Kt),it=Kt)},setFunc:function(Kt,sn,Sn){(X!==Kt||K!==sn||ct!==Sn)&&(s.stencilFunc(Kt,sn,Sn),X=Kt,K=sn,ct=Sn)},setOp:function(Kt,sn,Sn){(ot!==Kt||Dt!==sn||fe!==Sn)&&(s.stencilOp(Kt,sn,Sn),ot=Kt,Dt=sn,fe=Sn)},setLocked:function(Kt){D=Kt},setClear:function(Kt){Ee!==Kt&&(s.clearStencil(Kt),Ee=Kt)},reset:function(){D=!1,it=null,X=null,K=null,ct=null,ot=null,Dt=null,fe=null,Ee=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,w=null,_=null,C=null,T=null,A=new Et(0,0,0),P=0,b=!1,M=null,I=null,B=null,z=null,O=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Q>=2);let st=null,ht={},Mt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ee=new Qt().fromArray(Mt),Y=new Qt().fromArray(kt);function et(D,it,X,K){let ct=new Uint8Array(4),ot=s.createTexture();s.bindTexture(D,ot),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<X;Dt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(it+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ot}let xt={};xt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Ki),Ht(!1),Vt(Xl),rt(s.CULL_FACE),F(jn);function rt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Tt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Lt(D,it){return u[D]!==it?(s.bindFramebuffer(D,it),u[D]=it,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function Bt(D,it){let X=f,K=!1;if(D){X=d.get(it),X===void 0&&(X=[],d.set(it,X));let ct=D.textures;if(X.length!==ct.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Dt=ct.length;ot<Dt;ot++)X[ot]=s.COLOR_ATTACHMENT0+ot;X.length=ct.length,K=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,K=!0);K&&s.drawBuffers(X)}function de(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Wt={[mi]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};Wt[au]=s.MIN,Wt[ou]=s.MAX;let pe={[lu]:s.ZERO,[cu]:s.ONE,[hu]:s.SRC_COLOR,[Za]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[Ka]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[xu]:s.CONSTANT_COLOR,[_u]:s.ONE_MINUS_CONSTANT_COLOR,[yu]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function F(D,it,X,K,ct,ot,Dt,fe,Ee,Kt){if(D===jn){x===!0&&(Tt(s.BLEND),x=!1);return}if(x===!1&&(rt(s.BLEND),x=!0),D!==iu){if(D!==m||Kt!==b){if((p!==mi||_!==mi)&&(s.blendEquation(s.FUNC_ADD),p=mi,_=mi),Kt)switch(D){case Xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFunc(s.ONE,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $l:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,w=null,C=null,T=null,A.set(0,0,0),P=0,m=D,b=Kt}return}ct=ct||it,ot=ot||X,Dt=Dt||K,(it!==p||ct!==_)&&(s.blendEquationSeparate(Wt[it],Wt[ct]),p=it,_=ct),(X!==v||K!==w||ot!==C||Dt!==T)&&(s.blendFuncSeparate(pe[X],pe[K],pe[ot],pe[Dt]),v=X,w=K,C=ot,T=Dt),(fe.equals(A)===!1||Ee!==P)&&(s.blendColor(fe.r,fe.g,fe.b,Ee),A.copy(fe),P=Ee),m=D,b=!1}function Je(D,it){D.side===cn?Tt(s.CULL_FACE):rt(s.CULL_FACE);let X=D.side===Re;it&&(X=!X),Ht(X),D.blending===Xi&&D.transparent===!1?F(jn):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function Vt(D){D!==eu?(rt(s.CULL_FACE),D!==I&&(D===Xl?s.cullFace(s.BACK):D===nu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),I=D}function St(D){D!==B&&(W&&s.lineWidth(D),B=D)}function re(D,it,X){D?(rt(s.POLYGON_OFFSET_FILL),(z!==it||O!==X)&&(s.polygonOffset(it,X),z=it,O=X)):Tt(s.POLYGON_OFFSET_FILL)}function bt(D){D?rt(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function R(D){D===void 0&&(D=s.TEXTURE0+H-1),st!==D&&(s.activeTexture(D),st=D)}function S(D,it,X){X===void 0&&(st===null?X=s.TEXTURE0+H-1:X=st);let K=ht[X];K===void 0&&(K={type:void 0,texture:void 0},ht[X]=K),(K.type!==D||K.texture!==it)&&(st!==X&&(s.activeTexture(X),st=X),s.bindTexture(D,it||xt[D]),K.type=D,K.texture=it)}function k(){let D=ht[st];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(D){ee.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function ft(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Gt(D,it){let X=c.get(it);X===void 0&&(X=new WeakMap,c.set(it,X));let K=X.get(D);K===void 0&&(K=s.getUniformBlockIndex(it,D.name),X.set(D,K))}function Ft(D,it){let K=c.get(it).get(D);l.get(it)!==K&&(s.uniformBlockBinding(it,K,D.__bindingPointIndex),l.set(it,K))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,ht={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,w=null,_=null,C=null,T=null,A=new Et(0,0,0),P=0,b=!1,M=null,I=null,B=null,z=null,O=null,ee.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:Lt,drawBuffers:Bt,useProgram:de,setBlending:F,setMaterial:Je,setFlipSided:Ht,setCullFace:Vt,setLineWidth:St,setPolygonOffset:re,setScissorTest:bt,activeTexture:R,bindTexture:S,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:dt,texImage3D:wt,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:qt,texStorage3D:j,texSubImage2D:$,texSubImage3D:_t,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:At,viewport:ft,reset:ne}}function Wc(s,t,e,n){let i=q0(n);switch(e){case ah:return s*t;case lh:return s*t;case ch:return s*t*2;case vl:return s*t/i.components*i.byteLength;case Ml:return s*t/i.components*i.byteLength;case hh:return s*t*2/i.components*i.byteLength;case bl:return s*t*2/i.components*i.byteLength;case oh:return s*t*3/i.components*i.byteLength;case un:return s*t*4/i.components*i.byteLength;case Sl:return s*t*4/i.components*i.byteLength;case br:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(s,16)*Math.max(t,8)/4;case oo:case co:return Math.max(s,8)*Math.max(t,8)/2;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Tr:case Co:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*16;case uh:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Lo:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(s){switch(s){case Nn:case ih:return{byteLength:1,components:1};case Is:case sh:case Fs:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case yi:case xl:case _n:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function X0(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):Cr("canvas")}function x(R,S,k){let Z=1,J=bt(R);if((J.width>k||J.height>k)&&(Z=k/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(Z*J.width),_t=Math.floor(Z*J.height);u===void 0&&(u=g($,_t));let at=S?g($,_t):u;return at.width=$,at.height=_t,at.getContext("2d").drawImage(R,0,0,$,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+_t+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,S,k,Z,J=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),S===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),S===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){let _t=J?jr:Xt.getTransfer(Z);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=_t===jt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,S){let k;return R?S===null||S===yi||S===Qi?k=s.DEPTH24_STENCIL8:S===_n?k=s.DEPTH32F_STENCIL8:S===Is&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===Qi?k=s.DEPTH_COMPONENT24:S===_n?k=s.DEPTH_COMPONENT32F:S===Is&&(k=s.DEPTH_COMPONENT16),k}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==qe&&R.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function T(R){let S=R.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function A(R){let S=R.target;S.removeEventListener("dispose",A),M(S)}function P(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,Z=d.get(k);if(Z){let J=Z[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(R),Object.keys(Z).length===0&&d.delete(k)}n.remove(R)}function b(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let k=R.source,Z=d.get(k);delete Z[S.__cacheKey],a.memory.textures--}function M(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let J=0;J<S.__webglFramebuffer[Z].length;J++)s.deleteFramebuffer(S.__webglFramebuffer[Z][J]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=R.textures;for(let Z=0,J=k.length;Z<J;Z++){let $=n.get(k[Z]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(R)}let I=0;function B(){I=0}function z(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function H(R,S){let k=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,R,S);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+S)}function W(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+S)}function Q(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,S);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+S)}function q(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){et(k,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+S)}let st={[Ps]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},ht={[qe]:s.NEAREST,[Cu]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[_a]:s.LINEAR_MIPMAP_NEAREST,[_i]:s.LINEAR_MIPMAP_LINEAR},Mt={[Du]:s.NEVER,[Bu]:s.ALWAYS,[Uu]:s.LESS,[fh]:s.LEQUAL,[Nu]:s.EQUAL,[ku]:s.GEQUAL,[Fu]:s.GREATER,[Ou]:s.NOTEQUAL};function kt(R,S){if(S.type===_n&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===_a||S.magFilter===Ys||S.magFilter===_i||S.minFilter===xn||S.minFilter===_a||S.minFilter===Ys||S.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,st[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ht[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qe||S.minFilter!==Ys&&S.minFilter!==_i||S.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",T));let Z=S.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let $=O(S);if($!==R.__cacheKey){J[$]===void 0&&(J[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[$].usedTimes++;let _t=J[R.__cacheKey];_t!==void 0&&(J[R.__cacheKey].usedTimes--,_t.usedTimes===0&&b(S)),R.__cacheKey=$,R.__webglTexture=J[$].texture}return k}function Y(R,S,k){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let J=ee(R,S),$=S.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+k);let _t=n.get($);if($.version!==_t.__version||J===!0){e.activeTexture(s.TEXTURE0+k);let at=Xt.getPrimaries(Xt.workingColorSpace),ut=S.colorSpace===Kn?null:Xt.getPrimaries(S.colorSpace),qt=S.colorSpace===Kn||at===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let j=x(S.image,!1,i.maxTextureSize);j=re(S,j);let dt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),At=w(S.internalFormat,dt,wt,S.colorSpace,S.isVideoTexture);kt(Z,S);let ft,Gt=S.mipmaps,Ft=S.isVideoTexture!==!0,ne=_t.__version===void 0||J===!0,D=$.dataReady,it=C(S,j);if(S.isDepthTexture)At=_(S.format===ts,S.type),ne&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,At,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,At,j.width,j.height,0,dt,wt,null));else if(S.isDataTexture)if(Gt.length>0){Ft&&ne&&e.texStorage2D(s.TEXTURE_2D,it,At,Gt[0].width,Gt[0].height);for(let X=0,K=Gt.length;X<K;X++)ft=Gt[X],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,wt,ft.data):e.texImage2D(s.TEXTURE_2D,X,At,ft.width,ft.height,0,dt,wt,ft.data);S.generateMipmaps=!1}else Ft?(ne&&e.texStorage2D(s.TEXTURE_2D,it,At,j.width,j.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,j.width,j.height,dt,wt,j.data)):e.texImage2D(s.TEXTURE_2D,0,At,j.width,j.height,0,dt,wt,j.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,At,Gt[0].width,Gt[0].height,j.depth);for(let X=0,K=Gt.length;X<K;X++)if(ft=Gt[X],S.format!==un)if(dt!==null)if(Ft){if(D)if(S.layerUpdates.size>0){let ct=Wc(ft.width,ft.height,S.format,S.type);for(let ot of S.layerUpdates){let Dt=ft.data.subarray(ot*ct/ft.data.BYTES_PER_ELEMENT,(ot+1)*ct/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ot,ft.width,ft.height,1,dt,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,j.depth,dt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,At,ft.width,ft.height,j.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ft.width,ft.height,j.depth,dt,wt,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,At,ft.width,ft.height,j.depth,0,dt,wt,ft.data)}else{Ft&&ne&&e.texStorage2D(s.TEXTURE_2D,it,At,Gt[0].width,Gt[0].height);for(let X=0,K=Gt.length;X<K;X++)ft=Gt[X],S.format!==un?dt!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,X,At,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ft.width,ft.height,dt,wt,ft.data):e.texImage2D(s.TEXTURE_2D,X,At,ft.width,ft.height,0,dt,wt,ft.data)}else if(S.isDataArrayTexture)if(Ft){if(ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,it,At,j.width,j.height,j.depth),D)if(S.layerUpdates.size>0){let X=Wc(j.width,j.height,S.format,S.type);for(let K of S.layerUpdates){let ct=j.data.subarray(K*X/j.data.BYTES_PER_ELEMENT,(K+1)*X/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,j.width,j.height,1,dt,wt,ct)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,wt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,j.width,j.height,j.depth,0,dt,wt,j.data);else if(S.isData3DTexture)Ft?(ne&&e.texStorage3D(s.TEXTURE_3D,it,At,j.width,j.height,j.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,wt,j.data)):e.texImage3D(s.TEXTURE_3D,0,At,j.width,j.height,j.depth,0,dt,wt,j.data);else if(S.isFramebufferTexture){if(ne)if(Ft)e.texStorage2D(s.TEXTURE_2D,it,At,j.width,j.height);else{let X=j.width,K=j.height;for(let ct=0;ct<it;ct++)e.texImage2D(s.TEXTURE_2D,ct,At,X,K,0,dt,wt,null),X>>=1,K>>=1}}else if(Gt.length>0){if(Ft&&ne){let X=bt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,it,At,X.width,X.height)}for(let X=0,K=Gt.length;X<K;X++)ft=Gt[X],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,dt,wt,ft):e.texImage2D(s.TEXTURE_2D,X,At,dt,wt,ft);S.generateMipmaps=!1}else if(Ft){if(ne){let X=bt(j);e.texStorage2D(s.TEXTURE_2D,it,At,X.width,X.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,wt,j)}else e.texImage2D(s.TEXTURE_2D,0,At,dt,wt,j);m(S)&&p(Z),_t.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function et(R,S,k){if(S.image.length!==6)return;let Z=ee(R,S),J=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);let $=n.get(J);if(J.version!==$.__version||Z===!0){e.activeTexture(s.TEXTURE0+k);let _t=Xt.getPrimaries(Xt.workingColorSpace),at=S.colorSpace===Kn?null:Xt.getPrimaries(S.colorSpace),ut=S.colorSpace===Kn||_t===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let qt=S.isCompressedTexture||S.image[0].isCompressedTexture,j=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!qt&&!j?dt[K]=x(S.image[K],!0,i.maxCubemapSize):dt[K]=j?S.image[K].image:S.image[K],dt[K]=re(S,dt[K]);let wt=dt[0],At=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Gt=w(S.internalFormat,At,ft,S.colorSpace),Ft=S.isVideoTexture!==!0,ne=$.__version===void 0||Z===!0,D=J.dataReady,it=C(S,wt);kt(s.TEXTURE_CUBE_MAP,S);let X;if(qt){Ft&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,wt.width,wt.height);for(let K=0;K<6;K++){X=dt[K].mipmaps;for(let ct=0;ct<X.length;ct++){let ot=X[ct];S.format!==un?At!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,ot.width,ot.height,At,ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,ot.width,ot.height,At,ft,ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,ot.width,ot.height,0,At,ft,ot.data)}}}else{if(X=S.mipmaps,Ft&&ne){X.length>0&&it++;let K=bt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,it,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(j){Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,At,ft,dt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,dt[K].width,dt[K].height,0,At,ft,dt[K].data);for(let ct=0;ct<X.length;ct++){let Dt=X[ct].image[K].image;Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Dt.width,Dt.height,At,ft,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,Dt.width,Dt.height,0,At,ft,Dt.data)}}else{Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At,ft,dt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,At,ft,dt[K]);for(let ct=0;ct<X.length;ct++){let ot=X[ct];Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,At,ft,ot.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,At,ft,ot.image[K])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),$.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xt(R,S,k,Z,J,$){let _t=r.convert(k.format,k.colorSpace),at=r.convert(k.type),ut=w(k.internalFormat,_t,at,k.colorSpace),qt=n.get(S),j=n.get(k);if(j.__renderTarget=S,!qt.__hasExternalTextures){let dt=Math.max(1,S.width>>$),wt=Math.max(1,S.height>>$);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,$,ut,dt,wt,S.depth,0,_t,at,null):e.texImage2D(J,$,ut,dt,wt,0,_t,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,J,j.__webglTexture,0,Ht(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,J,j.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(R,S,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let Z=S.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,$=_(S.stencilBuffer,J),_t=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=Ht(S);Vt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,$,S.width,S.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,R)}else{let Z=S.textures;for(let J=0;J<Z.length;J++){let $=Z[J],_t=r.convert($.format,$.colorSpace),at=r.convert($.type),ut=w($.internalFormat,_t,at,$.colorSpace),qt=Ht(S);k&&Vt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,ut,S.width,S.height):Vt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,ut,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ut,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let J=Z.__webglTexture,$=Ht(S);if(S.depthTexture.format===$i)Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(S.depthTexture.format===ts)Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Lt(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Tt(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),rt(S.__webglDepthbuffer[Z],R,!1);else{let J=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),rt(S.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(R,S,k){let Z=n.get(R);S!==void 0&&xt(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Lt(R)}function de(R){let S=R.texture,k=n.get(R),Z=n.get(S);R.addEventListener("dispose",A);let J=R.textures,$=R.isWebGLCubeRenderTarget===!0,_t=J.length>1;if(_t||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[at]=[];for(let ut=0;ut<S.mipmaps.length;ut++)k.__webglFramebuffer[at][ut]=s.createFramebuffer()}else k.__webglFramebuffer[at]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)k.__webglFramebuffer[at]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(_t)for(let at=0,ut=J.length;at<ut;at++){let qt=n.get(J[at]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Vt(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){let ut=J[at];k.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[at]);let qt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),dt=w(ut.internalFormat,qt,j,ut.colorSpace,R.isXRRenderTarget===!0),wt=Ht(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,dt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,k.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),kt(s.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(k.__webglFramebuffer[at][ut],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else xt(k.__webglFramebuffer[at],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,ut=J.length;at<ut;at++){let qt=J[at],j=n.get(qt);e.bindTexture(s.TEXTURE_2D,j.__webglTexture),kt(s.TEXTURE_2D,qt),xt(k.__webglFramebuffer,R,qt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),kt(at,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(k.__webglFramebuffer[ut],R,S,s.COLOR_ATTACHMENT0,at,ut);else xt(k.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,at,0);m(S)&&p(at),e.unbindTexture()}R.depthBuffer&&Lt(R)}function Wt(R){let S=R.textures;for(let k=0,Z=S.length;k<Z;k++){let J=S[k];if(m(J)){let $=v(R),_t=n.get(J).__webglTexture;e.bindTexture($,_t),p($),e.unbindTexture()}}}let pe=[],F=[];function Je(R){if(R.samples>0){if(Vt(R)===!1){let S=R.textures,k=R.width,Z=R.height,J=s.COLOR_BUFFER_BIT,$=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(R),at=S.length>1;if(at)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]);let qt=n.get(S[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,k,Z,0,0,k,Z,J,s.NEAREST),l===!0&&(pe.length=0,F.length=0,pe.push(s.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.resolveDepthBuffer===!1&&(pe.push($),F.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,_t.__webglColorRenderbuffer[ut]);let qt=n.get(S[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ht(R){return Math.min(i.maxSamples,R.samples)}function Vt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function re(R,S){let k=R.colorSpace,Z=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==bn&&k!==Kn&&(Xt.getTransfer(k)===jt?(Z!==un||J!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=q,this.rebindTextures=Bt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Vt}function $0(s,t){function e(n,i=Kn){let r,a=Xt.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===_l)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return s.BYTE;if(n===sh)return s.SHORT;if(n===Is)return s.UNSIGNED_SHORT;if(n===xl)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===Fs)return s.HALF_FLOAT;if(n===ah)return s.ALPHA;if(n===oh)return s.RGB;if(n===un)return s.RGBA;if(n===lh)return s.LUMINANCE;if(n===ch)return s.LUMINANCE_ALPHA;if(n===$i)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===vl)return s.RED;if(n===Ml)return s.RED_INTEGER;if(n===hh)return s.RG;if(n===bl)return s.RG_INTEGER;if(n===Sl)return s.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Er)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===bo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Zo=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new ke,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:Z0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jo=class extends ei{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Ko,m=e.getContextAttributes(),p=null,v=null,w=[],_=[],C=new It,T=null,A=new Me;A.viewport=new Qt;let P=new Me;P.viewport=new Qt;let b=[A,P],M=new Zo,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=w[Y];return et===void 0&&(et=new Cs,w[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=w[Y];return et===void 0&&(et=new Cs,w[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=w[Y];return et===void 0&&(et=new Cs,w[Y]=et),et.getHandSpace()};function z(Y){let et=_.indexOf(Y.inputSource);if(et===-1)return;let xt=w[et];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<w.length;Y++){let et=_[Y];et!==null&&(_[Y]=null,w[Y].disconnect(et))}I=null,B=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,v=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Fn(f.framebufferWidth,f.framebufferHeight,{format:un,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,xt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?ts:$i,xt=m.stencil?Qi:yi);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Fn(d.textureWidth,d.textureHeight,{format:un,type:Nn,depthTexture:new zr(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let et=0;et<Y.removed.length;et++){let xt=Y.removed[et],rt=_.indexOf(xt);rt>=0&&(_[rt]=null,w[rt].disconnect(xt))}for(let et=0;et<Y.added.length;et++){let xt=Y.added[et],rt=_.indexOf(xt);if(rt===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=_.length){_.push(xt),rt=Lt;break}else if(_[Lt]===null){_[Lt]=xt,rt=Lt;break}if(rt===-1)break}let Tt=w[rt];Tt&&Tt.connect(xt)}}let W=new L,Q=new L;function q(Y,et,xt){W.setFromMatrixPosition(et.matrixWorld),Q.setFromMatrixPosition(xt.matrixWorld);let rt=W.distanceTo(Q),Tt=et.projectionMatrix.elements,Lt=xt.projectionMatrix.elements,Bt=Tt[14]/(Tt[10]-1),de=Tt[14]/(Tt[10]+1),Wt=(Tt[9]+1)/Tt[5],pe=(Tt[9]-1)/Tt[5],F=(Tt[8]-1)/Tt[0],Je=(Lt[8]+1)/Lt[0],Ht=Bt*F,Vt=Bt*Je,St=rt/(-F+Je),re=St*-F;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(re),Y.translateZ(St),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let bt=Bt+St,R=de+St,S=Ht-re,k=Vt+(rt-re),Z=Wt*de/R*bt,J=pe*de/R*bt;Y.projectionMatrix.makePerspective(S,k,Z,J,bt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let et=Y.near,xt=Y.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=P.near=A.near=et,M.far=P.far=A.far=xt,(I!==M.near||B!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,B=M.far),A.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let rt=Y.parent,Tt=M.cameras;st(M,rt);for(let Lt=0;Lt<Tt.length;Lt++)st(Tt[Lt],rt);Tt.length===2?q(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),ht(Y,M,rt)};function ht(Y,et,xt){xt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=es*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Mt=null;function kt(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let rt=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Lt=0;Lt<xt.length;Lt++){let Bt=xt[Lt],de=null;if(f!==null)de=f.getViewport(Bt);else{let pe=u.getViewSubImage(d,Bt);de=pe.viewport,Lt===0&&(t.setRenderTargetTextures(v,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(v))}let Wt=b[Lt];Wt===void 0&&(Wt=new Me,Wt.layers.enable(Lt),Wt.viewport=new Qt,b[Lt]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(de.x,de.y,de.width,de.height),Lt===0&&(M.matrix.copy(Wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Wt)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Lt=u.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(t,Lt,i.renderState)}}for(let xt=0;xt<w.length;xt++){let rt=_[xt],Tt=w[xt];rt!==null&&Tt!==void 0&&Tt.update(rt,et,c||a)}Mt&&Mt(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ee=new yh;ee.setAnimationLoop(kt),this.setAnimationLoop=function(Y){Mt=Y},this.dispose=function(){}}},fi=new Be,J0=new zt;function j0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Re&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Re&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(fi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Q0(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let _=w.program;n.uniformBlockBinding(v,_)}function c(v,w){let _=i[v.id];_===void 0&&(g(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(v,C);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let w=u();v.__bindingPointIndex=w;let _=s.createBuffer(),C=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=i[v.id],_=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,A=_.length;T<A;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=P.length;b<M;b++){let I=P[b];if(f(I,T,b,C)===!0){let B=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],O=0;for(let H=0;H<z.length;H++){let W=z[H],Q=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,B+O,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,w,_,C){let T=v.value,A=w+"_"+_;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{let P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(v){let w=v.uniforms,_=0,C=16;for(let A=0,P=w.length;A<P;A++){let b=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,I=b.length;M<I;M++){let B=b[M],z=Array.isArray(B.value)?B.value:[B.value];for(let O=0,H=z.length;O<H;O++){let W=z[O],Q=x(W),q=_%C,st=q%Q.boundary,ht=q+st;_+=st,ht!==0&&C-ht<Q.storage&&(_+=C-ht),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=Q.storage}}}let T=_%C;return T>0&&(_+=C-T),v.__size=_,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let _=a.indexOf(w.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Hr=class{constructor(t={}){let{canvas:e=nd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Qn,this.toneMappingExposure=1;let _=this,C=!1,T=0,A=0,P=null,b=-1,M=null,I=new Qt,B=new Qt,z=null,O=new Et(0),H=0,W=e.width,Q=e.height,q=1,st=null,ht=null,Mt=new Qt(0,0,W,Q),kt=new Qt(0,0,W,Q),ee=!1,Y=new Ls,et=!1,xt=!1,rt=new zt,Tt=new zt,Lt=new L,Bt=new Qt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function pe(){return P===null?q:1}let F=n;function Je(E,U){return e.getContext(E,U)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),F===null){let U="webgl2";if(F=Je(U,E),F===null)throw Je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Vt,St,re,bt,R,S,k,Z,J,$,_t,at,ut,qt,j,dt,wt,At,ft,Gt,Ft,ne,D;function it(){Ht=new mm(F),Ht.init(),Ft=new $0(F,Ht),Vt=new cm(F,Ht,t,Ft),St=new W0(F,Ht),Vt.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),re=new _m(F),bt=new I0,R=new X0(F,Ht,St,bt,Vt,Ft,re),S=new um(_),k=new pm(_),Z=new wd(F),ne=new om(F,Z),J=new gm(F,Z,re,ne),$=new vm(F,J,Z,re),At=new ym(F,Vt,R),j=new hm(bt),_t=new P0(_,S,k,Ht,Vt,ne,j),at=new j0(_,bt),ut=new D0,qt=new B0(Ht),wt=new am(_,S,k,St,$,f,l),dt=new V0(_,$,Vt),D=new Q0(F,re,Vt,St),ft=new lm(F,Ht,re),Gt=new xm(F,Ht,re),re.programs=_t.programs,_.capabilities=Vt,_.extensions=Ht,_.properties=bt,_.renderLists=ut,_.shadowMap=dt,_.state=St,_.info=re}it();let X=new Jo(_,F);this.xr=X,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(W,Q,!1))},this.getSize=function(E){return E.set(W,Q)},this.setSize=function(E,U,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Q=U,e.width=Math.floor(E*q),e.height=Math.floor(U*q),V===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(W*q,Q*q).floor()},this.setDrawingBufferSize=function(E,U,V){W=E,Q=U,q=V,e.width=Math.floor(E*V),e.height=Math.floor(U*V),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Mt)},this.setViewport=function(E,U,V,G){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,U,V,G),St.viewport(I.copy(Mt).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(kt)},this.setScissor=function(E,U,V,G){E.isVector4?kt.set(E.x,E.y,E.z,E.w):kt.set(E,U,V,G),St.scissor(B.copy(kt).multiplyScalar(q).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){St.setScissorTest(ee=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(E=!0,U=!0,V=!0){let G=0;if(E){let N=!1;if(P!==null){let tt=P.texture.format;N=tt===Sl||tt===bl||tt===Ml}if(N){let tt=P.texture.type,lt=tt===Nn||tt===yi||tt===Is||tt===Qi||tt===_l||tt===yl,pt=wt.getClearColor(),mt=wt.getClearAlpha(),Ct=pt.r,Ut=pt.g,gt=pt.b;lt?(g[0]=Ct,g[1]=Ut,g[2]=gt,g[3]=mt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ct,x[1]=Ut,x[2]=gt,x[3]=mt,F.clearBufferiv(F.COLOR,0,x))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),qt.dispose(),bt.dispose(),S.dispose(),k.dispose(),$.dispose(),ne.dispose(),D.dispose(),_t.dispose(),X.dispose(),X.removeEventListener("sessionstart",kl),X.removeEventListener("sessionend",Bl),oi.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=re.autoReset,U=dt.enabled,V=dt.autoUpdate,G=dt.needsUpdate,N=dt.type;it(),re.autoReset=E,dt.enabled=U,dt.autoUpdate=V,dt.needsUpdate=G,dt.type=N}function ot(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){let U=E.target;U.removeEventListener("dispose",Dt),fe(U)}function fe(E){Ee(E),bt.remove(E)}function Ee(E){let U=bt.get(E).programs;U!==void 0&&(U.forEach(function(V){_t.releaseProgram(V)}),E.isShaderMaterial&&_t.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,G,N,tt){U===null&&(U=de);let lt=N.isMesh&&N.matrixWorld.determinant()<0,pt=jh(E,U,V,G,N);St.setMaterial(G,lt);let mt=V.index,Ct=1;if(G.wireframe===!0){if(mt=J.getWireframeAttribute(V),mt===void 0)return;Ct=2}let Ut=V.drawRange,gt=V.attributes.position,$t=Ut.start*Ct,ie=(Ut.start+Ut.count)*Ct;tt!==null&&($t=Math.max($t,tt.start*Ct),ie=Math.min(ie,(tt.start+tt.count)*Ct)),mt!==null?($t=Math.max($t,0),ie=Math.min(ie,mt.count)):gt!=null&&($t=Math.max($t,0),ie=Math.min(ie,gt.count));let ae=ie-$t;if(ae<0||ae===1/0)return;ne.setup(N,G,pt,V,mt);let Fe,Yt=ft;if(mt!==null&&(Fe=Z.get(mt),Yt=Gt,Yt.setIndex(Fe)),N.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*pe()),Yt.setMode(F.LINES)):Yt.setMode(F.TRIANGLES);else if(N.isLine){let yt=G.linewidth;yt===void 0&&(yt=1),St.setLineWidth(yt*pe()),N.isLineSegments?Yt.setMode(F.LINES):N.isLineLoop?Yt.setMode(F.LINE_LOOP):Yt.setMode(F.LINE_STRIP)}else N.isPoints?Yt.setMode(F.POINTS):N.isSprite&&Yt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Yt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Yt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let yt=N._multiDrawStarts,wn=N._multiDrawCounts,Zt=N._multiDrawCount,rn=mt?Z.get(mt).bytesPerElement:1,Ei=bt.get(G).currentProgram.getUniforms();for(let Ve=0;Ve<Zt;Ve++)Ei.setValue(F,"_gl_DrawID",Ve),Yt.render(yt[Ve]/rn,wn[Ve])}else if(N.isInstancedMesh)Yt.renderInstances($t,ae,N.count);else if(V.isInstancedBufferGeometry){let yt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wn=Math.min(V.instanceCount,yt);Yt.renderInstances($t,ae,wn)}else Yt.render($t,ae)};function Kt(E,U,V){E.transparent===!0&&E.side===cn&&E.forceSinglePass===!1?(E.side=Re,E.needsUpdate=!0,$s(E,U,V),E.side=ti,E.needsUpdate=!0,$s(E,U,V),E.side=cn):$s(E,U,V)}this.compile=function(E,U,V=null){V===null&&(V=E),p=qt.get(V),p.init(U),w.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==V&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let G=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let tt=N.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){let pt=tt[lt];Kt(pt,V,N),G.add(pt)}else Kt(tt,V,N),G.add(tt)}),w.pop(),p=null,G},this.compileAsync=function(E,U,V=null){let G=this.compile(E,U,V);return new Promise(N=>{function tt(){if(G.forEach(function(lt){bt.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){N(E);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let sn=null;function Sn(E){sn&&sn(E)}function kl(){oi.stop()}function Bl(){oi.start()}let oi=new yh;oi.setAnimationLoop(Sn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){sn=E,X.setAnimationLoop(E),E===null?oi.stop():oi.start()},X.addEventListener("sessionstart",kl),X.addEventListener("sessionend",Bl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,P),p=qt.get(E,w.length),p.init(U),w.push(p),Tt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),xt=this.localClippingEnabled,et=j.init(this.clippingPlanes,xt),m=ut.get(E,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){let tt=_.xr.getDepthSensingMesh();tt!==null&&xa(tt,U,-1/0,_.sortObjects)}xa(E,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,ht),Wt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Wt&&wt.addToRenderList(m,E),this.info.render.frame++,et===!0&&j.beginShadows();let V=p.state.shadowsArray;dt.render(V,E,U),et===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let tt=U.cameras;if(N.length>0)for(let lt=0,pt=tt.length;lt<pt;lt++){let mt=tt[lt];Hl(G,N,E,mt)}Wt&&wt.render(E);for(let lt=0,pt=tt.length;lt<pt;lt++){let mt=tt[lt];zl(m,E,mt,mt.viewport)}}else N.length>0&&Hl(G,N,E,U),Wt&&wt.render(E),zl(m,E,U);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,U),ne.resetDefaultState(),b=-1,M=null,w.pop(),w.length>0?(p=w[w.length-1],et===!0&&j.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function xa(E,U,V,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){G&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let lt=$.update(E),pt=E.material;pt.visible&&m.push(E,lt,pt,V,Bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let lt=$.update(E),pt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Bt.copy(lt.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(pt)){let mt=lt.groups;for(let Ct=0,Ut=mt.length;Ct<Ut;Ct++){let gt=mt[Ct],$t=pt[gt.materialIndex];$t&&$t.visible&&m.push(E,lt,$t,V,Bt.z,gt)}}else pt.visible&&m.push(E,lt,pt,V,Bt.z,null)}}let tt=E.children;for(let lt=0,pt=tt.length;lt<pt;lt++)xa(tt[lt],U,V,G)}function zl(E,U,V,G){let N=E.opaque,tt=E.transmissive,lt=E.transparent;p.setupLightsView(V),et===!0&&j.setGlobalState(_.clippingPlanes,V),G&&St.viewport(I.copy(G)),N.length>0&&Xs(N,U,V),tt.length>0&&Xs(tt,U,V),lt.length>0&&Xs(lt,U,V),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Hl(E,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Fn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Fs:Nn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let tt=p.state.transmissionRenderTarget[G.id],lt=G.viewport||I;tt.setSize(lt.z,lt.w);let pt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(O),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Wt&&wt.render(V);let mt=_.toneMapping;_.toneMapping=Qn;let Ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),et===!0&&j.setGlobalState(_.clippingPlanes,G),Xs(E,V,G),R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let gt=0,$t=U.length;gt<$t;gt++){let ie=U[gt],ae=ie.object,Fe=ie.geometry,Yt=ie.material,yt=ie.group;if(Yt.side===cn&&ae.layers.test(G.layers)){let wn=Yt.side;Yt.side=Re,Yt.needsUpdate=!0,Vl(ae,V,G,Fe,Yt,yt),Yt.side=wn,Yt.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt))}_.setRenderTarget(pt),_.setClearColor(O,H),Ct!==void 0&&(G.viewport=Ct),_.toneMapping=mt}function Xs(E,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=E.length;N<tt;N++){let lt=E[N],pt=lt.object,mt=lt.geometry,Ct=G===null?lt.material:G,Ut=lt.group;pt.layers.test(V.layers)&&Vl(pt,U,V,mt,Ct,Ut)}}function Vl(E,U,V,G,N,tt){E.onBeforeRender(_,U,V,G,N,tt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,V,G,E,tt),N.transparent===!0&&N.side===cn&&N.forceSinglePass===!1?(N.side=Re,N.needsUpdate=!0,_.renderBufferDirect(V,U,G,N,E,tt),N.side=ti,N.needsUpdate=!0,_.renderBufferDirect(V,U,G,N,E,tt),N.side=cn):_.renderBufferDirect(V,U,G,N,E,tt),E.onAfterRender(_,U,V,G,N,tt)}function $s(E,U,V){U.isScene!==!0&&(U=de);let G=bt.get(E),N=p.state.lights,tt=p.state.shadowsArray,lt=N.state.version,pt=_t.getParameters(E,N.state,tt,U,V),mt=_t.getProgramCacheKey(pt),Ct=G.programs;G.environment=E.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(E.isMeshStandardMaterial?k:S).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Dt),Ct=new Map,G.programs=Ct);let Ut=Ct.get(mt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===lt)return Wl(E,pt),Ut}else pt.uniforms=_t.getUniforms(E),E.onBeforeCompile(pt,_),Ut=_t.acquireProgram(pt,mt),Ct.set(mt,Ut),G.uniforms=pt.uniforms;let gt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(gt.clippingPlanes=j.uniform),Wl(E,pt),G.needsLights=tu(E),G.lightsStateVersion=lt,G.needsLights&&(gt.ambientLightColor.value=N.state.ambient,gt.lightProbe.value=N.state.probe,gt.directionalLights.value=N.state.directional,gt.directionalLightShadows.value=N.state.directionalShadow,gt.spotLights.value=N.state.spot,gt.spotLightShadows.value=N.state.spotShadow,gt.rectAreaLights.value=N.state.rectArea,gt.ltc_1.value=N.state.rectAreaLTC1,gt.ltc_2.value=N.state.rectAreaLTC2,gt.pointLights.value=N.state.point,gt.pointLightShadows.value=N.state.pointShadow,gt.hemisphereLights.value=N.state.hemi,gt.directionalShadowMap.value=N.state.directionalShadowMap,gt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,gt.spotShadowMap.value=N.state.spotShadowMap,gt.spotLightMatrix.value=N.state.spotLightMatrix,gt.spotLightMap.value=N.state.spotLightMap,gt.pointShadowMap.value=N.state.pointShadowMap,gt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function Gl(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Zi.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Wl(E,U){let V=bt.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function jh(E,U,V,G,N){U.isScene!==!0&&(U=de),R.resetTextureUnits();let tt=U.fog,lt=G.isMeshStandardMaterial?U.environment:null,pt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bn,mt=(G.isMeshStandardMaterial?k:S).get(G.envMap||lt),Ct=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),gt=!!V.morphAttributes.position,$t=!!V.morphAttributes.normal,ie=!!V.morphAttributes.color,ae=Qn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ae=_.toneMapping);let Fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Yt=Fe!==void 0?Fe.length:0,yt=bt.get(G),wn=p.state.lights;if(et===!0&&(xt===!0||E!==M)){let je=E===M&&G.id===b;j.setState(G,E,je)}let Zt=!1;G.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==wn.state.version||yt.outputColorSpace!==pt||N.isBatchedMesh&&yt.batching===!1||!N.isBatchedMesh&&yt.batching===!0||N.isBatchedMesh&&yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&yt.instancing===!1||!N.isInstancedMesh&&yt.instancing===!0||N.isSkinnedMesh&&yt.skinning===!1||!N.isSkinnedMesh&&yt.skinning===!0||N.isInstancedMesh&&yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&yt.instancingMorph===!1&&N.morphTexture!==null||yt.envMap!==mt||G.fog===!0&&yt.fog!==tt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==j.numPlanes||yt.numIntersection!==j.numIntersection)||yt.vertexAlphas!==Ct||yt.vertexTangents!==Ut||yt.morphTargets!==gt||yt.morphNormals!==$t||yt.morphColors!==ie||yt.toneMapping!==ae||yt.morphTargetsCount!==Yt)&&(Zt=!0):(Zt=!0,yt.__version=G.version);let rn=yt.currentProgram;Zt===!0&&(rn=$s(G,U,N));let Ei=!1,Ve=!1,fs=!1,oe=rn.getUniforms(),mn=yt.uniforms;if(St.useProgram(rn.program)&&(Ei=!0,Ve=!0,fs=!0),G.id!==b&&(b=G.id,Ve=!0),Ei||M!==E){St.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),sd(rt),rd(rt),oe.setValue(F,"projectionMatrix",rt)):oe.setValue(F,"projectionMatrix",E.projectionMatrix),oe.setValue(F,"viewMatrix",E.matrixWorldInverse);let Vn=oe.map.cameraPosition;Vn!==void 0&&Vn.setValue(F,Lt.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ve=!0,fs=!0)}if(N.isSkinnedMesh){oe.setOptional(F,N,"bindMatrix"),oe.setOptional(F,N,"bindMatrixInverse");let je=N.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),oe.setValue(F,"boneTexture",je.boneTexture,R))}N.isBatchedMesh&&(oe.setOptional(F,N,"batchingTexture"),oe.setValue(F,"batchingTexture",N._matricesTexture,R),oe.setOptional(F,N,"batchingIdTexture"),oe.setValue(F,"batchingIdTexture",N._indirectTexture,R),oe.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&oe.setValue(F,"batchingColorTexture",N._colorsTexture,R));let ps=V.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&At.update(N,V,rn),(Ve||yt.receiveShadow!==N.receiveShadow)&&(yt.receiveShadow=N.receiveShadow,oe.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mn.envMap.value=mt,mn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),Ve&&(oe.setValue(F,"toneMappingExposure",_.toneMappingExposure),yt.needsLights&&Qh(mn,fs),tt&&G.fog===!0&&at.refreshFogUniforms(mn,tt),at.refreshMaterialUniforms(mn,G,q,Q,p.state.transmissionRenderTarget[E.id]),Zi.upload(F,Gl(yt),mn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Zi.upload(F,Gl(yt),mn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(F,"center",N.center),oe.setValue(F,"modelViewMatrix",N.modelViewMatrix),oe.setValue(F,"normalMatrix",N.normalMatrix),oe.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let je=G.uniformsGroups;for(let Vn=0,Gn=je.length;Vn<Gn;Vn++){let ql=je[Vn];D.update(ql,rn),D.bind(ql,rn)}}return rn}function Qh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function tu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,V){bt.get(E.texture).__webglTexture=U,bt.get(E.depthTexture).__webglTexture=V;let G=bt.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let V=bt.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){P=E,T=U,A=V;let G=!0,N=null,tt=!1,lt=!1;if(E){let mt=bt.get(E);if(mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(mt.__hasExternalTextures)R.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let gt=E.depthTexture;if(mt.__boundDepthTexture!==gt){if(gt!==null&&bt.has(gt)&&(E.width!==gt.image.width||E.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(lt=!0);let Ut=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][V]:N=Ut[U],tt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[V]:N=Ut,I.copy(E.viewport),B.copy(E.scissor),z=E.scissorTest}else I.copy(Mt).multiplyScalar(q).floor(),B.copy(kt).multiplyScalar(q).floor(),z=ee;if(St.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&St.drawBuffers(E,N),St.viewport(I),St.scissor(B),St.setScissorTest(z),tt){let mt=bt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,V)}else if(lt){let mt=bt.get(E.texture),Ct=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,V||0,Ct)}b=-1},this.readRenderTargetPixels=function(E,U,V,G,N,tt,lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){St.bindFramebuffer(F.FRAMEBUFFER,pt);try{let mt=E.texture,Ct=mt.format,Ut=mt.type;if(!Vt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&V>=0&&V<=E.height-N&&F.readPixels(U,V,G,N,Ft.convert(Ct),Ft.convert(Ut),tt)}finally{let mt=P!==null?bt.get(P).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,G,N,tt,lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){let mt=E.texture,Ct=mt.format,Ut=mt.type;if(!Vt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-G&&V>=0&&V<=E.height-N){St.bindFramebuffer(F.FRAMEBUFFER,pt);let gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,tt.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,Ft.convert(Ct),Ft.convert(Ut),0);let $t=P!==null?bt.get(P).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,$t);let ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await id(F,ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,tt),F.deleteBuffer(gt),F.deleteSync(ie),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,V=0){E.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-V),N=Math.floor(E.image.width*G),tt=Math.floor(E.image.height*G),lt=U!==null?U.x:0,pt=U!==null?U.y:0;R.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,lt,pt,N,tt),St.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,G=null,N=0){E.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let tt,lt,pt,mt,Ct,Ut,gt,$t,ie,ae=E.isCompressedTexture?E.mipmaps[N]:E.image;V!==null?(tt=V.max.x-V.min.x,lt=V.max.y-V.min.y,pt=V.isBox3?V.max.z-V.min.z:1,mt=V.min.x,Ct=V.min.y,Ut=V.isBox3?V.min.z:0):(tt=ae.width,lt=ae.height,pt=ae.depth||1,mt=0,Ct=0,Ut=0),G!==null?(gt=G.x,$t=G.y,ie=G.z):(gt=0,$t=0,ie=0);let Fe=Ft.convert(U.format),Yt=Ft.convert(U.type),yt;U.isData3DTexture?(R.setTexture3D(U,0),yt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),yt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let wn=F.getParameter(F.UNPACK_ROW_LENGTH),Zt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ei=F.getParameter(F.UNPACK_SKIP_ROWS),Ve=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ae.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,mt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ct),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ut);let fs=E.isDataArrayTexture||E.isData3DTexture,oe=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let mn=bt.get(E),ps=bt.get(U),je=bt.get(mn.__renderTarget),Vn=bt.get(ps.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,je.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Gn=0;Gn<pt;Gn++)fs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,N,Ut+Gn),E.isDepthTexture?(oe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,N,ie+Gn),F.blitFramebuffer(mt,Ct,tt,lt,gt,$t,tt,lt,F.DEPTH_BUFFER_BIT,F.NEAREST)):oe?F.copyTexSubImage3D(yt,N,gt,$t,ie+Gn,mt,Ct,tt,lt):F.copyTexSubImage2D(yt,N,gt,$t,ie+Gn,mt,Ct,tt,lt);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else oe?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(yt,N,gt,$t,ie,tt,lt,pt,Fe,Yt,ae.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,N,gt,$t,ie,tt,lt,pt,Fe,ae.data):F.texSubImage3D(yt,N,gt,$t,ie,tt,lt,pt,Fe,Yt,ae):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,gt,$t,tt,lt,Fe,Yt,ae.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,gt,$t,ae.width,ae.height,Fe,ae.data):F.texSubImage2D(F.TEXTURE_2D,N,gt,$t,tt,lt,Fe,Yt,ae);F.pixelStorei(F.UNPACK_ROW_LENGTH,wn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Zt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ei),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ve),N===0&&U.generateMipmaps&&F.generateMipmap(yt),St.unbindTexture()},this.copyTextureToTexture3D=function(E,U,V=null,G=null,N=0){return E.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,V,G,N)},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,St.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}},Vr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ds=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Be,this.environmentIntensity=1,this.environmentRotation=new Be,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=No,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ie=new L,Gr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=hn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),n=Jt(n,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vn=class extends kn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zi,ys=new L,Hi=new L,Vi=new L,Gi=new It,vs=new It,wh=new zt,mr=new L,Ms=new L,gr=new L,qc=new It,Xa=new It,Xc=new It,Bn=class extends ue{constructor(t=new vn){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jo(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Gr(n,3,0,!1)),zi.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new It(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),wh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Vi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;xr(mr.set(-.5,-.5,0),Vi,a,Hi,i,r),xr(Ms.set(.5,-.5,0),Vi,a,Hi,i,r),xr(gr.set(.5,.5,0),Vi,a,Hi,i,r),qc.set(0,0),Xa.set(1,0),Xc.set(1,1);let o=t.ray.intersectTriangle(mr,Ms,gr,!1,ys);if(o===null&&(xr(Ms.set(-.5,.5,0),Vi,a,Hi,i,r),Xa.set(0,1),o=t.ray.intersectTriangle(mr,gr,Ms,!1,ys),o===null))return;let l=t.ray.origin.distanceTo(ys);l<t.near||l>t.far||e.push({distance:l,point:ys.clone(),uv:Jn.getInterpolation(ys,mr,Ms,gr,qc,Xa,Xc,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function xr(s,t,e,n,i,r){Gi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(vs.x=r*Gi.x-i*Gi.y,vs.y=i*Gi.x+r*Gi.y):vs.copy(Gi),s.copy(t),s.x+=vs.x,s.y+=vs.y,s.applyMatrix4(wh)}var Qo=class extends ke{constructor(t=null,e=1,n=1,i,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends Ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wi=new zt,$c=new zt,_r=[],Yc=new On,tg=new zt,bs=new Pt,Ss=new ni,ii=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Yc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Yc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ss.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Wi),$c.multiplyMatrices(n,Wi),bs.matrixWorld=$c,bs.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){let l=_r[a];l.instanceId=r,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(i*this.count),i,this.count,vl,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Us=class extends kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zc=new zt,tl=new Lr,yr=new ni,vr=new L,qr=class extends ue{constructor(t=new Pe,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=r,t.ray.intersectsSphere(yr)===!1)return;Zc.copy(i).invert(),tl.copy(t.ray).applyMatrix4(Zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);vr.fromBufferAttribute(u,m),Kc(vr,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)vr.fromBufferAttribute(u,g),Kc(vr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Kc(s,t,e,n,i,r,a){let o=tl.distanceSqToPoint(s);if(o<e){let l=new L;tl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends ke{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ze=class s extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function v(){let _=new L,C=new L,T=0,A=(e-t)/n;for(let P=0;P<=r;P++){let b=[],M=P/r,I=M*(e-t)+t;for(let B=0;B<=i;B++){let z=B/i,O=z*l+o,H=Math.sin(O),W=Math.cos(O);C.x=I*H,C.y=-M*n+m,C.z=I*W,u.push(C.x,C.y,C.z),_.set(H,A,W).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-M),b.push(g++)}x.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){let M=x[b][P],I=x[b+1][P],B=x[b+1][P+1],z=x[b][P+1];(t>0||b!==0)&&(h.push(M,I,z),T+=3),(e>0||b!==r-1)&&(h.push(I,B,z),T+=3)}c.addGroup(p,T,0),p+=T}function w(_){let C=g,T=new It,A=new L,P=0,b=_===!0?t:e,M=_===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let B=0;B<=i;B++){let O=B/i*l+o,H=Math.cos(O),W=Math.sin(O);A.x=b*W,A.y=m*M,A.z=b*H,u.push(A.x,A.y,A.z),d.push(0,M,0),T.x=H*.5+.5,T.y=W*.5*M+.5,f.push(T.x,T.y),g++}for(let B=0;B<i;B++){let z=C+B,O=I+B;_===!0?h.push(O,O+1,z):h.push(O+1,O,z),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class s extends ze{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class s extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new L,_=new L,C=new L;for(let T=0;T<e.length;T+=3)f(e[T+0],w),f(e[T+1],_),f(e[T+2],C),l(w,_,C,v)}function l(v,w,_,C){let T=C+1,A=[];for(let P=0;P<=T;P++){A[P]=[];let b=v.clone().lerp(_,P/T),M=w.clone().lerp(_,P/T),I=T-P;for(let B=0;B<=I;B++)B===0&&P===T?A[P][B]=b:A[P][B]=b.clone().lerp(M,B/I)}for(let P=0;P<T;P++)for(let b=0;b<2*(T-P)-1;b++){let M=Math.floor(b/2);b%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(v){let w=new L;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let v=new L;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=m(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],_=a[v+2],C=a[v+4],T=Math.max(w,_,C),A=Math.min(w,_,C);T>.9&&A<.1&&(w<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){let v=new L,w=new L,_=new L,C=new L,T=new It,A=new It,P=new It;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),w.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),C.copy(v).add(w).add(_).divideScalar(3);let I=m(C);x(T,M+0,v,I),x(A,M+2,w,I),x(P,M+4,_,I)}}function x(v,w,_,C){C<0&&v.x===1&&(a[w]=v.x-1),_.x===0&&_.z===0&&(a[w]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},is=class s extends el{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Yr=class s extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new L,g=new It;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,w=v,_=v+n+1,C=v+n+2,T=v+1;o.push(w,_,T),o.push(_,C,T)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Xe=class s extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],_=h[p][v],C=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(w,_,T),(p!==n-1||l<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ss=class s extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var te=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Be,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function eg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Jl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Jl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+v*a[c+C]+w*a[l+C]+_*a[u+C];return r}},il=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&eg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Uo;var vi=class extends dn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ar;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends dn{};rl.prototype.ValueTypeName="color";var al=class extends dn{};al.prototype.ValueTypeName="number";var ol=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ue.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends dn{InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends dn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ar;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends dn{};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},ng=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},os=class extends as{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$a=new zt,Jc=new L,jc=new L,Ns=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=class extends Ns{constructor(){super(new Me(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=es*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Kr=class extends as{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ul}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Qc=new zt,ws=new L,Ya=new L,dl=class extends Ns{constructor(){super(new Me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(ws),Ya.copy(n.position),Ya.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ya),n.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),Qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}},Mn=class extends as{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fl=class extends Ns{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends as{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tl="\\[\\]\\.:\\/",ig=new RegExp("["+Tl+"]","g"),Al="[^"+Tl+"]",sg="[^"+Tl.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Al),ag=/(WCOD+)?/.source.replace("WCOD",sg),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),cg=new RegExp("^"+rg+ag+og+lg+"$"),hg=["material","materials","bones","map"],pl=class{constructor(t,e,n){let i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ig,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=pl;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var $e={half:36,wallH:4,cell:1,gridN:76,origin:-38},ge={speed:5.2,sprint:8,adsMult:.7,jump:6.8,gravity:20,radius:.4,eye:1.65,maxHealth:100,maxArmor:100,stamina:100,sprintDrain:18,staminaRegen:16,regenDelay:8,regenRate:3,regenCap:60},le={pistol:{id:"pistol",name:"M1911 \u624B\u67AA",slot:1,mode:"semi",damage:34,headMult:2.5,rpm:300,mag:12,reserve:96,reload:1.3,pellets:1,spreadHip:1.4,spreadAds:.25,bloom:.9,spreadMax:5,recoil:{pitch:1.6,yaw:.5},falloff:{start:18,end:45,min:.6},knock:1.5,pierce:1,adsFov:62,price:0,minWave:1,tier:1,freeAmmo:!0,tracer:!1,desc:"\u521D\u59CB\u6B66\u5668\u3002\u7206\u5934 \xD72.5\uFF0C\u6BCF\u6CE2\u7ED3\u675F\u514D\u8D39\u8865\u6EE1\u5907\u5F39\u3002"},smg:{id:"smg",name:"MP5 \u51B2\u950B\u67AA",slot:2,mode:"auto",damage:22,headMult:2,rpm:800,mag:30,reserve:180,reload:1.9,pellets:1,spreadHip:2.4,spreadAds:.9,bloom:.35,spreadMax:6,recoil:{pitch:.7,yaw:.45},falloff:{start:12,end:32,min:.5},knock:1,pierce:1,adsFov:60,price:750,minWave:1,tier:1,ammoCost:200,tracer:!0,desc:"\u5C04\u901F\u5FEB\u3001\u540E\u5750\u5C0F\uFF0C\u8FDC\u8DDD\u79BB\u4F24\u5BB3\u8870\u51CF\u660E\u663E\u3002"},shotgun:{id:"shotgun",name:"\u9730\u5F39\u67AA",slot:3,mode:"semi",damage:14,headMult:1.5,rpm:80,mag:6,reserve:42,reload:2.8,pellets:8,spreadHip:5.5,spreadAds:3.8,bloom:1.5,spreadMax:8,recoil:{pitch:4.5,yaw:1.2},falloff:{start:6,end:22,min:.25},knock:9,pierce:1,adsFov:62,price:1400,minWave:2,tier:2,ammoCost:300,tracer:!0,desc:"8 \u9897\u5F39\u4E38\uFF0C\u8FD1\u8DDD\u79BB\u7206\u53D1\uFF0C\u80FD\u628A\u50F5\u5C38\u6253\u5F97\u540E\u9000\u3002"},rifle:{id:"rifle",name:"\u7A81\u51FB\u6B65\u67AA",slot:4,mode:"auto",damage:38,headMult:2.2,rpm:600,mag:30,reserve:150,reload:2.2,pellets:1,spreadHip:2,spreadAds:.5,bloom:.5,spreadMax:6,recoil:{pitch:1.3,yaw:.6},falloff:{start:22,end:55,min:.7},knock:2.5,pierce:1,adsFov:55,price:2200,minWave:3,tier:2,ammoCost:350,tracer:!0,desc:"\u7EFC\u5408\u6027\u80FD\u5747\u8861\u7684\u4E3B\u529B\u6B66\u5668\u3002"},magnum:{id:"magnum",name:"\u9A6C\u683C\u5357",slot:5,mode:"semi",damage:170,headMult:3,rpm:55,mag:5,reserve:30,reload:2.9,pellets:1,spreadHip:4.5,spreadAds:.05,bloom:2,spreadMax:7,recoil:{pitch:6,yaw:1.5},falloff:{start:60,end:120,min:.9},knock:10,pierce:3,adsFov:38,scope:!0,price:2800,minWave:4,tier:3,ammoCost:350,tracer:!0,desc:"\u7A7F\u900F 3 \u53EA\u50F5\u5C38\uFF0C\u7206\u5934 \xD73\uFF0C\u5F00\u955C\u6709\u7784\u51C6\u955C\u3002"},launcher:{id:"launcher",name:"\u69B4\u5F39\u53D1\u5C04\u5668",slot:6,mode:"semi",damage:150,headMult:1,rpm:50,mag:1,reserve:8,reload:3,pellets:1,spreadHip:1.5,spreadAds:.2,bloom:0,spreadMax:3,recoil:{pitch:5,yaw:1},falloff:{start:999,end:1e3,min:1},knock:0,pierce:1,adsFov:65,price:4500,minWave:6,tier:3,ammoCost:600,projectile:{speed:28,gravity:9.8,radius:5},desc:"\u629B\u7269\u7EBF\u5F39\u9053\uFF0C\u843D\u70B9\u534A\u5F84 5 \u7C73\u5185\u5168\u90E8\u70B8\u98DE\u3002"},knife:{id:"knife",name:"\u519B\u5200",slot:0,mode:"melee",damage:70,backstab:160,range:2.2,cooldown:.5,desc:"\u65E0\u9650\u4F7F\u7528\u3002\u4ECE\u80CC\u540E\u523A\u51FB\u9020\u6210 160 \u4F24\u5BB3\u3002"}},we={damage:260,radius:6,fuse:2.4,speed:17,up:3.6,start:3,max:6,selfMult:.5},Eh={smg:200,shotgun:300,rifle:350,magnum:350,launcher:600},fn={dmg:{name:"\u4F24\u5BB3",per:.25,max:2,base:500},mag:{name:"\u5F39\u5323",per:.5,max:2,base:400},reload:{name:"\u6362\u5F39",per:.2,max:2,base:400}},ta={walker:{name:"\u884C\u5C38",hp:100,speed:[1.5,2.2],damage:12,range:1.7,interval:1.3,windup:.45,points:10,scale:1,radius:.35,minWave:1,skin:9413498,cloth:[4868690,5981750,3885658],eye:16765803},runner:{name:"\u75BE\u884C\u8005",hp:60,speed:[4.2,5],damage:8,range:1.6,interval:.9,windup:.3,points:15,scale:.95,radius:.32,minWave:2,skin:10260346,cloth:[7023403,2837355],eye:16734780},exploder:{name:"\u81EA\u7206\u8005",hp:50,speed:[3,3.5],damage:40,range:2.2,interval:1,windup:.7,points:20,scale:1.05,radius:.4,minWave:4,skin:10989674,cloth:[5917226],eye:16769357,blastRadius:4.5},spitter:{name:"\u5455\u5410\u8005",hp:90,speed:[1.7,2],damage:18,range:10,interval:3,windup:.6,points:25,scale:1.05,radius:.4,minWave:5,skin:8364128,cloth:[3820090],eye:8257370,keepDist:10},brute:{name:"\u66B4\u541B",hp:600,speed:[1.2,1.4],damage:35,range:2.3,interval:1.8,windup:.7,points:100,scale:1.55,radius:.6,minWave:6,skin:8023904,cloth:[3815994],eye:16747051,bodyReduction:.3},screamer:{name:"\u5C16\u5578\u8005",hp:70,speed:[2.2,2.6],damage:0,range:0,interval:8,windup:0,points:40,scale:1.1,radius:.33,minWave:7,skin:12038824,cloth:[14209736],eye:10147839,scream:!0},boss:{name:"\u5C38\u738B",hp:3e3,speed:[2,2],damage:35,range:2.8,interval:2,windup:.8,points:1e3,scale:2.1,radius:.8,minWave:5,skin:7306586,cloth:[2761250],eye:16722474,bodyReduction:.2}};function Th(s){let t=[["walker",Math.max(20,100-6*s)]];return s>=2&&t.push(["runner",15+4*s]),s>=4&&t.push(["exploder",6+2*s]),s>=5&&t.push(["spitter",6+2*s]),s>=6&&t.push(["brute",3+s]),s>=7&&t.push(["screamer",4+s]),t}var He={count:s=>Math.round(6+3.5*s+.3*s*s),aliveCap:s=>Math.min(6+2*s,36),hpScale:s=>1+.08*(s-1),speedScale:s=>Math.min(1+.02*s,1.35),dmgScale:s=>1+.04*(s-1),spawnInterval:s=>Math.max(.35,1.6-.09*s),bossEvery:5,bossCountMult:.6,clearBonus:s=>100+50*s},hs={window:2.5,maxMult:3,streakNames:["","","\u53CC\u6740","\u4E09\u6740","\u56DB\u6740","\u5C60\u6740"],streakBonus:[0,0,25,50,100,200]},Rl={headshot:1.5,explosive:1.2},zn={easy:{name:"\u7B80\u5355",hp:.75,dmg:.7,count:.8,speed:.9,spawn:.8,points:1.25},normal:{name:"\u666E\u901A",hp:1,dmg:1,count:1,speed:1,spawn:1,points:1},nightmare:{name:"\u5669\u68A6",hp:1.3,dmg:1.3,count:1.15,speed:1.1,spawn:1.3,points:.9}},Ye={campaign:{name:"\u6218\u5F79",desc:"\u6491\u8FC7 10 \u6CE2\uFF0C\u5B88\u4F4F\u54E8\u7AD9",waves:10},endless:{name:"\u65E0\u5C3D",desc:"\u4E00\u6CE2\u63A5\u4E00\u6CE2\uFF0C\u770B\u4F60\u80FD\u6491\u591A\u4E45",waves:1/0}},ri={fastReload:{name:"\u5FEB\u901F\u6362\u5F39",desc:"\u6362\u5F39\u65F6\u95F4 \u221230%",price:1200},swift:{name:"\u75BE\u98CE\u6B65",desc:"\u79FB\u52A8\u901F\u5EA6 +12%\uFF0C\u4F53\u529B\u6D88\u8017 \u221230%",price:1e3},ironBody:{name:"\u94A2\u94C1\u4E4B\u8EAF",desc:"\u751F\u547D\u4E0A\u9650 +50",price:1500},scavenger:{name:"\u62FE\u8352\u8005",desc:"\u6389\u843D\u6982\u7387 \xD71.6\uFF0C\u5F39\u836F\u62FE\u53D6 +50%",price:1200},secondWind:{name:"\u4E0D\u5C48",desc:"\u6BCF\u6CE2\u4E00\u6B21\uFF1A\u81F4\u547D\u4F24\u5BB3\u540E\u4FDD\u7559 30 \u751F\u547D\u5E76\u77ED\u6682\u65E0\u654C",price:2500},deadeye:{name:"\u6B7B\u795E\u4E4B\u773C",desc:"\u7206\u5934\u4F24\u5BB3 +30%",price:1500}},us={heal:{name:"\u533B\u7597\u5305",desc:"\u56DE\u6EE1\u751F\u547D",price:350},armor:{name:"\u9632\u5F39\u8863",desc:"\u62A4\u7532\u8865\u6EE1\uFF08\u62B5\u6321 60% \u4F24\u5BB3\uFF09",price:450},grenade:{name:"\u624B\u96F7 \xD72",desc:`\u4E0A\u9650 ${we.max} \u9897`,price:300}},Cl=[{id:"ammo",name:"\u5F39\u836F\u5305",weight:38,color:16763196},{id:"health",name:"\u533B\u7597\u5305",weight:26,color:3997550},{id:"grenade",name:"\u624B\u96F7 \xD72",weight:14,color:13684944},{id:"berserk",name:"\u72C2\u66B4",weight:9,color:16726843,duration:12},{id:"speed",name:"\u6025\u901F",weight:8,color:3983615,duration:12},{id:"nuke",name:"\u6838\u5F39",weight:2,color:16777215}],Pl={chance:.06,life:25},ai={high:{name:"\u9AD8",pixelRatio:2,shadow:2048,maxZombies:36,particles:600,decals:90,order:2},medium:{name:"\u4E2D",pixelRatio:1.5,shadow:1024,maxZombies:28,particles:400,decals:60,order:1},low:{name:"\u4F4E",pixelRatio:1,shadow:0,maxZombies:20,particles:250,decals:40,order:0}},Ah={sensitivity:1,quality:"high",master:.8,sfx:1,music:.5,damageNumbers:!0,autoQuality:!0,fov:75},Os="zombie_fps_v1";var Ne=Math.PI*2,Bs=Math.PI/180,Rt=(s,t,e)=>s<t?t:s>e?e:s,nn=(s,t,e)=>s+(t-s)*e,Se=(s,t,e,n)=>mh.damp(s,t,e,n),vt=(s=0,t=1)=>s+Math.random()*(t-s);var zs=s=>s[Math.random()*s.length|0],Rh=s=>Math.random()<s;var Il=s=>(s=(s+Math.PI)%Ne,s<0&&(s+=Ne),s-Math.PI);function ug(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ll(s,t){let e=0;for(let i of s)e+=t(i);let n=Math.random()*e;for(let i of s)if(n-=t(i),n<=0)return i;return s[s.length-1]}function Ch(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${e<10?"0":""}${e}`}function ds(s,t=0){return Math.sin(s*1.3+t)*.5+Math.sin(s*2.7+t*1.7)*.3+Math.sin(s*5.1+t*.3)*.2}var ks=class{constructor(t=0,e=120,n=14){this.x=t,this.v=0,this.target=t,this.k=e,this.c=n}update(t){let e=Math.min(t,.1);for(;e>0;){let n=Math.min(e,.008333333333333333);this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*n,this.x+=this.v*n,e-=n}return this.x}},bi={x:0,y:0,z:0};function ea(s,t,e,n,i,r,a){let o=-1/0,l=1/0,c=0,h=0,u=0;if(Math.abs(n)<1e-9){if(s<a.minX||s>a.maxX)return-1}else{let d=1/n,f=(a.minX-s)*d,g=(a.maxX-s)*d,x=-1;if(f>g){let m=f;f=g,g=m,x=1}if(f>o&&(o=f,c=x,h=0,u=0),g<l&&(l=g),o>l)return-1}if(Math.abs(i)<1e-9){if(t<a.minY||t>a.maxY)return-1}else{let d=1/i,f=(a.minY-t)*d,g=(a.maxY-t)*d,x=-1;if(f>g){let m=f;f=g,g=m,x=1}if(f>o&&(o=f,c=0,h=x,u=0),g<l&&(l=g),o>l)return-1}if(Math.abs(r)<1e-9){if(e<a.minZ||e>a.maxZ)return-1}else{let d=1/r,f=(a.minZ-e)*d,g=(a.maxZ-e)*d,x=-1;if(f>g){let m=f;f=g,g=m,x=1}if(f>o&&(o=f,c=0,h=0,u=x),g<l&&(l=g),o>l)return-1}return l<0?-1:(bi.x=c,bi.y=h,bi.z=u,o>=0?o:0)}function Ph(s,t,e,n,i,r,a,o,l,c){let h=s-a,u=t-o,d=e-l,f=h*n+u*i+d*r,g=h*h+u*u+d*d-c*c;if(g>0&&f>0)return-1;let x=f*f-g;if(x<0)return-1;let m=-f-Math.sqrt(x);return m>=0?m:0}function Ih(s,t,e,n,i){let r=e-s,a=n-t;for(let o=0;o<i.length;o++){let l=i[o],c=0,h=1;if(Math.abs(r)<1e-9){if(s<l.minX||s>l.maxX)continue}else{let u=(l.minX-s)/r,d=(l.maxX-s)/r;if(u>d){let f=u;u=d,d=f}if(u>c&&(c=u),d<h&&(h=d),c>h)continue}if(Math.abs(a)<1e-9){if(t<l.minZ||t>l.maxZ)continue}else{let u=(l.minZ-t)/a,d=(l.maxZ-t)/a;if(u>d){let f=u;u=d,d=f}if(u>c&&(c=u),d<h&&(h=d),c>h)continue}return!0}return!1}function Dl(s,t,e,n,i){let r=Rt(s,n.minX,n.maxX),a=Rt(t,n.minZ,n.maxZ),o=s-r,l=t-a,c=o*o+l*l;if(c>=e*e)return!1;if(c>1e-8){let h=Math.sqrt(c),u=(e-h)/h;i.x=s+o*u,i.z=t+l*u}else{let h=s-n.minX+e,u=n.maxX-s+e,d=t-n.minZ+e,f=n.maxZ-t+e,g=Math.min(h,u,d,f);g===h?i.x=n.minX-e:g===u?i.x=n.maxX+e:g===d?i.z=n.minZ-e:i.z=n.maxZ+e}return!0}function Ze(s,t,e,n={}){let i=document.createElement("canvas");i.width=s,i.height=t;let r=i.getContext("2d");e(r,s,t,ug(n.seed||1));let a=new Xr(i);return a.wrapS=a.wrapT=Ps,n.repeat&&a.repeat.set(n.repeat,n.repeat),n.srgb!==!1&&(a.colorSpace=Oe),a.anisotropy=4,a}function na(s,t,e,n,i,r,a){for(let o of[-t,0,t])for(let l of[-e,0,e])n+o<-r||n+o>t+r||i+l<-r||i+l>e+r||a(n+o,i+l)}function Hs(s,t,e,n,i,r,a=2.5){for(let o=0;o<i;o++){s.fillStyle=r(n);let l=.6+n()*a;s.fillRect(n()*t,n()*e,l,l)}}function Lh(){return Ze(512,512,(s,t,e,n)=>{s.fillStyle="#3b3529",s.fillRect(0,0,t,e);for(let i=0;i<46;i++){let r=n()*t,a=n()*e,o=28+n()*110,l=18+n()*40;s.fillStyle=`rgba(${l|0},${l*.9|0},${l*.6|0},${.12+n()*.22})`,na(s,t,e,r,a,o,(c,h)=>{s.beginPath(),s.ellipse(c,h,o,o*(.4+n()*.8),n()*Math.PI,0,Math.PI*2),s.fill()})}Hs(s,t,e,n,9e3,i=>{let r=30+i()*75;return`rgba(${r|0},${r*.92|0},${r*.7|0},${.25+i()*.4})`}),s.strokeStyle="rgba(10,8,5,0.7)",s.lineWidth=1.2;for(let i=0;i<16;i++){let r=n()*t,a=n()*e;s.beginPath(),s.moveTo(r,a);for(let o=0;o<10;o++)r+=(n()-.5)*60,a+=(n()-.5)*60,s.lineTo(r,a);s.stroke()}s.lineWidth=1;for(let i=0;i<600;i++){let r=n()*t,a=n()*e;s.strokeStyle=`rgba(${90+n()*40|0},${80+n()*30|0},40,${.3+n()*.3})`,s.beginPath(),s.moveTo(r,a),s.lineTo(r+(n()-.5)*8,a-3-n()*8),s.stroke()}},{repeat:14,seed:7})}function Dh(){return Ze(256,256,(s,t,e,n)=>{s.fillStyle="#6e6e68",s.fillRect(0,0,t,e),Hs(s,t,e,n,3500,i=>{let r=70+i()*90;return`rgba(${r|0},${r|0},${r*.95|0},${.2+i()*.35})`},2);for(let i=0;i<10;i++){let r=n()*t,a=n()*e,o=15+n()*45;s.fillStyle=`rgba(30,30,28,${.1+n()*.2})`,na(s,t,e,r,a,o,(l,c)=>{s.beginPath(),s.ellipse(l,c,o,o*.6,n()*Math.PI,0,Math.PI*2),s.fill()})}s.strokeStyle="rgba(20,20,18,0.5)",s.lineWidth=2,s.beginPath(),s.moveTo(0,e*.5),s.lineTo(t,e*.5),s.stroke()},{seed:3})}function Uh(){return Ze(128,128,(s,t,e,n)=>{for(let i=0;i<t;i++){let r=150+55*Math.sin(i/t*Math.PI*8);s.fillStyle=`rgb(${r|0},${r|0},${r|0})`,s.fillRect(i,0,1,e)}Hs(s,t,e,n,900,i=>`rgba(40,30,20,${.1+i()*.3})`,3);for(let i=0;i<12;i++){let r=n()*t,a=n()*e,o=4+n()*14;s.fillStyle=`rgba(70,40,20,${.25+n()*.3})`,na(s,t,e,r,a,o,(l,c)=>{s.beginPath(),s.arc(l,c,o,0,Math.PI*2),s.fill()})}},{seed:11})}function Nh(){return Ze(256,256,(s,t,e,n)=>{let r=e/5;for(let a=0;a<5;a++){let o=95+n()*35;s.fillStyle=`rgb(${o|0},${o*.7|0},${o*.42|0})`,s.fillRect(0,a*r,t,r);for(let l=0;l<40;l++){let c=a*r+n()*r;s.strokeStyle=`rgba(${o*.6|0},${o*.42|0},${o*.25|0},${.2+n()*.3})`,s.lineWidth=.5+n(),s.beginPath(),s.moveTo(0,c),s.bezierCurveTo(t*.3,c+(n()-.5)*6,t*.7,c+(n()-.5)*6,t,c),s.stroke()}s.fillStyle="rgba(20,12,6,0.8)",s.fillRect(0,a*r,t,2)}Hs(s,t,e,n,600,a=>`rgba(0,0,0,${.05+a()*.12})`,2)},{seed:5})}function Fh(){return Ze(256,128,(s,t,e,n)=>{s.fillStyle="#8a7b52",s.fillRect(0,0,t,e);let i=3,r=4;for(let a=0;a<i;a++)for(let o=0;o<r;o++){let l=(o+a%2*.5)*(t/r),c=(a+.5)*(e/i),h=s.createRadialGradient(l-8,c-5,2,l,c,t/r*.55);h.addColorStop(0,"rgba(210,195,150,0.7)"),h.addColorStop(.75,"rgba(120,105,70,0.35)"),h.addColorStop(1,"rgba(50,42,25,0.6)"),s.fillStyle=h,na(s,t,e,l,c,t/r,(u,d)=>{s.beginPath(),s.ellipse(u,d,t/r*.5,e/i*.46,0,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(40,32,18,0.75)",s.lineWidth=2,s.stroke()})}Hs(s,t,e,n,1500,a=>`rgba(40,35,20,${.08+a()*.15})`,1.5)},{seed:9})}function Oh(s){return Ze(128,128,(t,e,n,i)=>{t.clearRect(0,0,e,n);let r=e/2,a=n/2,o=t.createRadialGradient(r,a,2,r,a,34);o.addColorStop(0,"rgba(120,8,8,0.95)"),o.addColorStop(.7,"rgba(95,6,6,0.8)"),o.addColorStop(1,"rgba(70,4,4,0)"),t.fillStyle=o,t.beginPath();for(let l=0;l<=24;l++){let c=l/24*Math.PI*2,h=26+i()*14,u=r+Math.cos(c)*h,d=a+Math.sin(c)*h;l===0?t.moveTo(u,d):t.lineTo(u,d)}t.closePath(),t.fill();for(let l=0;l<22;l++){let c=i()*Math.PI*2,h=30+i()*30,u=1.5+i()*5;t.fillStyle=`rgba(${90+i()*40|0},6,6,${.5+i()*.4})`,t.beginPath(),t.arc(r+Math.cos(c)*h,a+Math.sin(c)*h,u,0,Math.PI*2),t.fill()}},{seed:s})}function kh(){return Ze(32,32,(s,t,e)=>{s.clearRect(0,0,t,e);let n=t/2,i=e/2,r=s.createRadialGradient(n,i,1,n,i,14);r.addColorStop(0,"rgba(0,0,0,0.95)"),r.addColorStop(.35,"rgba(20,18,16,0.8)"),r.addColorStop(.6,"rgba(150,150,140,0.35)"),r.addColorStop(1,"rgba(120,120,110,0)"),s.fillStyle=r,s.fillRect(0,0,t,e)},{seed:2})}function Bh(){return Ze(128,128,(s,t,e,n)=>{s.clearRect(0,0,t,e);let i=t/2,r=e/2,a=s.createRadialGradient(i,r,4,i,r,62);a.addColorStop(0,"rgba(0,0,0,0.9)"),a.addColorStop(.5,"rgba(10,8,6,0.6)"),a.addColorStop(1,"rgba(20,15,10,0)"),s.fillStyle=a,s.beginPath();for(let o=0;o<=20;o++){let l=o/20*Math.PI*2,c=44+n()*18,h=i+Math.cos(l)*c,u=r+Math.sin(l)*c;o===0?s.moveTo(h,u):s.lineTo(h,u)}s.closePath(),s.fill()},{seed:4})}function zh(){return Ze(128,128,(s,t,e)=>{s.clearRect(0,0,t,e);let n=t/2,i=e/2,r=s.createRadialGradient(n,i,0,n,i,22);r.addColorStop(0,"rgba(255,255,230,1)"),r.addColorStop(.5,"rgba(255,190,80,0.9)"),r.addColorStop(1,"rgba(255,120,20,0)"),s.fillStyle=r,s.beginPath(),s.arc(n,i,22,0,Math.PI*2),s.fill(),s.fillStyle="rgba(255,200,100,0.85)";for(let a=0;a<6;a++){let o=a/6*Math.PI*2;s.beginPath(),s.moveTo(n+Math.cos(o-.18)*14,i+Math.sin(o-.18)*14),s.lineTo(n+Math.cos(o)*60,i+Math.sin(o)*60),s.lineTo(n+Math.cos(o+.18)*14,i+Math.sin(o+.18)*14),s.closePath(),s.fill()}},{seed:1})}function Vs(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){return Ze(64,64,(e,n,i)=>{e.clearRect(0,0,n,i);let r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,s),r.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.45)")),r.addColorStop(1,t),e.fillStyle=r,e.fillRect(0,0,n,i)},{seed:1})}function Hh(){return Ze(128,128,(s,t,e,n)=>{s.clearRect(0,0,t,e);let i=t/2,r=e/2,a=s.createRadialGradient(i-14,r-14,4,i,r,54);a.addColorStop(0,"#f4f1e4"),a.addColorStop(.8,"#cfcbb8"),a.addColorStop(1,"rgba(190,186,170,0)"),s.fillStyle=a,s.beginPath(),s.arc(i,r,54,0,Math.PI*2),s.fill();for(let o=0;o<14;o++){let l=n()*Math.PI*2,c=n()*36;s.fillStyle=`rgba(120,118,105,${.15+n()*.25})`,s.beginPath(),s.arc(i+Math.cos(l)*c,r+Math.sin(l)*c,2+n()*7,0,Math.PI*2),s.fill()}},{seed:6})}function Vh(){return Ze(128,128,(s,t,e,n)=>{s.clearRect(0,0,t,e);let i=t/2,r=e/2,a=s.createRadialGradient(i,r,4,i,r,60);a.addColorStop(0,"rgba(120,255,60,0.85)"),a.addColorStop(.6,"rgba(60,180,30,0.6)"),a.addColorStop(1,"rgba(30,120,10,0)"),s.fillStyle=a,s.beginPath();for(let o=0;o<=18;o++){let l=o/18*Math.PI*2,c=42+n()*20,h=i+Math.cos(l)*c,u=r+Math.sin(l)*c;o===0?s.moveTo(h,u):s.lineTo(h,u)}s.closePath(),s.fill();for(let o=0;o<16;o++){let l=n()*Math.PI*2,c=n()*36;s.fillStyle=`rgba(190,255,140,${.4+n()*.4})`,s.beginPath(),s.arc(i+Math.cos(l)*c,r+Math.sin(l)*c,1+n()*3,0,Math.PI*2),s.fill()}},{seed:8})}function Gh(){return Ze(128,128,(s,t,e)=>{s.fillStyle="#1a1c1e",s.fillRect(0,0,t,e),s.strokeStyle="#4a4e52",s.lineWidth=4;for(let n=0;n<=t;n+=16)s.beginPath(),s.moveTo(n,0),s.lineTo(n,e),s.stroke(),s.beginPath(),s.moveTo(0,n),s.lineTo(t,n),s.stroke()},{seed:2})}var ia=class{constructor(){this.ctx=null,this.ready=!1,this.vol={master:.8,sfx:1,music:.5},this.muted=!1,this.lx=0,this.lz=0,this.yaw=0,this._last={}}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e,this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=20,this.comp.ratio.value=6,this.comp.attack.value=.002,this.comp.release.value=.15,this.master=e.createGain(),this.comp.connect(this.master),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.comp),this.music=e.createGain(),this.music.connect(this.comp);let n=e.sampleRate*2,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noiseBuf=i,this._buildAmbient(),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.ready=!0}_buildAmbient(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=260,n.Q.value=.7;let i=t.createGain();i.gain.value=.05;let r=t.createOscillator();r.frequency.value=.08;let a=t.createGain();a.gain.value=140,r.connect(a),a.connect(n.frequency);let o=t.createOscillator();o.frequency.value=.13;let l=t.createGain();l.gain.value=.025,o.connect(l),l.connect(i.gain),e.connect(n),n.connect(i),i.connect(this.music),e.start(),r.start(),o.start();let c=t.createGain();c.gain.value=.06;let h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=220,h.connect(c),c.connect(this.music);for(let g of[55,55.6,65.4]){let x=t.createOscillator();x.type="sine",x.frequency.value=g;let m=t.createGain();m.gain.value=g===65.4?.35:1,x.connect(m),m.connect(h),x.start()}this.pulseG=t.createGain(),this.pulseG.gain.value=0,this.pulseG.connect(this.music);let u=t.createGain();u.gain.value=0,this.pulseLfo=t.createOscillator(),this.pulseLfo.type="square",this.pulseLfo.frequency.value=1.4;let d=t.createGain();d.gain.value=.5;let f=t.createConstantSource();f.offset.value=.5,this.pulseLfo.connect(d),d.connect(u.gain),f.connect(u.gain),u.connect(this.pulseG);for(let[g,x,m]of[["sine",55,1],["sawtooth",110,.12]]){let p=t.createOscillator();p.type=g,p.frequency.value=x;let v=t.createGain();v.gain.value=m,p.connect(v),v.connect(u),p.start()}this.pulseLfo.start(),f.start()}applyVolumes(){if(!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.vol.master,t,.02),this.sfx.gain.setTargetAtTime(this.vol.sfx,t,.02),this.music.gain.setTargetAtTime(this.vol.music,t,.05)}setVolumes(t){Object.assign(this.vol,t),this.applyVolumes()}toggleMute(){return this.muted=!this.muted,this.applyVolumes(),this.muted}setListener(t,e,n){this.lx=t,this.lz=e,this.yaw=n}setIntensity(t,e=0){if(!this.ctx)return;let n=this.ctx.currentTime;this.pulseG.gain.setTargetAtTime(.14*t,n,.6),this.pulseLfo.frequency.setTargetAtTime(1.2+.2*e,n,.6)}_out(t){let e=this.ctx,n=e.createGain(),i=n;if(t){let r=t.x-this.lx,a=t.z-this.lz,o=Math.hypot(r,a),l=Math.max(0,1-o/45);if(n.gain.value=l*l,e.createStereoPanner&&o>.1){let c=e.createStereoPanner(),h=Math.cos(this.yaw),u=-Math.sin(this.yaw);c.pan.value=Rt((r*h+a*u)/o,-1,1)*.8,n.connect(c),i=c}}return i.connect(this.sfx),n}_noise(t,e,n){let i=this.ctx,r=n.dur??.1,a=i.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0,a.playbackRate.value=n.rate??1;let o=i.createBiquadFilter();o.type=n.type??"lowpass",o.frequency.setValueAtTime(n.freq??2e3,t),n.freqEnd&&o.frequency.exponentialRampToValueAtTime(Math.max(20,n.freqEnd),t+r),o.Q.value=n.q??.8;let l=i.createGain(),c=n.vol??.5,h=n.attack??.001;l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(c,t+h),l.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(o),o.connect(l),l.connect(e),a.start(t,Math.random()*1.5),a.stop(t+r+.05)}_tone(t,e,n){let i=this.ctx,r=n.dur??.1,a=i.createOscillator();a.type=n.type??"sine",a.frequency.setValueAtTime(n.freq??440,t),n.freqEnd&&a.frequency.exponentialRampToValueAtTime(Math.max(10,n.freqEnd),t+(n.glideT??r)),a.detune.value=n.detune??0;let o=i.createGain(),l=n.vol??.3,c=n.attack??.002;o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(l,t+c),o.gain.exponentialRampToValueAtTime(1e-4,t+r);let h=a;if(n.filter){let u=i.createBiquadFilter();u.type=n.filter.type??"lowpass",u.frequency.value=n.filter.freq??800,u.Q.value=n.filter.q??1,a.connect(u),h=u}h.connect(o),o.connect(e),a.start(t),a.stop(t+r+.05)}play(t,e={}){if(!this.ready||this.muted)return;let n=this.ctx;if(n.state!=="running")return;let i=n.currentTime,r=e.gap??.02,a=this._last[t]??-1;if(i-a<r)return;this._last[t]=i;let o=this._out(e.pos),l=e.vol??1,c=e.rate??1,h=i+.005,u=(f,g)=>this._noise(h+f,o,{...g,vol:g.vol*l,rate:(g.rate??1)*c}),d=(f,g)=>this._tone(h+f,o,{...g,vol:g.vol*l,freq:g.freq*c,freqEnd:g.freqEnd?g.freqEnd*c:void 0});switch(t){case"pistol":u(0,{dur:.12,freq:3500,freqEnd:600,vol:.55}),d(0,{freq:200,freqEnd:55,dur:.12,vol:.5}),d(0,{type:"square",freq:1500,dur:.012,vol:.12});break;case"smg":u(0,{dur:.07,freq:4500,freqEnd:900,vol:.4}),d(0,{freq:260,freqEnd:90,dur:.07,vol:.3});break;case"rifle":u(0,{dur:.15,freq:3200,freqEnd:500,vol:.65}),d(0,{freq:170,freqEnd:45,dur:.15,vol:.6}),d(0,{type:"square",freq:900,dur:.01,vol:.1});break;case"shotgun":u(0,{dur:.32,freq:1900,freqEnd:200,vol:.9}),d(0,{freq:130,freqEnd:30,dur:.3,vol:.9}),u(.1,{dur:.5,freq:700,freqEnd:120,vol:.3});break;case"magnum":u(0,{dur:.35,freq:2400,freqEnd:300,vol:.9}),d(0,{freq:160,freqEnd:30,dur:.35,vol:.9}),u(.14,{dur:.25,freq:900,vol:.25}),u(.3,{dur:.25,freq:600,vol:.12});break;case"launcher":d(0,{freq:110,freqEnd:40,dur:.22,vol:.7}),u(0,{dur:.15,freq:1200,vol:.35});break;case"knife":u(0,{dur:.09,type:"bandpass",freq:700,freqEnd:2800,q:2,vol:.35});break;case"knife_hit":d(0,{freq:180,freqEnd:60,dur:.1,vol:.6}),u(0,{dur:.08,freq:1500,vol:.4});break;case"hit":d(0,{freq:900,freqEnd:700,dur:.05,vol:.22});break;case"headshot":d(0,{type:"triangle",freq:1400,freqEnd:1100,dur:.07,vol:.3}),d(0,{freq:1900,dur:.05,vol:.15});break;case"kill":d(0,{freq:300,freqEnd:120,dur:.12,vol:.35}),u(0,{dur:.06,type:"highpass",freq:2e3,vol:.15});break;case"hurt":d(0,{type:"sawtooth",freq:150,freqEnd:90,dur:.14,vol:.3,filter:{freq:900}}),u(0,{dur:.08,freq:800,vol:.4});break;case"heartbeat":d(0,{freq:60,freqEnd:40,dur:.12,vol:.5}),d(.18,{freq:55,freqEnd:38,dur:.1,vol:.3});break;case"zombie_growl":{let f=(55+Math.random()*35)*c;d(0,{type:"sawtooth",freq:f,freqEnd:f*.75,dur:.6+Math.random()*.5,vol:.3,attack:.08,filter:{freq:500,q:2}}),d(0,{type:"sawtooth",freq:f*1.01,freqEnd:f*.76,dur:.6,vol:.2,attack:.1,filter:{freq:420,q:2}});break}case"zombie_attack":u(0,{dur:.18,type:"bandpass",freq:500,freqEnd:1500,q:1.5,vol:.4}),d(.1,{type:"square",freq:90,dur:.05,vol:.3});break;case"zombie_die":d(0,{type:"sawtooth",freq:110,freqEnd:35,dur:.5,vol:.35,attack:.02,filter:{freq:600}});break;case"screamer":d(0,{type:"sawtooth",freq:700,freqEnd:1500,dur:.35,vol:.35,filter:{freq:3e3}}),d(.3,{type:"sawtooth",freq:1500,freqEnd:500,dur:.7,vol:.35,filter:{freq:3e3}}),u(0,{dur:.8,type:"bandpass",freq:1800,q:3,vol:.15});break;case"brute_roar":d(0,{type:"sawtooth",freq:48,dur:1,vol:.5,attack:.05,filter:{freq:300}}),u(0,{dur:1,freq:400,vol:.3});break;case"boss_roar":d(0,{type:"sawtooth",freq:38,dur:1.6,vol:.7,attack:.05,filter:{freq:260}}),d(0,{type:"sawtooth",freq:57,dur:1.6,vol:.3,attack:.05,filter:{freq:300}}),u(0,{dur:1.6,freq:350,vol:.4});break;case"explosion":u(0,{dur:.9,freq:500,freqEnd:60,vol:1}),d(0,{freq:75,freqEnd:22,dur:.55,vol:1}),u(.05,{dur:.4,freq:2500,freqEnd:300,vol:.4});break;case"footstep":u(0,{dur:.06,freq:500+Math.random()*300,vol:.1,rate:.8+Math.random()*.4});break;case"jump":u(0,{dur:.08,freq:700,vol:.12});break;case"land":u(0,{dur:.1,freq:350,vol:.25}),d(0,{freq:90,freqEnd:50,dur:.08,vol:.2});break;case"pickup":d(0,{freq:660,dur:.08,vol:.25}),d(.08,{freq:990,dur:.12,vol:.25});break;case"buy":d(0,{type:"square",freq:880,dur:.04,vol:.12}),d(.06,{type:"square",freq:1320,dur:.06,vol:.12});break;case"click":d(0,{type:"square",freq:1400,dur:.02,vol:.1});break;case"error":d(0,{type:"square",freq:220,dur:.12,vol:.12});break;case"wave_start":for(let f=0;f<3;f++)d(f*.5,{type:"sawtooth",freq:300,freqEnd:520,dur:.45,vol:.22,filter:{freq:1200}}),d(f*.5+.25,{type:"sawtooth",freq:520,freqEnd:300,dur:.45,vol:.22,filter:{freq:1200}});break;case"wave_clear":[523,659,784].forEach((f,g)=>d(g*.12,{type:"triangle",freq:f,dur:.4,vol:.3}));break;case"streak":[880,1175,1568].forEach((f,g)=>d(g*.07,{type:"triangle",freq:f,dur:.12,vol:.25}));break;case"nuke":d(0,{type:"sawtooth",freq:900,freqEnd:40,dur:1.5,vol:.5,filter:{freq:2e3}}),u(0,{dur:1.5,freq:300,freqEnd:50,vol:.8});break;case"spit":u(0,{dur:.22,type:"bandpass",freq:900,freqEnd:1600,q:2,vol:.4}),d(0,{freq:300,freqEnd:500,dur:.12,vol:.15});break;case"acid":u(0,{dur:.4,type:"highpass",freq:3e3,vol:.12});break;case"throw":u(0,{dur:.15,type:"bandpass",freq:600,freqEnd:2e3,vol:.3});break;case"bounce":d(0,{freq:240,freqEnd:120,dur:.04,vol:.25}),u(0,{dur:.03,freq:3e3,vol:.15});break;case"switch":u(0,{dur:.03,freq:4e3,vol:.25}),u(.08,{dur:.03,freq:3e3,vol:.2});break;case"empty":d(0,{type:"square",freq:2e3,dur:.015,vol:.12}),u(0,{dur:.02,type:"highpass",freq:2e3,vol:.1});break;case"reload_out":u(0,{dur:.04,type:"bandpass",freq:2500,q:2,vol:.3}),d(0,{type:"square",freq:300,dur:.02,vol:.1});break;case"reload_in":u(0,{dur:.05,type:"bandpass",freq:1500,q:2,vol:.35}),d(.02,{type:"square",freq:500,dur:.03,vol:.15});break;case"bolt":u(0,{dur:.04,type:"bandpass",freq:3500,q:3,vol:.35}),d(.03,{type:"square",freq:800,dur:.02,vol:.12});break;case"slam":d(0,{freq:55,freqEnd:18,dur:.6,vol:1}),u(0,{dur:.5,freq:300,freqEnd:60,vol:.8});break;case"stagger":u(0,{dur:.08,type:"bandpass",freq:1200,vol:.3}),d(0,{freq:200,freqEnd:100,dur:.1,vol:.2});break;case"buff":d(0,{freq:440,freqEnd:880,dur:.3,vol:.3}),d(0,{freq:660,freqEnd:1320,dur:.3,vol:.2});break;default:break}}};var sa=class{constructor(){this.keys=new Set,this.pressed=new Set,this.mouse={dx:0,dy:0,left:!1,right:!1,leftPressed:!1,wheel:0},this.locked=!1,this.freeLook=!1,this.onLockChange=null,this.canvas=null,this._pending=null}init(t){this.canvas=t,window.addEventListener("keydown",e=>{let n=e.target&&e.target.tagName;!this.locked&&(n==="INPUT"||n==="TEXTAREA"||n==="SELECT")||(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),(e.code==="Space"||e.code==="Tab"||e.code.startsWith("Arrow"))&&e.preventDefault())}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.clear()),document.addEventListener("mousemove",e=>{(this.locked||this.freeLook)&&(this.mouse.dx+=e.movementX||0,this.mouse.dy+=e.movementY||0)}),document.addEventListener("mousedown",e=>{!this.locked&&!this.freeLook||(e.button===0?(this.mouse.left=!0,this.mouse.leftPressed=!0):e.button===2&&(this.mouse.right=!0))}),document.addEventListener("mouseup",e=>{e.button===0?this.mouse.left=!1:e.button===2&&(this.mouse.right=!1)}),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("wheel",e=>{(this.locked||this.freeLook)&&(this.mouse.wheel+=Math.sign(e.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||(this.mouse.left=!1,this.mouse.right=!1);let e=this._pending;this._pending=null,e&&e(this.locked),this.onLockChange&&this.onLockChange(this.locked)}),document.addEventListener("pointerlockerror",()=>{let e=this._pending;this._pending=null,e&&e(!1)})}requestLock(){return new Promise(t=>{if(this.locked)return t(!0);let e=this.canvas,n=!1,i=o=>{n||(n=!0,clearTimeout(r),this._pending===i&&(this._pending=null),t(o))},r=setTimeout(()=>i(!1),1500);this._pending=i;let a=()=>{try{let o=e.requestPointerLock();o&&o.catch&&o.catch(()=>i(!1))}catch{i(!1)}};try{let o=e.requestPointerLock({unadjustedMovement:!0});o&&o.catch&&o.catch(a)}catch{a()}})}exitLock(){document.pointerLockElement&&document.exitPointerLock()}consumeLook(){let t={dx:this.mouse.dx,dy:this.mouse.dy};return this.mouse.dx=0,this.mouse.dy=0,t}endFrame(){this.pressed.clear(),this.mouse.leftPressed=!1,this.mouse.wheel=0}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}clear(){this.keys.clear(),this.pressed.clear(),this.mouse.left=!1,this.mouse.right=!1,this.mouse.leftPressed=!1}inject(t,e){this.mouse.dx+=t,this.mouse.dy+=e}setKey(t,e){e?(this.keys.has(t)||this.pressed.add(t),this.keys.add(t)):this.keys.delete(t)}};var ra=class{constructor(t){this.game=t,this.scene=t.scene,this.colliders=[],this.barrels=[],this.lamps=[],this.redLamps=[],this.alert=0,this.time=0,this.flowT=0}build(){this.scene.fog=new Vr(724760,.02),this._materials(),this._sky(),this._lights(),this._ground(),this._walls(),this._ruins(),this._containers(),this._props(),this._lamps(),this._tower(),this._buildGrid(),this.computeFlow(0,0)}_materials(){let t=this.tex={ground:Lh(),concrete:Dh(),metal:Uh(),wood:Nh(),sandbag:Fh(),grate:Gh()},e=n=>new te(n);this.mat={concrete:e({map:t.concrete,roughness:.95}),wood:e({map:t.wood,roughness:.85}),sandbag:e({map:t.sandbag,roughness:1}),dark:e({color:2763824,roughness:.6,metalness:.6}),container:[9059114,3104650,5204794,8022570].map(n=>e({map:t.metal,color:n,roughness:.7,metalness:.4})),barrelRed:e({map:t.metal,color:11740702,roughness:.6,metalness:.5}),barrelGray:e({map:t.metal,color:5922920,roughness:.6,metalness:.6}),hazard:e({color:14725120,roughness:.6}),lampHead:new xe({color:16767392}),redLamp:new xe({color:16719904}),tree:e({color:3813160,roughness:1}),rock:e({color:5591114,roughness:1}),grate:e({map:t.grate,roughness:.7,metalness:.5}),crateGreen:e({map:t.metal,color:4876868,roughness:.7,metalness:.3})}}box(t,e,n,i,r,a,o,l={}){let c=new Pt(new be(t,e,n),i);if(c.position.set(r,a+e/2,o),l.ry&&(c.rotation.y=Math.PI/2),c.castShadow=l.shadow!==!1,c.receiveShadow=!0,this.scene.add(c),l.collide){let h=l.ry?n:t,u=l.ry?t:n,d={minX:r-h/2,maxX:r+h/2,minZ:o-u/2,maxZ:o+u/2,minY:a,maxY:a+e};this.colliders.push(d),c.userData.collider=d}return c}_sky(){let t=new en({side:Re,depthWrite:!1,fog:!1,uniforms:{top:{value:new Et().setHex(263693,bn)},mid:{value:new Et().setHex(1120814,bn)},bottom:{value:new Et().setHex(724760,bn)}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; varying vec3 vP;
        void main(){ float h = normalize(vP).y; vec3 c = h > 0.0 ? mix(mid, top, pow(h, 0.6)) : mix(mid, bottom, smoothstep(0.0, 0.08, -h));
        gl_FragColor = vec4(c, 1.0); }`});this.sky=new Pt(new Xe(280,24,12),t),this.sky.renderOrder=-1,this.scene.add(this.sky);let e=900,n=new Float32Array(e*3);for(let o=0;o<e;o++){let l=Math.random()*Math.PI*2,c=Math.asin(Math.random()*.95+.05);n[o*3]=Math.cos(l)*Math.cos(c)*260,n[o*3+1]=Math.sin(c)*260,n[o*3+2]=Math.sin(l)*Math.cos(c)*260}let i=new Pe;i.setAttribute("position",new Ce(n,3)),this.stars=new qr(i,new Us({color:13621503,size:1.8,sizeAttenuation:!1,transparent:!0,opacity:.8,fog:!1,map:Vs(),depthWrite:!1,blending:tn})),this.scene.add(this.stars),this.moonGroup=new se;let r=new Bn(new vn({map:Hh(),fog:!1,transparent:!0,depthWrite:!1}));r.position.set(120,150,-170),r.scale.set(26,26,1),this.moonGroup.add(r);let a=new Bn(new vn({map:Vs("rgba(180,200,255,0.7)"),fog:!1,transparent:!0,depthWrite:!1,blending:tn}));a.position.copy(r.position),a.scale.set(95,95,1),this.moonGroup.add(a),this.scene.add(this.moonGroup)}_lights(){this.hemi=new os(4874122,2761241,1.1),this.scene.add(this.hemi),this.moon=new ls(11058687,2.4),this.moon.position.set(30,60,20),this.moon.castShadow=!0,this.moon.shadow.camera.left=-45,this.moon.shadow.camera.right=45,this.moon.shadow.camera.top=45,this.moon.shadow.camera.bottom=-45,this.moon.shadow.camera.near=1,this.moon.shadow.camera.far=170,this.moon.shadow.bias=-4e-4,this.moon.shadow.normalBias=.03,this.scene.add(this.moon),this.scene.add(this.moon.target)}applyQuality(t){let e=t.shadow>0;this.moon.castShadow=e,e&&(this.moon.shadow.mapSize.set(t.shadow,t.shadow),this.moon.shadow.map&&(this.moon.shadow.map.dispose(),this.moon.shadow.map=null))}_ground(){let t=$e.half*2+2,e=new Pt(new yn(t,t),new te({map:this.tex.ground,roughness:1}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.scene.add(e);let n=new Pt(new yn(520,520),new te({color:1709842,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=-.02,n.receiveShadow=!0,this.outer=n,this.scene.add(n);let i=new ii(new is(.16,0),this.mat.rock,70),r=new zt,a=new Ue,o=new Be,l=new L,c=new L;for(let h=0;h<70;h++){let u=.4+Math.random()*1.3;o.set(Math.random()*3,Math.random()*3,Math.random()*3),a.setFromEuler(o),l.set(vt(-34,34),.06,vt(-34,34)),c.set(u,u*.7,u),r.compose(l,a,c),i.setMatrixAt(h,r)}i.castShadow=!0,i.receiveShadow=!0,this.scene.add(i)}_walls(){let t=$e.half,e=$e.wallH,n=this.tex.concrete.clone();n.repeat.set(26,1.3),n.needsUpdate=!0;let i=new te({map:n,roughness:.95,color:11579560});this.box(t*2+1.2,e,1.2,i,0,0,-t-.6,{collide:!0,shadow:!1}),this.box(t*2+1.2,e,1.2,i,0,0,t+.6,{collide:!0,shadow:!1}),this.box(1.2,e,t*2+1.2,i,-t-.6,0,0,{collide:!0,shadow:!1}),this.box(1.2,e,t*2+1.2,i,t+.6,0,0,{collide:!0,shadow:!1});for(let f=-4;f<=4;f++){let g=f*8;Math.abs(g)<3||(this.box(1.5,e+.7,1.5,this.mat.concrete,g,0,-t-.6,{collide:!0}),this.box(1.5,e+.7,1.5,this.mat.concrete,g,0,t+.6,{collide:!0}),this.box(1.5,e+.7,1.5,this.mat.concrete,-t-.6,0,g,{collide:!0}),this.box(1.5,e+.7,1.5,this.mat.concrete,t+.6,0,g,{collide:!0}))}for(let[f,g,x]of[[0,-t-.6,0],[0,t+.6,0],[-t-.6,0,1],[t+.6,0,1]])this._gate(f,g,x);let r=304,a=new ii(new ss(.45,.025,4,10),this.mat.dark,r),o=new zt,l=new L,c=new L(1,1,1),h=new Ue().setFromAxisAngle(new L(0,1,0),Math.PI/2),u=new Ue,d=0;for(let f=0;f<76;f++){let g=-36+f*.96;for(let x of[-t-.6,t+.6])l.set(g,e+.3,x),o.compose(l,h,c),a.setMatrixAt(d++,o);for(let x of[-t-.6,t+.6])l.set(x,e+.3,g),o.compose(l,u,c),a.setMatrixAt(d++,o)}this.scene.add(a)}_gate(t,e,n){let i=$e.wallH,r=n?0:1,a=n?1:0;this.box(1.3,i+1.8,1.3,this.mat.dark,t-r*2.9,0,e-a*2.9,{collide:!0}),this.box(1.3,i+1.8,1.3,this.mat.dark,t+r*2.9,0,e+a*2.9,{collide:!0}),this.box(n?1.3:7,.7,n?7:1.3,this.mat.dark,t,i+1.1,e,{shadow:!1}),this.box(n?.25:4.6,i,n?4.6:.25,this.mat.grate,t,0,e,{collide:!0});let o=new Pt(new be(.5,.25,.25),this.mat.redLamp.clone()),l=n?t<0?1:-1:e<0?1:-1;o.position.set(t+r*l*.75,i+.55,e+a*l*.75),this.scene.add(o),this.redLamps.push(o)}_ruins(){for(let n of[-1,1])for(let i of[-1,1]){this._wallSeg(n*21,n*24.2,i*27,3.6,.6,"x");let r=Math.min(n*26.8,n*34),a=Math.max(n*26.8,n*34),o=a-r,l=(r+a)/2;this.box(o,1,.6,this.mat.concrete,l,0,i*27,{collide:!0}),this.box(o,1.4,.6,this.mat.concrete,l,2.2,i*27,{collide:!0}),this.box(1.3,1.2,.6,this.mat.concrete,r+.65,1,i*27,{collide:!0}),this.box(1.3,1.2,.6,this.mat.concrete,a-.65,1,i*27,{collide:!0}),this._wallSeg(i*27,i*29.3,n*27,3.6,.6,"z"),this._wallSeg(i*31.7,i*34,n*27,3.6,.6,"z"),this.box(.35,.35,5,this.mat.wood,n*30.5,.2,i*30.5,{shadow:!0}).rotation.set(.25,n*i*.8,0)}}_wallSeg(t,e,n,i,r,a){let o=Math.min(t,e),l=Math.max(t,e),c=l-o,h=(o+l)/2;a==="x"?this.box(c,i,r,this.mat.concrete,h,0,n,{collide:!0}):this.box(r,i,c,this.mat.concrete,n,0,h,{collide:!0})}_containers(){let t=[[-16,-6,0,0],[14,-12,1,1],[-12,14,1,2],[18,8,0,0],[-22,4,0,1,1],[6,22,0,2],[-6,-22,1,0],[24,-24,0,1],[-26,-18,1,2],[26,18,1,0]],e=6,n=2.5,i=2.6;for(let[r,a,o,l,c]of t)this.box(e,i,n,this.mat.container[l],r,0,a,{ry:!!o,collide:!0}),c&&this.box(e,i,n,this.mat.container[(l+2)%4],r,i,a,{ry:!!o,collide:!0})}_props(){for(let[r,a,o]of[[8,4,0],[8,-4,0],[-8,4,0],[-8,-4,0],[4,8,1],[-4,8,1],[4,-8,1],[-4,-8,1],[0,15,0],[0,-15,0],[15,0,1],[-15,0,1]])this.box(2.6,1.1,.55,this.mat.concrete,r,0,a,{ry:!!o,collide:!0});let t=[[5.5,4.5],[6.8,4.5],[5.5,4.5,1],[-6,5.5],[-6,6.8],[12,14],[13.3,14],[12,14,1],[-14,-12],[-12.7,-12],[22,2],[-2,24],[-24,22],[30,-4],[-30,-6],[-10,26],[-19,-10],[16,-4]];for(let[r,a,o]of t)this.box(1.2,1.2,1.2,this.mat.wood,r,o?1.2:0,a,{collide:!o});for(let[r,a,o]of[[0,5,0],[3.5,0,1],[-3.5,0,1],[0,-5,0],[16,-2,1],[-16,16,0],[11,25,0],[-24,-8,1]])this.box(2.4,.9,.6,this.mat.sandbag,r,0,a,{ry:!!o,collide:!0});for(let[r,a]of[[0,-3.2],[1.15,-3.2],[2.3,-3.2],[-2,2.5]])this.box(1.1,.5,.55,this.mat.crateGreen,r,0,a,{collide:!0});let e=this.box(1.1,.5,.55,this.mat.crateGreen,.6,.5,-3.2,{shadow:!1});e.rotation.y=.12;let n=[[10,-3],[-9,10],[3,17],[-17,-1],[20,14],[-20,24],[28,6],[-28,10],[12,-18]],i=[[7,-10],[-7,-11],[12,5],[-12,3],[2,-16],[-3,12],[19,-8],[-20,-24],[-14,8]];for(let[r,a]of n)this._barrel(r,a,!0);for(let[r,a]of i)this._barrel(r,a,!1);for(let[r,a]of[[33,-14],[-33,16],[16,33],[-18,-33],[34,22],[-22,33],[-10,32],[30,-20]])this._tree(r,a)}_barrel(t,e,n){let i=new se,r=new Pt(new ze(.35,.35,.95,14),n?this.mat.barrelRed:this.mat.barrelGray);r.position.y=.475,r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(let o of[.25,.7]){let l=new Pt(new ze(.37,.37,.05,14),this.mat.dark);l.position.y=o,i.add(l)}if(n){let o=new Pt(new ze(.355,.355,.12,14),this.mat.hazard);o.position.y=.5,i.add(o)}i.position.set(t,0,e),i.rotation.y=Math.random()*Math.PI,this.scene.add(i);let a={minX:t-.36,maxX:t+.36,minZ:e-.36,maxZ:e+.36,minY:0,maxY:.95};if(this.colliders.push(a),n){let o={x:t,z:e,hp:30,alive:!0,mesh:i,col:a};a.barrel=o,this.barrels.push(o)}}resetBarrels(){for(let t of this.barrels)t.alive||(t.alive=!0,t.hp=30,this.scene.add(t.mesh),this.colliders.push(t.col));this._markBlocked()}_tree(t,e){let n=new se,i=new Pt(new ze(.16,.3,4.2,6),this.mat.tree);i.position.y=2.1,i.castShadow=!0,n.add(i);for(let r=0;r<4;r++){let a=new Pt(new ze(.04,.1,2,5),this.mat.tree);a.position.y=1,a.castShadow=!0;let o=new se;o.position.y=2.4+r*.5,o.rotation.set(.9+Math.random()*.4,r*1.7+Math.random(),0),o.add(a),n.add(o)}n.position.set(t,0,e),n.rotation.y=Math.random()*6,this.scene.add(n),this.colliders.push({minX:t-.3,maxX:t+.3,minZ:e-.3,maxZ:e+.3,minY:0,maxY:4})}_lamps(){for(let[t,e]of[[12,12],[-12,12],[12,-12],[-12,-12],[0,24],[0,-24]]){this.box(.16,5,.16,this.mat.dark,t,0,e,{collide:!0});let n=e>0?-1:1;this.box(.1,.1,1.3,this.mat.dark,t,4.9,e+n*.65,{shadow:!1});let i=new Pt(new be(.5,.12,.7),this.mat.lampHead);i.position.set(t,4.85,e+n*1.3),this.scene.add(i);let r=new Mn(16758890,55,26,2);r.position.set(t,4.65,e+n*1.3),this.scene.add(r),this.lamps.push({light:r,head:i,base:55,seed:Math.random()*10,broken:this.lamps.length===2})}}_tower(){for(let[n,i]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])this.box(.2,6,.2,this.mat.dark,0+n,0,31+i,{shadow:!0});this.box(3.2,.25,3.2,this.mat.wood,0,6,31,{shadow:!0});for(let[n,i,r,a]of[[0,-1.55,3.2,.08],[0,1.55,3.2,.08],[-1.55,0,.08,3.2],[1.55,0,.08,3.2]])this.box(r,1,a,this.mat.dark,0+n,6.25,31+i,{shadow:!1});for(let[n,i]of[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]])this.box(.12,2,.12,this.mat.dark,0+n,6.25,31+i,{shadow:!1});this.box(3.8,.15,3.8,this.mat.dark,0,8.25,31,{shadow:!0});for(let n=0;n<10;n++)this.box(.5,.05,.05,this.mat.dark,0,.4+n*.6,31-1.5,{shadow:!1});this.colliders.push({minX:0-1.4,maxX:0+1.4,minZ:31-1.4,maxZ:31+1.4,minY:0,maxY:6})}_buildGrid(){let t=$e.gridN;this.N=t,this.o=$e.origin,this.c=$e.cell,this.blocked=new Uint8Array(t*t),this.dist=new Int16Array(t*t),this.queue=new Int32Array(t*t),this._markBlocked()}_markBlocked(){let t=this.N,e=this.o,n=this.c,i=this.blocked;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=e+(a+.5)*n,l=e+(r+.5)*n,c=0;if(Math.abs(o)>$e.half-.7||Math.abs(l)>$e.half-.7)c=1;else for(let h of this.colliders)if(o>h.minX-.5&&o<h.maxX+.5&&l>h.minZ-.5&&l<h.maxZ+.5){c=1;break}i[r*t+a]=c}}cellOf(t,e){let n=Rt(Math.floor((t-this.o)/this.c),0,this.N-1);return Rt(Math.floor((e-this.o)/this.c),0,this.N-1)*this.N+n}computeFlow(t,e){let n=this.N,i=this.dist,r=this.blocked,a=this.queue;i.fill(32767);let o=this.cellOf(t,e);i[o]=0,a[0]=o;let l=0,c=1;for(;l<c;){let h=a[l++],u=h%n,d=h/n|0,f=i[h]+1;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){if(!x&&!g)continue;let m=u+x,p=d+g;if(m<0||p<0||m>=n||p>=n)continue;let v=p*n+m;r[v]||i[v]<=f||x&&g&&(r[d*n+m]||r[p*n+u])||(i[v]=f,a[c++]=v)}}this.flowT=0}flowDir(t,e,n){let i=this.N,r=this.dist,a=this.blocked,o=Rt(Math.floor((t-this.o)/this.c),0,i-1),l=Rt(Math.floor((e-this.o)/this.c),0,i-1),c=o,h=l,u=r[l*i+o];for(let p=0;p<2;p++){let v=-1,w=-1,_=u;for(let C=-1;C<=1;C++)for(let T=-1;T<=1;T++){if(!T&&!C)continue;let A=c+T,P=h+C;if(A<0||P<0||A>=i||P>=i)continue;let b=P*i+A;a[b]||r[b]>=_||T&&C&&(a[h*i+A]||a[P*i+c])||(_=r[b],v=A,w=P)}if(v<0||(c=v,h=w,u=_,u===0))break}if(c===o&&h===l)return!1;let d=this.o+(c+.5)*this.c,f=this.o+(h+.5)*this.c,g=d-t,x=f-e,m=Math.hypot(g,x)||1;return n.x=g/m,n.z=x/m,!0}reachable(t,e){return this.dist[this.cellOf(t,e)]<32767}los(t,e,n,i){return!Ih(t,e,n,i,this.colliders)}isFree(t,e,n){let i=$e.half-n-.7;if(Math.abs(t)>i||Math.abs(e)>i)return!1;for(let r of this.colliders)if(t>r.minX-n&&t<r.maxX+n&&e>r.minZ-n&&e<r.maxZ+n)return!1;return!0}randomFreePos(t,e,n,i){let r=$e.half-1.2;for(let a=0;a<30;a++){let o=Math.random()*Math.PI*2,l=t+Math.random()*(e-t),c=Rt(n+Math.cos(o)*l,-r,r),h=Rt(i+Math.sin(o)*l,-r,r);if(this.isFree(c,h,.6)&&this.reachable(c,h))return{x:c,z:h}}for(let a=0;a<60;a++){let o=vt(-r,r),l=vt(-r,r);if(this.isFree(o,l,.6)&&this.reachable(o,l))return{x:o,z:l}}return{x:n+3,z:i}}raycast(t,e,n,i,r,a,o){let l=o;this._hitCol=null;for(let c=0;c<this.colliders.length;c++){let h=this.colliders[c],u=ea(t,e,n,i,r,a,h);u>=0&&u<l&&(l=u,this._hitCol=h,this._nx=bi.x,this._ny=bi.y,this._nz=bi.z)}return l}getHitNormal(){return{x:this._nx||0,y:this._ny||1,z:this._nz||0}}moveCircle(t,e,n,i,r,a,o){let l={x:t+n*a,z:e};for(let h of this.colliders)Dl(l.x,l.z,r,h,l);l.z=e+i*a;for(let h of this.colliders)Dl(l.x,l.z,r,h,l);let c=$e.half-r-.2;return o.x=Rt(l.x,-c,c),o.z=Rt(l.z,-c,c),o}damageBarrel(t,e){t.alive&&(t.hp-=e,t.hp<=0&&this.explodeBarrel(t))}explodeBarrel(t){if(!t.alive)return;t.alive=!1,this.scene.remove(t.mesh);let e=this.colliders.indexOf(t.col);e>=0&&this.colliders.splice(e,1),this._markBlocked(),this.game.explode({x:t.x,y:.5,z:t.z},6,300,{source:"barrel",hurtPlayer:!0})}update(t,e,n,i){this.time=i,this.sky.position.set(e,0,n),this.stars.position.set(e,0,n),this.moonGroup.position.set(e,0,n),this.moon.position.set(e+30,60,n+20),this.moon.target.position.set(e,0,n);for(let a of this.lamps){let o=1;a.broken?o=Math.sin(i*23+a.seed)+Math.sin(i*7.3+a.seed*2)>.9?.15:1:o=.92+.08*Math.sin(i*11+a.seed)*Math.sin(i*3.1+a.seed),a.light.intensity=a.base*o,a.head.material=o<.5?this.mat.dark:this.mat.lampHead}let r=this.alert>0?.5+.5*Math.sin(i*6):.35;for(let a of this.redLamps)a.material.color.setRGB(.6+r,.05,.05);this.flowT+=t,(this.flowT>.3||this.cellOf(e,n)!==this._lastCell)&&(this.flowT=0,this._lastCell=this.cellOf(e,n),this.computeFlow(e,n))}};var aa=new Be,oa=class{constructor(t){this.game=t,this.scene=t.scene,this.time=0,this.trauma=0,this.shake={x:0,y:0,roll:0,pitch:0,yaw:0},this.seed=Math.random()*100,this.v=new L,this.d=new L}init(t){this._particles(t.particles),this._casings(40),this._tracers(24),this._decals(t.decals),this._flashes(),this._booms(),this._rings(),this._acids(),this._nums(),this._gun()}_particles(t){let e=new xe({color:16777215});this.pMesh=new ii(new be(1,1,1),e,t),this.pMesh.instanceMatrix.setUsage(ph),this.pMesh.frustumCulled=!1;let n=new Et(1,1,1),i=new zt().makeScale(0,0,0);for(let r=0;r<t;r++)this.pMesh.setColorAt(r,n),this.pMesh.setMatrixAt(r,i);this.pMesh.instanceMatrix.needsUpdate=!0,this.scene.add(this.pMesh),this.pN=t,this.p=[];for(let r=0;r<t;r++)this.p.push({life:0,maxLife:1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,size:.1,grav:0,drag:0,stick:!1,r:1,g:1,b:1,r2:1,g2:1,b2:1,rx:0,ry:0,rz:0,spin:0});this.pCursor=0,this._m=new zt,this._q=new Ue,this._s=new L,this._pos=new L,this._c=new Et}emit(t){for(let e=0;e<t.count;e++){let n=this.p[this.pCursor];this.pCursor=(this.pCursor+1)%this.pN,n.life=n.maxLife=vt(t.life[0],t.life[1]);let i=t.jitter||0;n.x=t.x+(Math.random()-.5)*i,n.y=t.y+(Math.random()-.5)*i,n.z=t.z+(Math.random()-.5)*i;let r=Math.random()-.5,a=Math.random()-.5,o=Math.random()-.5;if(t.dir){let d=t.spread??.6;r=t.dir.x+r*2*d,a=t.dir.y+a*2*d,o=t.dir.z+o*2*d}let l=Math.hypot(r,a,o)||1,c=vt(t.speed[0],t.speed[1]);n.vx=r/l*c,n.vy=a/l*c,n.vz=o/l*c,n.size=vt(t.size[0],t.size[1]),n.grav=t.grav??18,n.drag=t.drag??0,n.stick=!!t.stick,n.rx=Math.random()*6,n.ry=Math.random()*6,n.rz=Math.random()*6,n.spin=t.spin??0;let h=t.color,u=t.color2||t.color;n.r=h[0],n.g=h[1],n.b=h[2],n.r2=u[0],n.g2=u[1],n.b2=u[2]}}_updateParticles(t){let e=this._m,n=this._q,i=this._s,r=this._pos,a=this._c;for(let o=0;o<this.pN;o++){let l=this.p[o];if(l.life<=0){l.y>-5&&(e.makeScale(0,0,0),e.setPosition(0,-10,0),this.pMesh.setMatrixAt(o,e),l.y=-10);continue}if(l.life-=t,l.vy-=l.grav*t,l.drag){let u=Math.max(0,1-l.drag*t);l.vx*=u,l.vy*=u,l.vz*=u}l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.y<.02&&l.grav>0&&(l.y=.02,l.stick?(l.vx=l.vy=l.vz=0,l.grav=0):(l.vy=-l.vy*.3,l.vx*=.6,l.vz*=.6));let c=Rt(l.life/l.maxLife,0,1),h=l.size*(.35+.65*c);i.set(h,h,h),r.set(l.x,l.y,l.z),aa.set(l.rx,l.ry,l.rz),n.setFromEuler(aa),l.spin&&(l.rx+=l.spin*t,l.ry+=l.spin*.7*t),e.compose(r,n,i),this.pMesh.setMatrixAt(o,e),a.setRGB(l.r2+(l.r-l.r2)*c,l.g2+(l.g-l.g2)*c,l.b2+(l.b-l.b2)*c),this.pMesh.setColorAt(o,a)}this.pMesh.instanceMatrix.needsUpdate=!0,this.pMesh.instanceColor&&(this.pMesh.instanceColor.needsUpdate=!0)}blood(t,e,n,i,r,a,o=14,l=!1){this.emit({x:t,y:e,z:n,count:o,dir:{x:i,y:r+.3,z:a},spread:.7,speed:[2,l?10:6],size:[.04,l?.14:.08],life:[.45,.9],color:[.5,.03,.03],color2:[.2,0,0],grav:16,stick:!0,jitter:.2})}sparks(t,e,n,i,r,a,o=8){this.emit({x:t,y:e,z:n,count:o,dir:{x:i,y:r,z:a},spread:1,speed:[3,10],size:[.02,.05],life:[.15,.45],color:[1,.85,.4],color2:[1,.3,.05],grav:14})}dirt(t,e,n=18){this.emit({x:t,y:.1,z:e,count:n,speed:[1,4.5],size:[.05,.16],life:[.5,1.2],color:[.26,.21,.13],color2:[.12,.1,.06],grav:14,jitter:.8,spin:6})}smoke(t,e,n,i,r=[.3,.6],a=[.5,1.5]){this.emit({x:t,y:e,z:n,count:i,speed:a,size:r,life:[.8,1.8],color:[.28,.27,.26],color2:[.1,.1,.1],grav:-1.2,drag:1.5,jitter:.5,spin:2})}fire(t,e,n,i=40,r=1){this.emit({x:t,y:e,z:n,count:i,speed:[2,10],size:[.15,.45],life:[.3,.8],color:[1,.75,.25],color2:[.9,.15,.02],grav:2,drag:2,jitter:r*.8,spin:4})}acidSplash(t,e,n,i=16){this.emit({x:t,y:e,z:n,count:i,speed:[1.5,5],size:[.04,.1],life:[.4,.9],color:[.5,1,.25],color2:[.15,.5,.05],grav:14,stick:!0,jitter:.3})}muzzleSmoke(t,e,n,i,r,a){this.emit({x:t+i*.6,y:e+r*.6,z:n+a*.6,count:2,dir:{x:i,y:r+.3,z:a},spread:.4,speed:[.8,2],size:[.012,.028],life:[.25,.5],color:[.35,.35,.35],color2:[.2,.2,.2],grav:-.6,drag:2})}chunks(t,e,n,i=20){this.emit({x:t,y:e,z:n,count:i,speed:[5,16],size:[.05,.16],life:[.6,1.3],color:[.2,.16,.1],color2:[.1,.08,.05],grav:20,spin:10})}_casings(t){let e=new be(.022,.022,.05),n=new te({color:13148224,roughness:.3,metalness:.9});this.cMesh=new ii(e,n,t),this.cMesh.frustumCulled=!1,this.scene.add(this.cMesh),this.c=[];let i=this._m||new zt;i.makeScale(0,0,0);for(let r=0;r<t;r++)this.cMesh.setMatrixAt(r,i),this.c.push({life:0,x:0,y:-10,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,sx:0,sy:0,sz:0});this.cc=0,this._cm=new zt,this._cq=new Ue,this._cp=new L,this._cs=new L(1,1,1)}casing(t,e,n,i,r){let a=this.c[this.cc];this.cc=(this.cc+1)%this.c.length,a.life=1.4,a.x=t,a.y=e,a.z=n,a.vx=i*vt(1.5,2.5)+vt(-.4,.4),a.vy=vt(2,3.5),a.vz=r*vt(1.5,2.5)+vt(-.4,.4),a.rx=vt(0,6),a.ry=vt(0,6),a.rz=vt(0,6),a.sx=vt(-14,14),a.sy=vt(-14,14),a.sz=vt(-14,14)}_updateCasings(t){for(let e=0;e<this.c.length;e++){let n=this.c[e];n.life<=0||(n.life-=t,n.vy-=18*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.02&&(n.y=.02,n.vy=-n.vy*.35,n.vx*=.5,n.vz*=.5,n.sx*=.5,n.sy*=.5,n.sz*=.5),n.rx+=n.sx*t,n.ry+=n.sy*t,n.rz+=n.sz*t,aa.set(n.rx,n.ry,n.rz),this._cq.setFromEuler(aa),this._cp.set(n.x,n.y,n.z),n.life<=0?(this._cm.makeScale(0,0,0),this._cm.setPosition(0,-10,0)):this._cm.compose(this._cp,this._cq,this._cs),this.cMesh.setMatrixAt(e,this._cm))}this.cMesh.instanceMatrix.needsUpdate=!0}_tracers(t){let e=new ze(.014,.014,1,5,1,!0);e.rotateX(Math.PI/2);let n=new xe({color:16765056,transparent:!0,opacity:.85,blending:tn,depthWrite:!1,fog:!1});this.tracers=[];for(let i=0;i<t;i++){let r=new Pt(e,n);r.visible=!1,r.frustumCulled=!1,this.scene.add(r),this.tracers.push({mesh:r,life:0,fx:0,fy:0,fz:0,dx:0,dy:0,dz:0,len:0,prog:0})}this.tc=0}tracer(t,e){let n=this.tracers[this.tc];this.tc=(this.tc+1)%this.tracers.length;let i=e.x-t.x,r=e.y-t.y,a=e.z-t.z,o=Math.hypot(i,r,a);o<.5||(n.fx=t.x,n.fy=t.y,n.fz=t.z,n.dx=i/o,n.dy=r/o,n.dz=a/o,n.len=o,n.prog=0,n.life=o/320+.02,n.mesh.visible=!0)}_updateTracers(t){for(let e of this.tracers){if(e.life<=0)continue;e.life-=t,e.prog+=320*t;let n=Math.min(e.prog,e.len),i=Math.min(e.prog-4,e.len),r=Math.max(n-i,.05),a=(n+i)/2;e.mesh.position.set(e.fx+e.dx*a,e.fy+e.dy*a,e.fz+e.dz*a),e.mesh.scale.set(1,1,r),e.mesh.rotation.set(0,0,0),e.mesh.lookAt(e.fx+e.dx*(a+1),e.fy+e.dy*(a+1),e.fz+e.dz*(a+1)),(e.life<=0||i>=e.len)&&(e.life=0,e.mesh.visible=!1)}}_decals(t){let e=(i,r)=>new xe({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-r,polygonOffsetUnits:-r});this.decalMats={blood:[0,1,2].map(i=>e(Oh(i*5+1),2)),hole:e(kh(),4),scorch:e(Bh(),2),acid:e(Vh(),3)};let n=new yn(1,1);this.decals=[];for(let i=0;i<t;i++){let r=new Pt(n,this.decalMats.blood[0]);r.visible=!1,this.scene.add(r),this.decals.push(r)}this.dc=0}decal(t,e,n,i,r,a=0,o=1,l=0,c=Math.random()*Ne){let h=this.decals[this.dc];this.dc=(this.dc+1)%this.decals.length,h.material=t==="blood"?zs(this.decalMats.blood):this.decalMats[t],h.position.set(e+a*.02,n+o*.02,i+l*.02),o>.5?h.rotation.set(-Math.PI/2,0,c):(h.rotation.set(0,0,0),h.lookAt(e+a,n+o,i+l),h.rotateZ(c)),h.scale.set(r,r,1),h.visible=!0}_flashes(){this.flashes=[];for(let t=0;t<2;t++){let e=new Mn(16752704,0,32,2);e.visible=!1,this.scene.add(e),this.flashes.push({light:e,life:0,maxLife:.2,peak:0})}}flash(t,e,n,i,r,a){let o=this.flashes.find(l=>l.life<=0)||this.flashes[0];o.light.position.set(t,e,n),o.light.color.setHex(i),o.life=o.maxLife=a,o.peak=r,o.light.intensity=r,o.light.visible=!0}_booms(){this.booms=[];let t=new Xe(1,14,10);for(let e=0;e<3;e++){let n=new Pt(t,new xe({color:16752688,transparent:!0,opacity:.9,blending:tn,depthWrite:!1,fog:!1}));n.visible=!1,this.scene.add(n),this.booms.push({mesh:n,life:0,maxLife:.28,radius:1})}}_rings(){this.rings=[];let t=new Yr(.82,1,48);t.rotateX(-Math.PI/2);for(let e=0;e<3;e++){let n=new Pt(t,new xe({color:16742960,transparent:!0,opacity:.9,blending:tn,depthWrite:!1,side:cn,fog:!1}));n.visible=!1,this.scene.add(n),this.rings.push({mesh:n,life:0,maxLife:1,radius:1})}}ring(t,e,n,i,r=16742960){let a=this.rings.find(o=>o.life<=0)||this.rings[0];return a.mesh.position.set(t,.08,e),a.mesh.material.color.setHex(r),a.life=a.maxLife=i,a.radius=n,a.mesh.visible=!0,a}_acids(){this.acids=[];let t=new yn(1,1);for(let e=0;e<8;e++){let n=new Pt(t,this.decalMats.acid);n.rotation.x=-Math.PI/2,n.position.y=.03,n.visible=!1,this.scene.add(n),this.acids.push(n)}this.ac=0}acidPool(t,e,n){let i=this.acids[this.ac];return this.ac=(this.ac+1)%this.acids.length,i.position.set(t,.03,e),i.scale.set(n*2,n*2,1),i.rotation.z=Math.random()*Ne,i.visible=!0,i}hideAcid(t){t&&(t.visible=!1)}explosion(t,e,n,i){let r=this.booms.find(l=>l.life<=0)||this.booms[0];r.life=r.maxLife=.3,r.radius=i*.7,r.mesh.position.set(t,e,n),r.mesh.visible=!0,this.fire(t,e+.3,n,50,i*.35),this.smoke(t,e+.8,n,26,[.5,1.1],[1,3]),this.chunks(t,e,n,22),this.flash(t,e+1.2,n,16752704,700,.25),this.decal("scorch",t,0,n,i*1.5);let a=this.game.player,o=Math.hypot(t-a.x,n-a.z);this.addTrauma(Rt(1.2-o/22,.08,1)),this.game.audio.play("explosion",{pos:{x:t,z:n}})}_nums(){if(this.container=document.getElementById("dmg-nums"),this.nums=[],!!this.container){for(let t=0;t<24;t++){let e=document.createElement("div");e.className="dmg-num",e.style.display="none",this.container.appendChild(e),this.nums.push({el:e,life:0,x:0,y:0,z:0,ox:0})}this.nc=0}}damageNumber(t,e,n,i,r="normal"){if(!this.container||!this.game.settings.damageNumbers&&r!=="heal")return;let a=this.nums[this.nc];this.nc=(this.nc+1)%this.nums.length,a.x=t,a.y=e,a.z=n,a.life=.8,a.ox=vt(-.35,.35),a.el.textContent=i,a.el.className="dmg-num "+r,a.el.style.display="block"}_updateNums(t){if(!this.container)return;let e=this.game.camera,n=this.v,i=window.innerWidth,r=window.innerHeight;for(let a of this.nums){if(a.life<=0)continue;if(a.life-=t,a.life<=0){a.el.style.display="none";continue}if(n.set(a.x+a.ox,a.y+(.8-a.life)*1.4,a.z),n.project(e),n.z>1||n.x<-1.2||n.x>1.2||n.y<-1.2||n.y>1.2){a.el.style.display="none";continue}a.el.style.display="block";let o=(n.x*.5+.5)*i,l=(-n.y*.5+.5)*r;a.el.style.transform=`translate(${o.toFixed(0)}px, ${l.toFixed(0)}px)`,a.el.style.opacity=Math.min(1,a.life*3).toFixed(2)}}_gun(){this.muzzle=null}initGun(t){this.gunScene=t,this.muzzle=new Bn(new vn({map:zh(),transparent:!0,blending:tn,depthWrite:!1,depthTest:!1})),this.muzzle.visible=!1,t.add(this.muzzle),this.muzzleLight=new Mn(16756832,0,3,2),t.add(this.muzzleLight),this.worldFlash=new Mn(16756832,0,16,2),this.scene.add(this.worldFlash),this.muzzleT=0,this.worldFlashT=0}muzzleFlash(t,e,n,i=1,r=null){if(!this.muzzle)return;this.muzzle.position.set(t,e,n),this.muzzle.material.rotation=Math.random()*Ne,this.muzzle.scale.set(.22*i,.22*i,1),this.muzzle.visible=!0,this.muzzleLight.position.set(t,e,n),this.muzzleLight.intensity=8,this.muzzleT=.045;let a=this.game.camera;a.getWorldPosition(this.v),a.getWorldDirection(this.d),this.worldFlash.position.copy(this.v).addScaledVector(this.d,1.2),this.worldFlash.intensity=45,this.worldFlashT=.05,r&&this.muzzleSmoke(r.x,r.y,r.z,this.d.x,this.d.y,this.d.z)}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}_updateShake(t){this.trauma=Math.max(0,this.trauma-t*1.7);let e=this.trauma*this.trauma,n=this.time*30;this.shake.yaw=ds(n,this.seed)*.03*e,this.shake.pitch=ds(n,this.seed+10)*.025*e,this.shake.roll=ds(n,this.seed+20)*.025*e,this.shake.x=ds(n,this.seed+30)*.05*e,this.shake.y=ds(n,this.seed+40)*.05*e}update(t){this.time+=t,this._updateParticles(t),this._updateCasings(t),this._updateTracers(t),this._updateNums(t),this._updateShake(t);for(let e of this.flashes){if(e.life<=0)continue;e.life-=t;let n=Math.max(0,e.life/e.maxLife);e.light.intensity=e.peak*n*n,e.life<=0&&(e.light.visible=!1)}for(let e of this.booms){if(e.life<=0)continue;e.life-=t;let n=1-Math.max(0,e.life)/e.maxLife,i=e.radius*(.2+.8*Math.sqrt(n));e.mesh.scale.set(i,i,i),e.mesh.material.opacity=.9*(1-n),e.life<=0&&(e.mesh.visible=!1)}for(let e of this.rings){if(e.life<=0)continue;e.life-=t;let n=1-Math.max(0,e.life)/e.maxLife,i=e.radius*n;e.mesh.scale.set(i,1,i),e.mesh.material.opacity=.9*(1-n),e.life<=0&&(e.mesh.visible=!1)}this.muzzle&&(this.muzzleT>0&&(this.muzzleT-=t,this.muzzleT<=0&&(this.muzzle.visible=!1,this.muzzleLight.intensity=0)),this.worldFlashT>0&&(this.worldFlashT-=t,this.worldFlashT<=0&&(this.worldFlash.intensity=0)))}clear(){for(let t of this.p)t.life=0;for(let t of this.c)t.life=0;for(let t of this.tracers)t.life=0,t.mesh.visible=!1;for(let t of this.decals)t.visible=!1;for(let t of this.booms)t.life=0,t.mesh.visible=!1;for(let t of this.rings)t.life=0,t.mesh.visible=!1;for(let t of this.acids)t.visible=!1;for(let t of this.flashes)t.life=0,t.light.visible=!1;if(this.nums)for(let t of this.nums)t.life=0,t.el.style.display="none";this.trauma=0}};var la=class{constructor(t){this.game=t,this.yawObj=new ue,this.pitchObj=new ue,this.yawObj.add(this.pitchObj),this.pitchObj.add(t.camera),t.scene.add(this.yawObj),this._out={x:0,z:0},this._fwd=new L,this.reset()}reset(){this.x=0,this.z=0,this.y=0,this.vy=0,this.onGround=!0,this.yaw=0,this.pitch=0,this.maxHealth=ge.maxHealth,this.health=this.maxHealth,this.armor=0,this.stamina=ge.stamina,this.sprinting=!1,this.alive=!0,this.lastHurt=-99,this.invuln=0,this.hurtT=0,this.deadT=0,this.heartT=0,this.kx=0,this.kz=0,this.recoilP=new ks(0,140,16),this.recoilY=new ks(0,140,16),this.bobT=0,this.bobAmp=0,this.stepAcc=0,this.landKick=0,this.lookDx=0,this.lookDy=0,this.pitchObj.position.set(0,ge.eye,0),this.pitchObj.rotation.set(0,0,0),this.yawObj.position.set(0,0,0),this.yawObj.rotation.set(0,0,0),this.game.camera.rotation.set(0,0,0),this.game.camera.position.set(0,0,0)}look(t,e){let n=this.game.weapons&&this.game.weapons.adsAmount>.5?.6:1,i=.0022*this.game.settings.sensitivity*n;this.yaw-=t*i,this.pitch=Rt(this.pitch-e*i,-1.52,1.52)}forward(t){let e=this.pitch+this.recoilP.x,n=this.yaw+this.recoilY.x;return t.set(-Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e))}get eyeY(){return ge.eye+this.y}applyRecoil(t,e){this.recoilP.v+=t*Bs*14,this.recoilY.v+=(Math.random()-.5)*2*e*Bs*14}knockback(t,e,n){this.kx+=t*n,this.kz+=e*n}update(t){let e=this.game,n=e.input;if(!this.alive){this.deadT+=t,this.pitchObj.position.y=Se(this.pitchObj.position.y,.4,4,t),this.pitchObj.rotation.z=Se(this.pitchObj.rotation.z,.55,4,t),this.yawObj.position.set(this.x,0,this.z),this.yawObj.rotation.y=this.yaw;return}let i=n.consumeLook();this.lookDx=i.dx,this.lookDy=i.dy,(i.dx||i.dy)&&this.look(i.dx,i.dy),this.recoilP.update(t),this.recoilY.update(t);let r=0,a=0;if((n.down("KeyW")||n.down("ArrowUp"))&&(a+=1),(n.down("KeyS")||n.down("ArrowDown"))&&(a-=1),(n.down("KeyD")||n.down("ArrowRight"))&&(r+=1),(n.down("KeyA")||n.down("ArrowLeft"))&&(r-=1),r!==0||a!==0){let _=Math.hypot(r,a);r/=_,a/=_}let l=e.weapons,c=(n.down("ShiftLeft")||n.down("ShiftRight"))&&a>0&&!l.isAds;if(this.sprinting=c&&this.stamina>0,this.sprinting){let _=ge.sprintDrain*(e.waves.hasPerk("swift")?.7:1);this.stamina=Math.max(0,this.stamina-_*t),this.stamina<=0&&(this.sprinting=!1)}else this.stamina=Math.min(ge.stamina,this.stamina+ge.staminaRegen*t);let h=this.sprinting?ge.sprint:ge.speed;h*=l.moveScale;let u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=(r*d-a*u)*h,g=(-r*u-a*d)*h;e.waves.speedBuffT>0&&(this.stamina=ge.stamina),e.world.moveCircle(this.x,this.z,f+this.kx,g+this.kz,ge.radius,t,this._out),this.x=this._out.x,this.z=this._out.z,this.kx=Se(this.kx,0,6,t),this.kz=Se(this.kz,0,6,t),this.onGround&&n.hit("Space")&&this.stamina>8&&(this.vy=ge.jump,this.onGround=!1,this.stamina-=8,e.audio.play("jump")),this.onGround||(this.vy-=ge.gravity*t,this.y+=this.vy*t,this.y<=0&&(this.y=0,this.onGround=!0,this.landKick=Math.min(.14,-this.vy*.016),e.audio.play("land")));let x=Math.hypot(f,g);if(this.onGround&&x>.1){let _=this.sprinting?13:9;this.bobT+=t*_,this.bobAmp=Se(this.bobAmp,this.sprinting?1.6:1,8,t),this.stepAcc+=t*_,this.stepAcc>Math.PI&&(this.stepAcc-=Math.PI,e.audio.play("footstep",{vol:this.sprinting?1.4:1}))}else this.bobAmp=Se(this.bobAmp,0,8,t);this.landKick=Se(this.landKick,0,10,t);let m=Math.sin(this.bobT*2)*.022*this.bobAmp,p=Math.cos(this.bobT)*.018*this.bobAmp;this.pitchObj.position.set(p,ge.eye+this.y+m-this.landKick,0),e.time-this.lastHurt>ge.regenDelay&&this.health>0&&this.health<ge.regenCap&&(this.health=Math.min(ge.regenCap,this.health+ge.regenRate*t)),this.invuln>0&&(this.invuln-=t),this.hurtT=Math.max(0,this.hurtT-t),this.health<30&&(this.heartT-=t,this.heartT<=0&&(this.heartT=.8+this.health*.03,e.audio.play("heartbeat"))),this.yawObj.position.set(this.x,0,this.z),this.yawObj.rotation.y=this.yaw+this.recoilY.x,this.pitchObj.rotation.x=this.pitch+this.recoilP.x;let v=e.fx.shake,w=e.camera;w.rotation.set(v.pitch,v.yaw,v.roll),w.position.set(v.x,v.y,0),e.audio.setListener(this.x,this.z,this.yaw)}hurt(t,e,n,i="hit"){let r=this.game;if(!this.alive||this.invuln>0||r.godMode)return!1;if(this.armor>0){let a=Math.min(this.armor,t*.6);this.armor-=a,t-=a}if(this.health-=t,this.lastHurt=r.time,this.hurtT=1,r.fx.addTrauma(Rt(.25+t/80,.3,.8)),r.audio.play("hurt"),r.hud.damageFrom(e,n),e!=null){let a=this.x-e,o=this.z-n,l=Math.hypot(a,o)||1,c=i==="heavy"?8:3.5;this.knockback(a/l,o/l,c)}if(this.health<=0){let a=r.waves;if(a.hasPerk("secondWind")&&a.secondWindReady)return a.secondWindReady=!1,this.health=30,this.invuln=3,r.hud.announce("\u4E0D\u5C48\uFF01","buff",1.6),r.audio.play("buff"),r.fx.flash(this.x,1.5,this.z,16772778,300,.5),!0;this.health=0,this.alive=!1,this.deadT=0,r.onPlayerDeath()}return!0}heal(t){let e=this.health;this.health=Math.min(this.maxHealth,this.health+t);let n=Math.round(this.health-e);return n>0&&this.game.fx.damageNumber(this.x,this.y+2.1,this.z,`+${n}`,"heal"),n}addArmor(t){this.armor=Math.min(ge.maxArmor,this.armor+t)}acidDamage(t){let e=this.game;!this.alive||this.invuln>0||e.godMode||(this.health-=t,this.lastHurt=e.time,this.hurtT=Math.max(this.hurtT,.3),this.health<=0&&(this.health=0,this.alive=!1,this.deadT=0,e.onPlayerDeath()))}};var Wh={1:"pistol",2:"smg",3:"shotgun",4:"rifle",5:"magnum",6:"launcher"},Gs=["pistol","smg","shotgun","rifle","magnum","launcher"],pn=new L,Ke=new L,Ws=new L,Ul=new L,ca=new L,ha=class{constructor(t){this.game=t,this.scene=t.gunScene,this.vm=new se,this.scene.add(this.vm),this._materials(),this.models={};for(let e of Gs){let n=this._build(e);n.visible=!1,this.vm.add(n),this.models[e]=n}this.knife=this._buildKnife(),this.knife.visible=!1,this.vm.add(this.knife),this.projectiles=[],this._geo={grenade:new Xe(.09,10,8),shell:new Xe(.07,10,8)},this._mat={grenade:new te({color:3820078,roughness:.6,metalness:.3}),shell:new te({color:9054750,roughness:.5,metalness:.4,emissive:6688776,emissiveIntensity:.6})},this.reset()}reset(){this.owned={pistol:!0},this.ammo={},this.upgrades={};for(let t of Gs)this.ammo[t]={mag:le[t].mag,reserve:le[t].reserve},this.upgrades[t]={dmg:0,mag:0,reload:0};this.grenades=we.start,this.cur="pistol",this.state="idle",this.t=0,this.fireCd=0,this.meleeCd=0,this.bloom=0,this.kick=0,this.adsAmount=0,this.swayX=0,this.swayY=0,this.sprintK=0,this.next=null,this.reloadDur=1,this.throwDur=.5,this.meleeDur=.42,this.thrown=!1,this.meleeHit=!1,this.shotsFired=0,this.queued=null,this._denyAt={};for(let t of Gs)this.models[t].visible=!1;this.knife.visible=!1,this.model=this.models.pistol,this.model.visible=!0;for(let t of this.projectiles)this.game.scene.remove(t.mesh);this.projectiles=[]}_materials(){this.mats={dark:new te({color:2763824,roughness:.45,metalness:.8}),gray:new te({color:6053990,roughness:.4,metalness:.85}),poly:new te({color:1974308,roughness:.7,metalness:.2}),wood:new te({color:7031338,roughness:.75}),steel:new te({color:13685976,roughness:.25,metalness:.9}),red:new te({color:8006174,roughness:.6,metalness:.4}),green:new te({color:3820078,roughness:.7}),sight:new xe({color:16732208})}}_box(t,e,n,i,r,a,o,l=0){let c=new Pt(new be(t,e,n),i);return c.position.set(r,a,o),c.rotation.x=l,c}_cyl(t,e,n,i,r,a,o=!0){let l=new Pt(new ze(t,t,e,12),n);return o&&(l.rotation.x=Math.PI/2),l.position.set(i,r,a),l}_build(t){let e=new se,n=this.mats,i=(...r)=>r.forEach(a=>e.add(a));if(t==="pistol")i(this._box(.03,.03,.19,n.dark,0,.065,-.07)),i(this._box(.028,.022,.12,n.gray,0,.04,-.05)),i(this._box(.028,.085,.04,n.wood,0,0,.012,-.22)),i(this._box(.02,.006,.05,n.dark,0,.022,-.03)),i(this._cyl(.006,.03,n.gray,0,.065,-.17)),i(this._box(.006,.009,.01,n.dark,0,.084,-.15)),i(this._box(.022,.008,.008,n.dark,0,.083,.02)),e.userData.muzzle=new L(0,.065,-.19),e.userData.sightY=.086;else if(t==="smg"){i(this._box(.04,.05,.3,n.dark,0,.06,-.1)),i(this._box(.038,.035,.14,n.poly,0,.035,-.2)),i(this._cyl(.012,.12,n.gray,0,.065,-.31)),i(this._box(.025,.14,.045,n.dark,0,-.03,-.07,.2)),i(this._box(.03,.08,.04,n.poly,0,0,.03,-.2)),i(this._box(.03,.03,.16,n.gray,0,.055,.14));let r=new Pt(new ss(.012,.003,6,12),n.dark);r.position.set(0,.095,-.25),i(r),i(this._box(.03,.012,.01,n.dark,0,.095,.03)),i(this._box(.006,.006,.006,n.sight,0,.095,-.25)),e.userData.muzzle=new L(0,.065,-.38),e.userData.sightY=.095}else if(t==="shotgun")i(this._cyl(.014,.5,n.dark,0,.07,-.3)),i(this._cyl(.012,.4,n.gray,0,.045,-.25)),i(this._box(.04,.06,.18,n.dark,0,.055,-.02)),i(this._box(.046,.045,.14,n.wood,0,.045,-.22)),i(this._box(.035,.07,.22,n.wood,0,.03,.17,.08)),i(this._box(.006,.008,.006,n.sight,0,.088,-.53)),e.userData.muzzle=new L(0,.07,-.56),e.userData.sightY=.09;else if(t==="rifle")i(this._box(.04,.06,.26,n.dark,0,.06,-.06)),i(this._box(.038,.05,.18,n.poly,0,.06,-.28)),i(this._cyl(.01,.2,n.gray,0,.065,-.46)),i(this._box(.025,.15,.05,n.dark,0,-.02,-.1,.25)),i(this._box(.03,.08,.04,n.poly,0,0,.04,-.2)),i(this._box(.03,.05,.2,n.poly,0,.05,.17)),i(this._box(.012,.02,.05,n.dark,0,.1,-.3)),i(this._box(.02,.012,.01,n.dark,0,.1,.04)),i(this._box(.004,.004,.004,n.sight,0,.1,-.3)),e.userData.muzzle=new L(0,.065,-.57),e.userData.sightY=.102;else if(t==="magnum"){i(this._box(.03,.035,.2,n.gray,0,.07,-.15)),i(this._box(.02,.02,.14,n.dark,0,.05,-.16));let r=new Pt(new ze(.025,.025,.05,8),n.dark);r.rotation.z=Math.PI/2,r.position.set(0,.065,-.02),i(r),i(this._box(.03,.03,.08,n.gray,0,.075,0)),i(this._box(.028,.08,.045,n.wood,0,0,.03,-.35)),i(this._cyl(.018,.14,n.dark,0,.105,-.1)),i(this._box(.022,.012,.012,n.dark,0,.09,.03)),e.userData.muzzle=new L(0,.07,-.26),e.userData.sightY=.105}else t==="launcher"&&(i(this._cyl(.035,.45,n.green,0,.07,-.15)),i(this._cyl(.042,.05,n.dark,0,.07,-.36)),i(this._cyl(.042,.05,n.dark,0,.07,.06)),i(this._box(.03,.08,.04,n.poly,0,0,.03,-.2)),i(this._box(.03,.05,.16,n.poly,0,.045,.15)),i(this._box(.01,.03,.02,n.dark,0,.12,-.3)),i(this._box(.022,.012,.012,n.dark,0,.12,.02)),e.userData.muzzle=new L(0,.07,-.4),e.userData.sightY=.134);return e}_buildKnife(){let t=new se;t.add(this._box(.02,.026,.1,this.mats.poly,0,0,.03));let e=this._box(.006,.034,.17,this.mats.steel,0,0,-.1);return t.add(e),t.add(this._box(.024,.012,.012,this.mats.dark,0,0,-.02)),t}get def(){return le[this.cur]}get isAds(){return this.adsAmount>.5}get moveScale(){let t=1;return this.game.waves.hasPerk("swift")&&(t*=1.12),this.game.waves.speedBuffT>0&&(t*=1.4),this.adsAmount>.5&&(t*=.7),t}magSize(t=this.def){return Math.round(t.mag*(1+this.upgrades[t.id].mag*fn.mag.per))}reloadTime(t=this.def){let e=t.reload*(1-this.upgrades[t.id].reload*fn.reload.per);return this.game.waves.hasPerk("fastReload")&&(e*=.7),e}damageOf(t=this.def){let e=t.damage*(1+this.upgrades[t.id].dmg*fn.dmg.per);return this.game.waves.berserkT>0&&(e*=2),e}maxReserve(t){return t.reserve}upgradeCost(t,e){return fn[e].base*t.tier*(this.upgrades[t.id][e]+1)}canUpgrade(t,e){return this.upgrades[t.id][e]<fn[e].max}upgrade(t,e){this.upgrades[t.id][e]++}give(t){this.owned[t]=!0,this.ammo[t].mag=this.magSize(le[t]),this.ammo[t].reserve=le[t].reserve,this.switchTo(t,!0)}refill(t,e){let n=this.ammo[t],i=le[t].reserve,r=e>=1?1:this.game.waves.hasPerk("scavenger")?1.5:1;n.reserve=Math.min(i,n.reserve+Math.ceil(i*e*r))}refillAll(){for(let t of Gs)this.owned[t]&&this.refill(t,1)}ammoCost(t){return Eh[t]||0}spread(){let t=this.def,e=this.game.player;if(!t.spreadHip)return 0;let n=nn(t.spreadHip,t.spreadAds,this.adsAmount)+this.bloom;return e.sprinting?n+=1.5:e.onGround||(n+=2),n}update(t){let e=this.game,n=e.input,i=e.player;this.fireCd=Math.max(0,this.fireCd-t),this.meleeCd=Math.max(0,this.meleeCd-t),this.bloom=Math.max(0,this.bloom-t*6),this.kick=Se(this.kick,0,14,t);let r=this.def,a=n.mouse.right&&this.state==="idle"&&r.mode!=="melee"&&i.alive;if(this.adsAmount=Se(this.adsAmount,a?1:0,14,t),this.adsAmount<.002&&(this.adsAmount=0),i.alive){switch(this.state){case"reload":this.t+=t,!this._s1&&this.t>this.reloadDur*.12&&(this._s1=!0,e.audio.play("reload_out")),!this._s2&&this.t>this.reloadDur*.6&&(this._s2=!0,e.audio.play("reload_in")),!this._s3&&this.t>this.reloadDur*.88&&(this._s3=!0,e.audio.play("bolt")),this.t>=this.reloadDur&&this._finishReload();break;case"switch":this.t+=t,!this._swapped&&this.t>=.14&&(this._swapped=!0,this.model.visible=!1,this.cur=this.next,this.model=this.models[this.cur],this.model.visible=!0),this.t>=.32&&(this.state="idle",this.fireCd=Math.max(this.fireCd,.08));break;case"melee":this.t+=t,!this.meleeHit&&this.t>=.14&&(this.meleeHit=!0,this._doMeleeHit()),this.t>=this.meleeDur&&(this.knife.visible=!1,this.model.visible=!0,this.state="idle");break;case"throw":this.t+=t,!this.thrown&&this.t>=.2&&(this.thrown=!0,this._spawnGrenade()),this.t>=this.throwDur&&(this.model.visible=!0,this.state="idle");break;default:break}for(let c in Wh)(n.hit("Digit"+c)||n.hit("Numpad"+c))&&this.requestSwitch(Wh[c]);if(n.mouse.wheel&&this._cycle(n.mouse.wheel),this.state==="idle"&&this.queued){let c=this.queued;this.queued=null,this.requestSwitch(c)}this.state==="idle"&&(n.hit("KeyR")&&this.reload(),n.hit("KeyQ")&&this.melee(),n.hit("KeyG")&&this.throwGrenade(),(r.mode==="auto"?n.mouse.left:n.mouse.leftPressed)&&this.fireCd<=0&&this.tryFire())}this._updateProjectiles(t),this._pose(t);let o=e.camera,l=nn(e.settings.fov,r.adsFov||e.settings.fov,this.adsAmount);i.sprinting&&(l+=6),Math.abs(o.fov-l)>.01&&(o.fov=Se(o.fov,l,16,t),o.updateProjectionMatrix())}tryFire(){let t=this.game,e=this.def,n=this.ammo[this.cur];if(n.mag<=0){t.audio.play("empty"),this.fireCd=.25,n.reserve>0?this.reload():t.hud.toast("\u6CA1\u6709\u5F39\u836F\u4E86");return}n.mag--,this.fireCd=60/e.rpm,t.stats.shots++;let i=t.player;i.yawObj.updateMatrixWorld(!0);let r=t.camera;r.getWorldPosition(pn),r.getWorldDirection(Ke);let a=this.spread(),o=!1,l=!1,c=!1,h=null;for(let g=0;g<e.pellets;g++){let x=this._spreadDir(Ke,a);if(e.projectile)this._launchShell(pn,x,e);else{let m=t.hitScan(pn,x,e,this.damageOf(e));m&&m.hit&&(o=!0,l=l||m.killed,c=c||m.head),m&&m.point&&(e.pellets===1||g%2===0)&&(h=h||m.point)}}o&&t.stats.hits++,o&&t.hud.hitMarker(l?"kill":c?"head":"hit");let u=this.adsAmount>.5?.7:1;i.applyRecoil(e.recoil.pitch*u,e.recoil.yaw),this.kick=Math.min(1.6,this.kick+.35+e.recoil.pitch*.07),this.bloom=Math.min(e.spreadMax,this.bloom+e.bloom),t.fx.addTrauma(e.recoil.pitch*.03);let d=this.model.userData.muzzle;this.model.updateWorldMatrix(!0,!1),ca.copy(d).applyMatrix4(this.model.matrixWorld);let f=this._worldMuzzle(d);if(e.tracer&&h&&(Ke.set(h.x,h.y,h.z),t.fx.tracer({x:f.x,y:f.y,z:f.z},Ke)),t.fx.muzzleFlash(ca.x,ca.y,ca.z,e.pellets>1?1.7:e.id==="launcher"?1.5:1,f),e.id!=="launcher"){let g=i.yaw;t.fx.casing(f.x,f.y,f.z,Math.cos(g),-Math.sin(g))}t.audio.play(e.id,{rate:.95+Math.random()*.1}),t.hud.crosshairKick()}_worldMuzzle(t){return this.model.updateWorldMatrix(!0,!1),pn.copy(t).applyMatrix4(this.model.matrixWorld).applyMatrix4(this.game.camera.matrixWorld),pn}_spreadDir(t,e){if(e<=0)return t.clone();let n=Math.random()*Ne,i=Math.sqrt(Math.random())*e*Bs;return Ws.set(0,1,0),Math.abs(t.y)>.99&&Ws.set(1,0,0),Ul.crossVectors(t,Ws).normalize(),Ws.crossVectors(Ul,t),t.clone().multiplyScalar(Math.cos(i)).addScaledVector(Ul,Math.sin(i)*Math.cos(n)).addScaledVector(Ws,Math.sin(i)*Math.sin(n)).normalize()}reload(){let t=this.def,e=this.ammo[this.cur];if(this.state!=="idle"||!e)return;let n=this.magSize(t);if(e.mag>=n||e.reserve<=0)return;let i=this.reloadTime(t);e.mag>0&&(i*=.85),this.state="reload",this.t=0,this.reloadDur=i,this._s1=this._s2=this._s3=!1}_finishReload(){let t=this.def,e=this.ammo[this.cur],n=Math.min(this.magSize(t)-e.mag,e.reserve);e.mag+=n,e.reserve-=n,this.state="idle"}requestSwitch(t){let e=this.game,n=le[t];if(!this.owned[t]){let i=e.time;if(this._denyAt=this._denyAt||{},this._denyAt[t]===void 0||i-this._denyAt[t]>1){this._denyAt[t]=i;let r=e.waves.wave<n.minWave?`\u7B2C ${n.minWave} \u6CE2\u89E3\u9501`:"\u53EF\u5728\u5546\u5E97\u8D2D\u4E70";e.hud.toast(`\u{1F512} \u672A\u62E5\u6709\u300C${n.name}\u300D\xB7 ${r}`),e.hud.slotDenied(t),e.audio.play("error")}return this.queued=null,!1}return t===this.cur&&this.state!=="switch"?(this.queued=null,!1):(this.state==="reload"&&(this.state="idle"),this.state==="idle"?this.switchTo(t):(this.queued=t,!0))}switchTo(t,e=!1){return!this.owned[t]||t===this.cur||this.state==="switch"?!1:(this.state==="melee"&&(this.knife.visible=!1),this.state="switch",this.t=0,this._swapped=!1,this.next=t,this.model.visible=!0,this.game.audio.play("switch"),!0)}_cycle(t){let e=Gs.filter(r=>this.owned[r]);if(e.length<2)return;let n=e.indexOf(this.cur),i=e[(n+t+e.length)%e.length];i!==this.next&&this.requestSwitch(i)}melee(){this.meleeCd>0||this.state!=="idle"||(this.state="melee",this.t=0,this.meleeCd=.55,this.meleeHit=!1,this.model.visible=!1,this.knife.visible=!0,this.game.audio.play("knife"))}_doMeleeHit(){let t=this.game,e=t.player,n=le.knife;t.camera.getWorldPosition(pn),t.camera.getWorldDirection(Ke),t.zombies.meleeHit(pn,Ke,n.range,n.damage,n.backstab)>0&&(t.audio.play("knife_hit"),t.hud.hitMarker("hit"),t.stats.hits++),t.stats.shots++}throwGrenade(){if(this.state==="idle"){if(this.grenades<=0){this.game.hud.toast("\u6CA1\u6709\u624B\u96F7"),this.game.audio.play("error");return}this.state="throw",this.t=0,this.thrown=!1,this.model.visible=!1}}_spawnGrenade(){let t=this.game;this.grenades--,t.camera.getWorldPosition(pn),t.camera.getWorldDirection(Ke);let e=new Pt(this._geo.grenade,this._mat.grenade);t.scene.add(e),this.projectiles.push({type:"grenade",mesh:e,x:pn.x+Ke.x*.5,y:pn.y+Ke.y*.5-.1,z:pn.z+Ke.z*.5,vx:Ke.x*we.speed,vy:Ke.y*we.speed+we.up,vz:Ke.z*we.speed,gravity:14,r:.09,life:0,fuse:we.fuse,dead:!1}),t.audio.play("throw")}_launchShell(t,e,n){let i=this.game,r=n.projectile,a=new Pt(this._geo.shell,this._mat.shell);i.scene.add(a),this.projectiles.push({type:"shell",mesh:a,x:t.x+e.x*.6,y:t.y+e.y*.6,z:t.z+e.z*.6,vx:e.x*r.speed,vy:e.y*r.speed,vz:e.z*r.speed,gravity:r.gravity,r:.07,life:0,fuse:6,dead:!1,radius:r.radius,damage:this.damageOf(n)})}_updateProjectiles(t){let e=this.game;for(let n of this.projectiles){if(n.dead)continue;n.life+=t,n.vy-=n.gravity*t;let i=n.x,r=n.y,a=n.z,o=n.vx*t,l=n.vy*t,c=n.vz*t,h=Math.hypot(o,l,c),u=i+o,d=r+l,f=a+c;if(h>0){let g=e.world.raycast(i,r,a,o/h,l/h,c/h,h+n.r);if(g<h){let x=e.world.getHitNormal();u=i+o/h*Math.max(0,g-n.r*.5),d=r+l/h*Math.max(0,g-n.r*.5),f=a+c/h*Math.max(0,g-n.r*.5),this._impact(n,x.x,x.y,x.z)}}!n.dead&&d<=n.r&&(d=n.r,this._impact(n,0,1,0)),!n.dead&&(n.x=u,n.y=d,n.z=f,n.mesh.position.set(u,d,f),n.mesh.rotation.x+=t*9,n.mesh.rotation.z+=t*5,n.type==="shell"?Math.random()<.6&&e.fx.emit({x:u,y:d,z:f,count:1,speed:[.2,.8],size:[.08,.14],life:[.3,.5],color:[1,.6,.2],color2:[.5,.2,.05],grav:-.5,drag:2}):n.life>n.fuse-.6&&(n.mesh.material=Math.floor(n.life*12)%2?this._mat.shell:this._mat.grenade),(n.life>=n.fuse||n.life>10)&&this._explode(n))}for(let n=this.projectiles.length-1;n>=0;n--)this.projectiles[n].dead&&this.projectiles.splice(n,1)}_impact(t,e,n,i){let r=this.game;if(t.type==="shell"){this._explode(t);return}if(n>.5)Math.abs(t.vy)>1.2&&r.audio.play("bounce",{pos:{x:t.x,z:t.z},vol:.8}),t.y=t.r,t.vy=-t.vy*.38,t.vx*=.65,t.vz*=.65;else{let a=t.vx*e+t.vz*i;t.vx-=2*a*e,t.vz-=2*a*i,t.vx*=.5,t.vz*=.5,r.audio.play("bounce",{pos:{x:t.x,z:t.z},vol:.6})}}_explode(t){t.dead=!0,this.game.scene.remove(t.mesh),t.type==="shell"?this.game.explode({x:t.x,y:t.y,z:t.z},t.radius,t.damage,{source:"launcher",hurtPlayer:!0,selfMult:.5}):this.game.explode({x:t.x,y:t.y,z:t.z},we.radius,we.damage,{source:"grenade",hurtPlayer:!0,selfMult:we.selfMult})}_pose(t){let e=this.game,n=e.player,i=this.def,r=this.model.userData,a=this.adsAmount,o=.24,l=-.26,c=-.54,h=0,u=-(r.sightY||.09),d=-.34,f=nn(o,h,a),g=nn(l,u,a),x=nn(c,d,a),m=0,p=nn(.04,0,a),v=0;this.swayX=Se(this.swayX,Rt(-n.lookDx*5e-4,-.03,.03),10,t),this.swayY=Se(this.swayY,Rt(n.lookDy*5e-4,-.03,.03),10,t),f+=this.swayX*(1-a*.8),g+=this.swayY*(1-a*.8);let w=n.bobAmp*(1-a*.85);if(f+=Math.cos(n.bobT)*.012*w,g+=Math.sin(n.bobT*2)*.009*w,x+=this.kick*.09,m+=this.kick*.14,v+=vt(-1,1)*this.kick*.01,this.sprintK=Se(this.sprintK,n.sprinting?1:0,10,t),g-=this.sprintK*.06,m-=this.sprintK*.3,v+=this.sprintK*.25,f+=this.sprintK*.05,this.state==="reload"){let _=Math.sin(Math.PI*Rt(this.t/this.reloadDur,0,1));g-=_*.14,m-=_*.55,v+=_*.45;let C=this.model.userData.magMesh;if(C){let T=this.t/this.reloadDur;C.position.y=C.userData.y0-(T>.12&&T<.6?Math.sin(Math.PI*(T-.12)/.48)*.12:0)}}else if(this.state==="switch"){let _=this.t<.14?this.t/.14:1-(this.t-.14)/.18;g-=_*.35,m-=_*.5}else if(this.state==="throw"){let _=this.t<.2?this.t/.2:Math.max(0,1-(this.t-.2)/.3);this.t<.2&&(m+=_*.6,g+=_*.05)}else if(this.state==="melee"){let _=Rt(this.t/this.meleeDur,0,1),C=_<.35?_/.35:1-(_-.35)/.65,T=this.knife;T.position.set(nn(.06,-.26,C),nn(-.06,.14,C),.02-Math.sin(C*Math.PI)*.16),T.rotation.set(nn(.3,-.4,C),nn(-.5,.9,C),nn(-.9,.6,C))}this.vm.position.set(f,g,x),this.vm.rotation.set(m,p,v),i.scope&&a>.7&&(this.vm.position.y-=(a-.7)*.5)}};var Hn={x:0,z:0},Nl={x:0,z:0},ua=new L,Si={minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0},da=class{constructor(t){this.game=t,this.list=[],this.boss=null,this.hazards=[],this.projectiles=[],this.shockwaves=[],this.gibs=[],this.time=0,this.growlT=1,this._hits=[],this._buildShared()}_geo(t,e,n,i=!1){let r=new be(t,e,n);return i&&r.translate(0,-e/2,0),r}_buildShared(){this.geo={head:this._geo(.28,.3,.28),torso:this._geo(.46,.62,.26),pelvis:this._geo(.4,.2,.24),uarm:this._geo(.12,.34,.12,!0),farm:this._geo(.11,.32,.11,!0),thigh:this._geo(.15,.4,.15,!0),shin:this._geo(.13,.38,.13,!0),foot:this._geo(.13,.08,.24),eye:this._geo(.055,.03,.02),mouth:this._geo(.1,.05,.02),belly:new Xe(.26,12,10),spike:new $r(.1,.35,6),pad:this._geo(.2,.12,.26),core:new Xe(.12,10,8),acid:new Xe(.14,8,6),rock:new is(.26,0)},this.eyeMats={};for(let t in ta)this.eyeMats[t]=new xe({color:ta[t].eye});this.mats={acid:new xe({color:9305930}),rock:new te({color:4867132,roughness:1}),mouth:new xe({color:1706506})}}spawn(t,e,n,i={}){let r=this.game,a=ta[t],o=r.wave||1,l=r.diff,c=a.scale*vt(.95,1.05),h={type:t,def:a,x:e,z:n,yaw:vt(0,Ne),scale:c,radius:a.radius,yOff:-1.85*c,state:"rise",stateT:0,riseDur:1.1,animT:vt(0,10),moving:!1,vx:0,vz:0,kvx:0,kvz:0,flashT:0,buffT:0,staggerT:0,attackCd:.3,losT:0,hasLos:!1,distToPlayer:99,windup:a.windup,struck:!1,screamCd:2.5,spitCd:2,chargeCd:5,chargeT:0,slamCd:3,throwCd:2,roarCd:4,hx:e,hy:1.75*c,hz:n,fallSign:1,explodeT:-1};return h.hp=h.maxHp=a.hp*He.hpScale(o)*l.hp*(i.hpMult||1),h.speed=vt(a.speed[0],a.speed[1])*He.speedScale(o)*l.speed,h.dmg=a.damage*He.dmgScale(o)*l.dmg,h.animRate=h.speed*1.6+.8,this._build(h),r.scene.add(h.group),h.group.position.set(e,h.yOff,n),this.list.push(h),t==="boss"&&(this.boss=h),r.fx.dirt(e,n,26),Math.random()<.6&&r.audio.play("zombie_growl",{pos:{x:e,z:n},rate:t==="brute"||t==="boss"?.55:t==="screamer"?1.4:1}),h}_build(t){let e=t.def,n=this.geo,i=new te({color:e.skin,roughness:.9,emissive:0});i.color.offsetHSL(vt(-.02,.02),vt(-.1,.1),vt(-.08,.06));let r=new Et(zs(e.cloth));r.offsetHSL(0,0,vt(-.08,.04));let a=new te({color:r,roughness:1,emissive:0}),o=new te({color:r.clone().multiplyScalar(.55),roughness:1,emissive:0});t.skinMat=i,t.clothMat=a,t.pantsMat=o,t.mats=[i,a,o];let l=new se;l.rotation.order="YXZ";let c=new se;c.position.y=.86,l.add(c);let h=(P,b,M,I,B,z,O=!0)=>{let H=new Pt(P,b);return H.position.set(M,I,B),H.castShadow=O,z.add(H),H};h(n.pelvis,o,0,.1,0,c);let u=new se;u.position.y=.16,c.add(u),h(n.torso,a,0,.32,0,u);let d=new se;d.position.y=.6,u.add(d);let f=h(n.head,i,0,.13,0,d);h(n.eye,this.eyeMats[t.type],.065,.16,-.145,d,!1),h(n.eye,this.eyeMats[t.type],-.065,.16,-.145,d,!1),h(n.mouth,this.mats.mouth,0,.05,-.145,d,!1);let g=P=>{let b=new se;b.position.set(P*.29,.5,0),u.add(b),h(n.uarm,a,0,0,0,b);let M=new se;return M.position.y=-.34,b.add(M),h(n.farm,i,0,0,0,M),[b,M]},[x,m]=g(1),[p,v]=g(-1),w=P=>{let b=new se;b.position.set(P*.12,0,0),c.add(b),h(n.thigh,o,0,0,0,b);let M=new se;return M.position.y=-.4,b.add(M),h(n.shin,o,0,0,0,M),h(n.foot,this.mats.rock,0,-.36,-.04,M),[b,M]},[_,C]=w(1),[T,A]=w(-1);if(t.type==="exploder"){let P=h(n.belly,new te({color:12107856,emissive:11063328,emissiveIntensity:.6,roughness:.6}),0,.25,-.1,u);P.scale.set(1.1,1.1,1.1),t.belly=P,t.mats.push(P.material)}else if(t.type==="spitter")h(n.belly,i,0,.22,-.12,u).scale.set(1,.9,1),f.scale.set(1.15,1.15,1.15);else if(t.type==="runner")l.scale.x=.85,f.scale.set(.9,.9,.9);else if(t.type==="brute")h(n.pad,i,.3,.62,0,u),h(n.pad,i,-.3,.62,0,u),l.scale.x=1.15,f.scale.set(1.1,1.1,1.1);else if(t.type==="screamer")l.scale.set(.8,1.15,.85),f.scale.set(.95,1.1,.95);else if(t.type==="boss"){for(let[b,M]of[[.3,0],[-.3,0],[.15,.14],[-.15,.14]]){let I=h(n.spike,i,b,.68,M,u);I.rotation.z=-b*1.2}let P=h(n.core,new te({color:3145728,emissive:16719904,emissiveIntensity:1.5,roughness:.4}),0,.36,-.14,u,!1);t.core=P,t.mats.push(P.material),l.scale.x=1.2,f.scale.set(1.15,1.15,1.15)}l.scale.multiplyScalar(t.scale),t.group=l,t.head=f,t.parts={body:c,torsoPivot:u,headPivot:d,lSh:x,lEl:m,rSh:p,rEl:v,lHip:_,lKn:C,rHip:T,rKn:A}}remove(t){this.game.scene.remove(t.group);for(let n of t.mats)n.dispose();t===this.boss&&(this.boss=null);let e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}clear(){for(let t of this.list.slice()){this.game.scene.remove(t.group);for(let e of t.mats)e.dispose()}this.list=[],this.boss=null;for(let t of this.hazards)this.game.fx.hideAcid(t.mesh);this.hazards=[];for(let t of this.projectiles)this.game.scene.remove(t.mesh);this.projectiles=[];for(let t of this.gibs)this.game.scene.remove(t.mesh);this.gibs=[],this.shockwaves=[]}aliveCount(){let t=0;for(let e of this.list)e.state!=="dead"&&t++;return t}damage(t,e,n={}){if(!t||t.state==="dead")return 0;let i=this.game,r=e,a=n.part==="head";if(a?(r*=n.headMult||2,i.waves.hasPerk("deadeye")&&(r*=1.3)):t.def.bodyReduction&&(r*=1-t.def.bodyReduction),t.state==="stunned"&&(r*=2),t.hp-=r,t.flashT=.12,n.point){let l=n.dir||{x:0,y:0,z:0};i.fx.blood(n.point.x,n.point.y,n.point.z,l.x,l.y,l.z,a?22:12,a)}i.fx.damageNumber(t.x,(t.hy||1.75*t.scale)+.35,t.z,String(Math.round(r)),a?"head":"normal"),i.stats.damage+=r;let o=t.type==="boss"||t.type==="brute";if((a||!o&&r>=30)&&(t.staggerT=Math.max(t.staggerT,a?.35:.2),t.state==="attack"&&!o&&(t.state="chase",t.stateT=0,t.attackCd=.6)),n.knock&&t.type!=="boss"){let l=n.dir||{x:0,y:0,z:0},c=n.knock/(t.type==="brute"?5:1);t.kvx+=l.x*c,t.kvz+=l.z*c}return t.hp<=0&&this.kill(t,{headshot:a,source:n.source,dir:n.dir}),r}kill(t,e={}){let n=this.game,i=t.state==="rise";t.state="dead",t.stateT=0,t.hp=0,t.moving=!1;let r=e.dir;if(r){let a=-Math.sin(t.yaw),o=-Math.cos(t.yaw),l=r.x*a+r.z*o;t.fallSign=l<0?1:-1}else t.fallSign=Math.random()<.5?1:-1;n.audio.play("zombie_die",{pos:{x:t.x,z:t.z},rate:t.type==="brute"||t.type==="boss"?.6:1}),n.fx.blood(t.x,1.2*t.scale+t.yOff,t.z,0,.5,0,18,!0),n.fx.decal("blood",t.x+vt(-.5,.5),0,t.z+vt(-.5,.5),vt(1.2,2.2)*t.scale),e.headshot&&!i&&this._popHead(t,r),t.type==="exploder"&&t.explodeT<0&&(t.explodeT=.12),t.type==="boss"&&n.onBossKilled(t),n.waves.onKill(t,e)}_popHead(t,e){let n=this.game;t.head.updateWorldMatrix(!0,!1);let i=new L;t.head.getWorldPosition(i),t.parts.headPivot.remove(t.head),t.head.scale.setScalar(t.scale*(t.type==="runner"?.85:1)),t.head.position.copy(i),t.head.rotation.set(vt(0,3),vt(0,3),vt(0,3)),n.scene.add(t.head),this.gibs.push({mesh:t.head,life:2.5,vx:(e?e.x:0)*5+vt(-1,1),vy:4.5,vz:(e?e.z:0)*5+vt(-1,1),sx:vt(-10,10),sy:vt(-10,10),sz:vt(-10,10)}),n.fx.blood(i.x,i.y,i.z,e?e.x:0,.8,e?e.z:0,30,!0),n.audio.play("headshot",{vol:.6})}rayHit(t,e,n,i,r,a,o){let l=this._hits;l.length=0;for(let c of this.list){if(c.state==="dead")continue;let h=c.scale,u=c.scale*(c.type==="runner"||c.type==="screamer"?.8:1);Si.minX=c.x-.36*u,Si.maxX=c.x+.36*u,Si.minY=c.yOff+.05,Si.maxY=c.yOff+1.6*h,Si.minZ=c.z-.3*u,Si.maxZ=c.z+.3*u;let d=ea(t,e,n,i,r,a,Si),f=Ph(t,e,n,i,r,a,c.hx,c.hy,c.hz,.22*h),g=-1,x="body";f>=0&&(d<0||f<=d+.08)?(g=f,x="head"):d>=0&&(g=d),g>=0&&g<=o&&l.push({zb:c,part:x,t:g,x:t+i*g,y:e+r*g,z:n+a*g})}return l.sort((c,h)=>c.t-h.t),l}meleeHit(t,e,n,i,r){let a=this.game,o=0;for(let l of this.list){if(l.state==="dead"||l.state==="rise")continue;let c=l.x-t.x,h=l.z-t.z,u=Math.hypot(c,h);if(u>n+l.radius||(c*e.x+h*e.z)/(u||1)<.45||!a.world.los(t.x,t.z,l.x,l.z))continue;let d=-Math.sin(l.yaw),f=-Math.cos(l.yaw),g=d*(-c/(u||1))+f*(-h/(u||1))<-.2;g&&a.hud.toast("\u80CC\u523A\uFF01"),this.damage(l,g?r:i,{part:"body",source:"melee",dir:{x:e.x,y:.2,z:e.z},point:{x:l.x,y:1.2*l.scale,z:l.z},knock:4}),o++}return o}areaDamage(t,e,n,i,r,a={}){for(let o of this.list){if(o.state==="dead")continue;let l=o.x-t,c=o.z-n,h=Math.hypot(l,c);if(h>i+o.radius||h>1&&!this.game.world.los(t,n,o.x,o.z))continue;let u=1-h/(i+o.radius),d=h||1;this.damage(o,r*(.35+.65*u),{part:"body",source:a.source||"explosion",dir:{x:l/d,y:.25,z:c/d},point:{x:o.x,y:1*o.scale,z:o.z},knock:7*u})}}update(t){let e=this.game,n=e.player,i=e.world;this.time+=t,this._separate();for(let r=this.list.length-1;r>=0;r--){let a=this.list[r];if(a.animT+=t*a.animRate,a.state==="dead"){a.stateT+=t,a.explodeT>=0&&(a.explodeT-=t,a.explodeT<=0&&(a.explodeT=-1,e.explode({x:a.x,y:.8,z:a.z},a.def.blastRadius,40,{source:"zombie",hurtPlayer:!0,hurtZombies:!0,pd:40*He.dmgScale(e.wave)*e.diff.dmg}))),this._animate(a),a.stateT>4.2&&this.remove(a);continue}if(a.flashT>0){a.flashT-=t;let h=Math.max(0,a.flashT)*4;a.skinMat.emissive.setRGB(h,h,h),a.clothMat.emissive.setRGB(h*.6,h*.6,h*.6)}a.buffT>0&&(a.buffT-=t),a.stateT+=t;let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l);if(a.distToPlayer=c,a.staggerT>0){a.staggerT-=t,a.vx=a.vz=0,a.moving=!1,this._place(a,0),this._animate(a);continue}if(a.state==="rise"?a.stateT>=a.riseDur&&(a.state="chase",a.stateT=0):a.state==="stunned"?a.stateT>=a.stunDur&&(a.state="chase",a.stateT=0):a.state==="attack"?(!a.struck&&a.stateT>=a.windup&&(a.struck=!0,this._strike(a,c)),a.stateT>=a.windup+.45&&(a.state="chase",a.stateT=0,a.attackCd=a.def.interval)):(this._chase(a,t,o,l,c),this._special(a,t,c)),a.state==="chase"||a.state==="charge"){let h=a.vx+a.kvx,u=a.vz+a.kvz;i.moveCircle(a.x,a.z,h,u,a.radius,t,Hn),a.blocked=Math.hypot(Hn.x-a.x,Hn.z-a.z)<Math.hypot(h,u)*t*.35;let d=Hn.x-n.x,f=Hn.z-n.z,g=Math.hypot(d,f),x=a.radius+.45;g<x&&g>.001&&(Hn.x+=d/g*(x-g),Hn.z+=f/g*(x-g)),a.x=Hn.x,a.z=Hn.z,a.state==="charge"&&this._chargeUpdate(a,c,t)}else a.x+=a.kvx*t,a.z+=a.kvz*t;if(a.kvx=Se(a.kvx,0,5,t),a.kvz=Se(a.kvz,0,5,t),a.moving&&Math.abs(a.vx)+Math.abs(a.vz)>.1){let h=Math.atan2(-a.vx,-a.vz);a.yaw+=Rt(Il(h-a.yaw),-6*t,6*t)}else if(c<4){let h=Math.atan2(-o,-l);a.yaw+=Rt(Il(h-a.yaw),-6*t,6*t)}this._place(a,t),this._animate(a)}this._updateHazards(t),this._updateProjectiles(t),this._updateShockwaves(t),this._updateGibs(t),this._growls(t)}_place(t,e){t.group.position.set(t.x,t.yOff,t.z),t.group.rotation.y=t.yaw,t.group.updateMatrixWorld(!0),t.head.getWorldPosition(ua),t.hx=ua.x,t.hy=ua.y,t.hz=ua.z}_chase(t,e,n,i,r){let a=this.game,o=a.player,l=a.world;if(t.attackCd>0&&(t.attackCd-=e),t.state==="charge"){t.vx=t.cdirX*9,t.vz=t.cdirZ*9,t.moving=!0;return}if(t.def.damage>0&&!t.def.keepDist&&r<=t.def.range&&t.attackCd<=0&&o.alive){t.state="attack",t.stateT=0,t.struck=!1,t.vx=t.vz=0,t.moving=!1,a.audio.play("zombie_attack",{pos:{x:t.x,z:t.z},rate:t.type==="boss"?.6:1});return}let c,h;t.losT-=e,t.losT<=0&&(t.losT=.25+Math.random()*.15,t.hasLos=r<45&&l.los(t.x,t.z,o.x,o.z)),t.hasLos?(c=n/(r||1),h=i/(r||1)):l.flowDir(t.x,t.z,Nl)?(c=Nl.x,h=Nl.z):(c=n/(r||1),h=i/(r||1));let u=t.speed*(t.buffT>0?1.35:1);if(t.type==="runner"){let f=Math.sin(t.animT*.9)*.55,g=-h,x=c;c+=g*f,h+=x*f,r<3.5&&t.hasLos&&(u*=1.5)}let d=t.def.keepDist||(t.type==="screamer"?8:0);if(d&&(r<d-2?(c=-c,h=-h):r<d+1&&(u=0)),t.type==="boss"&&t.hp<t.maxHp*.3&&(u*=1.4),t.type==="brute"&&(t.chargeCd-=e,t.chargeCd<=0&&r>6&&r<16&&t.hasLos)){t.state="charge",t.chargeT=1.2,t.chargeHit=!1,t.cdirX=n/r,t.cdirZ=i/r,a.audio.play("brute_roar",{pos:{x:t.x,z:t.z}});return}t.vx=c*u+t.sepx*2.5,t.vz=h*u+t.sepz*2.5,t.moving=u>.05}_chargeUpdate(t,e,n){let i=this.game,r=i.player;if(t.chargeT-=n,!t.chargeHit&&e<t.radius+.9&&r.alive){t.chargeHit=!0,r.hurt(25*i.diff.dmg*He.dmgScale(i.wave),t.x,t.z,"heavy"),i.fx.addTrauma(.5),t.state="chase",t.stateT=0,t.chargeCd=7;return}(t.blocked||t.chargeT<=0)&&(t.blocked?(t.state="stunned",t.stateT=0,t.stunDur=5,i.audio.play("slam",{pos:{x:t.x,z:t.z}}),i.fx.dirt(t.x,t.z,30),i.fx.addTrauma(.5),i.hud.toast("\u66B4\u541B\u649E\u6655\u4E86\uFF01\u4F24\u5BB3 \xD72")):(t.state="chase",t.stateT=0),t.chargeCd=7)}_strike(t,e){let n=this.game,i=n.player;if(t.type==="exploder"){this.kill(t,{source:"self"}),t.explodeT=.01;return}if(t.type==="boss"){if(t.slamCd>0){e<=t.def.range+.6&&i.alive&&i.hurt(t.dmg,t.x,t.z,"heavy");return}t.slamCd=7,n.audio.play("slam",{pos:{x:t.x,z:t.z}}),n.fx.ring(t.x,t.z,9,.9,16734752),n.fx.dirt(t.x,t.z,40),n.fx.addTrauma(.6),this.shockwaves.push({x:t.x,z:t.z,r:.5,prev:.5,maxR:9,speed:12,dmg:t.dmg,hit:!1}),e<=t.def.range+.6&&i.alive&&i.hurt(t.dmg,t.x,t.z,"heavy");return}e<=t.def.range+.45&&i.alive&&(i.hurt(t.dmg,t.x,t.z,t.type==="brute"?"heavy":"hit"),n.fx.blood(i.x,1.3,i.z,-Math.sin(t.yaw),.3,-Math.cos(t.yaw),6))}_special(t,e,n){let i=this.game,r=i.player;t.type==="spitter"?(t.spitCd-=e,t.spitCd<=0&&t.hasLos&&n<15&&n>3&&r.alive&&(t.spitCd=t.def.interval,this._spit(t))):t.type==="screamer"?(t.screamCd-=e,t.screamCd<=0&&n<32&&(t.screamCd=t.def.interval,this._scream(t))):t.type==="boss"?(t.slamCd-=e,t.throwCd-=e,t.roarCd-=e,n>9&&t.throwCd<=0&&t.hasLos&&(t.throwCd=5,this._throwRock(t)),t.roarCd<=0&&(t.roarCd=12,this._roar(t))):t.type==="exploder"&&n<2.6&&t.state==="chase"&&(t.state="attack",t.stateT=0,t.struck=!1,t.windup=.7,t.vx=t.vz=0,t.moving=!1,i.audio.play("zombie_growl",{pos:{x:t.x,z:t.z},rate:1.6}))}_spit(t){let e=this.game,n=e.player,i=t.x,r=t.hy,a=t.z,o=n.x,l=n.eyeY-.5,c=n.z,h=Math.hypot(o-i,c-a),u=h/16,d=12,f=new Pt(this.geo.acid,this.mats.acid);e.scene.add(f),this.projectiles.push({type:"acid",mesh:f,x:i,y:r,z:a,vx:(o-i)/u,vy:(l-r)/u+.5*d*u,vz:(c-a)/u,gravity:d,r:.14,life:0,dead:!1,dmg:t.dmg}),e.audio.play("spit",{pos:{x:t.x,z:t.z}})}_throwRock(t){let e=this.game,n=e.player,i=t.x,r=t.hy+.5,a=t.z,o=n.x,l=.5,c=n.z,h=Math.hypot(o-i,c-a),u=h/18,d=12,f=new Pt(this.geo.rock,this.mats.rock);f.castShadow=!0,e.scene.add(f),this.projectiles.push({type:"rock",mesh:f,x:i,y:r,z:a,vx:(o-i)/u,vy:(l-r)/u+.5*d*u,vz:(c-a)/u,gravity:d,r:.26,life:0,dead:!1,dmg:t.dmg*.7}),e.audio.play("throw",{pos:{x:t.x,z:t.z},vol:1.5})}_scream(t){let e=this.game;e.audio.play("screamer",{pos:{x:t.x,z:t.z}}),e.fx.ring(t.x,t.z,15,1,10147839),e.fx.addTrauma(.25);let n=0;for(let r of this.list)r===t||r.state==="dead"||Math.hypot(r.x-t.x,r.z-t.z)<15&&(r.buffT=6,n++);let i=2;for(let r=0;r<i;r++){let a=e.world.randomFreePos(2,5,t.x,t.z);e.waves.summon("runner",a.x,a.z)}t.distToPlayer<25&&e.hud.toast(`\u5C16\u5578\u8005\u53EC\u5524\u4E86 ${i} \u53EA\u75BE\u884C\u8005\uFF01`)}_roar(t){let e=this.game;e.audio.play("boss_roar",{pos:{x:t.x,z:t.z}}),e.fx.ring(t.x,t.z,20,1.2,16722474),e.fx.addTrauma(.4);for(let n of this.list)n.state!=="dead"&&Math.hypot(n.x-t.x,n.z-t.z)<20&&(n.buffT=6);for(let n=0;n<3;n++){let i=e.world.randomFreePos(3,7,t.x,t.z);e.waves.summon(Math.random()<.5?"walker":"runner",i.x,i.z)}e.hud.announce("\u5C38\u738B\u5486\u54EE\uFF1A\u53EC\u5524\u63F4\u519B\uFF01","warn",2)}_separate(){let e=new Map;for(let n of this.list){if(n.sepx=0,n.sepz=0,n.state==="dead")continue;let i=Math.floor(n.x/2)+","+Math.floor(n.z/2),r=e.get(i);r||(r=[],e.set(i,r)),r.push(n)}for(let n of this.list){if(n.state==="dead")continue;let i=Math.floor(n.x/2),r=Math.floor(n.z/2);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=e.get(i+a+","+(r+o));if(l)for(let c of l){if(c===n)continue;let h=n.x-c.x,u=n.z-c.z,d=Math.hypot(h,u),f=n.radius+c.radius+.15;if(d<f&&d>.001){let g=(f-d)/f;n.sepx+=h/d*g,n.sepz+=u/d*g}}}}}_updateHazards(t){let e=this.game,n=e.player;for(let i=this.hazards.length-1;i>=0;i--){let r=this.hazards[i];if(r.life-=t,r.tick-=t,r.life<=0){e.fx.hideAcid(r.mesh),this.hazards.splice(i,1);continue}Math.hypot(n.x-r.x,n.z-r.z)<r.r&&n.y<.25&&r.tick<=0&&n.alive&&(r.tick=.5,n.acidDamage(5),e.audio.play("acid"),e.hud.acidFlash()),Math.random()<t*5&&e.fx.emit({x:r.x+vt(-r.r,r.r)*.6,y:.05,z:r.z+vt(-r.r,r.r)*.6,count:1,speed:[.3,1.3],size:[.03,.08],life:[.4,.8],color:[.5,1,.3],color2:[.2,.6,.1],grav:3})}}addAcid(t,e,n,i){let r=this.game.fx.acidPool(t,e,n);this.hazards.push({x:t,z:e,r:n,life:i,tick:0,mesh:r})}_updateProjectiles(t){let e=this.game,n=e.player;for(let i of this.projectiles){if(i.dead)continue;i.life+=t,i.vy-=i.gravity*t;let r=i.x,a=i.y,o=i.z,l=i.vx*t,c=i.vy*t,h=i.vz*t,u=Math.hypot(l,c,h),d=r+l,f=a+c,g=o+h,x=!1,m=0,p=1,v=0;if(n.alive&&Math.hypot(d-n.x,g-n.z)<.6&&f>n.y&&f<n.y+1.85&&(x=!0,i.playerHit=!0),!x&&u>0){let w=e.world.raycast(r,a,o,l/u,c/u,h/u,u+i.r);if(w<u){let _=e.world.getHitNormal();d=r+l/u*Math.max(0,w-i.r),f=a+c/u*Math.max(0,w-i.r),g=o+h/u*Math.max(0,w-i.r),m=_.x,p=_.y,v=_.z,x=!0}}if(!x&&f<=i.r&&(f=i.r,x=!0),x){this._projImpact(i,d,f,g,p);continue}i.x=d,i.y=f,i.z=g,i.mesh.position.set(d,f,g),i.mesh.rotation.x+=t*6,i.life>6&&(i.dead=!0,e.scene.remove(i.mesh))}for(let i=this.projectiles.length-1;i>=0;i--)this.projectiles[i].dead&&this.projectiles.splice(i,1)}_projImpact(t,e,n,i,r){let a=this.game,o=a.player;t.dead=!0,a.scene.remove(t.mesh),t.type==="acid"?(a.fx.acidSplash(e,n,i,18),a.audio.play("acid",{pos:{x:e,z:i}}),t.playerHit&&o.hurt(t.dmg,e,i,"hit"),(r>.5||t.playerHit)&&this.addAcid(e,i,1.7,4)):a.explode({x:e,y:n,z:i},3,t.dmg,{source:"zombie",hurtPlayer:!0,pd:t.dmg})}_updateShockwaves(t){let e=this.game,n=e.player;for(let i=this.shockwaves.length-1;i>=0;i--){let r=this.shockwaves[i];r.prev=r.r,r.r+=r.speed*t;let a=Math.hypot(n.x-r.x,n.z-r.z);!r.hit&&n.alive&&a>r.prev&&a<=r.r&&n.y<.2&&(r.hit=!0,n.hurt(r.dmg,r.x,r.z,"heavy")),r.r>=r.maxR&&this.shockwaves.splice(i,1)}}_updateGibs(t){let e=this.game;for(let n=this.gibs.length-1;n>=0;n--){let i=this.gibs[n];i.life-=t,i.vy-=16*t,i.mesh.position.x+=i.vx*t,i.mesh.position.y+=i.vy*t,i.mesh.position.z+=i.vz*t,i.mesh.rotation.x+=i.sx*t,i.mesh.rotation.y+=i.sy*t,i.mesh.rotation.z+=i.sz*t,i.mesh.position.y<.15&&(i.mesh.position.y=.15,i.vy=-i.vy*.4,i.vx*=.6,i.vz*=.6,i.sx*=.5,i.sy*=.5,i.sz*=.5,Math.random()<.5&&e.fx.decal("blood",i.mesh.position.x,0,i.mesh.position.z,vt(.6,1))),i.life<=0&&(e.scene.remove(i.mesh),this.gibs.splice(n,1))}}_growls(t){if(this.growlT-=t,this.growlT>0)return;this.growlT=vt(.7,1.8);let e=this.game.player,n=this.list.filter(r=>r.state!=="dead"&&Math.hypot(r.x-e.x,r.z-e.z)<30);if(!n.length)return;let i=zs(n);this.game.audio.play("zombie_growl",{pos:{x:i.x,z:i.z},rate:i.type==="brute"||i.type==="boss"?.55:i.type==="screamer"?1.4:1,gap:.3})}_animate(t){let e=t.parts,n=t.animT,i=t.state,r=.22,a=Math.sin(n*.7)*.12,o=-.08,l=-1.25,c=-1.25,h=.15,u=-.15,d=-.35,f=-.35,g=0,x=0,m=0,p=0,v=0,w=0,_=t.moving?1:.12,C=n;if(i==="dead"){let T=Rt(t.stateT/.5,0,1),A=T*T;v=t.fallSign*(Math.PI/2-.06)*A,t.yOff=t.stateT>2.8?-(t.stateT-2.8)*.6:0,l=-.3,c=-.5,g=.2,x=-.1,r=.05,a=.45,h=.6,u=-.6}else if(i==="attack"){let T=Rt(t.stateT/t.windup,0,1);if(!t.struck)l=c=-1.25-T*1.1,r=.22-T*.4,d=f=-.6;else{let A=Rt((t.stateT-t.windup)/.25,0,1);l=c=-2.35+A*1.9,r=-.18+A*.6,d=f=-.2}}else if(g=Math.sin(C)*.55*_,x=-Math.sin(C)*.55*_,m=Math.max(0,-Math.sin(C))*.9*_,p=Math.max(0,Math.sin(C))*.9*_,t.type==="runner"||i==="charge"?(l=-Math.sin(C)*.9-.3,c=Math.sin(C)*.9-.3,r=i==="charge"?.7:.45,d=f=-1):(l=-1.25+Math.sin(C*.5)*.12,c=-1.25+Math.cos(C*.5)*.12),i==="stunned"&&(r=-.2,w=Math.sin(n*6)*.15,a=Math.sin(n*9)*.3,l=c=-.6),i==="rise"){let T=Rt(t.stateT/t.riseDur,0,1);t.yOff=-1.85*t.scale*(1-T*T),l=c=-2.4+T*1.2,r=.6-T*.4}if(t.type==="exploder"&&t.belly&&i!=="dead"){let T=Rt(1-t.distToPlayer/6,0,1),A=.5+.5*Math.sin(this.time*(4+T*18));t.belly.material.emissiveIntensity=.3+A*1.3,t.belly.scale.setScalar(1.05+A*.12)}if(t.type==="boss"&&t.core){let T=t.hp<t.maxHp*.3;t.core.material.emissiveIntensity=1.2+Math.sin(this.time*(T?12:4))*.8+(T?1.5:0)}t.type==="spitter"&&(o=.15+Math.sin(n*2)*.08),e.torsoPivot.rotation.x=r,e.headPivot.rotation.set(o,Math.sin(n*.5)*.2,a),e.lSh.rotation.set(l,0,h),e.rSh.rotation.set(c,0,u),e.lEl.rotation.x=d,e.rEl.rotation.x=f,e.lHip.rotation.x=g,e.rHip.rotation.x=x,e.lKn.rotation.x=m,e.rKn.rotation.x=p,t.group.rotation.x=v,t.group.rotation.z=w,t.group.position.y=t.yOff}};var fa=class{constructor(t){this.game=t,this.dropGeo=new be(.42,.42,.42),this.glowTex=Vs("rgba(255,255,255,0.9)"),this.drops=[],this.reset("endless","normal")}reset(t,e){this.mode=t,this.diffKey=e,this.diff=zn[e],this.wave=0,this.inWave=!1,this.toSpawn=0,this.queue=[],this.total=0,this.killed=0,this.spawnT=0,this.aliveCap=8,this.spawnInterval=1.5,this.isBossWave=!1,this.bossSpawned=!1,this.finalBoss=!1,this.campaignDone=!1,this.waveStartT=0,this.points=500,this.score=0,this.perks=new Set,this.secondWindReady=!0,this.combo=0,this.comboT=0,this.streak=0,this.streakT=0,this.berserkT=0,this.speedBuffT=0,this.clearDrops(),this.game.stats={kills:0,headshots:0,shots:0,hits:0,damage:0,time:0,bossKills:0,maxCombo:0,grenades:0}}hasPerk(t){return this.perks.has(t)}get remaining(){return this.toSpawn+this.game.zombies.aliveCount()}startWave(t){let e=this.game;this.wave=t,e.wave=t,this.inWave=!0,this.killed=0,this.secondWindReady=!0,this.waveStartT=this.stats.time,this.isBossWave=t%He.bossEvery===0,this.finalBoss=this.isBossWave&&this.mode==="campaign"&&t>=Ye.campaign.waves,this.bossSpawned=!1;let n=Math.round(He.count(t)*this.diff.count);this.isBossWave&&(n=Math.round(n*He.bossCountMult)),this.total=n,this.toSpawn=n,this.aliveCap=Math.min(Math.round(He.aliveCap(t)*this.diff.count),e.q.maxZombies),this.spawnInterval=He.spawnInterval(t)/this.diff.spawn,this.spawnT=1.2;let i=Th(t);this.queue=[];for(let r=0;r<n;r++)this.queue.push(Ll(i,a=>a[1])[0]);for(let r=0;r<Math.min(2,this.queue.length);r++)this.queue[r]="walker";e.world.alert=1,e.audio.play("wave_start"),e.audio.setIntensity(.5,t),e.hud.announce(this.finalBoss?`\u7B2C ${t} \u6CE2 \xB7 \u5C38\u738B\u4EB2\u4E34`:this.isBossWave?`\u7B2C ${t} \u6CE2 \xB7 \u5C38\u738B\u6765\u88AD`:`\u7B2C ${t} \u6CE2`,"wave",2.2),e.hud.setWaveInfo()}get stats(){return this.game.stats}update(t){let e=this.game;if(this.stats.time+=t,this.inWave){if(this.toSpawn>0){this.spawnT-=t;let i=e.zombies.aliveCount();if(this.spawnT<=0&&i<this.aliveCap){this.spawnT=this.spawnInterval*vt(.7,1.3);let r=Math.min(this.toSpawn,Math.max(1,this.aliveCap-i),1+Math.floor(this.wave/4));for(let a=0;a<r;a++)this.spawnAt(this.queue.shift());this.toSpawn-=r}}this.isBossWave&&!this.bossSpawned&&this.stats.time-this.waveStartT>5&&(this.bossSpawned=!0,this.spawnBoss());let n=this.remaining;e.audio.setIntensity(Rt(n/Math.max(1,this.total),.15,1),this.wave),this.toSpawn<=0&&n===0&&(!this.isBossWave||this.bossSpawned)&&this.endWave()}this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.combo=0)),this.streakT>0&&(this.streakT-=t,this.streakT<=0&&(this.streak=0)),this.berserkT>0&&(this.berserkT-=t),this.speedBuffT>0&&(this.speedBuffT-=t),this.updateDrops(t)}spawnAt(t){let e=this.game,n=e.player,i=-Math.sin(n.yaw),r=-Math.cos(n.yaw),a=null;for(let o=0;o<6;o++){let l=e.world.randomFreePos(12,26,n.x,n.z),c=l.x-n.x,h=l.z-n.z,u=Math.hypot(c,h)||1;if((c*i+h*r)/u<.25||u>20){a=l;break}}a||(a=e.world.randomFreePos(12,26,n.x,n.z)),e.zombies.spawn(t,a.x,a.z)}summon(t,e,n){this.game.zombies.spawn(t,e,n),this.total++}spawnBoss(){let t=this.game,e=t.player,n=t.world.randomFreePos(10,16,e.x,e.z),i=Math.max(1,Math.floor(this.wave/He.bossEvery)),r=t.zombies.spawn("boss",n.x,n.z,{hpMult:(1+.5*(i-1))*(this.finalBoss?1.6:1)});this.finalBoss&&(r.def={...r.def,name:"\u5C38\u7687"}),this.total++,t.hud.announce(this.finalBoss?"\u5C38\u7687\u4EB2\u4E34\uFF01":"\u5C38\u738B\u6765\u88AD\uFF01","boss",3),t.audio.play("boss_roar",{pos:{x:n.x,z:n.z}}),t.fx.addTrauma(.5)}endWave(){let t=this.game;this.inWave=!1,t.world.alert=0,t.audio.setIntensity(0);let e=He.clearBonus(this.wave);if(this.addPoints(e),t.audio.play("wave_clear"),t.weapons.owned.pistol&&t.weapons.refill("pistol",1),this.mode==="campaign"&&this.wave>=Ye.campaign.waves&&!this.campaignDone){this.campaignDone=!0,t.onVictory(e);return}t.openShop(e)}onKill(t,e={}){let n=this.game;if(this.killed++,this.stats.kills++,e.source==="self")return;let i=t.def.points*this.diff.points,r=!!e.headshot;r&&(i*=Rl.headshot,this.stats.headshots++),/explosion|barrel|grenade|launcher|nuke/.test(e.source||"")&&(i*=Rl.explosive),this.combo++,this.comboT=hs.window,this.combo>this.stats.maxCombo&&(this.stats.maxCombo=this.combo);let a=Math.min(hs.maxMult,1+.25*(this.combo-1));if(i=Math.round(i*a),this.streak++,this.streakT=hs.window,this.streak>=2){let l=Math.min(this.streak,5),c=hs.streakBonus[l];n.hud.announce(`${hs.streakNames[l]}\uFF01+${c}`,"streak",1.2),n.audio.play("streak"),i+=c}t.type==="boss"&&(this.stats.bossKills++,n.hud.announce(`${t.def.name}\u88AB\u51FB\u6740\uFF01+${i}`,"boss",2.5)),this.addPoints(i),n.hud.killFeed(`${r?"\u7206\u5934 ":""}${t.def.name}`,i,a>1?`\xD7${a.toFixed(2).replace(/\.?0+$/,"")}`:"");let o=Pl.chance*(this.hasPerk("scavenger")?1.6:1)*(t.type==="boss"?12:t.type==="brute"?4:1);Rh(Math.min(.95,o))&&this.spawnDrop(t.x,t.z)}addPoints(t){this.points+=t,this.score+=t}spend(t){return this.points<t?!1:(this.points-=t,!0)}spawnDrop(t,e,n){this.dropsSpawned=(this.dropsSpawned||0)+1;let i=n?Cl.find(h=>h.id===n):Ll(Cl,h=>h.weight),r=this.game,a=new se,o=new Et(i.color),l=new Pt(this.dropGeo,new te({color:o,emissive:o,emissiveIntensity:.8,roughness:.4}));l.castShadow=!0,a.add(l);let c=new Bn(new vn({map:this.glowTex,color:o,transparent:!0,blending:tn,depthWrite:!1,opacity:.6}));c.scale.set(1.6,1.6,1),a.add(c),a.position.set(t,.6,e),r.scene.add(a),this.drops.push({def:i,x:t,z:e,t:vt(0,6),life:Pl.life,mesh:a})}updateDrops(t){let e=this.game,n=e.player;for(let i=this.drops.length-1;i>=0;i--){let r=this.drops[i];if(r.t+=t,r.life-=t,r.mesh.rotation.y+=t*1.6,r.mesh.position.y=.6+Math.sin(r.t*2.5)*.12,r.life<5&&(r.mesh.visible=Math.floor(r.life*4)%2===0),r.life<=0){this._removeDrop(i);continue}n.alive&&Math.hypot(n.x-r.x,n.z-r.z)<1.3&&(this.applyDrop(r),this._removeDrop(i))}}_removeDrop(t){let e=this.drops[t];this.game.scene.remove(e.mesh),e.mesh.children[0].material.dispose(),this.drops.splice(t,1)}clearDrops(){for(let t of this.drops)this.game.scene.remove(t.mesh),t.mesh.children[0].material.dispose();this.drops=[]}applyDrop(t){let e=this.game,n=e.player,i=e.weapons;switch(this.pickedUp=this.pickedUp||{},this.pickedUp[t.def.id]=(this.pickedUp[t.def.id]||0)+1,e.audio.play("pickup"),t.def.id){case"ammo":for(let r in i.owned)i.refill(r,.35);e.hud.toast("\u5F39\u836F\u5305\uFF1A\u6240\u6709\u6B66\u5668\u5907\u5F39 +35%");break;case"health":n.heal(35),e.hud.toast("\u533B\u7597\u5305\uFF1A\u751F\u547D +35");break;case"grenade":i.grenades=Math.min(we.max,i.grenades+2),e.hud.toast("\u624B\u96F7 +2");break;case"berserk":this.berserkT=t.def.duration,e.hud.announce("\u72C2\u66B4\uFF01\u4F24\u5BB3 \xD72","buff",1.8),e.audio.play("buff");break;case"speed":this.speedBuffT=t.def.duration,e.hud.announce("\u6025\u901F\uFF01\u79FB\u52A8 +40%","buff",1.8),e.audio.play("buff");break;case"nuke":{e.audio.play("nuke"),e.hud.flashWhite(),e.fx.addTrauma(.8);let r=0;for(let a of e.zombies.list.slice())a.state!=="dead"&&(a.type==="boss"?e.zombies.damage(a,600,{part:"body",source:"nuke",headMult:1}):(e.zombies.kill(a,{source:"nuke"}),r++));this.addPoints(400),e.hud.announce(`\u6838\u5F39\uFF01\u6E05\u573A ${r} \u53EA \xB7 +400`,"buff",2.5);break}default:break}}canBuyWeapon(t){let e=le[t],n=this.game.weapons;return!!e.price&&!n.owned[t]&&this.wave>=e.minWave&&this.points>=e.price}buyWeapon(t){let e=this.game;return this.canBuyWeapon(t)?(this.spend(le[t].price),e.weapons.give(t),e.audio.play("buy"),e.hud.toast(`\u5DF2\u8D2D\u4E70 ${le[t].name}`),!0):(e.audio.play("error"),!1)}canBuyAmmo(t){let e=this.game.weapons,n=le[t];return e.owned[t]&&!!e.ammoCost(t)&&e.ammo[t].reserve<n.reserve&&this.points>=e.ammoCost(t)}buyAmmo(t){let e=this.game;return this.canBuyAmmo(t)?(this.spend(e.weapons.ammoCost(t)),e.weapons.refill(t,1),e.audio.play("buy"),e.hud.toast(`${le[t].name} \u5907\u5F39\u8865\u6EE1`),!0):(e.audio.play("error"),!1)}canBuyItem(t){let e=this.game,n=e.player,i=e.weapons;return this.points<us[t].price?!1:t==="heal"?n.health<n.maxHealth:t==="armor"?n.armor<100:t==="grenade"?i.grenades<we.max:!1}buyItem(t){let e=this.game;return this.canBuyItem(t)?(this.spend(us[t].price),t==="heal"?e.player.heal(999):t==="armor"?e.player.addArmor(100):t==="grenade"&&(e.weapons.grenades=Math.min(we.max,e.weapons.grenades+2)),e.audio.play("buy"),e.hud.toast(`\u5DF2\u8D2D\u4E70 ${us[t].name}`),!0):(e.audio.play("error"),!1)}canBuyPerk(t){return!this.perks.has(t)&&this.points>=ri[t].price}buyPerk(t){let e=this.game;return this.canBuyPerk(t)?(this.spend(ri[t].price),this.perks.add(t),t==="ironBody"&&(e.player.maxHealth+=50,e.player.health+=50),e.audio.play("buff"),e.hud.toast(`\u83B7\u5F97\u5929\u8D4B\uFF1A${ri[t].name}`),!0):(e.audio.play("error"),!1)}canBuyUpgrade(t,e){let n=this.game.weapons;return n.owned[t]&&n.canUpgrade(le[t],e)&&this.points>=n.upgradeCost(le[t],e)}buyUpgrade(t,e){let n=this.game,i=n.weapons;return this.canBuyUpgrade(t,e)?(this.spend(i.upgradeCost(le[t],e)),i.upgrade(le[t],e),e==="mag"&&(i.ammo[t].mag=i.magSize(le[t])),n.audio.play("buy"),n.hud.toast(`${le[t].name} ${e==="dmg"?"\u4F24\u5BB3":e==="mag"?"\u5F39\u5323":"\u6362\u5F39"} +1 \u7EA7`),!0):(n.audio.play("error"),!1)}};var qh=["pistol","smg","shotgun","rifle","magnum","launcher"],dg={walker:"#ff4a4a",runner:"#ff8a3c",exploder:"#ffe14d",spitter:"#7dff5a",brute:"#c05cff",screamer:"#9ad7ff",boss:"#ff2020"},pa=class{constructor(t){this.game=t,this.cache=new Map,this.announceT=0,this.hitT=0,this.dmgFlash=0,this.acidT=0,this.radarT=0,this.fpsAcc=0,this.fpsN=0,this.fps=0,this.dirs=[],this.dirCursor=0,this._buildSlots(),this._bind(),this._buildDirs(),this.syncSettings()}$(t){let e=this.cache.get(t);return e||(e=document.getElementById(t),this.cache.set(t,e)),e}on(t,e,n){let i=this.$(t);i&&i.addEventListener(e,n)}_buildSlots(){let t=this.$("weaponSlots");t&&(t.innerHTML=qh.map(e=>`<div class="slot" data-id="${e}"><span>${le[e].slot}</span><i class="lock">\u{1F512}</i>${le[e].name.replace(/ .*/,"")}</div>`).join(""))}_buildDirs(){let t=this.$("dmg-dir");if(t)for(let e=0;e<5;e++){let n=document.createElement("div");n.className="dir",n.style.display="none",t.appendChild(n),this.dirs.push({el:n,t:0})}}_seg(t,e,n,i){let r=this.$(t);r.innerHTML=e.map(a=>`<button data-k="${a}">${n[a]}</button>`).join(""),r.addEventListener("click",a=>{let o=a.target.closest("button");o&&(this.setSeg(t,o.dataset.k),i(o.dataset.k))})}setSeg(t,e){for(let n of this.$(t).children)n.classList.toggle("active",n.dataset.k===e)}_bind(){let t=this.game;this._seg("modeSeg",Object.keys(Ye),Object.fromEntries(Object.entries(Ye).map(([r,a])=>[r,a.name])),r=>{t.menuMode=r,this.$("modeDesc").textContent=Ye[r].desc,this.updateBest()}),this._seg("diffSeg",Object.keys(zn),Object.fromEntries(Object.entries(zn).map(([r,a])=>[r,a.name])),r=>{t.menuDiff=r,this.updateBest()}),this.setSeg("modeSeg",t.menuMode),this.setSeg("diffSeg",t.menuDiff),this.$("modeDesc").textContent=Ye[t.menuMode].desc,this.on("btnStart","click",()=>t.startGame(t.menuMode,t.menuDiff)),this.on("btnResume","click",()=>t.resume()),this.on("btnPauseSettings","click",()=>this.showSettings(!0)),this.on("btnRestart","click",()=>t.restart()),this.on("btnToMenu","click",()=>t.toMenu()),this.on("btnMenuSettings","click",()=>this.showSettings(!1)),this.on("btnSettingsBack","click",()=>this.showSettings(!1,!0)),this.on("btnNextWave","click",()=>t.nextWave()),this.on("btnAgain","click",()=>t.restart()),this.on("btnOverMenu","click",()=>t.toMenu()),this.on("btnContinueEndless","click",()=>t.continueEndless()),this.on("shop","click",r=>{let a=r.target.closest("button[data-act]");if(!a||a.disabled)return;let[o,l,c]=a.dataset.act.split(":");o==="weapon"?t.waves.buyWeapon(l):o==="ammo"?t.waves.buyAmmo(l):o==="item"?t.waves.buyItem(l):o==="perk"?t.waves.buyPerk(l):o==="up"&&t.waves.buyUpgrade(l,c),this.renderShop()});let e=t.settings,n=(r,a,o)=>{let l=this.$(r);l.addEventListener("input",()=>{e[a]=parseFloat(l.value),t.applySettings(),this.$(r+"Val").textContent=o(e[a])})};n("setSens","sensitivity",r=>r.toFixed(1)),n("setMaster","master",r=>Math.round(r*100)+"%"),n("setSfx","sfx",r=>Math.round(r*100)+"%"),n("setMusic","music",r=>Math.round(r*100)+"%"),this.on("setQuality","change",()=>{e.quality=this.$("setQuality").value,t.applySettings()}),this.on("setDmgNums","change",()=>{e.damageNumbers=this.$("setDmgNums").checked,t.applySettings()}),this.on("setAutoQ","change",()=>{e.autoQuality=this.$("setAutoQ").checked,t.applySettings()});let i=this.$("setQuality");i.innerHTML=Object.entries(ai).map(([r,a])=>`<option value="${r}">${a.name}</option>`).join(""),i.value=e.quality,document.addEventListener("click",r=>{r.target.closest("button")&&t.audio.play("click")}),this.updateBest()}syncSettings(){let t=this.game.settings,e=(n,i)=>{let r=this.$(n);r&&(r.value=i)};e("setSens",t.sensitivity),e("setMaster",t.master),e("setSfx",t.sfx),e("setMusic",t.music),e("setQuality",t.quality),this.$("setSensVal").textContent=t.sensitivity.toFixed(1),this.$("setMasterVal").textContent=Math.round(t.master*100)+"%",this.$("setSfxVal").textContent=Math.round(t.sfx*100)+"%",this.$("setMusicVal").textContent=Math.round(t.music*100)+"%",this.$("setDmgNums").checked=!!t.damageNumbers,this.$("setAutoQ").checked=!!t.autoQuality}updateBest(){let t=this.game,e=t.getBest(t.menuMode,t.menuDiff),n=this.$("bestRecord");n&&(n.innerHTML=e?`\u6700\u9AD8\u7EAA\u5F55\uFF08${Ye[t.menuMode].name} \xB7 ${zn[t.menuDiff].name}\uFF09\uFF1A\u7B2C <b>${e.wave}</b> \u6CE2 \xB7 <b>${e.score}</b> \u5206 \xB7 ${e.kills} \u51FB\u6740`:`\u5C1A\u65E0\u7EAA\u5F55\uFF08${Ye[t.menuMode].name} \xB7 ${zn[t.menuDiff].name}\uFF09`)}showOverlay(t){for(let e of["menu","pause","shop","gameover","settings","loading","error"]){let n=this.$(e);n&&n.classList.toggle("hidden",e!==t)}this.showHud(!t||t==="pause"||t==="shop"),t==="settings"&&this.syncSettings()}showHud(t){this.$("hud").classList.toggle("hidden",!t),this.$("killfeed").classList.toggle("hidden",!t)}showSettings(t,e=!1){let n=this.$("settings");if(e){n.classList.add("hidden"),this.$(t?"pause":"menu").classList.remove("hidden");return}this.$("menu").classList.add("hidden"),this.$("pause").classList.add("hidden"),this.settingsFromPause=t,this.syncSettings(),n.classList.remove("hidden")}hitMarker(t="hit"){let e=this.$("hitmarker");e.className="show "+t,this.hitT=.16}crosshairKick(){}slotDenied(t){let e=this.$("weaponSlots").querySelector(`[data-id="${t}"]`);e&&(e.classList.remove("denied"),e.offsetWidth,e.classList.add("denied"),clearTimeout(e._deniedT),e._deniedT=setTimeout(()=>e.classList.remove("denied"),450))}damageFrom(t,e){let n=this.game,i=n.player,r=t-i.x,a=e-i.z,o=Math.cos(i.yaw),l=-Math.sin(i.yaw),c=-Math.sin(i.yaw),h=-Math.cos(i.yaw),u=Math.atan2(r*o+a*l,r*c+a*h)*180/Math.PI,d=this.dirs[this.dirCursor];this.dirCursor=(this.dirCursor+1)%this.dirs.length,d.t=1,d.el.style.display="block",d.el.style.transform=`translate(-50%, -50%) rotate(${u.toFixed(0)}deg) translateY(-120px)`,d.el.style.opacity="1",this.dmgFlash=.7}acidFlash(){this.acidT=.5}flashWhite(){let t=this.$("white-flash");t.classList.remove("show"),t.offsetWidth,t.classList.add("show")}announce(t,e="",n=2){let i=this.$("announce");i.textContent=t,i.className="show "+e,i.offsetWidth,this.announceT=n}toast(t,e=""){let n=this.$("toasts"),i=document.createElement("div");for(i.className="toast "+e,i.textContent=t,n.appendChild(i);n.children.length>4;)n.removeChild(n.firstChild);setTimeout(()=>i.remove(),2400)}killFeed(t,e,n=""){let i=this.$("killfeed"),r=document.createElement("div");for(r.className="feed-item",r.innerHTML=`<span>${t}</span><b>+${e}</b><i>${n}</i>`,i.appendChild(r);i.children.length>6;)i.removeChild(i.firstChild);setTimeout(()=>r.remove(),2600)}setWaveInfo(){let t=this.game;this.$("waveMode").textContent=`${Ye[t.waves.mode].name} \xB7 ${zn[t.waves.diffKey].name}`}update(t){let e=this.game,n=e.player,i=e.weapons,r=e.waves;if(this.fpsAcc+=t,this.fpsN++,this.fpsAcc>.5&&(this.fps=Math.round(this.fpsN/this.fpsAcc),this.fpsAcc=0,this.fpsN=0,this.$("fps").textContent=this.fps+" FPS"),e.state==="menu"||e.state==="settings")return;let a=!!i.def.scope&&i.adsAmount>.7;this.$("scope").classList.toggle("hidden",!a),this.$("crosshair").classList.toggle("hidden",a);let o=6+i.spread()*4.5+i.kick*7;this.$("crosshair").style.setProperty("--gap",o.toFixed(1)+"px"),this.hitT>0&&(this.hitT-=t,this.hitT<=0&&(this.$("hitmarker").className="")),this.announceT>0&&(this.announceT-=t,this.announceT<=0&&(this.$("announce").className=""));let l=Rt(n.health/n.maxHealth,0,1),c=this.$("healthBar");c.style.width=(l*100).toFixed(1)+"%",c.className=l<.3?"low":l<.6?"mid":"",this.$("healthText").textContent=Math.ceil(n.health)+"/"+n.maxHealth,this.$("armorBar").style.width=Rt(n.armor,0,100).toFixed(0)+"%",this.$("armorText").textContent=Math.round(n.armor),this.$("staminaBar").style.width=Rt(n.stamina,0,100).toFixed(0)+"%",this.$("staminaBar").className=n.sprinting?"sprint":"",this.$("grenades").textContent=i.grenades;let h=i.def,u=i.ammo[i.cur];this.$("weaponName").textContent=h.name;let d=this.$("ammoMag"),f=this.$("ammoReserve");d.textContent=u?u.mag:"\u221E",f.textContent=u?u.reserve:"",d.className=u&&u.mag===0?"empty":u&&u.mag<=Math.ceil(i.magSize(h)*.25)?"low":"";let g=this.$("reloadBar");i.state==="reload"?(g.classList.remove("hidden"),this.$("reloadFill").style.width=(Rt(i.t/i.reloadDur,0,1)*100).toFixed(0)+"%"):g.classList.add("hidden");let x=this.$("reloadHint");u&&u.mag===0&&i.state==="idle"?(x.classList.remove("hidden"),x.textContent=u.reserve>0?"\u6309 R \u6362\u5F39":"\u5F39\u836F\u8017\u5C3D \xB7 \u6309 1 \u5207\u6362\u6B66\u5668"):x.classList.add("hidden");for(let C of this.$("weaponSlots").children){let T=!!i.owned[C.dataset.id];C.classList.toggle("owned",T),C.classList.toggle("locked",!T),C.classList.toggle("cur",C.dataset.id===i.cur)}this.$("score").textContent=r.score,this.$("points").textContent=r.points;let m=this.$("combo");r.combo>=2?(m.classList.remove("hidden"),this.$("comboMult").textContent=`\xD7${Math.min(3,1+.25*(r.combo-1)).toFixed(2).replace(/\.?0+$/,"")}  \u8FDE\u6740 ${r.combo}`,this.$("comboBar").style.width=(Rt(r.comboT/2.5,0,1)*100).toFixed(0)+"%"):m.classList.add("hidden"),this._buffs(),this.$("waveLabel").textContent=r.inWave?`\u7B2C ${r.wave} \u6CE2`:`\u7B2C ${r.wave} \u6CE2\u5DF2\u6E05\u9664`;let p=r.total?r.killed/r.total:0;this.$("waveBar").style.width=(Rt(p,0,1)*100).toFixed(1)+"%",this.$("waveRemaining").textContent=r.inWave?`\u5269\u4F59 ${r.remaining} / ${r.total}`:"\u51C6\u5907\u4E0B\u4E00\u6CE2";let v=e.zombies.boss,w=this.$("bossBar");v&&v.state!=="dead"?(w.classList.remove("hidden"),this.$("bossName").textContent=v.def.name+(v.hp<v.maxHp*.3?" \xB7 \u72C2\u66B4":""),this.$("bossHp").style.width=(Rt(v.hp/v.maxHp,0,1)*100).toFixed(1)+"%"):w.classList.add("hidden"),this.dmgFlash=Math.max(0,this.dmgFlash-t*1.6),this.acidT=Math.max(0,this.acidT-t);let _=l<.3?.3+.15*Math.sin(e.time*6):0;this.$("dmg-vignette").style.opacity=Rt(this.dmgFlash*.8+n.hurtT*.4+_,0,.95).toFixed(2),this.$("acid-flash").style.opacity=(this.acidT*1.2).toFixed(2);for(let C of this.dirs)C.t<=0||(C.t-=t,C.el.style.opacity=Math.max(0,C.t).toFixed(2),C.t<=0&&(C.el.style.display="none"));this.radarT-=t,this.radarT<=0&&(this.radarT=1/15,this._radar())}_buffs(){let t=this.game,e=t.waves,n=this.$("buffs"),i="";for(let r of e.perks)i+=`<span class="perk">${ri[r].name}</span>`;e.berserkT>0&&(i+=`<span class="buff berserk">\u72C2\u66B4 ${Math.ceil(e.berserkT)}s</span>`),e.speedBuffT>0&&(i+=`<span class="buff speed">\u6025\u901F ${Math.ceil(e.speedBuffT)}s</span>`),e.hasPerk("secondWind")&&(i+=`<span class="perk ${e.secondWindReady?"":"used"}">\u4E0D\u5C48${e.secondWindReady?"":"\uFF08\u5DF2\u7528\uFF09"}</span>`),i!==this._buffHtml&&(this._buffHtml=i,n.innerHTML=i)}_radar(){let t=this.game,e=t.player,n=this.$("radar"),i=n.getContext("2d"),r=n.width,a=r/2,o=32,l=(a-6)/o;i.clearRect(0,0,r,r),i.save(),i.beginPath(),i.arc(a,a,a-2,0,Ne),i.clip(),i.fillStyle="rgba(8,12,18,0.6)",i.fillRect(0,0,r,r),i.translate(a,a),i.rotate(e.yaw),i.scale(l,l),i.translate(-e.x,-e.z),i.fillStyle="rgba(140,160,190,0.28)";for(let f of t.world.colliders){let g=f.maxX-f.minX,x=f.maxZ-f.minZ;g*x>400||i.fillRect(f.minX,f.minZ,g,x)}i.restore(),i.save(),i.translate(a,a),i.rotate(e.yaw);let c=i.createLinearGradient(0,0,0,-a);c.addColorStop(0,"rgba(120,200,255,0.25)"),c.addColorStop(1,"rgba(120,200,255,0)"),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.arc(0,0,a-4,-Math.PI/2-.6,-Math.PI/2+.6),i.closePath(),i.fill(),i.restore();let h=Math.cos(e.yaw),u=Math.sin(e.yaw),d=(f,g)=>{let x=f-e.x,m=g-e.z,p=x*h-m*u,v=x*u+m*h,w=Math.hypot(p,v),_=!1;if(w*l>a-6){let C=(a-6)/(w*l);p*=C,v*=C,_=!0}return[a+p*l,a+v*l,_]};for(let f of t.zombies.list){if(f.state==="dead")continue;let[g,x,m]=d(f.x,f.z);i.fillStyle=dg[f.type]||"#ff4a4a",i.beginPath(),i.arc(g,x,f.type==="boss"?6:f.type==="brute"?4.5:m?2:3.2,0,Ne),i.fill(),f.type==="boss"&&(i.strokeStyle="#ff2020",i.lineWidth=1.5,i.beginPath(),i.arc(g,x,9+Math.sin(t.time*5)*2,0,Ne),i.stroke())}for(let f of t.waves.drops){let[g,x]=d(f.x,f.z);i.fillStyle="#"+f.def.color.toString(16).padStart(6,"0"),i.save(),i.translate(g,x),i.rotate(Math.PI/4),i.fillRect(-3,-3,6,6),i.restore()}i.fillStyle="#ffffff",i.beginPath(),i.moveTo(a,a-7),i.lineTo(a-5,a+5),i.lineTo(a,a+2),i.lineTo(a+5,a+5),i.closePath(),i.fill(),i.strokeStyle="rgba(120,200,255,0.45)",i.lineWidth=1.5,i.beginPath(),i.arc(a,a,a-2,0,Ne),i.stroke()}renderShop(){let t=this.game,e=t.weapons,n=t.waves,i=t.player;this.$("shopPoints").textContent=n.points,this.$("shopWave").textContent=`\u7B2C ${n.wave} \u6CE2\u5DF2\u6E05\u9664 \xB7 \u6574\u5907\u540E\u8FDB\u5165\u7B2C ${n.wave+1} \u6CE2`;let r="<h3>\u6B66\u5668\u4E0E\u5347\u7EA7</h3>";for(let a of qh){let o=le[a];if(e.owned[a]){let l=Object.keys(fn).map(u=>{let d=e.upgrades[a][u],f=d>=fn[u].max,g=n.canBuyUpgrade(a,u);return`<button class="up btn ${g?"":"off"}" data-act="up:${a}:${u}" ${g?"":"disabled"}>${fn[u].name} ${"\u25CF".repeat(d)}${"\u25CB".repeat(fn[u].max-d)} ${f?"\u5DF2\u6EE1":e.upgradeCost(o,u)+" \u70B9"}</button>`}).join(""),c=e.ammo[a],h=o.ammoCost?`<button class="up btn ${n.canBuyAmmo(a)?"":"off"}" data-act="ammo:${a}" ${n.canBuyAmmo(a)?"":"disabled"}>\u5907\u5F39 ${c.reserve}/${o.reserve} \xB7 ${o.ammoCost} \u70B9</button>`:`<span class="up done">\u5907\u5F39 ${c.reserve}/${o.reserve} \xB7 \u6BCF\u6CE2\u514D\u8D39\u8865\u6EE1</span>`;r+=`<div class="item owned"><div class="info"><b>${o.name}</b><small>\u4F24\u5BB3 ${Math.round(e.damageOf(o))} \xB7 \u5F39\u5323 ${e.magSize(o)} \xB7 \u6362\u5F39 ${e.reloadTime(o).toFixed(1)}s</small></div><div class="ups">${h}${l}</div></div>`}else{let l=n.canBuyWeapon(a),c=n.wave<o.minWave;r+=`<div class="item ${l?"":"off"}">
          <div class="info"><b>${o.name}</b><small>${c?`\u7B2C ${o.minWave} \u6CE2\u89E3\u9501`:o.desc}</small>
          <small class="stats">\u4F24\u5BB3 ${o.damage}${o.pellets>1?"\xD7"+o.pellets:""} \xB7 \u5C04\u901F ${o.rpm} \xB7 \u5F39\u5323 ${o.mag}</small></div>
          <button class="btn" data-act="weapon:${a}" ${l?"":"disabled"}>${o.price} \u70B9</button></div>`}}this.$("shopWeapons").innerHTML=r,r="<h3>\u8865\u7ED9</h3>";for(let a of["heal","armor","grenade"]){let o=n.canBuyItem(a),l=us[a];r+=`<div class="item ${o?"":"off"}"><div class="info"><b>${l.name}</b><small>${l.desc}</small></div>
        <button class="btn" data-act="item:${a}" ${o?"":"disabled"}>${l.price} \u70B9</button></div>`}r+=`<div class="stat">\u751F\u547D ${Math.ceil(i.health)}/${i.maxHealth} \xB7 \u62A4\u7532 ${Math.round(i.armor)} \xB7 \u624B\u96F7 ${e.grenades}/${we.max}</div>`,this.$("shopSupplies").innerHTML=r,r="<h3>\u5929\u8D4B</h3>";for(let a in ri){let o=ri[a],l=n.hasPerk(a),c=n.canBuyPerk(a);r+=`<div class="item ${l?"owned":c?"":"off"}"><div class="info"><b>${o.name}</b><small>${o.desc}</small></div>
        ${l?'<span class="tag">\u5DF2\u62E5\u6709</span>':`<button class="btn" data-act="perk:${a}" ${c?"":"disabled"}>${o.price} \u70B9</button>`}</div>`}this.$("shopPerks").innerHTML=r}showGameOver(t,e){let n=this.game,i=n.stats,r=n.waves;this.$("overTitle").textContent=t?"\u54E8\u7AD9\u5B88\u4F4F\u4E86\uFF01":"\u4F60\u88AB\u5C38\u6F6E\u6DF9\u6CA1\u4E86",this.$("overTitle").className=t?"victory":"dead",this.$("overSub").textContent=t?`\u6218\u5F79\u901A\u5173\uFF1A${Ye.campaign.waves} \u6CE2\u5168\u90E8\u6E05\u9664${e?` \xB7 \u5956\u52B1 +${e}`:""}`:`\u5012\u5728\u7B2C ${r.wave} \u6CE2 \xB7 ${Ye[r.mode].name} \xB7 ${zn[r.diffKey].name}`;let a=i.shots?Math.round(i.hits/i.shots*100):0,o=i.kills?Math.round(i.headshots/i.kills*100):0,l=n.getBest(r.mode,r.diffKey),c=n.newRecord,h=[["\u5230\u8FBE\u6CE2\u6B21",`${r.wave}`],["\u5F97\u5206",`${r.score}${c?" \xB7 \u65B0\u7EAA\u5F55\uFF01":""}`],["\u51FB\u6740",`${i.kills}`],["\u7206\u5934",`${i.headshots}\uFF08${o}%\uFF09`],["\u547D\u4E2D\u7387",`${a}%`],["\u6700\u9AD8\u8FDE\u6740",`${i.maxCombo}`],["\u5B58\u6D3B\u65F6\u95F4",Ch(i.time)],["\u51FB\u6740 Boss",`${i.bossKills}`]];l&&!c&&h.push(["\u5386\u53F2\u6700\u4F73",`\u7B2C ${l.wave} \u6CE2 \xB7 ${l.score} \u5206`]),this.$("overStats").innerHTML=h.map(([u,d])=>`<div class="stat"><span>${u}</span><b>${d}</b></div>`).join(""),this.$("btnContinueEndless").classList.toggle("hidden",!t),this.showOverlay("gameover")}};var y={state:"boot",time:0,wave:1,godMode:!1,autotest:!1,menuMode:"endless",menuDiff:"normal",newRecord:!1,deathAt:-1,timers:[]};window.__game=y;function Xh(s,t){try{let e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function Yh(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}function fg(s){let t=document.getElementById("error"),e=document.getElementById("errorText");e&&(e.textContent=s&&s.message?String(s.message):String(s)),t&&t.classList.remove("hidden");let n=document.getElementById("loading");n&&n.classList.add("hidden")}function pg(){let s=document.getElementById("scene"),t;try{t=new Hr({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch(a){fg(a);return}y.renderer=t,t.shadowMap.enabled=!0,t.shadowMap.type=ml,t.toneMapping=gl,t.toneMappingExposure=1.35,t.autoClear=!1;let e=window.innerWidth/Math.max(1,window.innerHeight);y.scene=new Ds,y.camera=new Me(75,e,.05,600),y.gunScene=new Ds,y.gunCamera=new Me(58,e,.01,20),y.gunScene.add(new os(11058400,4865068,1.5));let n=new ls(13688063,2);n.position.set(1,2,1),y.gunScene.add(n);let i=new Mn(16763024,2.5,6,2);i.position.set(.6,.2,.6),y.gunScene.add(i),y.settings={...Ah,...Xh(Os+":settings",{})},y.best=Xh(Os+":best",{}),y.stats={kills:0,headshots:0,shots:0,hits:0,damage:0,time:0,bossKills:0,maxCombo:0},y.input=new sa,y.input.init(s),y.input.onLockChange=a=>{!a&&y.state==="playing"&&!y.autotest&&y.pause()},y.audio=new ia,y.world=new ra(y),y.world.build(),y.q=ai[y.settings.quality]||ai.high,y.fx=new oa(y),y.player=new la(y),y.fx.init(y.q),y.fx.initGun(y.gunScene),y.weapons=new ha(y),y.zombies=new da(y),y.waves=new fa(y),y.hud=new pa(y),y.audio.setVolumes(y.settings),y.flashlight=new Kr(16773840,0,45,.42,.5,1.2),y.flashlightTarget=new ue,y.scene.add(y.flashlight),y.scene.add(y.flashlightTarget),y.flashlight.target=y.flashlightTarget,y.flashlightOn=!1,Fl(!1),mg(),y.state="menu",y.hud.showOverlay("menu");let r=document.getElementById("loading");if(r&&r.classList.add("hidden"),location.hash.startsWith("#autotest")&&(y.autotest=!0,y.input.freeLook=!0,setTimeout(Mg,50)),window.addEventListener("error",a=>{y.lastError=a.message;let o=document.createElement("div");o.id="boot-log",o.className="hidden",o.textContent="ERROR: "+a.message,document.body.appendChild(o)}),location.hash.startsWith("#autotest")){let a=document.createElement("div");a.id="boot-log",a.className="hidden",a.textContent="booted state="+y.state+" webgl2="+t.capabilities.isWebGL2,document.body.appendChild(a)}requestAnimationFrame(Jh)}function mg(){window.addEventListener("resize",()=>{let s=window.innerWidth,t=Math.max(1,window.innerHeight);y.renderer.setSize(s,t),y.camera.aspect=s/t,y.camera.updateProjectionMatrix(),y.gunCamera.aspect=s/t,y.gunCamera.updateProjectionMatrix()}),window.dispatchEvent(new Event("resize")),document.addEventListener("visibilitychange",()=>{document.hidden&&y.state==="playing"&&!y.autotest&&y.pause()}),window.addEventListener("keydown",s=>{let t=s.target&&s.target.tagName;t==="INPUT"||t==="SELECT"||(s.code==="Escape"?y.state==="paused"&&performance.now()-y.pausedAt>400?y.resume():y.state:(s.code==="Enter"||s.code==="NumpadEnter")&&(y.state==="shop"?y.nextWave():y.state==="over"&&y.restart()))})}function Fl(s=!0){let t=ai[y.settings.quality]||ai.high;y.q=t,y.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatio)),y.renderer.setSize(window.innerWidth,Math.max(1,window.innerHeight)),y.world.applyQuality(t),s&&gg()}function gg(){Yh(Os+":settings",y.settings)}y.applySettings=()=>{y.audio.setVolumes(y.settings),Fl()};y.getBest=(s,t)=>y.best[s+":"+t]||null;function Zh(){let s=y.waves,t=s.mode+":"+s.diffKey,e=y.best[t];y.newRecord=!e||s.score>e.score,y.newRecord&&(y.best[t]={wave:s.wave,score:s.score,kills:y.stats.kills},Yh(Os+":best",y.best))}function Kh(s,t){y.zombies.clear(),y.waves.reset(s,t),y.diff=y.waves.diff,y.player.reset(),y.weapons.reset(),y.fx.clear(),y.world.resetBarrels(),y.world.alert=0,y.time=0,y.wave=1,y.godMode=!1,y.newRecord=!1,y.deathAt=-1,y.timers=[],y.flashlightOn=!1,y.flashlight.intensity=0,y.audio.setIntensity(0),y.hud.setWaveInfo()}function ga(){let s=document.activeElement;s&&s!==document.body&&typeof s.blur=="function"&&s.blur()}async function Ol(s,t){return y.autotest||y.audio.unlock(),y.autotest||await y.input.requestLock()?(ga(),Kh(s,t),y.state="playing",y.hud.showOverlay(null),y.waves.startWave(1),!0):(y.hud.showOverlay(y.state==="menu"?"menu":y.state==="over"?"gameover":"pause"),y.hud.toast("\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u6309\u94AE"),!1)}y.startGame=(s,t)=>Ol(s||"endless",t||"normal");y.restart=()=>Ol(y.waves.mode,y.waves.diffKey);y.pause=()=>{if(y.state!=="playing")return;y.state="paused",y.pausedAt=performance.now(),y.input.exitLock();let s=y.hud;s.$("pauseWave").textContent=y.waves.wave,s.$("pauseScore").textContent=y.waves.score,s.showOverlay("pause")};y.resume=async()=>{if(!(y.autotest||await y.input.requestLock())){y.hud.toast('\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21"\u7EE7\u7EED\u6E38\u620F"');return}ga(),y.state="playing",y.hud.showOverlay(null)};y.openShop=s=>{y.state="shop",y.input.exitLock(),y.input.clear(),y.hud.renderShop(),y.hud.showOverlay("shop"),y.hud.announce(`\u7B2C ${y.waves.wave} \u6CE2\u6E05\u9664 \xB7 \u5956\u52B1 +${s}`,"wave",2.5)};y.nextWave=async()=>{if(y.state!=="shop")return;if(!(y.autotest||await y.input.requestLock())){y.hud.toast('\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21"\u5F00\u59CB\u4E0B\u4E00\u6CE2"');return}ga(),y.state="playing",y.hud.showOverlay(null),y.waves.startWave(y.waves.wave+1)};y.toMenu=()=>{y.state="menu",y.input.exitLock(),Kh("endless","normal"),y.hud.showOverlay("menu"),y.hud.updateBest()};y.continueEndless=async()=>{if(!(y.autotest||await y.input.requestLock())){y.hud.toast("\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21");return}y.waves.mode="endless",y.waves.campaignDone=!0,ga(),y.state="playing",y.hud.showOverlay(null),y.hud.setWaveInfo(),y.waves.startWave(y.waves.wave+1)};y.onPlayerDeath=()=>{y.deathAt=y.time,y.audio.setIntensity(0),y.fx.addTrauma(.8)};function xg(){y.state="over",y.input.exitLock(),y.world.alert=0,y.audio.setIntensity(0),Zh(),y.hud.showGameOver(!1)}y.onVictory=s=>{y.state="over",y.input.exitLock(),y.world.alert=0,y.audio.setIntensity(0),Zh(),y.hud.showGameOver(!0,s)};y.onBossKilled=()=>{y.fx.addTrauma(.7),y.fx.flash(y.player.x,3,y.player.z,16724016,200,.4)};y.hitScan=(s,t,e,n)=>{let i=y,r=s.x,a=s.y,o=s.z,l=t.x,c=t.y,h=t.z,u=200,d=i.world.raycast(r,a,o,l,c,h,u),f=i.zombies.rayHit(r,a,o,l,c,h,d),g={hit:!1,killed:!1,head:!1,point:null};if(!f.length){if(d<u){let v=i.world.getHitNormal(),w=r+l*d,_=a+c*d,C=o+h*d;i.fx.sparks(w,_,C,v.x,v.y,v.z,5),i.fx.decal("hole",w,_,C,.12,v.x,v.y,v.z);let T=i.world._hitCol;T&&T.barrel&&i.world.damageBarrel(T.barrel,n),g.point={x:w,y:_,z:C}}return g}let x=e.pierce,m=d,p=e.falloff;for(let v of f){if(x<=0||v.t>m)break;let w=1;v.t>p.start&&(w=v.t>=p.end?p.min:1-(1-p.min)*(v.t-p.start)/(p.end-p.start)),i.zombies.damage(v.zb,n*w,{part:v.part,dir:t,point:v,source:"bullet",headMult:e.headMult,knock:e.knock*(v.part==="body"?1:.4)}),g.hit=!0,v.part==="head"&&(g.head=!0),v.zb.state==="dead"&&(g.killed=!0),Math.random()<.5&&i.fx.decal("blood",v.zb.x+vt(-.7,.7),0,v.zb.z+vt(-.7,.7),vt(.6,1.3)),g.point||(g.point={x:v.x,y:v.y,z:v.z}),x--,m=v.t+.6}return!g.point&&d<u&&(g.point={x:r+l*d,y:a+c*d,z:o+h*d}),g.point||(g.point={x:r+l*60,y:a+c*60,z:o+h*60}),g};y.explode=(s,t,e,n={})=>{let i=y,r=i.player;if(i.fx.explosion(s.x,s.y,s.z,t),i.zombies.areaDamage(s.x,s.y,s.z,t,e,n),n.hurtPlayer&&r.alive){let a=Math.hypot(r.x-s.x,r.z-s.z);if(a<t+.5&&(a<1.5||i.world.los(s.x,s.z,r.x,r.z))){let o=1-a/(t+.5),l=(n.pd??e*.4)*(n.selfMult||1);r.hurt(l*(.3+.7*o),s.x,s.z,"heavy")}}for(let a of i.world.barrels)a.alive&&Math.hypot(a.x-s.x,a.z-s.z)<t+.5&&i.after(.12+Math.random()*.12,()=>i.world.damageBarrel(a,999))};y.after=(s,t)=>{y.timers.push({t:s,fn:t})};function _g(){y.flashlightOn=!y.flashlightOn,y.flashlight.intensity=y.flashlightOn?160:0,y.audio.play("switch")}function ma(s){let t=y,e=t.input;t.time+=s,e.hit("KeyF")&&_g(),e.hit("KeyM")&&t.hud.toast(t.audio.toggleMute()?"\u5DF2\u9759\u97F3\uFF08M \u6062\u590D\uFF09":"\u58F0\u97F3\u5DF2\u5F00\u542F"),t.player.update(s),t.weapons.update(s),t.zombies.update(s),t.waves.update(s),t.fx.update(s),t.world.update(s,t.player.x,t.player.z,t.time),t.flashlightOn&&(t.camera.getWorldPosition(t.flashlight.position),t.camera.getWorldDirection(t.flashlightTarget.position),t.flashlightTarget.position.multiplyScalar(20).add(t.flashlight.position),t.flashlightTarget.position.y-=1.5);for(let n=t.timers.length-1;n>=0;n--){let i=t.timers[n];i.t-=s,i.t<=0&&(t.timers.splice(n,1),i.fn())}!t.player.alive&&t.time-t.deathAt>1.8&&xg(),e.endFrame(),yg(s)}var qs=0;function yg(s){if(y.settings.autoQuality&&(s>.028?qs+=s:qs=Math.max(0,qs-s*.5),qs>4)){qs=0;let t=["low","medium","high"],e=t.indexOf(y.settings.quality);e>0&&(y.settings.quality=t[e-1],Fl(),y.hud.toast(`\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u5207\u6362\u5230\u300C${ai[y.settings.quality].name}\u300D\u753B\u8D28`))}}function vg(s){let t=y,e=performance.now()/1e3*.06,n=16;t.player.yawObj.position.set(Math.sin(e)*n,6,Math.cos(e)*n),t.player.yawObj.rotation.y=e+Math.PI,t.player.pitchObj.position.set(0,0,0),t.player.pitchObj.rotation.x=-.22,t.camera.rotation.set(0,0,0),t.camera.position.set(0,0,0),t.world.update(s,t.player.yawObj.position.x,t.player.yawObj.position.z,performance.now()/1e3)}var $h=performance.now();function wi(){y.renderer.clear(),y.renderer.render(y.scene,y.camera),y.renderer.clearDepth(),y.renderer.render(y.gunScene,y.gunCamera)}function Jh(s){if(requestAnimationFrame(Jh),y.freeze){wi();return}y.frames=(y.frames||0)+1;let t=Rt((s-$h)/1e3,0,.05);$h=s;try{y.state==="playing"?ma(t):y.state==="menu"&&vg(t),wi(),y.hud.update(t)}catch(e){y.lastError=e&&e.stack||String(e),console.error(e)}}y.debug={start(s="endless",t="normal"){return y.autotest=!0,y.input.freeLook=!0,Ol(s,t)},spawn(s="walker",t=1,e=8,n=12){let i=y.player,r=[];for(let a=0;a<t;a++){let o=y.world.randomFreePos(e,n,i.x,i.z);r.push(y.zombies.spawn(s,o.x,o.z))}return r.length},give(s){if(s==="all")for(let t of["smg","shotgun","rifle","magnum","launcher"])y.weapons.give(t);else y.weapons.give(s)},god(s=!0){y.godMode=s},points(s){y.waves.points=s},skipWave(){for(let s of y.zombies.list.slice())s.state!=="dead"&&y.zombies.kill(s,{source:"debug"});y.waves.toSpawn=0},state(){let s=y.waves;return{state:y.state,wave:s.wave,inWave:s.inWave,points:s.points,score:s.score,hp:Math.round(y.player.health),alive:y.zombies.aliveCount(),toSpawn:s.toSpawn,kills:y.stats.kills,headshots:y.stats.headshots,shots:y.stats.shots,hits:y.stats.hits,weapon:y.weapons.cur,grenades:y.weapons.grenades,time:Math.round(y.time),error:y.lastError||null}},simulate(s,t){let e=Math.round(s*60);for(let n=0;n<e;n++)t&&t(n),y.state==="playing"?ma(1/60):y.input.endFrame()}};function Mg(){let s=location.hash,t=document.getElementById("autotest-result"),e=m=>{t.textContent=JSON.stringify(m),t.classList.remove("hidden"),document.title="AUTOTEST_DONE"};if(s.includes("shot")){let m=(s.split("=")[1]||"game").split("&")[0].split(":")[1]||"game";bg(m),document.title="SHOT_READY";return}if(s.includes("perf")){let m=document.getElementById("autotest-result"),p=(()=>{let v=y.renderer.getContext(),w=v.getExtension("WEBGL_debug_renderer_info");return w?v.getParameter(w.UNMASKED_RENDERER_WEBGL):"unknown"})();y.debug.start("endless","normal").then(()=>{y.godMode=!0,y.waves.points=99999,y.waves.wave=6,y.waves.startWave(6);let v=["walker","runner","exploder","spitter","brute","screamer"];for(let T=0;T<26;T++)y.debug.spawn(v[T%v.length],1,8,24);y.debug.spawn("boss",1,10,14);for(let T of y.zombies.list)T.state="chase",T.yOff=0;let w=[],_=0,C=T=>{if(_&&w.push(T-_),_=T,w.length<400)requestAnimationFrame(C);else{let A=w.slice().sort((I,B)=>I-B),P=w.reduce((I,B)=>I+B,0),b=performance.now();for(let I=0;I<300;I++)ma(1/60);let M=(performance.now()-b)/300;m.textContent=JSON.stringify({gpu:p,frames:w.length,avgFps:+(1e3/(P/w.length)).toFixed(1),p50:+A[A.length*.5|0].toFixed(1),p95:+A[A.length*.95|0].toFixed(1),worst:+A[A.length-1].toFixed(1),cpuStepMs:+M.toFixed(3),drawCalls:y.renderer.info.render.calls,triangles:y.renderer.info.render.triangles,pixelRatio:y.renderer.getPixelRatio(),size:[y.renderer.domElement.width,y.renderer.domElement.height],quality:y.settings.quality,alive:y.zombies.aliveCount(),error:y.lastError||null}),document.title="PERF_DONE"}};requestAnimationFrame(C)});return}if(s.includes("flow")){let m={errors:[],steps:[],drops:{}},p=y.player,v=y.waves;y.debug.start("campaign","easy").then(()=>{y.godMode=!0;let w=["ammo","health","grenade","berserk","speed","nuke"],_="waves",C=0,T=0,A={phase:"unowned",t:0,results:{}},P=O=>{window.dispatchEvent(new KeyboardEvent("keydown",{code:O})),window.dispatchEvent(new KeyboardEvent("keyup",{code:O}))},b=()=>{let O=document.querySelector("#toasts .toast");return O?O.textContent:""},M=O=>{let H=y.weapons,W=A.results;if(A.phase==="unowned"&&O===5)P("Digit2"),A.t=O;else if(A.phase==="unowned"&&O===A.t+3){let Q=[...document.querySelectorAll("#toasts .toast")].map(q=>q.textContent);W.unownedDigit2={cur:H.cur,toast:Q.find(q=>q.includes("\u672A\u62E5\u6709"))||null}}else A.phase==="unowned"&&H.owned.smg&&y.state==="playing"?A.phase="digit2":A.phase==="digit2"&&H.state==="idle"&&H.cur!=="pistol"?(P("Digit1"),A.phase="toPistol",A.t=O):A.phase==="toPistol"&&O===A.t+30?(W.digit1={cur:H.cur,state:H.state},P("Digit2"),A.phase="toSmg",A.t=O):A.phase==="toSmg"&&O===A.t+30?(W.digit2={cur:H.cur,state:H.state},P("Numpad1"),A.phase="numpadToPistol",A.t=O):A.phase==="numpadToPistol"&&O===A.t+30?(W.numpad1={cur:H.cur,state:H.state},A.phase="fireOnce"):A.phase==="fireOnce"&&H.state==="idle"?(y.input.mouse.left=!1,y.input.mouse.leftPressed=!0,A.phase="startReload",A.t=O):A.phase==="startReload"&&O===A.t+4?(W.magAfterShot=H.ammo.pistol.mag,P("KeyR"),A.phase="reloading",A.t=O):A.phase==="reloading"&&O===A.t+12?(W.sawReloadState=H.state,W.magDuringReload=H.ammo.pistol.mag,P("Numpad2"),A.phase="cancelReload",A.t=O):A.phase==="cancelReload"&&O===A.t+30?(W.reloadCancelSwitch={cur:H.cur,state:H.state,pistolMag:H.ammo.pistol.mag,smgMag:H.ammo.smg.mag},P("KeyQ"),A.phase="melee",A.t=O):A.phase==="melee"&&(A.k=(A.k||0)+1,!A.pressedInMelee&&H.state==="melee"?(A.pressedInMelee=!0,P("Digit1"),A.k=0):A.pressedInMelee&&A.k===2&&(W.queuedAfterPress=H.queued),A.k>80&&(W.queuedDuringMelee={cur:H.cur,state:H.state,pressedInMelee:!!A.pressedInMelee},A.phase="done",m.switchTest=W))},I=O=>{if(!(m.finalState||m.stopped)){if(C+=1/60,y.state==="playing"&&A.phase!=="done")try{M(O)}catch(H){m.errors.push("switchTest: "+(H&&H.stack||H)),A.phase="done"}if(y.state==="shop"){if(v.buyWeapon("smg"),v.buyWeapon("shotgun"),v.buyWeapon("rifle"),v.buyWeapon("magnum"),v.buyWeapon("launcher"),v.buyItem("armor"),v.buyItem("grenade"),v.buyPerk("ironBody"),v.buyPerk("secondWind"),v.buyPerk("deadeye"),v.buyPerk("swift"),v.buyPerk("scavenger"),v.buyUpgrade("rifle","dmg"),v.buyUpgrade("rifle","mag"),v.buyUpgrade("rifle","reload"),m.steps.push({shop:v.wave,points:v.points,owned:Object.keys(y.weapons.owned).length,perks:v.perks.size}),v.wave>=10){_="victory";return}y.nextWave();return}if(y.state==="over"){let H=document.getElementById("overTitle").textContent;if(!m.victorySeen){m.steps.push({victory:!0,title:H,sub:document.getElementById("overSub").textContent,best:y.getBest("campaign","easy"),wave:v.wave,drops:{...v.pickedUp||{}}}),m.victorySeen=!0,_="endless",y.continueEndless();return}m.steps.push({gameOver:!0,title:H,wave:v.wave,mode:v.mode,overHidden:document.getElementById("gameover").classList.contains("hidden"),best:y.getBest("endless","easy")}),_="restart",y.restart();return}if(y.state==="playing"&&_==="restart"){m.steps.push({restarted:!0,wave:v.wave,hp:p.health,owned:Object.keys(y.weapons.owned),zombies:y.zombies.aliveCount(),points:v.points}),m.drops=v.pickedUp||{},m.switchTest||(m.switchTest={incomplete:!0,phase:A.phase,...A.results}),m.finalState=y.debug.state(),t.textContent=JSON.stringify(m),t.classList.remove("hidden"),document.title="AUTOTEST_DONE";return}if(y.state==="playing"){if(_==="waves"&&O%30===0&&v.inWave,_==="waves"&&O%120===0){let H=(v.wave-1)%w.length;(v.pickedUp||{})[w[H]]||v.spawnDrop(p.x+.5,p.z+.5,w[H])}_==="waves"?(y.input.mouse.left=!0,O%200===199&&y.debug.skipWave()):_==="endless"&&(y.godMode=!1,y.input.mouse.left=!1,T+=1/60,T>25&&y.debug.spawn("runner",4,2,4))}if(y.state==="playing"?ma(1/60):y.input.endFrame(),C>900){m.stopped="timeout",t.textContent=JSON.stringify(m),document.title="AUTOTEST_DONE";return}setTimeout(()=>I(O+1),0)}},B=0,z=()=>{for(let H=0;H<120&&!m.finalState&&!m.stopped;H++,B++)I(B);!m.finalState&&!m.stopped&&setTimeout(z,0)};setTimeout(z,0)});return}let n={errors:[],events:{},maxAlive:0,waves:[]},i=0,r=0,a=[],o=null,l=!1,c=0,h=m=>{n.events[m]=(n.events[m]||0)+1},u=y.player,d=y.input,f=y.weapons,g=y.zombies,x=y.waves;y.debug.start("endless","normal").then(()=>{y.godMode=!0;let m=_=>{if(i+=1/60,y.state==="shop"){let b=[()=>x.canBuyAmmo("smg")&&x.buyAmmo("smg"),()=>x.canBuyAmmo("shotgun")&&x.buyAmmo("shotgun"),()=>x.canBuyAmmo("rifle")&&x.buyAmmo("rifle"),()=>x.canBuyAmmo("magnum")&&x.buyAmmo("magnum"),()=>x.canBuyWeapon("smg")&&x.buyWeapon("smg"),()=>x.canBuyWeapon("shotgun")&&x.buyWeapon("shotgun"),()=>x.canBuyWeapon("rifle")&&x.buyWeapon("rifle"),()=>x.canBuyWeapon("magnum")&&x.buyWeapon("magnum"),()=>x.canBuyItem("grenade")&&x.buyItem("grenade"),()=>x.canBuyItem("heal")&&x.buyItem("heal"),()=>x.canBuyItem("armor")&&x.buyItem("armor"),()=>x.canBuyPerk("fastReload")&&x.buyPerk("fastReload"),()=>x.canBuyPerk("ironBody")&&x.buyPerk("ironBody"),()=>x.canBuyUpgrade("smg","dmg")&&x.buyUpgrade("smg","dmg"),()=>x.canBuyUpgrade("rifle","dmg")&&x.buyUpgrade("rifle","dmg"),()=>x.canBuyWeapon("launcher")&&x.buyWeapon("launcher")];for(let M of b)M();h("shopVisits"),y.nextWave(),c=i;return}if(y.state!=="playing")return;let C=["magnum","rifle","shotgun","smg","pistol"],T=f.ammo[f.cur];if(f.cur!=="pistol"&&T&&T.mag+T.reserve===0){let b=C.find(M=>f.owned[M]&&f.ammo[M].mag+f.ammo[M].reserve>0);b&&(f.switchTo(b),h("weaponSwitch"))}if(_%120===0){let b=y.debug.state();n.maxAlive=Math.max(n.maxAlive,b.alive)}o=null;let A=1e9;for(let b of g.list){if(b.state==="dead"||b.state==="rise")continue;let M=Math.hypot(b.x-u.x,b.z-u.z);M<A&&y.world.los(u.x,u.z,b.x,b.z)&&(A=M,o=b)}if(!l&&x.wave===1&&i>2){let b=y.world.barrels.find(M=>M.alive&&y.world.los(u.x,u.z,M.x,M.z));b&&(o={x:b.x,z:b.z,hy:.5,type:"barrel"})}if(o){let b=o.x-u.x,M=o.z-u.z,I=Math.hypot(b,M),B=Math.atan2(-b,-M),z=u.eyeY,O=Math.atan2((o.hy||1.2)-z,I);u.yaw=B,u.pitch=O,u.recoilP.x=0,u.recoilY.x=0;let H=I<60;d.mouse.left=H&&f.def.mode==="auto",H&&f.def.mode==="semi"&&_%8===0&&(d.mouse.leftPressed=!0),o.type==="barrel"&&H&&_%8===0&&(d.mouse.leftPressed=!0)}else d.mouse.left=!1;let P=0;for(let b of g.list)b.state!=="dead"&&Math.hypot(b.x-u.x,b.z-u.z)<8&&P++;P>=3&&f.grenades>0&&_%180===0?(d.setKey("KeyG",!0),h("grenadeThrows")):d.setKey("KeyG",!1),A<2.2&&_%40===0?(d.setKey("KeyQ",!0),h("knifeSwings")):d.setKey("KeyQ",!1),r-=1/60,r<=0&&(r=vt(.8,1.6),a=["KeyW","KeyA","KeyS","KeyD"].filter(()=>Math.random()<.5),A<5&&(a=["KeyS",Math.random()<.5?"KeyA":"KeyD"]));for(let b of["KeyW","KeyA","KeyS","KeyD"])d.setKey(b,a.includes(b));if(d.setKey("ShiftLeft",A<6),x.wave!==n.waves.length&&n.waves.push({wave:x.wave,at:Math.round(i),kills:y.stats.kills}),_%600===0){let b=0,M=0;for(let I of g.list){if(I.state==="dead")continue;let B=Math.hypot(I.x-u.x,I.z-u.z);y.world.los(u.x,u.z,I.x,I.z)||b++,B>25&&M++}n.stuck||(n.stuck=[]),n.stuck.push([Math.round(i),b,M])}(i>400||x.inWave&&i-c>150&&x.wave>=6)&&(n.stopped="timeout",y.debug.simulate=()=>{})},p=0,v=()=>{p+=1;try{y.debug.simulate(1,m)}catch(_){n.errors.push(String(_&&_.stack||_))}p<400&&y.state!=="over"&&!n.stopped&&n.errors.length<5?setTimeout(v,0):w()},w=()=>{let _=y.debug.state(),C=g.list.filter(T=>T.state!=="dead").map(T=>[T.type,T.state,Math.round(Math.hypot(T.x-u.x,T.z-u.z)),Math.round(T.hp),T.hasLos?1:0,Math.round(T.x),Math.round(T.z)]);e({..._,frames:y.frames||0,simSeconds:Math.round(p),aliveList:C,ammo:Object.fromEntries(Object.keys(f.owned).map(T=>[T,f.ammo[T].mag+f.ammo[T].reserve])),maxAlive:n.maxAlive,events:n.events,wavesLog:n.waves,errors:n.errors,dropsSeen:x.drops.length,perks:[...x.perks],owned:Object.keys(f.owned)})};setTimeout(v,0)})}function bg(s){let t=y.player,e=y.weapons;if(y.godMode=!0,s==="menu"){y.state="menu",y.hud.showOverlay("menu");for(let n=0;n<3;n++)wi();return}if(s==="overview"){y.state="shots",y.hud.showOverlay(null),y.hud.showHud(!1);let n=t.yawObj;n.position.set(0,60,30),n.rotation.y=0,t.pitchObj.position.set(0,0,0),t.pitchObj.rotation.x=-1.1,y.camera.rotation.set(0,0,0),y.camera.position.set(0,0,0),y.camera.fov=80,y.camera.updateProjectionMatrix(),y.world.update(.016,0,0,3),hash.includes("nosky")&&(y.world.sky.visible=!1),hash.includes("noouter")&&(y.world.outer.visible=!1),hash.includes("nofog")&&(y.scene.fog=null),y.debug.spawn("walker",6,3,10),y.debug.spawn("brute",1,4,6),y.zombies.list.forEach(i=>{i.state="chase",i.yOff=0,i.group.position.y=0});for(let i=0;i<3;i++)wi();return}y.debug.start("endless","normal").then(()=>{if(y.godMode=!0,t.x=0,t.z=6,t.yaw=0,t.pitch=-.05,s==="lineup"||s==="action"){let n=["walker","runner","exploder","spitter","brute","screamer","boss"];t.x=0,t.z=8,t.yaw=0,t.pitch=-.04;let i=s==="lineup"?9:5;if(n.forEach((r,a)=>{let o=y.zombies.spawn(r,-i+2*i*a/(n.length-1),-2);o.state="chase",o.yOff=0,o.yaw=0,o.speed=0,o.attackCd=99,o.screamCd=99,o.spitCd=99,o.roarCd=99,o.throwCd=99,o.chargeCd=99}),s==="lineup"){t.pitch=.08,y.debug.simulate(.5,()=>{});for(let r=0;r<3;r++)wi();return}e.give("rifle"),y.debug.simulate(.3,()=>{});for(let r=0;r<5;r++)y.input.mouse.left=!0,y.debug.simulate(.11,()=>{}),y.input.mouse.left=!1;e.fireCd=0,y.input.mouse.left=!0,y.debug.simulate(1/60,()=>{}),y.input.mouse.left=!1;for(let r=0;r<2;r++)y.hud.update(.016),wi();y.freeze=!0;return}if(s==="shop"){y.waves.points=3200,y.waves.wave=3,e.give("smg"),y.openShop(250);return}if(s==="over"){y.stats.kills=87,y.stats.headshots=31,y.stats.shots=420,y.stats.hits=300,y.stats.maxCombo=9,y.stats.time=412,y.stats.bossKills=1,y.waves.wave=7,y.waves.score=9870,y.hud.showGameOver(!1),y.state="over";return}s==="boss"?(y.debug.spawn("boss",1,8,10),y.debug.spawn("brute",2,8,12),y.debug.spawn("walker",4,6,10)):s==="fire"?(e.give("rifle"),y.debug.spawn("walker",3,5,7),y.debug.spawn("runner",2,7,9),y.debug.spawn("spitter",1,8,9),Sg()):(y.debug.spawn("walker",4,6,9),y.debug.spawn("runner",2,8,10),y.debug.spawn("exploder",1,7,8)),y.debug.simulate(1.6,n=>{y.input.mouse.left=!1});for(let n=0;n<3;n++)y.hud.update(.016),wi();y.freeze=!0,document.body.dataset.shot=s})}function Sg(){let s=y.input;s.mouse.left=!0,setTimeout(()=>{s.mouse.left=!1},300)}pg();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
