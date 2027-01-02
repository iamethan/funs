(()=>{var wd=0,Xc=1,Td=2;var jh=1,uc=2,ei=3,bi=0,rn=1,De=2,Ei=0,si=1,wi=2,qc=3,Yc=4,Ad=5,Bi=100,Rd=101,Cd=102,Id=103,Pd=104,Ld=200,Dd=201,Ud=202,Nd=203,za=204,Ga=205,Fd=206,kd=207,Od=208,Hd=209,Bd=210,zd=211,Gd=212,Vd=213,Wd=214,Va=0,Wa=1,Xa=2,_s=3,qa=4,Ya=5,Za=6,$a=7,tu=0,Xd=1,qd=2,Si=0,Yd=1,Zd=2,$d=3,dc=4,Jd=5,Kd=6,Qd=7;var eu=300,Ms=301,Es=302,Ja=303,Ka=304,wo=306,Wi=1e3,zn=1001,Qa=1002,Sn=1003,jd=1004;var Tr=1005;var Gn=1006,oa=1007;var Vi=1008;var Nn=1009,nu=1010,iu=1011,ir=1012,fc=1013,Xi=1014,Vn=1015,hi=1016,pc=1017,mc=1018,Ss=1020,su=35902,ru=1021,ou=1022,Un=1023,au=1024,lu=1025,xs=1026,bs=1027,gc=1028,xc=1029,cu=1030,yc=1031;var vc=1033,Qr=33776,jr=33777,to=33778,eo=33779,ja=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37808,al=37809,ll=37810,cl=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,yl=37820,vl=37821,no=36492,_l=36494,Ml=36495,hu=36283,El=36284,Sl=36285,bl=36286;var io=2300,wl=2301,aa=2302,Zc=2400,$c=2401,Jc=2402;var tf=3200,ef=3201;var uu=0,nf=1,Bn="",Je="srgb",Ls="srgb-linear",To="linear",Ce="srgb";var ts=7680;var Kc=519,sf=512,rf=513,of=514,du=515,af=516,lf=517,cf=518,hf=519,Qc=35044,Ao=35048;var jc="300 es",ii=2e3,so=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,Tl=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function uf(i,t){return(i%t+t)%t}function ca(i,t,e){return(1-e)*i+e*t}function Vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var X=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],A=s[2],b=s[5],S=s[8];return r[0]=o*x+a*y+l*A,r[3]=o*g+a*_+l*b,r[6]=o*m+a*v+l*S,r[1]=c*x+u*y+h*A,r[4]=c*g+u*_+h*b,r[7]=c*m+u*v+h*S,r[2]=d*x+f*y+p*A,r[5]=d*g+f*_+p*b,r[8]=d*m+f*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ha=new re;function fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=ro("canvas");return i.style.display="block",i}var th={};function Ks(i){i in th||(th[i]=!0,console.warn(i))}function ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function pf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Bn?To:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eh=[.64,.33,.3,.6,.15,.06],nh=[.2126,.7152,.0722],ih=[.3127,.329],sh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[Ls]:{primaries:eh,whitePoint:ih,transfer:To,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:nh,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:eh,whitePoint:ih,transfer:Ce,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:nh,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var es,Al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{es===void 0&&(es=ro("canvas")),es.width=t.width,es.height=t.height;let n=es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gf=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ua(s[o].image)):r.push(ua(s[o]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,gn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Gn,o=Vi,a=Un,l=Nn,c=i.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ds(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=eu;gn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,A=(m+1)/2,b=(u+d)/4,S=(h+x)/4,T=(p+g)/4;return _>v&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=S/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let A=Math.sqrt(_),b=Math.atan2(A,m*y);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new D,oh=new Ge,oi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Rr.subVectors(this.max,Ws),ns.subVectors(t.a,Ws),is.subVectors(t.b,Ws),ss.subVectors(t.c,Ws),gi.subVectors(is,ns),xi.subVectors(ss,is),Di.subVectors(ns,ss);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Di.z,Di.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Di.z,0,-Di.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Di.y,Di.x,0];return!fa(e,ns,is,ss,Rr)||(e=[1,0,0,0,1,0,0,0,1],!fa(e,ns,is,ss,Rr))?!1:(Cr.crossVectors(gi,xi),e=[Cr.x,Cr.y,Cr.z],fa(e,ns,is,ss,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,Ar=new oi,ns=new D,is=new D,ss=new D,gi=new D,xi=new D,Di=new D,Ws=new D,Rr=new D,Cr=new D,Ui=new D;function fa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yf=new oi,Xs=new D,pa=new D,qi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(pa)),this.expandByPoint(Xs.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new D,ma=new D,Ir=new D,yi=new D,ga=new D,Pr=new D,xa=new D,Il=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ir),a=yi.dot(this.direction),l=-yi.dot(Ir),c=yi.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ma).addScaledVector(Ir,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),Pr.subVectors(n,t),xa.crossVectors(ga,Pr);let o=this.direction.dot(xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);let l=a*this.direction.dot(Pr.crossVectors(yi,Pr));if(l<0)return null;let c=a*this.direction.dot(ga.cross(yi));if(c<0||l+c>o)return null;let u=-a*yi.dot(xa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,_f)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),vi.crossVectors(n,Mn),vi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),vi.crossVectors(n,Mn)),vi.normalize(),Lr.crossVectors(Mn,vi),s[0]=vi.x,s[4]=Lr.x,s[8]=Mn.x,s[1]=vi.y,s[5]=Lr.y,s[9]=Mn.y,s[2]=vi.z,s[6]=Lr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],A=n[15],b=s[0],S=s[4],T=s[8],M=s[12],E=s[1],I=s[5],P=s[9],U=s[13],N=s[2],k=s[6],O=s[10],j=s[14],G=s[3],ft=s[7],It=s[11],Nt=s[15];return r[0]=o*b+a*E+l*N+c*G,r[4]=o*S+a*I+l*k+c*ft,r[8]=o*T+a*P+l*O+c*It,r[12]=o*M+a*U+l*j+c*Nt,r[1]=u*b+h*E+d*N+f*G,r[5]=u*S+h*I+d*k+f*ft,r[9]=u*T+h*P+d*O+f*It,r[13]=u*M+h*U+d*j+f*Nt,r[2]=p*b+x*E+g*N+m*G,r[6]=p*S+x*I+g*k+m*ft,r[10]=p*T+x*P+g*O+m*It,r[14]=p*M+x*U+g*j+m*Nt,r[3]=y*b+_*E+v*N+A*G,r[7]=y*S+_*I+v*k+A*ft,r[11]=y*T+_*P+v*O+A*It,r[15]=y*M+_*U+v*j+A*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*m+a*d*m,_=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,v=u*x*c-p*h*c+p*a*f-o*x*f-u*a*m+o*h*m,A=p*h*l-u*x*l-p*a*d+o*x*d+u*a*g-o*h*g,b=e*y+n*_+s*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*m-n*d*m)*S,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*S,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*S,t[4]=_*S,t[5]=(u*g*r-p*d*r+p*s*f-e*g*f-u*s*m+e*d*m)*S,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*S,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*S,t[8]=v*S,t[9]=(p*h*r-u*x*r-p*n*f+e*x*f+u*n*m-e*h*m)*S,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*S,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*S,t[12]=A*S,t[13]=(u*x*s-p*h*s+p*n*d-e*x*d-u*n*g+e*h*g)*S,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*S,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,y=l*c,_=l*u,v=l*h,A=n.x,b=n.y,S=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+v)*A,s[2]=(p-_)*A,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(g+y)*b,s[7]=0,s[8]=(p+_)*S,s[9]=(g-y)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),a=rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,u=1/o,h=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ii){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===ii)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===so)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u,p,x;if(a===ii)p=(o+r)*h,x=-2*h;else if(a===so)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new D,Ln=new fe,vf=new D(0,0,0),_f=new D(1,1,1),vi=new D,Lr=new D,Mn=new D,ah=new fe,lh=new Ge,en=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mf=0,ch=new D,os=new Ge,Qn=new fe,Dr=new D,qs=new D,Ef=new D,Sf=new Ge,hh=new D(1,0,0),uh=new D(0,1,0),dh=new D(0,0,1),fh={type:"added"},bf={type:"removed"},as={type:"childadded",child:null},ya={type:"childremoved",child:null},un=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new en,n=new Ge,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new re}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(qs,Dr,this.up):Qn.lookAt(Dr,qs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Qn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bf),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new D(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new D,jn=new D,va=new D,ti=new D,ls=new D,cs=new D,ph=new D,_a=new D,Ma=new D,Ea=new D,Sa=new Ie,ba=new Ie,wa=new Ie,zi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),jn.subVectors(n,e),va.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(jn),l=Dn.dot(va),c=jn.dot(jn),u=jn.dot(va),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sa.setScalar(0),ba.setScalar(0),wa.setScalar(0),Sa.fromBufferAttribute(t,e),ba.fromBufferAttribute(t,n),wa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sa,r.x),o.addScaledVector(ba,r.y),o.addScaledVector(wa,r.z),o}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),jn.subVectors(t,e),Dn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Dn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),_a.subVectors(t,n);let l=ls.dot(_a),c=cs.dot(_a);if(l<=0&&c<=0)return e.copy(n);Ma.subVectors(t,s);let u=ls.dot(Ma),h=cs.dot(Ma);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ls,o);Ea.subVectors(t,r);let f=ls.dot(Ea),p=cs.dot(Ea);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(cs,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return ph.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(ph,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=uf(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ta(o,r,t+1/3),this.g=Ta(o,r,t),this.b=Ta(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ve.fromWorkingColorSpace(sn.copy(this),t),Math.round(Ke(sn.r*255,0,255))*65536+Math.round(Ke(sn.g*255,0,255))*256+Math.round(Ke(sn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Je){ve.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Ur);let n=ca(_i.h,Ur.h,e),s=ca(_i.s,Ur.s,e),r=ca(_i.l,Ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new bt;bt.NAMES=pu;var wf=0,Yi=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ds(),this.name="",this.blending=si,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ga,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wn=class extends Yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new D,Nr=new X,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qc&&(t.usage=this.usage),t}};var co=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ho=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tf=0,Tn=new fe,Aa=new un,hs=new D,En=new oi,Ys=new oi,$e=new D,He=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?ho:co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,Ys.min),En.expandByPoint($e),$e.addVectors(En.max,Ys.max),En.expandByPoint($e)):(En.expandByPoint(Ys.min),En.expandByPoint(Ys.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),$e.add(hs)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new D,l[T]=new D;let c=new D,u=new D,h=new D,d=new X,f=new X,p=new X,x=new D,g=new D;function m(T,M,E){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(I),a[T].add(x),a[M].add(x),a[E].add(x),l[T].add(g),l[M].add(g),l[E].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,M=y.length;T<M;++T){let E=y[T],I=E.start,P=E.count;for(let U=I,N=I+P;U<N;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new D,v=new D,A=new D,b=new D;function S(T){A.fromBufferAttribute(s,T),b.copy(A);let M=a[T];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(b,M);let I=v.dot(l[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,I)}for(let T=0,M=y.length;T<M;++T){let E=y[T],I=E.start,P=E.count;for(let U=I,N=I+P;U<N;U+=3)S(t.getX(U+0)),S(t.getX(U+1)),S(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new pe(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mh=new fe,Ni=new Il,Fr=new qi,gh=new D,kr=new D,Or=new D,Hr=new D,Ra=new D,Br=new D,xh=new D,zr=new D,K=class extends un{constructor(t=new He,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ra.fromBufferAttribute(h,t),o?Br.addScaledVector(Ra,u):Br.addScaledVector(Ra.sub(e),u))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Fr,gh)===null||Ni.origin.distanceToSquared(gh)>(t.far-t.near)**2))&&(mh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,A=_;v<A;v+=3){let b=a.getX(v),S=a.getX(v+1),T=a.getX(v+2);s=Gr(this,m,t,n,c,u,h,b,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Gr(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,A=_;v<A;v+=3){let b=v,S=v+1,T=v+2;s=Gr(this,m,t,n,c,u,h,b,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Gr(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Af(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:i}}function Gr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,kr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Hr);let u=Af(i,t,e,n,kr,Or,Hr,xh);if(u){let h=new D;zi.getBarycoord(xh,kr,Or,Hr,h),s&&(u.uv=zi.getInterpolatedAttribute(s,a,l,c,h,new X)),r&&(u.uv1=zi.getInterpolatedAttribute(r,a,l,c,h,new X)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};zi.getNormal(kr,Or,Hr,d.normal),u.face=d,u.barycoord=h}return u}var Ht=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(h,2));function p(x,g,m,y,_,v,A,b,S,T,M){let E=v/S,I=A/T,P=v/2,U=A/2,N=b/2,k=S+1,O=T+1,j=0,G=0,ft=new D;for(let It=0;It<O;It++){let Nt=It*I-U;for(let Kt=0;Kt<k;Kt++){let de=Kt*E-P;ft[x]=de*y,ft[g]=Nt*_,ft[m]=N,c.push(ft.x,ft.y,ft.z),ft[x]=0,ft[g]=0,ft[m]=b>0?1:-1,u.push(ft.x,ft.y,ft.z),h.push(Kt/S),h.push(1-It/T),j+=1}}for(let It=0;It<T;It++)for(let Nt=0;Nt<S;Nt++){let Kt=d+Nt+k*It,de=d+Nt+k*(It+1),tt=d+(Nt+1)+k*(It+1),ot=d+(Nt+1)+k*It;l.push(Kt,de,ot),l.push(de,tt,ot),G+=6}a.addGroup(f,G,M),f+=G,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Cf={clone:ws,merge:cn},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},uo=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new D,yh=new X,vh=new X,tn=class extends uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,yh,vh),e.subVectors(vh,yh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,ds=1,Pl=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new tn(us,ds,t,e);r.layers=this.layers,this.add(r);let o=new tn(us,ds,t,e);o.layers=this.layers,this.add(o);let a=new tn(us,ds,t,e);a.layers=this.layers,this.add(a);let l=new tn(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new tn(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fo=class extends gn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ll=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ei});r.uniforms.tEquirect.value=e;let o=new K(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Gn),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=new D,Lf=new D,Df=new re,ni=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ca.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Df.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new qi,Vr=new D,sr=class{constructor(t=new ni,e=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,g-f,v-m).normalize(),n[1].setComponents(l+r,d+c,g+f,v+m).normalize(),n[2].setComponents(l+o,d+u,g+p,v+y).normalize(),n[3].setComponents(l-o,d-u,g-p,v-y).normalize(),n[4].setComponents(l-a,d-h,g-x,v-_).normalize(),e===ii)n[5].setComponents(l+a,d+h,g+x,v+_).normalize();else if(e===so)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Uf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Se=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<c;_++){let v=_*h-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),A=y+1+c*(m+1),b=y+1+c*m;f.push(_,v,b),f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,om=`#define TOON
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
}`,am=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Nf,alphahash_pars_fragment:Ff,alphamap_fragment:kf,alphamap_pars_fragment:Of,alphatest_fragment:Hf,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:Gf,batching_pars_vertex:Vf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:Zf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Jf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:jf,color_fragment:tp,color_pars_fragment:ep,color_pars_vertex:np,color_vertex:ip,common:sp,cube_uv_reflection_fragment:rp,defaultnormal_vertex:op,displacementmap_pars_vertex:ap,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:hp,colorspace_fragment:up,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ap,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:vp,fog_fragment:_p,fog_pars_fragment:Mp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Pp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Up,lights_fragment_maps:Np,lights_fragment_end:Fp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Bp,map_fragment:zp,map_pars_fragment:Gp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:Zp,morphnormal_vertex:$p,morphtarget_pars_vertex:Jp,morphtarget_vertex:Kp,normal_fragment_begin:Qp,normal_fragment_maps:jp,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:x0,shadowmap_vertex:y0,shadowmask_pars_fragment:v0,skinbase_vertex:_0,skinning_pars_vertex:M0,skinning_vertex:E0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:U0,background_frag:N0,backgroundCube_vert:F0,backgroundCube_frag:k0,cube_vert:O0,cube_frag:H0,depth_vert:B0,depth_frag:z0,distanceRGBA_vert:G0,distanceRGBA_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:$0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:rm,meshtoon_vert:om,meshtoon_frag:am,points_vert:lm,points_frag:cm,shadow_vert:hm,shadow_frag:um,sprite_vert:dm,sprite_frag:fm},Dt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Hn={basic:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:cn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:cn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:cn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:cn([Dt.points,Dt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:cn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:cn([Dt.common,Dt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:cn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:cn([Dt.sprite,Dt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:cn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:cn([Dt.lights,Dt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Hn.physical={uniforms:cn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Wr={r:0,b:0,g:0},ki=new en,pm=new fe;function mm(i,t,e,n,s,r,o){let a=new bt(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=p(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===wo)?(u===void 0&&(u=new K(new Ht(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ws(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ki.copy(_.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(ki)),u.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ce,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new K(new Se(2,2),new Qe({name:"BackgroundMaterial",uniforms:ws(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Wr,mu(i)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g}}function gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(E,I,P,U,N){let k=!1,O=h(U,P,I);r!==O&&(r=O,c(r.object)),k=f(E,U,P,N),k&&p(E,U,P,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(E,I,P,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,I,P){let U=P.wireframe===!0,N=n[E.id];N===void 0&&(N={},n[E.id]=N);let k=N[I.id];k===void 0&&(k={},N[I.id]=k);let O=k[U];return O===void 0&&(O=d(l()),k[U]=O),O}function d(E){let I=[],P=[],U=[];for(let N=0;N<e;N++)I[N]=0,P[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:E,attributes:{},index:null}}function f(E,I,P,U){let N=r.attributes,k=I.attributes,O=0,j=P.getAttributes();for(let G in j)if(j[G].location>=0){let It=N[G],Nt=k[G];if(Nt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Nt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Nt=E.instanceColor)),It===void 0||It.attribute!==Nt||Nt&&It.data!==Nt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function p(E,I,P,U){let N={},k=I.attributes,O=0,j=P.getAttributes();for(let G in j)if(j[G].location>=0){let It=k[G];It===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(It=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(It=E.instanceColor));let Nt={};Nt.attribute=It,It&&It.data&&(Nt.data=It.data),N[G]=Nt,O++}r.attributes=N,r.attributesNum=O,r.index=U}function x(){let E=r.newAttributes;for(let I=0,P=E.length;I<P;I++)E[I]=0}function g(E){m(E,0)}function m(E,I){let P=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;P[E]=1,U[E]===0&&(i.enableVertexAttribArray(E),U[E]=1),N[E]!==I&&(i.vertexAttribDivisor(E,I),N[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==E[P]&&(i.disableVertexAttribArray(P),I[P]=0)}function _(E,I,P,U,N,k,O){O===!0?i.vertexAttribIPointer(E,I,P,N,k):i.vertexAttribPointer(E,I,P,U,N,k)}function v(E,I,P,U){x();let N=U.attributes,k=P.getAttributes(),O=I.defaultAttributeValues;for(let j in k){let G=k[j];if(G.location>=0){let ft=N[j];if(ft===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor)),ft!==void 0){let It=ft.normalized,Nt=ft.itemSize,Kt=t.get(ft);if(Kt===void 0)continue;let de=Kt.buffer,tt=Kt.type,ot=Kt.bytesPerElement,Tt=tt===i.INT||tt===i.UNSIGNED_INT||ft.gpuType===fc;if(ft.isInterleavedBufferAttribute){let Z=ft.data,st=Z.stride,ht=ft.offset;if(Z.isInstancedInterleavedBuffer){for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt,Z.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,de);for(let lt=0;lt<G.locationSize;lt++)_(G.location+lt,Nt/G.locationSize,tt,It,st*ot,(ht+Nt/G.locationSize*lt)*ot,Tt)}else{if(ft.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z,ft.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Z=0;Z<G.locationSize;Z++)g(G.location+Z);i.bindBuffer(i.ARRAY_BUFFER,de);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,Nt/G.locationSize,tt,It,Nt*ot,Nt/G.locationSize*Z*ot,Tt)}}else if(O!==void 0){let It=O[j];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(G.location,It);break;case 3:i.vertexAttrib3fv(G.location,It);break;case 4:i.vertexAttrib4fv(G.location,It);break;default:i.vertexAttrib1fv(G.location,It)}}}}y()}function A(){T();for(let E in n){let I=n[E];for(let P in I){let U=I[P];for(let N in U)u(U[N].object),delete U[N];delete I[P]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let P in I){let U=I[P];for(let N in U)u(U[N].object),delete U[N];delete I[P]}delete n[E.id]}function S(E){for(let I in n){let P=n[I];if(P[E.id]===void 0)continue;let U=P[E.id];for(let N in U)u(U[N].object),delete U[N];delete P[E.id]}}function T(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function xm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Un&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Nn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Vn&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function vm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ni,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,_,f);for(let A=0;A!==_;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function _m(i){let t=new WeakMap;function e(o,a){return a===Ja?o.mapping=Ms:a===Ka&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ja||a===Ka)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ts=class extends uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,_h=[.125,.215,.35,.446,.526,.582],Gi=20,Ia=new Ts,Mh=new bt,Pa=null,La=0,Da=0,Ua=!1,Hi=(1+Math.sqrt(5))/2,fs=1/Hi,Eh=[new D(-Hi,fs,0),new D(Hi,fs,0),new D(-fs,0,Hi),new D(fs,0,Hi),new D(0,Hi,-fs),new D(0,Hi,fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pa,La,Da),this._renderer.xr.enabled=Ua,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pa=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:hi,format:Un,colorSpace:Ls,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=Em(r,t,e)}return s}_compileMaterial(t){let e=new K(this._lodPlanes[0],t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,n,s){let a=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Mh),u.toneMapping=Si,u.autoClear=!1;let f=new Wn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new K(new Ht,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Mh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Xr(s,y*_,m>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new K(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ia)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Eh[(s-r-1)%Eh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new K(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Gi;g>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);let m=[],y=0;for(let S=0;S<Gi;++S){let T=S/x,M=Math.exp(-T*T/2);m.push(M),S===0?y+=M:S<g&&(y+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let v=this._sizeLods[s],A=3*v*(s>_-ms?s-_+ms:0),b=4*(this._cubeSize-v);Xr(e,A,b,3*v,2*v),l.setRenderTarget(e),l.render(h,Ia)}};function Mm(i){let t=[],e=[],n=[],s=i,r=i-ms+1+_h.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ms?l=_h[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){let S=b%3*2/3-1,T=b>2?0:-1,M=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];y.set(M,x*p*b),_.set(d,g*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let A=new He;A.setAttribute("position",new pe(y,x)),A.setAttribute("uv",new pe(_,g)),A.setAttribute("faceIndex",new pe(v,m)),t.push(A),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Em(i,t,e){let n=new Float32Array(Gi),s=new D(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function bh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wh(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function Sm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ja||l===Ka,u=l===Ms||l===Es;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new As(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new As(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wm(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let A=y[_+0],b=y[_+1],S=y[_+2];d.push(A,b,b,S,S,A)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let A=_+0,b=_+1,S=_+2;d.push(A,b,b,S,S,A)}}else return;let g=new(fu(d)?ho:co)(d,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Tm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rm(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*A*4*h),S=new ao(b,v,A,h);S.type=Vn,S.needsUpdate=!0;let T=_*4;for(let E=0;E<h;E++){let I=g[E],P=m[E],U=y[E],N=v*A*4*E;for(let k=0;k<I.count;k++){let O=k*T;f===!0&&(s.fromBufferAttribute(I,k),b[N+O+0]=s.x,b[N+O+1]=s.y,b[N+O+2]=s.z,b[N+O+3]=0),p===!0&&(s.fromBufferAttribute(P,k),b[N+O+4]=s.x,b[N+O+5]=s.y,b[N+O+6]=s.z,b[N+O+7]=0),x===!0&&(s.fromBufferAttribute(U,k),b[N+O+8]=s.x,b[N+O+9]=s.y,b[N+O+10]=s.z,b[N+O+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:S,size:new X(v,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var po=class extends gn{constructor(t,e,n,s,r,o,a,l,c,u=xs){if(u!==xs&&u!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===xs&&(n=Xi),n===void 0&&u===bs&&(n=Ss),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xu=new gn,Th=new po(1,1),yu=new ao,vu=new Cl,_u=new fo,Ah=[],Rh=[],Ch=new Float32Array(16),Ih=new Float32Array(9),Ph=new Float32Array(4);function Us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Ze(e,n)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),Ze(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Ze(e,n)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=du,r=Th):r=xu,e.setTexture2D(t||r,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yu,s)}function $m(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return km;case 35667:case 35671:return Om;case 35668:case 35672:return Hm;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}function Jm(i,t){i.uniform1fv(this.addr,t)}function Km(i,t){let e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){let e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function jm(i,t){let e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function tg(i,t){let e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eg(i,t){let e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ng(i,t){let e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ig(i,t){i.uniform1iv(this.addr,t)}function sg(i,t){i.uniform2iv(this.addr,t)}function rg(i,t){i.uniform3iv(this.addr,t)}function og(i,t){i.uniform4iv(this.addr,t)}function ag(i,t){i.uniform1uiv(this.addr,t)}function lg(i,t){i.uniform2uiv(this.addr,t)}function cg(i,t){i.uniform3uiv(this.addr,t)}function hg(i,t){i.uniform4uiv(this.addr,t)}function ug(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xu,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vu,r[o])}function fg(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_u,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yu,r[o])}function mg(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return Qm;case 35666:return jm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var Dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}},Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function gg(i,t,e){let n=i.name,s=n.length;for(Na.lastIndex=0;;){let r=Na.exec(n),o=Na.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lh(e,c===void 0?new Dl(a,i,t):new Ul(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Nl(a),Lh(e,h)),e=h}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);gg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xg=37297,yg=0;function vg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uh=new re;function _g(i){ve._getMatrix(Uh,ve.workingColorSpace,i);let t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vg(i.getShaderSource(t),o)}else return s}function Mg(i,t){let e=_g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Eg(i,t){let e;switch(t){case Yd:e="Linear";break;case Zd:e="Reinhard";break;case $d:e="Cineon";break;case dc:e="ACESFilmic";break;case Kd:e="AgX";break;case Qd:e="Neutral";break;case Jd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new D;function Sg(){ve.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qs(i){return i!==""}function Fh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(Ag,Cg)}var Rg=new Map;function Cg(i,t){let e=ae[t];if(e===void 0){let n=Rg.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(i){return i.replace(Ig,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Es:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ug(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:t="ENVMAP_MODE_REFRACTION";break}return t}function Ng(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case Xd:t="ENVMAP_BLENDING_MIX";break;case qd:t="ENVMAP_BLENDING_ADD";break}return t}function Fg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Lg(e),c=Dg(e),u=Ug(e),h=Ng(e),d=Fg(e),f=bg(e),p=wg(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qs).join(`
`),m.length>0&&(m+=`
`)):(g=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ae.tonemapping_pars_fragment:"",e.toneMapping!==Si?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Fl(o),o=Fh(o,e),o=kh(o,e),a=Fl(a),a=Fh(a,e),a=kh(a,e),o=Oh(o),a=Oh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,A=Dh(s,s.VERTEX_SHADER,_),b=Dh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(A).trim(),N=s.getShaderInfoLog(b).trim(),k=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,b);else{let j=Nh(s,A,"vertex"),G=Nh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+j+`
`+G)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||N==="")&&(O=!1);O&&(I.diagnostics={runnable:k,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:m}})}s.deleteShader(A),s.deleteShader(b),T=new vs(s,x),M=Tg(s,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,xg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var Og=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ol(t),e.set(t,n)),n}},Ol=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Hg(i,t,e,n,s,r,o){let a=new lo,l=new kl,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,E,I,P,U){let N=P.fog,k=U.geometry,O=M.isMeshStandardMaterial?P.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),G=j&&j.mapping===wo?j.image.height:null,ft=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let It=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Nt=It!==void 0?It.length:0,Kt=0;k.morphAttributes.position!==void 0&&(Kt=1),k.morphAttributes.normal!==void 0&&(Kt=2),k.morphAttributes.color!==void 0&&(Kt=3);let de,tt,ot,Tt;if(ft){let xe=Hn[ft];de=xe.vertexShader,tt=xe.fragmentShader}else de=M.vertexShader,tt=M.fragmentShader,l.update(M),ot=l.getVertexShaderID(M),Tt=l.getFragmentShaderID(M);let Z=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ht=U.isInstancedMesh===!0,lt=U.isBatchedMesh===!0,_t=!!M.map,W=!!M.matcap,et=!!j,L=!!M.aoMap,At=!!M.lightMap,ut=!!M.bumpMap,St=!!M.normalMap,pt=!!M.displacementMap,Rt=!!M.emissiveMap,xt=!!M.metalnessMap,R=!!M.roughnessMap,w=M.anisotropy>0,z=M.clearcoat>0,$=M.dispersion>0,it=M.iridescence>0,Q=M.sheen>0,wt=M.transmission>0,at=w&&!!M.anisotropyMap,Mt=z&&!!M.clearcoatMap,Jt=z&&!!M.clearcoatNormalMap,rt=z&&!!M.clearcoatRoughnessMap,vt=it&&!!M.iridescenceMap,kt=it&&!!M.iridescenceThicknessMap,Vt=Q&&!!M.sheenColorMap,Pt=Q&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Qt=!!M.specularColorMap,ue=!!M.specularIntensityMap,F=wt&&!!M.transmissionMap,dt=wt&&!!M.thicknessMap,J=!!M.gradientMap,nt=!!M.alphaMap,Ct=M.alphaTest>0,Lt=!!M.alphaHash,te=!!M.extensions,Re=Si;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=i.toneMapping);let _e={shaderID:ft,shaderType:M.type,shaderName:M.name,vertexShader:de,fragmentShader:tt,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:lt,batchingColor:lt&&U._colorsTexture!==null,instancing:ht,instancingColor:ht&&U.instanceColor!==null,instancingMorph:ht&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ls,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:W,envMap:et,envMapMode:et&&j.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:At,bumpMap:ut,normalMap:St,displacementMap:d&&pt,emissiveMap:Rt,normalMapObjectSpace:St&&M.normalMapType===nf,normalMapTangentSpace:St&&M.normalMapType===uu,metalnessMap:xt,roughnessMap:R,anisotropy:w,anisotropyMap:at,clearcoat:z,clearcoatMap:Mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:rt,dispersion:$,iridescence:it,iridescenceMap:vt,iridescenceThicknessMap:kt,sheen:Q,sheenColorMap:Vt,sheenRoughnessMap:Pt,specularMap:jt,specularColorMap:Qt,specularIntensityMap:ue,transmission:wt,transmissionMap:F,thicknessMap:dt,gradientMap:J,opaque:M.transparent===!1&&M.blending===si&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:Ct,alphaHash:Lt,combine:M.combine,mapUv:_t&&x(M.map.channel),aoMapUv:L&&x(M.aoMap.channel),lightMapUv:At&&x(M.lightMap.channel),bumpMapUv:ut&&x(M.bumpMap.channel),normalMapUv:St&&x(M.normalMap.channel),displacementMapUv:pt&&x(M.displacementMap.channel),emissiveMapUv:Rt&&x(M.emissiveMap.channel),metalnessMapUv:xt&&x(M.metalnessMap.channel),roughnessMapUv:R&&x(M.roughnessMap.channel),anisotropyMapUv:at&&x(M.anisotropyMap.channel),clearcoatMapUv:Mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(M.sheenRoughnessMap.channel),specularMapUv:jt&&x(M.specularMap.channel),specularColorMapUv:Qt&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(_t||nt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:st,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Kt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:Rt&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===De,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:te&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&M.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)E.push(I),E.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(E,M),_(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function _(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let E=p[M.type],I;if(E){let P=Hn[E];I=Cf.clone(P.uniforms)}else I=M.uniforms;return I}function A(M,E){let I;for(let P=0,U=u.length;P<U;P++){let N=u[P];if(N.cacheKey===E){I=N,++I.usedTimes;break}}return I===void 0&&(I=new kg(i,E,M,r),u.push(I)),I}function b(M){if(--M.usedTimes===0){let E=u.indexOf(M);u[E]=u[u.length-1],u.pop(),M.destroy()}}function S(M){l.remove(M)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:T}}function Bg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||zg),n.length>1&&n.sort(d||Bh),s.length>1&&s.sort(d||Bh)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new bt};break;case"SpotLight":e={position:new D,direction:new D,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){let t=new Vg,e=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new fe,o=new fe;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,A=0,b=0,S=0;c.sort(qg);for(let M=0,E=c.length;M<E;M++){let I=c[M],P=I.color,U=I.intensity,N=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=P.r*U,h+=P.g*U,d+=P.b*U;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],U);S++}else if(I.isDirectionalLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=I.shadow.matrix,y++}n.directional[f]=O,f++}else if(I.isSpotLight){let O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(P).multiplyScalar(U),O.distance=N,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[x]=O;let j=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,j.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=k,v++}x++}else if(I.isRectAreaLight){let O=t.get(I);O.color.copy(P).multiplyScalar(U),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=O,g++}else if(I.isPointLight){let O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let j=I.shadow,G=e.get(I);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=O,p++}else if(I.isHemisphereLight){let O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(U),O.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==y||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==A||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=S,T.directionalLength=f,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=y,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=A,T.numLightProbes=S,n.version=Xg++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Gh(i){let t=new Yg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Zg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gh(i),t.set(s,[a])):r>=o.length?(a=new Gh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hl=class extends Yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Kg(i,t,e){let n=new sr,s=new X,r=new X,o=new Ie,a=new Hl({depthPacking:ef}),l=new Bl,c={},u=e.maxTextureSize,h={[bi]:rn,[rn]:bi,[De]:De},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:$g,fragmentShader:Jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new K(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let m=this.type;this.render=function(b,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ei),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==ei&&this.type===ei,N=m===ei&&this.type!==ei;for(let k=0,O=b.length;k<O;k++){let j=b[k],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ft=G.getFrameExtents();if(s.multiply(ft),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,G.mapSize.y=r.y)),G.map===null||U===!0||N===!0){let Nt=this.type!==ei?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new hn(s.x,s.y,Nt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let It=G.getViewportCount();for(let Nt=0;Nt<It;Nt++){let Kt=G.getViewport(Nt);o.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),P.viewport(o),G.updateMatrices(j,Nt),n=G.getFrustum(),v(S,T,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&y(G,T),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,E,I)};function y(b,S){let T=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(S,null,T,f,x,null)}function _(b,S,T,M){let E=null,I=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let P=E.uuid,U=S.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let k=N[U];k===void 0&&(k=E.clone(),N[U]=k,S.addEventListener("dispose",A)),E=k}if(E.visible=S.visible,E.wireframe=S.wireframe,M===ei?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:h[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=T}return E}function v(b,S,T,M,E){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let U=t.update(b),N=b.material;if(Array.isArray(N)){let k=U.groups;for(let O=0,j=k.length;O<j;O++){let G=k[O],ft=N[G.materialIndex];if(ft&&ft.visible){let It=_(b,ft,M,E);b.onBeforeShadow(i,b,S,T,U,It,G),i.renderBufferDirect(T,null,U,It,b,G),b.onAfterShadow(i,b,S,T,U,It,G)}}}else if(N.visible){let k=_(b,N,M,E);b.onBeforeShadow(i,b,S,T,U,k,null),i.renderBufferDirect(T,null,U,k,b,null),b.onAfterShadow(i,b,S,T,U,k,null)}}let P=b.children;for(let U=0,N=P.length;U<N;U++)v(P[U],S,T,M,E)}function A(b){b.target.removeEventListener("dispose",A);for(let T in c){let M=c[T],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var Qg={[Va]:Wa,[Xa]:Za,[qa]:$a,[_s]:Ya,[Wa]:Va,[Za]:Xa,[$a]:qa,[Ya]:_s};function jg(i,t){function e(){let F=!1,dt=new Ie,J=null,nt=new Ie(0,0,0,0);return{setMask:function(Ct){J!==Ct&&!F&&(i.colorMask(Ct,Ct,Ct,Ct),J=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Lt,te,Re,_e){_e===!0&&(Ct*=Re,Lt*=Re,te*=Re),dt.set(Ct,Lt,te,Re),nt.equals(dt)===!1&&(i.clearColor(Ct,Lt,te,Re),nt.copy(dt))},reset:function(){F=!1,J=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,J=null,nt=null,Ct=null;return{setReversed:function(Lt){if(dt!==Lt){let te=t.get("EXT_clip_control");dt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let Re=Ct;Ct=null,this.setClear(Re)}dt=Lt},getReversed:function(){return dt},setTest:function(Lt){Lt?Z(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Lt){J!==Lt&&!F&&(i.depthMask(Lt),J=Lt)},setFunc:function(Lt){if(dt&&(Lt=Qg[Lt]),nt!==Lt){switch(Lt){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Ct!==Lt&&(dt&&(Lt=1-Lt),i.clearDepth(Lt),Ct=Lt)},reset:function(){F=!1,J=null,nt=null,Ct=null,dt=!1}}}function s(){let F=!1,dt=null,J=null,nt=null,Ct=null,Lt=null,te=null,Re=null,_e=null;return{setTest:function(xe){F||(xe?Z(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(xe){dt!==xe&&!F&&(i.stencilMask(xe),dt=xe)},setFunc:function(xe,ln,Me){(J!==xe||nt!==ln||Ct!==Me)&&(i.stencilFunc(xe,ln,Me),J=xe,nt=ln,Ct=Me)},setOp:function(xe,ln,Me){(Lt!==xe||te!==ln||Re!==Me)&&(i.stencilOp(xe,ln,Me),Lt=xe,te=ln,Re=Me)},setLocked:function(xe){F=xe},setClear:function(xe){_e!==xe&&(i.clearStencil(xe),_e=xe)},reset:function(){F=!1,dt=null,J=null,nt=null,Ct=null,Lt=null,te=null,Re=null,_e=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,A=null,b=null,S=new bt(0,0,0),T=0,M=!1,E=null,I=null,P=null,U=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=j>=2);let ft=null,It={},Nt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),de=new Ie().fromArray(Nt),tt=new Ie().fromArray(Kt);function ot(F,dt,J,nt){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<J;te++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(dt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Tt={};Tt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(_s),ut(!1),St(Xc),Z(i.CULL_FACE),L(Ei);function Z(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function st(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ht(F,dt){return h[F]!==dt?(i.bindFramebuffer(F,dt),h[F]=dt,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function lt(F,dt){let J=f,nt=!1;if(F){J=d.get(dt),J===void 0&&(J=[],d.set(dt,J));let Ct=F.textures;if(J.length!==Ct.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,te=Ct.length;Lt<te;Lt++)J[Lt]=i.COLOR_ATTACHMENT0+Lt;J.length=Ct.length,nt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,nt=!0);nt&&i.drawBuffers(J)}function _t(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let W={[Bi]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};W[Id]=i.MIN,W[Pd]=i.MAX;let et={[Ld]:i.ZERO,[Dd]:i.ONE,[Ud]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,dt,J,nt,Ct,Lt,te,Re,_e,xe){if(F===Ei){x===!0&&(st(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),F!==Ad){if(F!==g||xe!==M){if((m!==Bi||v!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,v=Bi),xe)switch(F){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,A=null,b=null,S.set(0,0,0),T=0,g=F,M=xe}return}Ct=Ct||dt,Lt=Lt||J,te=te||nt,(dt!==m||Ct!==v)&&(i.blendEquationSeparate(W[dt],W[Ct]),m=dt,v=Ct),(J!==y||nt!==_||Lt!==A||te!==b)&&(i.blendFuncSeparate(et[J],et[nt],et[Lt],et[te]),y=J,_=nt,A=Lt,b=te),(Re.equals(S)===!1||_e!==T)&&(i.blendColor(Re.r,Re.g,Re.b,_e),S.copy(Re),T=_e),g=F,M=!1}function At(F,dt){F.side===De?st(i.CULL_FACE):Z(i.CULL_FACE);let J=F.side===rn;dt&&(J=!J),ut(J),F.blending===si&&F.transparent===!1?L(Ei):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(F){E!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),E=F)}function St(F){F!==wd?(Z(i.CULL_FACE),F!==I&&(F===Xc?i.cullFace(i.BACK):F===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),I=F}function pt(F){F!==P&&(O&&i.lineWidth(F),P=F)}function Rt(F,dt,J){F?(Z(i.POLYGON_OFFSET_FILL),(U!==dt||N!==J)&&(i.polygonOffset(dt,J),U=dt,N=J)):st(i.POLYGON_OFFSET_FILL)}function xt(F){F?Z(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+k-1),ft!==F&&(i.activeTexture(F),ft=F)}function w(F,dt,J){J===void 0&&(ft===null?J=i.TEXTURE0+k-1:J=ft);let nt=It[J];nt===void 0&&(nt={type:void 0,texture:void 0},It[J]=nt),(nt.type!==F||nt.texture!==dt)&&(ft!==J&&(i.activeTexture(J),ft=J),i.bindTexture(F,dt||Tt[F]),nt.type=F,nt.texture=dt)}function z(){let F=It[ft];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){de.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),de.copy(F))}function Pt(F){tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function jt(F,dt){let J=c.get(dt);J===void 0&&(J=new WeakMap,c.set(dt,J));let nt=J.get(F);nt===void 0&&(nt=i.getUniformBlockIndex(dt,F.name),J.set(F,nt))}function Qt(F,dt){let nt=c.get(dt).get(F);l.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,F.__bindingPointIndex),l.set(dt,nt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,It={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,A=null,b=null,S=new bt(0,0,0),T=0,M=!1,E=null,I=null,P=null,U=null,N=null,de.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:st,bindFramebuffer:ht,drawBuffers:lt,useProgram:_t,setBlending:L,setMaterial:At,setFlipSided:ut,setCullFace:St,setLineWidth:pt,setPolygonOffset:Rt,setScissorTest:xt,activeTexture:R,bindTexture:w,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:it,texImage2D:vt,texImage3D:kt,updateUBOMapping:jt,uniformBlockBinding:Qt,texStorage2D:Jt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:wt,compressedTexSubImage2D:at,compressedTexSubImage3D:Mt,scissor:Vt,viewport:Pt,reset:ue}}function Vh(i,t,e,n){let s=tx(n);switch(e){case ru:return i*t;case au:return i*t;case lu:return i*t*2;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case ja:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case no:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hu:case El:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tx(i){switch(i){case Nn:case nu:return{byteLength:1,components:1};case ir:case iu:case hi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Xi:case fc:case Vn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ex(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new X,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return f?new OffscreenCanvas(R,w):ro("canvas")}function x(R,w,z){let $=1,it=xt(R);if((it.width>z||it.height>z)&&($=z/Math.max(it.width,it.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor($*it.width),wt=Math.floor($*it.height);h===void 0&&(h=p(Q,wt));let at=w?p(Q,wt):h;return at.width=Q,at.height=wt,at.getContext("2d").drawImage(R,0,0,Q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+wt+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,z,$,it=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),w===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){let wt=it?To:ve.getTransfer($);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=wt===Ce?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(R,w){let z;return R?w===null||w===Xi||w===Ss?z=i.DEPTH24_STENCIL8:w===Vn?z=i.DEPTH32F_STENCIL8:w===ir&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===Ss?z=i.DEPTH_COMPONENT24:w===Vn?z=i.DEPTH_COMPONENT32F:w===ir&&(z=i.DEPTH_COMPONENT16),z}function A(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function b(R){let w=R.target;w.removeEventListener("dispose",b),T(w),w.isVideoTexture&&u.delete(w)}function S(R){let w=R.target;w.removeEventListener("dispose",S),E(w)}function T(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,$=d.get(z);if($){let it=$[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&M(R),Object.keys($).length===0&&d.delete(z)}n.remove(R)}function M(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let z=R.source,$=d.get(z);delete $[w.__cacheKey],o.memory.textures--}function E(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let it=0;it<w.__webglFramebuffer[$].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[$][it]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=R.textures;for(let $=0,it=z.length;$<it;$++){let Q=n.get(z[$]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(z[$])}n.remove(R)}let I=0;function P(){I=0}function U(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function N(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function k(R,w){let z=n.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(z,R,w);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function O(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){tt(z,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function j(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){tt(z,R,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function G(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){ot(z,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let ft={[Wi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},It={[Sn]:i.NEAREST,[jd]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Nt={[sf]:i.NEVER,[hf]:i.ALWAYS,[rf]:i.LESS,[du]:i.LEQUAL,[of]:i.EQUAL,[cf]:i.GEQUAL,[af]:i.GREATER,[lf]:i.NOTEQUAL};function Kt(R,w){if(w.type===Vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Gn||w.magFilter===oa||w.magFilter===Tr||w.magFilter===Vi||w.minFilter===Gn||w.minFilter===oa||w.minFilter===Tr||w.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ft[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ft[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ft[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,It[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,It[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Sn||w.minFilter!==Tr&&w.minFilter!==Vi||w.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function de(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",b));let $=w.source,it=d.get($);it===void 0&&(it={},d.set($,it));let Q=N(w);if(Q!==R.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),it[Q].usedTimes++;let wt=it[R.__cacheKey];wt!==void 0&&(it[R.__cacheKey].usedTimes--,wt.usedTimes===0&&M(w)),R.__cacheKey=Q,R.__webglTexture=it[Q].texture}return z}function tt(R,w,z){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let it=de(R,w),Q=w.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+z);let wt=n.get(Q);if(Q.version!==wt.__version||it===!0){e.activeTexture(i.TEXTURE0+z);let at=ve.getPrimaries(ve.workingColorSpace),Mt=w.colorSpace===Bn?null:ve.getPrimaries(w.colorSpace),Jt=w.colorSpace===Bn||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let rt=x(w.image,!1,s.maxTextureSize);rt=Rt(w,rt);let vt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),Vt=_(w.internalFormat,vt,kt,w.colorSpace,w.isVideoTexture);Kt($,w);let Pt,jt=w.mipmaps,Qt=w.isVideoTexture!==!0,ue=wt.__version===void 0||it===!0,F=Q.dataReady,dt=A(w,rt);if(w.isDepthTexture)Vt=v(w.format===bs,w.type),ue&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Vt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,rt.width,rt.height,0,vt,kt,null));else if(w.isDataTexture)if(jt.length>0){Qt&&ue&&e.texStorage2D(i.TEXTURE_2D,dt,Vt,jt[0].width,jt[0].height);for(let J=0,nt=jt.length;J<nt;J++)Pt=jt[J],Qt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,vt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,J,Vt,Pt.width,Pt.height,0,vt,kt,Pt.data);w.generateMipmaps=!1}else Qt?(ue&&e.texStorage2D(i.TEXTURE_2D,dt,Vt,rt.width,rt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,kt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,rt.width,rt.height,0,vt,kt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Vt,jt[0].width,jt[0].height,rt.depth);for(let J=0,nt=jt.length;J<nt;J++)if(Pt=jt[J],w.format!==Un)if(vt!==null)if(Qt){if(F)if(w.layerUpdates.size>0){let Ct=Vh(Pt.width,Pt.height,w.format,w.type);for(let Lt of w.layerUpdates){let te=Pt.data.subarray(Lt*Ct/Pt.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Lt,Pt.width,Pt.height,1,vt,te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,rt.depth,vt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Vt,Pt.width,Pt.height,rt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,rt.depth,vt,kt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Vt,Pt.width,Pt.height,rt.depth,0,vt,kt,Pt.data)}else{Qt&&ue&&e.texStorage2D(i.TEXTURE_2D,dt,Vt,jt[0].width,jt[0].height);for(let J=0,nt=jt.length;J<nt;J++)Pt=jt[J],w.format!==Un?vt!==null?Qt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,vt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Vt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Pt.width,Pt.height,vt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,J,Vt,Pt.width,Pt.height,0,vt,kt,Pt.data)}else if(w.isDataArrayTexture)if(Qt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Vt,rt.width,rt.height,rt.depth),F)if(w.layerUpdates.size>0){let J=Vh(rt.width,rt.height,w.format,w.type);for(let nt of w.layerUpdates){let Ct=rt.data.subarray(nt*J/rt.data.BYTES_PER_ELEMENT,(nt+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,vt,kt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,rt.width,rt.height,rt.depth,0,vt,kt,rt.data);else if(w.isData3DTexture)Qt?(ue&&e.texStorage3D(i.TEXTURE_3D,dt,Vt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,rt.width,rt.height,rt.depth,0,vt,kt,rt.data);else if(w.isFramebufferTexture){if(ue)if(Qt)e.texStorage2D(i.TEXTURE_2D,dt,Vt,rt.width,rt.height);else{let J=rt.width,nt=rt.height;for(let Ct=0;Ct<dt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Vt,J,nt,0,vt,kt,null),J>>=1,nt>>=1}}else if(jt.length>0){if(Qt&&ue){let J=xt(jt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Vt,J.width,J.height)}for(let J=0,nt=jt.length;J<nt;J++)Pt=jt[J],Qt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,vt,kt,Pt):e.texImage2D(i.TEXTURE_2D,J,Vt,vt,kt,Pt);w.generateMipmaps=!1}else if(Qt){if(ue){let J=xt(rt);e.texStorage2D(i.TEXTURE_2D,dt,Vt,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,vt,kt,rt);g(w)&&m($),wt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ot(R,w,z){if(w.image.length!==6)return;let $=de(R,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let Q=n.get(it);if(it.version!==Q.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let wt=ve.getPrimaries(ve.workingColorSpace),at=w.colorSpace===Bn?null:ve.getPrimaries(w.colorSpace),Mt=w.colorSpace===Bn||wt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Jt=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let nt=0;nt<6;nt++)!Jt&&!rt?vt[nt]=x(w.image[nt],!0,s.maxCubemapSize):vt[nt]=rt?w.image[nt].image:w.image[nt],vt[nt]=Rt(w,vt[nt]);let kt=vt[0],Vt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),jt=_(w.internalFormat,Vt,Pt,w.colorSpace),Qt=w.isVideoTexture!==!0,ue=Q.__version===void 0||$===!0,F=it.dataReady,dt=A(w,kt);Kt(i.TEXTURE_CUBE_MAP,w);let J;if(Jt){Qt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,jt,kt.width,kt.height);for(let nt=0;nt<6;nt++){J=vt[nt].mipmaps;for(let Ct=0;Ct<J.length;Ct++){let Lt=J[Ct];w.format!==Un?Vt!==null?Qt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Lt.width,Lt.height,Vt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Lt.width,Lt.height,Vt,Pt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,jt,Lt.width,Lt.height,0,Vt,Pt,Lt.data)}}}else{if(J=w.mipmaps,Qt&&ue){J.length>0&&dt++;let nt=xt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,vt[nt].width,vt[nt].height,Vt,Pt,vt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,vt[nt].width,vt[nt].height,0,Vt,Pt,vt[nt].data);for(let Ct=0;Ct<J.length;Ct++){let te=J[Ct].image[nt].image;Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,te.width,te.height,Vt,Pt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,jt,te.width,te.height,0,Vt,Pt,te.data)}}else{Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Vt,Pt,vt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,jt,Vt,Pt,vt[nt]);for(let Ct=0;Ct<J.length;Ct++){let Lt=J[Ct];Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Vt,Pt,Lt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,jt,Vt,Pt,Lt.image[nt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),Q.__version=it.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Tt(R,w,z,$,it,Q){let wt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),Mt=_(z.internalFormat,wt,at,z.colorSpace),Jt=n.get(w),rt=n.get(z);if(rt.__renderTarget=w,!Jt.__hasExternalTextures){let vt=Math.max(1,w.width>>Q),kt=Math.max(1,w.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Mt,vt,kt,w.depth,0,wt,at,null):e.texImage2D(it,Q,Mt,vt,kt,0,wt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,it,rt.__webglTexture,0,ut(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,it,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(R,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let $=w.depthTexture,it=$&&$.isDepthTexture?$.type:null,Q=v(w.stencilBuffer,it),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ut(w);St(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Q,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let $=w.textures;for(let it=0;it<$.length;it++){let Q=$[it],wt=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),Mt=_(Q.internalFormat,wt,at,Q.colorSpace),Jt=ut(w);z&&St(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Mt,w.width,w.height):St(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let it=$.__webglTexture,Q=ut(w);if(w.depthTexture.format===xs)St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===bs)St(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ht(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",it)};$.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");st(w.__webglFramebuffer,R)}else if(z){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),Z(w.__webglDepthbuffer[$],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Z(w.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,w,z){let $=n.get(R);w!==void 0&&Tt($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ht(R)}function _t(R){let w=R.texture,z=n.get(R),$=n.get(w);R.addEventListener("dispose",S);let it=R.textures,Q=R.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)z.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let at=0,Mt=it.length;at<Mt;at++){let Jt=n.get(it[at]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&St(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<it.length;at++){let Mt=it[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let Jt=r.convert(Mt.format,Mt.colorSpace),rt=r.convert(Mt.type),vt=_(Mt.internalFormat,Jt,rt,Mt.colorSpace,R.isXRRenderTarget===!0),kt=ut(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,vt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)Tt(z.__webglFramebuffer[at][Mt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else Tt(z.__webglFramebuffer[at],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let at=0,Mt=it.length;at<Mt;at++){let Jt=it[at],rt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Kt(i.TEXTURE_2D,Jt),Tt(z.__webglFramebuffer,R,Jt,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),g(Jt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),Kt(at,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)Tt(z.__webglFramebuffer[Mt],R,w,i.COLOR_ATTACHMENT0,at,Mt);else Tt(z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,at,0);g(w)&&m(at),e.unbindTexture()}R.depthBuffer&&ht(R)}function W(R){let w=R.textures;for(let z=0,$=w.length;z<$;z++){let it=w[z];if(g(it)){let Q=y(R),wt=n.get(it).__webglTexture;e.bindTexture(Q,wt),m(Q),e.unbindTexture()}}}let et=[],L=[];function At(R){if(R.samples>0){if(St(R)===!1){let w=R.textures,z=R.width,$=R.height,it=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),at=w.length>1;if(at)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Jt=n.get(w[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,it,i.NEAREST),l===!0&&(et.length=0,L.length=0,et.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(et.push(Q),L.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Jt=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function St(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Rt(R,w){let z=R.colorSpace,$=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ls&&z!==Bn&&(ve.getTransfer(z)===Ce?($!==Un||it!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=lt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=St}function nx(i,t){function e(n,s=Bn){let r,o=ve.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Un)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===lu)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===to||n===eo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===_l||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===El||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new Se(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=new Gl,g=e.getContextAttributes(),m=null,y=null,_=[],v=[],A=new X,b=null,S=new tn;S.viewport=new Ie;let T=new tn;T.viewport=new Ie;let M=[S,T],E=new zl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=_[tt];return ot===void 0&&(ot=new js,_[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=_[tt];return ot===void 0&&(ot=new js,_[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=_[tt];return ot===void 0&&(ot=new js,_[tt]=ot),ot.getHandSpace()};function U(tt){let ot=v.indexOf(tt.inputSource);if(ot===-1)return;let Tt=_[ot];Tt!==void 0&&(Tt.update(tt.inputSource,tt.frame,c||o),Tt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let tt=0;tt<_.length;tt++){let ot=v[tt];ot!==null&&(v[tt]=null,_[tt].disconnect(ot))}I=null,P=null,x.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,y=null,de.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,Tt=null,Z=null;g.depth&&(Z=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?bs:xs,Tt=g.stencil?Ss:Xi);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:Un,type:Nn,depthTexture:new po(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(tt){for(let ot=0;ot<tt.removed.length;ot++){let Tt=tt.removed[ot],Z=v.indexOf(Tt);Z>=0&&(v[Z]=null,_[Z].disconnect(Tt))}for(let ot=0;ot<tt.added.length;ot++){let Tt=tt.added[ot],Z=v.indexOf(Tt);if(Z===-1){for(let ht=0;ht<_.length;ht++)if(ht>=v.length){v.push(Tt),Z=ht;break}else if(v[ht]===null){v[ht]=Tt,Z=ht;break}if(Z===-1)break}let st=_[Z];st&&st.connect(Tt)}}let O=new D,j=new D;function G(tt,ot,Tt){O.setFromMatrixPosition(ot.matrixWorld),j.setFromMatrixPosition(Tt.matrixWorld);let Z=O.distanceTo(j),st=ot.projectionMatrix.elements,ht=Tt.projectionMatrix.elements,lt=st[14]/(st[10]-1),_t=st[14]/(st[10]+1),W=(st[9]+1)/st[5],et=(st[9]-1)/st[5],L=(st[8]-1)/st[0],At=(ht[8]+1)/ht[0],ut=lt*L,St=lt*At,pt=Z/(-L+At),Rt=pt*-L;if(ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Rt),tt.translateZ(pt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),st[10]===-1)tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let xt=lt+pt,R=_t+pt,w=ut-Rt,z=St+(Z-Rt),$=W*_t/R*xt,it=et*_t/R*xt;tt.projectionMatrix.makePerspective(w,z,$,it,xt,R),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ft(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ot=tt.near,Tt=tt.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),E.near=T.near=S.near=ot,E.far=T.far=S.far=Tt,(I!==E.near||P!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,P=E.far),S.layers.mask=tt.layers.mask|2,T.layers.mask=tt.layers.mask|4,E.layers.mask=S.layers.mask|T.layers.mask;let Z=tt.parent,st=E.cameras;ft(E,Z);for(let ht=0;ht<st.length;ht++)ft(st[ht],Z);st.length===2?G(E,S,T):E.projectionMatrix.copy(S.projectionMatrix),It(tt,E,Z)};function It(tt,ot,Tt){Tt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(Tt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Tl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let Nt=null;function Kt(tt,ot){if(u=ot.getViewerPose(c||o),p=ot,u!==null){let Tt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Z=!1;Tt.length!==E.cameras.length&&(E.cameras.length=0,Z=!0);for(let ht=0;ht<Tt.length;ht++){let lt=Tt[ht],_t=null;if(f!==null)_t=f.getViewport(lt);else{let et=h.getViewSubImage(d,lt);_t=et.viewport,ht===0&&(t.setRenderTargetTextures(y,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(y))}let W=M[ht];W===void 0&&(W=new tn,W.layers.enable(ht),W.viewport=new Ie,M[ht]=W),W.matrix.fromArray(lt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(lt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(_t.x,_t.y,_t.width,_t.height),ht===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Z===!0&&E.cameras.push(W)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let ht=h.getDepthInformation(Tt[0]);ht&&ht.isValid&&ht.texture&&x.init(t,ht,s.renderState)}}for(let Tt=0;Tt<_.length;Tt++){let Z=v[Tt],st=_[Tt];Z!==null&&st!==void 0&&st.update(Z,ot,c||o)}Nt&&Nt(tt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let de=new gu;de.setAnimationLoop(Kt),this.setAnimationLoop=function(tt){Nt=tt},this.dispose=function(){}}},Oi=new en,ox=new fe;function ax(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,mu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(Oi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(p(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),A=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,S=v.length;b<S;b++){let T=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=T.length;M<E;M++){let I=T[M];if(f(I,b,M,A)===!0){let P=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],N=0;for(let k=0;k<U.length;k++){let O=U[k],j=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+N,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,A){let b=y.value,S=_+"_"+v;if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:A[S]=b.clone(),!0;{let T=A[S];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[S]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function p(y){let _=y.uniforms,v=0,A=16;for(let S=0,T=_.length;S<T;S++){let M=Array.isArray(_[S])?_[S]:[_[S]];for(let E=0,I=M.length;E<I;E++){let P=M[E],U=Array.isArray(P.value)?P.value:[P.value];for(let N=0,k=U.length;N<k;N++){let O=U[N],j=x(O),G=v%A,ft=G%j.boundary,It=G+ft;v+=ft,It!==0&&A-It<j.storage&&(v+=A-It),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=j.storage}}}let b=v%A;return b>0&&(v+=A-b),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var mo=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=Si,this.toneMappingExposure=1;let v=this,A=!1,b=0,S=0,T=null,M=-1,E=null,I=new Ie,P=new Ie,U=null,N=new bt(0),k=0,O=e.width,j=e.height,G=1,ft=null,It=null,Nt=new Ie(0,0,O,j),Kt=new Ie(0,0,O,j),de=!1,tt=new sr,ot=!1,Tt=!1,Z=new fe,st=new fe,ht=new D,lt=new Ie,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function et(){return T===null?G:1}let L=n;function At(C,H){return e.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),L===null){let H="webgl2";if(L=At(H,C),L===null)throw At(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ut,St,pt,Rt,xt,R,w,z,$,it,Q,wt,at,Mt,Jt,rt,vt,kt,Vt,Pt,jt,Qt,ue,F;function dt(){ut=new bm(L),ut.init(),Qt=new nx(L,ut),St=new ym(L,ut,t,Qt),pt=new jg(L,ut),St.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Rt=new Am(L),xt=new Bg,R=new ex(L,ut,pt,xt,St,Qt,Rt),w=new _m(v),z=new Sm(v),$=new Uf(L),ue=new gm(L,$),it=new wm(L,$,Rt,ue),Q=new Cm(L,it,$,Rt),Vt=new Rm(L,St,R),rt=new vm(xt),wt=new Hg(v,w,z,ut,St,ue,rt),at=new ax(v,xt),Mt=new Gg,Jt=new Zg(ut),kt=new mm(v,w,z,pt,Q,f,l),vt=new Kg(v,Q,St),F=new lx(L,Rt,St,pt),Pt=new xm(L,ut,Rt),jt=new Tm(L,ut,Rt),Rt.programs=wt.programs,v.capabilities=St,v.extensions=ut,v.properties=xt,v.renderLists=Mt,v.shadowMap=vt,v.state=pt,v.info=Rt}dt();let J=new Vl(v,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(O,j,!1))},this.getSize=function(C){return C.set(O,j)},this.setSize=function(C,H,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,j=H,e.width=Math.floor(C*G),e.height=Math.floor(H*G),q===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(O*G,j*G).floor()},this.setDrawingBufferSize=function(C,H,q){O=C,j=H,G=q,e.width=Math.floor(C*q),e.height=Math.floor(H*q),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(Nt)},this.setViewport=function(C,H,q,Y){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,H,q,Y),pt.viewport(I.copy(Nt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Kt)},this.setScissor=function(C,H,q,Y){C.isVector4?Kt.set(C.x,C.y,C.z,C.w):Kt.set(C,H,q,Y),pt.scissor(P.copy(Kt).multiplyScalar(G).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(C){pt.setScissorTest(de=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){It=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(C=!0,H=!0,q=!0){let Y=0;if(C){let B=!1;if(T!==null){let Et=T.texture.format;B=Et===vc||Et===yc||Et===xc}if(B){let Et=T.texture.type,Ft=Et===Nn||Et===Xi||Et===ir||Et===Ss||Et===pc||Et===mc,Wt=kt.getClearColor(),Xt=kt.getClearAlpha(),ne=Wt.r,se=Wt.g,qt=Wt.b;Ft?(p[0]=ne,p[1]=se,p[2]=qt,p[3]=Xt,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=ne,x[1]=se,x[2]=qt,x[3]=Xt,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}H&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Mt.dispose(),Jt.dispose(),xt.dispose(),w.dispose(),z.dispose(),Q.dispose(),ue.dispose(),F.dispose(),wt.dispose(),J.dispose(),J.removeEventListener("sessionstart",gt),J.removeEventListener("sessionend",zt),Ot.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Rt.autoReset,H=vt.enabled,q=vt.autoUpdate,Y=vt.needsUpdate,B=vt.type;dt(),Rt.autoReset=C,vt.enabled=H,vt.autoUpdate=q,vt.needsUpdate=Y,vt.type=B}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function te(C){let H=C.target;H.removeEventListener("dispose",te),Re(H)}function Re(C){_e(C),xt.remove(C)}function _e(C){let H=xt.get(C).programs;H!==void 0&&(H.forEach(function(q){wt.releaseProgram(q)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,q,Y,B,Et){H===null&&(H=_t);let Ft=B.isMesh&&B.matrixWorld.determinant()<0,Wt=ra(C,H,q,Y,B);pt.setMaterial(Y,Ft);let Xt=q.index,ne=1;if(Y.wireframe===!0){if(Xt=it.getWireframeAttribute(q),Xt===void 0)return;ne=2}let se=q.drawRange,qt=q.attributes.position,Ee=se.start*ne,Le=(se.start+se.count)*ne;Et!==null&&(Ee=Math.max(Ee,Et.start*ne),Le=Math.min(Le,(Et.start+Et.count)*ne)),Xt!==null?(Ee=Math.max(Ee,0),Le=Math.min(Le,Xt.count)):qt!=null&&(Ee=Math.max(Ee,0),Le=Math.min(Le,qt.count));let Ne=Le-Ee;if(Ne<0||Ne===1/0)return;ue.setup(B,Y,Wt,q,Xt);let pn,Te=Pt;if(Xt!==null&&(pn=$.get(Xt),Te=jt,Te.setIndex(pn)),B.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*et()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(B.isLine){let Yt=Y.linewidth;Yt===void 0&&(Yt=1),pt.setLineWidth(Yt*et()),B.isLineSegments?Te.setMode(L.LINES):B.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else B.isPoints?Te.setMode(L.POINTS):B.isSprite&&Te.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Yt=B._multiDrawStarts,$n=B._multiDrawCounts,Ae=B._multiDrawCount,In=Xt?$.get(Xt).bytesPerElement:1,ji=xt.get(Y).currentProgram.getUniforms();for(let _n=0;_n<Ae;_n++)ji.setValue(L,"_gl_DrawID",_n),Te.render(Yt[_n]/In,$n[_n])}else if(B.isInstancedMesh)Te.renderInstances(Ee,Ne,B.count);else if(q.isInstancedBufferGeometry){let Yt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,$n=Math.min(q.instanceCount,Yt);Te.renderInstances(Ee,Ne,$n)}else Te.render(Ee,Ne)};function xe(C,H,q){C.transparent===!0&&C.side===De&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,kn(C,H,q),C.side=bi,C.needsUpdate=!0,kn(C,H,q),C.side=De):kn(C,H,q)}this.compile=function(C,H,q=null){q===null&&(q=C),m=Jt.get(q),m.init(H),_.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),C!==q&&C.traverseVisible(function(B){B.isLight&&B.layers.test(H.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let Y=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let Et=B.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let Wt=Et[Ft];xe(Wt,q,B),Y.add(Wt)}else xe(Et,q,B),Y.add(Et)}),_.pop(),m=null,Y},this.compileAsync=function(C,H,q=null){let Y=this.compile(C,H,q);return new Promise(B=>{function Et(){if(Y.forEach(function(Ft){xt.get(Ft).currentProgram.isReady()&&Y.delete(Ft)}),Y.size===0){B(C);return}setTimeout(Et,10)}ut.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ln=null;function Me(C){ln&&ln(C)}function gt(){Ot.stop()}function zt(){Ot.start()}let Ot=new gu;Ot.setAnimationLoop(Me),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(C){ln=C,J.setAnimationLoop(C),C===null?Ot.stop():Ot.start()},J.addEventListener("sessionstart",gt),J.addEventListener("sessionend",zt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,T),m=Jt.get(C,_.length),m.init(H),_.push(m),st.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),tt.setFromProjectionMatrix(st),Tt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,Tt),g=Mt.get(C,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){let Et=v.xr.getDepthSensingMesh();Et!==null&&$t(Et,H,-1/0,v.sortObjects)}$t(C,H,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ft,It),W=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,W&&kt.addToRenderList(g,C),this.info.render.frame++,ot===!0&&rt.beginShadows();let q=m.state.shadowsArray;vt.render(q,C,H),ot===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,B=g.transmissive;if(m.setupLights(),H.isArrayCamera){let Et=H.cameras;if(B.length>0)for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++){let Xt=Et[Ft];ce(Y,B,C,Xt)}W&&kt.render(C);for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++){let Xt=Et[Ft];le(g,C,Xt,Xt.viewport)}}else B.length>0&&ce(Y,B,C,H),W&&kt.render(C),le(g,C,H);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,H),ue.resetDefaultState(),M=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],ot===!0&&rt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function $t(C,H,q,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){Y&&lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(st);let Ft=Q.update(C),Wt=C.material;Wt.visible&&g.push(C,Ft,Wt,q,lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){let Ft=Q.update(C),Wt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),lt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),lt.copy(Ft.boundingSphere.center)),lt.applyMatrix4(C.matrixWorld).applyMatrix4(st)),Array.isArray(Wt)){let Xt=Ft.groups;for(let ne=0,se=Xt.length;ne<se;ne++){let qt=Xt[ne],Ee=Wt[qt.materialIndex];Ee&&Ee.visible&&g.push(C,Ft,Ee,q,lt.z,qt)}}else Wt.visible&&g.push(C,Ft,Wt,q,lt.z,null)}}let Et=C.children;for(let Ft=0,Wt=Et.length;Ft<Wt;Ft++)$t(Et[Ft],H,q,Y)}function le(C,H,q,Y){let B=C.opaque,Et=C.transmissive,Ft=C.transparent;m.setupLightsView(q),ot===!0&&rt.setGlobalState(v.clippingPlanes,q),Y&&pt.viewport(I.copy(Y)),B.length>0&&ye(B,H,q),Et.length>0&&ye(Et,H,q),Ft.length>0&&ye(Ft,H,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ce(C,H,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new hn(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?hi:Nn,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let Et=m.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||I;Et.setSize(Ft.z,Ft.w);let Wt=v.getRenderTarget();v.setRenderTarget(Et),v.getClearColor(N),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),W&&kt.render(q);let Xt=v.toneMapping;v.toneMapping=Si;let ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ot===!0&&rt.setGlobalState(v.clippingPlanes,Y),ye(C,q,Y),R.updateMultisampleRenderTarget(Et),R.updateRenderTargetMipmap(Et),ut.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let qt=0,Ee=H.length;qt<Ee;qt++){let Le=H[qt],Ne=Le.object,pn=Le.geometry,Te=Le.material,Yt=Le.group;if(Te.side===De&&Ne.layers.test(Y.layers)){let $n=Te.side;Te.side=rn,Te.needsUpdate=!0,ze(Ne,q,Y,pn,Te,Yt),Te.side=$n,Te.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(Et),R.updateRenderTargetMipmap(Et))}v.setRenderTarget(Wt),v.setClearColor(N,k),ne!==void 0&&(Y.viewport=ne),v.toneMapping=Xt}function ye(C,H,q){let Y=H.isScene===!0?H.overrideMaterial:null;for(let B=0,Et=C.length;B<Et;B++){let Ft=C[B],Wt=Ft.object,Xt=Ft.geometry,ne=Y===null?Ft.material:Y,se=Ft.group;Wt.layers.test(q.layers)&&ze(Wt,H,q,Xt,ne,se)}}function ze(C,H,q,Y,B,Et){C.onBeforeRender(v,H,q,Y,B,Et),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(v,H,q,Y,C,Et),B.transparent===!0&&B.side===De&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,v.renderBufferDirect(q,H,Y,B,C,Et),B.side=bi,B.needsUpdate=!0,v.renderBufferDirect(q,H,Y,B,C,Et),B.side=De):v.renderBufferDirect(q,H,Y,B,C,Et),C.onAfterRender(v,H,q,Y,B,Et)}function kn(C,H,q){H.isScene!==!0&&(H=_t);let Y=xt.get(C),B=m.state.lights,Et=m.state.shadowsArray,Ft=B.state.version,Wt=wt.getParameters(C,B.state,Et,H,q),Xt=wt.getProgramCacheKey(Wt),ne=Y.programs;Y.environment=C.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(C.isMeshStandardMaterial?z:w).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",te),ne=new Map,Y.programs=ne);let se=ne.get(Xt);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===Ft)return wr(C,Wt),se}else Wt.uniforms=wt.getUniforms(C),C.onBeforeCompile(Wt,v),se=wt.acquireProgram(Wt,Xt),ne.set(Xt,se),Y.uniforms=Wt.uniforms;let qt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qt.clippingPlanes=rt.uniform),wr(C,Wt),Y.needsLights=bd(C),Y.lightsStateVersion=Ft,Y.needsLights&&(qt.ambientLightColor.value=B.state.ambient,qt.lightProbe.value=B.state.probe,qt.directionalLights.value=B.state.directional,qt.directionalLightShadows.value=B.state.directionalShadow,qt.spotLights.value=B.state.spot,qt.spotLightShadows.value=B.state.spotShadow,qt.rectAreaLights.value=B.state.rectArea,qt.ltc_1.value=B.state.rectAreaLTC1,qt.ltc_2.value=B.state.rectAreaLTC2,qt.pointLights.value=B.state.point,qt.pointLightShadows.value=B.state.pointShadow,qt.hemisphereLights.value=B.state.hemi,qt.directionalShadowMap.value=B.state.directionalShadowMap,qt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,qt.spotShadowMap.value=B.state.spotShadowMap,qt.spotLightMatrix.value=B.state.spotLightMatrix,qt.spotLightMap.value=B.state.spotLightMap,qt.pointShadowMap.value=B.state.pointShadowMap,qt.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=se,Y.uniformsList=null,se}function fi(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=vs.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function wr(C,H){let q=xt.get(C);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function ra(C,H,q,Y,B){H.isScene!==!0&&(H=_t),R.resetTextureUnits();let Et=H.fog,Ft=Y.isMeshStandardMaterial?H.environment:null,Wt=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ls,Xt=(Y.isMeshStandardMaterial?z:w).get(Y.envMap||Ft),ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qt=!!q.morphAttributes.position,Ee=!!q.morphAttributes.normal,Le=!!q.morphAttributes.color,Ne=Si;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let pn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=pn!==void 0?pn.length:0,Yt=xt.get(Y),$n=m.state.lights;if(ot===!0&&(Tt===!0||C!==E)){let wn=C===E&&Y.id===M;rt.setState(Y,C,wn)}let Ae=!1;Y.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==$n.state.version||Yt.outputColorSpace!==Wt||B.isBatchedMesh&&Yt.batching===!1||!B.isBatchedMesh&&Yt.batching===!0||B.isBatchedMesh&&Yt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Yt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Yt.instancing===!1||!B.isInstancedMesh&&Yt.instancing===!0||B.isSkinnedMesh&&Yt.skinning===!1||!B.isSkinnedMesh&&Yt.skinning===!0||B.isInstancedMesh&&Yt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Yt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Yt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Yt.instancingMorph===!1&&B.morphTexture!==null||Yt.envMap!==Xt||Y.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==rt.numPlanes||Yt.numIntersection!==rt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==se||Yt.morphTargets!==qt||Yt.morphNormals!==Ee||Yt.morphColors!==Le||Yt.toneMapping!==Ne||Yt.morphTargetsCount!==Te)&&(Ae=!0):(Ae=!0,Yt.__version=Y.version);let In=Yt.currentProgram;Ae===!0&&(In=kn(Y,H,B));let ji=!1,_n=!1,zs=!1,Fe=In.getUniforms(),On=Yt.uniforms;if(pt.useProgram(In.program)&&(ji=!0,_n=!0,zs=!0),Y.id!==M&&(M=Y.id,_n=!0),ji||E!==C){pt.buffers.depth.getReversed()?(Z.copy(C.projectionMatrix),pf(Z),mf(Z),Fe.setValue(L,"projectionMatrix",Z)):Fe.setValue(L,"projectionMatrix",C.projectionMatrix),Fe.setValue(L,"viewMatrix",C.matrixWorldInverse);let pi=Fe.map.cameraPosition;pi!==void 0&&pi.setValue(L,ht.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&Fe.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Fe.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,_n=!0,zs=!0)}if(B.isSkinnedMesh){Fe.setOptional(L,B,"bindMatrix"),Fe.setOptional(L,B,"bindMatrixInverse");let wn=B.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Fe.setValue(L,"boneTexture",wn.boneTexture,R))}B.isBatchedMesh&&(Fe.setOptional(L,B,"batchingTexture"),Fe.setValue(L,"batchingTexture",B._matricesTexture,R),Fe.setOptional(L,B,"batchingIdTexture"),Fe.setValue(L,"batchingIdTexture",B._indirectTexture,R),Fe.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Fe.setValue(L,"batchingColorTexture",B._colorsTexture,R));let Gs=q.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Vt.update(B,q,In),(_n||Yt.receiveShadow!==B.receiveShadow)&&(Yt.receiveShadow=B.receiveShadow,Fe.setValue(L,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(On.envMap.value=Xt,On.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(On.envMapIntensity.value=H.environmentIntensity),_n&&(Fe.setValue(L,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&Sd(On,zs),Et&&Y.fog===!0&&at.refreshFogUniforms(On,Et),at.refreshMaterialUniforms(On,Y,G,j,m.state.transmissionRenderTarget[C.id]),vs.upload(L,fi(Yt),On,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vs.upload(L,fi(Yt),On,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Fe.setValue(L,"center",B.center),Fe.setValue(L,"modelViewMatrix",B.modelViewMatrix),Fe.setValue(L,"normalMatrix",B.normalMatrix),Fe.setValue(L,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let wn=Y.uniformsGroups;for(let pi=0,mi=wn.length;pi<mi;pi++){let Wc=wn[pi];F.update(Wc,In),F.bind(Wc,In)}}return In}function Sd(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function bd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,q){xt.get(C.texture).__webglTexture=H,xt.get(C.depthTexture).__webglTexture=q;let Y=xt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){let q=xt.get(C);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,q=0){T=C,b=H,S=q;let Y=!0,B=null,Et=!1,Ft=!1;if(C){let Xt=xt.get(C);if(Xt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Xt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(Xt.__hasExternalTextures)R.rebindTextures(C,xt.get(C.texture).__webglTexture,xt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qt=C.depthTexture;if(Xt.__boundDepthTexture!==qt){if(qt!==null&&xt.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ft=!0);let se=xt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(se[H])?B=se[H][q]:B=se[H],Et=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?B=xt.get(C).__webglMultisampledFramebuffer:Array.isArray(se)?B=se[q]:B=se,I.copy(C.viewport),P.copy(C.scissor),U=C.scissorTest}else I.copy(Nt).multiplyScalar(G).floor(),P.copy(Kt).multiplyScalar(G).floor(),U=de;if(pt.bindFramebuffer(L.FRAMEBUFFER,B)&&Y&&pt.drawBuffers(C,B),pt.viewport(I),pt.scissor(P),pt.setScissorTest(U),Et){let Xt=xt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Xt.__webglTexture,q)}else if(Ft){let Xt=xt.get(C.texture),ne=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,q||0,ne)}M=-1},this.readRenderTargetPixels=function(C,H,q,Y,B,Et,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt){pt.bindFramebuffer(L.FRAMEBUFFER,Wt);try{let Xt=C.texture,ne=Xt.format,se=Xt.type;if(!St.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&q>=0&&q<=C.height-B&&L.readPixels(H,q,Y,B,Qt.convert(ne),Qt.convert(se),Et)}finally{let Xt=T!==null?xt.get(T).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,H,q,Y,B,Et,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt){let Xt=C.texture,ne=Xt.format,se=Xt.type;if(!St.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-Y&&q>=0&&q<=C.height-B){pt.bindFramebuffer(L.FRAMEBUFFER,Wt);let qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.bufferData(L.PIXEL_PACK_BUFFER,Et.byteLength,L.STREAM_READ),L.readPixels(H,q,Y,B,Qt.convert(ne),Qt.convert(se),0);let Ee=T!==null?xt.get(T).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Ee);let Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ff(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Et),L.deleteBuffer(qt),L.deleteSync(Le),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,q=0){C.isTexture!==!0&&(Ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-q),B=Math.floor(C.image.width*Y),Et=Math.floor(C.image.height*Y),Ft=H!==null?H.x:0,Wt=H!==null?H.y:0;R.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ft,Wt,B,Et),pt.unbindTexture()},this.copyTextureToTexture=function(C,H,q=null,Y=null,B=0){C.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],H=arguments[2],B=arguments[3]||0,q=null);let Et,Ft,Wt,Xt,ne,se,qt,Ee,Le,Ne=C.isCompressedTexture?C.mipmaps[B]:C.image;q!==null?(Et=q.max.x-q.min.x,Ft=q.max.y-q.min.y,Wt=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,ne=q.min.y,se=q.isBox3?q.min.z:0):(Et=Ne.width,Ft=Ne.height,Wt=Ne.depth||1,Xt=0,ne=0,se=0),Y!==null?(qt=Y.x,Ee=Y.y,Le=Y.z):(qt=0,Ee=0,Le=0);let pn=Qt.convert(H.format),Te=Qt.convert(H.type),Yt;H.isData3DTexture?(R.setTexture3D(H,0),Yt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Yt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let $n=L.getParameter(L.UNPACK_ROW_LENGTH),Ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),In=L.getParameter(L.UNPACK_SKIP_PIXELS),ji=L.getParameter(L.UNPACK_SKIP_ROWS),_n=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ne.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ne.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,se);let zs=C.isDataArrayTexture||C.isData3DTexture,Fe=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let On=xt.get(C),Gs=xt.get(H),wn=xt.get(On.__renderTarget),pi=xt.get(Gs.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,wn.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Wt;mi++)zs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(C).__webglTexture,B,se+mi),C.isDepthTexture?(Fe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(H).__webglTexture,B,Le+mi),L.blitFramebuffer(Xt,ne,Et,Ft,qt,Ee,Et,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST)):Fe?L.copyTexSubImage3D(Yt,B,qt,Ee,Le+mi,Xt,ne,Et,Ft):L.copyTexSubImage2D(Yt,B,qt,Ee,Le+mi,Xt,ne,Et,Ft);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fe?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Yt,B,qt,Ee,Le,Et,Ft,Wt,pn,Te,Ne.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Yt,B,qt,Ee,Le,Et,Ft,Wt,pn,Ne.data):L.texSubImage3D(Yt,B,qt,Ee,Le,Et,Ft,Wt,pn,Te,Ne):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,qt,Ee,Et,Ft,pn,Te,Ne.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,qt,Ee,Ne.width,Ne.height,pn,Ne.data):L.texSubImage2D(L.TEXTURE_2D,B,qt,Ee,Et,Ft,pn,Te,Ne);L.pixelStorei(L.UNPACK_ROW_LENGTH,$n),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,In),L.pixelStorei(L.UNPACK_SKIP_ROWS,ji),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_n),B===0&&H.generateMipmaps&&L.generateMipmap(Yt),pt.unbindTexture()},this.copyTextureToTexture3D=function(C,H,q=null,Y=null,B=0){return C.isTexture!==!0&&(Ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],H=arguments[3],B=arguments[4]||0),Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,q,Y,B)},this.initRenderTarget=function(C){xt.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}},go=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ai=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rr=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,u=Sn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new fe,Wh=new fe,Yr=[],Xh=new oi,cx=new fe,Zs=new K,$s=new qi,Xe=class extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Xh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),$s.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Wh.multiplyMatrices(n,ps),Zs.matrixWorld=Wh,Zs.raycast(t,Yr);for(let o=0,a=Yr.length;o<a;o++){let l=Yr[o];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,gc,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rs=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new X:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new fe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},or=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new X){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zr=new D,Fa=new Mc,ka=new Mc,Oa=new Mc,ar=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),c=Zr);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Fa.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),ka.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Oa.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ka.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Oa.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Fa.calc(l),ka.calc(l),Oa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function hx(i,t){let e=1-i;return e*e*t}function ux(i,t){return 2*(1-i)*i*t}function dx(i,t){return i*i*t}function tr(i,t,e,n){return hx(i,t)+ux(i,e)+dx(i,n)}function fx(i,t){let e=1-i;return e*e*e*t}function px(i,t){let e=1-i;return 3*e*e*i*t}function mx(i,t){return 3*(1-i)*i*i*t}function gx(i,t){return i*i*i*t}function er(i,t,e,n,s){return fx(i,t)+px(i,e)+mx(i,n)+gx(i,s)}var xo=class extends An{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends An{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends An{constructor(t=new X,e=new X){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends An{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends An{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends An{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new X){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(qh(a,l.x,c.x,u.x,h.x),qh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:ar,CubicBezierCurve:xo,CubicBezierCurve3:Xl,EllipseCurve:or,LineCurve:yo,LineCurve3:ql,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Yl,SplineCurve:_o}),$l=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}},Cs=class extends $l{constructor(t){super(),this.type="Path",this.currentPoint=new X,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new X(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new X(t,e),new X(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xo(this.currentPoint.clone(),new X(t,e),new X(n,s),new X(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class i extends He{constructor(t=[new X(0,-.5),new X(.5,0),new X(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new D,d=new X,f=new D,p=new D,x=new D,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),A=Math.cos(_);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*A,o.push(h.x,h.y,h.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let S=l[3*b+0]*v,T=l[3*b+1],M=l[3*b+0]*A;c.push(S,T,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,A=v,b=v+t.length,S=v+t.length+1,T=v+1;r.push(A,b,T),r.push(S,T,b)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Rn=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,u=new X;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bt=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(d,3)),this.setAttribute("uv",new we(f,2));function y(){let v=new D,A=new D,b=0,S=(e-t)/n;for(let T=0;T<=r;T++){let M=[],E=T/r,I=E*(e-t)+t;for(let P=0;P<=s;P++){let U=P/s,N=U*l+a,k=Math.sin(N),O=Math.cos(N);A.x=I*k,A.y=-E*n+g,A.z=I*O,h.push(A.x,A.y,A.z),v.set(k,S,O).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-E),M.push(p++)}x.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let E=x[M][T],I=x[M+1][T],P=x[M+1][T+1],U=x[M][T+1];(t>0||M!==0)&&(u.push(E,I,U),b+=3),(e>0||M!==r-1)&&(u.push(I,P,U),b+=3)}c.addGroup(m,b,0),m+=b}function _(v){let A=p,b=new X,S=new D,T=0,M=v===!0?t:e,E=v===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let I=p;for(let P=0;P<=s;P++){let N=P/s*l+a,k=Math.cos(N),O=Math.sin(N);S.x=M*O,S.y=g*E,S.z=M*k,h.push(S.x,S.y,S.z),d.push(0,E,0),b.x=k*.5+.5,b.y=O*.5*E+.5,f.push(b.x,b.y),p++}for(let P=0;P<s;P++){let U=A+P,N=I+P;v===!0?u.push(N,N+1,U):u.push(N+1,N,U),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class i extends Bt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jl=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new D,v=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],v),f(e[b+2],A),l(_,v,A,y)}function l(y,_,v,A){let b=A+1,S=[];for(let T=0;T<=b;T++){S[T]=[];let M=y.clone().lerp(v,T/b),E=_.clone().lerp(v,T/b),I=b-T;for(let P=0;P<=I;P++)P===0&&T===b?S[T][P]=M:S[T][P]=M.clone().lerp(E,P/I)}for(let T=0;T<b;T++)for(let M=0;M<2*(b-T)-1;M++){let E=Math.floor(M/2);M%2===0?(d(S[T][E+1]),d(S[T+1][E]),d(S[T][E])):(d(S[T][E+1]),d(S[T+1][E+1]),d(S[T+1][E]))}}function c(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(v,1-A)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],A=o[y+4],b=Math.max(_,v,A),S=Math.min(_,v,A);b>.9&&S<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new D,_=new D,v=new D,A=new D,b=new X,S=new X,T=new X;for(let M=0,E=0;M<r.length;M+=9,E+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),b.set(o[E+0],o[E+1]),S.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),A.copy(y).add(_).add(v).divideScalar(3);let I=g(A);x(b,E+0,y,I),x(S,E+2,_,I),x(T,E+4,v,I)}}function x(y,_,v,A){A<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var li=class extends Cs{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}},xx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=Ex(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let p=e;p<s;p+=e)h=i[p],d=i[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return lr(r,o,e,a,l,f,0),o}};function Mu(i,t,e,n,s){let r,o;if(s===Dx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Yh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Yh(r,i[r],i[r+1],o);return o&&Co(o,o.next)&&(hr(o),o=o.next),o}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||Oe(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ax(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?vx(i,n,s,r):yx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),hr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_x(Zi(i),t,e),lr(i,t,e,n,s,r,2)):o===2&&Mx(i,t,e,n,s,r):lr(Zi(i),t,e,n,s,r,1);break}}}function yx(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&gs(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=u<h?u<d?u:d:h<d?h:d,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,m=Kl(f,p,t,e,n),y=Kl(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&gs(a,u,l,h,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&gs(a,u,l,h,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&gs(a,u,l,h,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&gs(a,u,l,h,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _x(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Co(s,r)&&Eu(s,n,n.next,r)&&cr(s,r)&&cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),hr(n),hr(n.next),n=i=r),n=n.next}while(n!==i);return Zi(n)}function Mx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ix(o,a)){let l=Su(o,a);o=Zi(o,o.next),l=Zi(l,l.next),lr(o,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ex(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Mu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Cx(c));for(s.sort(Sx),r=0;r<s.length;r++)e=bx(s[r],e);return e}function Sx(i,t){return i.x-t.x}function bx(i,t){let e=wx(i,t);if(!e)return t;let n=Su(e,i);return Zi(n,n.next),Zi(e,e.next)}function wx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&gs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),cr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Tx(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function Tx(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Ax(i,t,e,n){let s=i;do s.z===0&&(s.z=Kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rx(s)}function Rx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ix(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Px(i,t)&&(cr(i,t)&&cr(t,i)&&Lx(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Co(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function Eu(i,t,e,n){let s=Jr(Oe(i,t,e)),r=Jr(Oe(i,t,n)),o=Jr(Oe(e,n,i)),a=Jr(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||o===0&&$r(e,i,n)||a===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jr(i){return i>0?1:i<0?-1:0}function Px(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Lx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Su(i,t){let e=new Ql(i.i,i.x,i.y),n=new Ql(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yh(i,t,e,n){let s=new Ql(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ql(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zh(t),$h(n,t);let o=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$h(n,e[l]);let a=xx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ri=class i extends He{constructor(t=new li([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ux,_,v=!1,A,b,S,T;m&&(_=m.getSpacedPoints(u),v=!0,d=!1,A=m.computeFrenetFrames(u,!1),b=new D,S=new D,T=new D),d||(g=0,f=0,p=0,x=0);let M=a.extractPoints(c),E=M.shape,I=M.holes;if(!nr.isClockWise(E)){E=E.reverse();for(let W=0,et=I.length;W<et;W++){let L=I[W];nr.isClockWise(L)&&(I[W]=L.reverse())}}let U=nr.triangulateShape(E,I),N=E;for(let W=0,et=I.length;W<et;W++){let L=I[W];E=E.concat(L)}function k(W,et,L){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(et,L)}let O=E.length,j=U.length;function G(W,et,L){let At,ut,St,pt=W.x-et.x,Rt=W.y-et.y,xt=L.x-W.x,R=L.y-W.y,w=pt*pt+Rt*Rt,z=pt*R-Rt*xt;if(Math.abs(z)>Number.EPSILON){let $=Math.sqrt(w),it=Math.sqrt(xt*xt+R*R),Q=et.x-Rt/$,wt=et.y+pt/$,at=L.x-R/it,Mt=L.y+xt/it,Jt=((at-Q)*R-(Mt-wt)*xt)/(pt*R-Rt*xt);At=Q+pt*Jt-W.x,ut=wt+Rt*Jt-W.y;let rt=At*At+ut*ut;if(rt<=2)return new X(At,ut);St=Math.sqrt(rt/2)}else{let $=!1;pt>Number.EPSILON?xt>Number.EPSILON&&($=!0):pt<-Number.EPSILON?xt<-Number.EPSILON&&($=!0):Math.sign(Rt)===Math.sign(R)&&($=!0),$?(At=-Rt,ut=pt,St=Math.sqrt(w)):(At=pt,ut=Rt,St=Math.sqrt(w/2))}return new X(At/St,ut/St)}let ft=[];for(let W=0,et=N.length,L=et-1,At=W+1;W<et;W++,L++,At++)L===et&&(L=0),At===et&&(At=0),ft[W]=G(N[W],N[L],N[At]);let It=[],Nt,Kt=ft.concat();for(let W=0,et=I.length;W<et;W++){let L=I[W];Nt=[];for(let At=0,ut=L.length,St=ut-1,pt=At+1;At<ut;At++,St++,pt++)St===ut&&(St=0),pt===ut&&(pt=0),Nt[At]=G(L[At],L[St],L[pt]);It.push(Nt),Kt=Kt.concat(Nt)}for(let W=0;W<g;W++){let et=W/g,L=f*Math.cos(et*Math.PI/2),At=p*Math.sin(et*Math.PI/2)+x;for(let ut=0,St=N.length;ut<St;ut++){let pt=k(N[ut],ft[ut],At);Z(pt.x,pt.y,-L)}for(let ut=0,St=I.length;ut<St;ut++){let pt=I[ut];Nt=It[ut];for(let Rt=0,xt=pt.length;Rt<xt;Rt++){let R=k(pt[Rt],Nt[Rt],At);Z(R.x,R.y,-L)}}}let de=p+x;for(let W=0;W<O;W++){let et=d?k(E[W],Kt[W],de):E[W];v?(S.copy(A.normals[0]).multiplyScalar(et.x),b.copy(A.binormals[0]).multiplyScalar(et.y),T.copy(_[0]).add(S).add(b),Z(T.x,T.y,T.z)):Z(et.x,et.y,0)}for(let W=1;W<=u;W++)for(let et=0;et<O;et++){let L=d?k(E[et],Kt[et],de):E[et];v?(S.copy(A.normals[W]).multiplyScalar(L.x),b.copy(A.binormals[W]).multiplyScalar(L.y),T.copy(_[W]).add(S).add(b),Z(T.x,T.y,T.z)):Z(L.x,L.y,h/u*W)}for(let W=g-1;W>=0;W--){let et=W/g,L=f*Math.cos(et*Math.PI/2),At=p*Math.sin(et*Math.PI/2)+x;for(let ut=0,St=N.length;ut<St;ut++){let pt=k(N[ut],ft[ut],At);Z(pt.x,pt.y,h+L)}for(let ut=0,St=I.length;ut<St;ut++){let pt=I[ut];Nt=It[ut];for(let Rt=0,xt=pt.length;Rt<xt;Rt++){let R=k(pt[Rt],Nt[Rt],At);v?Z(R.x,R.y+_[u-1].y,_[u-1].x+L):Z(R.x,R.y,h+L)}}}tt(),ot();function tt(){let W=s.length/3;if(d){let et=0,L=O*et;for(let At=0;At<j;At++){let ut=U[At];st(ut[2]+L,ut[1]+L,ut[0]+L)}et=u+g*2,L=O*et;for(let At=0;At<j;At++){let ut=U[At];st(ut[0]+L,ut[1]+L,ut[2]+L)}}else{for(let et=0;et<j;et++){let L=U[et];st(L[2],L[1],L[0])}for(let et=0;et<j;et++){let L=U[et];st(L[0]+O*u,L[1]+O*u,L[2]+O*u)}}n.addGroup(W,s.length/3-W,0)}function ot(){let W=s.length/3,et=0;Tt(N,et),et+=N.length;for(let L=0,At=I.length;L<At;L++){let ut=I[L];Tt(ut,et),et+=ut.length}n.addGroup(W,s.length/3-W,1)}function Tt(W,et){let L=W.length;for(;--L>=0;){let At=L,ut=L-1;ut<0&&(ut=W.length-1);for(let St=0,pt=u+g*2;St<pt;St++){let Rt=O*St,xt=O*(St+1),R=et+At+Rt,w=et+ut+Rt,z=et+ut+xt,$=et+At+xt;ht(R,w,z,$)}}}function Z(W,et,L){l.push(W),l.push(et),l.push(L)}function st(W,et,L){lt(W),lt(et),lt(L);let At=s.length/3,ut=y.generateTopUV(n,s,At-3,At-2,At-1);_t(ut[0]),_t(ut[1]),_t(ut[2])}function ht(W,et,L,At){lt(W),lt(et),lt(At),lt(et),lt(L),lt(At);let ut=s.length/3,St=y.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);_t(St[0]),_t(St[1]),_t(St[3]),_t(St[1]),_t(St[2]),_t(St[3])}function lt(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function _t(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new i(n,t.options)}},Ux={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new X(r,o),new X(a,l),new X(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new X(o,1-l),new X(c,1-h),new X(d,1-p),new X(x,1-m)]:[new X(a,1-l),new X(u,1-h),new X(f,1-p),new X(g,1-m)]}};function Nx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends Jl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Yn=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,d=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let b=A/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=u[m][y+1],v=u[m][y],A=u[m+1][y],b=u[m+1][y+1];(m!==0||o>0)&&f.push(_,v,b),(m!==n-1||l<Math.PI)&&f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ci=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(l,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ut=class extends Yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},je=class extends Ut{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=t,a=2*e-n;break;case Jc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=t,l=2*n-e;break;case Jc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+y*o[c+A]+_*o[l+A]+v*o[h+A];return r}},tc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ec=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=wl;var $i=class extends Fn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=io;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Fn{};nc.prototype.ValueTypeName="color";var ic=class extends Fn{};ic.prototype.ValueTypeName="number";var sc=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Fn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=io;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Fn{};rc.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},kx=new oc,ac=class{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Eo=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ha=new fe,Jh=new D,Kh=new D,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qh=new fe,Js=new D,Ba=new D,lc=class extends So{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new X(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),n.position.copy(Js),Ba.copy(n.position),Ba.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ba),n.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}},dr=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cc=class extends So{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ec="\\[\\]\\.:\\/",Ox=new RegExp("["+Ec+"]","g"),Sc="[^"+Ec+"]",Hx="[^"+Ec.replace("\\.","")+"]",Bx=/((?:WC+[\/:])*)/.source.replace("WC",Sc),zx=/(WCOD+)?/.source.replace("WCOD",Hx),Gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Wx=new RegExp("^"+Bx+zx+Gx+Vx+"$"),Xx=["material","materials","bones","map"],hc=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(t){let e=Wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=hc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ns="apex-circuit",Ve={circuit:{name:"\u94FA\u88C5\u73AF\u9053",meta:"2.0 km \xB7 \u6CA5\u9752 \xB7 \u9EC4\u91D1\u5348\u540E",desc:"2 km \u56FD\u9645\u6807\u51C6\u6CA5\u9752\u8D5B\u9053\uFF1A\u4E0A\u5761\u9AD8\u901F\u5F2F\u3001\u91CD\u5239\u53D1\u5361\u5F2F\uFF0CFIA \u8DEF\u80A9\u3001\u8F6E\u80CE\u5899\u4E0E\u5B8C\u6574\u7EF4\u4FEE\u533A\u3002AI \u9A7E\u9A76\u8D85\u8DD1\u3002",points:[[-120,0,0],[200,0,.4],[300,25,1.6],[335,100,3.4],[325,195,5.6],[265,260,7],[180,282,7.6],[100,282,7.4],[80,282,7.2],[44.6,267.4,6.4],[30,232,5.4],[30,150,3.6],[21.8,130.2,3],[2,122,2.8],[-17.8,130.2,2.8],[-26,150,3],[-26,200,4.2],[-43.6,242.4,5.6],[-86,260,6.8],[-200,268,7.4],[-320,268,7.4],[-385,240,6.4],[-405,170,4.6],[-405,90,2.4],[-390,30,1],[-340,0,.2],[-200,0,0]],halfWidth:7,curbWidth:1.2,runoff:12,samples:2048,laps:3,tileLength:8,surface:"asphalt",theme:"meadow",offroadPenalty:1,aiModels:["sport","sport","sport","sport","sport"],defaultCar:"sport"},wasteland:{name:"\u8352\u91CE\u8D8A\u91CE",meta:"1.9 km \xB7 \u7EA2\u571F \xB7 \u5DF4\u54C8\u65E5\u843D",desc:"1.9 km \u7EA2\u5CA9\u571F\u8DEF\uFF1A\u5267\u70C8\u8D77\u4F0F\u3001\u5C71\u810A\u8FDE\u7EED S \u5F2F\uFF0C\u6728\u6869\u94C1\u4E1D\u7F51\u4E0E\u843D\u65E5\u7EA2\u5CA9\u5CE1\u8C37\u3002\u6EDA\u6EDA\u6C99\u5C18\uFF0CAI \u9A7E\u9A76\u8D8A\u91CE\u8F66\u3002",points:[[-200,0,0],[120,0,4],[260,20,8],[340,90,13],[350,180,18],[300,250,22],[230,255,24],[170,215,24],[95,225,25],[40,280,26],[-30,310,26],[-150,300,24],[-220,250,22],[-310,230,20],[-380,170,16],[-390,80,11],[-340,10,6],[-270,0,2]],halfWidth:8,curbWidth:0,runoff:10,samples:2048,laps:3,tileLength:8,surface:"dirt",theme:"wasteland",offroadPenalty:.5,aiModels:["suv","buggy","dakar","suv","buggy"],defaultCar:"suv"},forest:{name:"\u68EE\u6797\u788E\u77F3",meta:"1.7 km \xB7 \u788E\u77F3 \xB7 \u5317\u6B27\u6668\u96FE",desc:"1.7 km \u6797\u9053\u788E\u77F3\u8D5B\u6BB5\uFF1A\u5BC6\u96C6\u6280\u672F\u5F2F\u4E0E\u53D1\u5361\u5F2F\uFF0C\u8DEF\u4FA7\u5DE8\u77F3\u4E0E\u5C42\u53E0\u9488\u53F6\u6797\u73AF\u7ED5\u3002\u6E05\u51B7\u6668\u96FE\uFF0CAI \u9A7E\u9A76\u8D8A\u91CE\u8F66\u3002",points:[[110,0,.4],[200,0,.3],[230,8,.5],[252,30,1.1],[260,60,2],[260,130,4.1],[256.2,149.1,4.7],[245.4,165.4,5.3],[202.9,207.8,6.8],[191.3,228,7.4],[191.3,251.2,8.1],[202.9,271.4,8.7],[238.3,306.8,9.7],[249.9,326.9,10.3],[249.9,350.2,11],[238.3,370.4,11.7],[188.8,419.9,13.4],[169.3,432.9,13.8],[146.4,437.5,14],[45,437.5,13.8],[10,428.1,13.3],[-15.7,402.5,12.4],[-25,367.5,11.3],[-25,297.5,9.1],[-31.7,272.5,8.3],[-50,254.2,7.7],[-75,247.5,7.4],[-225,247.5,7.4],[-250,240.8,7.3],[-268.3,222.5,6.8],[-275,197.5,6.1],[-275,45,1.4],[-269,22.5,.6],[-252.5,6,.1],[-230,0,0]],halfWidth:5.5,curbWidth:0,runoff:5,samples:2048,laps:3,tileLength:8,surface:"gravel",theme:"forest",offroadPenalty:.5,aiModels:["dakar","suv","buggy","dakar","suv"],defaultCar:"dakar"}},bc={asphalt:{name:"\u6CA5\u9752",aLat:1,grip:1,drag:0,dust:0},dirt:{name:"\u571F\u8DEF",aLat:.85,grip:.8,drag:.6,dust:1},gravel:{name:"\u788E\u77F3",aLat:.8,grip:.75,drag:.5,dust:.7}},bu={meadow:{ground:"grass",hills:24,trees:"broadleaf",treeCount:1500,scrub:0,rocks:0,sky:{zenith:[.05,.19,.58],mid:[.18,.43,.82],horizon:[.96,.8,.62],horizonGain:1,sun:[1,.88,.66],ground:[.16,.18,.13],overcast:0,disk:30,cloudCover:.53,cloudDensity:.86,cloudWarm:[1.14,1.02,.88],cloudShadow:[.22,.33,.5]},sunDir:[-.66,.37,.65],sunColor:[1,.91,.76],sunIntensity:4,hemiSky:8171762,hemiGround:4866868,hemiIntensity:.94,envIntensity:.92,fogColor:[.66,.75,.86],fogDensity:44e-5,exposure:1.04,nearHill:3887664,farMountain:4544623,peakColor:13950440,grade:{contrast:1.04,saturation:1.05,shadowTint:[.95,.98,1.03],highlightTint:[1.04,1.01,.96],sunGlare:.22}},wasteland:{ground:"dry",hills:42,trees:"scrub",treeCount:720,scrub:1,rocks:260,sky:{zenith:[.11,.16,.36],mid:[.44,.28,.36],horizon:[1.18,.58,.28],horizonGain:1,sun:[1,.7,.38],ground:[.28,.19,.12],overcast:0,disk:24,cloudCover:.52,cloudDensity:.78,cloudWarm:[1.2,.66,.34],cloudShadow:[.26,.2,.3]},sunDir:[-.7,.26,.66],sunColor:[1,.72,.44],sunIntensity:3.6,hemiSky:14461060,hemiGround:6966326,hemiIntensity:1.06,envIntensity:.92,fogColor:[.84,.58,.42],fogDensity:54e-5,exposure:1.08,nearHill:8740928,farMountain:6834237,peakColor:12748378,grade:{contrast:1.04,saturation:1.01,shadowTint:[.96,.97,1.03],highlightTint:[1.05,1,.93],sunGlare:.28}},forest:{ground:"moss",hills:32,trees:"pine",treeCount:3200,scrub:0,rocks:280,sky:{zenith:[.2,.3,.4],mid:[.44,.53,.6],horizon:[.76,.82,.84],horizonGain:1,sun:[1,.94,.8],ground:[.09,.12,.08],overcast:.44,disk:12,cloudCover:.7,cloudDensity:.82,cloudWarm:[.94,.94,.9],cloudShadow:[.32,.39,.45]},sunDir:[-.52,.44,.73],sunColor:[.96,.94,.87],sunIntensity:2.7,hemiSky:8165288,hemiGround:2239775,hemiIntensity:.95,envIntensity:.95,fogColor:[.62,.7,.73],fogDensity:.00105,exposure:1.02,nearHill:2308648,farMountain:3360850,peakColor:7506066,grade:{contrast:1.07,saturation:.98,shadowTint:[.92,.99,1.03],highlightTint:[1.03,1.02,.97],sunGlare:.16}}},be={wheelBase:2.84,halfWidth:.98,halfLength:2.3,vMax:80,accel:8.6,accelFalloff:.9,brake:26,reverseMax:12,coast:1,coastV:.012,steerMaxLow:.55,steerMaxHigh:.1,steerHighSpeed:70,steerIn:9,steerOut:13,aLatMax:14.5,gripLat:9.5,gripHandbrake:1.7,wallRestitution:.35,grass:{grip:.42,aLat:.5,accel:.45,drag:1.2,dragV:.008},nitro:{accel:1.4,vMax:1.13,drain:.28,chargeDrift:.22,chargeSlip:.1,start:.35},gears:[3.2,2.2,1.65,1.3,1.08,.9],finalDrive:3.9,wheelR:.33,rpmIdle:950,rpmMax:7800,shiftUp:7400,shiftDown:3100},xn={aLat:12.5,brake:20,lookNear:7,lookSpeed:.32,lookFar:42,steerGain:2.6,avoidDist:18,avoidSide:3.6,liftDist:12,stuckTime:2.5},dn={rookie:{name:"\u65B0\u624B",desc:"AI \u8F83\u6162\u3001\u8FC7\u5F2F\u4FDD\u5B88\uFF0C\u9002\u5408\u5148\u719F\u6089\u8D5B\u9053",speed:.84,aLat:.8,rubber:.06},normal:{name:"\u666E\u901A",desc:"\u5BF9\u624B\u6709\u7ADE\u4E89\u529B\uFF0C\u9700\u8981\u5E72\u51C0\u7684\u8D70\u7EBF\u548C\u6070\u5230\u597D\u5904\u7684\u6C2E\u6C14",speed:.92,aLat:.9,rubber:.035},pro:{name:"\u804C\u4E1A",desc:"AI \u8D34\u8FD1\u6781\u9650\uFF0C\u4E00\u4E2A\u5931\u8BEF\u5C31\u4F1A\u88AB\u7529\u5F00",speed:.985,aLat:.98,rubber:.02}},wu="\u4F60",wc=13111342,Tc=[{name:"K. \u5C71\u672C",color:1462978,skill:.99},{name:"L. \u83AB\u7F57",color:15248392,skill:.97},{name:"A. \u8BFA\u74E6\u514B",color:15659510,skill:.955},{name:"J. \u5361\u74E6\u7565",color:818248,skill:.94},{name:"M. \u675C\u5170",color:15623697,skill:.925}],Ue={sport:{name:"\u8DD1\u8F66",short:"\u8DD1\u8F66",tag:"\u4E2D\u7F6E\u8D85\u8DD1 \xB7 GT",desc:"\u6E05\u6F06\u6D82\u88C5\u7684\u4E2D\u7F6E\u5F15\u64CE\u8D85\u8DD1\uFF1A\u9CA8\u9C7C\u9F3B\u7A7A\u529B\u5957\u4EF6\u3001\u7ACB\u4F53\u953B\u9020\u8F6E\u6BC2\u3001\u4F4E\u8DB4\u7A33\u5065\uFF0C\u94FA\u88C5\u8D5B\u9053\u6807\u6746\u3002",wheelR:.33,halfWidth:.98,circles:[{z:-1.15,r:1.02},{z:1.15,r:1.02}],rearWheels:{z:-1.45,x:.86},exhaust:[{x:-.3,y:.37,z:-2.45},{x:.3,y:.37,z:-2.45}],cam:{back:5.5,backK:1.3,up:1.8,upK:.3,look:7,lookK:10,orbitR:7.4,orbitH:1.85,cockpit:{x:.29,y:1.24,z:-.04,lookY:-.76,fov:66,openAir:!1,mirrorY:1.38,mirrorZ:-.35},hood:{fwd:.55,up:1.02,lookY:.55,fov:70},roof:{fwd:-.2,up:1.46,lookY:.25,fov:66}}},toy:{name:"\u73A9\u5177\u5766\u514B",short:"\u73A9\u5177\u5766\u514B",tag:"\u624B\u4F5C\u5FAE\u7F29 \xB7 \u8DA3\u5473",desc:"\u7CBE\u4FEE\u624B\u5DE5\u62FC\u88C5\u6A61\u76AE\u7B4B\u5C0F\u5766\u514B\uFF1A\u8584\u8377\u7EFF\u5370\u82B1\u6CE1\u6CAB\u677F\u3001\u74E6\u695E\u7EB8\u70AE\u5854\u3001\u6CE8\u5851\u8F6E\u4E0E\u4E73\u80F6\u5C65\u5E26\uFF0C\u5999\u8DA3\u6A2A\u751F\u3002",wheelR:.25,halfWidth:1.3,circles:[{z:-.5,r:1.15},{z:.5,r:1.15}],rearWheels:{z:-.44,x:1.21},exhaust:[{x:0,y:.32,z:-.9}],cam:{back:4.4,backK:1,up:1.6,upK:.25,look:5.5,lookK:8,orbitR:5.2,orbitH:1.65,cockpit:{x:0,y:1.52,z:-.08,lookY:-.48,fov:70,openAir:!0,mirrorY:1.66,mirrorZ:-.3},hood:{fwd:.3,up:1.3,lookY:.45,fov:68},roof:{fwd:-.06,up:1.68,lookY:.25,fov:64}}},suv:{name:"\u62C9\u529B\u76AE\u5361",short:"\u62C9\u529B\u76AE\u5361",tag:"\u5DF4\u54C8 4\xD74 \xB7 \u8D8A\u91CE",desc:"\u7ADE\u6280\u5DF4\u54C8\u76AE\u5361\uFF1A\u9632\u6EDA\u67B6\u659C\u7F6E\u53CC\u5907\u80CE\u3001\u5BBD\u4F53\u8F6E\u7709\u3001LED \u5C04\u706F\u6392\u4E0E\u5E95\u76D8\u62A4\u677F\uFF0C\u571F\u8DEF\u6781\u7A33\u3002",offroad:!0,wheelR:.42,halfWidth:1.18,circles:[{z:-1.35,r:1.1},{z:1.35,r:1.1}],rearWheels:{z:-1.5,x:.95},exhaust:[{x:.5,y:.5,z:-2.2}],cam:{back:6.3,backK:1.4,up:2.25,upK:.3,look:7.5,lookK:10,orbitR:8.2,orbitH:2.35,cockpit:{x:.39,y:1.68,z:.1,lookY:-.32,fov:68,openAir:!1,mirrorY:2.08,mirrorZ:-.35},hood:{fwd:1,up:1.5,lookY:.6,fov:70},roof:{fwd:-.3,up:2.1,lookY:.3,fov:66}}},buggy:{name:"\u8D8A\u91CE Buggy",short:"Buggy",tag:"\u7BA1\u67B6\u6218\u8F66 \xB7 \u8D8A\u91CE",desc:"\u5168\u5916\u9732\u94A2\u7BA1\u9632\u6EDA\u67B6\u6C99\u6F20\u6218\u8F66\uFF1A\u53CC\u53C9\u81C2\u7EDE\u7259\u51CF\u9707\u3001\u6DA1\u8F6E\u5F15\u64CE\u5C3E\u8231\u4E0E\u9632\u8131\u5708\u5927\u80CE\uFF0C\u8F7B\u76C8\u7280\u5229\u3002",offroad:!0,wheelR:.45,halfWidth:1.22,circles:[{z:-1.3,r:1.1},{z:1.3,r:1.1}],rearWheels:{z:-1.35,x:1},exhaust:[{x:.2,y:.75,z:-2}],cam:{back:6.1,backK:1.4,up:2.25,upK:.3,look:7.5,lookK:10,orbitR:7.9,orbitH:2.3,cockpit:{x:0,y:1.38,z:.08,lookY:-.62,fov:72,openAir:!0,mirrorY:1.72,mirrorZ:-.35},hood:{fwd:.5,up:1.35,lookY:.6,fov:70},roof:{fwd:-.3,up:2,lookY:.3,fov:66}}},dakar:{name:"\u8FBE\u5580\u5C14\u8D5B\u8F66",short:"\u8FBE\u5580\u5C14",tag:"\u62C9\u529B T1+ \xB7 \u8D8A\u91CE",desc:"\u4F4E\u77EE\u5BBD\u4F53\u957F\u8DDD\u79BB\u8FBE\u5580\u5C14\u62C9\u529B\u8D5B\u8F66\uFF1A\u4E00\u4F53\u6D41\u7EBF\u5EA7\u8231\u3001\u8F66\u9876\u8FDB\u6C14\u6597\u3001\u957F\u884C\u7A0B\u907F\u9707\u4E0E\u7ADE\u6280\u5C3E\u7FFC\u3002",offroad:!0,wheelR:.45,halfWidth:1.18,circles:[{z:-1.4,r:1.08},{z:1.4,r:1.08}],rearWheels:{z:-1.5,x:.98},exhaust:[{x:-.35,y:.62,z:-2.45},{x:.35,y:.62,z:-2.45}],cam:{back:6.1,backK:1.3,up:2.05,upK:.3,look:7.2,lookK:10,orbitR:8,orbitH:2.2,cockpit:{x:.34,y:1.68,z:.06,lookY:-.32,fov:68,openAir:!1,mirrorY:1.98,mirrorZ:-.4},hood:{fwd:.8,up:1.35,lookY:.6,fov:70},roof:{fwd:-.4,up:1.9,lookY:.3,fov:66}}}},fr={color:10410148,deckW:2.3,deckL:1.65,deckT:.06,hullW:2.24,hullL:1.58,hullH:.3,clearance:.33,wheelR:.25,wheelW:.13,wheelX:1.21,wheelZ:.44,outerR:.21,outerW:.12,outerX:1.13,outerZ:.7,bandW:.03,bandT:.01,axleR:.025,blockW:.1,blockH:.06,blockL:.36,blockX:.92,blockZ:[-.58,-.18,.22],turretW:.78,turretD:.6,turretH:.62,turretZ:-.06,wall:.03,barrelR:.03,barrelLen:1.81,barrelTip:[0,.78,1.12],barrelPitch:-.28,swabR:.011,swabLen:.28,headR:.038},Ki={low:{name:"\u4F4E",pixelRatio:1,shadow:1024,samples:0,bloom:!1,trees:.35,aniso:2},medium:{name:"\u4E2D",pixelRatio:1.25,shadow:2048,samples:2,bloom:!0,trees:.6,aniso:4},high:{name:"\u9AD8",pixelRatio:1.5,shadow:2048,samples:4,bloom:!0,trees:1,aniso:8},ultra:{name:"\u6781\u81F4",pixelRatio:2,shadow:4096,samples:4,bloom:!0,trees:1,aniso:16}},pr={chase:"\u8FFD\u5C3E",cockpit:"\u9A7E\u9A76\u5BA4",hood:"\u5F15\u64CE\u76D6",roof:"\u8F66\u9876"},Ac={quality:"high",camera:"chase",car:"sport",event:"circuit",carByEvent:{circuit:"sport",wasteland:"suv",forest:"dakar"},master:.8,sfx:1,autoQuality:!0};var oe=Math.PI*2,ct=(i,t,e)=>i<t?t:i>e?e:i,Pe=(i,t,e)=>i+(t-i)*e,Be=(i,t,e)=>{let n=ct((e-i)/(t-i),0,1);return n*n*(3-2*n)},bn=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function ui(i){return i=(i+Math.PI)%oe,i<0&&(i+=oe),i-Math.PI}function on(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function an(i,t=2){if(!(i>=0)||!isFinite(i))return"--:--.--";let e=Math.floor(i/60),n=i-e*60;return`${e}:${n.toFixed(t).padStart(t+3,"0")}`}function Io(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ci(i,t,e=0,n=0){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=s,h=s+1,d=r,f=r+1;e&&(u=(u%e+e)%e,h=(h%e+e)%e),n&&(d=(d%n+n)%n,f=(f%n+n)%n);let p=Io(u,d),x=Io(h,d),g=Io(u,f),m=Io(h,f);return Pe(Pe(p,x,l),Pe(g,m,l),c)}function qe(i,t,e=4,n=0,s=0){let r=0,o=.5,a=1,l=0;for(let c=0;c<e;c++)r+=Ci(i*a,t*a,n?n*a:0,s?s*a:0)*o,l+=o,o*=.5,a*=2;return r/l}function No(i,t,e=4,n=0,s=0){let r=0,o=.5,a=1,l=0,c=1;for(let u=0;u<e;u++){let h=Ci(i*a,t*a,n?n*a:0,s?s*a:0);h=1-Math.abs(h*2-1),h=h*h*c,c=ct(h*1.8,.15,1),r+=h*o,l+=o,o*=.5,a*=2.05}return r/l}function he(i){let t=0,e=0,n=!1;for(let d of i)t+=d.attributes.position.count,e+=d.index?d.index.count:d.attributes.position.count,d.attributes.color&&(n=!0);let s=new Float32Array(t*3),r=new Float32Array(t*2),o=new Float32Array(t*3),a=n?new Float32Array(t*3):null,l=t>65535?new Uint32Array(e):new Uint16Array(e),c=0,u=0;for(let d of i){let f=d.attributes.position.count;if(s.set(d.attributes.position.array,c*3),d.attributes.uv&&r.set(d.attributes.uv.array,c*2),d.attributes.normal&&o.set(d.attributes.normal.array,c*3),n&&(d.attributes.color?a.set(d.attributes.color.array,c*3):a.fill(1,c*3,(c+f)*3)),d.index){let p=d.index.array;for(let x=0;x<p.length;x++)l[u+x]=p[x]+c;u+=p.length}else{for(let p=0;p<f;p++)l[u+p]=c+p;u+=f}c+=f}let h=new He;return h.setAttribute("position",new pe(s,3)),h.setAttribute("uv",new pe(r,2)),h.setAttribute("normal",new pe(o,3)),n&&h.setAttribute("color",new pe(a,3)),h.setIndex(new pe(l,1)),h}function me(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ge(i,{srgb:t=!1,aniso:e=4,clampU:n=!1,clampV:s=!1}={}){let r=new Rs(i);return r.wrapS=n?zn:Wi,r.wrapT=s?zn:Wi,r.colorSpace=t?Je:Bn,r.anisotropy=e,r.needsUpdate=!0,r}function Tu(i=4){let e=me(512,512),n=e.getContext("2d"),s=me(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=on(17);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=qe(p*6,d*6,3,6,6),g=Ci(p*48,d*48,48,48),m=Ci(p*128,d*128,128,128),y=u(),_=66+(x-.5)*18+(g-.5)*14+(m-.5)*12+(y-.5)*20;y>.94?_+=16:y<.06&&(_-=12);let v=Math.exp(-((p-.5)**2)/(2*.22**2)),A=Math.exp(-((p-.36)**2)/(2*.075**2)),b=Math.exp(-((p-.64)**2)/(2*.075**2)),S=Math.min(1,v*.35+(A+b)*.38)*(.65+.35*x);_*=1-S*.2;let T=Math.exp(-((p-.5)**2)/(2*.004**2));_*=1-T*.14;let M=_,E=_+1,I=_+3.5,P=.91-S*.12+(m-.5)*.07+(y-.5)*.04,U=Math.min(p,1-p);if(U>.012&&U<.032){let O=ct(.68+.32*g-(y<.18?.25:0),.35,1),j=Be(.012,.015,U)*(1-Be(.029,.032,U));M=Pe(M,224*O,j),E=Pe(E,222*O,j),I=Pe(I,215*O,j),P=Pe(P,.74,j)}else U<=.012&&(M*=.82,E*=.82,I*=.8,P=.95);let N=(h*512+f)*4;a[N]=ct(M,0,255),a[N+1]=ct(E,0,255),a[N+2]=ct(I,0,255),a[N+3]=255;let k=ct(P,.65,.98)*255;c[N]=k,c[N+1]=k,c[N+2]=k,c[N+3]=255}}n.putImageData(o,0,0),r.putImageData(l,0,0),n.strokeStyle="rgba(22, 24, 28, 0.38)",n.lineWidth=1.4;for(let h=0;h<5;h++){let d=(.15+u()*.7)*512,f=u()*512;n.beginPath(),n.moveTo(d,f);for(let p=0;p<8;p++)d+=(u()-.5)*32,f+=10+u()*24,n.lineTo(d,f);n.stroke()}return{map:ge(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:ge(s,{aniso:i,clampU:!0})}}function di(i=256,t=1.5,e=20,n=0){let s=new Uint8Array(i*i*4),r=new Float32Array(i*i);for(let a=0;a<i;a++)for(let l=0;l<i;l++)r[a*i+l]=qe(l/i*e+n,a/i*e+n*.37,3,e,e);for(let a=0;a<i;a++){let l=(a-1+i)%i,c=(a+1)%i;for(let u=0;u<i;u++){let h=(u-1+i)%i,d=(u+1)%i,f=(r[a*i+d]-r[a*i+h])*t,p=(r[c*i+u]-r[l*i+u])*t,x=Math.hypot(f,p,1),g=(a*i+u)*4;s[g]=(-f/x*.5+.5)*255,s[g+1]=(-p/x*.5+.5)*255,s[g+2]=(1/x*.5+.5)*255,s[g+3]=255}}let o=new rr(s,i,i);return o.wrapS=o.wrapT=Wi,o.needsUpdate=!0,o}function Au(i=4,t="grass"){let n=me(512,512),s=n.getContext("2d"),r=s.createImageData(512,512),o=r.data,a=on(t==="dry"?41:t==="moss"?59:31),l={grass:{base:[56,84,38],varn:[26,36,16],speck:[22,32,14],dry:[112,102,56],soil:[64,58,38]},dry:{base:[134,96,56],varn:[42,30,18],speck:[28,22,14],dry:[168,126,78],soil:[104,68,42]},moss:{base:[42,60,34],varn:[22,28,16],speck:[18,22,12],dry:[76,62,38],soil:[34,42,26]}}[t]||{base:[56,84,38],varn:[26,36,16],speck:[22,32,14],dry:[112,102,56],soil:[64,58,38]};for(let c=0;c<512;c++){let u=c/512;for(let h=0;h<512;h++){let d=h/512,f=qe(d*5,u*5,3,5,5),p=Ci(d*96,u*96,96,96),x=Be(.56,.74,qe(d*3+7,u*3+3,3,3,3)),g=Be(.68,.84,qe(d*4+13,u*4+19,2,4,4)),m=(a()-.5)*14,y=(c*512+h)*4;for(let _=0;_<3;_++){let v=l.base[_]+(f-.5)*l.varn[_]+(p-.5)*l.speck[_]+m;v=Pe(v,l.dry[_]+m*.6,x*.72),v=Pe(v,l.soil[_]+m*.5,g*.45),o[y+_]=ct(v,0,255)}o[y+3]=255}}return s.putImageData(r,0,0),ge(n,{srgb:!0,aniso:i})}function Ru(i=4,t="dry"){let n=me(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data,a=on(83),l=t==="dry",c=l?[128,82,54]:t==="moss"?[68,74,70]:[96,98,94],u=l?[168,114,72]:t==="moss"?[50,56,52]:[76,78,76];for(let h=0;h<256;h++){let d=h/256;for(let f=0;f<256;f++){let p=f/256,x=qe(p*4,d*4,3,4,4)*.16,g=Math.sin((d+x)*oe*7)*.5+.5,m=No(p*8,d*8,3,8,8),y=(a()-.5)*18,_=(h*256+f)*4;for(let v=0;v<3;v++){let A=Pe(c[v],u[v],g*.65)*(.72+m*.42)+y;o[_+v]=ct(A,0,255)}o[_+3]=255}}return s.putImageData(r,0,0),ge(n,{srgb:!0,aniso:i})}function Cu(i=4){let e=me(512,512),n=e.getContext("2d"),s=me(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=on(11);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=qe(p*6,d*6,3,6,6),g=Ci(p*56,d*56,56,56),m=u(),y=148+(x-.5)*32+(g-.5)*18+(m-.5)*20,_=112+(x-.5)*24+(g-.5)*14+(m-.5)*16,v=74+(x-.5)*16+(g-.5)*10+(m-.5)*12;m>.94?(y+=26,_+=20,v+=14):m<.05&&(y-=24,_-=18,v-=12);let A=Math.exp(-((p-.36)**2)/(2*.06**2))+Math.exp(-((p-.64)**2)/(2*.06**2)),b=Math.min(1,A)*(.65+.35*x);y*=1-b*.17,_*=1-b*.19,v*=1-b*.21;let S=Be(.35,.5,Math.abs(p-.5));y=Pe(y,144+(x-.5)*24,S*.72),_=Pe(_,104+(x-.5)*18,S*.72),v=Pe(v,64+(x-.5)*12,S*.72);let T=.95-b*.09+(g-.5)*.05,M=(h*512+f)*4;a[M]=ct(y,0,255),a[M+1]=ct(_,0,255),a[M+2]=ct(v,0,255),a[M+3]=255;let E=ct(T,.78,.98)*255;c[M]=E,c[M+1]=E,c[M+2]=E,c[M+3]=255}}return n.putImageData(o,0,0),r.putImageData(l,0,0),{map:ge(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:ge(s,{aniso:i,clampU:!0})}}function Iu(i=4){let e=me(512,512),n=e.getContext("2d"),s=me(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=on(23);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=qe(p*5,d*5,3,5,5),g=Ci(p*64,d*64,64,64),m=u(),y=104+(x-.5)*24+(g-.5)*18+(m-.5)*42,_=104+(x-.5)*22+(g-.5)*18+(m-.5)*40,v=100+(x-.5)*20+(g-.5)*16+(m-.5)*38;m>.91?(y+=34,_+=34,v+=32):m<.08&&(y-=32,_-=32,v-=30);let A=Math.exp(-((p-.37)**2)/(2*.065**2))+Math.exp(-((p-.63)**2)/(2*.065**2)),b=Math.min(1,A)*(.65+.35*x);y*=1-b*.18,_*=1-b*.18,v*=1-b*.16;let S=Be(.62,.8,qe(p*4+3,d*4+9,2,4,4))*b,T=Be(.34,.5,Math.abs(p-.5));y=Pe(y,64,T*.78),_=Pe(_,66,T*.78),v=Pe(v,48,T*.78);let M=ct(.9-b*.12-S*.28,.42,.96),E=(h*512+f)*4;a[E]=ct(y,0,255),a[E+1]=ct(_,0,255),a[E+2]=ct(v,0,255),a[E+3]=255;let I=M*255;c[E]=I,c[E+1]=I,c[E+2]=I,c[E+3]=255}}return n.putImageData(o,0,0),r.putImageData(l,0,0),{map:ge(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:ge(s,{aniso:i,clampU:!0})}}function Pu(i="dirt",t=4){let s=me(128,256),r=s.getContext("2d"),o=r.createImageData(128,256),a=o.data,l=on(i==="gravel"?73:71),c=i==="gravel"?[82,82,74]:[138,96,58];for(let u=0;u<256;u++){let h=u/256;for(let d=0;d<128;d++){let f=d/128,p=qe(f*4,h*12,3,4,12),x=(l()-.5)*28,g=1-Be(.12,.94,f+(p-.5)*.32),m=(u*128+d)*4;a[m]=ct(c[0]+x,0,255),a[m+1]=ct(c[1]+x*.85,0,255),a[m+2]=ct(c[2]+x*.7,0,255),a[m+3]=ct(g*255,0,255)}}return r.putImageData(o,0,0),ge(s,{srgb:!0,aniso:t,clampU:!0})}function Fo(i){let t=new Set,e=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose&&s.dispose(),s.geometry&&t.add(s.geometry);let r=s.material;if(r)for(let o of Array.isArray(r)?r:[r]){e.add(o);for(let a in o){let l=o[a];l&&l.isTexture&&n.add(l)}}});for(let s of n)s.dispose();for(let s of e)s.dispose();for(let s of t)s.dispose()}function Lu(i=4){let n=me(64,256),s=n.getContext("2d"),r=s.createImageData(64,256),o=r.data,a=on(55);for(let l=0;l<256;l++){let c=l<128,u=Math.min(l,Math.abs(l-256/2),255-l)<3;for(let h=0;h<64;h++){let d=h/64,f=Ci(h*.25,l*.25)-.5,p=Be(.52,.82,qe(d*4,l/256*8,2,4,8))*(1-d)*.35,x=(a()-.5)*14,g,m,y;d>.88?(g=104+x,m=108+x,y=104+x):c?(g=198+f*24+x,m=28+f*10+x*.4,y=36+f*10+x*.4):(g=232+f*20+x,m=230+f*20+x,y=224+f*18+x),u&&(g*=.45,m*=.45,y*=.45),g*=1-p,m*=1-p,y*=1-p;let _=(l*64+h)*4;o[_]=ct(g,0,255),o[_+1]=ct(m,0,255),o[_+2]=ct(y,0,255),o[_+3]=255}}return s.putImageData(r,0,0),ge(n,{srgb:!0,aniso:i,clampU:!0})}function fn(i,{w:t=1024,h:e=256,bg:n="#101520",fg:s="#ffffff",accent:r="#e61e32",sub:o="",font:a=900}={}){let l=me(t,e),c=l.getContext("2d"),u=c.createLinearGradient(0,0,t,e);u.addColorStop(0,n),u.addColorStop(1,"#090b0f"),c.fillStyle=u,c.fillRect(0,0,t,e),c.save(),c.fillStyle="rgba(255,255,255,0.035)";for(let h=-e;h<t+e;h+=44)c.beginPath(),c.moveTo(h,0),c.lineTo(h+18,0),c.lineTo(h-e*.35+18,e),c.lineTo(h-e*.35,e),c.closePath(),c.fill();return c.restore(),c.fillStyle=r,c.beginPath(),c.moveTo(0,0),c.lineTo(t*.055,0),c.lineTo(t*.025,e),c.lineTo(0,e),c.closePath(),c.fill(),c.fillRect(0,e-Math.max(8,e*.055),t,Math.max(8,e*.055)),c.fillStyle="rgba(255,255,255,0.14)",c.beginPath(),c.moveTo(t*.92,0),c.lineTo(t*.945,0),c.lineTo(t*.915,e),c.lineTo(t*.89,e),c.closePath(),c.fill(),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle",c.font=`italic ${a} ${Math.round(e*.42)}px "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,c.fillText(i,t/2,o?e*.41:e*.48),o&&(c.font=`700 ${Math.round(e*.14)}px "Helvetica Neue", "PingFang SC", sans-serif`,c.fillStyle="rgba(255,255,255,0.72)",c.fillText(o,t/2,e*.76)),ge(l,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function ko(i){let t=me(256,256),e=t.getContext("2d");return e.fillStyle="#f4f4f0",e.fillRect(0,0,256,256),e.strokeStyle="#181a1f",e.lineWidth=14,e.strokeRect(10,10,236,236),e.fillStyle="#e01e32",e.fillRect(17,17,222,30),e.fillStyle="#111318",e.font='italic 900 112px "Helvetica Neue", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),124,152),ge(t,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function mr(i=1){let t=me(512,160),e=t.getContext("2d");e.fillStyle="#14171d",e.fillRect(0,0,512,160),e.fillStyle="#f2f3f5";let n=128;for(let s=0;s<4;s++){let r=s*n+18;e.beginPath(),i>0?(e.moveTo(r,14),e.lineTo(r+52,14),e.lineTo(r+96,80),e.lineTo(r+52,146),e.lineTo(r,146),e.lineTo(r+44,80)):(e.moveTo(r+96,14),e.lineTo(r+44,14),e.lineTo(r,80),e.lineTo(r+44,146),e.lineTo(r+96,146),e.lineTo(r+52,80)),e.closePath(),e.fill()}return e.fillStyle="#e61e32",e.fillRect(0,0,512,10),e.fillRect(0,150,512,10),ge(t,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function Du(){let e=me(512,256),n=e.getContext("2d");n.fillStyle="#252932",n.fillRect(0,0,512,256);let s=on(99),r=["#dde2ea","#c82034","#1d5bc4","#e8b01a","#1e8a4c","#e86820","#2e3440","#54647a","#f2f2f2","#82b6e6"],o=["#e6be9a","#c99772","#f0cfb2","#8d5b3e","#26262a","#d82032"];for(let a=0;a<12;a++){let l=14+a*20;n.fillStyle=a%2?"#2e333e":"#252932",n.fillRect(0,l-6,512,18),n.fillStyle="rgba(0,0,0,0.28)",n.fillRect(0,l+9,512,3);for(let c=6;c<512;c+=10){if(s()<.22)continue;let u=c+(s()-.5)*3;n.fillStyle=r[Math.floor(s()*r.length)],n.fillRect(u-3.2,l-1,6.4,8),n.fillStyle=o[Math.floor(s()*o.length)],n.beginPath(),n.arc(u,l-4,2.4,0,oe),n.fill()}}return ge(e,{srgb:!0,aniso:4})}var Po=null;function Oo(){if(Po)return Po;let i=256,t=me(i,i),e=t.getContext("2d"),n=i/2,s=i/2;e.fillStyle="#6d7178",e.fillRect(0,0,i,i);for(let r=46;r<124;r+=3)e.strokeStyle=r%6===0?"rgba(220,225,235,0.25)":"rgba(30,32,38,0.22)",e.lineWidth=1.5,e.beginPath(),e.arc(n,s,r,0,oe),e.stroke();e.fillStyle="#24272d",e.beginPath(),e.arc(n,s,46,0,oe),e.fill(),e.fillStyle="#181a1e";for(let r=0;r<12;r++){let o=r/12*oe;for(let a=0;a<3;a++){let l=o+a*.08,c=66+a*20;e.beginPath(),e.arc(n+Math.cos(l)*c,s+Math.sin(l)*c,3.2,0,oe),e.fill()}}return Po=ge(t,{srgb:!0,aniso:4,clampU:!0,clampV:!0}),Po}var Lo=null;function Uu(){if(Lo)return Lo;let i=128,t=me(i,i),e=t.getContext("2d"),n=e.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*2-1,l=r/i*2-1,c=Math.hypot(a,l),u=qe(a*2.4+4.1,l*2.4+2.7,4),h=qe(a*5.2+9.3,l*5.2+1.1,3),d=Be(.96,.14,c+(u-.5)*.55),f=ct(d*(.62+.55*h),0,1),p=ct(.76-l*.22+(h-.5)*.28,.45,1),x=(r*i+o)*4;s[x]=s[x+1]=s[x+2]=Math.round(p*255),s[x+3]=Math.round(f*255)}return e.putImageData(n,0,0),Lo=ge(t,{srgb:!1,aniso:1,clampU:!0,clampV:!0}),Lo}var Do=null;function qx(){if(Do)return Do;let i=256,t=256,e=me(i,t),n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let a=o/t*2-1;for(let l=0;l<i;l++){let c=l/i*2-1,u=Math.max(Math.abs(c)-.52,0),h=Math.max(Math.abs(a)-.62,0),d=Math.hypot(u,h),f=Be(.46,0,d),p=Math.abs(c)-.56,x=Math.abs(a)-.56,g=Math.exp(-(p*p*18+x*x*16))*.45,m=ct(f*.88+g,0,.94),y=(o*i+l)*4;r[y]=4,r[y+1]=6,r[y+2]=10,r[y+3]=Math.round(m*255)}}return n.putImageData(s,0,0),Do=ge(e,{srgb:!0,aniso:2,clampU:!0,clampV:!0}),Do}var Uo=null;function Ii(i,t,e=.86){Uo||(Uo=new Wn({map:qx(),transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));let n=new Se(i,t);n.rotateX(-Math.PI/2);let s=e===.86?Uo:Uo.clone();e!==.86&&(s.opacity=e);let r=new K(n,s);return r.position.y=.018,r.renderOrder=1,r}function Fs({radius:i=.33,width:t=.26,rimRatio:e=.68,offroad:n=!1}={}){let s=i,r=t*.5,o=s*e,a=n?s-.028:s,l=[new X(o-.008,-r*.9),new X(o+(a-o)*.35,-r*1.02),new X(a-.022,-r*.98),new X(a,-r*.78),new X(a,r*.78),new X(a-.022,r*.98),new X(o+(a-o)*.35,r*1.02),new X(o-.008,r*.9)],c=[new Xn(l,32).rotateZ(-Math.PI/2)];if(n)for(let U=0;U<18;U++){let N=U/18*oe,k=(U%2===0?1:-1)*r*.26,O=new Ht(t*.44,.052,.095);O.translate(k,s-.02,0),O.rotateX(N),c.push(O);let j=new Ht(t*.36,.048,.085);j.translate(-k,s-.02,0),j.rotateX(N+oe/36),c.push(j);for(let G of[-1,1]){let ft=new Ht(.045,.065,.055);ft.translate(G*(r*.94),s-.055,0),ft.rotateX(N+(G>0?0:.14)),c.push(ft)}}let u=he(c),h=[new X(o*.86,-r*.82),new X(o,-r*.82),new X(o+.006,-r*.88),new X(o+.006,r*.88),new X(o,r*.92),new X(o*.9,r*.92),new X(o*.87,r*.56),new X(o*.85,-r*.72)],d=[new Xn(h,28).rotateZ(-Math.PI/2)];if(n)for(let P=0;P<12;P++){let U=P/12*oe,N=new Bt(.011,.011,.022,6).rotateZ(-Math.PI/2);N.translate(r*.92,Math.cos(U)*o*.94,Math.sin(U)*o*.94),d.push(N)}let f=he(d),p=[],x=new Bt(o*.28,o*.3,t*.28,18).rotateZ(-Math.PI/2);x.translate(r*.38,0,0),p.push(x);let g=r*.44,m=r*.82,y=o*.24,_=o*.91,v=Math.hypot(_-y,m-g),A=Math.atan2(m-g,_-y);if(n)for(let P=0;P<6;P++){let U=P/6*oe,N=new Ht(.026,v,o*.19);N.rotateZ(-A),N.translate((g+m)*.5,(y+_)*.5,0),N.rotateX(U),p.push(N)}else for(let P=0;P<5;P++){let U=P/5*oe;for(let N of[-1,1]){let k=new Ht(.02,v,o*.082);k.rotateZ(-A),k.rotateX(N*.14),k.translate((g+m)*.5,(y+_)*.5,N*o*.065),k.rotateX(U),p.push(k)}}let b=he(p),S=[new Bt(o*.12,o*.15,.036,12).rotateZ(-Math.PI/2).translate(r*.52,0,0)];for(let P=0;P<5;P++){let U=P/5*oe,N=new Bt(.009,.009,.025,6).rotateZ(-Math.PI/2);N.translate(r*.52,Math.cos(U)*o*.21,Math.sin(U)*o*.21),S.push(N)}let T=he(S),M=o*.8,E=new Bt(M,M,.032,24).rotateZ(-Math.PI/2);E.translate(r*.1,0,0);let I=new Ht(.062,M*.72,M*.42);return I.translate(r*.16,M*.42,-M*.56),{tireGeo:u,barrelGeo:f,spokeGeo:b,lugGeo:T,discGeo:E,caliperGeo:I}}function Ho(i,t,e,n=10,{lean:s=.14,nLow:r=3.2,nHigh:o=2.3}={}){let a=[],l=(t+e)/2,c=(e-t)/2;for(let u=0;u<n;u++){let h=u/(n-1),d=(h-.5)*Math.PI,f=h<.5?r:o,p=Math.cos(d),x=Math.sin(d),g=i*Math.sign(p)*Math.abs(p)**(2/f)*(1-s*h),m=l+c*Math.sign(x)*Math.abs(x)**(2/f);a.push([Math.max(0,g),m])}return a}function Bo(i){let t=i[0].pts.length,e=2*t-2,n=[],s=[];for(let h of i){for(let d=0;d<t;d++)n.push(h.pts[d][0],h.pts[d][1],h.z);for(let d=t-2;d>=1;d--)n.push(-h.pts[d][0],h.pts[d][1],h.z)}for(let h=0;h<i.length-1;h++){let d=h*e,f=(h+1)*e;for(let p=0;p<e;p++){let x=(p+1)%e;s.push(d+p,f+x,f+p,d+p,d+x,f+x)}}let r=i.length-1,o=n.length/3,a=i[0],l=i[r];n.push(0,(a.pts[0][1]+a.pts[t-1][1])/2,a.z);let c=n.length/3;n.push(0,(l.pts[0][1]+l.pts[t-1][1])/2,l.z);for(let h=0;h<e;h++){let d=(h+1)%e;s.push(o,d,h),s.push(c,r*e+h,r*e+d)}let u=new He;return u.setAttribute("position",new we(n,3)),u.setIndex(s),u.computeVertexNormals(),u}var zo=class{constructor(){this.keys=new Set,this.pressed=new Set}init(){window.addEventListener("keydown",t=>{let e=t.target&&t.target.tagName;e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),(t.code==="Space"||t.code==="Tab"||t.code.startsWith("Arrow"))&&t.preventDefault())}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.clear())}drive(){let t=this.keys,e=t.has("KeyW")||t.has("ArrowUp"),n=t.has("KeyS")||t.has("ArrowDown"),s=t.has("KeyA")||t.has("ArrowLeft"),r=t.has("KeyD")||t.has("ArrowRight");return{throttle:e?1:0,brake:n?1:0,steer:(s?1:0)-(r?1:0),handbrake:t.has("Space"),nitro:t.has("ShiftLeft")||t.has("ShiftRight")}}endFrame(){this.pressed.clear()}hit(t){return this.pressed.has(t)}down(t){return this.keys.has(t)}clear(){this.keys.clear(),this.pressed.clear()}setKey(t,e){e?(this.keys.has(t)||this.pressed.add(t),this.keys.add(t)):this.keys.delete(t)}};var gr=class{constructor(t){let e=t.samples,n=t.points.map(([o,a,l])=>new D(o,l,a)),s=new ar(n,!0,"centripetal");s.arcLengthDivisions=4e3,this.curve=s,this.def=t,this.N=e,this.length=s.getLength(),this.ds=this.length/e,this.halfWidth=t.halfWidth,this.curbWidth=t.curbWidth,this.barrierLat=t.halfWidth+t.runoff,this.laps=t.laps,this.surface=t.surface,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e);let r=new D;for(let o=0;o<e;o++)s.getPointAt(o/e,r),this.px[o]=r.x,this.py[o]=r.y,this.pz[o]=r.z;this._derive(),this._markCurbs(),this._racingLine(),this._speedProfile()}_derive(){let t=this.N,e=this.ds;this.tx=new Float32Array(t),this.tz=new Float32Array(t),this.rx=new Float32Array(t),this.rz=new Float32Array(t),this.yaw=new Float32Array(t),this.kappa=new Float32Array(t),this.grade=new Float32Array(t);for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t,o=this.px[r]-this.px[s],a=this.pz[r]-this.pz[s],l=Math.hypot(o,a)||1;this.tx[n]=o/l,this.tz[n]=a/l,this.rx[n]=-this.tz[n],this.rz[n]=this.tx[n],this.yaw[n]=Math.atan2(this.tx[n],this.tz[n]),this.grade[n]=(this.py[r]-this.py[s])/(2*e)}for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t;this.kappa[n]=ui(this.yaw[r]-this.yaw[s])/(2*e)}this.ks=Nu(this.kappa,4),this.kd=Yx(this.ks,10)}_markCurbs(){let t=this.N;if(this.curb=new Uint8Array(t),this.curbRuns=[],!this.curbWidth)return;let e=new Uint8Array(t);for(let r=0;r<t;r++)e[r]=Math.abs(this.ks[r])>1/120?1:0;let n=new Uint8Array(t);for(let r=0;r<t;r++)if(e[r])for(let o=-18;o<=18;o++)n[(r+o+t)%t]=1;this.curb=n,this.curbRuns=[];let s=-1;for(let r=0;r<t;r++)n[r]&&s<0&&(s=r),!n[r]&&s>=0&&(this.curbRuns.push([s,r]),s=-1);s>=0&&(this.curbRuns.length&&this.curbRuns[0][0]===0?this.curbRuns[0][0]=s-t:this.curbRuns.push([s,t]))}_racingLine(){let t=this.N,e=Nu(this.kappa,10),n=this.halfWidth-2;this.lineLat=new Float32Array(t);for(let s=0;s<t;s++)this.lineLat[s]=-ct(e[s]*55,-1,1)*n}_speedProfile(){let t=this.N,e=new Float32Array(t);for(let n=0;n<t;n++)e[n]=Math.min(be.vMax,Math.sqrt(xn.aLat/Math.max(Math.abs(this.kd[n]),1e-4)));for(let n=2*t;n>=0;n--){let s=n%t,r=(s+1)%t;e[s]=Math.min(e[s],Math.sqrt(e[r]*e[r]+2*xn.brake*this.ds))}this.vProf=e}nearest(t,e,n=-1){let s=this.N,r=-1,o=1/0;if(n>=0){for(let f=-50;f<=50;f++){let p=(n+f+s)%s,x=t-this.px[p],g=e-this.pz[p],m=x*x+g*g;m<o&&(o=m,r=p)}o>3600&&(r=-1)}if(r<0){o=1/0;for(let f=0;f<s;f++){let p=t-this.px[f],x=e-this.pz[f],g=p*p+x*x;g<o&&(o=g,r=f)}}let a=r,l=(a+1)%s,c=t-this.px[a],u=e-this.pz[a],h=ct((c*this.tx[a]+u*this.tz[a])/this.ds,-1,1),d=(a+h)*this.ds;return d<0&&(d+=this.length),d>=this.length&&(d-=this.length),{idx:a,t:h,s:d,lat:c*this.rx[a]+u*this.rz[a],y:this.py[a]+h*(this.py[l]-this.py[a]),yaw:this.yaw[a],grade:this.grade[a],dist:Math.sqrt(o)}}worldAt(t,e=0,n={}){let s=this.N,r=t/this.ds%s;r<0&&(r+=s);let o=Math.floor(r)%s,a=(o+1)%s,l=r-Math.floor(r);return n.x=this.px[o]+(this.px[a]-this.px[o])*l+this.rx[o]*e,n.y=this.py[o]+(this.py[a]-this.py[o])*l,n.z=this.pz[o]+(this.pz[a]-this.pz[o])*l+this.rz[o]*e,n.yaw=this.yaw[o],n.idx=o,n}lineAt(t,e={}){let n=this.N,s=t/this.ds%n;s<0&&(s+=n);let r=Math.floor(s)%n;return this.worldAt(t,this.lineLat[r],e)}speedAt(t){let e=this.N,n=Math.floor(t/this.ds)%e;return n<0&&(n+=e),this.vProf[n]}onCurb(t,e){let n=Math.abs(e);return this.curb[t]===1&&n>this.halfWidth-.15&&n<this.halfWidth+this.curbWidth}gridSlot(t){let e=Math.floor(t/2),n=this.length-14-e*9,s=t%2===0?-2.8:2.8;return this.worldAt(n,s,{})}check(){let t=this.N,e=0,n=0,s=0;for(let d=0;d<t;d++)Math.abs(this.kappa[d])>e&&(e=Math.abs(this.kappa[d]),s=d),n=Math.max(n,Math.abs(this.grade[d]));let r=[];{let d=Array.from({length:t},(f,p)=>p).sort((f,p)=>Math.abs(this.kappa[p])-Math.abs(this.kappa[f]));for(let f of d)if(r.every(p=>Math.min(Math.abs(f-p),t-Math.abs(f-p))>40)&&r.push(f),r.length>=6)break}let o=1/0,a=null;for(let d=0;d<t;d+=2)for(let f=d+60;f<t;f+=2){if(t-(f-d)<60)continue;let p=this.px[d]-this.px[f],x=this.pz[d]-this.pz[f],g=p*p+x*x;g<o&&(o=g,a=[d,f])}let l=0;for(let d=0;d<t;d++)l=Math.max(l,this.py[d]);let c=0;for(let d=0;d<6;d++){let p=this.gridSlot(d).idx;for(let x=-6;x<=6;x++)c=Math.max(c,Math.abs(this.ks[((p+x)%t+t)%t]))}let u=c<1/300;return{length:Math.round(this.length),minRadius:1/e,minRadiusAt:[s,Math.round(this.px[s]),Math.round(this.pz[s])],tight:r.map(d=>[d,+(1/Math.abs(this.kappa[d])).toFixed(1),Math.round(this.px[d]),Math.round(this.pz[d])]),maxGrade:n,minClearance:Math.sqrt(o),clearanceAt:a,maxElevation:l,curbRuns:this.curbRuns.length,gridStraight:u,gridMinRadius:+(1/Math.max(c,1e-9)).toFixed(0),gridBehindLine:14}}};function Nu(i,t){let e=i.length,n=new Float32Array(e),s=0;for(let r=-t;r<=t;r++)s+=i[(r+e)%e];for(let r=0;r<e;r++)n[r]=s/(2*t+1),s+=i[(r+t+1)%e]-i[(r-t+e)%e];return n}function Yx(i,t){let e=i.length,n=new Float32Array(e);for(let s=0;s<e;s++){let r=0;for(let o=-t;o<=t;o++)r=Math.max(r,Math.abs(i[(s+o+e)%e]));n[s]=r}return n}function yn(i,t,{from:e=0,to:n=i.N,vScale:s=0,worldUV:r=0,flip:o=!1,rubberVertexColor:a=!1}={}){let l=i.N,c=t.length,u=n-e+1,h=new Float32Array(u*c*3),d=new Float32Array(u*c*2),f=new Float32Array(u*c*3),p=a?new Float32Array(u*c*3):null;for(let m=0;m<u;m++){let y=e+m,_=(y%l+l)%l,v=y*i.ds,A=i.kd[(_+14)%l],b=ct((Math.abs(i.ks[_])*.65+A*.45)*28,0,1),S=i.lineLat?i.lineLat[_]:0;for(let T=0;T<c;T++){let M=t[T],E=(m*c+T)*3,I=i.px[_]+i.rx[_]*M.lat,P=i.py[_]+M.dy,U=i.pz[_]+i.rz[_]*M.lat;h[E]=I,h[E+1]=P,h[E+2]=U;let N=(m*c+T)*2;if(r?(d[N]=I*r,d[N+1]=U*r):(d[N]=M.u,d[N+1]=v*s%64),M.nr?(f[E]=i.rx[_]*M.nr,f[E+1]=0,f[E+2]=i.rz[_]*M.nr):(f[E]=0,f[E+1]=1,f[E+2]=0),p){let k=Math.abs(M.lat-S),O=Math.exp(-(k*k)/(2*2.4*2.4)),j=1-b*O*.24;p[E]=j,p[E+1]=j,p[E+2]=j*1.01}}}let x=[];for(let m=0;m<u-1;m++)for(let y=0;y<c-1;y++){let _=m*c+y,v=_+1,A=_+c,b=A+1;o?x.push(_,A,b,_,b,v):x.push(_,b,A,_,v,b)}let g=new He;return g.setAttribute("position",new pe(h,3)),g.setAttribute("uv",new pe(d,2)),g.setAttribute("normal",new pe(f,3)),p&&g.setAttribute("color",new pe(p,3)),g.setIndex(x),g}function Zx(){let i=me(256,64),t=i.getContext("2d");for(let e=0;e<4;e++)for(let n=0;n<16;n++)t.fillStyle=(n+e)%2?"#14161a":"#ecece8",t.fillRect(n*16,e*16,16,16);return t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(0,0,256,3),t.fillRect(0,61,256,3),ge(i,{srgb:!0,aniso:8,clampU:!0})}function $x(){let i=me(128,256),t=i.getContext("2d");return t.clearRect(0,0,128,256),t.fillStyle="rgba(238, 238, 234, 0.86)",t.fillRect(8,10,112,16),t.fillRect(8,10,12,170),t.fillRect(108,10,12,170),ge(i,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function Jx(){let i=me(64,64),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"#c6cad2"),e.addColorStop(.18,"#7d828c"),e.addColorStop(.32,"#e2e6ee"),e.addColorStop(.5,"#6a6f78"),e.addColorStop(.68,"#e2e6ee"),e.addColorStop(.84,"#7d828c"),e.addColorStop(1,"#c6cad2"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(30,34,40,0.32)",t.fillRect(0,0,2,64),t.fillStyle="rgba(240,244,250,0.28)",t.fillRect(2,0,1,64),ge(i,{srgb:!0,aniso:8})}function Kx(){let e=me(1024,256),n=e.getContext("2d");n.fillStyle="#1b1f26",n.fillRect(0,0,1024,256);let s=n.createLinearGradient(0,18,0,96);s.addColorStop(0,"#2a3e54"),s.addColorStop(.5,"#131d29"),s.addColorStop(1,"#202c3a"),n.fillStyle=s,n.fillRect(16,22,992,74),n.fillStyle="rgba(180,215,255,0.08)";for(let a=0;a<1024;a+=90)n.beginPath(),n.moveTo(a,22),n.lineTo(a+36,22),n.lineTo(a+10,96),n.lineTo(a-26,96),n.closePath(),n.fill();n.fillStyle="#12151a";for(let a=16;a<=1008;a+=48)n.fillRect(a,22,4,74);n.fillStyle="#e01e32",n.fillRect(0,102,1024,10),n.fillStyle="#d4d8df",n.fillRect(0,112,1024,4);let r=10,o=984/r;for(let a=0;a<r;a++){let l=20+a*o+6,c=o-12,u=a%3!==1;if(n.fillStyle="#0e1014",n.fillRect(l,122,c,18),n.fillStyle="#e8ecf2",n.font='700 12px "Helvetica Neue", sans-serif',n.textAlign="center",n.fillText(`PIT ${String(a+1).padStart(2,"0")}`,l+c/2,135),u){let h=n.createLinearGradient(0,144,0,250);h.addColorStop(0,"#ffd89a"),h.addColorStop(.22,"#5a4630"),h.addColorStop(1,"#121418"),n.fillStyle=h,n.fillRect(l,144,c,106),n.fillStyle="#fff3d6",n.fillRect(l+10,147,c-20,4),n.fillStyle="#1b1d22",n.fillRect(l+8,206,18,44),n.fillStyle="#b81d2c",n.fillRect(l+c-26,212,18,38)}else{n.fillStyle="#333842",n.fillRect(l,144,c,106),n.fillStyle="rgba(0,0,0,0.28)";for(let h=152;h<248;h+=8)n.fillRect(l,h,c,2)}}return ge(e,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function vn(i,t,e=.06){let n=new D(...i),s=new D(...t),r=s.clone().sub(n),o=new Bt(e,e,r.length(),6);return o.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),r.normalize())),o.translate((n.x+s.x)/2,(n.y+s.y)/2,(n.z+s.z)/2),o}function Qx(i){let t=i.N,e=[],n=new Uint8Array(t),s=Array.from({length:t},(r,o)=>o).sort((r,o)=>Math.abs(i.ks[o])-Math.abs(i.ks[r]));for(let r of s){if(Math.abs(i.ks[r])<.011)break;if(n[r])continue;e.push({idx:r,s:r*i.ds,k:i.ks[r]});let o=Math.round(75/i.ds);for(let a=-o;a<=o;a++)n[(r+a+t)%t]=1;if(e.length>=9)break}return e}function Fu(i,t,e){let n=new Zt;n.name="track";let s=i.def,r=s.surface==="asphalt",o=t.aniso,a=i.halfWidth,l=i.barrierLat,c=i.N,u;if(r){let Z=Tu(o),st=di(256,1.35,28,3);st.repeat.set(2,3),u=new Ut({map:Z.map,roughnessMap:Z.roughnessMap,normalMap:st,normalScale:new X(.32,.32),roughness:1,metalness:0,envMapIntensity:.65,vertexColors:!0})}else{let Z=s.surface==="dirt"?Cu(o):Iu(o),st=di(256,s.surface==="dirt"?2.2:1.7,24,3);st.repeat.set(2,3),u=new Ut({map:Z.map,roughnessMap:Z.roughnessMap,normalMap:st,normalScale:new X(.55,.55),roughness:1,metalness:0,envMapIntensity:s.surface==="gravel"?.55:.28})}let h=r?[{lat:-a,dy:0,u:0},{lat:-a*.5,dy:0,u:.25},{lat:0,dy:0,u:.5},{lat:a*.5,dy:0,u:.75},{lat:a,dy:0,u:1}]:[{lat:-a,dy:0,u:0},{lat:a,dy:0,u:1}],d=new K(yn(i,h,{vScale:1/s.tileLength,rubberVertexColor:r}),u);if(d.receiveShadow=!0,d.name="road",n.add(d),!r){let Z=Pu(s.surface,o),st=new Ut({map:Z,transparent:!0,roughness:.96,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ht=[{lat:a-.55,dy:.008,u:0},{lat:a+1.55,dy:-.045,u:1}],lt=[{lat:-a-1.55,dy:-.045,u:1},{lat:-a+.55,dy:.008,u:0}],_t=new K(yn(i,ht,{vScale:1/6}),st),W=new K(yn(i,lt,{vScale:1/6}),st);_t.receiveShadow=!0,W.receiveShadow=!0,n.add(_t,W)}let f=new K(yn(i,[{lat:-a+.3,dy:.014,u:0},{lat:a-.3,dy:.014,u:1}],{from:0,to:3,vScale:1/3.2}),new Ut({map:Zx(),roughness:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));f.receiveShadow=!0,n.add(f);let p=new fe,x=new Ge,g=new D(0,1,0),m=new D(1,1,1),y={};if(r){let Z=new Ut({map:$x(),transparent:!0,roughness:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),st=new Se(2.5,4.8);st.rotateX(-Math.PI/2);for(let ht=0;ht<6;ht++){let lt=i.gridSlot(ht),_t=new K(st,Z);_t.position.set(lt.x,lt.y+.015,lt.z),_t.rotation.y=lt.yaw,_t.receiveShadow=!0,n.add(_t)}}if(r){let Z=new Ut({map:Lu(o),roughness:.62,envMapIntensity:.65}),st=i.curbWidth,ht=[{lat:a-.04,dy:.012,u:0},{lat:a+st*.45,dy:.068,u:.45},{lat:a+st,dy:.082,u:1}],lt=[{lat:-a+.04,dy:.012,u:0},{lat:-a-st*.45,dy:.068,u:.45},{lat:-a-st,dy:.082,u:1}],_t=[];for(let[et,L]of i.curbRuns)_t.push(yn(i,ht,{from:et,to:L,vScale:1/3.6})),_t.push(yn(i,lt,{from:et,to:L,vScale:1/3.6,flip:!0})),_t.push(yn(i,[{lat:a+st,dy:-.02,u:0,nr:1},{lat:a+st,dy:.082,u:1,nr:1}],{from:et,to:L})),_t.push(yn(i,[{lat:-a-st,dy:.082,u:1,nr:-1},{lat:-a-st,dy:-.02,u:0,nr:-1}],{from:et,to:L}));let W=new K(he(_t),Z);W.receiveShadow=!0,n.add(W)}let _=e,v=i.curbWidth,A=s.runoff+1,b=[{lat:a+v*.5,dy:-.01},{lat:a+1.5,dy:-.06},{lat:a+6,dy:-.2},{lat:a+A,dy:-.29}],S=[{lat:-a-v*.5,dy:-.01},{lat:-a-1.5,dy:-.06},{lat:-a-6,dy:-.2},{lat:-a-A,dy:-.29}];for(let[Z,st]of[[b,!1],[S,!0]]){let ht=new K(yn(i,Z,{worldUV:.16666666666666666,flip:st}),_);ht.receiveShadow=!0,n.add(ht)}let T=new Ut({color:2501169,metalness:.86,roughness:.36}),M=new Ut({color:8094092,metalness:.82,roughness:.42}),E=new Ut({color:8027780,roughness:.92,metalness:.02}),I=Qx(i);if(r){let Z=new Ut({map:Jx(),metalness:.82,roughness:.36,envMapIntensity:1.15,side:De}),st=[{lat:l,dy:.44,u:0,nr:-1},{lat:l-.1,dy:.56,u:.25,nr:-1},{lat:l-.1,dy:.74,u:.5,nr:-1},{lat:l,dy:.86,u:.75,nr:-1}],ht=[{lat:-l,dy:.44,u:0,nr:1},{lat:-l+.1,dy:.56,u:.25,nr:1},{lat:-l+.1,dy:.74,u:.5,nr:1},{lat:-l,dy:.86,u:.75,nr:1}],lt=new K(yn(i,st,{vScale:1/4,flip:!0}),Z),_t=new K(yn(i,ht,{vScale:1/4}),Z);lt.castShadow=!0,_t.castShadow=!0,n.add(lt,_t);let W=[{lat:l+.02,dy:-.05,u:0,nr:-1},{lat:l+.02,dy:.42,u:1,nr:-1}],et=[{lat:-l-.02,dy:.42,u:1,nr:1},{lat:-l-.02,dy:-.05,u:0,nr:1}];n.add(new K(yn(i,W,{vScale:1/6}),E)),n.add(new K(yn(i,et,{vScale:1/6}),E));let L=4,At=Math.floor(i.length/L),ut=new Ht(.11,1.25,.14),St=new Xe(ut,M,At*2),pt=0;for(let wt of[1,-1])for(let at=0;at<At;at++)i.worldAt(at*L,wt*(l+.08),y),x.setFromAxisAngle(g,y.yaw),p.compose(new D(y.x,y.y+.22,y.z),x,m),St.setMatrixAt(pt++,p);St.castShadow=!0,n.add(St);let Rt=he([new Bt(.36,.36,.34,14).translate(0,.17,0),new Bt(.36,.36,.34,14).translate(0,.52,0),new Bt(.35,.35,.32,14).translate(0,.86,0)]),xt=[];for(let wt=0;wt<c;wt+=2){let at=i.ks[wt];if(Math.abs(at)>.0115){let Mt=Math.sign(at);xt.push({s:wt*i.ds,side:Mt,red:Math.floor(wt/4)%2===0})}}if(xt.length>0){let wt=new Ut({color:16777215,roughness:.88,metalness:.02}),at=new Xe(Rt,wt,xt.length),Mt=new bt(13114924),Jt=new bt(15132386);for(let rt=0;rt<xt.length;rt++){let vt=xt[rt];i.worldAt(vt.s,vt.side*(l-.52),y),x.setFromAxisAngle(g,y.yaw),p.compose(new D(y.x,y.y-.28,y.z),x,m),at.setMatrixAt(rt,p),at.setColorAt(rt,vt.red?Mt:Jt)}at.castShadow=!0,at.receiveShadow=!0,n.add(at)}let R=new Se(1.4,1.4),w={150:new Ut({map:ko(150),roughness:.5,side:De}),100:new Ut({map:ko(100),roughness:.5,side:De}),50:new Ut({map:ko(50),roughness:.5,side:De})},z=new Ut({map:mr(-1),roughness:.45,side:De}),$=new Ut({map:mr(1),roughness:.45,side:De}),it=new Se(6.8,1.65),Q=new Bt(.05,.05,1.6,6);for(let wt of I){let at=Math.sign(wt.k);for(let Pt of[150,100,50]){let jt=(wt.s-Pt+i.length)%i.length;if(jt<180||jt>i.length-120)continue;let Qt=i.worldAt(jt,at*(l-.8),y),ue=new Zt;ue.position.set(Qt.x,Qt.y-.25,Qt.z),ue.rotation.y=Qt.yaw+Math.PI;let F=new K(R,w[Pt]);F.position.y=1.45,F.castShadow=!0,ue.add(F);let dt=new K(Q,T);dt.position.set(0,.8,-.06),ue.add(dt),n.add(ue)}let Mt=i.worldAt(wt.s,at*(l+.55),y),Jt=new Zt;Jt.position.set(Mt.x,Mt.y-.15,Mt.z);let rt=wt.idx,vt=-at*i.rx[rt]-i.tx[rt]*.55,kt=-at*i.rz[rt]-i.tz[rt]*.55;Jt.rotation.y=Math.atan2(vt,kt);let Vt=new K(it,at>0?z:$);Vt.position.y=1.65,Vt.castShadow=!0,Jt.add(Vt);for(let Pt of[-2.4,2.4]){let jt=new K(Q,T);jt.position.set(Pt,.85,-.08),Jt.add(jt)}n.add(Jt)}}else{let st=Math.floor(i.length/5),ht=new Bt(.06,.075,1.25,6),lt=new Ut({color:s.surface==="gravel"?5653040:7031600,roughness:.94}),_t=new Xe(ht,lt,st*2),W=0;for(let pt of[1,-1])for(let Rt=0;Rt<st;Rt++){i.worldAt(Rt*5,pt*(l+.1),y);let xt=(Rt*37+(pt>0?13:29))%17/17-.5;x.setFromEuler(new en(xt*.08,y.yaw+xt*.35,xt*.07)),p.compose(new D(y.x,y.y+.22+xt*.06,y.z),x,m),_t.setMatrixAt(W++,p)}_t.castShadow=!0,n.add(_t);let et=new Ut({color:3289134,roughness:.65,metalness:.35,side:De});for(let pt of[.42,.66,.9])for(let Rt of[1,-1]){let xt=Rt*l;n.add(new K(yn(i,[{lat:xt,dy:pt-.016,u:0,nr:-Rt},{lat:xt,dy:pt+.016,u:1,nr:-Rt}],{flip:Rt>0}),et))}let L=new Ut({map:mr(-1),roughness:.55,side:De}),At=new Ut({map:mr(1),roughness:.55,side:De}),ut=new Se(4.2,1.2),St=new Bt(.045,.055,1.6,6);for(let pt of I){let Rt=Math.sign(pt.k),xt=i.worldAt(pt.s,Rt*(l+.45),y),R=pt.idx,w=-Rt*i.rx[R]-i.tx[R]*.5,z=-Rt*i.rz[R]-i.tz[R]*.5,$=new Zt;$.position.set(xt.x,xt.y-.1,xt.z),$.rotation.y=Math.atan2(w,z);let it=new K(ut,Rt>0?L:At);it.position.y=1.45,it.castShadow=!0,$.add(it);for(let Q of[-1.4,1.4]){let wt=new K(St,lt);wt.position.set(Q,.75,-.06),$.add(wt)}n.add($)}}let P=new Zt,U=i.worldAt(0,0,y);P.position.set(U.x,U.y,U.z),P.rotation.y=U.yaw;let N=a+2,k=[];if(r){for(let ht of[-1,1]){let lt=ht*N;for(let W of[-.36,.36])for(let et of[-.36,.36])k.push(vn([lt+W,0,et],[lt+W,7.6,et],.075));for(let W=.6;W<7.2;W+=1.4)k.push(vn([lt-.36,W,-.36],[lt+.36,W+1.4,-.36],.042)),k.push(vn([lt-.36,W,.36],[lt+.36,W+1.4,.36],.042)),k.push(vn([lt-.36,W,-.36],[lt-.36,W+1.4,.36],.042)),k.push(vn([lt+.36,W,-.36],[lt+.36,W+1.4,.36],.042));let _t=new K(new Ht(1.15,.7,1.15),E);_t.position.set(lt,.35,0),_t.castShadow=!0,P.add(_t)}for(let ht of[6.4,7.6])for(let lt of[-.4,.4])k.push(vn([-N,ht,lt],[N,ht,lt],.07));let Z=12;for(let ht=0;ht<Z;ht++){let lt=-N+ht/Z*N*2,_t=-N+(ht+1)/Z*N*2;k.push(vn([lt,6.4,.4],[_t,7.6,.4],.045)),k.push(vn([lt,6.4,-.4],[_t,7.6,-.4],.045)),k.push(vn([lt,7.6,-.4],[_t,7.6,.4],.04))}let st=new K(he(k),T);st.castShadow=!0,P.add(st)}else{let Z=new Ut({color:13114924,roughness:.45,metalness:.25});for(let et of[-1,1]){k.push(vn([et*(N+.4),0,-.32],[et*N,6.8,-.32],.09)),k.push(vn([et*(N+.4),0,.32],[et*N,6.8,.32],.09));for(let At=.5;At<6.4;At+=1.2)k.push(vn([et*(N+.3),At,-.32],[et*(N+.1),At+1.2,.32],.045));let L=new K(new Ht(.65,5.8,.55),Z);L.position.set(et*(N+.2),2.9,0),L.castShadow=!0,P.add(L)}let st=new K(he(k),T);st.castShadow=!0,P.add(st);let ht=new Zt;ht.position.set(-(N+3.2),0,-1.5);let lt=new K(new qn(2.6,1.2,4).rotateY(Math.PI/4),new Ut({color:15131868,roughness:.78}));lt.position.y=3,lt.castShadow=!0,ht.add(lt);let _t=new Bt(.04,.04,2.5,6);for(let et of[-1.6,1.6])for(let L of[-1.6,1.6]){let At=new K(_t,M);At.position.set(et,1.25,L),ht.add(At)}let W=new K(new Ht(2,.9,.8),new Ut({color:2106412,roughness:.7}));W.position.set(0,.45,0),ht.add(W),P.add(ht)}let O=fn(r?"APEX CIRCUIT":s.name,{bg:r?"#0c111a":"#1b120e",fg:"#ffffff",accent:"#e61e32",sub:r?"GRAND PRIX \xB7 START / FINISH":"RALLY STAGE \xB7 START / FINISH"}),j=new Ut({map:O,emissive:new bt(16777215),emissiveMap:O,emissiveIntensity:.28,roughness:.4}),G=new K(new Ht(N*2+.6,1.25,.86),[T,T,T,T,j,j]);G.position.set(0,7.05,0),G.castShadow=!0,P.add(G);let ft=new K(new Ht(a*1.18,.88,.36),new Ut({color:724240,roughness:.5,metalness:.4}));ft.position.set(0,5.75,0),P.add(ft);let It=[],Nt=new Yn(.24,18,12),Kt=new Bt(.29,.29,.28,14,1,!0,-Math.PI*.55,Math.PI*1.1).rotateX(Math.PI/2),de=new Ut({color:1053206,roughness:.6,side:De});for(let Z=0;Z<5;Z++){let st=(Z-2)*(a*1.12/5.2),ht=new Ut({color:2230282,emissive:16718354,emissiveIntensity:0,roughness:.2}),lt=new K(Nt,ht);lt.position.set(st,5.75,-.2),P.add(lt);let _t=new K(Kt,de);_t.position.set(st,5.75,-.3),P.add(_t),It.push(ht)}n.add(P);let tt=r?[fn("APEX MOTORSPORT",{bg:"#101622",accent:"#e61e32",sub:"OFFICIAL CIRCUIT"}),fn("VELOCE TIRES",{bg:"#1a1126",accent:"#ff3898",sub:"RACING COMPOUND"}),fn("NITRO 98",{bg:"#081e36",accent:"#2ec4ff",sub:"HIGH OCTANE"}),fn("YAMAMOTO GT",{bg:"#260b10",accent:"#ff4238",sub:"PERFORMANCE"}),fn("CHRONO LAB",{bg:"#0a2018",accent:"#28d884",sub:"PRECISION TIMING"})]:[fn("BAJA RALLY",{bg:"#24140a",accent:"#ff8a24",sub:"CROSS COUNTRY"}),fn("TERRA 4\xD74",{bg:"#0e1e15",accent:"#56d884",sub:"ALL TERRAIN"}),fn("APEX OFFROAD",{bg:"#181412",accent:"#e61e32",sub:"ENDURANCE STAGE"}),fn("GRAVEL PRO",{bg:"#151920",accent:"#d8dee6",sub:"RALLY SUSPENSION"})],ot=new Ht(r?10.5:8.5,r?1.55:1.35,.16),Tt=r?145:230;for(let Z=0;Z*Tt+90<i.length;Z++){let st=90+Z*Tt;if(r&&st<175)continue;let ht=Math.floor(st/i.ds)%c,lt=i.ks[ht],_t=Math.abs(lt)>.004?Math.sign(lt):-1,W=i.worldAt(st,_t*(l+1.8),y),et=new Zt;et.position.set(W.x,W.y-.18,W.z),et.rotation.y=W.yaw+(_t>0?-Math.PI/2:Math.PI/2);let L=new Ut({map:tt[Z%tt.length],roughness:.45}),At=new K(ot,[T,T,T,T,L,L]);At.position.y=r?.95:.85,At.castShadow=!0,et.add(At),n.add(et)}if(r){let Z=new Zt,st=i.worldAt(95,-(l+9),y);Z.position.set(st.x,st.y-.3,st.z),Z.rotation.y=st.yaw;let ht=132,lt=new Ut({color:15001838,metalness:.55,roughness:.32}),_t=new Ut({color:1974826,roughness:.6,metalness:.4}),W=new je({color:9224424,roughness:.08,metalness:.1,transparent:!0,opacity:.42,envMapIntensity:1.4}),et=new K(new Ht(1,2,ht),E);et.position.set(-1.5,1,0),et.castShadow=!0,et.receiveShadow=!0,Z.add(et);let L=fn("APEX GRAND PRIX  \xB7  MAIN GRANDSTAND",{w:1024,h:128,bg:"#10141c",accent:"#e61e32",font:800}),At=new K(new Se(ht,1.15),new Ut({map:L,roughness:.5}));At.rotation.y=-Math.PI/2,At.position.set(-2.03,1.25,0),Z.add(At);let ut=new K(new Ht(.08,.95,ht-2),W);ut.position.set(-1.85,2.45,0),Z.add(ut);let St=Du();St.repeat.set(9,1);let pt=new Ut({map:St,roughness:.92}),Rt=8;for(let Me=0;Me<Rt;Me++){let gt=-.2+Me*1.65,zt=1.9+Me*.82,Ot=new K(new Ht(1.72,.86,ht),E);Ot.position.set(gt,zt-.43,0),Ot.receiveShadow=!0,Z.add(Ot);let $t=new K(new Se(1.65,ht),pt);$t.rotation.x=-Math.PI/2,$t.position.set(gt,zt+.015,0),Z.add($t)}let xt=new K(new Ht(1.2,10.6,ht),_t);xt.position.set(12.8,5.3,0),xt.castShadow=!0,Z.add(xt);let R=new K(new Ht(4.2,2.8,28),[_t,W,_t,_t,_t,_t]);R.position.set(10.6,9.6,0),Z.add(R);let w=new Zt;w.position.set(5.4,11.4,0),w.rotation.z=-.09;let z=new K(new Ht(18.5,.42,ht+4),lt);z.castShadow=!0,w.add(z);let $=new K(new Ht(.32,.56,ht+4.1),new Ut({color:14687794,roughness:.4}));$.position.set(-9.15,0,0),w.add($);let it=new Ht(17.8,.55,.35),Q=[];for(let Me=-60;Me<=60;Me+=15){let gt=new K(it,T);gt.position.set(0,-.45,Me),w.add(gt),Q.push(vn([12.2,0,Me],[12.2,11.6,Me],.22)),Q.push(vn([12.2,8.2,Me],[4.5,11.2,Me],.14))}Z.add(w);let wt=new K(he(Q),T);wt.castShadow=!0,Z.add(wt),n.add(Z);let at=new Zt,Mt=i.worldAt(75,l+7.8,y);at.position.set(Mt.x,Mt.y-.3,Mt.z),at.rotation.y=Mt.yaw;let Jt=114,rt=Kx(),vt=new Ut({map:rt,emissive:new bt(16773328),emissiveMap:rt,emissiveIntensity:.22,roughness:.48,metalness:.25}),kt=new Ut({color:1909032,roughness:.72,metalness:.3}),Vt=new K(new Ht(11,7.6,Jt),[vt,vt,E,E,kt,kt]);Vt.position.set(0,3.8,0),Vt.castShadow=!0,Vt.receiveShadow=!0,at.add(Vt);let Pt=new K(new Ht(13.8,.55,Jt+2),lt);Pt.position.set(.8,7.8,0),Pt.castShadow=!0,at.add(Pt);let jt=fn("APEX MOTORSPORT  \xB7  PIT LANE & PADDOCK",{w:1024,h:128,bg:"#10141c",accent:"#e61e32",font:800}),Qt=new Ut({map:jt,roughness:.45}),ue=new K(new Ht(.32,1.05,Jt),[Qt,Qt,kt,kt,kt,kt]);ue.position.set(7.65,8.35,0),at.add(ue);let F=new Zt;F.position.set(1.2,0,-Jt*.5-8);let dt=new Ut({color:2896445,roughness:.55,metalness:.35}),J=new K(new Ht(6.4,15.8,8.2),dt);J.position.y=7.9,J.castShadow=!0,F.add(J);let nt=new je({color:1781832,metalness:.25,roughness:.08,clearcoat:1,envMapIntensity:1.7});for(let Me of[-2.4,0,2.4]){let gt=new K(new Ht(6.6,10.5,1.25),nt);gt.position.set(0,6.2,Me),F.add(gt)}for(let Me of[3.8,7.6,11.4]){let gt=new K(new Ht(6.8,.22,8.6),lt);gt.position.y=Me,F.add(gt)}let Ct=new K(new Ht(8.2,3.6,10.2),new je({color:1583934,metalness:.25,roughness:.08,clearcoat:1,envMapIntensity:1.8}));Ct.position.y=13.8,Ct.castShadow=!0,F.add(Ct);let Lt=new K(new Ht(9.2,.55,11.2),lt);Lt.position.y=15.9,F.add(Lt);let te=new K(new Ht(8.6,.28,10.6),new Ut({color:15081010,emissive:15081010,emissiveIntensity:1.2}));te.position.y=11.9,F.add(te);let Re=new K(new Bt(.06,.14,5.5,8),M);Re.position.y=18.8,F.add(Re),at.add(F),n.add(at);let _e=T,xe=new Ut({color:16777215,emissive:new bt(1,.94,.84),emissiveIntensity:3.4,roughness:.2}),ln=[[-60,-(l+5.5)],[20,-(l+5.5)],[170,-(l+5.5)],[250,-(l+5.5)],[-55,l+5],[160,l+5]];for(let[Me,gt]of ln){let zt=(Me+i.length)%i.length,Ot=i.worldAt(zt,gt,y),$t=new Zt;$t.position.set(Ot.x,Ot.y-.25,Ot.z),$t.rotation.y=Ot.yaw+(gt>0?Math.PI:0);let le=new K(new Bt(.14,.3,17,8),_e);le.position.y=8.5,le.castShadow=!0,$t.add(le);let ce=new K(new Ht(2.6,.26,.26),_e);ce.position.set(-1.1,16.9,0),ce.rotation.z=-.22,$t.add(ce);let ye=new K(new Ht(.55,.9,2.8),[_e,xe,_e,_e,_e,_e]);ye.position.set(-2.3,16.4,0),ye.rotation.z=.55,$t.add(ye),n.add($t)}}return{group:n,startLights:It,materials:{roadMat:u,vergeMat:_},dispose:()=>Fo(n)}}var jx=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,ty=`
  uniform vec3 sunDir, zenith, midSky, horizon, sunColor, ground;
  uniform vec3 cloudWarm, cloudShadow;
  uniform float uOvercast, uDisk, uCloudCover, uCloudDensity, uEnvMode;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbmC(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }
  float cloudSample(vec2 p, float cover) {
    vec2 warp = vec2(fbmC(p * 0.45 + vec2(1.7, 9.2)), fbmC(p * 0.45 + vec2(8.3, 2.8)));
    float n = fbmC(p * 0.85 + warp * 0.65);
    float detail = vnoise(p * 3.8 + warp);
    float base = n * 0.82 + detail * 0.18;
    return smoothstep(1.0 - cover, 1.0 - cover + 0.34, base);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float hp = clamp(h, 0.0, 1.0);

    // \u4E09\u6BB5\u5F0F\u745E\u5229\u5927\u6C14\u5782\u76F4\u6E10\u53D8
    vec3 skyLow = mix(horizon, midSky, smoothstep(0.0, 0.28, hp));
    vec3 sky = mix(skyLow, zenith, pow(smoothstep(0.10, 0.95, hp), 0.72));

    float cosA = dot(d, sunDir);
    float sunForward = max(cosA, 0.0);
    // \u592A\u9633\u65B9\u4F4D\u5730\u5E73\u7EBF\u6696\u8272\u6563\u5C04\u5E26
    float sunHorizon = pow(sunForward, 3.0) * exp(-abs(h) * 5.2) * (1.0 - uOvercast * 0.75);
    sky += sunColor * sunHorizon * 0.52;

    // \u7C73\u6C0F\u6563\u5C04\u65E5\u6655
    float mie = (pow(sunForward, 9.0) * 0.24 + pow(sunForward, 110.0) * 1.15) * (1.0 - uOvercast * 0.72);
    vec3 col = sky + sunColor * mie;

    // \u592A\u9633\u5149\u76D8\uFF08\u9AD8\u52A8\u6001 HDR\uFF0C\u4EA4\u7ED9\u591A\u7EA7 Bloom\uFF09
    float disk = smoothstep(0.99925, 0.99968, cosA);
    float sunDiscVal = disk * uDisk;

    // \u7A0B\u5E8F\u5316\u4F53\u79EF\u4E91\u5C42\uFF08\u5E95\u5C42\u79EF\u4E91 + \u9AD8\u7A7A\u5377\u4E91\uFF09
    float cloudOcclude = 0.0;
    if (h > 0.012 && uCloudCover > 0.01) {
      vec2 cp = d.xz / (h + 0.16);
      float cBase = cloudSample(cp * 0.62 + vec2(2.4, -1.3), uCloudCover);
      // \u5411\u592A\u9633\u65B9\u5411\u5355\u6B65\u504F\u79FB\u91C7\u6837\u6A21\u62DF\u4E91\u4F53\u81EA\u9634\u5F71\u4E0E\u5411\u9633\u94F6\u8FB9
      vec2 sunStep = sunDir.xz / max(sunDir.y + 0.45, 0.35);
      float cSun = cloudSample((cp + sunStep * 0.14) * 0.62 + vec2(2.4, -1.3), uCloudCover);
      float lit = clamp((cBase - cSun) * 2.4 + 0.48 + sunForward * 0.22, 0.0, 1.0);
      float silverLining = pow(sunForward, 6.0) * smoothstep(0.05, 0.55, cBase) * (1.0 - cBase * 0.55) * (1.0 - uOvercast * 0.65);

      vec3 cCol = mix(cloudShadow, cloudWarm, lit);
      cCol += sunColor * silverLining * 0.95;

      // \u9AD8\u7A7A\u5377\u4E91\u7EC6\u4E1D
      float cirrus = smoothstep(0.56, 0.86, fbmC(cp * vec2(1.4, 3.6) + vec2(5.1, 2.2))) * 0.26 * (1.0 - uOvercast * 0.5);
      float hFade = smoothstep(0.012, 0.22, h);
      float alpha = clamp((cBase * uCloudDensity + cirrus) * hFade, 0.0, 0.94);

      // \u8FDC\u5904\u4E91\u5C42\u5411\u5730\u5E73\u7EBF\u96FE\u972D\u8FC7\u6E21
      vec3 cloudFinal = mix(horizon * 1.02, cCol, smoothstep(0.02, 0.26, h));
      col = mix(col, cloudFinal, alpha);
      cloudOcclude = alpha * 0.78;
    }

    col += sunColor * sunDiscVal * (1.0 - cloudOcclude);

    // \u5730\u5E73\u7EBF\u67D4\u548C\u5927\u6C14\u96FE\u972D\u5E26
    float haze = exp(-abs(h) * 16.0);
    col = mix(col, mix(horizon, horizon + sunColor * 0.18, pow(sunForward, 2.0)), haze * 0.38);

    // \u8F7B\u5EA6\u9634\u5929\u538B\u8272\uFF08\u4FDD\u7559\u51B7\u9752\u6C1B\u56F4\uFF0C\u4E0D\u53D1\u6B7B\u7070\uFF09
    if (uOvercast > 0.01) {
      float lum = dot(col, vec3(0.28, 0.60, 0.12));
      col = mix(col, vec3(lum * 0.96, lum * 1.01, lum * 1.05), uOvercast * 0.55);
    }

    // \u5730\u5E73\u7EBF\u4EE5\u4E0B\uFF1A\u81EA\u7136\u5927\u5730\u53CD\u5C04\u8272\uFF08\u4F9B PMREM \u73AF\u5883\u8D34\u56FE\u4F7F\u7528\uFF09
    if (h < 0.0) {
      vec3 gCol = mix(ground, horizon * 0.72, exp(h * 9.0));
      col = gCol;
    }

    // PMREM \u6A21\u5F0F\u4E0B\u9002\u5EA6\u5F3A\u5316\u9AD8\u5149\u5BF9\u6BD4\uFF0C\u8BA9\u8F66\u6F06\u53CD\u5C04\u66F4\u9510\u5229\u7ACB\u4F53
    if (uEnvMode > 0.5 && h > 0.0) {
      col *= 1.0 + 0.35 * smoothstep(0.15, 0.7, h);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Cc(i,t,e,n,s){let r=i.attributes.position,o=new Float32Array(r.count*3),a=new bt(t),l=new bt(e),c=new bt;for(let u=0;u<r.count;u++){let h=r.getX(u),d=r.getY(u),f=r.getZ(u),p=ct((d-n)/Math.max(.001,s-n),0,1),x=ct(Math.hypot(h,f)*.55,0,1);c.copy(a).lerp(l,ct(p*.78+x*.25,0,1)),o[u*3]=c.r,o[u*3+1]=c.g,o[u*3+2]=c.b}return i.setAttribute("color",new pe(o,3)),i}function ey(){let i=[{y0:0,h:.34,r:1.08,seg:11},{y0:.19,h:.32,r:.92,seg:11},{y0:.38,h:.3,r:.74,seg:10},{y0:.57,h:.28,r:.52,seg:9},{y0:.76,h:.26,r:.3,seg:8}],t=[];for(let e=0;e<i.length;e++){let n=i[e],s=new qn(n.r,n.h,n.seg*2,3,!1);s.translate(0,n.y0+n.h*.5,0);let r=s.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a),u=r.getZ(a),h=Math.hypot(l,u),d=Math.atan2(u,l);if(h>.03){let g=.62+.5*Math.abs(Math.sin(d*n.seg*.5+e*1.45)),m=.84+.32*Rc(a*13+e*97);l*=g*m,u*=g*m,(c-n.y0)/n.h<.45&&(c-=(.06+.04*Rc(a+e*31))*g),r.setXYZ(a,l,c,u)}let f=ct(c,0,1),p=ct(h/Math.max(.1,n.r),0,1),x=ct(.32+f*.42+p*.32,.28,1.08);o[a*3]=x*.88,o[a*3+1]=x,o[a*3+2]=x*.86}s.setAttribute("color",new pe(o,3)),s.computeVertexNormals(),t.push(s)}return he(t)}function ny(){let i=[[0,.38,0,.78,.62,.78],[.54,.14,.28,.56,.46,.56],[-.52,.18,.34,.58,.46,.54],[.24,.1,-.54,.54,.44,.56],[-.36,.24,-.44,.5,.46,.52],[.08,.68,-.06,.54,.42,.54]],t=[];for(let n=0;n<i.length;n++){let[s,r,o,a,l,c]=i[n],u=new Is(1,2),h=u.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d),p=h.getY(d),x=h.getZ(d),g=.8+qe(f*2.1+n*3.7,p*2.1+x*1.9+n,2)*.38;h.setXYZ(d,f*a*g+s,p*l*g+r,x*c*g+o)}u.computeVertexNormals(),t.push(u)}let e=he(t);return Cc(e,4938818,14411460,-.35,1.05)}function iy(){let i=[new X(.08,0),new X(.42,.12),new X(.48,.32),new X(.42,.56),new X(.28,.78),new X(.12,.94),new X(0,1)],t=new Xn(i,12),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),o=e.getZ(n),a=.82+qe(s*4+r*5,o*4+r*3,2)*.34;e.setXYZ(n,s*a,r,o*a)}return t.computeVertexNormals(),Cc(t,3886392,12111002,0,1)}function sy(){let i=[[0,.36,0,.62,.42,.62],[.44,.24,.22,.44,.3,.4],[-.42,.26,-.2,.46,.32,.44],[.14,.22,-.42,.4,.26,.42],[-.18,.2,.4,.38,.28,.36]],t=[];for(let e=0;e<i.length;e++){let[n,s,r,o,a,l]=i[e],c=new Is(1,1),u=c.attributes.position;for(let h=0;h<u.count;h++){let d=u.getX(h),f=u.getY(h),p=u.getZ(h),x=.7+Rc(h*19+e*131)*.56;u.setXYZ(h,d*o*x+n,Math.max(.02,f*a*x+s),p*l*x+r)}c.computeVertexNormals(),t.push(c)}return Cc(he(t),5391924,14207400,0,.8)}function ry(){let i=[],t=new Bt(.14,.28,2.3,7);t.translate(0,1.15,0),i.push(t);let e=new Bt(.07,.13,1.15,6);e.rotateZ(.45),e.translate(-.28,1.95,.08),i.push(e);let n=new Bt(.06,.12,1.05,6);return n.rotateZ(-.42),n.rotateY(.9),n.translate(.24,1.88,-.14),i.push(n),he(i)}function oy(i){let t=new Is(1,2),e=t.attributes.position;for(let c=0;c<e.count;c++){let u=e.getX(c),h=e.getY(c),d=e.getZ(c),f=1+Math.sin(h*7.5+u*2)*.08,p=.74+No(u*1.4+3.1,d*1.4+h*1.1+5.7,3)*.44,x=h*p*.78;x<-.45&&(x=-.45+(x+.45)*.25),e.setXYZ(c,u*p*f,x,d*p*f)}t.computeVertexNormals();let n=t.attributes.normal,s=new Float32Array(e.count*3),r=new bt(i?5002320:9594954),o=new bt(i?3889202:12618844),a=new bt(i?3028018:6439470),l=new bt;for(let c=0;c<e.count;c++){let u=ct(n.getY(c),0,1),h=Be(-.45,.55,e.getY(c));l.copy(a).lerp(r,h),l.lerp(o,Be(.55,.92,u)*.75),s[c*3]=l.r,s[c*3+1]=l.g,s[c*3+2]=l.b}return t.setAttribute("color",new pe(s,3)),t}function ay(){let i=[];for(let t=0;t<6;t++){let e=t/6*oe+t%2*.22,n=.28+t%3*.14,s=.16,r=.42+t%2*.12,o=new Se(s,r,1,2),a=o.attributes.position,l=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){let u=a.getY(c)+r*.5,h=ct(u/r,0,1);a.setX(c,a.getX(c)*(1-h*.85)),a.setY(c,u),a.setZ(c,h*h*.16);let d=Pe(.35,1.08,h);l[c*3]=d*.95,l[c*3+1]=d,l[c*3+2]=d*.84}o.setAttribute("color",new pe(l,3)),o.rotateX(n),o.rotateY(e),o.translate(Math.cos(e)*.08,0,Math.sin(e)*.08),o.computeVertexNormals(),i.push(o)}return he(i)}function Rc(i){let t=Math.imul(i^73244475,668265261);return t=Math.imul(t^t>>>15,374761393),((t^t>>>16)>>>0)/4294967296}function ku({cx:i,cz:t,rIn:e,rOut:n,segA:s,segR:r,heightScale:o,baseDip:a,freq:l,seed:c,lowCol:u,midCol:h,highCol:d,peakCol:f}){let p=s+1,x=r+1,g=new Float32Array(p*x*3),m=new Float32Array(p*x*2),y=new Float32Array(p*x*3),_=[],v=new bt(u),A=new bt(h),b=new bt(d),S=new bt(f),T=new bt;for(let I=0;I<x;I++){let P=I/r,U=Math.sin(P*Math.PI),N=Pe(e,n,P);for(let k=0;k<p;k++){let O=k/s*oe,j=Math.cos(O),G=Math.sin(O),ft=i+j*N,It=t+G*N,Nt=j*N/l+c,Kt=G*N/l+c*1.37,de=(qe(Nt*.55+3.1,Kt*.55+1.4,3)-.5)*.85,tt=(qe(Nt*.55+7.2,Kt*.55+8.9,3)-.5)*.85,ot=No(Nt+de,Kt+tt,4),Tt=qe(Nt*.42+12,Kt*.42-6,3),Z=.45+.85*Be(.22,.82,Tt),st=(ot*.78+Tt*.22)*Z*o*Math.pow(U,.75)-a*(1-U*.6),ht=I*p+k;g[ht*3]=ft,g[ht*3+1]=st,g[ht*3+2]=It,m[ht*2]=k/s*12,m[ht*2+1]=P*3}}for(let I=0;I<r;I++)for(let P=0;P<s;P++){let U=I*p+P,N=U+1,k=U+p,O=k+1;_.push(U,N,O,U,O,k)}let M=new He;M.setAttribute("position",new pe(g,3)),M.setAttribute("uv",new pe(m,2)),M.setIndex(_),M.computeVertexNormals();let E=M.attributes.normal;for(let I=0;I<g.length/3;I++){let P=g[I*3+1],U=ct(E.getY(I),0,1),N=ct((P+10)/Math.max(40,o*.92),0,1);T.copy(v).lerp(A,Be(.05,.48,N));let k=Be(.86,.42,U);T.lerp(b,k*.55);let O=Be(.58,.92,N)*Be(.45,.88,U);T.lerp(S,O*.72),y[I*3]=T.r,y[I*3+1]=T.g,y[I*3+2]=T.b}return M.setAttribute("color",new pe(y,3)),M}function ly(i,t){return i.onBeforeCompile=e=>{e.uniforms.uRockMap={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec4 tWorldPos = modelMatrix * vec4(transformed, 1.0);
        vTerrainWorldPos = tWorldPos.xyz;
        vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
      `),e.fragmentShader=e.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform sampler2D uRockMap;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNorm;
      `).replace("#include <map_fragment>",`
        #ifdef USE_MAP
          vec2 wp = vTerrainWorldPos.xz;
          // \u4E09\u5C3A\u5EA6\u65CB\u8F6C\u53CD\u5E73\u94FA\uFF0C\u5F7B\u5E95\u6D88\u9664\u8349\u5730\u5468\u671F\u6761\u7EB9
          vec2 uvNear = wp * 0.145;
          mat2 rot37 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
          vec2 uvMid = (rot37 * wp) * 0.032 + vec2(0.37, 0.61);
          vec2 uvFar = (rot37 * rot37 * wp) * 0.0085 + vec2(0.19, 0.83);

          vec4 colNear = texture2D(map, uvNear);
          vec4 colMid = texture2D(map, uvMid);
          vec4 colFar = texture2D(map, uvFar);

          float camDist = length(vViewPosition);
          float farMix = smoothstep(32.0, 210.0, camDist);
          vec3 groundCol = mix(mix(colNear.rgb, colMid.rgb, 0.36), mix(colMid.rgb, colFar.rgb, 0.52), farMix);

          // \u5B8F\u89C2\u5927\u5C3A\u5EA6\u67D4\u548C\u751F\u6001\u660E\u6697\uFF08\u6A21\u62DF\u7530\u91CE/\u5149\u5F71\u6591\u5757\uFF09
          float macro = 0.88 + 0.16 * sin(wp.x * 0.011 + sin(wp.y * 0.009) * 1.4) * cos(wp.y * 0.013 - wp.x * 0.006);
          groundCol *= macro;

          // \u9661\u5CED\u62A4\u5761/\u5D16\u58C1\u81EA\u52A8\u6DF7\u5408\u6C34\u5E73\u5C42\u7406\u5CA9\u77F3\u8D34\u56FE\uFF08\u6839\u6CBB\u659C\u5761\u8349\u76AE\u7AD6\u5411\u62C9\u4E1D\uFF09
          float slope = smoothstep(0.91, 0.68, clamp(vTerrainWorldNorm.y, 0.0, 1.0));
          if (slope > 0.005) {
            vec2 rockUv = vec2((vTerrainWorldPos.x + vTerrainWorldPos.z) * 0.058, vTerrainWorldPos.y * 0.16);
            vec3 rockCol = texture2D(uRockMap, rockUv).rgb;
            groundCol = mix(groundCol, rockCol, slope);
          }

          diffuseColor.rgb *= groundCol;
        #endif
      `)},i.customProgramCacheKey=()=>"apex-terrain-v2",i}function Ou(i,t,e,n){let s=n,r=new Zt;r.name="env";let o=i.N,a=i.barrierLat,l=on(2024),c=i.def.surface==="asphalt",u=1/0,h=-1/0,d=1/0,f=-1/0;for(let gt=0;gt<o;gt++)u=Math.min(u,i.px[gt]),h=Math.max(h,i.px[gt]),d=Math.min(d,i.pz[gt]),f=Math.max(f,i.pz[gt]);let p=(u+h)/2,x=(d+f)/2,g=[],m=[];for(let gt=0;gt<o;gt+=4)g.push([i.px[gt],i.pz[gt]]),m.push(i.py[gt]);let y=g.length;function _(gt,zt){let Ot=1/0,$t=0;for(let le=0;le<y;le++){let ce=gt-g[le][0],ye=zt-g[le][1],ze=ce*ce+ye*ye;ze<Ot&&(Ot=ze,$t=le)}return{d:Math.sqrt(Ot),y:m[$t]}}let v=1e3,A=80,b=2*v/A,S=new Float32Array(A*A);for(let gt=0;gt<A;gt++)for(let zt=0;zt<A;zt++){let Ot=p-v+(zt+.5)*b,$t=x-v+(gt+.5)*b,le=_(Ot,$t);S[gt*A+zt]=le.y*(1-Be(le.d,120,650))}for(let gt=0;gt<6;gt++){let zt=new Float32Array(A*A);for(let Ot=0;Ot<A;Ot++)for(let $t=0;$t<A;$t++){let le=0,ce=0;for(let ye=-1;ye<=1;ye++)for(let ze=-1;ze<=1;ze++){let kn=Ot+ye,fi=$t+ze;kn<0||kn>=A||fi<0||fi>=A||(le+=S[kn*A+fi],ce++)}zt[Ot*A+$t]=le/ce}S=zt}function T(gt,zt){let Ot=(gt-(p-v))/b-.5,$t=(zt-(x-v))/b-.5;Ot=Math.min(A-1.001,Math.max(0,Ot)),$t=Math.min(A-1.001,Math.max(0,$t));let le=Math.floor(Ot),ce=Math.floor($t),ye=Ot-le,ze=$t-ce,kn=S[ce*A+le],fi=S[ce*A+le+1],wr=S[(ce+1)*A+le],ra=S[(ce+1)*A+le+1];return Pe(Pe(kn,fi,ye),Pe(wr,ra,ye),ze)}let M=(gt,zt)=>(qe((gt+100)/340,(zt-50)/340,3)-.5)*s.hills;function E(gt,zt){let Ot=_(gt,zt),$t=T(gt,zt)+M(gt,zt)*Be(Ot.d,30,110),le=1-Be(Ot.d,a+6,a+36),ce=.3*(1-Be(Ot.d,a+6,a+12));return Pe($t,Ot.y,le)-ce}let I=200,P=new Se(2*v,2*v,I,I);P.rotateX(-Math.PI/2);let U=P.attributes.position,N=P.attributes.uv;for(let gt=0;gt<U.count;gt++){let zt=U.getX(gt)+p,Ot=U.getZ(gt)+x;U.setXYZ(gt,zt,E(zt,Ot),Ot),N.setXY(gt,zt/6,Ot/6)}P.computeVertexNormals();let k=Au(e.aniso,s.ground),O=Ru(e.aniso,s.ground),j=di(256,1.05,16,5);j.repeat.set(1,1);let G=ly(new Ut({map:k,normalMap:j,normalScale:new X(.38,.38),roughness:.94,metalness:0,envMapIntensity:.45}),O);G._rockTex=O;let ft=new K(P,G);ft.receiveShadow=!0,ft.name="terrain",r.add(ft);let It=new K(new Rn(6500,48),G);It.rotation.x=-Math.PI/2,It.position.set(p,-4,x),r.add(It);let Nt=ku({cx:p,cz:x,rIn:680,rOut:1180,segA:120,segR:10,heightScale:s.hills/24*95+25,baseDip:14,freq:380,seed:3.2,lowCol:s.nearHill,midCol:s.nearHill,highCol:s.farMountain,peakCol:s.farMountain}),Kt=ku({cx:p,cz:x,rIn:1100,rOut:2350,segA:148,segR:12,heightScale:s.ground==="dry"?320:370,baseDip:24,freq:520,seed:11.7,lowCol:s.nearHill,midCol:s.farMountain,highCol:s.ground==="dry"?8801590:5397864,peakCol:s.peakColor}),de=new Ut({vertexColors:!0,roughness:.96,metalness:0,envMapIntensity:.35});r.add(new K(Nt,de),new K(Kt,de));let tt=Math.round(s.treeCount*e.trees),ot=new fe,Tt=new Ge,Z=new en,st=new bt,ht=new D,lt=new D,_t=s.trees==="pine",W=s.trees==="scrub",et=_t?new Bt(.11,.25,2.5,7).translate(0,1.25,0):ry(),L=new Xe(et,new Ut({color:_t?3811870:4929576,roughness:.95}),Math.max(1,tt)),At=_t?ey():W?sy():ny(),ut=_t?di(128,1.6,26,44):null;ut&&ut.repeat.set(3,3);let St=new Xe(At,new Ut({color:16777215,vertexColors:!0,roughness:.94,envMapIntensity:_t?.32:.5,...ut?{normalMap:ut,normalScale:new X(.75,.75)}:{}}),Math.max(1,tt)),pt=c?Math.round(240*e.trees):0,Rt=null;pt>0&&(Rt=new Xe(iy(),new Ut({color:16777215,vertexColors:!0,roughness:.9,envMapIntensity:.45}),pt));let xt=a+(_t?2.6:W?2.8:9),R={},w=0,z=0;for(;w<tt&&z<tt*30;){z++;let gt,zt;if(_t&&l()<.72?(i.worldAt(l()*i.length,(l()<.5?-1:1)*(xt+l()*l()*72),R),gt=R.x,zt=R.z):W&&l()<.45?(i.worldAt(l()*i.length,(l()<.5?-1:1)*(xt+l()*l()*55),R),gt=R.x,zt=R.z):(gt=p+(l()*2-1)*960,zt=x+(l()*2-1)*960),c&&gt>-270&&gt<270&&zt>-100&&zt<78||_(gt,zt).d<xt)continue;let $t=E(gt,zt),le=(l()-.5)*.08,ce=(l()-.5)*.08;if(Z.set(le,l()*oe,ce),Tt.setFromEuler(Z),_t){let ye=7+l()*6.5,ze=1.9+l()*1.4;ot.compose(ht.set(gt,$t-.15,zt),Tt,lt.set(ze*.42,ye*.14,ze*.42)),L.setMatrixAt(w,ot),ot.compose(ht.set(gt,$t+1.2+ye*.05,zt),Tt,lt.set(ze,ye,ze)),St.setMatrixAt(w,ot),st.setHSL(.35+l()*.06,.3+l()*.14,.16+l()*.1)}else if(W){let ye=1.1+l()*1.6,ze=.75+l()*.9;ot.compose(ht.set(gt,$t-.2,zt),Tt,lt.set(.001,.001,.001)),L.setMatrixAt(w,ot),ot.compose(ht.set(gt,$t-.05,zt),Tt,lt.set(ye,ze,ye)),St.setMatrixAt(w,ot),st.setHSL(.08+l()*.11,.24+l()*.18,.22+l()*.13)}else{let ye=2.6+l()*2.5,ze=2.6+l()*2;ot.compose(ht.set(gt,$t-.1,zt),Tt,lt.set(ye*.45,ze*.52,ye*.45)),L.setMatrixAt(w,ot),ot.compose(ht.set(gt,$t+ze*.95,zt),Tt,lt.set(ye,ze*.95,ye)),St.setMatrixAt(w,ot),st.setHSL(.21+l()*.11,.32+l()*.18,.22+l()*.12)}St.setColorAt(w,st),w++}L.count=w,St.count=w,L.castShadow=!W,St.castShadow=!0,L.receiveShadow=!0,St.receiveShadow=!0,r.add(L,St);let $=0;if(Rt){let gt=0;for(;$<pt&&gt<pt*20;){gt++;let zt=l()*i.length,Ot=l()<.5?-1:1;if(i.worldAt(zt,Ot*(a+11+l()*48),R),R.x>-240&&R.x<240&&R.z>-85&&R.z<68||_(R.x,R.z).d<a+10)continue;let $t=E(R.x,R.z),le=7.5+l()*5,ce=1.6+l()*.9;Z.set((l()-.5)*.04,l()*oe,(l()-.5)*.04),Tt.setFromEuler(Z),ot.compose(ht.set(R.x,$t-.1,R.z),Tt,lt.set(ce,le,ce)),Rt.setMatrixAt($,ot),st.setHSL(.28+l()*.06,.28+l()*.12,.17+l()*.08),Rt.setColorAt($,st),$++}Rt.count=$,Rt.castShadow=!0,Rt.receiveShadow=!0,r.add(Rt)}let it=Math.round((c?750:1250)*e.trees),Q=ay(),wt=new Ut({color:16777215,vertexColors:!0,roughness:.92,side:De,envMapIntensity:.35}),at=new Xe(Q,wt,Math.max(1,it)),Mt=0;for(let gt=0;gt<it;gt++){let zt=l()*i.length,Ot=l()<.5?-1:1,$t=c?a-.8+l()*3.5:i.halfWidth+.65+l()*(i.def.runoff+5);if(i.worldAt(zt,Ot*$t,R),c&&R.x>-180&&R.x<190&&Math.abs(R.z)<42)continue;let le=c?R.y-.26:E(R.x,R.z),ce=(_t?1.15:W?1.05:.85)*(.65+l()*.95);Z.set(0,l()*oe,0),Tt.setFromEuler(Z),ot.compose(ht.set(R.x,le,R.z),Tt,lt.set(ce*(.8+l()*.6),ce,ce*(.8+l()*.6))),at.setMatrixAt(Mt,ot),s.ground==="dry"?st.setHSL(.1+l()*.05,.34+l()*.14,.34+l()*.14):s.ground==="moss"?st.setHSL(.28+l()*.08,.32+l()*.14,.2+l()*.1):st.setHSL(.22+l()*.07,.36+l()*.14,.26+l()*.12),at.setColorAt(Mt,st),Mt++}at.count=Mt,at.receiveShadow=!0,r.add(at);let Jt=Math.round(s.rocks*e.trees),rt=null;if(Jt>0){let gt=oy(s.ground==="moss");rt=new Xe(gt,new Ut({vertexColors:!0,roughness:.92,envMapIntensity:.35}),Jt);for(let zt=0;zt<Jt;zt++){let Ot,$t;if(l()<.65)i.worldAt(l()*i.length,(l()<.5?-1:1)*(a+1.2+l()*3.8),R),Ot=R.x,$t=R.z;else for(let ye=0;ye<20&&(i.worldAt(l()*i.length,(l()<.5?-1:1)*(a+5+l()*65),R),Ot=R.x,$t=R.z,!(_(Ot,$t).d>a+5));ye++);let le=E(Ot,$t),ce=(s.ground==="moss"?.9:.6)+l()*(s.ground==="moss"?1.6:1.3);Z.set((l()-.5)*.45,l()*oe,(l()-.5)*.45),Tt.setFromEuler(Z),ot.compose(ht.set(Ot,le+ce*.18,$t),Tt,lt.set(ce*(.85+l()*.65),ce*(.55+l()*.55),ce*(.85+l()*.65))),rt.setMatrixAt(zt,ot)}rt.castShadow=!0,rt.receiveShadow=!0,r.add(rt)}let vt=s.sky,kt=new D(...s.sunDir).normalize(),Vt={sunDir:{value:kt.clone()},zenith:{value:new D(...vt.zenith)},midSky:{value:new D(...vt.mid||vt.horizon)},horizon:{value:new D(...vt.horizon).multiplyScalar(vt.horizonGain||1)},sunColor:{value:new D(...vt.sun)},ground:{value:new D(...vt.ground)},cloudWarm:{value:new D(...vt.cloudWarm||[1,.95,.9])},cloudShadow:{value:new D(...vt.cloudShadow||[.35,.42,.52])},uOvercast:{value:vt.overcast},uDisk:{value:vt.disk},uCloudCover:{value:vt.cloudCover??.45},uCloudDensity:{value:vt.cloudDensity??.72},uEnvMode:{value:0}},Pt=new Qe({uniforms:Vt,vertexShader:jx,fragmentShader:ty,side:rn,depthWrite:!1,fog:!1}),jt=new K(new Yn(7e3,40,20),Pt);jt.name="sky",jt.frustumCulled=!1,jt.renderOrder=-10,r.add(jt);let Qt=new Ai;Vt.uEnvMode.value=1,Qt.add(new K(new Yn(50,32,16),Pt));let ue=new As(t),F=ue.fromScene(Qt,.015,.1,100);ue.dispose(),Vt.uEnvMode.value=0;let dt=new bo(new bt(...s.sunColor),s.sunIntensity);dt.castShadow=!0,dt.shadow.mapSize.set(e.shadow,e.shadow),dt.shadow.camera.left=-70,dt.shadow.camera.right=70,dt.shadow.camera.top=70,dt.shadow.camera.bottom=-70,dt.shadow.camera.near=1,dt.shadow.camera.far=700,dt.shadow.bias=-35e-5,dt.shadow.normalBias=.18,dt.shadow.camera.updateProjectionMatrix(),r.add(dt),r.add(dt.target);let J=new Eo(s.hemiSky??9156336,s.hemiGround??3814440,s.hemiIntensity??.7);r.add(J);let nt=new dr(16770756,0,18,1.4),Ct=new dr(9356031,0,18,1.4);r.add(nt,Ct);function Lt(gt,zt){if(!gt||zt<=.005){nt.intensity=0,Ct.intensity=0;return}let Ot=Math.sin(gt.yaw),$t=Math.cos(gt.yaw),le=-$t,ce=Ot;nt.position.set(gt.x-Ot*3.6+le*3.2,gt.y+3,gt.z-$t*3.6+ce*3.2),Ct.position.set(gt.x+Ot*3.8-le*3.4,gt.y+2.2,gt.z+$t*3.8-ce*3.4),nt.intensity=16*zt,Ct.intensity=10*zt}let te=new D(kt.z,0,-kt.x).normalize(),Re=new D().crossVectors(kt,te).normalize(),_e=new D;function xe(gt,zt){let Ot=140/e.shadow;_e.copy(gt).add(zt);let $t=Math.round(_e.dot(te)/Ot)*Ot,le=Math.round(_e.dot(Re)/Ot)*Ot,ce=_e.dot(kt);_e.set(0,0,0).addScaledVector(te,$t).addScaledVector(Re,le).addScaledVector(kt,ce),dt.target.position.copy(_e),dt.position.copy(_e).addScaledVector(kt,320),dt.target.updateMatrixWorld()}function ln(gt){dt.shadow.mapSize.x!==gt.shadow&&(dt.shadow.mapSize.set(gt.shadow,gt.shadow),dt.shadow.map&&(dt.shadow.map.dispose(),dt.shadow.map=null));let zt=Math.round(s.treeCount*gt.trees);L.count=Math.min(w,zt),St.count=Math.min(w,zt),Rt&&(Rt.count=Math.min($,Math.round(240*gt.trees))),at.count=Math.min(Mt,Math.round((c?750:1250)*gt.trees))}let Me=s.fogColor||[vt.horizon[0],vt.horizon[1],vt.horizon[2]];return{group:r,sky:jt,sun:dt,sunDir:kt,envRT:F,terrainMat:G,heightAt:E,updateShadow:xe,updateShowroomLight:Lt,setQuality:ln,theme:s,fogColor:new bt(Me[0],Me[1],Me[2]),fogDensity:s.fogDensity,center:[p,x]}}var cy=9.81,Go=class{constructor(t,{isPlayer:e=!1}={}){this.track=t,this.isPlayer=e,this.spec=Ue.sport,this.surface=t.surface||"asphalt",this.onLoose=!1,this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vF=0,this.vL=0,this.steer=0,this.idx=-1,this.s=0,this.lat=0,this.grade=0,this.onRoad=!0,this.onCurb=!1,this.onGrass=!1,this.nitro=be.nitro.start,this.boosting=!1,this.gear=1,this.rpm=be.rpmIdle,this.wheelAngle=0,this.slip=0,this.wheelspin=0,this.wallHit=0,this.wallScrape=0,this.bump=0,this.accelSmoothed=0,this.yawRateSmoothed=0,this.braking=!1,this.throttle=0,this.brake=0,this.handbrake=!1,this.slipstream=!1,this.input={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1}}get speed(){return Math.hypot(this.vx,this.vz)}place(t,e=0){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.vx=Math.sin(t.yaw)*e,this.vz=Math.cos(t.yaw)*e,this.vF=e,this.vL=0,this.steer=0,this.idx=-1,this.wallHit=0,this.wallScrape=0,this.slip=0,this.updateTrackInfo()}updateTrackInfo(){let t=this.track.nearest(this.x,this.z,this.idx);this.idx=t.idx,this.s=t.s,this.lat=t.lat,this.y=t.y,this.grade=t.grade;let e=Math.abs(t.lat);return this.onRoad=e<=this.track.halfWidth+.25,this.onCurb=this.track.onCurb(t.idx,t.lat),this.onGrass=!this.onRoad&&!this.onCurb,this.surface=this.track.surface||"asphalt",this.onLoose=this.onRoad&&bc[this.surface].dust>0,t}surfaceFactors(){let t=be,e=bc[this.surface],n=!!this.spec.offroad,s=this.track.def.offroadPenalty??1,r=(o,a)=>o+(a-o)*s;return{aLat:n?1:e.aLat,grip:n?e.grip+(1-e.grip)*.5:e.grip,drag:e.drag,grassALat:r(1,t.grass.aLat),grassAccel:r(1,t.grass.accel),grassGrip:r(1,t.grass.grip),grassDrag:t.grass.drag*s,grassDragV:t.grass.dragV*s}}step(t,e){let n=be,s=this.track,r=this.surfaceFactors(),o=this.throttle=ct(e.throttle,0,1),a=this.brake=ct(e.brake,0,1),l=this.handbrake=!!e.handbrake;this.braking=a>.1&&this.vF>.5,this.wallHit=0,this.wallScrape=0;let c=Math.sin(this.yaw),u=Math.cos(this.yaw),h=this.vx*c+this.vz*u,d=!!e.nitro&&this.nitro>0&&o>.5&&h>2;this.boosting=d,d&&(this.nitro=Math.max(0,this.nitro-n.nitro.drain*t));let f=d?n.nitro.accel:1,p=n.vMax*(d?n.nitro.vMax:1),x=Pe(n.steerMaxLow,n.steerMaxHigh,ct(Math.abs(h)/n.steerHighSpeed,0,1)),g=ct(e.steer,-1,1)*x,m=Math.abs(g)>Math.abs(this.steer)?n.steerIn:n.steerOut;this.steer+=(g-this.steer)*(1-Math.exp(-m*t));let y=h/n.wheelBase*Math.tan(this.steer),_=this.onGrass?r.grassALat:this.onCurb?.85:r.aLat,v=n.aLatMax*_/Math.max(Math.abs(h),3);y=ct(y,-v,v),l&&Math.abs(h)>4&&(y*=1.35),this.yaw+=y*t,c=Math.sin(this.yaw),u=Math.cos(this.yaw);let A=-u,b=c,S=this.vx*c+this.vz*u,T=this.vx*A+this.vz*b,M=Math.abs(T),E=c*s.tx[this.idx]+u*s.tz[this.idx],I=0;if(o>0&&S>=-.5){let N=ct(1-(Math.max(S,0)/p)**2,0,1);I+=n.accel*(this.onGrass?r.grassAccel:1)*f*N**n.accelFalloff*o}if(a>0&&(S>.5?I-=n.brake*a:S>-n.reverseMax&&o===0&&(I-=n.accel*.75*a)),o===0&&a===0){let N=n.coast+n.coastV*Math.abs(S);I-=Math.sign(S)*Math.min(N,Math.abs(S)/t)}if(this.onGrass){let N=r.grassDrag+r.grassDragV*S*S;I-=Math.sign(S)*Math.min(N,Math.abs(S)/t)}else r.drag&&(I-=Math.sign(S)*Math.min(r.drag,Math.abs(S)/t));this.onCurb&&(I-=Math.sign(S)*Math.min(1.5,Math.abs(S)/t)),l&&Math.abs(S)>1&&(I-=Math.sign(S)*Math.min(5,Math.abs(S)/t)),I-=cy*this.grade*E*.7,this.slipstream&&o>0&&(I*=1.06),S+=I*t,S>p&&(S=Math.max(p,S-8*t)),S<-n.reverseMax&&(S=-n.reverseMax);let P=l?n.gripHandbrake:n.gripLat;this.onGrass?P*=r.grassGrip:this.onCurb?P*=.8:P*=r.grip,o>.9&&S>3&&S<30&&(P*=.72),T*=Math.exp(-P*t),this.vx=c*S+A*T,this.vz=u*S+b*T,this.x+=this.vx*t,this.z+=this.vz*t,this.yawRateSmoothed+=(y-this.yawRateSmoothed)*(1-Math.exp(-8*t)),this.accelSmoothed+=(I-this.accelSmoothed)*(1-Math.exp(-4*t));let U=this.updateTrackInfo();if(this.collideWalls(U,t),this.vF=this.vx*c+this.vz*u,this.vL=this.vx*A+this.vz*b,this.wheelspin=o>.8&&S<12&&!this.boosting?(1-Math.max(S,0)/12)*4:0,this.slip=M+this.wheelspin+(l&&Math.abs(S)>6?2:0),!d){let N=.012;this.slip>3&&this.onRoad&&(N+=n.nitro.chargeDrift*ct((this.slip-3)/6,0,1)),this.slipstream&&(N+=n.nitro.chargeSlip*1.3),this.nitro=Math.min(1,this.nitro+N*t)}this.wheelAngle+=(S/this.spec.wheelR+this.wheelspin*8)*t,this.updateDrivetrain(t,o)}collideWalls(t,e){let n=this.track,s=be,r=n.barrierLat-this.spec.halfWidth,o=Math.abs(t.lat);if(o<=r)return;let a=Math.sign(t.lat),l=n.rx[t.idx]*a,c=n.rz[t.idx]*a,u=o-r;this.x-=l*u,this.z-=c*u,this.lat=a*r;let h=this.vx*l+this.vz*c;if(h>0){this.vx-=l*h*(1+s.wallRestitution),this.vz-=c*h*(1+s.wallRestitution);let p=ct(h/30,0,.4);this.vx*=1-p,this.vz*=1-p,this.wallHit=h}let d=Math.abs(this.vx*n.tx[t.idx]+this.vz*n.tz[t.idx]);h<2&&d>3&&(this.wallScrape=ct(d/25,0,1),this.vx*=1-Math.min(.9,1.6*e),this.vz*=1-Math.min(.9,1.6*e));let f=ui(this.yaw-n.yaw[t.idx]);Math.abs(f)<Math.PI*.6&&(this.yaw-=f*ct(.02+h*.015,0,.25))}updateDrivetrain(t,e){let n=be,s=Math.abs(this.vF)/(2*Math.PI*this.spec.wheelR)*60,r=()=>n.gears[this.gear-1]*n.finalDrive,o=s*r();o>n.shiftUp&&this.gear<n.gears.length?(this.gear++,o=s*r()):o<n.shiftDown&&this.gear>1&&(this.gear--,o=s*r());let a=ct(1-Math.abs(this.vF)/12,0,1),l=Math.max(o,n.rpmIdle+(n.rpmMax-600-n.rpmIdle)*e*a);this.rpm=this.rpm+(l-this.rpm)*(1-Math.exp(-(e>0?7:3.5)*t))}};var hy={},Vo=class{constructor(t,e,n={}){this.car=t,this.track=e,this.pace=n.pace??.95,this.lineOffset=n.lineOffset??0,this.lookBias=n.lookBias??1,this.stuckT=0,this.reverseT=0,this.revSteer=1,this.strikes=0}control(t,e){let n=this.car,s=this.track,r=s.length,o=this.pace;if(e&&e.rubber){let b=e.playerProgress-n.progress;o*=1+ct(b/800,-e.rubber,e.rubber)}let a=Math.max(n.vF,0);if(a>15&&(this.strikes=0),this.reverseT>0)return this.reverseT-=t,n.input={throttle:0,brake:1,steer:this.revSteer,handbrake:!1,nitro:!1},n.input;if(e&&e.racing&&a<1.5?this.stuckT+=t:this.stuckT=0,this.stuckT>xn.stuckTime)if(this.stuckT=0,this.strikes<2)this.reverseT=1.3,this.revSteer=Math.sign(n.steer||1),this.strikes++;else{let b=s.lineAt(n.s,{});n.place(b,6),this.strikes=0}let l=ct(xn.lookNear+a*xn.lookSpeed*this.lookBias,xn.lookNear,xn.lookFar),c=this.lineOffset;if(e)for(let b of e.cars){if(b===n)continue;let S=b.s-n.s;if(S>r/2&&(S-=r),S<-r/2&&(S+=r),S<=0||S>xn.avoidDist)continue;let T=b.lat-n.lat;Math.abs(T)<2.4&&(c+=(T>=0?-1:1)*xn.avoidSide*(1-S/xn.avoidDist))}c=ct(c,-(s.halfWidth-1.7),s.halfWidth-1.7);let u=s.lineAt(n.s+l,hy),h=u.idx,d=u.x+s.rx[h]*c,f=u.z+s.rz[h]*c,p=Math.atan2(d-n.x,f-n.z),x=ui(p-n.yaw),g=ct(x*xn.steerGain,-1,1),y=s.speedAt(n.s+Math.max(l,12))*o-a,_,v;if(y>1.5?(_=1,v=0):y<-2?(_=0,v=ct(-y/6,.25,1)):(_=ct(.55+y*.4,0,1),v=0),a<4&&(_=1,v=0),e&&_>0)for(let b of e.cars){if(b===n)continue;let S=b.s-n.s;if(S>r/2&&(S-=r),S<-r/2&&(S+=r),S>0&&S<xn.liftDist&&Math.abs(b.lat-n.lat)<2.2&&b.vF<n.vF+2){_=Math.min(_,.45),n.vF-b.vF>6&&(v=Math.max(v,.3));break}}let A=n.nitro>.45&&a>45&&s.speedAt(n.s+100)>be.vMax*.97;return n.input={throttle:_,brake:v,steer:g,handbrake:!1,nitro:A},n.input}};function Zn(i,t,e,n=8){let s=new D(...i),r=new D(...t),o=r.clone().sub(s),a=new Bt(e,e,o.length(),n);return a.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),o.normalize())),a.translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),a}function ie(i,t,e){return new Ht(i,t,e)}var xr=null;function uy(){if(xr)return xr;let i=64,t=me(i,i),e=t.getContext("2d");e.fillStyle="#14171d",e.fillRect(0,0,i,i);for(let n=0;n<i;n+=8)for(let s=0;s<i;s+=8){let r=(s+n)/8%2===0;e.fillStyle=r?"#212630":"#101318",e.fillRect(s,n,6,4),e.fillStyle=r?"#181c24":"#262c38",e.fillRect(s+2,n+4,6,4)}return xr=ge(t,{srgb:!0,aniso:4}),xr.repeat.set(6,6),xr}function Hu(i="APEX MOTORSPORT",t="#e61e32"){let s=me(512,64),r=s.getContext("2d");return r.fillStyle="#0c0f15",r.fillRect(0,0,512,64),r.fillStyle=t,r.fillRect(0,57,512,7),r.fillStyle="rgba(255,255,255,0.88)",r.font='italic 900 26px "SF Pro Display", "Helvetica Neue", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,512/2,64*.45),ge(s,{srgb:!0,aniso:4,clampU:!0,clampV:!0})}var Wo=null;function dy(){if(Wo)return Wo;let i=256,t=320,e=me(i,t),n=e.getContext("2d");return n.fillStyle="#10161e",n.fillRect(0,0,i,t),n.fillStyle="#1a2432",n.fillRect(0,0,i,42),n.fillStyle="#f5c451",n.font='800 18px "Helvetica Neue", sans-serif',n.fillText("STAGE 03 \xB7 ROADBOOK",16,27),[{km:"1.24",warn:"!!",dir:"L3",note:"CREST \u2192 HAIRPIN"},{km:"1.68",warn:"!",dir:"R4",note:"GRAVEL / ROCKS"},{km:"2.10",warn:"!!!",dir:"L2",note:"HARD BRAKE"}].forEach((r,o)=>{let a=56+o*84;n.strokeStyle="rgba(255,255,255,0.14)",n.strokeRect(12,a,i-24,74),n.fillStyle="#e8ecf2",n.font="700 22px ui-monospace, monospace",n.fillText(r.km,22,a+32),n.fillStyle="#ff444f",n.font="900 18px sans-serif",n.fillText(r.warn,24,a+58),n.strokeStyle="#38d2ff",n.lineWidth=4,n.beginPath(),n.moveTo(118,a+60),n.lineTo(118,a+32),n.lineTo(r.dir.startsWith("L")?96:140,a+18),n.stroke(),n.fillStyle="#fff",n.font="800 14px sans-serif",n.fillText(r.dir,160,a+30),n.fillStyle="rgba(220,230,242,0.72)",n.font="600 11px sans-serif",n.fillText(r.note,152,a+52)}),Wo=ge(e,{srgb:!0,aniso:4,clampU:!0,clampV:!0}),Wo}var Ic=class{constructor(t){this.kind=t,this.W=512,this.H=t==="toy"?176:164,this.canvas=me(this.W,this.H),this.ctx=this.canvas.getContext("2d"),this.tex=new Rs(this.canvas),this.tex.colorSpace=Je,this.tex.anisotropy=4,this.acc=1,this.draw({rpm:be.rpmIdle,vF:0,gear:1,nitro:.35,boosting:!1,braking:!1,slipstream:!1,slip:0,onRoad:!0,pos:6,lap:1})}update(t,e){this.acc+=e,!(this.acc<.032&&e>0)&&(this.acc=0,this.draw(t))}draw(t){this.kind==="toy"?this._drawToy(t):this._drawDigital(t),this.tex.needsUpdate=!0}_drawDigital(t){let e=this.ctx,n=this.W,s=this.H,r=this.kind==="suv"||this.kind==="dakar"||this.kind==="buggy",o=this.kind==="suv"?"#ff8a24":this.kind==="dakar"?"#f5c451":this.kind==="buggy"?"#38d2ff":"#e61e32";e.fillStyle="#070a0f",e.fillRect(0,0,n,s);let a=e.createLinearGradient(0,0,0,s);a.addColorStop(0,"rgba(26, 36, 52, 0.38)"),a.addColorStop(1,"rgba(6, 9, 14, 0.0)"),e.fillStyle=a,e.fillRect(0,0,n,s);let l=ct((t.rpm||0)/be.rpmMax,0,1),c=14,u=4,h=28,d=(n-h*2-u*(c-1))/c;for(let T=0;T<c;T++){let M=.22+T/(c-1)*.74,E=l>=M,I="#2ae688";T>=7&&T<11?I="#f5c451":T>=11&&(I="#ff283c"),t.boosting&&(I="#38d2ff"),e.fillStyle=E?I:"rgba(255,255,255,0.12)",e.beginPath(),e.roundRect(h+T*(d+u),10,d,13,3),e.fill()}e.fillStyle="rgba(255,255,255,0.08)",e.fillRect(h,28,n-h*2,7);let f=e.createLinearGradient(h,0,n-h,0);f.addColorStop(0,"#dfe8f5"),f.addColorStop(.7,o),f.addColorStop(1,"#ff2438"),e.fillStyle=t.boosting?"#38d2ff":f,e.fillRect(h,28,(n-h*2)*l,7),e.textBaseline="middle";let p=Math.round(Math.abs(t.vF||0)*3.6);e.textAlign="right",e.fillStyle="#ffffff",e.font='italic 900 66px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(String(p),n*.5-62,82),e.fillStyle="rgba(200,214,232,0.70)",e.font='700 14px "Helvetica Neue", sans-serif',e.fillText("KM/H",n*.5-62,118);let x=n*.5-40,g=43,m=80,y=84;e.fillStyle=t.boosting?"rgba(56,210,255,0.22)":"rgba(255,255,255,0.07)",e.strokeStyle=t.boosting?"#38d2ff":l>.88?"#ff2a40":o,e.lineWidth=3,e.beginPath(),e.roundRect(x,g,m,y,9),e.fill(),e.stroke();let _=(t.vF||0)<-.5?"R":String(t.gear||1);e.textAlign="center",e.fillStyle=t.boosting?"#96efff":"#ffffff",e.font='italic 900 64px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(_,n*.5-2,g+45),e.textAlign="left",e.fillStyle="rgba(225,236,250,0.92)",e.font="700 28px ui-monospace, monospace",e.fillText(String(Math.round((t.rpm||0)/10)*10),n*.5+58,66),e.fillStyle="rgba(180,196,216,0.58)",e.font='700 12px "Helvetica Neue", sans-serif',e.fillText(r?"4\xD74 RPM":"GT RPM",n*.5+58,88);let v=122,A=n*.5+58;e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(A,102,v,7),e.fillStyle="#2de688",e.fillRect(A,102,v*ct(t.throttle||0,0,1),7),e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(A,114,v,7),e.fillStyle="#ff3044",e.fillRect(A,114,v*ct(t.brake||0,0,1),7),e.fillStyle="rgba(255,255,255,0.10)",e.beginPath(),e.roundRect(h,138,n-h*2,12,6),e.fill();let b=ct(t.nitro??.35,0,1),S=e.createLinearGradient(h,0,n-h,0);S.addColorStop(0,"#1d7aff"),S.addColorStop(1,t.boosting?"#ffffff":"#58e2ff"),e.fillStyle=S,e.beginPath(),e.roundRect(h,138,Math.max(8,(n-h*2)*b),12,6),e.fill()}_drawToy(t){let e=this.ctx,n=this.W,s=this.H;e.fillStyle="#f5ebd6",e.fillRect(0,0,n,s),e.strokeStyle="#3a2b20",e.lineWidth=6,e.strokeRect(7,7,n-14,s-14);let r=136,o=128,a=82;e.strokeStyle="#242220",e.lineWidth=5,e.beginPath(),e.arc(r,o,a,Math.PI*1.05,Math.PI*1.95),e.stroke(),e.strokeStyle="#e04838",e.lineWidth=7,e.beginPath(),e.arc(r,o,a-4,Math.PI*1.75,Math.PI*1.95),e.stroke();let l=ct((t.rpm||0)/be.rpmMax,0,1),c=Math.PI*(1.05+l*.9);e.strokeStyle="#d93228",e.lineWidth=6,e.lineCap="round",e.beginPath(),e.moveTo(r,o),e.lineTo(r+Math.cos(c)*(a-12),o+Math.sin(c)*(a-12)),e.stroke(),e.fillStyle="#242220",e.beginPath(),e.arc(r,o,9,0,oe),e.fill();let u=Math.round(Math.abs(t.vF||0)*3.6);e.fillStyle="#22201e",e.textAlign="center",e.textBaseline="middle",e.font='italic 900 66px "Helvetica Neue", "PingFang SC", sans-serif',e.fillText(String(u),366,66),e.font="700 17px sans-serif",e.fillStyle="#6a5846",e.fillText(`km/h  \xB7  \u6863 ${t.vF<-.5?"R":t.gear||1}`,366,108);let h=ct(t.nitro??.35,0,1);for(let d=0;d<8;d++){let f=264+d*26;e.strokeStyle="#2a2622",e.lineWidth=3,e.strokeRect(f,128,20,26),(d+.5)/8<=h&&(e.fillStyle=t.boosting?"#ff7630":"#3ea8e8",e.fillRect(f+3,131,14,20))}}dispose(){this.tex.dispose()}};function yr(i,t,e,n,s=!1){let r=new Zt,o=s?n.kraft:n.carbon,a=new K(ie(i+.024,t+.022,.022),o);a.position.z=.012,r.add(a);let l=new Se(i,t);l.rotateY(Math.PI);let c=l.attributes.uv;for(let d=0;d<c.count;d++)c.setX(d,1-c.getX(d));c.needsUpdate=!0;let u=new Wn({color:e?14410990:2371646,map:e||null}),h=new K(l,u);return h.position.z=-.001,r.add(h),{group:r,mirrorMat:u}}function vr(i,t){let e=new Zt;if(i==="toy"){let g=new K(new ci(.095,.012,10,24),t.toyRim);e.add(g);let m=new K(new Bt(.032,.034,.02,16).rotateX(Math.PI/2),t.toyCap);e.add(m);let y=new K(ie(.18,.02,.008),t.wood),_=new K(ie(.02,.1,.008),t.wood);_.position.y=-.045,e.add(y,_);let v=new K(ie(.016,.026,.026),t.redAccent);return v.position.set(0,.095,0),e.add(v),e}let n=i==="sport",s=.124,r=n?.013:.014,o=new ci(s,r,12,32);if(n){let g=o.attributes.position;for(let m=0;m<g.count;m++){let y=g.getY(m);y<-s*.72&&g.setY(m,-s*.72+(y+s*.72)*.25)}o.computeVertexNormals()}e.add(new K(o,t.suede));let a=i==="suv"||i==="buggy"?t.yellowAccent:t.redAccent,l=new K(ie(.015,r*2.15,r*2.15),a);l.position.set(0,s,0),e.add(l);let c=new K(new Bt(.04,.044,.032,18).rotateX(Math.PI/2),t.carbon);c.position.z=.008,e.add(c);let u=new K(new Rn(.014,14),a);u.rotation.y=Math.PI,u.position.z=-.01,e.add(u);let h=new K(ie(s*.84,.02,.012),t.metal);h.position.set(s*.48,-.022,.006),h.rotation.z=-.18;let d=new K(ie(s*.84,.02,.012),t.metal);d.position.set(-s*.48,-.022,.006),d.rotation.z=.18;let f=new K(ie(.026,s*.7,.012),t.metal);f.position.set(0,-s*.45,.006),e.add(h,d,f);let p=new K(new Bt(.007,.007,.009,10).rotateX(Math.PI/2),t.cyanBtn);p.position.set(.056,-.018,-.004);let x=new K(new Bt(.007,.007,.009,10).rotateX(Math.PI/2),t.redAccent);if(x.position.set(-.056,-.018,-.004),e.add(p,x),n||i==="dakar")for(let g of[-1,1]){let m=new K(ie(.02,.05,.005),t.metal);m.position.set(g*.068,.006,.024),e.add(m)}return e}var Xo=null;function fy(){if(Xo)return Xo;let i=t=>new Ut(t);return Xo={alcantara:i({color:2501172,roughness:.86,metalness:.06,envMapIntensity:.75}),carbon:i({map:uy(),color:13686496,roughness:.34,metalness:.38,envMapIntensity:1}),suede:i({color:2895930,roughness:.88,metalness:.05,envMapIntensity:.65}),metal:i({color:12765910,metalness:.9,roughness:.24,envMapIntensity:1.3}),darkMetal:i({color:3422790,metalness:.72,roughness:.38,envMapIntensity:.85}),redAccent:i({color:15081010,roughness:.38,metalness:.2}),cyanBtn:i({color:2536680,roughness:.36,metalness:.2}),yellowAccent:i({color:15909400,roughness:.42,metalness:.15}),redLed:i({color:16721980,emissive:new bt(1,.12,.16),emissiveIntensity:2.2,roughness:.2}),amberLed:i({color:16755232,emissive:new bt(1,.62,.1),emissiveIntensity:2,roughness:.2}),cyanLed:i({color:3724031,emissive:new bt(.2,.82,1),emissiveIntensity:2.2,roughness:.2}),sunstripSport:i({map:Hu("APEX MOTORSPORT \xB7 GT","#e61e32"),roughness:.65}),sunstripOff:i({map:Hu("APEX RALLY RAID","#ff8a24"),roughness:.7}),roadbook:new Wn({map:dy()}),wiper:i({color:1053206,roughness:.75}),kraft:i({color:11040338,roughness:.92}),wood:i({color:14859400,roughness:.85}),toyRim:i({color:4106472,roughness:.42}),toyCap:i({color:15751236,roughness:.38}),tape:i({color:15787198,roughness:.82,transparent:!0,opacity:.86})},Xo}function py(i,t=null){let e=fy(),n=new Zt;n.name=`cockpit_${i}`;let s=new Ic(i),r=new Wn({map:s.tex}),o=null,a=null,l=(c,u,h,d,f,p=0,x=0,g=0)=>{let m=new K(c,u);return m.position.set(h,d,f),(p||x||g)&&m.rotation.set(p,x,g),m.castShadow=!1,m.receiveShadow=!1,n.add(m),m};if(i==="sport"){l(ie(1.48,.08,.46),e.alcantara,0,.915,.78),l(ie(1.44,.024,.48),e.alcantara,0,.87,.34),l(ie(1.4,.014,.02),e.redAccent,0,.956,.56),l(ie(.295,.098,.12),e.carbon,.29,1,.625,.04),l(new Se(.27,.086),r,.29,1,.56,-.06,Math.PI),l(new Bt(.024,.03,.26,12).rotateX(Math.PI/2),e.darkMetal,.29,.88,.47,.16);let c=new Zt;c.position.set(.29,.895,.34),c.rotation.x=.22,o=vr("sport",e),c.add(o),n.add(c),l(ie(.26,.065,.3),e.carbon,-.08,.905,.62,.14,-.18),l(new Bt(.014,.014,.012,14).rotateX(Math.PI/2),e.redLed,-.04,.935,.49,.14);for(let u=0;u<4;u++)l(ie(.015,.009,.009),u%2?e.amberLed:e.cyanLed,-.13+u*.028,.922,.5);for(let u of[-1,1])l(ie(.07,.14,1),e.alcantara,u*.74,.9,.36),l(Zn([u*.74,.92,.88],[u*.7,1.56,.5],.021),e.alcantara,0,0,0);l(ie(1.42,.05,.66),e.alcantara,0,1.585,.17),l(ie(1.38,.055,.022),e.sunstripSport,0,1.545,.54,-.08),l(ie(.56,.012,.018),e.wiper,.16,.945,1.02,0,.1,-.04),l(ie(.5,.012,.018),e.wiper,-.28,.945,1,0,-.12,.03),a=yr(.21,.072,t,e),a.group.position.set(.06,1.455,.48),a.group.rotation.y=.06,n.add(a.group)}else if(i==="suv"){l(ie(1.68,.16,.44),e.alcantara,0,1.31,.9),l(ie(1.62,.03,.46),e.alcantara,0,1.24,.44),l(ie(.295,.098,.13),e.darkMetal,.39,1.425,.768,.04),l(new Se(.27,.086),r,.39,1.425,.7,-.06,Math.PI),l(new Bt(.026,.032,.26,12).rotateX(Math.PI/2),e.darkMetal,.39,1.305,.61,.16);let c=new Zt;c.position.set(.39,1.32,.48),c.rotation.x=.22,o=vr("suv",e),c.add(o),n.add(c),l(ie(.3,.1,.1),e.darkMetal,-.02,1.39,.74,-.18);for(let d=0;d<5;d++)l(ie(.02,.022,.016),d<2?e.redLed:e.amberLed,-.11+d*.045,1.4,.685);let u=he([Zn([-.28,1.38,.7],[-.72,1.38,.7],.015),Zn([-.32,1.38,.7],[-.32,1.38,.8],.013),Zn([-.68,1.38,.7],[-.68,1.38,.8],.013)]);l(u,e.metal,0,0,0);let h=[];for(let d of[-1,1])h.push(Zn([d*.84,1.28,.98],[d*.82,1.99,.65],.024)),l(ie(.09,.16,1.05),e.alcantara,d*.86,1.32,.42);h.push(Zn([-.82,1.99,.65],[.82,1.99,.65],.024)),l(he(h),e.darkMetal,0,0,0),l(ie(1.66,.05,.78),e.alcantara,0,2.035,.25),l(ie(1.6,.06,.024),e.sunstripOff,0,1.99,.68,-.08),l(ie(.62,.015,.02),e.wiper,.24,1.38,1.06,0,.06,-.04),l(ie(.58,.015,.02),e.wiper,-.34,1.38,1.06,0,-.08,.03),a=yr(.22,.074,t,e),a.group.position.set(.08,1.9,.62),a.group.rotation.y=.06,n.add(a.group)}else if(i==="dakar"){l(ie(1.54,.12,.48),e.carbon,0,1.33,.86),l(ie(1.5,.024,.48),e.alcantara,0,1.305,.38),l(ie(.295,.098,.13),e.alcantara,.34,1.43,.728,.04),l(new Se(.27,.086),r,.34,1.43,.66,-.06,Math.PI),l(new Bt(.024,.03,.26,12).rotateX(Math.PI/2),e.darkMetal,.34,1.315,.57,.16);let c=new Zt;c.position.set(.34,1.33,.44),c.rotation.x=.22,o=vr("dakar",e),c.add(o),n.add(c);let u=new Zt;u.position.set(-.24,1.395,.72),u.rotation.set(.14,.24,0),u.add(new K(ie(.2,.21,.02),e.darkMetal));let h=new K(new Se(.18,.19),e.roadbook);h.position.z=-.011,h.rotation.y=Math.PI,u.add(h),n.add(u);let d=[];for(let f of[-1,1])d.push(Zn([f*.74,1.32,.96],[f*.72,1.98,.62],.024)),l(ie(.08,.16,1),e.alcantara,f*.78,1.35,.38);d.push(Zn([-.72,1.98,.62],[.72,1.98,.62],.024)),l(he(d),e.darkMetal,0,0,0),l(ie(1.46,.05,.74),e.alcantara,0,2.025,.24),l(ie(1.4,.058,.024),e.sunstripOff,0,1.98,.65,-.08),l(ie(.56,.014,.018),e.wiper,.16,1.38,1.04,0,.08,-.04),a=yr(.22,.074,t,e),a.group.position.set(.07,1.895,.58),a.group.rotation.y=.06,n.add(a.group)}else if(i==="buggy"){l(ie(.295,.098,.1),e.darkMetal,0,1.14,.675,-.06),l(new Se(.27,.086),r,0,1.14,.62,-.06,Math.PI);for(let u=0;u<4;u++)l(ie(.02,.022,.015),u%2?e.redLed:e.cyanLed,-.25-u*.038,1.03,.56);l(new Bt(.022,.026,.26,10).rotateX(Math.PI/2),e.darkMetal,0,1.02,.54,.16);let c=new Zt;c.position.set(0,1.035,.42),c.rotation.x=.22,o=vr("buggy",e),c.add(o),n.add(c),a=yr(.22,.074,t,e),a.group.position.set(0,1.545,.45),n.add(a.group)}else{l(ie(.275,.092,.01),e.kraft,0,1.385,.246),l(new Se(.255,.08),r,0,1.385,.24,0,Math.PI),l(ie(.056,.016,.004),e.tape,.106,1.422,.238,0,0,-.42),l(ie(.056,.016,.004),e.tape,-.106,1.422,.238,0,0,.42),l(new Bt(.012,.012,.11,8).rotateX(Math.PI/2),e.wood,0,1.265,.195,.2);let c=new Zt;c.position.set(0,1.275,.14),c.rotation.x=.22,o=vr("toy",e),c.add(o),n.add(c),l(Zn([-.26,1.31,.24],[-.1,1.64,.22],.0045),e.wood,0,0,0),l(Zn([.26,1.31,.24],[.1,1.64,.22],.0045),e.wood,0,0,0),a=yr(.19,.064,t,e,!0),a.group.position.set(0,1.665,.22),n.add(a.group)}return n.visible=!1,{group:n,dash:s,wheelPivot:o,mirrorMat:a?a.mirrorMat:null,steerVisual:0,setMirrorTexture(c){this.mirrorMat&&this.mirrorMat.map!==c&&(this.mirrorMat.map=c||null,this.mirrorMat.color.setHex(c?14410990:2371646),this.mirrorMat.needsUpdate=!0)},update(c,u){if(!this.group.visible)return;let h=Pe(be.steerMaxLow,be.steerMaxHigh,ct(Math.abs(c.vF)/be.steerHighSpeed,0,1)),d=ct(c.steer/Math.max(.05,h),-1,1);this.steerVisual=bn(this.steerVisual,d,14,u||.016),this.wheelPivot&&(this.wheelPivot.rotation.z=-this.steerVisual*2.05),this.dash.update(c,u||.016)},dispose(){this.dash.dispose(),this.mirrorMat&&this.mirrorMat.dispose()}}}function Pi(i,t,e=[]){return i.exteriorInterior=e,i.cockpit=null,i.inCockpit=!1,i.setCockpitVisible=(n,s=null)=>{let r=!!n;if(r&&!i.cockpit&&(i.cockpit=py(t,s),i.body.add(i.cockpit.group)),i.cockpit&&(i.cockpit.group.visible=r,r&&i.cockpit.setMirrorTexture(s)),i.inCockpit!==r){i.inCockpit=r;for(let o of i.exteriorInterior)o&&(o.visible=!r)}},i}var my=[[-2.32,.84,.34,.84],[-2.18,.94,.27,.92],[-1.68,.97,.23,.96],[-1.05,.96,.22,.94],[-.35,.9,.21,.89],[.45,.9,.21,.86],[1.25,.95,.22,.85],[1.78,.92,.25,.77],[2.14,.8,.3,.63],[2.34,.54,.34,.49]],gy=[[-1.6,.56,.89,.94],[-1.18,.64,.91,1.09],[-.68,.68,.91,1.22],[-.08,.67,.89,1.23],[.52,.62,.86,1.09],[1.06,.53,.79,.87]],xy=[[-1.08,.55,1.05,1.12],[-.68,.62,1.17,1.242],[-.08,.61,1.18,1.252],[.5,.54,1.06,1.125]],Bu=1.42,zu=-1.44,Gu=.86,Yo=be.wheelR,Vu=.365,yy=.435,Xu=.15;function Pc(i,t,e=.024){let n=new D(...i),s=new D(...t),r=s.clone().sub(n),o=new Bt(e,e,r.length(),8);return o.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),r.normalize())),o.translate((n.x+s.x)/2,(n.y+s.y)/2,(n.z+s.z)/2),o}var qo=null;function vy(){if(qo)return qo;let i=(g,m,y)=>Bo(g.map(([_,v,A,b])=>({z:_,pts:Ho(v,A,b,m,y)}))),t=i(my,13,{lean:.12,nLow:3.4,nHigh:2.3}),e=i(gy,10,{lean:.1,nLow:2.6,nHigh:2.1}),n=i(xy,8,{lean:.08,nLow:2.4,nHigh:2}),s=new li;s.absarc(0,0,yy,-.06,Math.PI+.06,!1),s.lineTo(-Vu,-.02),s.absarc(0,0,Vu,Math.PI+.06,-.06,!0),s.closePath();let r=new Ri(s,{depth:Xu,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2,curveSegments:22});r.rotateY(Math.PI/2);let o=new Bt(.365,.365,.32,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2),a=[];for(let g of[-1,1])a.push(Pc([g*.51,.82,1.01],[g*.53,1.1,.46],.02)),a.push(Pc([g*.61,.89,-.18],[g*.59,1.19,-.22],.019)),a.push(Pc([g*.58,.91,-1.24],[g*.55,1.13,-.82],.028));let l=he(a),c=[new Ht(1.66,.09,.3).translate(0,.29,-2.24)];for(let g of[-.54,-.2,.2,.54])c.push(new Ht(.032,.17,.34).translate(g,.28,-2.27));let u=he(c),h=[];for(let g=0;g<5;g++){let m=-.88-g*.14,y=1.11-g*.042,_=.78-g*.04;h.push(new Ht(_,.022,.075).rotateX(.28).translate(0,y,m))}let d=he(h),f=Fs({radius:Yo,width:.27,rimRatio:.69,offroad:!1}),p=(g,m,y)=>new Ht(g,m,y),x=new Ut({map:Oo(),metalness:.85,roughness:.38});return qo={bodyGeo:t,cabinGeo:e,roofGeo:n,archGeo:r,linerGeo:o,pillarsGeo:l,diffuserGeo:u,louversGeo:d,wheel3D:f,tireMat:new Ut({color:2500912,roughness:.78,metalness:.04,envMapIntensity:.45}),rimBarrelMat:new Ut({color:4738650,metalness:.92,roughness:.22,envMapIntensity:1.35}),rimSpokeMat:new Ut({color:15001840,metalness:.96,roughness:.16,envMapIntensity:1.5}),lugMat:new Ut({color:14032430,metalness:.75,roughness:.28}),discMat:x,caliperMat:new Ut({color:15777300,roughness:.3,metalness:.45}),glassMat:new je({color:594716,metalness:.12,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.78,envMapIntensity:1.9,depthWrite:!1}),carbonMat:new Ut({color:1448224,roughness:.42,metalness:.28,envMapIntensity:.7}),darkInnerMat:new Ut({color:855828,roughness:.92,metalness:.04,envMapIntensity:.25,side:De}),chromeMat:new Ut({color:14212324,metalness:1,roughness:.14,envMapIntensity:1.5}),headHousingMat:new Ut({color:724242,roughness:.3,metalness:.6}),headDrlMat:new Ut({color:16777215,emissive:new bt(.95,.98,1),emissiveIntensity:3.4,roughness:.1}),headLensMat:new Ut({color:15660799,emissive:new bt(1,.96,.88),emissiveIntensity:2.6,roughness:.1}),flameMat:new Ut({color:0,emissive:new bt(.32,.72,1),emissiveIntensity:7,transparent:!0,opacity:.88,depthWrite:!1,blending:wi}),splitter:p(1.8,.038,.32),canard:p(.032,.095,.22),skirt:p(.07,.075,2.34),intakeRecess:p(.045,.22,.44),intakeBlade:p(.03,.24,.07),grille:p(1.06,.15,.08),rearMesh:p(1.62,.22,.06),mirror:p(.18,.068,.11),stalk:p(.12,.025,.04),wing:p(1.6,.034,.32),wingEnd:p(.028,.15,.38),strut:p(.034,.22,.14),seatBack:p(.34,.42,.1),dash:p(1.06,.14,.28),exhaustOut:new Bt(.056,.06,.2,14).rotateX(Math.PI/2),exhaustIn:new Bt(.044,.044,.21,12).rotateX(Math.PI/2),flame:new qn(.1,.78,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.39),tailBar:p(1.56,.034,.05),tailLamp:p(.38,.075,.055),brakeCenter:p(.28,.025,.04),headBucket:p(.42,.075,.18),drlStrip:p(.38,.022,.035),projector:new Bt(.028,.028,.04,12).rotateX(Math.PI/2),hoodVent:p(.56,.018,.26)},qo}function qu(i){let t=vy(),e=new Zt,n=new Zt;e.add(n),e.add(Ii(2.42,5.15,.88));let s=new je({color:i,metalness:.72,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.45}),r=(p,x,g,m,y,_=n,v=!0)=>{let A=new K(p,x);return A.position.set(g,m,y),A.castShadow=v,A.receiveShadow=!1,_.add(A),A};r(t.bodyGeo,s,0,0,0);let o=r(t.roofGeo,s,0,0,0),a=r(t.pillarsGeo,t.carbonMat,0,0,0),c=[r(t.cabinGeo,t.glassMat,0,0,0,n,!1),o,a];for(let p of[-1,1]){let x=r(t.seatBack,t.darkInnerMat,p*.28,.92,-.36,n,!1);x.rotation.x=-.22,c.push(x)}c.push(r(t.dash,t.darkInnerMat,0,.86,.42,n,!1)),r(t.louversGeo,t.carbonMat,0,0,0,n,!1),r(t.hoodVent,t.carbonMat,0,.81,1.46,n,!1).rotation.x=.14;for(let p of[Bu,zu])for(let x of[-1,1])r(t.archGeo,s,x>0?.82:-(.82+Xu),Yo,p),r(t.linerGeo,t.darkInnerMat,x*.82,Yo,p,n,!1);r(t.splitter,t.carbonMat,0,.23,2.22),r(t.grille,t.darkInnerMat,0,.37,2.31,n,!1),r(t.diffuserGeo,t.carbonMat,0,0,0),r(t.rearMesh,t.darkInnerMat,0,.67,-2.3,n,!1);for(let p of[-1,1]){r(t.canard,t.carbonMat,p*.9,.275,2.2),r(t.skirt,t.carbonMat,p*.91,.22,.04);let x=r(t.intakeRecess,t.darkInnerMat,p*.88,.56,-.54,n,!1);x.rotation.x=.16;let g=r(t.intakeBlade,s,p*.915,.56,-.35);g.rotation.x=.2,r(t.mirror,s,p*.96,.95,.64),r(t.stalk,t.carbonMat,p*.87,.91,.64);let m=r(t.headBucket,t.headHousingMat,p*.52,.575,2.04,n,!1);m.rotation.x=.3,m.rotation.y=p*.18;let y=r(t.drlStrip,t.headDrlMat,p*.53,.585,2.13,n,!1);y.rotation.y=p*.2,y.rotation.z=-p*.1,r(t.projector,t.headLensMat,p*.47,.605,2.09,n,!1),r(t.projector,t.headLensMat,p*.58,.612,2.06,n,!1),r(t.exhaustOut,t.chromeMat,p*.3,.34,-2.35),r(t.exhaustIn,t.darkInnerMat,p*.3,.34,-2.36,n,!1),r(t.strut,t.carbonMat,p*.52,.94,-2.04),r(t.wingEnd,t.carbonMat,p*.8,1.04,-2.1)}r(t.wing,t.carbonMat,0,1.05,-2.1).rotation.x=.09;let u=new Ut({color:5769228,emissive:new bt(1,.06,.04),emissiveIntensity:1.8,roughness:.22});r(t.tailBar,u,0,.77,-2.32,n,!1);for(let p of[-1,1])r(t.tailLamp,u,p*.6,.77,-2.31,n,!1);r(t.brakeCenter,u,0,.86,-2.26,n,!1);let h=[];for(let p of[-1,1]){let x=r(t.flame,t.flameMat,p*.3,.34,-2.42,n,!1);x.scale.setScalar(.001),h.push(x)}let d=[],f=t.wheel3D;for(let[p,x]of[[Bu,!0],[zu,!1]])for(let g of[-1,1]){let m=new Zt;m.position.set(g*Gu,Yo,p);let y=new Zt;m.add(y);let _=new Zt;g<0&&(_.rotation.y=Math.PI),y.add(_);let v=new K(f.tireGeo,t.tireMat);v.castShadow=!0,_.add(v),_.add(new K(f.barrelGeo,t.rimBarrelMat)),_.add(new K(f.spokeGeo,t.rimSpokeMat)),_.add(new K(f.lugGeo,t.lugMat)),_.add(new K(f.discGeo,t.discMat));let A=new Zt;g<0&&(A.rotation.y=Math.PI),A.add(new K(f.caliperGeo,t.caliperMat)),m.add(A),n.add(m),d.push({pivot:m,spin:y,front:x,x:g*Gu,z:p})}return Pi({root:e,body:n,wheels:d,flames:h,tailMat:u,paint:s,kind:"sport"},"sport",c)}function _r(i,t,e,n){i.root.position.set(t.x,t.y,t.z),i.root.rotation.y=t.yaw;let s=Lc(-t.accelSmoothed*.006,-.05,.06),r=Lc(t.yawRateSmoothed*t.vF*.0038,-.075,.075);i.body.rotation.x=Wu(i.body.rotation.x,s,6,e),i.body.rotation.z=Wu(i.body.rotation.z,r,6,e);let o=(t.onCurb?.022:t.onRoad?0:.014)*Lc(Math.abs(t.vF)/30,0,1);i.body.position.y=o*Math.sin(n*55+t.x);for(let a of i.wheels)a.front&&(a.pivot.rotation.y=t.steer*.9),a.spin.rotation.x=t.wheelAngle;if(i.tailMat&&(i.tailMat.emissiveIntensity=t.braking?6.5:t.boosting?2.8:1.7),i.flames&&i.flames.length){let a=t.boosting?.8+Math.random()*.55:.001;for(let l of i.flames)l.scale.set(a,a,a*(.85+Math.random()*.65))}i.cockpit&&i.cockpit.group.visible&&i.cockpit.update(t,e)}function Lc(i,t,e){return i<t?t:i>e?e:i}function Wu(i,t,e,n){return i+(t-i)*(1-Math.exp(-e*n))}var yt=fr,Ku="#9cd6a6",Qu="#e48566",_y="#cf7458",Yu="#f28bb2",ju="#f2cf24",Dc="#f7f7f2",Zu="rgba(26,28,32,0.82)",td=yt.clearance+yt.hullH,Mr=td+yt.deckT,Er=yt.wheelR+yt.bandT,$u=yt.outerR+.004;function ks(i,t,e,n,s,r,o,a){let l=new Path2D;l.moveTo(0,-s),l.bezierCurveTo(n*1.05,-s*.42,n*.95,s*.48,0,s),l.bezierCurveTo(-n*.95,s*.48,-n*1.05,-s*.42,0,-s),i.save(),i.translate(t,e),i.rotate(r),i.clip(l),i.strokeStyle=Zu,i.lineWidth=a*1.1,i.lineCap="round",i.beginPath(),i.moveTo(0,-s*.85),i.quadraticCurveTo(n*.12,0,0,s*.85),i.stroke(),i.lineWidth=a*.85;let c=11;for(let u=0;u<c;u++){let d=(u/(c-1)*2-1)*s*.82,f=(o()-.5)*s*.08;i.beginPath(),i.moveTo(-n*.88,d-s*.14+f),i.lineTo(n*.88,d+s*.14-f),i.stroke()}i.restore(),i.save(),i.translate(t,e),i.rotate(r),i.strokeStyle=Zu,i.lineWidth=a*1.35,i.stroke(l),i.restore()}function $o(i,t,e,n){i.beginPath();for(let s=0;s<6;s++){let r=s/6*oe+Math.PI/6,o=t+Math.cos(r)*n,a=e+Math.sin(r)*n;s===0?i.moveTo(o,a):i.lineTo(o,a)}i.closePath()}function ed(i,t,e,n,s,r){i.fillStyle=Ku,i.fillRect(t,e,n,s);for(let o=0;o<3200;o++){let a=t+r()*n,l=e+r()*s;i.fillStyle=r()<.52?"rgba(255,255,255,0.13)":"rgba(58,108,68,0.09)",i.fillRect(a,l,.011,.011)}}function My(i){let e=1024/yt.deckW,n=Math.round(e*yt.deckL),s=me(1024,n),r=s.getContext("2d");r.setTransform(e,0,0,e,1024/2,n/2);let o=yt.deckW/2,a=yt.deckL/2;ed(r,-o-.05,-a-.05,yt.deckW+.1,yt.deckL+.1,i),r.strokeStyle="rgba(255,255,255,0.38)",r.lineWidth=.025,r.strokeRect(-o+.015,-a+.015,yt.deckW-.03,yt.deckL-.03);let l=(h,d,f)=>{r.strokeStyle=Dc,r.lineWidth=.022,$o(r,h,d,f),r.stroke(),r.lineWidth=.011,$o(r,h,d,f-.05),r.stroke()};l(0,-a+.02,.34),l(-o+.06,-a+.16,.24),l(o-.06,-a+.16,.24),l(-o+.04,.22,.22),l(o-.04,.22,.22);let c=(h,d,f)=>{r.beginPath(),r.moveTo(h-f,d-f*.8),r.lineTo(h,d+f*.5),r.lineTo(h+f,d-f*.8),r.lineTo(h+f*.62,d-f*.8),r.lineTo(h,d+f*.02),r.lineTo(h-f*.62,d-f*.8),r.closePath(),r.fillStyle=Qu,r.fill(),r.strokeStyle=Dc,r.lineWidth=.016,r.stroke()};c(-.18,.3,.13),c(-.18,.44,.13);let u=(h,d)=>{r.beginPath(),r.arc(h,d,.118,0,oe),r.fillStyle="#fdf0f4",r.fill(),r.strokeStyle="rgba(210,120,150,0.35)",r.lineWidth=.008,r.stroke(),r.beginPath(),r.arc(h,d,.094,0,oe),r.strokeStyle=Yu,r.lineWidth=.026,r.stroke(),r.strokeStyle=Yu,r.lineWidth=.012;for(let f=0;f<12;f++){let p=f/12*oe;r.beginPath(),r.moveTo(h+Math.cos(p)*.038,d+Math.sin(p)*.038),r.lineTo(h+Math.cos(p)*.072,d+Math.sin(p)*.072),r.stroke()}r.beginPath(),r.arc(h,d,.034,0,oe),r.fillStyle=ju,r.fill(),r.strokeStyle="#d49d00",r.lineWidth=.008,r.stroke()};return u(-o+.22,a-.18),u(o-.22,a-.18),r.save(),r.translate(-o+.44,a-.36),r.rotate(Math.PI-.12),r.scale(.001,.001),r.fillStyle="#dd6540",r.font='italic 800 156px "Helvetica Neue", "PingFang SC", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("12",0,0),r.restore(),ks(r,-.44,.36,.22,.1,.24,i,.005),ks(r,.48,-.22,.15,.09,-.35,i,.005),ks(r,-.48,-.26,.15,.09,.45,i,.005),ks(r,.46,.22,.12,.08,.18,i,.005),s}function Ey(i){let e=2048/yt.hullW,n=Math.round(e*yt.hullH),s=me(2048,n),r=s.getContext("2d");r.setTransform(e,0,0,-e,2048/2,n/2);let o=yt.hullW/2,a=yt.hullH;ed(r,-o-.05,-a*.5-.05,yt.hullW+.1,a+.1,i);let l=r.createLinearGradient(0,a*.5,0,a*.22);l.addColorStop(0,"rgba(35,62,42,0.22)"),l.addColorStop(1,"rgba(35,62,42,0.0)"),r.fillStyle=l,r.fillRect(-o,a*.22,yt.hullW,a*.28),r.strokeStyle=Dc,r.lineWidth=.022;for(let c=0;c<3;c++){let u=-o+.1+c*.075;r.beginPath(),r.moveTo(u,-a*.4),r.lineTo(u+.075,a*.4),r.stroke()}for(let c=0;c<3;c++){let u=-.055+c*.055;r.beginPath(),r.moveTo(o-.36,u),r.lineTo(o-.08,u),r.stroke()}r.lineWidth=.014,r.beginPath(),r.arc(0,.01,.085,0,oe),r.stroke(),$o(r,0,.01,.062),r.stroke(),$o(r,0,.01,.034),r.stroke();for(let c of[-1,1]){for(let u=0;u<4;u++){let h=.3+u*.11,d=.095+u*.017;r.beginPath(),r.moveTo(c*.08,.01+u*.008),r.bezierCurveTo(c*h*.45,d*1.08,c*h*.8,d*.88,c*h,.01+u*.012),r.stroke()}for(let u=0;u<4;u++){let h=c*(.12+u*.1);r.beginPath(),r.arc(h+c*.05,-.068,.048,Math.PI,0,c<0),r.stroke()}}return r.beginPath(),r.moveTo(-.4,-.032),r.lineTo(.4,-.032),r.lineTo(.33,-a*.5),r.lineTo(-.33,-a*.5),r.closePath(),r.fillStyle=_y,r.fill(),s}function Sy(i,t,e){let s=Math.round(512*(e/t)),r=me(512,s),o=r.getContext("2d"),a=512/t;o.setTransform(a,0,0,-a,512/2,s/2),o.fillStyle="#a87652",o.fillRect(-t,-e,2*t,2*e);for(let l=-t*.5;l<t*.5;l+=.028)o.fillStyle="rgba(72,42,20,0.06)",o.fillRect(l,-e*.5,.012,e);for(let l=0;l<2e3;l++){let c=(i()*2-1)*t*.5,u=(i()*2-1)*e*.5;o.strokeStyle=i()<.5?"rgba(65,36,18,0.16)":"rgba(255,232,202,0.16)",o.lineWidth=.0038,o.beginPath(),o.moveTo(c,u),o.lineTo(c+(i()-.5)*.045,u+(i()-.5)*.012),o.stroke()}return o.strokeStyle="rgba(55,30,12,0.22)",o.lineWidth=.035,o.strokeRect(-t*.5+.01,-e*.5+.01,t-.02,e-.02),ks(o,(i()-.5)*t*.22,(i()-.5)*e*.14,t*.21,e*.28,(i()-.5)*.65,i,.006),i()<.65&&ks(o,(i()-.5)*t*.42,(i()-.5)*e*.34,t*.11,e*.13,(i()-.5)*.9,i,.005),r}function by(){let i=me(256,32),t=i.getContext("2d");t.fillStyle="#c8a07c",t.fillRect(0,0,256,32),t.fillStyle="#5a3a22";for(let e=0;e<256;e+=12)t.beginPath(),t.arc(e+6,16,4.2,0,oe),t.fill();return t.fillStyle="#b4825c",t.fillRect(0,0,256,5),t.fillRect(0,27,256,5),ge(i,{srgb:!0,aniso:4})}function wy(){let i=me(256,64),t=i.getContext("2d");t.fillStyle=Qu,t.fillRect(0,0,256,64);for(let e=0;e<64;e+=3)t.fillStyle=e%6===0?"rgba(130,52,32,0.12)":"rgba(255,220,196,0.10)",t.fillRect(0,e,256,1.5);return ge(i,{srgb:!0,aniso:4})}function Ju(i,t){let e=t*.5,n=[new X(.032,-e*.55),new X(i*.72,-e*.55),new X(i*.8,-e*.96),new X(i,-e*.96),new X(i,-e*.62),new X(i-.012,-e*.45),new X(i-.012,e*.45),new X(i,e*.62),new X(i,e*.96),new X(i*.8,e*.96),new X(i*.72,e*.55),new X(.032,e*.55)],s=[new Xn(n,32).rotateZ(-Math.PI/2)];for(let r=0;r<6;r++){let o=r/6*oe,a=new Ht(t*.72,i*.68,.018);a.translate(0,i*.42,0),a.rotateX(o),s.push(a)}return he(s)}function Ty(i,t,e){let n=i*.72,s=t*.5,r=[new X(n,-s),new X(i,-s),new X(i,s),new X(n,s),new X(n,-s)];return new Xn(r,18).rotateX(Math.PI/2-e)}var Zo=null;function Ay(){if(Zo)return Zo;let i=on(20241129),t=8,e=ge(My(i),{srgb:!0,aniso:t,clampU:!0,clampV:!0}),n=Ey(i),s=ge(n,{srgb:!0,aniso:t,clampU:!0,clampV:!0}),r=s.clone();r.repeat.x=-1,r.offset.x=1,r.needsUpdate=!0;let o=di(128,.55,36,12);o.repeat.set(4,4);let a=di(128,.85,22,19);a.repeat.set(2,2);let l=by(),c=wy(),u=yt.turretW,h=yt.turretD,d=yt.turretH,f=yt.wall,p=(k,O)=>ge(Sy(i,k,O),{srgb:!0,aniso:t,clampU:!0,clampV:!0}),x=k=>new Ut(k),g=x({color:10908752,roughness:.92,normalMap:a,normalScale:new X(.35,.35)}),m=x({map:l,roughness:.94}),y=x({color:14453868,roughness:.88}),_=x({color:16053487,roughness:.78,normalMap:o,normalScale:new X(.3,.3)}),v=x({color:new bt(Ku),roughness:.76,normalMap:o,normalScale:new X(.28,.28)}),A=(k,O)=>x({map:p(k,O),roughness:.9,normalMap:a,normalScale:new X(.35,.35)}),b=(k,O,j,G)=>{let ft=[g,g,m,g,g,g];return ft[G]=A(G<2?j:k,O),ft[G===0?1:G===1?0:G===4?5:4]=y,ft},S=k=>new Bt(.068,.074,k+.02,20).rotateZ(-Math.PI/2),T=new Bt(.024,.024,.28,12).rotateZ(-Math.PI/2),M=k=>{let O=new li,j=yt.wheelZ,G=k-.008;O.absarc(-j,0,G+yt.bandT*1.25,Math.PI/2,3*Math.PI/2,!1),O.lineTo(j,-(G+yt.bandT*1.25)),O.absarc(j,0,G+yt.bandT*1.25,-Math.PI/2,Math.PI/2,!1),O.lineTo(-j,G+yt.bandT*1.25);let ft=new Cs;return ft.absarc(-j,0,G-.002,Math.PI/2,3*Math.PI/2,!1),ft.lineTo(j,-(G-.002)),ft.absarc(j,0,G-.002,-Math.PI/2,Math.PI/2,!1),ft.lineTo(-j,G-.002),O.holes.push(ft),O},E=new Ri(M(yt.wheelR),{depth:yt.bandW*1.25,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:28});E.rotateY(Math.PI/2),E.translate(-yt.bandW*.625,0,0);let I=new Bt(yt.swabR,yt.swabR,yt.swabLen,8);I.translate(0,yt.swabLen/2,0);let P=new Yn(yt.headR,14,10);P.scale(1.04,1.38,1.04),P.translate(0,yt.swabLen,0);let U=new Yn(1,10,8),N=fn("XJSCF \xB7 3V",{w:256,h:64,bg:"#15171b",fg:"#e0e2e6",accent:"#f0b81a",font:700});return Zo={hull:new Ht(yt.hullW,yt.hullH,yt.hullL),hullMats:[x({map:r,roughness:.76,normalMap:o,normalScale:new X(.24,.24)}),x({map:s,roughness:.76,normalMap:o,normalScale:new X(.24,.24)}),v,_,v,v],deck:new Ht(yt.deckW,yt.deckT,yt.deckL),deckMats:[_,_,x({map:e,roughness:.72,normalMap:o,normalScale:new X(.22,.22)}),v,_,_],turret:{front:new Ht(u,d,f),frontMats:b(u,d,f,4),rear:new Ht(u,d,f),rearMats:b(u,d,f,5),left:new Ht(f,d,h-2*f),leftMats:b(f,d,h-2*f,0),right:new Ht(f,d,h-2*f),rightMats:b(f,d,h-2*f,1),floor:new Ht(u-2*f,.012,h-2*f)},kraft:g,salmon:y,foamWhite:_,foamGreen:v,barrel:Ty(yt.barrelR*1.15,yt.barrelLen,yt.barrelPitch),barrelMat:new je({color:15791864,roughness:.16,metalness:0,clearcoat:.9,clearcoatRoughness:.08,transparent:!0,opacity:.78,envMapIntensity:1.4,depthWrite:!1}),collarGeo:new ci(yt.barrelR*1.35,.016,8,16),wheel:Ju(yt.wheelR,yt.wheelW),outerWheel:Ju(yt.outerR,yt.outerW),hub:S(yt.wheelW),outerHub:S(yt.outerW),hole:T,wheelMat:new je({color:16251386,roughness:.24,metalness:.02,clearcoat:.85,clearcoatRoughness:.12,transparent:!0,opacity:.92,envMapIntensity:1.25}),hubMat:x({color:16777215,roughness:.35}),holeMat:x({color:8293004,roughness:.45,metalness:.3}),band:E,bandMat:x({color:new bt(ju),roughness:.68,metalness:.02}),axle:new Bt(yt.axleR,yt.axleR,2.66,12).rotateZ(-Math.PI/2),stub:new Bt(.018,.018,.52,8).rotateZ(-Math.PI/2),axleGreen:x({color:5030504,roughness:.32}),axleMetal:x({color:13686492,metalness:.95,roughness:.24}),block:new Ht(yt.blockW,yt.blockH,yt.blockL),blockMat:x({map:c,roughness:.78}),corner:new Ht(.24,.24,.22),cornerMat:x({map:c,color:15780792,roughness:.82}),battery:new Ht(.8,.2,.42),batteryMats:(()=>{let k=x({color:1711136,roughness:.42}),O=x({map:N,roughness:.45});return[k,k,k,k,O,k]})(),yellow:new Ht(.46,.34,.3),yellowMat:x({color:15776804,roughness:.88,normalMap:o,normalScale:new X(.35,.35)}),stick:I,head:P,stickMat:x({color:15920610,roughness:.58}),cottonMat:x({color:16645367,roughness:.98,normalMap:o,normalScale:new X(.4,.4)}),glue:U,glueMat:new je({color:16250608,roughness:.22,clearcoat:.95,clearcoatRoughness:.08,transparent:!0,opacity:.88,envMapIntensity:1.3})},Zo}function nd(){let i=Ay(),t=new Zt,e=new Zt;t.add(e),t.add(Ii(2.75,2.3,.8));let n=(b,S,T,M,E,I=e)=>{let P=new K(b,S);return P.position.set(T,M,E),P.castShadow=!0,P.receiveShadow=!0,I.add(P),P};n(i.hull,i.hullMats,0,yt.clearance+yt.hullH/2,0),n(i.deck,i.deckMats,0,td+yt.deckT/2,0),n(i.battery,i.batteryMats,0,yt.clearance-.1,.22),n(i.yellow,i.yellowMat,0,.19,-.22);let s=new Xe(i.corner,i.cornerMat,4);{let b=new fe,S=0;for(let T of[-1,1])for(let M of[-1,1])b.makeTranslation(T*.96,yt.clearance-.12,M*yt.outerZ),s.setMatrixAt(S++,b)}s.castShadow=!0,e.add(s),n(i.axle,i.axleGreen,0,Er,yt.wheelZ),n(i.axle,i.axleMetal,0,Er,-yt.wheelZ);for(let b of[-1,1])for(let S of[-1,1])n(i.stub,i.axleMetal,b*.95,$u,S*yt.outerZ);let r=new Xe(i.block,i.blockMat,6);{let b=new fe,S=0;for(let T of[-1,1])for(let M of yt.blockZ)b.makeTranslation(T*yt.blockX,Mr+yt.blockH/2,M),r.setMatrixAt(S++,b)}r.castShadow=!0,r.receiveShadow=!0,e.add(r);let o=yt.turretZ,a=yt.turretW,l=yt.turretD,c=yt.turretH,u=yt.wall,h=Mr+c/2;n(i.turret.front,i.turret.frontMats,0,h,o+l/2-u/2),n(i.turret.rear,i.turret.rearMats,0,h,o-l/2+u/2),n(i.turret.left,i.turret.leftMats,a/2-u/2,h,o),n(i.turret.right,i.turret.rightMats,-a/2+u/2,h,o),n(i.turret.floor,i.salmon,0,Mr+.008,o);let d=34,f=new Xe(i.glue,i.glueMat,d);{let b=on(77),S=new fe,T=new Ge,M=new en,E=new D,I=0,P=(U,N,k=1)=>{if(I>=d||b()<.14)return;let O=(.011+b()*.014)*k;M.set(b()*1.2,b()*3,b()*1.2),T.setFromEuler(M),E.set(O*(.8+b()*.8),O*.55,O*(.8+b()*.8)),S.compose(new D(U+(b()-.5)*.018,Mr+c-.002,N+(b()-.5)*.018),T,E),f.setMatrixAt(I++,S)};for(let U=0;U<8;U++){let N=(U/7-.5)*(a-.06);P(N,o+l/2-.01,1),P(N,o-l/2+.01,1)}for(let U=0;U<8;U++){let N=(U/7-.5)*(l-.06);P(a/2-.01,o+N,1),P(-a/2+.01,o+N,1)}for(let U of[-1,1])for(let N of[-1,1])P(U*(a/2-.015),o+N*(l/2-.015),1.5);f.count=I}f.castShadow=!0,e.add(f);let p=yt.barrelPitch,x=new D(0,Math.sin(p),Math.cos(p)),g=new D(...yt.barrelTip),m=g.clone().addScaledVector(x,-yt.barrelLen/2),y=n(i.barrel,i.barrelMat,m.x,m.y,m.z);y.castShadow=!1;for(let b of[o+l/2,o-l/2]){let S=(b-g.z)/x.z,T=g.y+x.y*S,M=n(i.collarGeo,i.glueMat,0,T,b);M.rotation.x=-p,M.castShadow=!1}let _=new Xe(i.stick,i.stickMat,6),v=new Xe(i.head,i.cottonMat,6);{let b=on(99),S=new fe,T=new Ge,M=new en,E=new D(1,1,1);[[a/2-.045,o+l/2-.045,1],[-a/2+.045,o+l/2-.045,1],[a/2-.045,o-l/2+.045,1],[-a/2+.045,o-l/2+.045,1],[a/2-.015,o-l/2+.12,1.15],[a/2-.11,o-l/2+.015,1.1]].forEach(([P,U,N],k)=>{let O=k>=4;M.set((b()-.5)*.14+(O?.3:0),b()*6,(O?.4:0)+(b()-.5)*.14),T.setFromEuler(M),E.set(1,N,1),S.compose(new D(P,Mr+c-(O?.2:.15),U),T,E),_.setMatrixAt(k,S),v.setMatrixAt(k,S)})}_.castShadow=!0,v.castShadow=!0,e.add(_,v);let A=[];for(let[b,S,T]of[[1,yt.wheelZ,"in"],[-1,yt.wheelZ,"in"],[1,-yt.wheelZ,"in"],[-1,-yt.wheelZ,"in"],[1,yt.outerZ,"out"],[-1,yt.outerZ,"out"],[1,-yt.outerZ,"out"],[-1,-yt.outerZ,"out"]]){let M=T==="in",E=new Zt;E.position.set(b*(M?yt.wheelX:yt.outerX),M?Er:$u,S);let I=new Zt;E.add(I);let P=new K(M?i.wheel:i.outerWheel,i.wheelMat);P.castShadow=!0,I.add(P),I.add(new K(M?i.hub:i.outerHub,i.hubMat)),I.add(new K(i.hole,i.holeMat)),e.add(E),A.push({pivot:E,spin:I,front:!1,x:E.position.x,z:S})}return n(i.band,i.bandMat,yt.wheelX,Er,0),n(i.band,i.bandMat,-yt.wheelX,Er,0),Pi({root:t,body:e,wheels:A,flames:[],tailMat:null,paint:null,kind:"toy"},"toy",[])}function ee(i,t,e,n=8){let s=new D(...i),r=new D(...t),o=r.clone().sub(s),a=new Bt(e,e,o.length(),n);return a.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),o.normalize())),a.translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),a}function Ry(i){let e=me(256,256),n=e.getContext("2d");return n.clearRect(0,0,256,256),n.beginPath(),n.arc(256/2,256/2,256*.47,0,oe),n.fillStyle="#f5f3ec",n.fill(),n.save(),n.beginPath(),n.arc(256/2,256/2,256*.47,0,oe),n.clip(),n.fillStyle="#d91e30",n.fillRect(0,256*.77,256,256*.11),n.fillStyle="#181a20",n.fillRect(0,256*.11,256,256*.065),n.restore(),n.lineWidth=7,n.strokeStyle="#14161b",n.beginPath(),n.arc(256/2,256/2,256*.455,0,oe),n.stroke(),n.fillStyle="#14161b",n.font='italic 900 138px "Helvetica Neue", "PingFang SC", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),256/2-4,256/2+5),ge(e,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}var Jo=null;function Uc(){if(Jo)return Jo;let i=t=>new Ut(t);return Jo={tireMat:i({color:2500912,roughness:.82,metalness:.03,envMapIntensity:.38}),rimBarrelMat:i({color:3817290,metalness:.88,roughness:.28,envMapIntensity:1.3}),rimSpokeMat:i({color:14081254,metalness:.92,roughness:.2,envMapIntensity:1.45}),lugMat:i({color:14856216,metalness:.78,roughness:.3}),discMat:i({map:Oo(),metalness:.82,roughness:.4}),caliperMat:i({color:15082542,roughness:.36,metalness:.4}),glassMat:new je({color:726560,metalness:.15,roughness:.05,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.82,envMapIntensity:1.85,depthWrite:!1}),darkInnerMat:i({color:987414,roughness:.94,envMapIntensity:.22,side:De}),trimMat:i({color:1974568,roughness:.62,metalness:.2,envMapIntensity:.5}),rubberMat:i({color:1447964,roughness:.94,envMapIntensity:.22}),steelMat:i({color:12765135,metalness:.94,roughness:.24}),darkSteelMat:i({color:2500912,metalness:.86,roughness:.38}),skidMat:i({color:11054776,metalness:.88,roughness:.34}),springMat:i({color:16736784,roughness:.34,metalness:.38}),seatMat:i({color:1711138,roughness:.86}),harnessMat:i({color:14032430,roughness:.65}),liveryWhite:i({color:15790574,roughness:.42,metalness:.12}),liveryDark:i({color:1711396,roughness:.48,metalness:.25}),headMat:i({color:15660287,emissive:new bt(1,.96,.88),emissiveIntensity:3.4,roughness:.12}),fogMat:i({color:16773320,emissive:new bt(1,.86,.48),emissiveIntensity:3,roughness:.15}),lightBarMat:i({color:15791871,emissive:new bt(.92,.96,1),emissiveIntensity:4.2,roughness:.12}),amberMat:i({color:16755232,emissive:new bt(1,.55,.05),emissiveIntensity:2.2,roughness:.2}),flameMat:i({color:0,emissive:new bt(.32,.72,1),emissiveIntensity:6.5,transparent:!0,opacity:.86,depthWrite:!1,blending:wi}),flame:new qn(.09,.65,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.32),roundel:t=>i({map:Ry(t),transparent:!0,roughness:.48,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),suvWheel:Fs({radius:.42,width:.35,rimRatio:.56,offroad:!0}),buggyWheel:Fs({radius:.45,width:.4,rimRatio:.55,offroad:!0}),dakarWheel:Fs({radius:.45,width:.37,rimRatio:.57,offroad:!0})},Jo}function Nc(i,t,e,n,s,r,o){let a=[];for(let[l,c]of[[r,!0],[o,!1]])for(let u of[-1,1]){let h=new Zt;h.position.set(u*s,n,l);let d=new Zt;h.add(d);let f=new Zt;u<0&&(f.rotation.y=Math.PI),d.add(f);let p=new K(e.tireGeo,i.tireMat);p.castShadow=!0,f.add(p),f.add(new K(e.barrelGeo,i.rimBarrelMat)),f.add(new K(e.spokeGeo,i.rimSpokeMat)),f.add(new K(e.lugGeo,i.lugMat)),f.add(new K(e.discGeo,i.discMat));let x=new Zt;u<0&&(x.rotation.y=Math.PI),x.add(new K(e.caliperGeo,i.caliperMat)),h.add(x),t.add(h),a.push({pivot:h,spin:d,front:c,x:h.position.x,z:l})}return a}function Cy(i,t){let e=new Zt,n=new K(t.tireGeo,i.tireMat);return n.castShadow=!0,e.add(n),e.add(new K(t.barrelGeo,i.rimBarrelMat)),e.add(new K(t.spokeGeo,i.rimSpokeMat)),e.add(new K(t.lugGeo,i.lugMat)),e}function id(i,t,e){let n=new li;n.absarc(0,0,i,-.05,Math.PI+.05,!1),n.lineTo(-t,-.02),n.absarc(0,0,t,Math.PI+.05,-.05,!0),n.closePath();let s=new Ri(n,{depth:e,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:20});return s.rotateY(Math.PI/2),s}function Os(i,t,e){return Bo(i.map(([n,s,r,o])=>({z:n,pts:Ho(s,r,o,t,e)})))}function mt(i,t,e,n,s,r,o=!0){let a=new K(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!1,i.add(a),a}function Gt(i,t,e){return new Ht(i,t,e)}function Fc(i,t,e=6){let n=new Zt;n.add(new K(Gt(t,.11,.13),i.darkSteelMat));let s=(t-.16)/e;for(let r=0;r<e;r++){let o=-(t-.16)/2+s*(r+.5),a=new K(Gt(s*.72,.062,.03),i.lightBarMat);a.position.set(o,0,.06),n.add(a)}return n}function Iy(i,t){let e=Uc(),n=new Zt,s=new Zt;n.add(s),n.add(Ii(2.75,5.45,.84));let r=new je({color:i,metalness:.58,roughness:.3,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35}),o={lean:.04,nLow:5.2,nHigh:4.2},a=.42,l=.98,c=1.5,u=-1.5;mt(s,Os([[-2.4,.9,.7,1.12],[-2.28,.99,.6,1.2],[-1.5,1.01,.58,1.22],[-.82,.99,.58,1.22],[.65,.99,.58,1.22],[1.5,1.01,.58,1.19],[2.22,.96,.62,1.12],[2.38,.86,.72,1.04]],10,o),r,0,0,0),mt(s,Gt(.92,.07,1.05),r,0,1.2,1.56),mt(s,Gt(.7,.045,.16),e.trimMat,0,1.23,1.34,!1);let h=[];h.push(mt(s,Gt(1.58,.64,1.26),e.darkInnerMat,0,1.52,-.14,!1)),h.push(mt(s,Gt(1.76,.11,1.46),r,0,1.91,-.18)),mt(s,Gt(1.78,.72,.16),r,0,1.54,-.86);let d=[];for(let P of[-1,1])d.push(ee([P*.87,1.2,.98],[P*.82,1.88,.52],.042)),d.push(ee([P*.88,1.2,-.1],[P*.84,1.88,-.1],.045)),d.push(ee([P*.88,1.2,-.84],[P*.84,1.88,-.84],.055)),d.push(ee([P*.82,1.88,.52],[P*.84,1.88,-.84],.038));d.push(ee([-.82,1.88,.52],[.82,1.88,.52],.038)),h.push(mt(s,he(d),r,0,0,0));let f=mt(s,Gt(1.58,.76,.03),e.glassMat,0,1.54,.75,!1);f.rotation.x=-.58,h.push(f);for(let P of[-1,1]){let U=mt(s,Gt(.03,.62,.68),e.glassMat,P*.86,1.54,.3,!1);U.rotation.z=-P*.06;let N=mt(s,Gt(.03,.62,.62),e.glassMat,P*.86,1.54,-.46,!1);N.rotation.z=-P*.06,h.push(U,N)}h.push(mt(s,Gt(1.36,.46,.03),e.glassMat,0,1.56,-.95,!1)),mt(s,Gt(1.74,.06,1.38),e.trimMat,0,1.2,-1.62,!1);let p=[];for(let P of[-1,1])p.push(ee([P*.76,1.22,-.98],[P*.74,1.86,-1.04],.035)),p.push(ee([P*.74,1.86,-1.04],[P*.76,1.24,-2.26],.034)),p.push(ee([P*.76,1.24,-1.55],[P*.74,1.58,-1.55],.028));p.push(ee([-.74,1.86,-1.04],[.74,1.86,-1.04],.035)),p.push(ee([-.75,1.55,-1.68],[.75,1.55,-1.68],.028)),mt(s,he(p),e.darkSteelMat,0,0,0);for(let P of[-.4,.4]){let U=Cy(e,e.suvWheel);U.position.set(P,1.46,-1.68),U.rotation.set(.46,0,Math.PI/2),U.scale.setScalar(.86),s.add(U)}let x=id(.62,.5,.17),g=new Bt(.49,.49,.4,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2);for(let P of[c,u])for(let U of[-1,1])mt(s,x,e.trimMat,U>0?.96:-1.13,a,P),mt(s,g,e.darkInnerMat,U*.94,a,P,!1);for(let P of[-1,1])mt(s,Gt(.14,.075,2.24),e.darkSteelMat,P*1.05,.6,.02);mt(s,Gt(1.36,.3,.08),e.darkInnerMat,0,.96,2.36,!1);for(let P=-2;P<=2;P++)mt(s,Gt(1.3,.025,.09),e.darkSteelMat,0,.96+P*.055,2.37,!1);let m=mt(s,Gt(1.26,.05,.62),e.skidMat,0,.58,2.24);m.rotation.x=-.45;let y=[];for(let P of[-1,1])y.push(ee([P*.58,.68,2.46],[P*.54,1.18,2.44],.036)),y.push(ee([P*.54,1.02,2.44],[P*.92,.96,2.3],.03)),y.push(ee([P*.58,.72,2.46],[P*.88,.72,2.34],.03));y.push(ee([-.56,1.16,2.44],[.56,1.16,2.44],.036)),y.push(ee([-.62,.84,2.46],[.62,.84,2.46],.032)),mt(s,he(y),e.darkSteelMat,0,0,0);for(let P of[-.26,.26])mt(s,new Bt(.095,.095,.08,16).rotateX(Math.PI/2),e.darkSteelMat,P,.96,2.46,!1),mt(s,new Rn(.076,16),e.fogMat,P,.96,2.505,!1);let _=[];for(let P of[-1,1])_.push(ee([P*.74,2,-.82],[P*.74,2,.44],.024));for(let P of[-.8,-.38,.04,.42])_.push(ee([-.74,2,P],[.74,2,P],.02));for(let P of[-1,1])for(let U of[-.76,.38])_.push(ee([P*.74,1.93,U],[P*.74,2,U],.02));mt(s,he(_),e.darkSteelMat,0,0,0);let v=Fc(e,1.38,6);v.position.set(0,2.03,.5),s.add(v),mt(s,he([ee([.96,1.18,1],[.91,1.88,.52],.04,8),ee([.91,1.88,.52],[.91,1.96,.46],.044,8)]),e.trimMat,0,0,0);let A=[];for(let P of[-1,1])for(let U of[c,u])A.push(ee([P*.68,.88,U],[P*.9,a+.1,U],.045));mt(s,he(A),e.springMat,0,0,0);let b=new Ut({color:5638156,emissive:new bt(1,.06,.04),emissiveIntensity:1.7,roughness:.25});for(let P of[-1,1])mt(s,Gt(.2,.13,.1),e.trimMat,P*1.03,1.44,.76),mt(s,Gt(.32,.18,.06),e.darkInnerMat,P*.72,.98,2.35,!1),mt(s,Gt(.26,.1,.04),e.headMat,P*.72,.98,2.38,!1),mt(s,Gt(.16,.36,.06),e.darkInnerMat,P*.82,.96,-2.38,!1),mt(s,Gt(.1,.14,.04),b,P*.82,1.04,-2.41,!1),mt(s,Gt(.1,.12,.04),b,P*.82,.88,-2.41,!1);mt(s,Gt(1.86,.14,.16),e.darkSteelMat,0,.68,-2.42),mt(s,Gt(.56,.05,.05),e.amberMat,0,1.88,-1.06,!1),mt(s,new Bt(.052,.056,.55,10).rotateX(Math.PI/2),e.steelMat,.96,.68,-2.02);let S=e.roundel(t);for(let P of[-1,1])mt(s,Gt(.012,.13,2.7),e.liveryWhite,P*1.005,.98,-.15,!1),mt(s,Gt(.012,.045,2.7),e.liveryDark,P*1.006,.88,-.15,!1),mt(s,new Rn(.28,24),S,P*1.015,.94,.15,!1).rotation.y=P*Math.PI/2;let T=mt(s,new Se(.54,.54),S,0,1.975,-.18,!1);T.rotation.x=-Math.PI/2,T.rotation.z=Math.PI;let M=Nc(e,s,e.suvWheel,a,l,c,u),E=[],I=mt(s,e.flame,e.flameMat,.96,.68,-2.32,!1);return I.scale.setScalar(.001),E.push(I),Pi({root:n,body:s,wheels:M,flames:E,tailMat:b,paint:r,kind:"suv"},"suv",h)}function Py(i,t){let e=Uc(),n=new Zt,s=new Zt;n.add(s),n.add(Ii(2.75,4.85,.78));let r=new je({color:i,metalness:.56,roughness:.32,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.35}),o=.45,a=1.06,l=1.36,c=-1.36,u=[],h=.6,d=1.62;for(let M of[-1,1])u.push(ee([M*.64,h,-1.92],[M*.64,h,1.88],.038)),u.push(ee([M*.64,h,-.78],[M*.58,d,-.72],.038)),u.push(ee([M*.64,h,.56],[M*.58,d,.46],.038)),u.push(ee([M*.58,d,-.72],[M*.58,d,.46],.038)),u.push(ee([M*.64,h,.56],[M*.34,h+.14,1.88],.032)),u.push(ee([M*.58,d,.46],[M*.62,h+.24,1.22],.028)),u.push(ee([M*.58,d,-.72],[M*.62,h+.16,-1.68],.032)),u.push(ee([M*.64,h+.28,-.72],[M*.64,h+.28,.54],.028));for(let M of[-1.92,-.78,.56,1.88])u.push(ee([-.64,h,M],[.64,h,M],.038));u.push(ee([-.58,d,-.72],[.58,d,-.72],.038)),u.push(ee([-.58,d,.46],[.58,d,.46],.038)),u.push(ee([-.58,d,-.72],[.58,d,.46],.026)),u.push(ee([.58,d,-.72],[-.58,d,.46],.026)),u.push(ee([-.6,h+.18,-.78],[.58,d,-.72],.026)),mt(s,he(u),r,0,0,0);let f=[];f.push(mt(s,Gt(1.16,.035,1.18),e.darkSteelMat,0,d+.035,-.14));let p=Fc(e,.96,4);p.position.set(0,d+.08,.46),s.add(p),f.push(p),mt(s,Os([[.54,.62,.58,.94],[1.22,.56,.58,.87],[1.92,.34,.64,.77]],8,{lean:.1,nLow:3.2,nHigh:2.4}),r,0,0,0),mt(s,Os([[-1.96,.48,.64,.92],[-1.42,.68,.6,1.08],[-.84,.7,.6,1.08]],8,{lean:.1,nLow:3.2,nHigh:2.4}),r,0,0,0),mt(s,Gt(1.18,.05,2.7),e.skidMat,0,.57,-.04,!1),mt(s,Gt(.52,.12,.5),e.seatMat,0,.72,-.12),mt(s,Gt(.48,.62,.11),e.seatMat,0,1.06,-.4).rotation.x=-.18,f.push(mt(s,Gt(.32,.18,.12),e.seatMat,0,1.42,-.47));for(let M of[-1,1])mt(s,Gt(.08,.52,.24),e.seatMat,M*.25,1,-.3),mt(s,Gt(.055,.46,.025),e.harnessMat,M*.11,1.08,-.34,!1).rotation.x=-.18;mt(s,Gt(1.04,.18,.24),e.trimMat,0,.96,.5),f.push(mt(s,new Bt(.025,.025,.34,8).rotateX(1.2),e.darkSteelMat,0,1.02,.36,!1));let x=mt(s,new ci(.14,.018,8,18),e.trimMat,0,1.06,.22,!1);x.rotation.x=-.35,f.push(x);let g=mt(s,Gt(1.06,.36,.03),e.glassMat,0,1.24,.62,!1);g.rotation.x=-.44,f.push(g),mt(s,Gt(.76,.34,.56),e.darkSteelMat,0,.94,-1.18);for(let M of[-.22,.22])mt(s,new Bt(.14,.14,.06,14).rotateX(Math.PI/2),e.steelMat,M,1.2,-1.04,!1),mt(s,new Bt(.048,.054,.56,10).rotateX(Math.PI/2),e.steelMat,M*1.15,.94,-1.96);let m=[],y=[];for(let M of[-1,1])for(let E of[l,c])m.push(ee([M*.62,h,E+(E>0?-.48:.48)],[M*a,o,E],.032)),m.push(ee([M*.62,h+.06,E],[M*a,o,E],.028)),m.push(ee([M*.62,h+.24,E],[M*(a-.12),o+.16,E],.024)),y.push(ee([M*.62,h+.2,E+(E>0?-.1:.12)],[M*.94,o+.1,E],.044));mt(s,he(m),e.steelMat,0,0,0),mt(s,he(y),e.springMat,0,0,0);for(let M of[-1,1])mt(s,new Bt(.13,.12,.1,16).rotateX(Math.PI/2),e.darkSteelMat,M*.28,.84,1.88,!1),mt(s,new Rn(.105,18),e.headMat,M*.28,.84,1.935,!1);let _=new Ut({color:5638156,emissive:new bt(1,.06,.04),emissiveIntensity:1.7,roughness:.25});for(let M of[-1,1])mt(s,Gt(.18,.09,.05),e.darkInnerMat,M*.38,.88,-1.97,!1),mt(s,Gt(.14,.055,.04),_,M*.38,.88,-1.995,!1);mt(s,Gt(.46,.05,.05),e.amberMat,0,1.56,-.74,!1);let v=e.roundel(t),A=mt(s,new Se(.48,.48),v,0,.925,1.24,!1);A.rotation.x=-Math.PI/2;for(let M of[-1,1])mt(s,new Rn(.25,24),v,M*.708,.85,-1.42,!1).rotation.y=M*Math.PI/2;let b=Nc(e,s,e.buggyWheel,o,a,l,c),S=[],T=mt(s,e.flame,e.flameMat,.25,.94,-2.26,!1);return T.scale.setScalar(.001),S.push(T),Pi({root:n,body:s,wheels:b,flames:S,tailMat:_,paint:r,kind:"buggy"},"buggy",f)}function Ly(i,t){let e=Uc(),n=new Zt,s=new Zt;n.add(s),n.add(Ii(2.8,5.45,.85));let r=new je({color:i,metalness:.64,roughness:.26,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.42}),o=.45,a=1,l=1.5,c=-1.5;mt(s,Os([[-2.44,.9,.68,1.12],[-2.28,.99,.6,1.2],[-1.5,1.02,.58,1.24],[-.62,.98,.58,1.28],[.12,.98,.58,1.3],[.85,1,.58,1.24],[1.52,1.02,.58,1.14],[2.18,.94,.62,.98],[2.44,.72,.74,.88]],11,{lean:.1,nLow:3.8,nHigh:2.8}),r,0,0,0);let h=[];h.push(mt(s,Gt(1.22,.42,1.36),e.darkInnerMat,0,1.42,-.08,!1)),h.push(mt(s,Os([[-1.12,.76,1.2,1.32],[-.58,.82,1.24,1.72],[.22,.82,1.24,1.74],[.78,.78,1.22,1.54],[1.14,.68,1.16,1.26]],9,{lean:.1,nLow:2.6,nHigh:2.2}),e.glassMat,0,0,0,!1)),h.push(mt(s,Os([[-.92,.68,1.54,1.62],[-.58,.77,1.68,1.785],[.22,.77,1.7,1.795],[.58,.71,1.58,1.66]],8,{lean:.08,nLow:2.4,nHigh:2}),r,0,0,0));let d=[];for(let S of[-1,1])d.push(ee([S*.7,1.2,1.06],[S*.68,1.64,.52],.036)),d.push(ee([S*.78,1.24,-.14],[S*.74,1.72,-.18],.034)),d.push(ee([S*.76,1.22,-1.16],[S*.68,1.62,-.78],.046));h.push(mt(s,he(d),e.trimMat,0,0,0)),h.push(mt(s,Gt(.46,.13,.5),e.trimMat,0,1.83,-.14)),h.push(mt(s,Gt(.4,.075,.05),e.darkInnerMat,0,1.84,.12,!1));let f=Fc(e,1.24,6);f.position.set(0,1.74,.56),s.add(f),h.push(f),mt(s,Gt(.76,.035,.34),e.trimMat,0,1.15,1.62,!1).rotation.x=.16,mt(s,Gt(1.22,.05,.52),e.skidMat,0,.58,2.24).rotation.x=-.38,mt(s,Gt(1.18,.18,.08),e.darkInnerMat,0,.8,2.41,!1);let p=id(.66,.52,.18),x=new Bt(.51,.51,.42,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2);for(let S of[l,c])for(let T of[-1,1])mt(s,p,e.trimMat,T>0?.96:-1.14,o,S),mt(s,x,e.darkInnerMat,T*.94,o,S,!1);let g=[],m=[];for(let S of[-1,1])for(let T of[l,c])g.push(ee([S*.58,o,T+(T>0?-.45:.45)],[S*a,o,T],.032)),g.push(ee([S*.58,o+.06,T],[S*a,o,T],.028)),m.push(ee([S*.62,o+.38,T+(T>0?.22:-.22)],[S*.92,o+.14,T],.048)),mt(s,Gt(.32,.25,.024),e.rubberMat,S*a,o-.12,T-Math.sign(T)*.5);mt(s,he(g),e.steelMat,0,0,0),mt(s,he(m),e.springMat,0,0,0),mt(s,Gt(1.86,.04,.42),e.trimMat,0,1.5,-2.26).rotation.x=.1;for(let S of[-1,1])mt(s,Gt(.045,.34,.18),e.trimMat,S*.58,1.32,-2.24),mt(s,Gt(.035,.24,.48),r,S*.93,1.48,-2.26),mt(s,Gt(.1,.28,.52),e.trimMat,S*.96,1.04,-1.56,!1);mt(s,Gt(.96,.05,.46),e.trimMat,0,1.28,-1.52,!1),mt(s,Gt(1.66,.26,.06),e.darkInnerMat,0,.94,-2.43,!1);let y=new Ut({color:5638156,emissive:new bt(1,.06,.04),emissiveIntensity:1.8,roughness:.22});mt(s,Gt(1.52,.035,.045),y,0,.98,-2.46,!1),mt(s,Gt(.24,.055,.05),e.amberMat,0,1.12,-2.38,!1);for(let S of[-1,1]){mt(s,Gt(.42,.14,.05),e.darkInnerMat,S*.56,.91,2.38,!1);for(let T=0;T<3;T++)mt(s,Gt(.095,.075,.03),e.headMat,S*.56+(T-1)*.12,.91,2.41,!1);mt(s,Gt(.32,.075,.05),y,S*.62,.92,-2.46,!1),mt(s,new Bt(.052,.056,.24,12).rotateX(Math.PI/2),e.steelMat,S*.35,.65,-2.5)}let _=e.roundel(t);for(let S of[-1,1])mt(s,Gt(.012,.14,2.9),e.liveryWhite,S*.99,.98,-.06,!1),mt(s,Gt(.012,.05,2.9),e.liveryDark,S*.992,.88,-.06,!1),mt(s,new Rn(.3,24),_,S*1.005,.96,.16,!1).rotation.y=S*Math.PI/2;let v=mt(s,new Se(.52,.52),_,0,1.805,-.44,!1);v.rotation.x=-Math.PI/2,v.rotation.z=Math.PI;let A=Nc(e,s,e.dakarWheel,o,a,l,c),b=[];for(let S of[-1,1]){let T=mt(s,e.flame,e.flameMat,S*.35,.65,-2.62,!1);T.scale.setScalar(.001),b.push(T)}return Pi({root:n,body:s,wheels:A,flames:b,tailMat:y,paint:r,kind:"dakar"},"dakar",h)}function sd(i,t,e=7){return i==="buggy"?Py(t,e):i==="dakar"?Ly(t,e):Iy(t,e)}var Hs=6;function rd(i,t,e){return i==="toy"?nd():i==="suv"||i==="buggy"||i==="dakar"?sd(i,t,e):qu(t)}var Ko=class{constructor(t){this.game=t,this.track=t.track,this.cars=[],this.drivers=[],this.phase="idle",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.holdT=1,this.rubber=0,this.diff=dn.normal,this.diffKey="normal",this.events=[],this.playerProgress=0,this.wrongWay=!1,this.wwT=0,this.finishOrder=[],this.order=[],this.lastPlayerPos=0,this.gantryLights=null}playerKind(){let t=this.game.settings.car;return Ue[t]?t:"sport"}setPlayerModel(t){let e=this.player;!e||!Ue[t]||e.modelKind===t&&e.model||this.swapModel(e,t,wc)}swapModel(t,e,n){t.model&&(this.game.scene.remove(t.model.root),t.model.cockpit&&t.model.cockpit.dispose&&t.model.cockpit.dispose(),t.model.paint&&t.model.paint.dispose&&t.model.paint.dispose(),t.model.tailMat&&t.model.tailMat.dispose&&t.model.tailMat.dispose()),t.spec=Ue[e],t.modelKind=e,t.color=e==="toy"?fr.color:n,t.model=rd(e,t.color,t.isPlayer?7:201+t.slot),this.game.scene.add(t.model.root),_r(t.model,t,0,0)}setTrack(t){this.track=t;for(let e of this.cars)e.track=t;for(let e of this.drivers)e.track=t;for(let e=0;e<Hs-1;e++){let n=this.cars[e],s=t.def.aiModels[e]||"sport";n.modelKind!==s&&this.swapModel(n,s,Tc[e].color)}}build(){let t=this.track;for(let e=0;e<Hs;e++){let n=e===Hs-1,s=n?{name:wu,color:wc,skill:.975}:Tc[e],r=n?this.playerKind():t.def.aiModels[e]||"sport",o=new Go(t,{isPlayer:n});o.name=s.name,o.color=r==="toy"?fr.color:s.color,o.slot=e,o.skill=s.skill,o.spec=Ue[r],o.modelKind=r,o.model=rd(r,o.color,n?7:201+e),this.game.scene.add(o.model.root),this.cars.push(o),this.drivers.push(new Vo(o,t,{pace:1,lineOffset:(e%2===0?-1:1)*(1.2+.6*(e*7%3/2)),lookBias:.95+.1*(e*3%3/2)}))}this.player=this.cars[Hs-1]}setup(t){this.cars.length||this.build();let e=this.track;this.diffKey=t,this.diff=dn[t]||dn.normal,this.rubber=this.diff.rubber;let n=on(Date.now()>>>0||1);this.holdT=.7+n()*.8;for(let s=0;s<Hs;s++){let r=this.cars[s];r.place(e.gridSlot(s),0),r.lap=0,r.cp1=!0,r.cp2=!0,r.sPrev=r.s,r.progress=r.s,r.lapTimes=[],r.lapStart=0,r.bestLap=1/0,r.finished=!1,r.finishTime=0,r.finishPos=0,r.pos=s+1,r.nitro=be.nitro.start,r.gear=1,r.rpm=be.rpmIdle,r.boosting=!1,r.slipstream=!1,r.bump=0;let o=this.drivers[s];o.pace=this.diff.speed*r.skill,o.stuckT=0,o.reverseT=0,o.strikes=0,_r(r.model,r,0,0)}this.phase="grid",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.finishOrder=[],this.playerProgress=this.player.progress,this.wrongWay=!1,this.wwT=0,this.lastPlayerPos=Hs,this.order=this.cars.slice(),this.setLights(0)}setLights(t){this.lights=t,this.gantryLights&&this.gantryLights.forEach((e,n)=>{e.emissiveIntensity=n<t?7:0})}step(t){if(this.events.length=0,this.phase==="idle")return;let e=this.game,n=this.player;if(this.phase==="grid"){this.countT+=t;let s=this.countT<.6?0:Math.min(5,Math.floor((this.countT-.6)/.7)+1);s!==this.lights&&(this.setLights(s),this.events.push({type:"light",n:s}));for(let r of this.cars){let o=r.isPlayer?e.autopilot?.3:Math.max(0,e.input.drive().throttle):.35+.3*Math.sin(this.countT*9+r.slot*2);r.updateDrivetrain(t,Math.max(0,o))}if(this.countT>=3.4+this.holdT){this.phase="racing",this.racing=!0,this.time=0,this.setLights(0),this.events.push({type:"go"});for(let r of this.cars)r.lapStart=0}return}this.time+=t;for(let s of this.cars){let r=s.isPlayer&&!s.finished&&!e.autopilot?e.testInput||e.input.drive():this.drivers[s.slot].control(t,this);s.step(t,r),s.bump=0}this.slipstreams(),this.collisions();for(let s of this.cars)this.updateProgress(s,t);this.rank(),this.playerProgress=n.progress}slipstreams(){let t=this.track.length;for(let e of this.cars)if(e.slipstream=!1,!(e.vF<25))for(let n of this.cars){if(n===e)continue;let s=n.s-e.s;if(s>t/2&&(s-=t),s<-t/2&&(s+=t),s>4&&s<24&&Math.abs(n.lat-e.lat)<2.6&&n.vF>15){e.slipstream=!0;break}}}collisions(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=s.x-r.x,a=s.z-r.z;if(o*o+a*a>49)continue;let l=Math.sin(s.yaw),c=Math.cos(s.yaw),u=Math.sin(r.yaw),h=Math.cos(r.yaw);for(let d of s.spec.circles){let f=s.x+l*d.z,p=s.z+c*d.z;for(let x of r.spec.circles){let g=r.x+u*x.z,m=r.z+h*x.z,y=g-f,_=m-p,v=d.r+x.r,A=y*y+_*_;if(A>=v*v||A<1e-8)continue;let b=Math.sqrt(A);y/=b,_/=b;let S=v-b;s.x-=y*S*.5,s.z-=_*S*.5,r.x+=y*S*.5,r.z+=_*S*.5;let T=(r.vx-s.vx)*y+(r.vz-s.vz)*_;if(T<0){let M=-(1.25*T)/2;s.vx-=y*M,s.vz-=_*M,r.vx+=y*M,r.vz+=_*M;let E=-_,I=y,P=(r.vx-s.vx)*E+(r.vz-s.vz)*I;s.vx+=E*P*.1,s.vz+=I*P*.1,r.vx-=E*P*.1,r.vz-=I*P*.1;let U=-T;s.bump=Math.max(s.bump,U),r.bump=Math.max(r.bump,U),(s.isPlayer||r.isPlayer)&&this.events.push({type:"bump",strength:U,other:s.isPlayer?r:s})}}}}}updateProgress(t,e){let n=this.track.length,s=t.s,r=t.sPrev;if(r>n*.8&&s<n*.2?(!t.finished&&t.cp1&&t.cp2&&this.onLap(t),t.cp1=t.cp2=!1):r<n*.2&&s>n*.8&&(t.lap--,t.cp1=t.cp2=!0),r<n/3&&s>=n/3&&s-r<n/2&&(t.cp1=!0),r<2*n/3&&s>=2*n/3&&s-r<n/2&&(t.cp2=!0),t.sPrev=s,t.progress=t.lap*n+s,t.isPlayer&&this.racing&&!t.finished){let o=s-r;o<-.01&&o>-n/2&&t.vF>3?this.wwT+=e:this.wwT=0,this.wrongWay=this.wwT>1.2}}onLap(t){t.lap++;let e=this.time-t.lapStart;if(t.lapStart=this.time,t.lap>=2){t.lapTimes.push(e);let n=e<t.bestLap;n&&(t.bestLap=e),t.isPlayer&&t.lap<=this.track.laps&&this.events.push({type:"lap",lap:t.lap,time:e,best:n})}t.lap>this.track.laps&&(t.finished=!0,t.finishTime=this.time,t.finishPos=this.finishOrder.length+1,this.finishOrder.push(t),t.isPlayer&&(this.phase="finished",this.events.push({type:"finish",pos:t.finishPos})))}rank(){let t=this.cars.slice().sort((n,s)=>n.finished&&s.finished?n.finishTime-s.finishTime:n.finished?-1:s.finished?1:s.progress-n.progress);t.forEach((n,s)=>{n.pos=s+1}),this.order=t;let e=this.player;this.racing&&!e.finished&&this.lastPlayerPos!==e.pos&&this.events.push({type:"pos",pos:e.pos,up:e.pos<this.lastPlayerPos}),this.lastPlayerPos=e.pos}resetPlayer(){let t=this.track.worldAt(this.player.s,0,{});this.player.place(t,0)}standings(){let t=this.order.find(n=>n.finished)||null,e=this.player;return this.order.map(n=>({name:n.name,color:n.color,isPlayer:n.isPlayer,pos:n.pos,finished:n.finished,finishTime:n.finished?n.finishTime:null,gap:n.finished&&t?n.finishTime-t.finishTime:null,behind:Math.max(0,Math.round(e.progress-n.progress)),bestLap:n.bestLap,laps:n.lapTimes.length}))}};var od=new D,ad=new D,ld=new D,Qo=class{constructor(t){this.camera=t,this.mode="chase",this.pos=new D,this.look=new D,this.shake=0,this.fov=62,this.roll=0,this.headX=0,this.headY=0,this.headZ=0,this.apexYaw=0,this.ready=!1}addShake(t){this.shake=Math.min(1.6,this.shake+t)}snap(t){this.ready=!1,this.shake=0,this.roll=0,this.headX=this.headY=this.headZ=this.apexYaw=0,this.update(1/60,t,{})}cycle(){let t=["chase","cockpit","hood","roof"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.ready=!1,this.mode}update(t,e,{time:n=0,menu:s=!1,orbit:r=!1}={}){let o=this.camera,a=e.spec&&e.spec.cam||Ue.sport.cam,l=Math.sin(e.yaw),c=Math.cos(e.yaw),u=-c,h=l,d=ct(Math.abs(e.vF)/80,0,1),f=!s&&!r&&this.mode==="cockpit",p=62,x=0;this.shake=Math.max(0,this.shake-t*2.2);let g=f?.05:.3,m=9e3;if((o.near!==g||o.far!==m)&&(o.near=g,o.far=m),s||r){let v=n*(r?.42:.14)+(s?2.15:.6),A=r?a.orbitR*1.12:a.orbitR,b=e.x+Math.sin(v)*A,S=e.z+Math.cos(v)*A,T=e.y+(r?a.orbitH+.35:a.orbitH*.88+Math.sin(v*1.4)*.14),M=s?a.orbitR*.36:0,E=-Math.cos(v)*M,I=Math.sin(v)*M,P=e.x+E,U=e.y+(s?.62:.55),N=e.z+I;if(!this.ready)this.pos.set(b,T,S),this.look.set(P,U,N);else{let k=1-Math.exp(-4*t);this.pos.x+=(b-this.pos.x)*k,this.pos.y+=(T-this.pos.y)*k,this.pos.z+=(S-this.pos.z)*k,this.look.x+=(P-this.look.x)*k*2,this.look.y+=(U-this.look.y)*k*2,this.look.z+=(N-this.look.z)*k*2}p=44,this.ready=!0}else if(f){let v=a.cockpit||Ue.sport.cam.cockpit,A=Math.max(t,1/120),b=ct(-e.accelSmoothed*.0022,-.032,.038),S=ct(-e.yawRateSmoothed*d*.032,-.022,.022),T=ct(-e.accelSmoothed*7e-4,-.01,.01),M=ct(e.steer*.22+e.yawRateSmoothed*.13,-.135,.135);this.ready?(this.headX=bn(this.headX,S,8,A),this.headY=bn(this.headY,T,8,A),this.headZ=bn(this.headZ,b,7,A),this.apexYaw=bn(this.apexYaw,M,6.5,A)):(this.headX=S,this.headY=T,this.headZ=b,this.apexYaw=M);let E=(e.onCurb?.008:e.onGrass?.007:e.onLoose?.0035:.0012)*ct(Math.abs(e.vF)/35,0,1),I=Math.sin(n*58+e.x)*E,P=Math.cos(n*43+e.z)*E*.5,U=this.shake*.038,N=U>5e-4?Math.sin(n*53)*U:0,k=U>5e-4?Math.cos(n*61)*U*.8:0;od.set(v.x+this.headX+P+N,v.y+this.headY+I+k,v.z+this.headZ);let O=32,j=ct(e.accelSmoothed*.014,-.25,.18);if(ad.set(v.x+Math.sin(this.apexYaw)*O,v.lookY+j,v.z+Math.cos(this.apexYaw)*O),e.model&&e.model.body){e.model.root.updateMatrixWorld(!0);let G=e.model.body.matrixWorld;this.pos.copy(od).applyMatrix4(G),this.look.copy(ad).applyMatrix4(G),ld.set(Math.sin(e.model.body.rotation.z*.45),Math.cos(e.model.body.rotation.z*.45),0),o.up.copy(ld).applyAxisAngle(new D(0,1,0),e.yaw).normalize()}else this.pos.set(e.x+l*v.z-u*v.x,e.y+v.y,e.z+c*v.z-h*v.x),this.look.set(this.pos.x+l*30,e.y+v.lookY,this.pos.z+c*30),o.up.set(0,1,0);p=v.fov+9*d*d+(e.boosting?6:0),this.fov=bn(this.fov,p,5,t),o.fov=this.fov,o.updateProjectionMatrix(),o.position.copy(this.pos),o.lookAt(this.look),this.ready=!0;return}else if(this.mode==="hood"||this.mode==="roof"){let A=this.mode==="hood"?a.hood:a.roof;this.pos.set(e.x+l*A.fwd,e.y+A.up,e.z+c*A.fwd),this.look.set(e.x+l*40,e.y+A.lookY-e.accelSmoothed*.02,e.z+c*40),p=A.fov+12*d+(e.boosting?4:0),this.ready=!0}else{let v=a.back+d*a.backK+(e.boosting?.45:0),A=a.up+d*a.upK,b=ct(-e.yawRateSmoothed*d*.65,-.55,.55),S=e.x-l*v+u*b,T=e.y+A,M=e.z-c*v+h*b;if(!this.ready)this.pos.set(S,T,M);else{let k=1-Math.exp(-6.8*t);this.pos.x+=(S-this.pos.x)*k,this.pos.y+=(T-this.pos.y)*k,this.pos.z+=(M-this.pos.z)*k}let E=a.look+d*a.lookK,I=ct(e.steer*d*1.4,-.9,.9),P=e.x+l*E-u*I,U=e.y+.98,N=e.z+c*E-h*I;if(!this.ready)this.look.set(P,U,N);else{let k=1-Math.exp(-11*t);this.look.x+=(P-this.look.x)*k,this.look.y+=(U-this.look.y)*k,this.look.z+=(N-this.look.z)*k}p=60+17*d*d+(e.boosting?6:0),x=ct(-e.yawRateSmoothed*d*.018,-.022,.022),this.ready=!0}this.fov=bn(this.fov,p,4.5,t),this.roll=bn(this.roll,x,6,t),o.fov=this.fov,o.updateProjectionMatrix(),o.position.copy(this.pos),o.up.set(0,1,0);let y=this.shake+(e.onCurb?.05:e.onGrass?.04:0)*ct(Math.abs(e.vF)/40,0,1),_=n*47;y>.001&&(o.position.x+=Math.sin(_*1.3)*y*.24,o.position.y+=Math.sin(_*1.7+1)*y*.18,o.position.z+=Math.cos(_*1.1+2)*y*.24),o.lookAt(this.look),o.rotation.z+=this.roll,y>.001&&(o.rotation.z+=Math.sin(_*2.3)*y*.01)}};var cd=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aRot;
  attribute vec3 aColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    vColor = aColor;
    float c = cos(aRot), s = sin(aRot);
    vec2 rp = vec2(position.x * c - position.y * s, position.x * s + position.y * c);
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += rp * aSize;
    gl_Position = projectionMatrix * mv;
  }
`,Dy=`
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float a = t.a * vAlpha;
    if (a < 0.004) discard;
    // \u5229\u7528\u8D34\u56FE\u4EAE\u5EA6\u901A\u9053\u53E0\u52A0\u67D4\u548C\u9876\u4EAE\u5E95\u6697\u7684\u4F53\u79EF\u5C42\u6B21
    vec3 col = vColor * (0.76 + t.r * 0.44);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Uy=`
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uSoft;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float core = exp(-d * d * 5.2);
    float halo = smoothstep(1.0, uSoft, d);
    float a = (halo * 0.7 + core * 0.6) * vAlpha;
    if (a < 0.003) discard;
    vec3 col = vColor * (1.0 + core * 1.4);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Ny=`
  attribute float aBirth;
  uniform float uTime;
  varying float vA;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vA = clamp(1.0 - (uTime - aBirth) / 24.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Fy=`
  varying float vA;
  varying vec2 vUv;
  uniform vec3 uColor;
  void main() {
    // \u8F6F\u8FB9 + \u7EC6\u817B\u591A\u9053\u8F6E\u80CE\u7EB5\u5411\u80CE\u7EB9
    float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float groove = 0.78 + 0.22 * sin(vUv.x * 25.13);
    gl_FragColor = vec4(uColor, vA * edge * groove * 0.68);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,jo=class{constructor(t,{additive:e=!1,soft:n=.2,cloud:s=!1}={}){this.count=t,this.n=0;let r=l=>new Float32Array(t*l);this.x=r(1),this.y=r(1),this.z=r(1),this.vx=r(1),this.vy=r(1),this.vz=r(1),this.life=r(1),this.maxLife=r(1),this.size=r(1),this.grow=r(1),this.alpha=r(1),this.rot=r(1),this.rotV=r(1),this.r=r(1),this.g=r(1),this.b=r(1),this.drag=r(1),this.grav=r(1);let o=new Se(1,1);this.aSize=new ai(r(1),1),this.aAlpha=new ai(r(1),1),this.aRot=new ai(r(1),1),this.aColor=new ai(r(3),3),o.setAttribute("aSize",this.aSize),o.setAttribute("aAlpha",this.aAlpha),o.setAttribute("aRot",this.aRot),o.setAttribute("aColor",this.aColor);let a=s?new Qe({uniforms:{uMap:{value:Uu()}},vertexShader:cd,fragmentShader:Dy,transparent:!0,depthWrite:!1,blending:si}):new Qe({uniforms:{uSoft:{value:n}},vertexShader:cd,fragmentShader:Uy,transparent:!0,depthWrite:!1,blending:e?wi:si});this.mesh=new Xe(o,a,t),this.mesh.frustumCulled=!1,this.mesh.count=0,this.m4=new fe,this.mesh.instanceMatrix.setUsage(Ao)}spawn(t,e,n,s,r,o,a){if(this.n>=this.count)return;let l=this.n++;this.x[l]=t,this.y[l]=e,this.z[l]=n,this.vx[l]=s,this.vy[l]=r,this.vz[l]=o,this.life[l]=0,this.maxLife[l]=a.life,this.size[l]=a.size,this.grow[l]=a.grow||0,this.alpha[l]=a.alpha,this.rot[l]=Math.random()*oe,this.rotV[l]=(Math.random()-.5)*(a.spin??1.8),this.r[l]=a.r,this.g[l]=a.g,this.b[l]=a.b,this.drag[l]=a.drag||0,this.grav[l]=a.grav||0}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){let o=--this.n;if(e!==o)for(let a of["x","y","z","vx","vy","vz","life","maxLife","size","grow","alpha","rot","rotV","r","g","b","drag","grav"])this[a][e]=this[a][o];continue}let r=1-Math.min(1,this.drag[e]*t);this.vx[e]*=r,this.vz[e]*=r,this.vy[e]=this.vy[e]*r+this.grav[e]*t,this.x[e]+=this.vx[e]*t,this.y[e]+=this.vy[e]*t,this.z[e]+=this.vz[e]*t,this.size[e]+=this.grow[e]*t,this.rot[e]+=this.rotV[e]*t,e++}let n=this.life,s=this.maxLife;for(let r=0;r<this.n;r++){let o=n[r]/s[r];this.m4.makeTranslation(this.x[r],this.y[r],this.z[r]),this.mesh.setMatrixAt(r,this.m4),this.aSize.array[r]=this.size[r],this.aAlpha.array[r]=this.alpha[r]*Math.pow(1-o,1.25)*Math.min(1,o*9),this.aRot.array[r]=this.rot[r],this.aColor.array[r*3]=this.r[r],this.aColor.array[r*3+1]=this.g[r],this.aColor.array[r*3+2]=this.b[r]}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.aRot.needsUpdate=!0,this.aColor.needsUpdate=!0}},kc=class{constructor(t=900){this.max=t,this.next=0,this.used=0;let e=new Float32Array(t*4*3),n=new Float32Array(t*4*2),s=new Float32Array(t*4),r=new Uint32Array(t*6);for(let a=0;a<t;a++){let l=a*4,c=a*6,u=a*8;n[u]=0,n[u+1]=0,n[u+2]=1,n[u+3]=0,n[u+4]=0,n[u+5]=1,n[u+6]=1,n[u+7]=1,r[c]=l,r[c+1]=l+2,r[c+2]=l+1,r[c+3]=l,r[c+4]=l+3,r[c+5]=l+2}let o=new He;this.posAttr=new pe(e,3).setUsage(Ao),this.birthAttr=new pe(s,1).setUsage(Ao),o.setAttribute("position",this.posAttr),o.setAttribute("uv",new pe(n,2)),o.setAttribute("aBirth",this.birthAttr),o.setIndex(new pe(r,1));for(let a=1;a<e.length;a+=3)e[a]=-1e3;this.mat=new Qe({uniforms:{uTime:{value:0},uColor:{value:new bt(.015,.016,.018)}},vertexShader:Ny,fragmentShader:Fy,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.mesh=new K(o,this.mat),this.mesh.frustumCulled=!1,s.fill(-1e6)}add(t,e,n,s,r,o,a){let l=n-t,c=s-e,u=Math.hypot(l,c);if(u<.05||u>4)return!1;l/=u,c/=u;let h=-c*o*.5,d=l*o*.5,f=this.next;this.next=(this.next+1)%this.max;let p=this.posAttr.array,x=this.birthAttr.array,g=f*12;p[g]=t+h,p[g+1]=r,p[g+2]=e+d,p[g+3]=t-h,p[g+4]=r,p[g+5]=e-d,p[g+6]=n+h,p[g+7]=r,p[g+8]=s+d,p[g+9]=n-h,p[g+10]=r,p[g+11]=s-d;let m=f*4;return x[m]=x[m+1]=x[m+2]=x[m+3]=a,this.posAttr.needsUpdate=!0,this.birthAttr.needsUpdate=!0,this.used=Math.min(this.max,this.used+1),this.mesh.geometry.setDrawRange(0,this.used*6),!0}},ta=class{constructor(t){this.smoke=new jo(780,{cloud:!0}),this.glow=new jo(460,{additive:!0,soft:.25}),this.skids=new kc(900),t.add(this.skids.mesh,this.smoke.mesh,this.glow.mesh),this.last=new Map,this.sparkT=new Map}reset(){this.smoke.n=0,this.glow.n=0,this.last.clear(),this.skids.birthAttr.array.fill(-1e6),this.skids.birthAttr.needsUpdate=!0}update(t,e,n){let s=this.smoke,r=this.glow,o=this.skids;for(let a of e.cars){let l=Math.sin(a.yaw),c=Math.cos(a.yaw),u=-c,h=l,d=a.vF,f=a.slip,p=a.spec.rearWheels,x=p.z,g=p.x,m=[[a.x+l*x+u*g,a.z+c*x+h*g],[a.x+l*x-u*g,a.z+c*x-h*g]],y=this.last.get(a);y||(y=[null,null],this.last.set(a,y));let _=e.track.surface!=="asphalt",v=e.track.surface==="gravel"?[.56,.57,.54]:[.76,.52,.3];if(_&&a.onRoad){let A=Math.abs(d),b=ct((A-8)/34,0,1)*.24+ct(A/58,0,1)*.22+ct((f-2)/6,0,1)*.38;if(Math.random()<b){let S=m[Math.random()<.5?0:1],T=.88+Math.random()*.24;s.spawn(S[0],a.y+.22,S[1],a.vx*.55+(Math.random()-.5)*2.4,.9+Math.random()*1.4,a.vz*.55+(Math.random()-.5)*2.4,{life:1.5+Math.random()*.9,size:.85,grow:3.4,alpha:.3,spin:2.2,r:v[0]*T,g:v[1]*T,b:v[2]*T,drag:1.65,grav:.28})}}if(!_&&a.onRoad&&f>2.4){let A=ct((f-2.4)/6,0,1);for(let b=0;b<2;b++){let S=m[b];if(y[b]&&o.add(y[b][0],y[b][1],S[0],S[1],a.y+.015,.31,n),y[b]=S,Math.random()<A*.88){let T=.86+Math.random()*.16;s.spawn(S[0],a.y+.22,S[1],a.vx*.22+(Math.random()-.5)*1.8,.95+Math.random()*1.1,a.vz*.22+(Math.random()-.5)*1.8,{life:1.2+Math.random()*.65,size:.72,grow:2.9,alpha:.34*A+.12,spin:2.4,r:.82*T,g:.84*T,b:.88*T,drag:1.55,grav:.55})}}}else if(y[0]=null,y[1]=null,a.onGrass&&Math.abs(d)>5&&Math.random()<.62){let A=m[Math.random()<.5?0:1];s.spawn(A[0],a.y+.16,A[1],a.vx*.2+(Math.random()-.5)*1.8,.7+Math.random()*.9,a.vz*.2+(Math.random()-.5)*1.8,{life:.95+Math.random()*.55,size:.75,grow:2.4,alpha:.42,spin:2,r:.44,g:.38,b:.22,drag:1.8,grav:.3})}if(a.wallHit>2){let A=Math.sign(a.lat),b=a.x+u*A*1,S=a.z+h*A*1,T=Math.min(44,10+a.wallHit*2);for(let M=0;M<T;M++)r.spawn(b,a.y+.5+Math.random()*.4,S,-u*A*(2+Math.random()*6.5)+(Math.random()-.5)*4+a.vx*.4,1.2+Math.random()*5.2,-h*A*(2+Math.random()*6.5)+(Math.random()-.5)*4+a.vz*.4,{life:.35+Math.random()*.42,size:.12,alpha:1,r:1.4,g:.76,b:.24,drag:1,grav:-12});for(let M=0;M<6;M++)s.spawn(b,a.y+.6,S,(Math.random()-.5)*2.2,1+Math.random(),(Math.random()-.5)*2.2,{life:.85,size:.68,grow:2.2,alpha:.32,r:.65,g:.65,b:.68,drag:2,grav:.5})}if(a.wallScrape>0){let A=Math.sign(a.lat),b=a.x+u*A*1,S=a.z+h*A*1,T=this.sparkT.get(a)||0;T-=t,T<=0&&(T=.025,r.spawn(b,a.y+.55,S,-u*A*(1+Math.random()*3.5)+a.vx*.5,.5+Math.random()*2.2,-h*A*(1+Math.random()*3.5)+a.vz*.5,{life:.26+Math.random()*.32,size:.095,alpha:1,r:1.4,g:.82,b:.28,drag:1,grav:-10})),this.sparkT.set(a,T)}if(a.boosting)for(let A of a.spec.exhaust)r.spawn(a.x+l*A.z+u*A.x,a.y+A.y,a.z+c*A.z+h*A.x,-l*7.5+(Math.random()-.5)*1.1+a.vx,(Math.random()-.5)*1,-c*7.5+(Math.random()-.5)*1.1+a.vz,{life:.26+Math.random()*.22,size:.28,grow:.65,alpha:.92,r:.42,g:.82,b:1.45,drag:3.2,grav:.35})}s.update(t),r.update(t),o.mat.uniforms.uTime.value=n}};var ky=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Oy=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-0.5, -0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.5, -0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-0.5, 0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.5, 0.5)).rgb;
    c *= 0.25;
    float l = max(c.r, max(c.g, c.b));
    float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-4);
    float w = max(soft, l - uThreshold) / max(l, 1e-4);
    // \u538B\u5236\u6781\u4EAE\u5355\u50CF\u7D20\u8424\u706B\u866B\u95EA\u70C1
    vec3 outC = min(c * w, vec3(6.0));
    gl_FragColor = vec4(outC, 1.0);
  }
`,Hy=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.25;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb * 0.1875;
    gl_FragColor = vec4(c, 1.0);
  }
`,By=`
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.227027;
    vec2 o1 = uDir * 1.3846153846, o2 = uDir * 3.2307692308;
    c += (texture2D(tDiffuse, vUv + o1).rgb + texture2D(tDiffuse, vUv - o1).rgb) * 0.3162162162;
    c += (texture2D(tDiffuse, vUv + o2).rgb + texture2D(tDiffuse, vUv - o2).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,zy=`
  uniform sampler2D tScene, tBloom1, tBloom2, tBloom3;
  uniform float uSpeed, uNitro, uBloom, uTime, uExposure;
  uniform float uContrast, uSaturation, uSunVis;
  uniform vec3 uShadowTint, uHighlightTint, uSunColor;
  uniform vec2 uAspect, uSunScreen;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  void main() {
    vec2 uv = vUv;
    vec2 d = uv - 0.5;
    vec2 da = vec2(d.x * uAspect.x, d.y);
    float r2 = dot(da, da);

    // \u5F84\u5411\u901F\u5EA6\u6A21\u7CCA\uFF1A\u4EC5\u5728\u9AD8\u901F/\u6C2E\u6C14\u8FB9\u7F18\u751F\u6548\uFF0C\u753B\u9762\u4E2D\u5FC3\u59CB\u7EC8\u9510\u5229
    float rad = (uSpeed * 0.011 + uNitro * 0.014) * smoothstep(0.06, 0.72, r2);
    vec3 col = vec3(0.0);
    if (rad > 0.0004) {
      float wsum = 0.0;
      for (int i = 0; i < 6; i++) {
        float t = float(i) / 5.0;
        float w = 1.0 - t * 0.55;
        col += texture2D(tScene, uv - d * rad * t).rgb * w;
        wsum += w;
      }
      col /= wsum;
    } else {
      col = texture2D(tScene, uv).rgb;
    }

    // \u6781\u8F7B\u8FB9\u7F18\u8272\u6563\uFF08\u6C2E\u6C14\u65F6\u589E\u5F3A\uFF09
    float ca = (0.0005 + uNitro * 0.0024 + uSpeed * 0.0007) * r2;
    if (ca > 1e-6) {
      col.r = mix(col.r, texture2D(tScene, uv + d * ca).r, 0.55);
      col.b = mix(col.b, texture2D(tScene, uv - d * ca).b, 0.55);
    }

    // 3 \u7EA7\u91D1\u5B57\u5854\u5BBD\u57DF\u7535\u5F71 Bloom\uFF08\u8FD1\u9510\u5149 + \u4E2D\u8F89\u5149 + \u8FDC\u67D4\u6655\uFF09
    vec3 b1 = texture2D(tBloom1, uv).rgb;
    vec3 b2 = texture2D(tBloom2, uv).rgb;
    vec3 b3 = texture2D(tBloom3, uv).rgb;
    col += (b1 * 0.42 + b2 * 0.36 + b3 * 0.32) * uBloom;

    // \u514B\u5236\u7684\u5149\u5B66\u592A\u9633\u6696\u6655 + \u7EC6\u5FAE\u6C34\u5E73\u53D8\u5F62\u70AB\u5149\uFF08\u9762\u5411\u592A\u9633\u65F6\u67D4\u548C\u51FA\u73B0\uFF09
    if (uSunVis > 0.005) {
      vec2 sd = (uv - uSunScreen) * vec2(uAspect.x, 1.0);
      float sDist = length(sd);
      float sunHalo = exp(-sDist * 3.4) * 0.38 + exp(-sDist * 11.0) * 0.42;
      float streak = exp(-abs(sd.y) * 28.0) * exp(-abs(sd.x) * 2.4) * 0.22;
      col += uSunColor * (sunHalo + streak) * uSunVis;
    }

    col *= uExposure;
    gl_FragColor = vec4(col, 1.0);

    // 1) ACES \u7535\u5F71\u8272\u8C03\u6620\u5C04\uFF08HDR \u2192 \u7EBF\u6027\u663E\u793A\u57DF [0, 1]\uFF09
    #include <tonemapping_fragment>

    // 2) \u4E3B\u9898\u7EA7\u7535\u5F71\u8272\u5F69\u5206\u7EA7\uFF08\u51B7\u6696\u5206\u79BB + \u8F7B S \u66F2\u7EBF\u5BF9\u6BD4\u5EA6 + \u9971\u548C\u5EA6\uFF09
    vec3 g = gl_FragColor.rgb;
    float luma = dot(g, vec3(0.2126, 0.7152, 0.0722));
    // \u9971\u548C\u5EA6
    g = mix(vec3(luma), g, uSaturation);
    // \u67D4\u548C S \u66F2\u7EBF\u5BF9\u6BD4\u5EA6\uFF08\u56F4\u7ED5 0.42 \u4E2D\u7070\uFF09
    g = clamp((g - 0.42) * uContrast + 0.42, 0.0, 1.0);
    // \u9634\u5F71\u4E0E\u9AD8\u5149\u51B7\u6696\u5206\u79BB
    vec3 tint = mix(uShadowTint, uHighlightTint, smoothstep(0.12, 0.78, luma));
    g *= tint;

    // \u67D4\u548C\u81EA\u7136\u6697\u89D2\uFF08\u4E0D\u518D\u53D1\u95F7\u538B\u9ED1\uFF09
    g *= 1.0 - 0.24 * smoothstep(0.24, 0.92, r2);
    // \u6781\u7EC6\u817B\u80F6\u7247\u5FAE\u9897\u7C92
    g += (hash(uv * 1024.0 + fract(uTime) * 7.0) - 0.5) * 0.0065;
    gl_FragColor.rgb = max(g, vec3(0.0));

    // 3) sRGB \u8F93\u51FA\u7F16\u7801
    #include <colorspace_fragment>
  }
`,ea=class{constructor(t,e){this.renderer=t,this.enabled=!0,this.samples=0,this.type=hi,this.w=1,this.h=1,t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float")||(this.type=Nn),this.cam=new Ts(-1,1,1,-1,0,1),this.scene=new Ai,this.quad=new K(new Se(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let s=(r,o)=>new Qe({uniforms:o,vertexShader:ky,fragmentShader:r,depthTest:!1,depthWrite:!1});this.bright=s(Oy,{tDiffuse:{value:null},uTexel:{value:new X},uThreshold:{value:this.type===hi?.92:.8},uKnee:{value:.55}}),this.down=s(Hy,{tDiffuse:{value:null},uTexel:{value:new X}}),this.blur=s(By,{tDiffuse:{value:null},uDir:{value:new X}}),this.composite=s(zy,{tScene:{value:null},tBloom1:{value:null},tBloom2:{value:null},tBloom3:{value:null},uSpeed:{value:0},uNitro:{value:0},uBloom:{value:.42},uTime:{value:0},uExposure:{value:1},uContrast:{value:1.06},uSaturation:{value:1.06},uShadowTint:{value:new D(.95,.98,1.04)},uHighlightTint:{value:new D(1.04,1.01,.95)},uSunColor:{value:new D(1,.88,.65)},uSunScreen:{value:new X(.5,.8)},uSunVis:{value:0},uAspect:{value:new X(1,1)}}),this.rtScene=null,this.mips=[],this.setQuality(e)}_disposeRTs(){this.rtScene&&(this.rtScene.dispose(),this.rtScene=null);for(let[t,e]of this.mips)t.dispose(),e.dispose();this.mips=[]}_makeRTs(){this._disposeRTs();let t=Math.max(1,Math.round(this.w)),e=Math.max(1,Math.round(this.h));this.rtScene=new hn(t,e,{type:this.type,samples:this.samples,depthBuffer:!0});for(let n of[1,2,3]){let s=Math.max(1,t>>n),r=Math.max(1,e>>n),o=new hn(s,r,{type:this.type,depthBuffer:!1}),a=new hn(s,r,{type:this.type,depthBuffer:!1});this.mips.push([o,a])}this.composite.uniforms.uAspect.value.set(t/e,1)}setQuality(t){this.enabled=t.bloom,this.samples=t.samples,this._makeRTs()}setSize(t,e,n){this.w=Math.floor(t*n),this.h=Math.floor(e*n),this._makeRTs()}_pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.cam)}_blurPair(t,e=1){let[n,s]=t,r=this.blur.uniforms;r.tDiffuse.value=n.texture,r.uDir.value.set(e/n.width,0),this._pass(this.blur,s),r.tDiffuse.value=s.texture,r.uDir.value.set(0,e/n.height),this._pass(this.blur,n)}render(t,e,{speed:n=0,nitro:s=0,time:r=0,exposure:o=1,grade:a=null,sunScreen:l=null,sunVis:c=0,sunColor:u=null}={}){let h=this.renderer;if(!this.enabled){h.toneMappingExposure=o,h.setRenderTarget(null),h.render(t,e);return}let d=this.type===hi?.36:.24;h.setRenderTarget(this.rtScene),h.render(t,e),this.info={calls:h.info.render.calls,triangles:h.info.render.triangles};let[f,p,x]=this.mips,g=this.bright.uniforms;g.tDiffuse.value=this.rtScene.texture,g.uTexel.value.set(1/this.rtScene.width,1/this.rtScene.height),this._pass(this.bright,f[0]),this._blurPair(f,1);let m=this.down.uniforms;m.tDiffuse.value=f[0].texture,m.uTexel.value.set(1/f[0].width,1/f[0].height),this._pass(this.down,p[0]),this._blurPair(p,1.4),m.tDiffuse.value=p[0].texture,m.uTexel.value.set(1/p[0].width,1/p[0].height),this._pass(this.down,x[0]),this._blurPair(x,1.8),this._blurPair(x,2.2);let y=this.composite.uniforms;y.tScene.value=this.rtScene.texture,y.tBloom1.value=f[0].texture,y.tBloom2.value=p[0].texture,y.tBloom3.value=x[0].texture,y.uSpeed.value=n,y.uNitro.value=s,y.uTime.value=r,y.uBloom.value=d,y.uExposure.value=o,a&&(y.uContrast.value=a.contrast??1.06,y.uSaturation.value=a.saturation??1.06,a.shadowTint&&y.uShadowTint.value.set(...a.shadowTint),a.highlightTint&&y.uHighlightTint.value.set(...a.highlightTint)),l&&y.uSunScreen.value.set(l[0],l[1]),u&&y.uSunColor.value.set(...u),y.uSunVis.value=c,this._pass(this.composite,null)}};function Bs(i=.08){return 1+(Math.random()*2-1)*i}var na=class{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.vol={master:.8,sfx:1},this._duckV=1,this._lastThrottle=0,this._popCooldown=0}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=4.2,n.attack.value=.004,n.release.value=.18,this.master=e.createGain(),n.connect(this.master),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(n),this.dryBus=e.createGain(),this.dryBus.gain.value=1,this.dryBus.connect(this.sfx),this.wetSend=e.createGain(),this.wetSend.gain.value=.16;let s=e.createConvolver();s.buffer=this._makeImpulseResponse(.42,2.8),this.wetSend.connect(s),s.connect(this.sfx),this.extFilter=e.createBiquadFilter(),this.extFilter.type="lowpass",this.extFilter.frequency.value=11500,this.extFilter.Q.value=.65,this.extFilter.connect(this.dryBus),this.extFilter.connect(this.wetSend);let r=e.sampleRate*2,o=e.createBuffer(1,r,e.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=Math.random()*2-1;this.noiseBuf=o;let l=e.createBuffer(1,r,e.sampleRate),c=l.getChannelData(0),u=0,h=0,d=0;for(let f=0;f<r;f++){let p=Math.random()*2-1;u=.997*u+p*.029,h=.985*h+p*.032,d=.95*d+p*.048,c[f]=ct((u+h+d+p*.18)*1.4,-1,1)}this.pinkBuf=l,this._buildEngine(),this._buildAmbient(),this._buildNitro(),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.ready=!0}_makeImpulseResponse(t=.42,e=2.8){let n=this.ctx,s=n.sampleRate,r=Math.floor(s*t),o=n.createBuffer(2,r,s),a=[.008,.015,.024,.033,.046];for(let l=0;l<2;l++){let c=o.getChannelData(l),u=0;for(let h=0;h<r;h++){let d=h/r,f=Math.pow(1-d,e),p=(Math.random()*2-1)*f,x=.18+.55*(1-d);u+=(p-u)*x,c[h]=u*.65}a.forEach((h,d)=>{let f=Math.floor((h+(l?.0022:0))*s);f<r&&(c[f]+=.32/(d+1)*(d%2?-1:1))})}return o}_noise(t,e,n,s=!1){let r=this.ctx,o=r.createBufferSource();o.buffer=s?this.pinkBuf:this.noiseBuf,o.loop=!0;let a=r.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;let l=r.createGain();return l.gain.value=0,o.connect(a),a.connect(l),o.start(),{src:o,f:a,g:l}}_buildEngine(){let t=this.ctx;this.cabinRes=t.createBiquadFilter(),this.cabinRes.type="peaking",this.cabinRes.frequency.value=165,this.cabinRes.Q.value=1.25,this.cabinRes.gain.value=0,this.cabinLP=t.createBiquadFilter(),this.cabinLP.type="lowpass",this.cabinLP.frequency.value=8800,this.cabinLP.Q.value=.6,this.engMaster=t.createGain(),this.engMaster.gain.value=0,this.engMaster.connect(this.cabinRes),this.cabinRes.connect(this.cabinLP),this.cabinLP.connect(this.dryBus);let e=t.createGain();e.gain.value=.75,this.cabinLP.connect(e),e.connect(this.wetSend),this.subLP=t.createBiquadFilter(),this.subLP.type="lowpass",this.subLP.frequency.value=340,this.subGain=t.createGain(),this.subGain.gain.value=.42,this.subLP.connect(this.subGain),this.subGain.connect(this.engMaster),this.subOsc1=t.createOscillator(),this.subOsc1.type="sine",this.subOsc2=t.createOscillator(),this.subOsc2.type="triangle";let n=t.createGain();n.gain.value=.55,this.subOsc1.connect(this.subLP),this.subOsc2.connect(n),n.connect(this.subLP),this.subOsc1.start(),this.subOsc2.start();let s=t.createWaveShaper(),r=new Float32Array(1024);for(let o=0;o<1024;o++){let a=o/1023*2-1;r[o]=Math.tanh(2.1*a+.22*a*a)*.92}s.curve=r,this.formant1=t.createBiquadFilter(),this.formant1.type="bandpass",this.formant1.frequency.value=260,this.formant1.Q.value=1.45,this.f1Gain=t.createGain(),this.f1Gain.gain.value=.65,this.formant2=t.createBiquadFilter(),this.formant2.type="bandpass",this.formant2.frequency.value=820,this.formant2.Q.value=1.35,this.f2Gain=t.createGain(),this.f2Gain.gain.value=.48,s.connect(this.formant1),this.formant1.connect(this.f1Gain),this.f1Gain.connect(this.engMaster),s.connect(this.formant2),this.formant2.connect(this.f2Gain),this.f2Gain.connect(this.engMaster),this.oscs=[];for(let[o,a,l]of[["sawtooth",1,.46],["sawtooth",1.503,.3],["triangle",2.006,.28],["sawtooth",3.01,.1]]){let c=t.createOscillator();c.type=o;let u=t.createGain();u.gain.value=l,c.connect(u),u.connect(s),c.start(),this.oscs.push({o:c,mult:a,g:u})}this.MIX_SPORT=[.46,.32,.28,.12],this.MIX_OFFROAD=[.54,.26,.22,.06],this.MIX_WHIRR=[.18,.24,.46,.26],this.intake=this._noise("bandpass",900,1,!0),this.intake.g.connect(this.engMaster),this.whine=t.createOscillator(),this.whine.type="sine",this.whineGain=t.createGain(),this.whineGain.gain.value=0,this.whine.connect(this.whineGain),this.whineGain.connect(this.engMaster),this.whine.start()}_buildAmbient(){this.tireRes1=this._noise("bandpass",1280,6.5,!1),this.tireRes2=this._noise("bandpass",1760,7.2,!1),this.tireScrub=this._noise("bandpass",620,1.1,!0),this.tireRes1.g.connect(this.extFilter),this.tireRes2.g.connect(this.extFilter),this.tireScrub.g.connect(this.extFilter),this.rumble=this._noise("lowpass",150,.9,!0),this.rumble.g.connect(this.dryBus),this.gravel=this._noise("bandpass",3600,1.4,!1),this.gravel.g.connect(this.extFilter),this.wind=this._noise("lowpass",260,.55,!0),this.wind.g.connect(this.extFilter),this.scrapeMid=this._noise("bandpass",1200,2.2,!1),this.scrapeHi=this._noise("bandpass",3400,1.8,!1),this.scrapeMid.g.connect(this.extFilter),this.scrapeHi.g.connect(this.extFilter)}_buildNitro(){let t=this.ctx;this.nitroJet=this._noise("bandpass",900,1.2,!0),this.nitroJet.g.connect(this.dryBus),this.nitroJet.g.connect(this.wetSend);let e=t.createOscillator();e.type="triangle",e.frequency.value=68;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,this.nitroRumbleGain=t.createGain(),this.nitroRumbleGain.gain.value=0,e.connect(n),n.connect(this.nitroRumbleGain),this.nitroRumbleGain.connect(this.dryBus),e.start(),this.nitroOsc=e}update(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime,s=!!t.whirr,r=t.modelKind==="suv"||t.modelKind==="dakar"||t.modelKind==="buggy",o=!!t.cockpit&&!t.openAir,a=ct(t.rpm/be.rpmMax,0,1);this.extFilter.frequency.setTargetAtTime(o?2100:11500,n,.08),this.cabinRes.gain.setTargetAtTime(o?4.5:0,n,.08),this.cabinLP.frequency.setTargetAtTime(o?4e3:s?5800:9200,n,.08);let l=s?4.8:r?2.35:3.15,c=Math.max(24,t.rpm/60*l),u=s?this.MIX_WHIRR:r?this.MIX_OFFROAD:this.MIX_SPORT;this.subOsc1.frequency.setTargetAtTime(c*.5,n,.025),this.subOsc2.frequency.setTargetAtTime(c*.25,n,.025),this.subGain.gain.setTargetAtTime(s?.14:(r?.54:.4)*(.7+t.throttle*.45),n,.05),this.oscs.forEach(({o:_,g:v,mult:A},b)=>{_.frequency.setTargetAtTime(c*A,n,.02),v.gain.setTargetAtTime(u[b],n,.08)}),this.formant1.frequency.setTargetAtTime((s?380:r?145:185)+a*(s?420:280)+t.throttle*120,n,.04),this.formant2.frequency.setTargetAtTime((s?1150:r?480:620)+a*(s?1200:920)+t.throttle*460,n,.04);let h=(.12+t.throttle*.2+a*.08)*(s?.72:1);this.engMaster.gain.setTargetAtTime(h*(t.boosting?1.24:1),n,.045),this.intake.f.frequency.setTargetAtTime(620+a*1500+t.throttle*1100,n,.06),this.intake.g.gain.setTargetAtTime(t.throttle*(.08+a*.14)*(s?.35:1),n,.05),this.whine.frequency.setTargetAtTime(c*(s?3.5:5.2),n,.03),this.whineGain.gain.setTargetAtTime(a**2.2*(o?.045:.028)*(s?1.3:1),n,.05),this._popCooldown>0&&(this._popCooldown-=.016),!s&&!t.paused&&this._lastThrottle>.7&&t.throttle<.15&&a>.68&&t.speed>18&&this._popCooldown<=0&&(this._popCooldown=.65,this.play("overrun",a)),this._lastThrottle=t.throttle;let d=ct((t.slip-2.1)/6.5,0,1)*(t.onRoad&&t.surface==="asphalt"?1:0),f=1+d*.16;this.tireRes1.f.frequency.setTargetAtTime(1240*f,n,.05),this.tireRes2.f.frequency.setTargetAtTime(1710*f,n,.05),this.tireRes1.g.gain.setTargetAtTime(d*.16,n,.04),this.tireRes2.g.gain.setTargetAtTime(d*.11,n,.04),this.tireScrub.g.gain.setTargetAtTime(d*.22,n,.04);let p=ct(Math.abs(t.speed)/32,0,1),x=(t.onCurb?.56:t.onGrass?.38:t.onDirt?.28:.04)*p;this.rumble.g.gain.setTargetAtTime(x*(o?1.15:1),n,.05),this.rumble.f.frequency.setTargetAtTime(t.onCurb?230+p*90:t.onDirt?115:160,n,.08);let g=(t.onDirt?t.surface==="gravel"?1:.65:t.onGrass?.4:0)*p;this.gravel.g.gain.setTargetAtTime(g*(.12+ct(t.slip/8,0,.16)),n,.05),this.gravel.f.frequency.setTargetAtTime(2800+p*1400,n,.08);let m=ct(Math.abs(t.speed)/80,0,1);this.wind.g.gain.setTargetAtTime(m**2.1*(o?.16:.28),n,.1),this.wind.f.frequency.setTargetAtTime(190+Math.abs(t.speed)*(o?6:11),n,.1);let y=t.wallScrape||0;this.scrapeMid.g.gain.setTargetAtTime(y*.22,n,.03),this.scrapeHi.g.gain.setTargetAtTime(y*.16,n,.03),this.nitroJet.g.gain.setTargetAtTime(t.boosting?.24:0,n,.07),this.nitroJet.f.frequency.setTargetAtTime(t.boosting?2200:520,n,.14),this.nitroRumbleGain.gain.setTargetAtTime(t.boosting?.22:0,n,.08),this.nitroOsc.frequency.setTargetAtTime(t.boosting?84:58,n,.12),this._duck(t.paused?0:1)}_duck(t){this._duckV!==t&&(this._duckV=t,this.sfx.gain.setTargetAtTime(t*this.vol.sfx,this.ctx.currentTime,.05))}_sweepNoise({type:t="lowpass",fStart:e=3200,fEnd:n=300,sweepDur:s=.11,q:r=1,peak:o=.3,dur:a=.22,at:l=0,pink:c=!1,wet:u=.35}){let h=this.ctx,d=h.currentTime+l,f=h.createBufferSource();f.buffer=c?this.pinkBuf:this.noiseBuf,f.playbackRate.value=Bs(.08);let p=h.createBiquadFilter();p.type=t,p.Q.value=r;let x=Math.max(40,e*Bs(.08)),g=Math.max(40,n*Bs(.08));p.frequency.setValueAtTime(x,d),p.frequency.exponentialRampToValueAtTime(g,d+Math.max(.02,s));let m=h.createGain(),y=Math.max(.002,o*Bs(.1));if(m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(y,d+.004),m.gain.exponentialRampToValueAtTime(8e-4,d+a),f.connect(p),p.connect(m),m.connect(this.dryBus),u>0){let _=h.createGain();_.gain.value=u,m.connect(_),_.connect(this.wetSend)}f.start(d),f.stop(d+a+.04)}_bodyTone({type:t="sine",f0:e=120,f1:n=40,filterStart:s=2400,filterEnd:r=420,peak:o=.35,dur:a=.24,at:l=0,wet:c=.3,pitchJitter:u=.07}){let h=this.ctx,d=h.currentTime+l,f=Bs(u),p=h.createOscillator();p.type=t,p.frequency.setValueAtTime(Math.max(20,e*f),d),p.frequency.exponentialRampToValueAtTime(Math.max(20,n*f),d+a);let x=h.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(s,d),x.frequency.exponentialRampToValueAtTime(Math.max(60,r),d+Math.min(a,.14));let g=h.createGain(),m=Math.max(.002,o*Bs(.1));if(g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(m,d+.005),g.gain.exponentialRampToValueAtTime(8e-4,d+a),p.connect(x),x.connect(g),g.connect(this.dryBus),c>0){let y=h.createGain();y.gain.value=c,g.connect(y),y.connect(this.wetSend)}p.start(d),p.stop(d+a+.04)}play(t,e=1){if(!this.ready)return;let n=this.ctx,s=n.currentTime;switch(t){case"bump":this._bodyTone({type:"sine",f0:112,f1:34,filterStart:600,filterEnd:140,peak:.48*e,dur:.24,wet:.35}),this._sweepNoise({type:"lowpass",fStart:2800,fEnd:260,sweepDur:.1,q:1.2,peak:.36*e,dur:.2,pink:!0,wet:.4}),this._bodyTone({type:"triangle",f0:420,f1:165,filterStart:2200,filterEnd:480,peak:.16*e,dur:.09,wet:.3});break;case"wall":this._bodyTone({type:"sine",f0:96,f1:28,filterStart:500,filterEnd:110,peak:.52*e,dur:.3,wet:.45}),this._sweepNoise({type:"lowpass",fStart:3800,fEnd:290,sweepDur:.13,q:1.4,peak:.42*e,dur:.28,pink:!1,wet:.5}),this._sweepNoise({type:"bandpass",fStart:3400,fEnd:950,sweepDur:.14,q:2.6,peak:.24*e,dur:.24,wet:.6}),this._bodyTone({type:"triangle",f0:620,f1:240,filterStart:3200,filterEnd:600,peak:.14*e,dur:.14,wet:.5});break;case"shiftUp":this.engMaster.gain.cancelScheduledValues(s),this.engMaster.gain.setTargetAtTime(.03,s,.008),this._bodyTone({type:"sine",f0:105,f1:42,filterStart:520,filterEnd:150,peak:.2*e,dur:.1,wet:.4}),this._sweepNoise({type:"bandpass",fStart:2200,fEnd:340,sweepDur:.08,q:1.3,peak:.16*e,dur:.11,pink:!0,wet:.45});break;case"shiftDown":this._bodyTone({type:"triangle",f0:135,f1:72,filterStart:900,filterEnd:240,peak:.14*e,dur:.12,wet:.35}),this._sweepNoise({type:"lowpass",fStart:1400,fEnd:280,sweepDur:.09,peak:.1*e,dur:.12,pink:!0,wet:.35});break;case"overrun":this._sweepNoise({type:"bandpass",fStart:1900,fEnd:320,sweepDur:.07,q:1.6,peak:.14*e,dur:.09,pink:!0,wet:.5}),this._bodyTone({type:"sine",f0:92,f1:44,filterStart:420,filterEnd:140,peak:.14*e,dur:.09,wet:.4}),this._sweepNoise({type:"bandpass",fStart:1650,fEnd:290,sweepDur:.06,q:1.8,peak:.1*e,dur:.08,at:.085+Math.random()*.05,pink:!0,wet:.5});break;case"nitro":this._bodyTone({type:"sine",f0:54,f1:118,filterStart:400,filterEnd:220,peak:.34,dur:.42,wet:.4}),this._sweepNoise({type:"bandpass",fStart:480,fEnd:3100,sweepDur:.18,q:1.2,peak:.3,dur:.48,pink:!0,wet:.55}),this._bodyTone({type:"triangle",f0:320,f1:780,filterStart:2800,filterEnd:1100,peak:.1,dur:.36,wet:.5});break;case"click":this._sweepNoise({type:"highpass",fStart:3200,fEnd:1200,sweepDur:.015,q:1.2,peak:.11,dur:.022,wet:.12}),this._bodyTone({type:"triangle",f0:760,f1:240,filterStart:2400,filterEnd:450,peak:.09,dur:.042,wet:.15,pitchJitter:.08});break;case"light":this._bodyTone({type:"sine",f0:440,f1:438,filterStart:1800,filterEnd:620,peak:.14,dur:.16,wet:.4,pitchJitter:.005}),this._bodyTone({type:"triangle",f0:880,f1:876,filterStart:2200,filterEnd:500,peak:.045,dur:.12,wet:.45,pitchJitter:.005}),this._sweepNoise({type:"bandpass",fStart:2400,fEnd:900,sweepDur:.03,peak:.04,dur:.04,wet:.25});break;case"go":this._bodyTone({type:"sine",f0:880,f1:876,filterStart:3200,filterEnd:900,peak:.18,dur:.62,wet:.55,pitchJitter:.005}),this._bodyTone({type:"triangle",f0:1320,f1:1315,filterStart:3600,filterEnd:820,peak:.075,dur:.5,wet:.55,pitchJitter:.005}),this._sweepNoise({type:"bandpass",fStart:3e3,fEnd:1e3,sweepDur:.05,peak:.06,dur:.07,wet:.35});break;case"lap":this._bodyTone({type:"sine",f0:660,f1:660,filterStart:2400,filterEnd:700,peak:.15,dur:.16,wet:.45,pitchJitter:.01}),this._bodyTone({type:"triangle",f0:990,f1:986,filterStart:2800,filterEnd:800,peak:.13,dur:.26,at:.12,wet:.5,pitchJitter:.01});break;case"best":this._bodyTone({type:"sine",f0:660,f1:660,filterStart:2600,filterEnd:800,peak:.14,dur:.15,wet:.45,pitchJitter:.01}),this._bodyTone({type:"sine",f0:880,f1:880,filterStart:2800,filterEnd:850,peak:.15,dur:.16,at:.11,wet:.5,pitchJitter:.01}),this._bodyTone({type:"triangle",f0:1320,f1:1316,filterStart:3400,filterEnd:920,peak:.14,dur:.36,at:.22,wet:.6,pitchJitter:.01});break;case"pos":this._bodyTone({type:"sine",f0:520,f1:780,filterStart:2200,filterEnd:750,peak:.13,dur:.2,wet:.4,pitchJitter:.03}),this._sweepNoise({type:"bandpass",fStart:2200,fEnd:800,sweepDur:.06,peak:.04,dur:.07,wet:.3});break;case"finish":this._bodyTone({type:"sine",f0:523.25,f1:523.25,filterStart:2400,filterEnd:760,peak:.17,dur:.55,wet:.55,pitchJitter:.005}),this._bodyTone({type:"triangle",f0:659.25,f1:659.25,filterStart:2600,filterEnd:820,peak:.15,dur:.55,at:.09,wet:.55,pitchJitter:.005}),this._bodyTone({type:"sine",f0:783.99,f1:783.99,filterStart:2800,filterEnd:860,peak:.16,dur:.6,at:.18,wet:.6,pitchJitter:.005}),this._bodyTone({type:"triangle",f0:1046.5,f1:1044,filterStart:3600,filterEnd:950,peak:.16,dur:.95,at:.28,wet:.65,pitchJitter:.005});break;default:break}}toggleMute(){return this.muted=!this.muted,this.applyVolumes(),this.muted}setVolumes(t){this.vol.master=t.master,this.vol.sfx=t.sfx,this.applyVolumes()}applyVolumes(){this.ctx&&(this.master.gain.setTargetAtTime(this.muted?0:this.vol.master,this.ctx.currentTime,.02),this.sfx.gain.setTargetAtTime(this.vol.sfx*(this._duckV??1),this.ctx.currentTime,.02))}};var hd=["menu","pause","settings","results"];function ud(i,t,e){let n=Math.min(window.devicePixelRatio||1,2);i.width=Math.round(t*n),i.height=Math.round(e*n),i.style.width=`${t}px`,i.style.height=`${e}px`;let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),{ctx:s,w:t,h:e,dpr:n}}var ia=class{constructor(t){this.game=t,this.cache=new Map,this.text=new Map,this.announceT=0,this.toastT=0,this.standT=0,this.lightsN=-1,this._bind();let e=ud(this.$("tach"),250,250);this.tachCtx=e.ctx,this.tachW=e.w,this.initMinimap(t.track),this.syncSettings(),this.updateBest()}syncMenu(){let t=this.game,e=Ve[t.settings.event]||Ve.circuit,n=Ue[t.settings.car]?t.settings.car:Ue[e.defaultCar]?e.defaultCar:"sport",s=Ue[n];this.setSeg("trackSeg",t.settings.event in Ve?t.settings.event:"circuit"),this.$("trackDesc").textContent=e.desc,this.$("trackMeta")&&(this.$("trackMeta").textContent=e.meta||""),this.setSeg("carSeg",n),this.$("carDesc").textContent=s.desc,this.$("carTag")&&(this.$("carTag").textContent=s.tag||""),this.setSeg("diffSeg",dn[t.menuDiff]?t.menuDiff:"normal"),this.$("diffDesc").textContent=dn[t.menuDiff].desc,this.updateBest()}$(t){let e=this.cache.get(t);return e===void 0&&(e=document.getElementById(t),this.cache.set(t,e)),e}on(t,e,n){let s=this.$(t);s&&s.addEventListener(e,n)}setText(t,e){let n=String(e);if(this.text.get(t)===n)return;this.text.set(t,n);let s=this.$(t);s&&(s.textContent=n)}_seg(t,e,n,s){let r=this.$(t);r.innerHTML=e.map(o=>`<button data-k="${o}">${n[o]}</button>`).join(""),r.addEventListener("click",o=>{let a=o.target.closest("button");a&&(this.setSeg(t,a.dataset.k),s(a.dataset.k))})}setSeg(t,e){for(let n of this.$(t).children)n.classList.toggle("active",n.dataset.k===e)}_bind(){let t=this.game;this._seg("trackSeg",Object.keys(Ve),Object.fromEntries(Object.entries(Ve).map(([o,a])=>[o,a.name])),o=>{this.$("trackDesc").textContent=Ve[o].desc,this.$("trackMeta")&&(this.$("trackMeta").textContent=Ve[o].meta||""),t.setSetting("event",o),t.audio.play("click")}),this._seg("carSeg",Object.keys(Ue),Object.fromEntries(Object.entries(Ue).map(([o,a])=>[o,a.short||a.name])),o=>{this.$("carDesc").textContent=Ue[o].desc,this.$("carTag")&&(this.$("carTag").textContent=Ue[o].tag||""),t.setSetting("car",o),t.audio.play("click")}),this._seg("diffSeg",Object.keys(dn),Object.fromEntries(Object.entries(dn).map(([o,a])=>[o,a.name])),o=>{t.menuDiff=o,this.$("diffDesc").textContent=dn[o].desc,this.updateBest(),t.audio.play("click")}),this.syncMenu();let e=this.$("controlsDrawer");this.on("btnControls","click",()=>{e&&e.classList.toggle("hidden"),t.audio.play("click")}),this.on("btnControlsClose","click",()=>{e&&e.classList.add("hidden"),t.audio.play("click")}),this.on("btnStart","click",()=>{e&&e.classList.add("hidden"),t.audio.unlock(),t.audio.play("click"),t.startRace(t.menuDiff)}),this.on("btnResume","click",()=>t.resume()),this.on("btnPauseSettings","click",()=>this.showOverlay("settings")),this.on("btnRestart","click",()=>t.restart()),this.on("btnToMenu","click",()=>t.toMenu()),this.on("btnMenuSettings","click",()=>this.showOverlay("settings")),this.on("btnSettingsBack","click",()=>this.showOverlay(this.settingsFrom||"menu")),this.on("btnAgain","click",()=>t.restart()),this.on("btnOverMenu","click",()=>t.toMenu());for(let o of["btnResume","btnPauseSettings","btnRestart","btnToMenu","btnMenuSettings","btnSettingsBack","btnAgain","btnOverMenu"])this.on(o,"click",()=>t.audio.play("click"));let n=this.$("setQuality");n.innerHTML=Object.entries(Ki).map(([o,a])=>`<option value="${o}">${a.name}</option>`).join(""),n.addEventListener("change",()=>{t.setSetting("quality",n.value),this.syncSettings()});let s=this.$("setCamera");s.innerHTML=Object.entries(pr).map(([o,a])=>`<option value="${o}">${a}</option>`).join(""),s.addEventListener("change",()=>{t.setSetting("camera",s.value),this.syncSettings()});let r=(o,a,l)=>{let c=this.$(o);c.addEventListener("input",()=>{t.setSetting(a,parseFloat(c.value)),this.$(l).textContent=`${Math.round(parseFloat(c.value)*100)}%`})};r("setMaster","master","setMasterVal"),r("setSfx","sfx","setSfxVal"),this.$("setAutoQ").addEventListener("change",()=>t.setSetting("autoQuality",this.$("setAutoQ").checked))}syncSettings(){let t=this.game.settings;this.$("setQuality").value=t.quality,this.$("setCamera").value=t.camera,this.$("setMaster").value=t.master,this.$("setSfx").value=t.sfx,this.$("setMasterVal").textContent=`${Math.round(t.master*100)}%`,this.$("setSfxVal").textContent=`${Math.round(t.sfx*100)}%`,this.$("setAutoQ").checked=!!t.autoQuality}updateBest(){let t=this.game,e=t.best[`${t.event||"circuit"}:${t.menuDiff}`],n=this.$("bestRecord");if(!e){n.textContent=`${dn[t.menuDiff].name} \xB7 \u6682\u65E0\u7EAA\u5F55`;return}let s=[];e.lap&&s.push(`\u6700\u5FEB\u5708 ${an(e.lap)}`),e.race&&s.push(`\u5B8C\u8D5B ${an(e.race)}`),e.pos&&s.push(`\u6700\u4F73 P${e.pos}`),n.textContent=`${dn[t.menuDiff].name} \xB7 ${s.join(" \xB7 ")||"\u6682\u65E0\u7EAA\u5F55"}`}showOverlay(t){if(t==="settings"){let e=hd.find(n=>!this.$(n).classList.contains("hidden"));this.settingsFrom=e==="settings"?this.settingsFrom:e||"menu"}for(let e of hd)this.$(e).classList.toggle("hidden",e!==t);this.game.audioState&&this.game.audio.update({...this.game.audioState,paused:t==="pause"})}showHud(t){this.$("hud").classList.toggle("hidden",!t)}announce(t,e=""){let n=this.$("announce");n.textContent=t,n.className=`show ${e}`,this.announceT=2.4}toast(t){let e=this.$("toast");e.textContent=t,e.className="show",this.toastT=2.2}renderResults(t,e,n){let s=this.game,r=e.finishPos,o=r===1?"\u51A0\u519B\uFF01":r===2?"\u4E9A\u519B":r===3?"\u5B63\u519B":`\u7B2C ${r} \u540D`;this.setText("resTitle",o),this.$("resTitle").className=r<=3?"podium":"",this.setText("resSub",`${s.race.track.def.name} \xB7 ${s.race.track.laps} \u5708 \xB7 ${dn[s.race.diffKey].name}${n?" \xB7 \u65B0\u7EAA\u5F55\uFF01":""}`);let a=[["\u603B\u65F6\u95F4",an(e.finishTime)],["\u6700\u5FEB\u5708",an(e.bestLap)],["\u5E73\u5747\u5708\u901F",an(e.finishTime/s.race.track.laps)],["\u6700\u9AD8\u540D\u6B21",`P${this.game.raceStats.bestPos||r}`]];this.$("resStats").innerHTML=a.map(([l,c])=>`<div class="stat"><span>${l}</span><b>${c}</b></div>`).join(""),this.$("resLaps").innerHTML=e.lapTimes.map((l,c)=>`<div class="lap-row"><span>\u7B2C ${c+1} \u5708</span><b class="${l===e.bestLap?"best":""}">${an(l)}</b></div>`).join(""),this.$("resStandings").innerHTML=t.map(l=>{let c=l.finished?l.pos===1?an(l.finishTime):`+${l.gap.toFixed(2)} s`:`+${l.behind} m`;return`<div class="s-row ${l.isPlayer?"me":""}"><span class="s-pos">${l.pos}</span><i class="s-color" style="background:#${l.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${l.name}</span><span class="s-gap">${c}</span><span class="s-lap">${l.bestLap<1/0?an(l.bestLap):"--"}</span></div>`}).join("")}initMinimap(t){let e=this.$("minimap"),n=ud(e,196,196),s=n.w,r=n.dpr;this.mmSize=s,this.mmCtx=n.ctx,this.setText("lapTotal",`/ ${t.laps}`);let o=1/0,a=-1/0,l=1/0,c=-1/0;for(let b=0;b<t.N;b++)o=Math.min(o,t.px[b]),a=Math.max(a,t.px[b]),l=Math.min(l,t.pz[b]),c=Math.max(c,t.pz[b]);let u=24,h=Math.min((s-u*2)/(a-o),(s-u*2)/(c-l)),d=(s-(a-o)*h)/2,f=(s-(c-l)*h)/2;this.mm=(b,S)=>[d+(b-o)*h,f+(S-l)*h];let p=document.createElement("canvas");p.width=Math.round(s*r),p.height=Math.round(s*r);let x=p.getContext("2d");x.setTransform(r,0,0,r,0,0),x.lineJoin="round",x.lineCap="round";let g=()=>{x.beginPath();for(let b=0;b<=t.N;b+=6){let[S,T]=this.mm(t.px[b%t.N],t.pz[b%t.N]);b===0?x.moveTo(S,T):x.lineTo(S,T)}x.closePath()},m=x.createRadialGradient(s/2,s/2,s*.12,s/2,s/2,s*.49);m.addColorStop(0,"rgba(6, 9, 14, 0.46)"),m.addColorStop(.75,"rgba(6, 9, 14, 0.24)"),m.addColorStop(1,"rgba(6, 9, 14, 0.0)"),x.fillStyle=m,x.fillRect(0,0,s,s),g(),x.strokeStyle="rgba(0, 0, 0, 0.72)",x.lineWidth=Math.max(7.5,16*h),x.stroke(),g(),x.strokeStyle="rgba(235, 240, 248, 0.52)",x.lineWidth=Math.max(4,10*h),x.stroke(),g(),x.strokeStyle="rgba(255, 255, 255, 0.25)",x.lineWidth=1,x.stroke();let[y,_]=this.mm(t.px[0],t.pz[0]),v=t.rx[0],A=t.rz[0];x.strokeStyle="#ff364c",x.lineWidth=2.6,x.beginPath(),x.moveTo(y-v*6,_-A*6),x.lineTo(y+v*6,_+A*6),x.stroke(),this.mmBg=p}_drawMinimap(t){let e=this.mmCtx,n=this.mmSize;e.clearRect(0,0,n,n),e.drawImage(this.mmBg,0,0,n,n);for(let l of t.order){if(l.isPlayer)continue;let[c,u]=this.mm(l.x,l.z);e.beginPath(),e.arc(c,u,3.6,0,oe),e.fillStyle=`#${l.color.toString(16).padStart(6,"0")}`,e.fill(),e.strokeStyle="rgba(0, 0, 0, 0.78)",e.lineWidth=1.3,e.stroke()}let s=t.player,[r,o]=this.mm(s.x,s.z),a=Math.atan2(Math.cos(s.yaw),Math.sin(s.yaw));e.save(),e.translate(r,o),e.rotate(a),e.beginPath(),e.moveTo(7.5,0),e.lineTo(-5.2,-4.8),e.lineTo(-2.8,0),e.lineTo(-5.2,4.8),e.closePath(),e.fillStyle="#ff283e",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.5,e.stroke(),e.restore()}_drawTach(t){let e=this.tachCtx,n=this.tachW,s=n*.5,r=n*.52,o=n*.395;e.clearRect(0,0,n,n);let a=e.createRadialGradient(s,r,o*.18,s,r,o*1.22);a.addColorStop(0,"rgba(8, 11, 17, 0.72)"),a.addColorStop(.76,"rgba(8, 11, 17, 0.44)"),a.addColorStop(1,"rgba(8, 11, 17, 0.0)"),e.fillStyle=a,e.fillRect(0,0,n,n);let l=Math.PI*.78,c=Math.PI*2.22,u=A=>l+(c-l)*A,h=ct(t.rpm/be.rpmMax,0,1);e.beginPath(),e.arc(s,r,o,l,c),e.strokeStyle="rgba(255, 255, 255, 0.12)",e.lineWidth=9,e.lineCap="butt",e.stroke(),e.beginPath(),e.arc(s,r,o,u(6800/be.rpmMax),c),e.strokeStyle="rgba(230, 30, 50, 0.38)",e.lineWidth=9,e.stroke();let d=e.createLinearGradient(s-o,r,s+o,r);d.addColorStop(0,"#d8e4f5"),d.addColorStop(.62,"#ffffff"),d.addColorStop(.84,"#f5c451"),d.addColorStop(1,"#ff263c"),e.save(),e.beginPath(),e.arc(s,r,o,l,u(h)),e.strokeStyle=t.boosting?"#38d2ff":d,e.lineWidth=9,e.shadowColor=t.boosting?"rgba(56,210,255,0.85)":h>.86?"rgba(255,38,60,0.85)":"rgba(255,255,255,0.35)",e.shadowBlur=12,e.stroke(),e.restore(),e.textAlign="center",e.textBaseline="middle";for(let A=0;A<=8e3;A+=500){let b=u(A/be.rpmMax),S=A%1e3===0,T=o-7,M=o-(S?16:11);e.beginPath(),e.moveTo(s+Math.cos(b)*T,r+Math.sin(b)*T),e.lineTo(s+Math.cos(b)*M,r+Math.sin(b)*M),e.strokeStyle=A>=7e3?"#ff3a4f":S?"rgba(255,255,255,0.82)":"rgba(255,255,255,0.36)",e.lineWidth=S?2:1.1,e.stroke(),S&&(e.fillStyle=A>=7e3?"#ff5568":"rgba(235,240,248,0.75)",e.font='700 11px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(String(A/1e3),s+Math.cos(b)*(o-26),r+Math.sin(b)*(o-26)))}let f=.72;for(let A=0;A<7;A++){let b=A/6,S=Math.PI*(1.36+b*.28),T=s+Math.cos(S)*(o-42),M=r+Math.sin(S)*(o-42),E=h>=f+b*(.96-f),I=A<3?"#2be688":A<5?"#f5c451":"#ff2a40";e.beginPath(),e.arc(T,M,3.2,0,oe),e.fillStyle=E?I:"rgba(255,255,255,0.14)",e.fill()}let p=o+9;e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.arc(s,r,p,Math.PI*.78,Math.PI*.96),e.strokeStyle="rgba(255,255,255,0.10)",e.stroke(),t.brake>.02&&(e.beginPath(),e.arc(s,r,p,Math.PI*.78,Math.PI*(.78+.18*t.brake)),e.strokeStyle="#ff3347",e.stroke()),e.beginPath(),e.arc(s,r,p,Math.PI*2.04,Math.PI*2.22),e.strokeStyle="rgba(255,255,255,0.10)",e.stroke(),t.throttle>.02&&(e.beginPath(),e.arc(s,r,p,Math.PI*(2.22-.18*t.throttle),Math.PI*2.22),e.strokeStyle=t.boosting?"#38d2ff":"#32e685",e.stroke());let x=Math.round(Math.abs(t.vF)*3.6);e.fillStyle="#ffffff",e.font='italic 900 54px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(String(x),s-2,r+4),e.fillStyle="rgba(220, 228, 240, 0.56)",e.font='700 10.5px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText("KM / H",s,r+33);let g=t.vF<-.5?"R":String(t.gear),m=s-26,y=r+49,_=52,v=34;e.fillStyle=t.boosting?"rgba(56, 210, 255, 0.22)":"rgba(230, 30, 50, 0.18)",e.strokeStyle=t.boosting?"#38d2ff":h>.88?"#ff3347":"rgba(255,255,255,0.28)",e.lineWidth=1.5,e.beginPath(),e.roundRect(m,y,_,v,6),e.fill(),e.stroke(),e.fillStyle=t.boosting?"#8be8ff":"#ffffff",e.font='italic 900 22px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(g,s-1,y+v*.54)}update(t){let e=this.game,n=e.race,s=n.player;if(!s)return;let r=n.racing;this.setText("posBig",s.finished?s.finishPos:s.pos),this.setText("lapNum",Math.min(Math.max(s.lap,1),e.race.track.laps)),this.setText("lapCur",an(r?n.time-s.lapStart:0)),this.setText("lapLast",an(s.lapTimes.length?s.lapTimes[s.lapTimes.length-1]:NaN)),this.setText("lapBest",an(s.bestLap)),this.$("nitroBar").style.width=`${(s.nitro*100).toFixed(1)}%`,this.$("nitroBar").classList.toggle("boost",s.boosting);let o=this.$("boostState");if(o){let l=s.nitro>=.2?"\u5C31\u7EEA":"\u5145\u80FD\u4E2D",c="boost-state";s.boosting?(l="\u6C2E\u6C14\u63A8\u8FDB",c+=" active"):s.slipstream?(l="\u5C3E\u6D41\u5145\u80FD",c+=" charging"):s.slip>3&&s.onRoad&&(l="\u6F02\u79FB\u5145\u80FD",c+=" charging"),o.textContent!==l&&(o.textContent=l),o.className!==c&&(o.className=c)}if(n.lights!==this.lightsN){this.lightsN=n.lights;let l=this.$("startLights").children;for(let c=0;c<l.length;c++)l[c].classList.toggle("on",c<n.lights);this.$("startLights").classList.toggle("hidden",n.lights===0&&r)}if(this.$("wrongWay").classList.toggle("hidden",!n.wrongWay),this.standT-=t,this.standT<=0){this.standT=.25;let l=Math.max(Math.abs(s.vF),25);this.$("standings").innerHTML=n.order.map(c=>{let u=c.isPlayer,h;if(u)h="";else if(c.finished)h="\u5B8C\u8D5B";else{let d=c.progress-s.progress;h=`${d>0?"+":"\u2212"}${(Math.abs(d)/l).toFixed(1)}`}return`<div class="s-row ${u?"me":""}"><span class="s-pos">${c.pos}</span><i class="s-color" style="background:#${c.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${c.name}</span><span class="s-gap">${h}</span></div>`}).join("")}let a=!!(e.cam&&e.cam.mode==="cockpit");this.$("hud").classList.toggle("cockpit-mode",a),this._drawMinimap(n),a||this._drawTach(s),this.announceT>0&&(this.announceT-=t,this.announceT<=0&&(this.$("announce").className="")),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(this.$("toast").className=""))}};var V={state:"boot",time:0,autopilot:!1,autotest:!1,headless:!1,menuDiff:"normal",eventQueue:[],stateLog:[],lastError:null};window.__game=V;var dd=new D,fd=new D,Oc=new D,pd=new D;function md(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Bc(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function gd(i){let t=document.getElementById("error"),e=document.getElementById("errorText");e&&(e.textContent=i&&i.message?String(i.message):String(i)),t&&t.classList.remove("hidden");let n=document.getElementById("loading");n&&n.classList.add("hidden")}function Li(i){V.state=i,V.stateLog.push(i),V.stateTrace||(V.stateTrace=[]),V.stateTrace.length<40&&V.stateTrace.push([Math.round(performance.now()),i,new Error().stack.split(`
`).slice(2,5).map(t=>t.trim().replace(/^at /,"").replace(/\(.*[\\/]/,"(")).join(" <- ")])}function Gy(){let i=document.getElementById("scene"),t;try{t=new mo({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch(r){gd(r);return}if(!t.capabilities.isWebGL2){gd(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2"));return}V.renderer=t,t.shadowMap.enabled=!0,t.shadowMap.type=uc,t.toneMapping=dc,t.toneMappingExposure=1,t.outputColorSpace=Je,V.settings={...Ac,...md(Ns+":settings",{})},Ki[V.settings.quality]||(V.settings.quality="high"),V.settings.carByEvent={...Ac.carByEvent,...V.settings.carByEvent||{}},Ve[V.settings.event]||(V.settings.event="circuit");let e=V.settings.carByEvent[V.settings.event];V.settings.car=Ue[e]?e:Ve[V.settings.event].defaultCar,V.best=md(Ns+":best",{});for(let r of Object.keys(V.best))r.includes(":")||(V.best["circuit:"+r]=V.best[r],delete V.best[r]);V.q=Ki[V.settings.quality],V.exposure=1;let n=new Ai;V.scene=n,V.camera=new tn(62,window.innerWidth/Math.max(1,window.innerHeight),.3,9e3),Qi(V.settings.event),V.input=new zo,V.input.init(),V.audio=new na,V.race=new Ko(V),V.race.gantryLights=V.trackMesh.startLights,V.cam=new Qo(V.camera),V.fx=new ta(n),V.post=new ea(t,V.q),V.mirrorCam=new tn(48,256/96,.35,9e3),V.mirrorRT=new hn(256,96,{type:V.post.type,depthBuffer:!0,samples:0}),V.hud=new ia(V),V.audio.setVolumes(V.settings),V.raceStats=null,Gc(!1),Wy(),zc(),V.race.setup(V.menuDiff),Li("menu"),V.hud.showOverlay("menu"),V.hud.showHud(!1);let s=document.getElementById("loading");s&&s.classList.add("hidden"),window.addEventListener("error",r=>{V.lastError=r.message;let o=document.createElement("div");o.id="boot-log",o.className="hidden",o.textContent="ERROR: "+r.message,document.body.appendChild(o)}),Yy(),location.hash.startsWith("#autotest")&&setTimeout(Zy,50),requestAnimationFrame(Ed)}function Qi(i){let t=V,e=Ve[i]||Ve.circuit;t.trackMesh&&(t.scene.remove(t.trackMesh.group),t.trackMesh.dispose(),t.trackMesh=null),t.env&&(t.scene.remove(t.env.group),Fo(t.env.group),t.env.envRT.dispose(),t.env=null),t.event=i in Ve?i:"circuit",t.track=new gr(e),t.env=Ou(t.track,t.renderer,t.q,bu[e.theme]),t.scene.add(t.env.group),t.scene.environment=t.env.envRT.texture,t.scene.environmentIntensity=t.env.theme.envIntensity,t.scene.fog=new go(t.env.fogColor,t.env.fogDensity),t.exposure=t.env.theme.exposure,t.trackMesh=Fu(t.track,t.q,t.env.terrainMat),t.scene.add(t.trackMesh.group),t.race&&(t.race.gantryLights=t.trackMesh.startLights,t.race.setTrack(t.track)),t.hud&&t.hud.initMinimap(t.track)}function Vy(i,t){let e=V;if(e.event===i&&e.track){t&&t();return}let n=document.getElementById("loading");n&&n.classList.remove("hidden"),setTimeout(()=>{try{Qi(i)}catch(s){e.lastError=s&&s.stack||String(s),console.error(s)}n&&e.state!=="boot"&&n.classList.add("hidden"),t&&t()},30)}function Wy(){window.addEventListener("resize",zc),document.addEventListener("visibilitychange",()=>{document.hidden&&(V.state==="grid"||V.state==="racing"||V.state==="finished")&&V.pause()})}function zc(){let i=window.innerWidth,t=Math.max(1,window.innerHeight);V.camera.aspect=i/t,V.camera.updateProjectionMatrix();let e=Math.min(window.devicePixelRatio||1,V.q.pixelRatio);V.renderer.setPixelRatio(e),V.renderer.setSize(i,t),V.post.setSize(i,t,e)}function Gc(i=!0){V.q=Ki[V.settings.quality],V.post.setQuality(V.q),V.env.setQuality(V.q),zc(),i&&Bc(Ns+":settings",V.settings)}function Vc(i){let t=V;t.menuDiff=dn[i]?i:"normal",t.race.setup(t.menuDiff),t.fx.reset(),t.eventQueue.length=0,t.raceStats={bestPos:6,topSpeed:0,bumps:0,wallHits:0},t.finishT=0,t.finishShown=!1,t.wasBoosting=!1,t.testInput=null,t.cam.mode=pr[t.settings.camera]?t.settings.camera:"chase",t.cam.snap(t.race.player),Li("grid"),t.hud.showOverlay(null),t.hud.showHud(!0),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}function vd(){let i=V,t=i.race,e=t.player;i.finishShown=!0,Li("results");let n=`${i.event||"circuit"}:${i.menuDiff}`,s=i.best[n]||(i.best[n]={}),r=!1;(!s.lap||e.bestLap<s.lap)&&(s.lap=e.bestLap,r=!0),(!s.race||e.finishTime<s.race)&&(s.race=e.finishTime,r=!0),(!s.pos||e.finishPos<s.pos)&&(s.pos=e.finishPos,r=!0),Bc(Ns+":best",i.best),i.hud.renderResults(t.standings(),e,r),i.hud.showOverlay("results")}V.startRace=i=>Vc(i);V.restart=()=>{V.audio.unlock(),Vc(V.menuDiff)};V.toMenu=()=>{V.autopilot=!1,V.testInput=null,V.race.setup(V.menuDiff),V.fx.reset(),Li("menu"),V.hud.showHud(!1),V.hud.showOverlay("menu"),V.hud.updateBest()};V.pause=()=>{if(!["grid","racing","finished"].includes(V.state))return;V.pausedFrom=V.state,Li("paused");let i=V.race,t=i.player,e=document.getElementById("pauseInfo");e&&(e.textContent=i.racing?`\u7B2C ${Math.min(Math.max(t.lap,1),i.track.laps)} \u5708 \xB7 \u540D\u6B21 P${t.pos} \xB7 ${an(i.time)}`:"\u53D1\u8F66\u51C6\u5907\u4E2D"),V.hud.showOverlay("pause")};V.resume=()=>{V.state==="paused"&&(Li(V.pausedFrom||"menu"),V.hud.showOverlay(null),V.input.clear())};V.setSetting=(i,t)=>{if(V.settings[i]=t,i==="quality")Gc();else if(i==="camera"&&["grid","racing","finished"].includes(V.state)&&!V.autopilot)V.cam.mode=t,V.cam.ready=!1;else if(i==="master"||i==="sfx")V.audio.setVolumes(V.settings);else if(i==="car")V.settings.car=Ue[t]?t:"sport",V.settings.carByEvent[V.event||"circuit"]=V.settings.car,V.race.setPlayerModel(V.settings.car),V.state==="menu"&&V.cam.snap(V.race.player);else if(i==="event"){let e=Ve[t]?t:"circuit";V.settings.event=e;let n=Ue[V.settings.carByEvent[e]]?V.settings.carByEvent[e]:Ve[e].defaultCar;V.settings.car=n,V.settings.carByEvent[e]=n,Vy(e,()=>{V.race.setPlayerModel(n),V.race.setup(V.menuDiff),V.fx.reset(),V.state==="menu"&&(V.cam.snap(V.race.player),V.hud.syncMenu())})}Bc(Ns+":settings",V.settings)};function _d(i){let t=V,e=t.race,n=t.input;if(t.time+=i,n.hit("Escape")&&(t.state==="paused"?t.resume():(t.state==="grid"||t.state==="racing"||t.state==="finished")&&t.pause()),n.hit("KeyM")&&t.hud.toast(t.audio.toggleMute()?"\u5DF2\u9759\u97F3\uFF08M \u6062\u590D\uFF09":"\u58F0\u97F3\u5DF2\u5F00\u542F"),t.state==="menu"||t.state==="paused"||t.state==="results"){n.endFrame();return}if(!t.autopilot){if(n.hit("KeyC")){let r=t.cam.cycle();t.hud.toast(r==="cockpit"?"\u89C6\u89D2\uFF1A\u9A7E\u9A76\u5BA4\uFF08\u8F66\u5185\u4EEA\u8868\uFF09":`\u89C6\u89D2\uFF1A${pr[r]}`)}n.hit("KeyR")&&t.state==="racing"&&(e.resetPlayer(),t.hud.toast("\u5DF2\u590D\u4F4D\u5230\u8D5B\u9053"))}e.step(i);for(let r of e.events)t.eventQueue.push(r);for(let r of e.cars)_r(r.model,r,i,t.time);t.fx.update(i,e,t.time);let s=e.player;if(t.raceStats){t.raceStats.topSpeed=Math.max(t.raceStats.topSpeed,s.vF),t.raceStats.bestPos=Math.min(t.raceStats.bestPos,s.finished?s.finishPos:s.pos),s.wallHit>2&&(t.frameWall=Math.max(t.frameWall||0,s.wallHit));for(let r of e.cars)r.bump>0&&(r.isPlayer||e.player)&&(t.frameBump=Math.max(t.frameBump||0,r.bump))}t.state==="grid"&&e.racing&&Li("racing"),e.phase==="finished"&&t.state==="racing"&&(Li("finished"),t.finishT=0),t.state==="finished"&&(t.finishT+=i,t.finishT>3.6&&!t.finishShown&&vd()),n.endFrame()}function Xy(){let i=V,t=i.race,e=t.player;for(let n of i.eventQueue)switch(n.type){case"light":i.audio.play("light");break;case"go":i.audio.play("go"),i.hud.announce("\u51FA\u53D1\uFF01");break;case"lap":i.hud.announce(n.lap===t.track.laps?`\u6700\u540E\u4E00\u5708 \xB7 ${an(n.time)}`:`\u7B2C ${n.lap} \u5708 \xB7 ${an(n.time)}`,n.best?"gold":""),i.audio.play(n.best?"best":"lap");break;case"pos":n.up&&(i.hud.announce(`\u8D85\u8F66\uFF01 P${n.pos}`),i.audio.play("pos"));break;case"bump":break;case"finish":i.audio.play("finish"),i.hud.announce(n.pos===1?"\u51A0\u519B\uFF01":`\u51B2\u7EBF \xB7 P${n.pos}`,n.pos<=3?"gold":"");break;default:break}i.frameWall>2&&(i.audio.play("wall",ct(i.frameWall/15,.2,1)),i.cam.addShake(ct(i.frameWall/20,0,.8)),i.raceStats&&i.raceStats.wallHits++),i.frameBump>1.5&&(i.audio.play("bump",ct(i.frameBump/10,.2,1)),i.cam.addShake(ct(i.frameBump/25,0,.6)),i.raceStats&&i.raceStats.bumps++),i.frameWall=0,i.frameBump=0,e.boosting&&!i.wasBoosting&&i.audio.play("nitro"),i.wasBoosting=e.boosting,i.state==="racing"&&i.prevGear&&e.gear!==i.prevGear&&e.vF>6&&i.audio.play(e.gear>i.prevGear?"shiftUp":"shiftDown",ct(e.rpm/be.rpmMax,.35,1)),i.prevGear=e.gear,i.eventQueue.length=0}function br(i){let t=V,e=t.race,n=e.player;if(Xy(),t.headless)return;let s=t.state,r=(s==="grid"||s==="racing"||s==="finished")&&t.cam.mode==="cockpit",o=r&&t.q.bloom&&t.mirrorRT?t.mirrorRT.texture:null;n.model&&n.model.setCockpitVisible&&n.model.setCockpitVisible(r,o),r&&n.model&&n.model.cockpit&&n.model.cockpit.update(n,i),s==="menu"||s==="results"||s==="finished"?t.cam.update(i,n,{time:t.time,menu:s==="menu",orbit:s!=="menu"}):s!=="paused"&&t.cam.update(i,n,{time:t.time}),t.showroomW=bn(t.showroomW||0,s==="menu"||s==="results"||s==="finished"?1:0,5,Math.max(i,.016)),t.env.updateShowroomLight&&t.env.updateShowroomLight(n,t.showroomW),dd.set(n.x,n.y,n.z),fd.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(18+Math.abs(n.vF)*.45),t.env.updateShadow(dd,fd);let a=s==="menu",l=n.spec&&n.spec.cam&&n.spec.cam.cockpit;t.audioState={rpm:a?be.rpmIdle:n.rpm,throttle:a?0:n.throttle,brake:a?0:n.brake,speed:a?0:n.vF,slip:a?0:n.slip,onRoad:n.onRoad,onGrass:a?!1:n.onGrass,onCurb:a?!1:n.onCurb,onDirt:a?!1:n.onLoose,surface:e.track.surface,boosting:a?!1:n.boosting,wallScrape:a?0:n.wallScrape,whirr:n.modelKind==="toy",modelKind:n.modelKind,cockpit:r,openAir:!!(l&&l.openAir),paused:s==="paused"||s==="results"},t.audio.update(t.audioState),s!=="menu"&&t.hud.update(i),qy(i),Md(i)}var Sr=0;function qy(i){if(!(!V.settings.autoQuality||i<=0)&&(i>.028?Sr+=i:Sr=Math.max(0,Sr-i*.5),Sr>4)){Sr=0;let t=["low","medium","high","ultra"],e=t.indexOf(V.settings.quality);e>0&&(V.settings.quality=t[e-1],Gc(),V.hud.toast(`\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u5207\u6362\u5230\u300C${Ki[V.settings.quality].name}\u300D\u753B\u8D28`))}}function Md(i){let t=V,e=t.race.player,n=t.state;if((n==="grid"||n==="racing"||n==="finished")&&t.cam.mode==="cockpit"&&t.q.bloom&&t.mirrorRT&&t.mirrorCam){let u=e.spec&&e.spec.cam&&e.spec.cam.cockpit||Ue.sport.cam.cockpit,h=Math.sin(e.yaw),d=Math.cos(e.yaw),f=u.mirrorY??1.4,p=u.mirrorZ??-.35;t.mirrorCam.position.set(e.x+h*p,e.y+f,e.z+d*p),t.mirrorCam.up.set(0,1,0),t.mirrorCam.lookAt(e.x-h*60,e.y+f-.6,e.z-d*60);let x=t.renderer.shadowMap.autoUpdate;t.renderer.shadowMap.autoUpdate=!1,e.model.root.visible=!1,t.renderer.setRenderTarget(t.mirrorRT),t.renderer.render(t.scene,t.mirrorCam),e.model.root.visible=!0,t.renderer.shadowMap.autoUpdate=x}let r=ct(Math.abs(e.vF)/80,0,1);t.nitroFx=bn(t.nitroFx||0,e.boosting?1:0,6,i);let o=t.env&&t.env.theme,a=o?o.grade:null,l=0,c=[.5,.8];if(t.env&&t.env.sunDir&&a&&a.sunGlare>0){t.camera.getWorldDirection(pd);let u=pd.dot(t.env.sunDir);u>.15&&(Oc.copy(t.camera.position).addScaledVector(t.env.sunDir,4e3).project(t.camera),c=[Oc.x*.5+.5,Oc.y*.5+.5],l=Math.pow(ct((u-.15)/.85,0,1),2)*a.sunGlare)}t.post.render(t.scene,t.camera,{speed:r*r,nitro:t.nitroFx,time:t.time,exposure:t.exposure||1,grade:a,sunScreen:c,sunVis:l,sunColor:o?o.sky.sun:[1,.88,.65]})}var xd=performance.now(),sa=0,Hc=1/120;function Ed(i){if(requestAnimationFrame(Ed),V.freeze){Md(0);return}let t=ct((i-xd)/1e3,0,.05);xd=i;try{sa+=t;let e=0;for(;sa>=Hc&&e<8;)_d(Hc),sa-=Hc,e++;e===8&&(sa=0),br(t)}catch(e){V.lastError=e&&e.stack||String(e),console.error(e)}}function Yy(){let i=V;i.debug={start(t="normal",{autopilot:e=!0,headless:n=!0,car:s=null,event:r=null}={}){return i.autopilot=e,i.headless=n,i.autotest=!0,r&&Ve[r]&&(r!==i.event&&Qi(r),i.settings.event=r,s||(s=Ve[r].defaultCar)),s&&Ue[s]&&(i.settings.car=s,i.race.setPlayerModel(s)),Vc(t),!0},skipCountdown(){return i.race.countT=3.4+i.race.holdT,i.debug.simulate(1/120),i.race.racing},autopilot(t){i.autopilot=!!t},teleport(t,e=0,n=0,s=0){let r=i.track.worldAt(t,e,{});r.yaw+=s,i.race.player.place(r,n)},input(t){i.testInput=t?{throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,...t}:null},simulate(t,e){let n=Math.round(t*120);for(let s=0;s<n;s++)e&&e(s),_d(1/120)},setQuality(t){i.setSetting("quality",t)},state(){let t=i.race,e=t.player;return{state:i.state,phase:t.phase,lights:t.lights,time:+t.time.toFixed(2),racing:t.racing,player:{lap:e.lap,pos:e.pos,s:+e.s.toFixed(1),lat:+e.lat.toFixed(2),vF:+e.vF.toFixed(2),nitro:+e.nitro.toFixed(2),finished:e.finished,finishPos:e.finishPos,lapTimes:e.lapTimes.map(n=>+n.toFixed(2))},cars:t.cars.map(n=>({name:n.name,lap:n.lap,pos:n.pos,progress:+n.progress.toFixed(1),vF:+n.vF.toFixed(1),lat:+n.lat.toFixed(1),finished:n.finished,finishTime:n.finished?+n.finishTime.toFixed(2):null})),error:i.lastError}}}}function Zy(){let i=V;i.autotest=!0,i.headless=!0;let t=location.hash,e=t.includes("=")?t.slice(t.indexOf("=")+1):"race",n=document.getElementById("autotest-result"),s=r=>{n.textContent=JSON.stringify(r),n.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{if(e==="track"){let r={},o=!0;for(let a of Object.keys(Ve)){let l=new gr(Ve[a]).check(),c=l.minClearance>=45&&l.minRadius>=18&&l.maxGrade<=.08&&l.gridStraight;o=o&&c,r[a]={...l,pass:c}}s({tracks:r,pass:o})}else e==="physics"?Jy(s):e==="probe"?$y(s):e==="race"?Qy(s):e==="flow"?jy(s):e==="perf"||e.startsWith("perf:")?t1(s,e.includes(":")?e.slice(5):null):e.startsWith("shot:")?e1(e.slice(5)):s({error:"unknown mode "+e})}catch(r){s({error:String(r&&r.stack||r)})}}function $y(i){let t=V,e=t.debug,n=t.race,s={};for(let r of Object.keys(Ve)){e.start("normal",{autopilot:!1,event:r}),e.skipCountdown();let o=n.player,a=[];e.input({throttle:1});for(let l=0;l<7;l++)e.simulate(1),a.push({t:l+1,vF:+o.vF.toFixed(1),s:+o.s.toFixed(1),lat:+o.lat.toFixed(2),road:o.onRoad,grass:o.onGrass,yawErr:+ui(o.yaw-t.track.yaw[Math.round(o.s/t.track.ds)%t.track.N]).toFixed(2),steer:+o.steer.toFixed(2),wall:+o.wallHit.toFixed(1),bump:+o.bump.toFixed(1)});e.input(null),s[r]={car:o.modelKind,slot:n.cars.indexOf(o),grid:t.track.gridSlot(5),log:a}}i(s)}function Jy(i){let t=V,e=t.debug,n=t.track,s=t.race,r={checks:[],errors:[]},o=(h,d,f)=>r.checks.push({name:h,pass:!!d,info:typeof f=="number"?+f.toFixed(2):f}),a={throttle:1},l={},c={brake:1},u=(h,d)=>{let f=Math.round(h*120);for(let p=0;p<f;p++)if(e.simulate(1/120),d&&d(p)===!1)return p/120;return h};try{e.start("normal",{autopilot:!1}),e.skipCountdown();let h=s.player;e.teleport(10,0,0),e.input(a);let d=u(12,()=>{if(h.vF>=100/3.6)return!1});o("0-100 km/h 3.0~4.5s",d>=3&&d<=4.5,d),e.teleport(10,0,0),e.input(a);let f=0;u(90,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),f=Math.max(f,h.vF)}),o("\u6781\u901F 280~300 km/h",f*3.6>=280&&f*3.6<=300,f*3.6),e.teleport(10,0,50);let p=0;u(60,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),h.nitro=1,e.input({throttle:1,nitro:!0}),p=Math.max(p,h.vF)}),o("\u6C2E\u6C14\u63D0\u901F >= 8%",p>=f*1.08,(p/f-1)*100),e.teleport(10,0,200/3.6),e.input(c);let x=h.s,g=u(6,()=>{if(h.vF<=.3)return!1}),m=h.s-x;o("200 km/h \u5239\u505C 35~90 m",m>35&&m<90,[m,g]),e.teleport(10,0,40),e.input(a),u(4);let y=h.vF;e.teleport(10,12,40),u(4);let _=h.vF;o("\u8349\u5730\u901F\u5EA6 <= \u94FA\u88C5 60%",_<=y*.6,[y,_]),e.teleport(60,14,30,-.6),e.input(a),u(2);let v=n.barrierLat-h.spec.halfWidth;o("\u649E\u5899\u540E\u4ECD\u5728\u754C\u5185",Math.abs(h.lat)<=v+.05&&h.vF<30,[h.lat,h.vF]),e.teleport(1010,0,26),e.input({throttle:.5,steer:1});let A=0;u(1,()=>{A=Math.max(A,Math.abs(h.vL))}),e.teleport(1010,0,26),e.input({throttle:.5,steer:1,handbrake:!0});let b=0;u(1,()=>{b=Math.max(b,Math.abs(h.vL))}),o("\u624B\u5239\u4FA7\u6ED1 > \u6B63\u5E38\u8FC7\u5F2F \xD72",b>A*2&&b>4,[A,b]),s.setup("normal"),e.skipCountdown(),s.cars.forEach((O,j)=>{O.isPlayer||O.place(n.worldAt(1e3+j*10,0,{}),0)}),e.teleport(8,0,0),e.simulate(1/120);let S=h.lap;h.yaw+=Math.PI,e.input(a),u(4);let T=h.lap;e.teleport(8,0,15),e.simulate(1/120),u(3);let M=h.lap;o("\u5012\u8F66\u8FC7\u7EBF\u64A4\u4E00\u5708\u3001\u518D\u6B63\u5411\u8FC7\u7EBF\u8865\u56DE\u6765",T===S-1&&M===S&&h.lapTimes.length===0,[S,T,M]),e.teleport(n.length-6,0,20),e.simulate(1/120),h.cp1=!1,h.cp2=!1;let E=h.lap;u(3),o("\u672A\u8FC7\u68C0\u67E5\u70B9\u4E0D\u8BA1\u5708",h.lap===E&&h.lapTimes.length===0,[E,h.lap]);let I=()=>{let O=h.yaw;return u(1),Math.abs(ui(h.yaw-O))};e.start("normal",{autopilot:!1,car:"sport",event:"wasteland"}),e.skipCountdown(),e.teleport(40,0,26),e.input({throttle:.5,steer:1}),I(),e.teleport(40,0,26);let P=I(),U=h.onLoose;t.settings.car="suv",s.setPlayerModel("suv"),e.teleport(40,0,26),I(),e.teleport(40,0,26);let N=I();o("\u571F\u8DEF\u4E0A\u8D8A\u91CE\u8F66\u8F6C\u5F2F\u6BD4\u8DD1\u8F66\u5229\u843D",U&&N>P*1.1,[P,N]),e.start("normal",{autopilot:!1,car:"sport",event:"circuit"}),e.skipCountdown(),e.teleport(10,0,26),e.input({throttle:.5,steer:1}),I(),e.teleport(10,0,26);let k=I();o("\u8DD1\u8F66\u5728\u571F\u8DEF\u4E0A\u8F6C\u5F2F\u6BD4\u94FA\u88C5\u8DEF\u9762\u6162",k>P*1.1,[P,k]),t.event="circuit"}catch(h){r.errors.push(String(h&&h.stack||h))}r.pass=r.errors.length===0&&r.checks.every(h=>h.pass),r.car=s.player.modelKind,i(r)}function Ky(i,t,e){let n=V,s=n.debug,r=n.race,o={event:i,car:t,errors:[],lapTimes:null,ai:[],maxSpeed:0,bumps:0,wallHits:0,posOk:!0,nanOk:!0,inBounds:!0,stuck:[],lights:[]};s.start("normal",{car:t,event:i});let a=n.track,l=r.player,c=0,u=r.cars.map(()=>[]),h=()=>{try{for(let f=0;f<240&&!l.finished;f++){s.simulate(1/120),c+=1/120,r.lights&&o.lights[o.lights.length-1]!==r.lights&&o.lights.push(r.lights),r.cars.map(p=>p.pos).sort().join()!=="1,2,3,4,5,6"&&(o.posOk=!1);for(let p=0;p<r.cars.length;p++){let x=r.cars[p];isFinite(x.x+x.z+x.yaw+x.vx+x.vz+x.s+x.lat)||(o.nanOk=!1),Math.abs(x.lat)>a.barrierLat-x.spec.halfWidth+.15&&(o.inBounds=!1),l.wallHit>2&&o.wallHits++,x.bump>1.5&&o.bumps++,f%120===0&&u[p].push([+c.toFixed(1),+x.progress.toFixed(1)])}o.maxSpeed=Math.max(o.maxSpeed,l.vF)}}catch(f){o.errors.push(String(f&&f.stack||f))}if(!l.finished&&c<480&&o.errors.length<3)setTimeout(h,0);else{o.playerFinished=l.finished,o.simSeconds=+c.toFixed(1),o.lapTimes=l.lapTimes.map(x=>+x.toFixed(2)),o.finishPos=l.finishPos;let f=c,p=()=>{try{for(let x=0;x<240&&!r.cars.every(g=>g.finished)&&c-f<90;x++)s.simulate(1/120),c+=1/120}catch(x){o.errors.push(String(x&&x.stack||x))}!r.cars.every(x=>x.finished)&&c-f<90&&o.errors.length<3?setTimeout(p,0):d()};setTimeout(p,0)}},d=()=>{o.ai=r.cars.map(f=>({name:f.name,finished:f.finished,finishTime:f.finished?+f.finishTime.toFixed(2):null,progress:+f.progress.toFixed(0),bestLap:f.bestLap<1/0?+f.bestLap.toFixed(2):null,laps:f.lapTimes.length}));for(let f=0;f<u.length;f++){let p=u[f];for(let x=0;x<p.length;x++)for(let g=x+1;g<p.length&&p[g][0]-p[x][0]<=5.5;g++)if(p[g][0]-p[x][0]>=4.5&&p[x][0]>5&&p[g][1]-p[x][1]<5){o.stuck.push(r.cars[f].name+" @"+p[x][0]),x=p.length;break}}o.lapsOk=l.lapTimes.length===3&&l.lapTimes.every(f=>f>=40&&f<=95),o.allFinished=r.cars.every(f=>f.finished),o.pass=o.errors.length===0&&o.playerFinished&&o.lapsOk&&o.posOk&&o.nanOk&&o.inBounds&&o.stuck.length===0&&o.allFinished,e(o)};setTimeout(()=>{s.skipCountdown(),setTimeout(h,0)},0)}function Qy(i){let t=[["circuit","toy"],["circuit","sport"],["wasteland","suv"],["forest","dakar"]],e={},n=s=>{if(s>=t.length){i({...e,pass:t.every(([r,o])=>e[`${r}:${o}`]&&e[`${r}:${o}`].pass)});return}setTimeout(()=>Ky(t[s][0],t[s][1],r=>{e[`${t[s][0]}:${t[s][1]}`]=r,n(s+1)}),0)};n(0)}function jy(i){let t=V,e=t.debug,n=t.race,s=n.player,r={states:[],lights:[],events:[],errors:[],pass:!1},o=l=>r.states.push(l),a=()=>{for(let l of n.events)r.events.includes(l.type)||r.events.push(l.type)};try{o(t.state),e.start("normal"),o(t.state);for(let u=0;u<1200&&t.state==="grid";u++)e.simulate(1/120),n.lights&&r.lights[r.lights.length-1]!==n.lights&&r.lights.push(n.lights);o(t.state);let l=0;for(;t.state==="racing"&&l<420;)e.simulate(1/120),l+=1/120,a();r.finishPos=s.finishPos,o(t.state),e.simulate(4),o(t.state),r.resultsVisible=!document.getElementById("results").classList.contains("hidden"),r.resultsRows=document.querySelectorAll("#resStandings .s-row").length,e.simulate(30),o(t.state),t.restart(),o(t.state),e.skipCountdown(),o(t.state),e.simulate(1),t.pause(),o(t.state);let c=s.progress;e.simulate(1),r.pausedFrozen=Math.abs(s.progress-c)<1e-6,t.resume(),o(t.state),e.simulate(.5),r.resumedMoved=s.progress>c+1,t.toMenu(),o(t.state),r.menuVisible=!document.getElementById("menu").classList.contains("hidden"),r.hudHiddenOnMenu=document.getElementById("hud").classList.contains("hidden"),t.setSetting("car","sport"),r.switchSport=s.modelKind==="sport"&&s.spec===Ue.sport&&s.model.kind!=="toy",e.start("rookie"),e.skipCountdown(),e.simulate(20),r.rookieRuns=s.progress>100,t.toMenu(),o(t.state),t.setSetting("car","toy"),r.switchToy=s.modelKind==="toy"&&s.spec===Ue.toy&&s.model.kind==="toy",t.toMenu(),o(t.state),r.toyRuns=(e.start("rookie"),e.skipCountdown(),e.simulate(20),s.progress>100),t.toMenu(),Qi("wasteland"),t.race.setPlayerModel("suv"),t.race.setup("rookie"),t.hud.initMinimap(t.track),r.eventSwitch=t.event==="wasteland"&&t.track.def.surface==="dirt"&&n.cars.slice(0,5).every(u=>u.spec.offroad),e.skipCountdown(),e.simulate(20),r.wastelandRuns=s.progress>100&&s.onLoose===!1?!1:s.progress>100,t.best={},t.event="wasteland",t.menuDiff="normal",vd(),r.recordsKeyed=!!t.best["wasteland:normal"]&&!t.best.normal,t.toMenu(),Qi("forest"),r.forestBuilt=t.track.def.surface==="gravel"&&t.track.def.theme==="forest",Qi("circuit"),r.circuitBack=t.track.def.surface==="asphalt"&&n.cars[0].modelKind==="sport",o(t.state)}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{t.setSetting("event","forest"),setTimeout(()=>{try{r.asyncSwitch=t.event==="forest"&&s.modelKind==="dakar"&&t.track.def.surface==="gravel"&&n.cars[0].modelKind==="dakar"&&document.getElementById("loading").classList.contains("hidden"),t.setSetting("event","circuit")}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{r.asyncBack=t.event==="circuit"&&t.track.def.surface==="asphalt"}catch(l){r.errors.push(String(l&&l.stack||l))}yd(r,i)},400)},400)}catch(l){r.errors.push(String(l&&l.stack||l)),yd(r,i)}},0)}function yd(i,t){let e=i.states;i.pass=i.errors.length===0&&e[0]==="menu"&&e[1]==="grid"&&e[2]==="racing"&&e[3]==="finished"&&e[4]==="results"&&e[5]==="results"&&e[6]==="grid"&&e[7]==="racing"&&e[8]==="paused"&&e[9]==="racing"&&e[10]==="menu"&&e[12]==="menu"&&e[13]==="menu"&&e.length===14&&i.lights.join()==="1,2,3,4,5"&&i.resultsVisible&&i.resultsRows===6&&i.pausedFrozen&&i.resumedMoved&&i.menuVisible&&i.rookieRuns&&i.switchSport&&i.switchToy&&i.toyRuns&&i.eventSwitch&&i.wastelandRuns&&i.recordsKeyed&&i.forestBuilt&&i.circuitBack&&i.asyncSwitch&&i.asyncBack,t(i)}function t1(i,t=null){let e=V,n=e.debug;n.start("normal",{autopilot:!0,headless:!1,event:t}),n.skipCountdown(),n.simulate(8);let s=[],r=performance.now(),o=0,a=()=>{let l=performance.now();if(s.push(l-r),r=l,++o<600)requestAnimationFrame(a);else{let c=s.slice(5).sort((d,f)=>d-f),u=c.reduce((d,f)=>d+f,0)/c.length,h=e.post.info||e.renderer.info.render;i({avgFps:+(1e3/u).toFixed(1),p50:+c[Math.floor(c.length*.5)].toFixed(2),p95:+c[Math.floor(c.length*.95)].toFixed(2),worst:+c[c.length-1].toFixed(2),drawCalls:h.calls,triangles:h.triangles,pixelRatio:e.renderer.getPixelRatio(),size:[e.renderer.domElement.width,e.renderer.domElement.height],quality:e.settings.quality,event:e.event,car:e.race.player.modelKind,error:e.lastError})}};requestAnimationFrame(a)}function e1(i){let t=V,e=t.debug,n=t.race,s=n.player,r=t.camera;t.headless=!1;let o=h=>e.simulate(h),a=(h=.016)=>{t.cam.snap(s);for(let d=0;d<30;d++)br(h)};if(i==="overview"){t.freeze=!0;let[h,d]=t.env.center,f=0;for(let p=0;p<t.track.N;p++)f=Math.max(f,Math.abs(t.track.px[p]-h),Math.abs(t.track.pz[p]-d));r.position.set(h,f*1.25+300,d+30),r.up.set(0,0,-1),r.fov=60,r.updateProjectionMatrix(),r.lookAt(h,0,d),t.post.render(t.scene,r,{time:0}),document.title="SHOT_READY";return}if(i==="wasteland"||i==="forest"||i==="menuWasteland"||i==="menuForest"){let h=i.toLowerCase().includes("forest")?"forest":"wasteland",d=Ve[h];t.event!==h&&Qi(h),t.settings.event=h,t.settings.car=d.defaultCar,t.race.setPlayerModel(d.defaultCar),i.startsWith("menu")?(t.toMenu(),t.hud.showOverlay("menu"),t.hud.syncMenu(),t.headless=!1,t.time=20,a(.05)):(e.start("normal",{headless:!1,event:h,car:d.defaultCar}),e.skipCountdown(),o(i==="forest"?22:26),a())}else if(i==="suv"||i==="buggy"||i==="dakar"){e.start("normal",{autopilot:!1,headless:!1,event:"wasteland",car:i}),o(.3),br(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=40,r.updateProjectionMatrix(),r.position.set(s.x+f*5.2+h*4.2,s.y+2.6,s.z+p*5.2+d*4.2),r.lookAt(s.x,s.y+.9,s.z)}else if(i==="menu")t.time=20,a(.05);else if(i==="car"){e.start("normal",{autopilot:!1,headless:!1,car:"sport"}),o(.4),br(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=38,r.updateProjectionMatrix(),r.position.set(s.x+f*4.4+h*3.8,s.y+1.55,s.z+p*4.4+d*3.8),r.lookAt(s.x,s.y+.62,s.z)}else if(i==="grid")e.start("normal",{autopilot:!1,headless:!1}),o(2.2),a();else if(i==="race")e.start("normal",{headless:!1}),e.skipCountdown(),o(20),a();else if(i==="cockpit"||i==="cockpitSuv"||i==="cockpitDakar"||i==="cockpitBuggy"||i==="cockpitToy"){let h={cockpit:["circuit","sport",16],cockpitSuv:["wasteland","suv",22],cockpitDakar:["forest","dakar",18],cockpitBuggy:["wasteland","buggy",20],cockpitToy:["circuit","toy",14]}[i];e.start("normal",{headless:!1,event:h[0],car:h[1]}),e.skipCountdown(),t.cam.mode="cockpit",o(h[2]),a()}else if(i==="drift")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1e3,1.5,27),e.input({throttle:.7,steer:1,handbrake:!0}),o(.75),e.input({throttle:1,steer:.35}),o(.35),a();else if(i==="nitro")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(120,0,52),s.nitro=1,e.input({throttle:1,nitro:!0}),o(.8),a();else if(i==="hairpin")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1040,-3,30),e.input({throttle:1}),o(.5),a();else if(i==="finish"||i==="results"){e.start("normal",{headless:!1}),e.skipCountdown();let h=0;for(;t.state==="racing"&&h<400;)e.simulate(1/60),h+=1/60;i==="finish"?(e.simulate(1.6),a()):(e.simulate(4),a())}else if(i==="pause"||i==="settings")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.input({throttle:1}),o(5),a(),i==="pause"?t.pause():t.hud.showOverlay("settings");else if(i==="toy"||i==="toyTop"||i==="toyFront"||i==="toyRear"||i==="toyRace"||i==="toyHood"||i==="toyRoof")if(e.start("normal",{autopilot:i!=="toy"&&i!=="toyTop"&&i!=="toyFront"&&i!=="toyRear",headless:!1,car:"toy"}),i==="toyRace"||i==="toyHood"||i==="toyRoof")i==="toyHood"&&(t.cam.mode="hood"),i==="toyRoof"&&(t.cam.mode="roof"),o(14),a();else{o(.3),br(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=42,r.updateProjectionMatrix();let x=(g,m,y)=>r.position.set(s.x+f*g+h*y,s.y+m,s.z+p*g+d*y);i==="toy"?(x(3.3,2.9,.7),r.lookAt(s.x,s.y+.55,s.z)):i==="toyTop"?(x(.01,4.8,0),r.up.set(h,0,d),r.lookAt(s.x,s.y+.3,s.z)):i==="toyFront"?(x(.4,1.35,3.9),r.lookAt(s.x,s.y+.6,s.z)):i==="toyRear"&&(x(0,1.7,-3.7),r.lookAt(s.x,s.y+.6,s.z))}else a();t.freeze=!0;let l=(s.clone,null),c=new D(s.x,s.y+.6,s.z).project(r),u=document.createElement("div");u.id="shot-info",u.className="hidden",u.textContent=JSON.stringify({name:i,state:t.state,cam:r.position.toArray().map(h=>+h.toFixed(2)),car:[s.x,s.y,s.z].map(h=>+h.toFixed(2)),screen:[Math.round((c.x+1)*800),Math.round((1-c.y)*450)],camMode:t.cam.mode}),document.body.appendChild(u),document.title="SHOT_READY"}setTimeout(Gy,50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
