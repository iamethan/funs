(()=>{var $u=0,bl=1,Zu=2;var Ch=1,zc=2,Dn=3,ti=0,Vt=1,ln=2,jn=0,Qn=1,rs=2,wl=3,Sl=4,Ju=5,vi=100,Ku=101,ju=102,Qu=103,ed=104,td=200,nd=201,id=202,sd=203,lo=204,ho=205,rd=206,ad=207,od=208,cd=209,ld=210,hd=211,ud=212,dd=213,fd=214,uo=0,fo=1,po=2,as=3,mo=4,go=5,xo=6,_o=7,Ih=0,pd=1,md=2,ei=0,gd=1,xd=2,_d=3,Oc=4,yd=5,vd=6,Md=7;var Ph=300,os=301,cs=302,yo=303,vo=304,ha=306,Os=1e3,wi=1001,Mo=1002,$t=1003,bd=1004;var sr=1005;var _n=1006,Ca=1007;var Nn=1008;var Fn=1009,Lh=1010,Dh=1011,Fs=1012,Fc=1013,Si=1014,yn=1015,Ys=1016,kc=1017,Bc=1018,ls=1020,Uh=35902,Nh=1021,zh=1022,hn=1023,Oh=1024,Fh=1025,ns=1026,hs=1027,Hc=1028,Vc=1029,kh=1030,Gc=1031;var Wc=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,bo=35840,wo=35841,So=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,Uo=37813,No=37814,zo=37815,Oo=37816,Fo=37817,ko=37818,Bo=37819,Ho=37820,Vo=37821,Ur=36492,Go=36494,Wo=36495,Bh=36283,Xo=36284,qo=36285,Yo=36286;var Nr=2300,$o=2301,Ia=2302,El=2400,Tl=2401,Al=2402;var wd=3200,Sd=3201;var Hh=0,Ed=1,Kn="",Nt="srgb",fs="srgb-linear",ua="linear",at="srgb";var ki=7680;var Rl=519,Td=512,Ad=513,Rd=514,Vh=515,Cd=516,Id=517,Pd=518,Ld=519,Cl=35044,ri=35048;var Il="300 es",zn=2e3,zr=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,Zo=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Dd(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}function Ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],y=s[0],g=s[3],p=s[6],b=s[1],m=s[4],_=s[7],A=s[2],T=s[5],R=s[8];return r[0]=o*y+a*b+c*A,r[3]=o*g+a*m+c*T,r[6]=o*p+a*_+c*R,r[1]=l*y+h*b+u*A,r[4]=l*g+h*m+u*T,r[7]=l*p+h*_+u*R,r[2]=d*y+f*b+x*A,r[5]=d*g+f*m+x*T,r[8]=d*p+f*_+x*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=t*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(h*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Da.makeScale(e,t)),this}rotate(e){return this.premultiply(Da.makeRotation(-e)),this}translate(e,t){return this.premultiply(Da.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Da=new Xe;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Or("canvas");return i.style.display="block",i}var Pl={};function Ps(i){i in Pl||(Pl[i]=!0,console.warn(i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Od(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ll=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Ul=[.3127,.329],Nl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[fs]:{primaries:Ll,whitePoint:Ul,transfer:ua,toXYZ:Nl,fromXYZ:zl,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:Ll,whitePoint:Ul,transfer:at,toXYZ:Nl,fromXYZ:zl,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});var Bi,Jo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=Or("canvas")),Bi.width=e.width,Bi.height=e.height;let n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fd=0,Fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,Gt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=_n,o=Nn,a=hn,c=Fn,l=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ps(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Ph;Gt.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(l+1)/2,_=(f+1)/2,A=(p+1)/2,T=(h+d)/4,R=(u+y)/4,P=(x+g)/4;return m>_&&m>A?m<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(m),s=T/n,r=R/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=P/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-x)*(g-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(u-y)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Gt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=y;return}if(u!==y||c!==d||l!==f||h!==x){let g=1-a,p=c*d+l*f+h*x+u*y,b=p>=0?1:-1,m=1-p*p;if(m>Number.EPSILON){let A=Math.sqrt(m),T=Math.atan2(A,p*b);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}let _=a*b;if(c=c*g+d*_,l=l*g+f*_,h=h*g+x*_,u=u*g+y*_,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+c*f-l*d,e[t+1]=c*x+h*d+l*u-a*f,e[t+2]=l*x+h*f+a*d-c*u,e[t+3]=h*x-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Na=new D,Ol=new ii,Bn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),ar.subVectors(this.max,Es),Hi.subVectors(e.a,Es),Vi.subVectors(e.b,Es),Gi.subVectors(e.c,Es),Xn.subVectors(Vi,Hi),qn.subVectors(Gi,Vi),fi.subVectors(Hi,Gi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];return!za(t,Hi,Vi,Gi,ar)||(t=[1,0,0,0,1,0,0,0,1],!za(t,Hi,Vi,Gi,ar))?!1:(or.crossVectors(Xn,qn),t=[or.x,or.y,or.z],za(t,Hi,Vi,Gi,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Rn=[new D,new D,new D,new D,new D,new D,new D,new D],an=new D,rr=new Bn,Hi=new D,Vi=new D,Gi=new D,Xn=new D,qn=new D,fi=new D,Es=new D,ar=new D,or=new D,pi=new D;function za(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bd=new Bn,Ts=new D,Oa=new D,Ei=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Oa)),this.expandByPoint(Ts.copy(e.center).sub(Oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new D,Fa=new D,cr=new D,Yn=new D,ka=new D,lr=new D,Ba=new D,Qo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fa.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Fa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cr),a=Yn.dot(this.direction),c=-Yn.dot(cr),l=Yn.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fa).addScaledVector(cr,d),f}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){ka.subVectors(t,e),lr.subVectors(n,e),Ba.crossVectors(ka,lr);let o=this.direction.dot(Ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);let c=a*this.direction.dot(lr.crossVectors(Yn,lr));if(c<0)return null;let l=a*this.direction.dot(ka.cross(Yn));if(l<0||c+l>o)return null;let h=-a*Yn.dot(Ba);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,y,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,x,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),o=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+x*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=x+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,x=l*h,y=l*u;t[0]=d+y*a,t[4]=x*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,x=l*h,y=l*u;t[0]=d-y*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,y=a*u;t[0]=c*h,t[4]=x*l-f,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=f*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,x=a*c,y=a*l;t[0]=c*h,t[4]=y-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+x,t[10]=d-y*u}else if(e.order==="XZY"){let d=o*c,f=o*l,x=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Vd)}lookAt(e,t,n){let s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),$n.crossVectors(n,qt),$n.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),$n.crossVectors(n,qt)),$n.normalize(),hr.crossVectors(qt,$n),s[0]=$n.x,s[4]=hr.x,s[8]=qt.x,s[1]=$n.y,s[5]=hr.y,s[9]=qt.y,s[2]=$n.z,s[6]=hr.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],y=n[6],g=n[10],p=n[14],b=n[3],m=n[7],_=n[11],A=n[15],T=s[0],R=s[4],P=s[8],S=s[12],v=s[1],I=s[5],W=s[9],k=s[13],G=s[2],te=s[6],q=s[10],le=s[14],L=s[3],Z=s[7],ne=s[11],ue=s[15];return r[0]=o*T+a*v+c*G+l*L,r[4]=o*R+a*I+c*te+l*Z,r[8]=o*P+a*W+c*q+l*ne,r[12]=o*S+a*k+c*le+l*ue,r[1]=h*T+u*v+d*G+f*L,r[5]=h*R+u*I+d*te+f*Z,r[9]=h*P+u*W+d*q+f*ne,r[13]=h*S+u*k+d*le+f*ue,r[2]=x*T+y*v+g*G+p*L,r[6]=x*R+y*I+g*te+p*Z,r[10]=x*P+y*W+g*q+p*ne,r[14]=x*S+y*k+g*le+p*ue,r[3]=b*T+m*v+_*G+A*L,r[7]=b*R+m*I+_*te+A*Z,r[11]=b*P+m*W+_*q+A*ne,r[15]=b*S+m*k+_*le+A*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],y=e[7],g=e[11],p=e[15];return x*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+y*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],y=e[13],g=e[14],p=e[15],b=u*g*l-y*d*l+y*c*f-a*g*f-u*c*p+a*d*p,m=x*d*l-h*g*l-x*c*f+o*g*f+h*c*p-o*d*p,_=h*y*l-x*u*l+x*a*f-o*y*f-h*a*p+o*u*p,A=x*u*c-h*y*c-x*a*d+o*y*d+h*a*g-o*u*g,T=t*b+n*m+s*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=b*R,e[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*p-n*d*p)*R,e[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*p+n*c*p)*R,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=m*R,e[5]=(h*g*r-x*d*r+x*s*f-t*g*f-h*s*p+t*d*p)*R,e[6]=(x*c*r-o*g*r-x*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=_*R,e[9]=(x*u*r-h*y*r-x*n*f+t*y*f+h*n*p-t*u*p)*R,e[10]=(o*y*r-x*a*r+x*n*l-t*y*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=A*R,e[13]=(h*y*s-x*u*s+x*n*d-t*y*d-h*n*g+t*u*g)*R,e[14]=(x*a*s-o*y*s-x*n*c+t*y*c+o*n*g-t*a*g)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,y=o*h,g=o*u,p=a*u,b=c*l,m=c*h,_=c*u,A=n.x,T=n.y,R=n.z;return s[0]=(1-(y+p))*A,s[1]=(f+_)*A,s[2]=(x-m)*A,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(x+m)*R,s[9]=(g-b)*R,s[10]=(1-(d+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],on.copy(this);let l=1/r,h=1/o,u=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=zn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,x;if(a===zn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zr)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,x,y;if(a===zn)x=(o+r)*u,y=-2*u;else if(a===zr)x=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new D,on=new nt,Hd=new D(0,0,0),Vd=new D(1,1,1),$n=new D,hr=new D,qt=new D,Fl=new nt,kl=new ii,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,Bl=new D,Xi=new ii,In=new nt,ur=new D,As=new D,Wd=new D,Xd=new ii,Hl=new D(1,0,0),Vl=new D(0,1,0),Gl=new D(0,0,1),Wl={type:"added"},qd={type:"removed"},qi={type:"childadded",child:null},Ha={type:"childremoved",child:null},_t=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new ii,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Hl,e)}rotateY(e){return this.rotateOnAxis(Vl,e)}rotateZ(e){return this.rotateOnAxis(Gl,e)}translateOnAxis(e,t){return Bl.copy(e).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hl,e)}translateY(e){return this.translateOnAxis(Vl,e)}translateZ(e){return this.translateOnAxis(Gl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ur.copy(e):ur.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(As,ur,this.up):In.lookAt(ur,As,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(In),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wl),qi.child=e,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wl),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new D,Pn=new D,Va=new D,Ln=new D,Yi=new D,$i=new D,Xl=new D,Ga=new D,Wa=new D,Xa=new D,qa=new vt,Ya=new vt,$a=new vt,Mi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),cn.subVectors(e,t),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){cn.subVectors(s,t),Pn.subVectors(n,t),Va.subVectors(e,t);let o=cn.dot(cn),a=cn.dot(Pn),c=cn.dot(Va),l=Pn.dot(Pn),h=Pn.dot(Va),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(o,Ln.y),c.addScaledVector(a,Ln.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return qa.setScalar(0),Ya.setScalar(0),$a.setScalar(0),qa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector($a,r.z),o}static isFrontFacing(e,t,n,s){return cn.subVectors(n,t),Pn.subVectors(e,t),cn.cross(Pn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),cn.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yi.subVectors(s,n),$i.subVectors(r,n),Ga.subVectors(e,n);let c=Yi.dot(Ga),l=$i.dot(Ga);if(c<=0&&l<=0)return t.copy(n);Wa.subVectors(e,s);let h=Yi.dot(Wa),u=$i.dot(Wa);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Yi,o);Xa.subVectors(e,r);let f=Yi.dot(Xa),x=$i.dot(Xa);if(x>=0&&f<=x)return t.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector($i,a);let g=h*x-f*u;if(g<=0&&u-h>=0&&f-x>=0)return Xl.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Xl,a);let p=1/(g+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector(Yi,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Dd(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Za(o,r,e+1/3),this.g=Za(o,r,e),this.b=Za(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Ke.fromWorkingColorSpace(Ut.copy(this),e),Math.round(Pt(Ut.r*255,0,255))*65536+Math.round(Pt(Ut.g*255,0,255))*256+Math.round(Pt(Ut.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Ut.copy(this),t);let n=Ut.r,s=Ut.g,r=Ut.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Nt){Ke.fromWorkingColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,s=Ut.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(dr);let n=La(Zn.h,dr.h,t),s=La(Zn.s,dr.s,t),r=La(Zn.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new qe;qe.NAMES=Wh;var Yd=0,Ti=class extends ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ps(),this.name="",this.blending=Qn,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new D,fr=new me,Zt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cl&&(e.usage=this.usage),e}};var Hr=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vr=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$d=0,jt=new nt,Ja=new _t,Zi=new D,Yt=new Bn,Rs=new Bn,Rt=new D,Qt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Vr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(Yt.min,Rs.min),Yt.expandByPoint(Rt),Rt.addVectors(Yt.max,Rs.max),Yt.expandByPoint(Rt)):(Yt.expandByPoint(Rs.min),Yt.expandByPoint(Rs.max))}Yt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Rt.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(e,l),Rt.add(Zi)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,d=new me,f=new me,x=new me,y=new D,g=new D;function p(P,S,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),x.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);isFinite(I)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(I),a[P].add(y),a[S].add(y),a[v].add(y),c[P].add(g),c[S].add(g),c[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,S=b.length;P<S;++P){let v=b[P],I=v.start,W=v.count;for(let k=I,G=I+W;k<G;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let m=new D,_=new D,A=new D,T=new D;function R(P){A.fromBufferAttribute(s,P),T.copy(A);let S=a[P];m.copy(S),m.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(T,S);let I=_.dot(c[P])<0?-1:1;o.setXYZW(P,m.x,m.y,m.z,I)}for(let P=0,S=b.length;P<S;++P){let v=b[P],I=v.start,W=v.count;for(let k=I,G=I+W;k<G;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new nt,mi=new Qo,pr=new Ei,Yl=new D,mr=new D,gr=new D,xr=new D,Ka=new D,_r=new D,$l=new D,yr=new D,Be=class extends _t{constructor(e=new Qt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ka.fromBufferAttribute(u,e),o?_r.addScaledVector(Ka,h):_r.addScaledVector(Ka.sub(t),h))}t.add(_r)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(pr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(pr,Yl)===null||mi.origin.distanceToSquared(Yl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),mi.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=o[g.materialIndex],b=Math.max(g.start,f.start),m=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,A=m;_<A;_+=3){let T=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=vr(this,p,e,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=x,p=y;g<p;g+=3){let b=a.getX(g),m=a.getX(g+1),_=a.getX(g+2);s=vr(this,o,e,n,l,h,u,b,m,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],p=o[g.materialIndex],b=Math.max(g.start,f.start),m=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,A=m;_<A;_+=3){let T=_,R=_+1,P=_+2;s=vr(this,p,e,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let g=x,p=y;g<p;g+=3){let b=g,m=g+1,_=g+2;s=vr(this,o,e,n,l,h,u,b,m,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Zd(i,e,t,n,s,r,o,a){let c;if(e.side===Vt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ti,a),c===null)return null;yr.copy(a),yr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:i}}function vr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,mr),i.getVertexPosition(c,gr),i.getVertexPosition(l,xr);let h=Zd(i,e,t,n,mr,gr,xr,$l);if(h){let u=new D;Mi.getBarycoord($l,mr,gr,xr,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,c,l,u,new me)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,c,l,u,new me)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Mi.getNormal(mr,gr,xr,d.normal),h.face=d,h.barycoord=u}return h}var dt=class i extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function x(y,g,p,b,m,_,A,T,R,P,S){let v=_/R,I=A/P,W=_/2,k=A/2,G=T/2,te=R+1,q=P+1,le=0,L=0,Z=new D;for(let ne=0;ne<q;ne++){let ue=ne*I-k;for(let V=0;V<te;V++){let se=V*v-W;Z[y]=se*b,Z[g]=ue*m,Z[p]=G,l.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(V/R),u.push(1-ne/P),le+=1}}for(let ne=0;ne<P;ne++)for(let ue=0;ue<R;ue++){let V=d+ue+te*ne,se=d+ue+te*(ne+1),U=d+(ue+1)+te*(ne+1),X=d+(ue+1)+te*ne;c.push(V,se,X),c.push(se,U,X),L+=6}a.addGroup(f,L,S),f+=L,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function Jd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Kd={clone:us,merge:Ot},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ti{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new D,Zl=new me,Jl=new me,Ft=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,Ki=1,ec=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(Ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Ft(Ji,Ki,e,t);r.layers=this.layers,this.add(r);let o=new Ft(Ji,Ki,e,t);o.layers=this.layers,this.add(o);let a=new Ft(Ji,Ki,e,t);a.layers=this.layers,this.add(a);let c=new Ft(Ji,Ki,e,t);c.layers=this.layers,this.add(c);let l=new Ft(Ji,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wr=class extends Gt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dt(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:jn});r.uniforms.tEquirect.value=t;let o=new Be(s,r),a=t.minFilter;return t.minFilter===Nn&&(t.minFilter=_n),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ja=new D,ef=new D,tf=new Xe,Un=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ja.subVectors(n,t).cross(ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tf.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Ei,Mr=new D,ks=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],y=s[10],g=s[11],p=s[12],b=s[13],m=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+o,d+h,g+x,_+b).normalize(),n[3].setComponents(c-o,d-h,g-x,_-b).normalize(),n[4].setComponents(c-a,d-u,g-y,_-m).normalize(),t===zn)n[5].setComponents(c+a,d+u,g+y,_+m).normalize();else if(t===zr)n[5].setComponents(a,u,y,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mr.x=s.normal.x>0?e.max.x:e.min.x,Mr.y=s.normal.y>0?e.max.y:e.min.y,Mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],y=u[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var St=class i extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],x=[],y=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let m=0;m<l;m++){let _=m*u-r;x.push(_,-b,0),y.push(0,0,1),g.push(m/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let m=b+l*p,_=b+l*(p+1),A=b+1+l*(p+1),T=b+1+l*p;f.push(m,_,T),f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hf=`#ifdef USE_AOMAP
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
#endif`,uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zf=`uniform bool receiveShadow;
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
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,dm=`#define DISTANCE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Sm=`#define NORMAL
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
}`,Em=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:sf,alphahash_pars_fragment:rf,alphamap_fragment:af,alphamap_pars_fragment:of,alphatest_fragment:cf,alphatest_pars_fragment:lf,aomap_fragment:hf,aomap_pars_fragment:uf,batching_pars_vertex:df,batching_vertex:ff,begin_vertex:pf,beginnormal_vertex:mf,bsdfs:gf,iridescence_fragment:xf,bumpmap_pars_fragment:_f,clipping_planes_fragment:yf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:Mf,clipping_planes_vertex:bf,color_fragment:wf,color_pars_fragment:Sf,color_pars_vertex:Ef,color_vertex:Tf,common:Af,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:If,displacementmap_vertex:Pf,emissivemap_fragment:Lf,emissivemap_pars_fragment:Df,colorspace_fragment:Uf,colorspace_pars_fragment:Nf,envmap_fragment:zf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Ff,envmap_pars_vertex:kf,envmap_physical_pars_fragment:Jf,envmap_vertex:Bf,fog_vertex:Hf,fog_pars_vertex:Vf,fog_fragment:Gf,fog_pars_fragment:Wf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:qf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:$f,lights_pars_begin:Zf,lights_toon_fragment:Kf,lights_toon_pars_fragment:jf,lights_phong_fragment:Qf,lights_phong_pars_fragment:ep,lights_physical_fragment:tp,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:dp,map_particle_pars_fragment:fp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:_p,morphtarget_pars_vertex:yp,morphtarget_vertex:vp,normal_fragment_begin:Mp,normal_fragment_maps:bp,normal_pars_fragment:wp,normal_pars_vertex:Sp,normal_vertex:Ep,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Dp,project_vertex:Up,dithering_fragment:Np,dithering_pars_fragment:zp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Bp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Vp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:$p,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:em,uv_vertex:tm,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:cm,depth_vert:lm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:dm,equirect_vert:fm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:_m,meshlambert_vert:ym,meshlambert_frag:vm,meshmatcap_vert:Mm,meshmatcap_frag:bm,meshnormal_vert:wm,meshnormal_frag:Sm,meshphong_vert:Em,meshphong_frag:Tm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Dm,shadow_frag:Um,sprite_vert:Nm,sprite_frag:zm},ye={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},xn={basic:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ot([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ot([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ot([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ot([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ot([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ot([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ot([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ot([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Ot([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Ot([ye.lights,ye.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};xn.physical={uniforms:Ot([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var br={r:0,b:0,g:0},xi=new vn,Om=new nt;function Fm(i,e,t,n,s,r,o){let a=new qe(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(b){let m=b.isScene===!0?b.background:null;return m&&m.isTexture&&(m=(b.backgroundBlurriness>0?t:e).get(m)),m}function y(b){let m=!1,_=x(b);_===null?p(a,c):_&&_.isColor&&(p(_,1),m=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,m){let _=x(m);_&&(_.isCubeTexture||_.mapping===ha)?(h===void 0&&(h=new Be(new dt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:us(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xi.copy(m.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(xi)),h.material.toneMapped=Ke.getTransfer(_.colorSpace)!==at,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Be(new St(2,2),new en({name:"BackgroundMaterial",uniforms:us(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,m){b.getRGB(br,Xh(i)),n.buffers.color.setClear(br.r,br.g,br.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(b,m=1){a.set(b),c=m,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:y,addToRenderList:g}}function km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,I,W,k,G){let te=!1,q=u(k,W,I);r!==q&&(r=q,l(r.object)),te=f(v,k,W,G),te&&x(v,k,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,_(v,I,W,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,W){let k=W.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let te=G[I.id];te===void 0&&(te={},G[I.id]=te);let q=te[k];return q===void 0&&(q=d(c()),te[k]=q),q}function d(v){let I=[],W=[],k=[];for(let G=0;G<t;G++)I[G]=0,W[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,I,W,k){let G=r.attributes,te=I.attributes,q=0,le=W.getAttributes();for(let L in le)if(le[L].location>=0){let ne=G[L],ue=te[L];if(ue===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor)),ne===void 0||ne.attribute!==ue||ue&&ne.data!==ue.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function x(v,I,W,k){let G={},te=I.attributes,q=0,le=W.getAttributes();for(let L in le)if(le[L].location>=0){let ne=te[L];ne===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));let ue={};ue.attribute=ne,ne&&ne.data&&(ue.data=ne.data),G[L]=ue,q++}r.attributes=G,r.attributesNum=q,r.index=k}function y(){let v=r.newAttributes;for(let I=0,W=v.length;I<W;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){let W=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;W[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),G[v]!==I&&(i.vertexAttribDivisor(v,I),G[v]=I)}function b(){let v=r.newAttributes,I=r.enabledAttributes;for(let W=0,k=I.length;W<k;W++)I[W]!==v[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function m(v,I,W,k,G,te,q){q===!0?i.vertexAttribIPointer(v,I,W,G,te):i.vertexAttribPointer(v,I,W,k,G,te)}function _(v,I,W,k){y();let G=k.attributes,te=W.getAttributes(),q=I.defaultAttributeValues;for(let le in te){let L=te[le];if(L.location>=0){let Z=G[le];if(Z===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){let ne=Z.normalized,ue=Z.itemSize,V=e.get(Z);if(V===void 0)continue;let se=V.buffer,U=V.type,X=V.bytesPerElement,fe=U===i.INT||U===i.UNSIGNED_INT||Z.gpuType===Fc;if(Z.isInterleavedBufferAttribute){let oe=Z.data,ve=oe.stride,Le=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let ze=0;ze<L.locationSize;ze++)p(L.location+ze,oe.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ze=0;ze<L.locationSize;ze++)g(L.location+ze);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ze=0;ze<L.locationSize;ze++)m(L.location+ze,ue/L.locationSize,U,ne,ve*X,(Le+ue/L.locationSize*ze)*X,fe)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<L.locationSize;oe++)p(L.location+oe,Z.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<L.locationSize;oe++)g(L.location+oe);i.bindBuffer(i.ARRAY_BUFFER,se);for(let oe=0;oe<L.locationSize;oe++)m(L.location+oe,ue/L.locationSize,U,ne,ue*X,ue/L.locationSize*oe*X,fe)}}else if(q!==void 0){let ne=q[le];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(L.location,ne);break;case 3:i.vertexAttrib3fv(L.location,ne);break;case 4:i.vertexAttrib4fv(L.location,ne);break;default:i.vertexAttrib1fv(L.location,ne)}}}}b()}function A(){P();for(let v in n){let I=n[v];for(let W in I){let k=I[W];for(let G in k)h(k[G].object),delete k[G];delete I[W]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let W in I){let k=I[W];for(let G in k)h(k[G].object),delete k[G];delete I[W]}delete n[v.id]}function R(v){for(let I in n){let W=n[I];if(W[v.id]===void 0)continue;let k=W[v.id];for(let G in k)h(k[G].object),delete k[G];delete W[v.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Bm(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y]*d[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===Ys&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,m=b*4,_=p.clippingState||null;c.value=_,_=h(x,d,m,f);for(let A=0;A!==m;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=c.value,x!==!0||g===null){let p=f+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,_=f;m!==y;++m,_+=4)o.copy(u[m]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Gm(i){let e=new WeakMap;function t(o,a){return a===yo?o.mapping=os:a===vo&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yo||a===vo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},es=4,Kl=[.125,.215,.35,.446,.526,.582],bi=20,Qa=new Xr,jl=new qe,eo=null,to=0,no=0,io=!1,yi=(1+Math.sqrt(5))/2,ji=1/yi,Ql=[new D(-yi,ji,0),new D(yi,ji,0),new D(-ji,0,yi),new D(ji,0,yi),new D(0,yi,-ji),new D(0,yi,ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],qr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eo,to,no),this._renderer.xr.enabled=io,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eo=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),io=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ys,format:hn,colorSpace:fs,depthBuffer:!1},s=eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(r)),this._blurMaterial=Xm(r,e,t)}return s}_compileMaterial(e){let t=new Be(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,s){let a=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(jl),h.toneMapping=ei,h.autoClear=!1;let f=new Ct({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),x=new Be(new dt,f),y=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,y=!0):(f.color.copy(jl),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let m=this._cubeSize;wr(s,b*m,p>2?m:0,m,m),h.setRenderTarget(s),y&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===os||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ql[(s-r-1)%Ql.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Be(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bi-1),y=r/x,g=isFinite(r)?1+Math.floor(h*y):bi;g>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);let p=[],b=0;for(let R=0;R<bi;++R){let P=R/y,S=Math.exp(-P*P/2);p.push(S),R===0?b+=S:R<g&&(b+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:m}=this;d.dTheta.value=x,d.mipInt.value=m-n;let _=this._sizeLods[s],A=3*_*(s>m-es?s-m+es:0),T=4*(this._cubeSize-_);wr(t,A,T,3*_,2*_),c.setRenderTarget(t),c.render(u,Qa)}};function Wm(i){let e=[],t=[],n=[],s=i,r=i-es+1+Kl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-es?c=Kl[o-i+es-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,y=3,g=2,p=1,b=new Float32Array(y*x*f),m=new Float32Array(g*x*f),_=new Float32Array(p*x*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,P=T>2?0:-1,S=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(S,y*x*T),m.set(d,g*x*T);let v=[T,T,T,T,T,T];_.set(v,p*x*T)}let A=new Qt;A.setAttribute("position",new Zt(b,y)),A.setAttribute("uv",new Zt(m,g)),A.setAttribute("faceIndex",new Zt(_,p)),e.push(A),s>es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eh(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xm(i,e,t){let n=new Float32Array(bi),s=new D(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function th(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function nh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function qm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===yo||c===vo,h=c===os||c===cs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new qr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new qr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ym(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let g=0,p=y.length;g<p;g++)e.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let y=f[x];for(let g=0,p=y.length;g<p;g++)e.update(y[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let m=0,_=b.length;m<_;m+=3){let A=b[m+0],T=b[m+1],R=b[m+2];d.push(A,T,T,R,R,A)}}else if(x!==void 0){let b=x.array;y=x.version;for(let m=0,_=b.length/3-1;m<_;m+=3){let A=m+0,T=m+1,R=m+2;d.push(A,T,T,R,R,A)}}else return;let g=new(Gh(d)?Vr:Hr)(d,1);g.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zm(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),t.update(f,n,x))}function h(d,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let g=0;for(let p=0;p<x;p++)g+=f[p];t.update(g,n,1)}function u(d,f,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,x);let p=0;for(let b=0;b<x;b++)p+=f[b]*y[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],m=0;f===!0&&(m=1),x===!0&&(m=2),y===!0&&(m=3);let _=a.attributes.position.count*m,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*u),R=new kr(T,_,A,u);R.type=yn,R.needsUpdate=!0;let P=m*4;for(let v=0;v<u;v++){let I=g[v],W=p[v],k=b[v],G=_*A*4*v;for(let te=0;te<I.count;te++){let q=te*P;f===!0&&(s.fromBufferAttribute(I,te),T[G+q+0]=s.x,T[G+q+1]=s.y,T[G+q+2]=s.z,T[G+q+3]=0),x===!0&&(s.fromBufferAttribute(W,te),T[G+q+4]=s.x,T[G+q+5]=s.y,T[G+q+6]=s.z,T[G+q+7]=0),y===!0&&(s.fromBufferAttribute(k,te),T[G+q+8]=s.x,T[G+q+9]=s.y,T[G+q+10]=s.z,T[G+q+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new me(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Yr=class extends Gt{constructor(e,t,n,s,r,o,a,c,l,h=ns){if(h!==ns&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Si),n===void 0&&h===hs&&(n=ls),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yh=new Gt,ih=new Yr(1,1),$h=new kr,Zh=new jo,Jh=new Wr,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),ch=new Float32Array(4);function ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Tt(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Tt(t,n)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),Tt(t,n)}}function ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=Vh,r=ih):r=Yh,t.setTexture2D(e||r,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zh,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jh,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$h,s)}function _g(i){switch(i){case 5126:return Qm;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return hg;case 36294:return ug;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,e){i.uniform1fv(this.addr,e)}function vg(i,e){let t=ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Mg(i,e){let t=ms(e,this.size,3);i.uniform3fv(this.addr,t)}function bg(i,e){let t=ms(e,this.size,4);i.uniform4fv(this.addr,t)}function wg(i,e){let t=ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sg(i,e){let t=ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Eg(i,e){let t=ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tg(i,e){i.uniform1iv(this.addr,e)}function Ag(i,e){i.uniform2iv(this.addr,e)}function Rg(i,e){i.uniform3iv(this.addr,e)}function Cg(i,e){i.uniform4iv(this.addr,e)}function Ig(i,e){i.uniform1uiv(this.addr,e)}function Pg(i,e){i.uniform2uiv(this.addr,e)}function Lg(i,e){i.uniform3uiv(this.addr,e)}function Dg(i,e){i.uniform4uiv(this.addr,e)}function Ug(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yh,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zh,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Jh,r[o])}function Og(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$h,r[o])}function Fg(i){switch(i){case 5126:return yg;case 35664:return vg;case 35665:return Mg;case 35666:return bg;case 35674:return wg;case 35675:return Sg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Og}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_g(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fg(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},so=/(\w+)(\])?(\[|\.)?/g;function lh(i,e){i.seq.push(e),i.map[e.id]=e}function kg(i,e,t){let n=i.name,s=n.length;for(so.lastIndex=0;;){let r=so.exec(n),o=so.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lh(t,l===void 0?new nc(a,i,e):new ic(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sc(a),lh(t,u)),t=u}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);kg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bg=37297,Hg=0;function Vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var uh=new Xe;function Gg(i){Ke._getMatrix(uh,Ke.workingColorSpace,i);let e=`mat3( ${uh.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vg(i.getShaderSource(e),o)}else return s}function Wg(i,e){let t=Gg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xg(i,e){let t;switch(e){case gd:t="Linear";break;case xd:t="Reinhard";break;case _d:t="Cineon";break;case Oc:t="ACESFilmic";break;case vd:t="AgX";break;case Md:t="Neutral";break;case yd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sr=new D;function qg(){Ke.getLuminanceCoefficients(Sr);let i=Sr.x.toFixed(4),e=Sr.y.toFixed(4),t=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function $g(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ls(i){return i!==""}function fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(Jg,jg)}var Kg=new Map;function jg(i,e){let t=$e[e];if(t===void 0){let n=Kg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(Qg,e0)}function e0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function t0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case cs:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function s0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function r0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=t0(t),l=n0(t),h=i0(t),u=s0(t),d=r0(t),f=Yg(t),x=$g(r),y=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ls).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(g=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==ei?Xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=rc(o),o=fh(o,t),o=ph(o,t),a=rc(a),a=fh(a,t),a=ph(a,t),o=mh(o),a=mh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let m=b+g+o,_=b+p+a,A=hh(s,s.VERTEX_SHADER,m),T=hh(s,s.FRAGMENT_SHADER,_);s.attachShader(y,A),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(I){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(y).trim(),k=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(T).trim(),te=!0,q=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,T);else{let le=dh(s,A,"vertex"),L=dh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+le+`
`+L)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||G==="")&&(q=!1);q&&(I.diagnostics={runnable:te,programLog:W,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(A),s.deleteShader(T),P=new ss(s,y),S=Zg(s,y)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,Bg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=T,this}var o0=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}};function c0(i,e,t,n,s,r,o){let a=new Br,c=new ac,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,v,I,W,k){let G=W.fog,te=k.geometry,q=S.isMeshStandardMaterial?W.environment:null,le=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),L=le&&le.mapping===ha?le.image.height:null,Z=x[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ne=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ue=ne!==void 0?ne.length:0,V=0;te.morphAttributes.position!==void 0&&(V=1),te.morphAttributes.normal!==void 0&&(V=2),te.morphAttributes.color!==void 0&&(V=3);let se,U,X,fe;if(Z){let rt=xn[Z];se=rt.vertexShader,U=rt.fragmentShader}else se=S.vertexShader,U=S.fragmentShader,c.update(S),X=c.getVertexShaderID(S),fe=c.getFragmentShaderID(S);let oe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Le=k.isInstancedMesh===!0,ze=k.isBatchedMesh===!0,Oe=!!S.map,ee=!!S.matcap,ce=!!le,C=!!S.aoMap,Se=!!S.lightMap,ae=!!S.bumpMap,ge=!!S.normalMap,pe=!!S.displacementMap,H=!!S.emissiveMap,J=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,B=S.clearcoat>0,j=S.dispersion>0,re=S.iridescence>0,Q=S.sheen>0,Re=S.transmission>0,_e=M&&!!S.anisotropyMap,xe=B&&!!S.clearcoatMap,Ze=B&&!!S.clearcoatNormalMap,he=B&&!!S.clearcoatRoughnessMap,Te=re&&!!S.iridescenceMap,ke=re&&!!S.iridescenceThicknessMap,He=Q&&!!S.sheenColorMap,Ae=Q&&!!S.sheenRoughnessMap,Je=!!S.specularMap,Ye=!!S.specularColorMap,ot=!!S.specularIntensityMap,N=Re&&!!S.transmissionMap,Me=Re&&!!S.thicknessMap,K=!!S.gradientMap,ie=!!S.alphaMap,Ee=S.alphaTest>0,be=!!S.alphaHash,Ge=!!S.extensions,yt=ei;S.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Lt={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:U,defines:S.defines,customVertexShaderID:X,customFragmentShaderID:fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ze,batchingColor:ze&&k._colorsTexture!==null,instancing:Le,instancingColor:Le&&k.instanceColor!==null,instancingMorph:Le&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:fs,alphaToCoverage:!!S.alphaToCoverage,map:Oe,matcap:ee,envMap:ce,envMapMode:ce&&le.mapping,envMapCubeUVHeight:L,aoMap:C,lightMap:Se,bumpMap:ae,normalMap:ge,displacementMap:d&&pe,emissiveMap:H,normalMapObjectSpace:ge&&S.normalMapType===Ed,normalMapTangentSpace:ge&&S.normalMapType===Hh,metalnessMap:J,roughnessMap:w,anisotropy:M,anisotropyMap:_e,clearcoat:B,clearcoatMap:xe,clearcoatNormalMap:Ze,clearcoatRoughnessMap:he,dispersion:j,iridescence:re,iridescenceMap:Te,iridescenceThicknessMap:ke,sheen:Q,sheenColorMap:He,sheenRoughnessMap:Ae,specularMap:Je,specularColorMap:Ye,specularIntensityMap:ot,transmission:Re,transmissionMap:N,thicknessMap:Me,gradientMap:K,opaque:S.transparent===!1&&S.blending===Qn&&S.alphaToCoverage===!1,alphaMap:ie,alphaTest:Ee,alphaHash:be,combine:S.combine,mapUv:Oe&&y(S.map.channel),aoMapUv:C&&y(S.aoMap.channel),lightMapUv:Se&&y(S.lightMap.channel),bumpMapUv:ae&&y(S.bumpMap.channel),normalMapUv:ge&&y(S.normalMap.channel),displacementMapUv:pe&&y(S.displacementMap.channel),emissiveMapUv:H&&y(S.emissiveMap.channel),metalnessMapUv:J&&y(S.metalnessMap.channel),roughnessMapUv:w&&y(S.roughnessMap.channel),anisotropyMapUv:_e&&y(S.anisotropyMap.channel),clearcoatMapUv:xe&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:He&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&y(S.sheenRoughnessMap.channel),specularMapUv:Je&&y(S.specularMap.channel),specularColorMapUv:Ye&&y(S.specularColorMap.channel),specularIntensityMapUv:ot&&y(S.specularIntensityMap.channel),transmissionMapUv:N&&y(S.transmissionMap.channel),thicknessMapUv:Me&&y(S.thicknessMap.channel),alphaMapUv:ie&&y(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(ge||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!te.attributes.uv&&(Oe||ie),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:k.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:V,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Oe&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===Vt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(v,S),m(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function b(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function m(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let v=x[S.type],I;if(v){let W=xn[v];I=Kd.clone(W.uniforms)}else I=S.uniforms;return I}function A(S,v){let I;for(let W=0,k=h.length;W<k;W++){let G=h[W];if(G.cacheKey===v){I=G,++I.usedTimes;break}}return I===void 0&&(I=new a0(i,v,S,r),h.push(I)),I}function T(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function l0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _h(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,x,y,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:y,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=y,p.group=g),e++,p}function a(u,d,f,x,y,g){let p=o(u,d,f,x,y,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,x,y,g){let p=o(u,d,f,x,y,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||h0),n.length>1&&n.sort(d||xh),s.length>1&&s.sort(d||xh)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function u0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _h,i.set(n,[o])):s>=r.length?(o=new _h,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function d0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function f0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var p0=0;function m0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g0(i){let e=new d0,t=f0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new nt,o=new nt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,x=0,y=0,g=0,p=0,b=0,m=0,_=0,A=0,T=0,R=0;l.sort(m0);for(let S=0,v=l.length;S<v;S++){let I=l[S],W=I.color,k=I.intensity,G=I.distance,te=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*k,u+=W.g*k,d+=W.b*k;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],k);R++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let le=I.shadow,L=t.get(I);L.shadowIntensity=le.intensity,L.shadowBias=le.bias,L.shadowNormalBias=le.normalBias,L.shadowRadius=le.radius,L.shadowMapSize=le.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=te,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=q,f++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(W).multiplyScalar(k),q.distance=G,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[y]=q;let le=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,le.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[y]=le.matrix,I.castShadow){let L=t.get(I);L.shadowIntensity=le.intensity,L.shadowBias=le.bias,L.shadowNormalBias=le.normalBias,L.shadowRadius=le.radius,L.shadowMapSize=le.mapSize,n.spotShadow[y]=L,n.spotShadowMap[y]=te,_++}y++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(W).multiplyScalar(k),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=q,g++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let le=I.shadow,L=t.get(I);L.shadowIntensity=le.intensity,L.shadowBias=le.bias,L.shadowNormalBias=le.normalBias,L.shadowRadius=le.radius,L.shadowMapSize=le.mapSize,L.shadowCameraNear=le.camera.near,L.shadowCameraFar=le.camera.far,n.pointShadow[x]=L,n.pointShadowMap[x]=te,n.pointShadowMatrix[x]=I.shadow.matrix,m++}n.point[x]=q,x++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(k),q.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=q,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==x||P.spotLength!==y||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==m||P.numSpotShadows!==_||P.numSpotMaps!==A||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=f,P.pointLength=x,P.spotLength=y,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=m,P.numSpotShadows=_,P.numSpotMaps=A,P.numLightProbes=R,n.version=p0++)}function c(l,h){let u=0,d=0,f=0,x=0,y=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let m=l[p];if(m.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(m.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(m.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(m.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(m.width*.5,0,0),_.halfHeight.set(0,m.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(m.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(g),d++}else if(m.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function yh(i){let e=new g0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yh(i),e.set(s,[a])):r>=o.length?(a=new yh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var cc=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y0=`uniform sampler2D shadow_pass;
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
}`;function v0(i,e,t){let n=new ks,s=new me,r=new me,o=new vt,a=new cc({depthPacking:Sd}),c=new lc,l={},h=t.maxTextureSize,u={[ti]:Vt,[Vt]:ti,[ln]:ln},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:_0,fragmentShader:y0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Qt;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Be(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(T,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(jn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=p!==Dn&&this.type===Dn,G=p===Dn&&this.type!==Dn;for(let te=0,q=T.length;te<q;te++){let le=T[te],L=le.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Z=L.getFrameExtents();if(s.multiply(Z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,L.mapSize.y=r.y)),L.map===null||k===!0||G===!0){let ue=this.type!==Dn?{minFilter:$t,magFilter:$t}:{};L.map!==null&&L.map.dispose(),L.map=new kn(s.x,s.y,ue),L.map.texture.name=le.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let ne=L.getViewportCount();for(let ue=0;ue<ne;ue++){let V=L.getViewport(ue);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),W.viewport(o),L.updateMatrices(le,ue),n=L.getFrustum(),_(R,P,L.camera,le,this.type)}L.isPointLightShadow!==!0&&this.type===Dn&&b(L,P),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,v,I)};function b(T,R){let P=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,f,y,null)}function m(T,R,P,S){let v=null,I=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)v=I;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let W=v.uuid,k=R.uuid,G=l[W];G===void 0&&(G={},l[W]=G);let te=G[k];te===void 0&&(te=v.clone(),G[k]=te,R.addEventListener("dispose",A)),v=te}if(v.visible=R.visible,v.wireframe=R.wireframe,S===Dn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let W=i.properties.get(v);W.light=P}return v}function _(T,R,P,S,v){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let k=e.update(T),G=T.material;if(Array.isArray(G)){let te=k.groups;for(let q=0,le=te.length;q<le;q++){let L=te[q],Z=G[L.materialIndex];if(Z&&Z.visible){let ne=m(T,Z,S,v);T.onBeforeShadow(i,T,R,P,k,ne,L),i.renderBufferDirect(P,null,k,ne,T,L),T.onAfterShadow(i,T,R,P,k,ne,L)}}}else if(G.visible){let te=m(T,G,S,v);T.onBeforeShadow(i,T,R,P,k,te,null),i.renderBufferDirect(P,null,k,te,T,null),T.onAfterShadow(i,T,R,P,k,te,null)}}let W=T.children;for(let k=0,G=W.length;k<G;k++)_(W[k],R,P,S,v)}function A(T){T.target.removeEventListener("dispose",A);for(let P in l){let S=l[P],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var M0={[uo]:fo,[po]:xo,[mo]:_o,[as]:go,[fo]:uo,[xo]:po,[_o]:mo,[go]:as};function b0(i,e){function t(){let N=!1,Me=new vt,K=null,ie=new vt(0,0,0,0);return{setMask:function(Ee){K!==Ee&&!N&&(i.colorMask(Ee,Ee,Ee,Ee),K=Ee)},setLocked:function(Ee){N=Ee},setClear:function(Ee,be,Ge,yt,Lt){Lt===!0&&(Ee*=yt,be*=yt,Ge*=yt),Me.set(Ee,be,Ge,yt),ie.equals(Me)===!1&&(i.clearColor(Ee,be,Ge,yt),ie.copy(Me))},reset:function(){N=!1,K=null,ie.set(-1,0,0,0)}}}function n(){let N=!1,Me=!1,K=null,ie=null,Ee=null;return{setReversed:function(be){if(Me!==be){let Ge=e.get("EXT_clip_control");Me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let yt=Ee;Ee=null,this.setClear(yt)}Me=be},getReversed:function(){return Me},setTest:function(be){be?oe(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(be){K!==be&&!N&&(i.depthMask(be),K=be)},setFunc:function(be){if(Me&&(be=M0[be]),ie!==be){switch(be){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=be}},setLocked:function(be){N=be},setClear:function(be){Ee!==be&&(Me&&(be=1-be),i.clearDepth(be),Ee=be)},reset:function(){N=!1,K=null,ie=null,Ee=null,Me=!1}}}function s(){let N=!1,Me=null,K=null,ie=null,Ee=null,be=null,Ge=null,yt=null,Lt=null;return{setTest:function(rt){N||(rt?oe(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(rt){Me!==rt&&!N&&(i.stencilMask(rt),Me=rt)},setFunc:function(rt,sn,Tn){(K!==rt||ie!==sn||Ee!==Tn)&&(i.stencilFunc(rt,sn,Tn),K=rt,ie=sn,Ee=Tn)},setOp:function(rt,sn,Tn){(be!==rt||Ge!==sn||yt!==Tn)&&(i.stencilOp(rt,sn,Tn),be=rt,Ge=sn,yt=Tn)},setLocked:function(rt){N=rt},setClear:function(rt){Lt!==rt&&(i.clearStencil(rt),Lt=rt)},reset:function(){N=!1,Me=null,K=null,ie=null,Ee=null,be=null,Ge=null,yt=null,Lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,y=!1,g=null,p=null,b=null,m=null,_=null,A=null,T=null,R=new qe(0,0,0),P=0,S=!1,v=null,I=null,W=null,k=null,G=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,le=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(L)[1]),q=le>=1):L.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),q=le>=2);let Z=null,ne={},ue=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),se=new vt().fromArray(ue),U=new vt().fromArray(V);function X(N,Me,K,ie){let Ee=new Uint8Array(4),be=i.createTexture();i.bindTexture(N,be),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<K;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Me+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return be}let fe={};fe[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(as),ae(!1),ge(bl),oe(i.CULL_FACE),C(jn);function oe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ve(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Le(N,Me){return u[N]!==Me?(i.bindFramebuffer(N,Me),u[N]=Me,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function ze(N,Me){let K=f,ie=!1;if(N){K=d.get(Me),K===void 0&&(K=[],d.set(Me,K));let Ee=N.textures;if(K.length!==Ee.length||K[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ge=Ee.length;be<Ge;be++)K[be]=i.COLOR_ATTACHMENT0+be;K.length=Ee.length,ie=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ie=!0);ie&&i.drawBuffers(K)}function Oe(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let ee={[vi]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};ee[Qu]=i.MIN,ee[ed]=i.MAX;let ce={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,Me,K,ie,Ee,be,Ge,yt,Lt,rt){if(N===jn){y===!0&&(ve(i.BLEND),y=!1);return}if(y===!1&&(oe(i.BLEND),y=!0),N!==Ju){if(N!==g||rt!==S){if((p!==vi||_!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,_=vi),rt)switch(N){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,m=null,A=null,T=null,R.set(0,0,0),P=0,g=N,S=rt}return}Ee=Ee||Me,be=be||K,Ge=Ge||ie,(Me!==p||Ee!==_)&&(i.blendEquationSeparate(ee[Me],ee[Ee]),p=Me,_=Ee),(K!==b||ie!==m||be!==A||Ge!==T)&&(i.blendFuncSeparate(ce[K],ce[ie],ce[be],ce[Ge]),b=K,m=ie,A=be,T=Ge),(yt.equals(R)===!1||Lt!==P)&&(i.blendColor(yt.r,yt.g,yt.b,Lt),R.copy(yt),P=Lt),g=N,S=!1}function Se(N,Me){N.side===ln?ve(i.CULL_FACE):oe(i.CULL_FACE);let K=N.side===Vt;Me&&(K=!K),ae(K),N.blending===Qn&&N.transparent===!1?C(jn):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ie=N.stencilWrite;a.setTest(ie),ie&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),H(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function ge(N){N!==$u?(oe(i.CULL_FACE),N!==I&&(N===bl?i.cullFace(i.BACK):N===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),I=N}function pe(N){N!==W&&(q&&i.lineWidth(N),W=N)}function H(N,Me,K){N?(oe(i.POLYGON_OFFSET_FILL),(k!==Me||G!==K)&&(i.polygonOffset(Me,K),k=Me,G=K)):ve(i.POLYGON_OFFSET_FILL)}function J(N){N?oe(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function w(N){N===void 0&&(N=i.TEXTURE0+te-1),Z!==N&&(i.activeTexture(N),Z=N)}function M(N,Me,K){K===void 0&&(Z===null?K=i.TEXTURE0+te-1:K=Z);let ie=ne[K];ie===void 0&&(ie={type:void 0,texture:void 0},ne[K]=ie),(ie.type!==N||ie.texture!==Me)&&(Z!==K&&(i.activeTexture(K),Z=K),i.bindTexture(N,Me||fe[N]),ie.type=N,ie.texture=Me)}function B(){let N=ne[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function He(N){se.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function Ae(N){U.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),U.copy(N))}function Je(N,Me){let K=l.get(Me);K===void 0&&(K=new WeakMap,l.set(Me,K));let ie=K.get(N);ie===void 0&&(ie=i.getUniformBlockIndex(Me,N.name),K.set(N,ie))}function Ye(N,Me){let ie=l.get(Me).get(N);c.get(Me)!==ie&&(i.uniformBlockBinding(Me,ie,N.__bindingPointIndex),c.set(Me,ie))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,ne={},u={},d=new WeakMap,f=[],x=null,y=!1,g=null,p=null,b=null,m=null,_=null,A=null,T=null,R=new qe(0,0,0),P=0,S=!1,v=null,I=null,W=null,k=null,G=null,se.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ve,bindFramebuffer:Le,drawBuffers:ze,useProgram:Oe,setBlending:C,setMaterial:Se,setFlipSided:ae,setCullFace:ge,setLineWidth:pe,setPolygonOffset:H,setScissorTest:J,activeTexture:w,bindTexture:M,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:re,texImage2D:Te,texImage3D:ke,updateUBOMapping:Je,uniformBlockBinding:Ye,texStorage2D:Ze,texStorage3D:he,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:_e,compressedTexSubImage3D:xe,scissor:He,viewport:Ae,reset:ot}}function vh(i,e,t,n){let s=w0(n);switch(t){case Nh:return i*e;case Oh:return i*e;case Fh:return i*e*2;case Hc:return i*e/s.components*s.byteLength;case Vc:return i*e/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case Gc:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case Wc:return i*e*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case bo:case So:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ur:case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bh:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(i){switch(i){case Fn:case Lh:return{byteLength:1,components:1};case Fs:case Dh:case Ys:return{byteLength:2,components:1};case kc:case Bc:return{byteLength:2,components:4};case Si:case Fc:case yn:return{byteLength:4,components:1};case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function S0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,M){return f?new OffscreenCanvas(w,M):Or("canvas")}function y(w,M,B){let j=1,re=J(w);if((re.width>B||re.height>B)&&(j=B/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Q=Math.floor(j*re.width),Re=Math.floor(j*re.height);u===void 0&&(u=x(Q,Re));let _e=M?x(Q,Re):u;return _e.width=Q,_e.height=Re,_e.getContext("2d").drawImage(w,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+Re+")."),_e}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function m(w,M,B,j,re=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===i.RED&&(B===i.FLOAT&&(Q=i.R32F),B===i.HALF_FLOAT&&(Q=i.R16F),B===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.R8UI),B===i.UNSIGNED_SHORT&&(Q=i.R16UI),B===i.UNSIGNED_INT&&(Q=i.R32UI),B===i.BYTE&&(Q=i.R8I),B===i.SHORT&&(Q=i.R16I),B===i.INT&&(Q=i.R32I)),M===i.RG&&(B===i.FLOAT&&(Q=i.RG32F),B===i.HALF_FLOAT&&(Q=i.RG16F),B===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RG8UI),B===i.UNSIGNED_SHORT&&(Q=i.RG16UI),B===i.UNSIGNED_INT&&(Q=i.RG32UI),B===i.BYTE&&(Q=i.RG8I),B===i.SHORT&&(Q=i.RG16I),B===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),B===i.UNSIGNED_INT&&(Q=i.RGB32UI),B===i.BYTE&&(Q=i.RGB8I),B===i.SHORT&&(Q=i.RGB16I),B===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),B===i.UNSIGNED_INT&&(Q=i.RGBA32UI),B===i.BYTE&&(Q=i.RGBA8I),B===i.SHORT&&(Q=i.RGBA16I),B===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){let Re=re?ua:Ke.getTransfer(j);B===i.FLOAT&&(Q=i.RGBA32F),B===i.HALF_FLOAT&&(Q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Q=Re===at?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(w,M){let B;return w?M===null||M===Si||M===ls?B=i.DEPTH24_STENCIL8:M===yn?B=i.DEPTH32F_STENCIL8:M===Fs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Si||M===ls?B=i.DEPTH_COMPONENT24:M===yn?B=i.DEPTH_COMPONENT32F:M===Fs&&(B=i.DEPTH_COMPONENT16),B}function A(w,M){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==$t&&w.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){let M=w.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function R(w){let M=w.target;M.removeEventListener("dispose",R),v(M)}function P(w){let M=n.get(w);if(M.__webglInit===void 0)return;let B=w.source,j=d.get(B);if(j){let re=j[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(w),Object.keys(j).length===0&&d.delete(B)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let B=w.source,j=d.get(B);delete j[M.__cacheKey],o.memory.textures--}function v(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let re=0;re<M.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[j][re]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=w.textures;for(let j=0,re=B.length;j<re;j++){let Q=n.get(B[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(B[j])}n.remove(w)}let I=0;function W(){I=0}function k(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function G(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function te(w,M){let B=n.get(w);if(w.isVideoTexture&&pe(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){let j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(B,w,M);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+M)}function q(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){U(B,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+M)}function le(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){U(B,w,M);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+M)}function L(w,M){let B=n.get(w);if(w.version>0&&B.__version!==w.version){X(B,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+M)}let Z={[Os]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},ne={[$t]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},ue={[Td]:i.NEVER,[Ld]:i.ALWAYS,[Ad]:i.LESS,[Vh]:i.LEQUAL,[Rd]:i.EQUAL,[Pd]:i.GEQUAL,[Cd]:i.GREATER,[Id]:i.NOTEQUAL};function V(w,M){if(M.type===yn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===Ca||M.magFilter===sr||M.magFilter===Nn||M.minFilter===_n||M.minFilter===Ca||M.minFilter===sr||M.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Z[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ne[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$t||M.minFilter!==sr&&M.minFilter!==Nn||M.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(w,M){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",T));let j=M.source,re=d.get(j);re===void 0&&(re={},d.set(j,re));let Q=G(M);if(Q!==w.__cacheKey){re[Q]===void 0&&(re[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),re[Q].usedTimes++;let Re=re[w.__cacheKey];Re!==void 0&&(re[w.__cacheKey].usedTimes--,Re.usedTimes===0&&S(M)),w.__cacheKey=Q,w.__webglTexture=re[Q].texture}return B}function U(w,M,B){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let re=se(w,M),Q=M.source;t.bindTexture(j,w.__webglTexture,i.TEXTURE0+B);let Re=n.get(Q);if(Q.version!==Re.__version||re===!0){t.activeTexture(i.TEXTURE0+B);let _e=Ke.getPrimaries(Ke.workingColorSpace),xe=M.colorSpace===Kn?null:Ke.getPrimaries(M.colorSpace),Ze=M.colorSpace===Kn||_e===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let he=y(M.image,!1,s.maxTextureSize);he=H(M,he);let Te=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),He=m(M.internalFormat,Te,ke,M.colorSpace,M.isVideoTexture);V(j,M);let Ae,Je=M.mipmaps,Ye=M.isVideoTexture!==!0,ot=Re.__version===void 0||re===!0,N=Q.dataReady,Me=A(M,he);if(M.isDepthTexture)He=_(M.format===hs,M.type),ot&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,He,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Te,ke,null));else if(M.isDataTexture)if(Je.length>0){Ye&&ot&&t.texStorage2D(i.TEXTURE_2D,Me,He,Je[0].width,Je[0].height);for(let K=0,ie=Je.length;K<ie;K++)Ae=Je[K],Ye?N&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,K,He,Ae.width,Ae.height,0,Te,ke,Ae.data);M.generateMipmaps=!1}else Ye?(ot&&t.texStorage2D(i.TEXTURE_2D,Me,He,he.width,he.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,Te,ke,he.data)):t.texImage2D(i.TEXTURE_2D,0,He,he.width,he.height,0,Te,ke,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ye&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,He,Je[0].width,Je[0].height,he.depth);for(let K=0,ie=Je.length;K<ie;K++)if(Ae=Je[K],M.format!==hn)if(Te!==null)if(Ye){if(N)if(M.layerUpdates.size>0){let Ee=vh(Ae.width,Ae.height,M.format,M.type);for(let be of M.layerUpdates){let Ge=Ae.data.subarray(be*Ee/Ae.data.BYTES_PER_ELEMENT,(be+1)*Ee/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,be,Ae.width,Ae.height,1,Te,Ge)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ae.width,Ae.height,he.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,He,Ae.width,Ae.height,he.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ae.width,Ae.height,he.depth,Te,ke,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,He,Ae.width,Ae.height,he.depth,0,Te,ke,Ae.data)}else{Ye&&ot&&t.texStorage2D(i.TEXTURE_2D,Me,He,Je[0].width,Je[0].height);for(let K=0,ie=Je.length;K<ie;K++)Ae=Je[K],M.format!==hn?Te!==null?Ye?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,K,He,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ae.width,Ae.height,Te,ke,Ae.data):t.texImage2D(i.TEXTURE_2D,K,He,Ae.width,Ae.height,0,Te,ke,Ae.data)}else if(M.isDataArrayTexture)if(Ye){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,He,he.width,he.height,he.depth),N)if(M.layerUpdates.size>0){let K=vh(he.width,he.height,M.format,M.type);for(let ie of M.layerUpdates){let Ee=he.data.subarray(ie*K/he.data.BYTES_PER_ELEMENT,(ie+1)*K/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,he.width,he.height,1,Te,ke,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,ke,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,he.width,he.height,he.depth,0,Te,ke,he.data);else if(M.isData3DTexture)Ye?(ot&&t.texStorage3D(i.TEXTURE_3D,Me,He,he.width,he.height,he.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,ke,he.data)):t.texImage3D(i.TEXTURE_3D,0,He,he.width,he.height,he.depth,0,Te,ke,he.data);else if(M.isFramebufferTexture){if(ot)if(Ye)t.texStorage2D(i.TEXTURE_2D,Me,He,he.width,he.height);else{let K=he.width,ie=he.height;for(let Ee=0;Ee<Me;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,He,K,ie,0,Te,ke,null),K>>=1,ie>>=1}}else if(Je.length>0){if(Ye&&ot){let K=J(Je[0]);t.texStorage2D(i.TEXTURE_2D,Me,He,K.width,K.height)}for(let K=0,ie=Je.length;K<ie;K++)Ae=Je[K],Ye?N&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Te,ke,Ae):t.texImage2D(i.TEXTURE_2D,K,He,Te,ke,Ae);M.generateMipmaps=!1}else if(Ye){if(ot){let K=J(he);t.texStorage2D(i.TEXTURE_2D,Me,He,K.width,K.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ke,he)}else t.texImage2D(i.TEXTURE_2D,0,He,Te,ke,he);g(M)&&p(j),Re.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function X(w,M,B){if(M.image.length!==6)return;let j=se(w,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let Q=n.get(re);if(re.version!==Q.__version||j===!0){t.activeTexture(i.TEXTURE0+B);let Re=Ke.getPrimaries(Ke.workingColorSpace),_e=M.colorSpace===Kn?null:Ke.getPrimaries(M.colorSpace),xe=M.colorSpace===Kn||Re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ze=M.isCompressedTexture||M.image[0].isCompressedTexture,he=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let ie=0;ie<6;ie++)!Ze&&!he?Te[ie]=y(M.image[ie],!0,s.maxCubemapSize):Te[ie]=he?M.image[ie].image:M.image[ie],Te[ie]=H(M,Te[ie]);let ke=Te[0],He=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),Je=m(M.internalFormat,He,Ae,M.colorSpace),Ye=M.isVideoTexture!==!0,ot=Q.__version===void 0||j===!0,N=re.dataReady,Me=A(M,ke);V(i.TEXTURE_CUBE_MAP,M);let K;if(Ze){Ye&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Je,ke.width,ke.height);for(let ie=0;ie<6;ie++){K=Te[ie].mipmaps;for(let Ee=0;Ee<K.length;Ee++){let be=K[Ee];M.format!==hn?He!==null?Ye?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,be.width,be.height,He,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,Je,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,0,0,be.width,be.height,He,Ae,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee,Je,be.width,be.height,0,He,Ae,be.data)}}}else{if(K=M.mipmaps,Ye&&ot){K.length>0&&Me++;let ie=J(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Je,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(he){Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te[ie].width,Te[ie].height,He,Ae,Te[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Je,Te[ie].width,Te[ie].height,0,He,Ae,Te[ie].data);for(let Ee=0;Ee<K.length;Ee++){let Ge=K[Ee].image[ie].image;Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,Ge.width,Ge.height,He,Ae,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,Je,Ge.width,Ge.height,0,He,Ae,Ge.data)}}else{Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,He,Ae,Te[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Je,He,Ae,Te[ie]);for(let Ee=0;Ee<K.length;Ee++){let be=K[Ee];Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,0,0,He,Ae,be.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee+1,Je,He,Ae,be.image[ie])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),Q.__version=re.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function fe(w,M,B,j,re,Q){let Re=r.convert(B.format,B.colorSpace),_e=r.convert(B.type),xe=m(B.internalFormat,Re,_e,B.colorSpace),Ze=n.get(M),he=n.get(B);if(he.__renderTarget=M,!Ze.__hasExternalTextures){let Te=Math.max(1,M.width>>Q),ke=Math.max(1,M.height>>Q);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Q,xe,Te,ke,M.depth,0,Re,_e,null):t.texImage2D(re,Q,xe,Te,ke,0,Re,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,re,he.__webglTexture,0,ae(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,re,he.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(w,M,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let j=M.depthTexture,re=j&&j.isDepthTexture?j.type:null,Q=_(M.stencilBuffer,re),Re=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ae(M);ge(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Q,M.width,M.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,w)}else{let j=M.textures;for(let re=0;re<j.length;re++){let Q=j[re],Re=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),xe=m(Q.internalFormat,Re,_e,Q.colorSpace),Ze=ae(M);B&&ge(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,xe,M.width,M.height):ge(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,xe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),te(M.depthTexture,0);let re=j.__webglTexture,Q=ae(M);if(M.depthTexture.format===ns)ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(M.depthTexture.format===hs)ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Le(w){let M=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=j}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ve(M.__webglFramebuffer,w)}else if(B){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),oe(M.__webglDepthbuffer[j],w,!1);else{let re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),oe(M.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(w,M,B){let j=n.get(w);M!==void 0&&fe(j.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Le(w)}function Oe(w){let M=w.texture,B=n.get(w),j=n.get(M);w.addEventListener("dispose",R);let re=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,o.memory.textures++),Q){B.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[_e]=[];for(let xe=0;xe<M.mipmaps.length;xe++)B.__webglFramebuffer[_e][xe]=i.createFramebuffer()}else B.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let _e=0;_e<M.mipmaps.length;_e++)B.__webglFramebuffer[_e]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Re)for(let _e=0,xe=re.length;_e<xe;_e++){let Ze=n.get(re[_e]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ge(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _e=0;_e<re.length;_e++){let xe=re[_e];B.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[_e]);let Ze=r.convert(xe.format,xe.colorSpace),he=r.convert(xe.type),Te=m(xe.internalFormat,Ze,he,xe.colorSpace,w.isXRRenderTarget===!0),ke=ae(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,B.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),V(i.TEXTURE_CUBE_MAP,M);for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)fe(B.__webglFramebuffer[_e][xe],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,xe);else fe(B.__webglFramebuffer[_e],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let _e=0,xe=re.length;_e<xe;_e++){let Ze=re[_e],he=n.get(Ze);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),V(i.TEXTURE_2D,Ze),fe(B.__webglFramebuffer,w,Ze,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),g(Ze)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,j.__webglTexture),V(_e,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)fe(B.__webglFramebuffer[xe],w,M,i.COLOR_ATTACHMENT0,_e,xe);else fe(B.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,_e,0);g(M)&&p(_e),t.unbindTexture()}w.depthBuffer&&Le(w)}function ee(w){let M=w.textures;for(let B=0,j=M.length;B<j;B++){let re=M[B];if(g(re)){let Q=b(w),Re=n.get(re).__webglTexture;t.bindTexture(Q,Re),p(Q),t.unbindTexture()}}}let ce=[],C=[];function Se(w){if(w.samples>0){if(ge(w)===!1){let M=w.textures,B=w.width,j=w.height,re=i.COLOR_BUFFER_BIT,Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(w),_e=M.length>1;if(_e)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let Ze=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,re,i.NEAREST),c===!0&&(ce.length=0,C.length=0,ce.push(i.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ce.push(Q),C.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let Ze=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ae(w){return Math.min(s.maxSamples,w.samples)}function ge(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pe(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function H(w,M){let B=w.colorSpace,j=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==fs&&B!==Kn&&(Ke.getTransfer(B)===at?(j!==hn||re!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function J(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=q,this.setTexture3D=le,this.setTextureCube=L,this.rebindTextures=ze,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ge}function E0(i,e){function t(n,s=Kn){let r,o=Ke.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Ys)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===zh)return i.RGB;if(n===hn)return i.RGBA;if(n===Oh)return i.LUMINANCE;if(n===Fh)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===kh)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===wo||n===So||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===zo||n===Oo||n===Fo||n===ko||n===Bo||n===Ho||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===Go||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ur)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bh||n===Xo||n===qo||n===Yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:A0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,y=new uc,g=t.getContextAttributes(),p=null,b=null,m=[],_=[],A=new me,T=null,R=new Ft;R.viewport=new vt;let P=new Ft;P.viewport=new vt;let S=[R,P],v=new hc,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=m[U];return X===void 0&&(X=new Ds,m[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=m[U];return X===void 0&&(X=new Ds,m[U]=X),X.getGripSpace()},this.getHand=function(U){let X=m[U];return X===void 0&&(X=new Ds,m[U]=X),X.getHandSpace()};function k(U){let X=_.indexOf(U.inputSource);if(X===-1)return;let fe=m[X];fe!==void 0&&(fe.update(U.inputSource,U.frame,l||o),fe.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",te);for(let U=0;U<m.length;U++){let X=_[U];X!==null&&(_[U]=null,m[U].disconnect(X))}I=null,W=null,y.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",te),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new kn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let X=null,fe=null,oe=null;g.depth&&(oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?hs:ns,fe=g.stencil?ls:Si);let ve={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new kn(d.textureWidth,d.textureHeight,{format:hn,type:Fn,depthTexture:new Yr(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function te(U){for(let X=0;X<U.removed.length;X++){let fe=U.removed[X],oe=_.indexOf(fe);oe>=0&&(_[oe]=null,m[oe].disconnect(fe))}for(let X=0;X<U.added.length;X++){let fe=U.added[X],oe=_.indexOf(fe);if(oe===-1){for(let Le=0;Le<m.length;Le++)if(Le>=_.length){_.push(fe),oe=Le;break}else if(_[Le]===null){_[Le]=fe,oe=Le;break}if(oe===-1)break}let ve=m[oe];ve&&ve.connect(fe)}}let q=new D,le=new D;function L(U,X,fe){q.setFromMatrixPosition(X.matrixWorld),le.setFromMatrixPosition(fe.matrixWorld);let oe=q.distanceTo(le),ve=X.projectionMatrix.elements,Le=fe.projectionMatrix.elements,ze=ve[14]/(ve[10]-1),Oe=ve[14]/(ve[10]+1),ee=(ve[9]+1)/ve[5],ce=(ve[9]-1)/ve[5],C=(ve[8]-1)/ve[0],Se=(Le[8]+1)/Le[0],ae=ze*C,ge=ze*Se,pe=oe/(-C+Se),H=pe*-C;if(X.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(H),U.translateZ(pe),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ve[10]===-1)U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let J=ze+pe,w=Oe+pe,M=ae-H,B=ge+(oe-H),j=ee*Oe/w*J,re=ce*Oe/w*J;U.projectionMatrix.makePerspective(M,B,j,re,J,w),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Z(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let X=U.near,fe=U.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),v.near=P.near=R.near=X,v.far=P.far=R.far=fe,(I!==v.near||W!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,W=v.far),R.layers.mask=U.layers.mask|2,P.layers.mask=U.layers.mask|4,v.layers.mask=R.layers.mask|P.layers.mask;let oe=U.parent,ve=v.cameras;Z(v,oe);for(let Le=0;Le<ve.length;Le++)Z(ve[Le],oe);ve.length===2?L(v,R,P):v.projectionMatrix.copy(R.projectionMatrix),ne(U,v,oe)};function ne(U,X,fe){fe===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(fe.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Zo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(U){c=U,d!==null&&(d.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let ue=null;function V(U,X){if(h=X.getViewerPose(l||o),x=X,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let oe=!1;fe.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let Le=0;Le<fe.length;Le++){let ze=fe[Le],Oe=null;if(f!==null)Oe=f.getViewport(ze);else{let ce=u.getViewSubImage(d,ze);Oe=ce.viewport,Le===0&&(e.setRenderTargetTextures(b,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),e.setRenderTarget(b))}let ee=S[Le];ee===void 0&&(ee=new Ft,ee.layers.enable(Le),ee.viewport=new vt,S[Le]=ee),ee.matrix.fromArray(ze.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(ze.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Le===0&&(v.matrix.copy(ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(ee)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")){let Le=u.getDepthInformation(fe[0]);Le&&Le.isValid&&Le.texture&&y.init(e,Le,s.renderState)}}for(let fe=0;fe<m.length;fe++){let oe=_[fe],ve=m[fe];oe!==null&&ve!==void 0&&ve.update(oe,X,l||o)}ue&&ue(U,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),x=null}let se=new qh;se.setAnimationLoop(V),this.setAnimationLoop=function(U){ue=U},this.dispose=function(){}}},_i=new vn,C0=new nt;function I0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,m,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,m):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),m=b.envMap,_=b.envMapRotation;m&&(g.envMap.value=m,_i.copy(_),_i.x*=-1,_i.y*=-1,_i.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(_i)),g.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=m*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,m){let _=m.program;n.uniformBlockBinding(b,_)}function l(b,m){let _=s[b.id];_===void 0&&(x(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let A=m.program;n.updateUBOMapping(b,A);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let m=u();b.__bindingPointIndex=m;let _=i.createBuffer(),A=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,m,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let m=s[b.id],_=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let T=0,R=_.length;T<R;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,v=P.length;S<v;S++){let I=P[S];if(f(I,T,S,A)===!0){let W=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],G=0;for(let te=0;te<k.length;te++){let q=k[te],le=y(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+G,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,G),G+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,m,_,A){let T=b.value,R=m+"_"+_;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let P=A[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function x(b){let m=b.uniforms,_=0,A=16;for(let R=0,P=m.length;R<P;R++){let S=Array.isArray(m[R])?m[R]:[m[R]];for(let v=0,I=S.length;v<I;v++){let W=S[v],k=Array.isArray(W.value)?W.value:[W.value];for(let G=0,te=k.length;G<te;G++){let q=k[G],le=y(q),L=_%A,Z=L%le.boundary,ne=L+Z;_+=Z,ne!==0&&A-ne<le.storage&&(_+=A-ne),W.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=_,_+=le.storage}}}let T=_%A;return T>0&&(_+=A-T),b.__size=_,b.__cache={},this}function y(b){let m={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(m.boundary=4,m.storage=4):b.isVector2?(m.boundary=8,m.storage=8):b.isVector3||b.isColor?(m.boundary=16,m.storage=12):b.isVector4?(m.boundary=16,m.storage=16):b.isMatrix3?(m.boundary=48,m.storage=48):b.isMatrix4?(m.boundary=64,m.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),m}function g(b){let m=b.target;m.removeEventListener("dispose",g);let _=o.indexOf(m.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[m.id]),delete s[m.id],delete r[m.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var $r=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,b=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=ei,this.toneMappingExposure=1;let _=this,A=!1,T=0,R=0,P=null,S=-1,v=null,I=new vt,W=new vt,k=null,G=new qe(0),te=0,q=t.width,le=t.height,L=1,Z=null,ne=null,ue=new vt(0,0,q,le),V=new vt(0,0,q,le),se=!1,U=new ks,X=!1,fe=!1,oe=new nt,ve=new nt,Le=new D,ze=new vt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ce(){return P===null?L:1}let C=n;function Se(E,O){return t.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),C===null){let O="webgl2";if(C=Se(O,E),C===null)throw Se(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ae,ge,pe,H,J,w,M,B,j,re,Q,Re,_e,xe,Ze,he,Te,ke,He,Ae,Je,Ye,ot,N;function Me(){ae=new Ym(C),ae.init(),Ye=new E0(C,ae),ge=new Hm(C,ae,e,Ye),pe=new b0(C,ae),ge.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),H=new Jm(C),J=new l0,w=new S0(C,ae,pe,J,ge,Ye,H),M=new Gm(_),B=new qm(_),j=new nf(C),ot=new km(C,j),re=new $m(C,j,H,ot),Q=new jm(C,re,j,H),He=new Km(C,ge,w),he=new Vm(J),Re=new c0(_,M,B,ae,ge,ot,he),_e=new I0(_,J),xe=new u0,Ze=new x0(ae),ke=new Fm(_,M,B,pe,Q,f,c),Te=new v0(_,Q,ge),N=new P0(C,H,ge,pe),Ae=new Bm(C,ae,H),Je=new Zm(C,ae,H),H.programs=Re.programs,_.capabilities=ge,_.extensions=ae,_.properties=J,_.renderLists=xe,_.shadowMap=Te,_.state=pe,_.info=H}Me();let K=new dc(_,C);this.xr=K,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(E){E!==void 0&&(L=E,this.setSize(q,le,!1))},this.getSize=function(E){return E.set(q,le)},this.setSize=function(E,O,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,le=O,t.width=Math.floor(E*L),t.height=Math.floor(O*L),Y===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(q*L,le*L).floor()},this.setDrawingBufferSize=function(E,O,Y){q=E,le=O,L=Y,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,O,Y,$){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,O,Y,$),pe.viewport(I.copy(ue).multiplyScalar(L).round())},this.getScissor=function(E){return E.copy(V)},this.setScissor=function(E,O,Y,$){E.isVector4?V.set(E.x,E.y,E.z,E.w):V.set(E,O,Y,$),pe.scissor(W.copy(V).multiplyScalar(L).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){pe.setScissorTest(se=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,O=!0,Y=!0){let $=0;if(E){let F=!1;if(P!==null){let de=P.texture.format;F=de===Wc||de===Gc||de===Vc}if(F){let de=P.texture.type,we=de===Fn||de===Si||de===Fs||de===ls||de===kc||de===Bc,Ce=ke.getClearColor(),Ie=ke.getClearAlpha(),Ve=Ce.r,We=Ce.g,Pe=Ce.b;we?(x[0]=Ve,x[1]=We,x[2]=Pe,x[3]=Ie,C.clearBufferuiv(C.COLOR,0,x)):(y[0]=Ve,y[1]=We,y[2]=Pe,y[3]=Ie,C.clearBufferiv(C.COLOR,0,y))}else $|=C.COLOR_BUFFER_BIT}O&&($|=C.DEPTH_BUFFER_BIT),Y&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),xe.dispose(),Ze.dispose(),J.dispose(),M.dispose(),B.dispose(),Q.dispose(),ot.dispose(),N.dispose(),Re.dispose(),K.dispose(),K.removeEventListener("sessionstart",pl),K.removeEventListener("sessionend",ml),di.stop()};function ie(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=H.autoReset,O=Te.enabled,Y=Te.autoUpdate,$=Te.needsUpdate,F=Te.type;Me(),H.autoReset=E,Te.enabled=O,Te.autoUpdate=Y,Te.needsUpdate=$,Te.type=F}function be(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){let O=E.target;O.removeEventListener("dispose",Ge),yt(O)}function yt(E){Lt(E),J.remove(E)}function Lt(E){let O=J.get(E).programs;O!==void 0&&(O.forEach(function(Y){Re.releaseProgram(Y)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,$,F,de){O===null&&(O=Oe);let we=F.isMesh&&F.matrixWorld.determinant()<0,Ce=Xu(E,O,Y,$,F);pe.setMaterial($,we);let Ie=Y.index,Ve=1;if($.wireframe===!0){if(Ie=re.getWireframeAttribute(Y),Ie===void 0)return;Ve=2}let We=Y.drawRange,Pe=Y.attributes.position,Qe=We.start*Ve,ct=(We.start+We.count)*Ve;de!==null&&(Qe=Math.max(Qe,de.start*Ve),ct=Math.min(ct,(de.start+de.count)*Ve)),Ie!==null?(Qe=Math.max(Qe,0),ct=Math.min(ct,Ie.count)):Pe!=null&&(Qe=Math.max(Qe,0),ct=Math.min(ct,Pe.count));let lt=ct-Qe;if(lt<0||lt===1/0)return;ot.setup(F,$,Ce,Y,Ie);let Bt,et=Ae;if(Ie!==null&&(Bt=j.get(Ie),et=Je,et.setIndex(Bt)),F.isMesh)$.wireframe===!0?(pe.setLineWidth($.wireframeLinewidth*ce()),et.setMode(C.LINES)):et.setMode(C.TRIANGLES);else if(F.isLine){let De=$.linewidth;De===void 0&&(De=1),pe.setLineWidth(De*ce()),F.isLineSegments?et.setMode(C.LINES):F.isLineLoop?et.setMode(C.LINE_LOOP):et.setMode(C.LINE_STRIP)}else F.isPoints?et.setMode(C.POINTS):F.isSprite&&et.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let De=F._multiDrawStarts,An=F._multiDrawCounts,tt=F._multiDrawCount,rn=Ie?j.get(Ie).bytesPerElement:1,Fi=J.get($).currentProgram.getUniforms();for(let Xt=0;Xt<tt;Xt++)Fi.setValue(C,"_gl_DrawID",Xt),et.render(De[Xt]/rn,An[Xt])}else if(F.isInstancedMesh)et.renderInstances(Qe,lt,F.count);else if(Y.isInstancedBufferGeometry){let De=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,An=Math.min(Y.instanceCount,De);et.renderInstances(Qe,lt,An)}else et.render(Qe,lt)};function rt(E,O,Y){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Vt,E.needsUpdate=!0,ir(E,O,Y),E.side=ti,E.needsUpdate=!0,ir(E,O,Y),E.side=ln):ir(E,O,Y)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),p=Ze.get(Y),p.init(O),m.push(p),Y.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==Y&&E.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let $=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let de=F.material;if(de)if(Array.isArray(de))for(let we=0;we<de.length;we++){let Ce=de[we];rt(Ce,Y,F),$.add(Ce)}else rt(de,Y,F),$.add(de)}),m.pop(),p=null,$},this.compileAsync=function(E,O,Y=null){let $=this.compile(E,O,Y);return new Promise(F=>{function de(){if($.forEach(function(we){J.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){F(E);return}setTimeout(de,10)}ae.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let sn=null;function Tn(E){sn&&sn(E)}function pl(){di.stop()}function ml(){di.start()}let di=new qh;di.setAnimationLoop(Tn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(E){sn=E,K.setAnimationLoop(E),E===null?di.stop():di.start()},K.addEventListener("sessionstart",pl),K.addEventListener("sessionend",ml),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,P),p=Ze.get(E,m.length),p.init(O),m.push(p),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U.setFromProjectionMatrix(ve),fe=this.localClippingEnabled,X=he.init(this.clippingPlanes,fe),g=xe.get(E,b.length),g.init(),b.push(g),K.enabled===!0&&K.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Ra(de,O,-1/0,_.sortObjects)}Ra(E,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,ne),ee=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ee&&ke.addToRenderList(g,E),this.info.render.frame++,X===!0&&he.beginShadows();let Y=p.state.shadowsArray;Te.render(Y,E,O),X===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){let de=O.cameras;if(F.length>0)for(let we=0,Ce=de.length;we<Ce;we++){let Ie=de[we];xl($,F,E,Ie)}ee&&ke.render(E);for(let we=0,Ce=de.length;we<Ce;we++){let Ie=de[we];gl(g,E,Ie,Ie.viewport)}}else F.length>0&&xl($,F,E,O),ee&&ke.render(E),gl(g,E,O);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,O),ot.resetDefaultState(),S=-1,v=null,m.pop(),m.length>0?(p=m[m.length-1],X===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ra(E,O,Y,$){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||U.intersectsSprite(E)){$&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let we=Q.update(E),Ce=E.material;Ce.visible&&g.push(E,we,Ce,Y,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||U.intersectsObject(E))){let we=Q.update(E),Ce=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ze.copy(we.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Ce)){let Ie=we.groups;for(let Ve=0,We=Ie.length;Ve<We;Ve++){let Pe=Ie[Ve],Qe=Ce[Pe.materialIndex];Qe&&Qe.visible&&g.push(E,we,Qe,Y,ze.z,Pe)}}else Ce.visible&&g.push(E,we,Ce,Y,ze.z,null)}}let de=E.children;for(let we=0,Ce=de.length;we<Ce;we++)Ra(de[we],O,Y,$)}function gl(E,O,Y,$){let F=E.opaque,de=E.transmissive,we=E.transparent;p.setupLightsView(Y),X===!0&&he.setGlobalState(_.clippingPlanes,Y),$&&pe.viewport(I.copy($)),F.length>0&&nr(F,O,Y),de.length>0&&nr(de,O,Y),we.length>0&&nr(we,O,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function xl(E,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new kn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Ys:Fn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let de=p.state.transmissionRenderTarget[$.id],we=$.viewport||I;de.setSize(we.z,we.w);let Ce=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(G),te=_.getClearAlpha(),te<1&&_.setClearColor(16777215,.5),_.clear(),ee&&ke.render(Y);let Ie=_.toneMapping;_.toneMapping=ei;let Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),X===!0&&he.setGlobalState(_.clippingPlanes,$),nr(E,Y,$),w.updateMultisampleRenderTarget(de),w.updateRenderTargetMipmap(de),ae.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Pe=0,Qe=O.length;Pe<Qe;Pe++){let ct=O[Pe],lt=ct.object,Bt=ct.geometry,et=ct.material,De=ct.group;if(et.side===ln&&lt.layers.test($.layers)){let An=et.side;et.side=Vt,et.needsUpdate=!0,_l(lt,Y,$,Bt,et,De),et.side=An,et.needsUpdate=!0,We=!0}}We===!0&&(w.updateMultisampleRenderTarget(de),w.updateRenderTargetMipmap(de))}_.setRenderTarget(Ce),_.setClearColor(G,te),Ve!==void 0&&($.viewport=Ve),_.toneMapping=Ie}function nr(E,O,Y){let $=O.isScene===!0?O.overrideMaterial:null;for(let F=0,de=E.length;F<de;F++){let we=E[F],Ce=we.object,Ie=we.geometry,Ve=$===null?we.material:$,We=we.group;Ce.layers.test(Y.layers)&&_l(Ce,O,Y,Ie,Ve,We)}}function _l(E,O,Y,$,F,de){E.onBeforeRender(_,O,Y,$,F,de),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,O,Y,$,E,de),F.transparent===!0&&F.side===ln&&F.forceSinglePass===!1?(F.side=Vt,F.needsUpdate=!0,_.renderBufferDirect(Y,O,$,F,E,de),F.side=ti,F.needsUpdate=!0,_.renderBufferDirect(Y,O,$,F,E,de),F.side=ln):_.renderBufferDirect(Y,O,$,F,E,de),E.onAfterRender(_,O,Y,$,F,de)}function ir(E,O,Y){O.isScene!==!0&&(O=Oe);let $=J.get(E),F=p.state.lights,de=p.state.shadowsArray,we=F.state.version,Ce=Re.getParameters(E,F.state,de,O,Y),Ie=Re.getProgramCacheKey(Ce),Ve=$.programs;$.environment=E.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(E.isMeshStandardMaterial?B:M).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",Ge),Ve=new Map,$.programs=Ve);let We=Ve.get(Ie);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===we)return vl(E,Ce),We}else Ce.uniforms=Re.getUniforms(E),E.onBeforeCompile(Ce,_),We=Re.acquireProgram(Ce,Ie),Ve.set(Ie,We),$.uniforms=Ce.uniforms;let Pe=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=he.uniform),vl(E,Ce),$.needsLights=Yu(E),$.lightsStateVersion=we,$.needsLights&&(Pe.ambientLightColor.value=F.state.ambient,Pe.lightProbe.value=F.state.probe,Pe.directionalLights.value=F.state.directional,Pe.directionalLightShadows.value=F.state.directionalShadow,Pe.spotLights.value=F.state.spot,Pe.spotLightShadows.value=F.state.spotShadow,Pe.rectAreaLights.value=F.state.rectArea,Pe.ltc_1.value=F.state.rectAreaLTC1,Pe.ltc_2.value=F.state.rectAreaLTC2,Pe.pointLights.value=F.state.point,Pe.pointLightShadows.value=F.state.pointShadow,Pe.hemisphereLights.value=F.state.hemi,Pe.directionalShadowMap.value=F.state.directionalShadowMap,Pe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pe.spotShadowMap.value=F.state.spotShadowMap,Pe.spotLightMatrix.value=F.state.spotLightMatrix,Pe.spotLightMap.value=F.state.spotLightMap,Pe.pointShadowMap.value=F.state.pointShadowMap,Pe.pointShadowMatrix.value=F.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function yl(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ss.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function vl(E,O){let Y=J.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Xu(E,O,Y,$,F){O.isScene!==!0&&(O=Oe),w.resetTextureUnits();let de=O.fog,we=$.isMeshStandardMaterial?O.environment:null,Ce=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:fs,Ie=($.isMeshStandardMaterial?B:M).get($.envMap||we),Ve=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pe=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,ct=!!Y.morphAttributes.color,lt=ei;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(lt=_.toneMapping);let Bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,et=Bt!==void 0?Bt.length:0,De=J.get($),An=p.state.lights;if(X===!0&&(fe===!0||E!==v)){let Kt=E===v&&$.id===S;he.setState($,E,Kt)}let tt=!1;$.version===De.__version?(De.needsLights&&De.lightsStateVersion!==An.state.version||De.outputColorSpace!==Ce||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==Ie||$.fog===!0&&De.fog!==de||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==he.numPlanes||De.numIntersection!==he.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==We||De.morphTargets!==Pe||De.morphNormals!==Qe||De.morphColors!==ct||De.toneMapping!==lt||De.morphTargetsCount!==et)&&(tt=!0):(tt=!0,De.__version=$.version);let rn=De.currentProgram;tt===!0&&(rn=ir($,O,F));let Fi=!1,Xt=!1,bs=!1,ht=rn.getUniforms(),gn=De.uniforms;if(pe.useProgram(rn.program)&&(Fi=!0,Xt=!0,bs=!0),$.id!==S&&(S=$.id,Xt=!0),Fi||v!==E){pe.buffers.depth.getReversed()?(oe.copy(E.projectionMatrix),zd(oe),Od(oe),ht.setValue(C,"projectionMatrix",oe)):ht.setValue(C,"projectionMatrix",E.projectionMatrix),ht.setValue(C,"viewMatrix",E.matrixWorldInverse);let Gn=ht.map.cameraPosition;Gn!==void 0&&Gn.setValue(C,Le.setFromMatrixPosition(E.matrixWorld)),ge.logarithmicDepthBuffer&&ht.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Xt=!0,bs=!0)}if(F.isSkinnedMesh){ht.setOptional(C,F,"bindMatrix"),ht.setOptional(C,F,"bindMatrixInverse");let Kt=F.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),ht.setValue(C,"boneTexture",Kt.boneTexture,w))}F.isBatchedMesh&&(ht.setOptional(C,F,"batchingTexture"),ht.setValue(C,"batchingTexture",F._matricesTexture,w),ht.setOptional(C,F,"batchingIdTexture"),ht.setValue(C,"batchingIdTexture",F._indirectTexture,w),ht.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&ht.setValue(C,"batchingColorTexture",F._colorsTexture,w));let ws=Y.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&He.update(F,Y,rn),(Xt||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,ht.setValue(C,"receiveShadow",F.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(gn.envMap.value=Ie,gn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(gn.envMapIntensity.value=O.environmentIntensity),Xt&&(ht.setValue(C,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&qu(gn,bs),de&&$.fog===!0&&_e.refreshFogUniforms(gn,de),_e.refreshMaterialUniforms(gn,$,L,le,p.state.transmissionRenderTarget[E.id]),ss.upload(C,yl(De),gn,w)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ss.upload(C,yl(De),gn,w),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(C,"center",F.center),ht.setValue(C,"modelViewMatrix",F.modelViewMatrix),ht.setValue(C,"normalMatrix",F.normalMatrix),ht.setValue(C,"modelMatrix",F.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Kt=$.uniformsGroups;for(let Gn=0,Wn=Kt.length;Gn<Wn;Gn++){let Ml=Kt[Gn];N.update(Ml,rn),N.bind(Ml,rn)}}return rn}function qu(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Yu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,O,Y){J.get(E.texture).__webglTexture=O,J.get(E.depthTexture).__webglTexture=Y;let $=J.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let Y=J.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Y=0){P=E,T=O,R=Y;let $=!0,F=null,de=!1,we=!1;if(E){let Ie=J.get(E);if(Ie.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(Ie.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ie.__hasExternalTextures)w.rebindTextures(E,J.get(E.texture).__webglTexture,J.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(Ie.__boundDepthTexture!==Pe){if(Pe!==null&&J.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(we=!0);let We=J.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[O])?F=We[O][Y]:F=We[O],de=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?F=J.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?F=We[Y]:F=We,I.copy(E.viewport),W.copy(E.scissor),k=E.scissorTest}else I.copy(ue).multiplyScalar(L).floor(),W.copy(V).multiplyScalar(L).floor(),k=se;if(pe.bindFramebuffer(C.FRAMEBUFFER,F)&&$&&pe.drawBuffers(E,F),pe.viewport(I),pe.scissor(W),pe.setScissorTest(k),de){let Ie=J.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ie.__webglTexture,Y)}else if(we){let Ie=J.get(E.texture),Ve=O||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ie.__webglTexture,Y||0,Ve)}S=-1},this.readRenderTargetPixels=function(E,O,Y,$,F,de,we){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=J.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){pe.bindFramebuffer(C.FRAMEBUFFER,Ce);try{let Ie=E.texture,Ve=Ie.format,We=Ie.type;if(!ge.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-$&&Y>=0&&Y<=E.height-F&&C.readPixels(O,Y,$,F,Ye.convert(Ve),Ye.convert(We),de)}finally{let Ie=P!==null?J.get(P).__webglFramebuffer:null;pe.bindFramebuffer(C.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,$,F,de,we){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=J.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){let Ie=E.texture,Ve=Ie.format,We=Ie.type;if(!ge.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-$&&Y>=0&&Y<=E.height-F){pe.bindFramebuffer(C.FRAMEBUFFER,Ce);let Pe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),C.readPixels(O,Y,$,F,Ye.convert(Ve),Ye.convert(We),0);let Qe=P!==null?J.get(P).__webglFramebuffer:null;pe.bindFramebuffer(C.FRAMEBUFFER,Qe);let ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Nd(C,ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(Pe),C.deleteSync(ct),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,Y=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-Y),F=Math.floor(E.image.width*$),de=Math.floor(E.image.height*$),we=O!==null?O.x:0,Ce=O!==null?O.y:0;w.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,we,Ce,F,de),pe.unbindTexture()},this.copyTextureToTexture=function(E,O,Y=null,$=null,F=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],O=arguments[2],F=arguments[3]||0,Y=null);let de,we,Ce,Ie,Ve,We,Pe,Qe,ct,lt=E.isCompressedTexture?E.mipmaps[F]:E.image;Y!==null?(de=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Ve=Y.min.y,We=Y.isBox3?Y.min.z:0):(de=lt.width,we=lt.height,Ce=lt.depth||1,Ie=0,Ve=0,We=0),$!==null?(Pe=$.x,Qe=$.y,ct=$.z):(Pe=0,Qe=0,ct=0);let Bt=Ye.convert(O.format),et=Ye.convert(O.type),De;O.isData3DTexture?(w.setTexture3D(O,0),De=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),De=C.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),De=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let An=C.getParameter(C.UNPACK_ROW_LENGTH),tt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),rn=C.getParameter(C.UNPACK_SKIP_PIXELS),Fi=C.getParameter(C.UNPACK_SKIP_ROWS),Xt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ie),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,We);let bs=E.isDataArrayTexture||E.isData3DTexture,ht=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let gn=J.get(E),ws=J.get(O),Kt=J.get(gn.__renderTarget),Gn=J.get(ws.__renderTarget);pe.bindFramebuffer(C.READ_FRAMEBUFFER,Kt.__webglFramebuffer),pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<Ce;Wn++)bs&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(E).__webglTexture,F,We+Wn),E.isDepthTexture?(ht&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,J.get(O).__webglTexture,F,ct+Wn),C.blitFramebuffer(Ie,Ve,de,we,Pe,Qe,de,we,C.DEPTH_BUFFER_BIT,C.NEAREST)):ht?C.copyTexSubImage3D(De,F,Pe,Qe,ct+Wn,Ie,Ve,de,we):C.copyTexSubImage2D(De,F,Pe,Qe,ct+Wn,Ie,Ve,de,we);pe.bindFramebuffer(C.READ_FRAMEBUFFER,null),pe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ht?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(De,F,Pe,Qe,ct,de,we,Ce,Bt,et,lt.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(De,F,Pe,Qe,ct,de,we,Ce,Bt,lt.data):C.texSubImage3D(De,F,Pe,Qe,ct,de,we,Ce,Bt,et,lt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,F,Pe,Qe,de,we,Bt,et,lt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,F,Pe,Qe,lt.width,lt.height,Bt,lt.data):C.texSubImage2D(C.TEXTURE_2D,F,Pe,Qe,de,we,Bt,et,lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,An),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,rn),C.pixelStorei(C.UNPACK_SKIP_ROWS,Fi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xt),F===0&&O.generateMipmaps&&C.generateMipmap(De),pe.unbindTexture()},this.copyTextureToTexture3D=function(E,O,Y=null,$=null,F=0){return E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,E=arguments[2],O=arguments[3],F=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,Y,$,F)},this.initRenderTarget=function(E){J.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,pe.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}},Zr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var fc=class extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,h=$t,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new nt,Mh=new nt,Er=[],bh=new Bn,L0=new nt,Cs=new Be,Is=new Ei,Jt=class extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),bh.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Is.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),Mh.multiplyMatrices(n,Qi),Cs.matrixWorld=Mh,Cs.raycast(e,Er);for(let o=0,a=Er.length;o<a;o++){let c=Er[o];c.instanceId=r,c.object=this,t.push(c)}Er.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(s*this.count),s,this.count,Hc,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Kr=class extends Gt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new me:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new nt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bs=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends Bs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tr=new D,ro=new qc,ao=new qc,oo=new qc,mc=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),l=Tr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),ro.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,y,g),ao.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,y,g),oo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,y,g)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ao.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),oo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ro.calc(c),ao.calc(c),oo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function D0(i,e){let t=1-i;return t*t*e}function U0(i,e){return 2*(1-i)*i*e}function N0(i,e){return i*i*e}function Us(i,e,t,n){return D0(i,e)+U0(i,t)+N0(i,n)}function z0(i,e){let t=1-i;return t*t*t*e}function O0(i,e){let t=1-i;return 3*t*t*i*e}function F0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function Ns(i,e,t,n,s){return z0(i,e)+O0(i,t)+F0(i,n)+k0(i,s)}var jr=class extends tn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(e,s.x,r.x,o.x,a.x),Ns(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends tn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(e,s.x,r.x,o.x,a.x),Ns(e,s.y,r.y,o.y,a.y),Ns(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends tn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends tn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends tn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends tn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y),Us(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wh(a,c.x,l.x,h.x,u.x),wh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:mc,CubicBezierCurve:jr,CubicBezierCurve3:gc,EllipseCurve:Bs,LineCurve:Qr,LineCurve3:xc,QuadraticBezierCurve:ea,QuadraticBezierCurve3:_c,SplineCurve:ta}),vc=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yc[s.type]().fromJSON(s))}return this}},Hs=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ea(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jr(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ta(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Bs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mc=class i extends Qt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,d=new me,f=new D,x=new D,y=new D,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let b=0;b<=t;b++){let m=n+b*h*s,_=Math.sin(m),A=Math.cos(m);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*A,o.push(u.x,u.y,u.z),d.x=b/t,d.y=T/(e.length-1),a.push(d.x,d.y);let R=c[3*T+0]*_,P=c[3*T+1],S=c[3*T+0]*A;l.push(R,P,S)}}for(let b=0;b<t;b++)for(let m=0;m<e.length-1;m++){let _=m+b*e.length,A=_,T=_+e.length,R=_+e.length+1,P=_+1;r.push(A,T,P),r.push(R,P,T)}this.setIndex(r),this.setAttribute("position",new xt(o,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},na=class i extends Mc{constructor(e=1,t=1,n=4,s=8){let r=new Hs;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var Mn=class i extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],g=n/2,p=0;b(),o===!1&&(e>0&&m(!0),t>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function b(){let _=new D,A=new D,T=0,R=(t-e)/n;for(let P=0;P<=r;P++){let S=[],v=P/r,I=v*(t-e)+e;for(let W=0;W<=s;W++){let k=W/s,G=k*c+a,te=Math.sin(G),q=Math.cos(G);A.x=I*te,A.y=-v*n+g,A.z=I*q,u.push(A.x,A.y,A.z),_.set(te,R,q).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-v),S.push(x++)}y.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){let v=y[S][P],I=y[S+1][P],W=y[S+1][P+1],k=y[S][P+1];(e>0||S!==0)&&(h.push(v,I,k),T+=3),(t>0||S!==r-1)&&(h.push(I,W,k),T+=3)}l.addGroup(p,T,0),p+=T}function m(_){let A=x,T=new me,R=new D,P=0,S=_===!0?e:t,v=_===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),x++;let I=x;for(let W=0;W<=s;W++){let G=W/s*c+a,te=Math.cos(G),q=Math.sin(G);R.x=S*q,R.y=g*v,R.z=S*te,u.push(R.x,R.y,R.z),d.push(0,v,0),T.x=te*.5+.5,T.y=q*.5*v+.5,f.push(T.x,T.y),x++}for(let W=0;W<s;W++){let k=A+W,G=I+W;_===!0?h.push(G,G+1,k):h.push(G+1,G,k),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zt=class i extends Mn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends Qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let m=new D,_=new D,A=new D;for(let T=0;T<t.length;T+=3)f(t[T+0],m),f(t[T+1],_),f(t[T+2],A),c(m,_,A,b)}function c(b,m,_,A){let T=A+1,R=[];for(let P=0;P<=T;P++){R[P]=[];let S=b.clone().lerp(_,P/T),v=m.clone().lerp(_,P/T),I=T-P;for(let W=0;W<=I;W++)W===0&&P===T?R[P][W]=S:R[P][W]=S.clone().lerp(v,W/I)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let v=Math.floor(S/2);S%2===0?(d(R[P][v+1]),d(R[P+1][v]),d(R[P][v])):(d(R[P][v+1]),d(R[P+1][v+1]),d(R[P+1][v]))}}function l(b){let m=new D;for(let _=0;_<r.length;_+=3)m.x=r[_+0],m.y=r[_+1],m.z=r[_+2],m.normalize().multiplyScalar(b),r[_+0]=m.x,r[_+1]=m.y,r[_+2]=m.z}function h(){let b=new D;for(let m=0;m<r.length;m+=3){b.x=r[m+0],b.y=r[m+1],b.z=r[m+2];let _=g(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(_,1-A)}x(),u()}function u(){for(let b=0;b<o.length;b+=6){let m=o[b+0],_=o[b+2],A=o[b+4],T=Math.max(m,_,A),R=Math.min(m,_,A);T>.9&&R<.1&&(m<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,m){let _=b*3;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function x(){let b=new D,m=new D,_=new D,A=new D,T=new me,R=new me,P=new me;for(let S=0,v=0;S<r.length;S+=9,v+=6){b.set(r[S+0],r[S+1],r[S+2]),m.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),A.copy(b).add(m).add(_).divideScalar(3);let I=g(A);y(T,v+0,b,I),y(R,v+2,m,I),y(P,v+4,_,I)}}function y(b,m,_,A){A<0&&b.x===1&&(o[m]=b.x-1),_.x===0&&_.z===0&&(o[m]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},sa=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Vs=class extends Hs{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hs().fromJSON(s))}return this}},B0={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=X0(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let x=t;x<s;x+=t)u=i[x],d=i[x+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Gs(r,o,t,a,c,f,0),o}};function Kh(i,e,t,n,s){let r,o;if(s===nx(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Sh(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Sh(r,i[r],i[r+1],o);return o&&fa(o,o.next)&&(Xs(o),o=o.next),o}function Ai(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fa(t,t.next)||mt(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&J0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?V0(i,n,s,r):H0(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Xs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=G0(Ai(i),e,t),Gs(i,e,t,n,s,r,2)):o===2&&W0(i,e,t,n,s,r):Gs(Ai(i),e,t,n,s,r,1);break}}}function H0(i){let e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&ts(s,a,r,c,o,l,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function V0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(mt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,y=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=bc(f,x,e,t,n),b=bc(y,g,e,t,n),m=i.prevZ,_=i.nextZ;for(;m&&m.z>=p&&_&&_.z<=b;){if(m.x>=f&&m.x<=y&&m.y>=x&&m.y<=g&&m!==s&&m!==o&&ts(a,h,c,u,l,d,m.x,m.y)&&mt(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=f&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==o&&ts(a,h,c,u,l,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=p;){if(m.x>=f&&m.x<=y&&m.y>=x&&m.y<=g&&m!==s&&m!==o&&ts(a,h,c,u,l,d,m.x,m.y)&&mt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=x&&_.y<=g&&_!==s&&_!==o&&ts(a,h,c,u,l,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function G0(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!fa(s,r)&&jh(s,n,n.next,r)&&Ws(s,r)&&Ws(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Xs(n),Xs(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function W0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q0(o,a)){let c=Qh(o,a);o=Ai(o,o.next),c=Ai(c,c.next),Gs(o,e,t,n,s,r,0),Gs(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function X0(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Kh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(j0(l));for(s.sort(q0),r=0;r<s.length;r++)t=Y0(s[r],t);return t}function q0(i,e){return i.x-e.x}function Y0(i,e){let t=$0(i,e);if(!t)return e;let n=Qh(t,i);return Ai(n,n.next),Ai(t,t.next)}function $0(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ts(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ws(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Z0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Z0(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function J0(i,e,t,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,K0(s)}function K0(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function j0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ts(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Q0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ex(i,e)&&(Ws(i,e)&&Ws(e,i)&&tx(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||fa(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fa(i,e){return i.x===e.x&&i.y===e.y}function jh(i,e,t,n){let s=Rr(mt(i,e,t)),r=Rr(mt(i,e,n)),o=Rr(mt(t,n,i)),a=Rr(mt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ar(i,t,e)||r===0&&Ar(i,n,e)||o===0&&Ar(t,i,n)||a===0&&Ar(t,e,n))}function Ar(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rr(i){return i>0?1:i<0?-1:0}function ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qh(i,e){let t=new wc(i.i,i.x,i.y),n=new wc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sh(i,e,t,n){let s=new wc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Eh(e),Th(n,e);let o=e.length;t.forEach(Eh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Th(n,t[c]);let a=B0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Eh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ra=class i extends Qt{constructor(e=new Vs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ix,m,_=!1,A,T,R,P;p&&(m=p.getSpacedPoints(h),_=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new D,R=new D,P=new D),d||(g=0,f=0,x=0,y=0);let S=a.extractPoints(l),v=S.shape,I=S.holes;if(!zs.isClockWise(v)){v=v.reverse();for(let ee=0,ce=I.length;ee<ce;ee++){let C=I[ee];zs.isClockWise(C)&&(I[ee]=C.reverse())}}let k=zs.triangulateShape(v,I),G=v;for(let ee=0,ce=I.length;ee<ce;ee++){let C=I[ee];v=v.concat(C)}function te(ee,ce,C){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(ce,C)}let q=v.length,le=k.length;function L(ee,ce,C){let Se,ae,ge,pe=ee.x-ce.x,H=ee.y-ce.y,J=C.x-ee.x,w=C.y-ee.y,M=pe*pe+H*H,B=pe*w-H*J;if(Math.abs(B)>Number.EPSILON){let j=Math.sqrt(M),re=Math.sqrt(J*J+w*w),Q=ce.x-H/j,Re=ce.y+pe/j,_e=C.x-w/re,xe=C.y+J/re,Ze=((_e-Q)*w-(xe-Re)*J)/(pe*w-H*J);Se=Q+pe*Ze-ee.x,ae=Re+H*Ze-ee.y;let he=Se*Se+ae*ae;if(he<=2)return new me(Se,ae);ge=Math.sqrt(he/2)}else{let j=!1;pe>Number.EPSILON?J>Number.EPSILON&&(j=!0):pe<-Number.EPSILON?J<-Number.EPSILON&&(j=!0):Math.sign(H)===Math.sign(w)&&(j=!0),j?(Se=-H,ae=pe,ge=Math.sqrt(M)):(Se=pe,ae=H,ge=Math.sqrt(M/2))}return new me(Se/ge,ae/ge)}let Z=[];for(let ee=0,ce=G.length,C=ce-1,Se=ee+1;ee<ce;ee++,C++,Se++)C===ce&&(C=0),Se===ce&&(Se=0),Z[ee]=L(G[ee],G[C],G[Se]);let ne=[],ue,V=Z.concat();for(let ee=0,ce=I.length;ee<ce;ee++){let C=I[ee];ue=[];for(let Se=0,ae=C.length,ge=ae-1,pe=Se+1;Se<ae;Se++,ge++,pe++)ge===ae&&(ge=0),pe===ae&&(pe=0),ue[Se]=L(C[Se],C[ge],C[pe]);ne.push(ue),V=V.concat(ue)}for(let ee=0;ee<g;ee++){let ce=ee/g,C=f*Math.cos(ce*Math.PI/2),Se=x*Math.sin(ce*Math.PI/2)+y;for(let ae=0,ge=G.length;ae<ge;ae++){let pe=te(G[ae],Z[ae],Se);oe(pe.x,pe.y,-C)}for(let ae=0,ge=I.length;ae<ge;ae++){let pe=I[ae];ue=ne[ae];for(let H=0,J=pe.length;H<J;H++){let w=te(pe[H],ue[H],Se);oe(w.x,w.y,-C)}}}let se=x+y;for(let ee=0;ee<q;ee++){let ce=d?te(v[ee],V[ee],se):v[ee];_?(R.copy(A.normals[0]).multiplyScalar(ce.x),T.copy(A.binormals[0]).multiplyScalar(ce.y),P.copy(m[0]).add(R).add(T),oe(P.x,P.y,P.z)):oe(ce.x,ce.y,0)}for(let ee=1;ee<=h;ee++)for(let ce=0;ce<q;ce++){let C=d?te(v[ce],V[ce],se):v[ce];_?(R.copy(A.normals[ee]).multiplyScalar(C.x),T.copy(A.binormals[ee]).multiplyScalar(C.y),P.copy(m[ee]).add(R).add(T),oe(P.x,P.y,P.z)):oe(C.x,C.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let ce=ee/g,C=f*Math.cos(ce*Math.PI/2),Se=x*Math.sin(ce*Math.PI/2)+y;for(let ae=0,ge=G.length;ae<ge;ae++){let pe=te(G[ae],Z[ae],Se);oe(pe.x,pe.y,u+C)}for(let ae=0,ge=I.length;ae<ge;ae++){let pe=I[ae];ue=ne[ae];for(let H=0,J=pe.length;H<J;H++){let w=te(pe[H],ue[H],Se);_?oe(w.x,w.y+m[h-1].y,m[h-1].x+C):oe(w.x,w.y,u+C)}}}U(),X();function U(){let ee=s.length/3;if(d){let ce=0,C=q*ce;for(let Se=0;Se<le;Se++){let ae=k[Se];ve(ae[2]+C,ae[1]+C,ae[0]+C)}ce=h+g*2,C=q*ce;for(let Se=0;Se<le;Se++){let ae=k[Se];ve(ae[0]+C,ae[1]+C,ae[2]+C)}}else{for(let ce=0;ce<le;ce++){let C=k[ce];ve(C[2],C[1],C[0])}for(let ce=0;ce<le;ce++){let C=k[ce];ve(C[0]+q*h,C[1]+q*h,C[2]+q*h)}}n.addGroup(ee,s.length/3-ee,0)}function X(){let ee=s.length/3,ce=0;fe(G,ce),ce+=G.length;for(let C=0,Se=I.length;C<Se;C++){let ae=I[C];fe(ae,ce),ce+=ae.length}n.addGroup(ee,s.length/3-ee,1)}function fe(ee,ce){let C=ee.length;for(;--C>=0;){let Se=C,ae=C-1;ae<0&&(ae=ee.length-1);for(let ge=0,pe=h+g*2;ge<pe;ge++){let H=q*ge,J=q*(ge+1),w=ce+Se+H,M=ce+ae+H,B=ce+ae+J,j=ce+Se+J;Le(w,M,B,j)}}}function oe(ee,ce,C){c.push(ee),c.push(ce),c.push(C)}function ve(ee,ce,C){ze(ee),ze(ce),ze(C);let Se=s.length/3,ae=b.generateTopUV(n,s,Se-3,Se-2,Se-1);Oe(ae[0]),Oe(ae[1]),Oe(ae[2])}function Le(ee,ce,C,Se){ze(ee),ze(ce),ze(Se),ze(ce),ze(C),ze(Se);let ae=s.length/3,ge=b.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);Oe(ge[0]),Oe(ge[1]),Oe(ge[3]),Oe(ge[1]),Oe(ge[2]),Oe(ge[3])}function ze(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function Oe(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yc[s.type]().fromJSON(s)),new i(n,e.options)}},ix={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new me(r,o),new me(a,c),new me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-u),new me(d,1-x),new me(y,1-p)]:[new me(a,1-c),new me(h,1-u),new me(f,1-x),new me(g,1-p)]}};function sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var aa=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var bn=class i extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,d=new D,f=[],x=[],y=[],g=[];for(let p=0;p<=n;p++){let b=[],m=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let T=A/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+m*a),u.y=e*Math.cos(o+m*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+m*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(T+_,1-m),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let m=h[p][b+1],_=h[p][b],A=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(m,_,T),(p!==n-1||c<Math.PI)&&f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new xt(x,3)),this.setAttribute("normal",new xt(y,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ft=class extends Ti{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Cr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,a=2*t-n;break;case Al:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,c=2*n-t;break;case Al:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,g=y*x,p=-d*g+2*d*y-d*x,b=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,m=(-1-f)*g+(1.5+f)*y+.5*x,_=f*g-f*y;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[l+A]+m*o[c+A]+_*o[u+A];return r}},Ec=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Tc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cr(t,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cr(e.times,Array),values:Cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case $o:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&rx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[d+x]||y!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=$o;var Ri=class extends un{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Nr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends un{};Ac.prototype.ValueTypeName="color";var Rc=class extends un{};Rc.prototype.ValueTypeName="number";var Cc=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},oa=class extends un{InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends un{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Nr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends un{};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},ax=new Pc,Lc=class{constructor(e){this.manager=e!==void 0?e:ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},la=class extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},co=new nt,Ah=new D,Rh=new D,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uc=class extends Dc{constructor(){super(new Xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yc="\\[\\]\\.:\\/",ox=new RegExp("["+Yc+"]","g"),$c="[^"+Yc+"]",cx="[^"+Yc.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",$c),hx=/(WCOD+)?/.source.replace("WCOD",cx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),fx=new RegExp("^"+lx+hx+ux+dx+"$"),px=["material","materials","bones","map"],Nc=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=fx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Nc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wt=(i,e,t)=>i<e?e:i>t?t:i,$s=(i,e,t)=>i+(e-i)*t,ai=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Zs=i=>1-Math.pow(1-i,3),eu=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,pa=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);function Zc(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Ii(i){let e=i>>>0||1;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var wn=(i,e)=>e[Math.floor(i()*e.length)];function ma(i,e){let t=e.slice();for(let n=t.length-1;n>0;n--){let s=Math.floor(i()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}var kt={q:"lp",a:"lp",z:"lp",w:"lr",s:"lr",x:"lr",e:"lm",d:"lm",c:"lm",r:"li",f:"li",v:"li",t:"li",g:"li",b:"li",y:"ri",h:"ri",n:"ri",u:"ri",j:"ri",m:"ri",i:"rm",k:"rm",o:"rr",l:"rr",p:"rp"},Js={lp:{name:"\u5DE6\u624B\u5C0F\u6307",short:"\u5DE6\u5C0F",color:"#f06292"},lr:{name:"\u5DE6\u624B\u65E0\u540D\u6307",short:"\u5DE6\u65E0\u540D",color:"#f59e0b"},lm:{name:"\u5DE6\u624B\u4E2D\u6307",short:"\u5DE6\u4E2D",color:"#eab308"},li:{name:"\u5DE6\u624B\u98DF\u6307",short:"\u5DE6\u98DF",color:"#22a55b"},ri:{name:"\u53F3\u624B\u98DF\u6307",short:"\u53F3\u98DF",color:"#2f8de1"},rm:{name:"\u53F3\u624B\u4E2D\u6307",short:"\u53F3\u4E2D",color:"#7c6ee6"},rr:{name:"\u53F3\u624B\u65E0\u540D\u6307",short:"\u53F3\u65E0\u540D",color:"#d05aa8"},rp:{name:"\u53F3\u624B\u5C0F\u6307",short:"\u53F3\u5C0F",color:"#e0564a"}},Pi=[["q","w","e","r","t","y","u","i","o","p"],["a","s","d","f","g","h","j","k","l"],["z","x","c","v","b","n","m"]];var tu=["#ff5a5f","#ffb400","#3cb043","#2f7de1","#8b5cf6","#ff7ac6","#ffffff"];function nu({canvas:i,renderer:e,labelsEl:t}){let n=!!e,s=[],r=new Set,o=new Map,a={w:1,h:1},c={time:0},l=new Jr,h=new Ft(58,1,.1,1500);h.position.set(0,4.2,-8.6),h.lookAt(0,.2,10);let u=new gt;l.add(u);let d=null,f=new la(16777215,12179619,1);l.add(f);let x=new qs(16773852,1.9);x.position.set(16,26,2),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.left=-30,x.shadow.camera.right=30,x.shadow.camera.top=70,x.shadow.camera.bottom=-30,x.shadow.camera.near=1,x.shadow.camera.far=140,x.shadow.camera.updateProjectionMatrix(),x.shadow.bias=-4e-4,x.shadow.normalBias=.03,x.target.position.set(0,0,26),l.add(x),l.add(x.target);let y=new qs(14478591,.35);y.position.set(-12,9,-8),l.add(y),n&&(d=le());function g({dur:V=.4,delay:se=0,ease:U=Zs,update:X=()=>{},done:fe}){let oe={t:-se,dur:Math.max(V,1e-4),ease:U,update:X,done:fe,dead:!1};return s.push(oe),oe}let p=V=>new Promise(se=>g({dur:V,update:()=>{},done:se}));function b(V,se,U,X,{dur:fe=.4,delay:oe=0,ease:ve}={}){V.userData.moveTw&&(V.userData.moveTw.dead=!0);let Le=V.position.clone(),ze=new D(se,U,X),Oe=g({dur:fe,delay:oe,ease:ve,update:ee=>V.position.lerpVectors(Le,ze,ee)});return V.userData.moveTw=Oe,Oe}function m(V,se){let U=V.userData.base;V.scale.set(U.x*se,U.y*se,U.z*se)}function _(V,se,{dur:U=.35,delay:X=0,ease:fe=pa}={}){V.userData.scaleTw&&(V.userData.scaleTw.dead=!0),V.userData.base||(V.userData.base=V.scale.clone());let oe=V.scale.x/(V.userData.base.x||1),ve=g({dur:U,delay:X,ease:fe,update:Le=>m(V,$s(oe,se,Le))});return V.userData.scaleTw=ve,ve}let A=(V,se)=>_(V,1,se),T=(V,se={})=>_(V,0,{ease:Zs,dur:.4,...se});function R(V,se,U,X,{dur:fe=.6,ease:oe=eu}={}){let ve=V.rotation.clone();return g({dur:fe,ease:oe,update:Le=>V.rotation.set($s(ve.x,se,Le),$s(ve.y,U,Le),$s(ve.z,X,Le))})}let P=V=>r.add(V);function S(V,se={}){let U=o.get(V);if(!U){let X=document.createElement("div");t.appendChild(X),U={el:X,html:null,anchor:[0,0,0],cls:"",dx:0,dy:0,hidden:!1},o.set(V,U)}return"html"in se&&se.html!==U.html&&(U.html=se.html,U.el.innerHTML=se.html),"anchor"in se&&(U.anchor=se.anchor),"cls"in se&&(U.cls=se.cls),"dx"in se&&(U.dx=se.dx),"dy"in se&&(U.dy=se.dy),"hidden"in se&&(U.hidden=se.hidden),U.el.className="lbl "+U.cls+(U.hidden?" hidden":""),U.el}let v=V=>S(V,{hidden:!0}),I=V=>S(V,{hidden:!1}),W=V=>{let se=o.get(V);se&&(se.el.remove(),o.delete(V))},k=new D;function G(V,se){return V?typeof V=="function"?se.copy(V()):Array.isArray(V)?se.set(V[0],V[1],V[2]):V.isObject3D?V.getWorldPosition(se):se.copy(V):se.set(0,0,0)}function te(V,se,U){return k.set(V,se,U).project(h),{x:(k.x+1)/2*a.w,y:(1-k.y)/2*a.h,visible:k.z>-1&&k.z<1}}function q(){for(let V of o.values()){if(V.hidden)continue;if(G(V.anchor,k),k.y+=V.dy,k.project(h),k.z>1||k.z<-1){V.el.style.visibility="hidden";continue}V.el.style.visibility="";let se=(k.x+1)/2*a.w+V.dx,U=(1-k.y)/2*a.h;V.el.style.transform=`translate(-50%, -100%) translate(${se.toFixed(1)}px, ${U.toFixed(1)}px)`}}function le(){let se=new dt(.16,.16,.03),U=new Jt(se,new Ct({color:16777215,toneMapped:!1}),220);U.instanceMatrix.setUsage(ri),U.frustumCulled=!1,l.add(U);let X={pos:new Float32Array(660),vel:new Float32Array(660),rot:new Float32Array(660),spin:new Float32Array(660),life:new Float32Array(220)},fe=new _t,oe=new qe;for(let Oe=0;Oe<220;Oe++)U.setColorAt(Oe,oe.set(tu[Oe%tu.length]));U.instanceColor.needsUpdate=!0;let ve=()=>{X.life.fill(0),fe.scale.setScalar(0),fe.updateMatrix();for(let Oe=0;Oe<220;Oe++)U.setMatrixAt(Oe,fe.matrix);U.instanceMatrix.needsUpdate=!0},Le=Oe=>{let ee=!1;for(let ce=0;ce<220;ce++){if(X.life[ce]<=0)continue;ee=!0,X.life[ce]-=Oe;let C=ce*3;X.vel[C+1]-=9.8*Oe;for(let Se=0;Se<3;Se++)X.pos[C+Se]+=X.vel[C+Se]*Oe,X.rot[C+Se]+=X.spin[C+Se]*Oe;fe.position.set(X.pos[C],X.pos[C+1],X.pos[C+2]),fe.rotation.set(X.rot[C],X.rot[C+1],X.rot[C+2]),fe.scale.setScalar(Wt(X.life[ce]/.3,0,1)),fe.updateMatrix(),U.setMatrixAt(ce,fe.matrix)}ee&&(U.instanceMatrix.needsUpdate=!0)},ze=(Oe=0,ee=2,ce=0,C=120)=>{let Se=0;for(let ae=0;ae<220&&Se<C;ae++){if(X.life[ae]>0)continue;Se+=1;let ge=ae*3,pe=Math.random()*Math.PI*2,H=1+Math.random()*4;X.pos[ge]=Oe,X.pos[ge+1]=ee,X.pos[ge+2]=ce,X.vel[ge]=Math.cos(pe)*H,X.vel[ge+1]=5+Math.random()*6,X.vel[ge+2]=Math.sin(pe)*H;for(let J=0;J<3;J++)X.spin[ge+J]=(Math.random()-.5)*16;X.rot[ge]=Math.random()*6,X.rot[ge+1]=Math.random()*6,X.rot[ge+2]=Math.random()*6,X.life[ae]=1.6+Math.random()*1}};return ve(),{mesh:U,step:Le,burst:ze,clear:ve}}function L(V,se){a.w=V,a.h=se,h.aspect=V/se,h.updateProjectionMatrix(),n&&e.setSize(V,se,!1)}function Z(V){c.time+=V;let se=s.splice(0,s.length);for(let U of se){if(U.dead)continue;if(U.t+=V,U.t<0){s.push(U);continue}let X=Math.min(1,U.t/U.dur);U.update(U.ease(X)),X>=1?U.done&&U.done():s.push(U)}for(let U of Array.from(r))U(V,c.time);d&&d.step(V),q()}return{ok:n,st:c,scene:l,camera:h,sun:x,hemi:f,root:u,tween:g,wait:p,move:b,scaleTo:_,popIn:A,shrink:T,rotateTo:R,tick:P,label:S,hideLabel:v,showLabel:I,removeLabel:W,project:te,burst:(V,se,U,X)=>d&&d.burst(V,se,U,X),resize:L,update:Z,settle:V=>{let se=Math.max(0,Math.round(V*60));for(let U=0;U<se;U++)Z(1/60)},render:()=>{n&&e.render(l,h)}}}var mx='"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif',Mt=new Map;function Li(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function Di(i,{repeat:e=!1}={}){let t=new Kr(i);return t.colorSpace=Nt,e&&(t.wrapS=t.wrapT=Os),t.minFilter=Nn,t.anisotropy=4,t}function iu(i,e,t,n,s,r=2){for(let o=0;o<n;o++)i.fillStyle=s[Math.floor(Math.random()*s.length)],i.fillRect(Math.random()*e,Math.random()*t,r,r)}function Jc({snowy:i=!1}={}){let e="asphalt:"+i;if(Mt.has(e))return Mt.get(e);let t=256,n=512,s=Li(t,n),r=s.getContext("2d");r.fillStyle=i?"#6d7480":"#5c6068",r.fillRect(0,0,t,n),iu(r,t,n,1400,i?["#7a818c","#646b76","#858c97"]:["#666a72","#55585f","#70747c"]),i&&(r.fillStyle="rgba(240,245,250,0.35)",r.fillRect(0,0,28,n),r.fillRect(t-28,0,28,n)),r.fillStyle="#f4f4f0";for(let a of[t/3,2*t/3])r.fillRect(a-3,40,6,190);r.fillStyle=i?"#e8eef5":"#f1e6b0",r.fillRect(8,0,5,n),r.fillRect(t-13,0,5,n);let o=Di(s,{repeat:!0});return Mt.set(e,o),o}function su(){if(Mt.has("checker"))return Mt.get("checker");let i=Li(256,64),e=i.getContext("2d");for(let n=0;n<8;n++)for(let s=0;s<2;s++)e.fillStyle=(n+s)%2?"#ffffff":"#1f2328",e.fillRect(n*32,s*32,32,32);let t=Di(i);return Mt.set("checker",t),t}function Kc(i="#f3e9d8",e="#5b86ad",t=4,n=6,s="#ffe9a8"){let r=`win:${i}:${e}:${t}:${n}`;if(Mt.has(r))return Mt.get(r);let o=Li(256,256),a=o.getContext("2d");a.fillStyle=i,a.fillRect(0,0,256,256);let c=256/t,l=256/n;for(let u=0;u<t;u++)for(let d=0;d<n;d++)a.fillStyle=Math.random()<.18?s:e,a.fillRect(u*c+c*.25,d*l+l*.22,c*.5,l*.5);let h=Di(o,{repeat:!0});return Mt.set(r,h),h}function ru(i,e,t=256){let n="ground:"+i+":"+e.join();if(Mt.has(n))return Mt.get(n);let s=Li(t,t),r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,t,t),iu(r,t,t,900,e,3);let o=Di(s,{repeat:!0});return Mt.set(n,o),o}function jc(i,e,t=6,n=!1){let s=`stripe:${i}:${e}:${t}:${n}`;if(Mt.has(s))return Mt.get(s);let r=Li(256,64),o=r.getContext("2d");for(let c=0;c<t;c++)o.fillStyle=c%2?e:i,n?o.fillRect(c*256/t,0,256/t,64):o.fillRect(0,c*64/t,256,64/t);let a=Di(r);return Mt.set(s,a),a}function gs(i,{bg:e="#ffffff",fg:t="#22304a",w:n=256,h:s=128,font:r=64,border:o=null}={}){let a=Array.isArray(i)?i:[i],c="plate:"+JSON.stringify([a,e,t,n,s,r,o]);if(Mt.has(c))return Mt.get(c);let l=Li(n,s),h=l.getContext("2d"),u=Math.min(n,s)*.18;h.beginPath(),h.moveTo(u,0),h.lineTo(n-u,0),h.quadraticCurveTo(n,0,n,u),h.lineTo(n,s-u),h.quadraticCurveTo(n,s,n-u,s),h.lineTo(u,s),h.quadraticCurveTo(0,s,0,s-u),h.lineTo(0,u),h.quadraticCurveTo(0,0,u,0),h.closePath(),h.fillStyle=e,h.fill(),o&&(h.lineWidth=8,h.strokeStyle=o,h.stroke()),h.fillStyle=t,h.textAlign="center",h.textBaseline="middle",h.font=`700 ${r}px ${mx}`,a.forEach((f,x)=>h.fillText(f,n/2,s/2+(x-(a.length-1)/2)*r*1.2+r*.04));let d=Di(l);return Mt.set(c,d),d}function au(){if(Mt.has("cloud"))return Mt.get("cloud");let i=Li(256,128),e=i.getContext("2d"),t=(s,r,o)=>{let a=e.createRadialGradient(s,r,o*.2,s,r,o);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.7,"rgba(255,255,255,0.85)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(s-o,r-o,o*2,o*2)};t(70,80,44),t(120,64,56),t(180,78,46),t(128,92,40);let n=Di(i);return Mt.set("cloud",n),n}var ou={town:{skyTop:"#7fc6ff",skyBottom:"#eef9ff",fog:"#e3f3fc",fogDensity:.0013,sun:16773852,sunI:1.9,hemiSky:16777215,hemiGround:10932623,hemiI:1,ground:["#84cd60",["#77c253","#91d96c","#6db54c"]],mountain:"#7fae93",mountainFar:"#a7c9df"},highway:{skyTop:"#72bdff",skyBottom:"#f6fbff",fog:"#e6f2fb",fogDensity:.0011,sun:16774370,sunI:2,hemiSky:16777215,hemiGround:12179850,hemiI:1,ground:["#b3d866",["#a6cf5b","#c3e37a","#9bc74f"]],mountain:"#9dbc8c",mountainFar:"#b6d1e3"},city:{skyTop:"#86c8ff",skyBottom:"#ffe9d2",fog:"#f7e8da",fogDensity:.0014,sun:16769986,sunI:1.8,hemiSky:16777215,hemiGround:11712703,hemiI:1,ground:["#a4aab1",["#999fa7","#aeb4bb","#92989f"]],mountain:"#a2b2c3",mountainFar:"#c3d0dd"},snow:{skyTop:"#a4d2ff",skyBottom:"#f7fbff",fog:"#eff5fb",fogDensity:.0013,sun:16774632,sunI:2,hemiSky:16777215,hemiGround:14674162,hemiI:1,ground:["#f2f6fb",["#e8eef5","#fbfdff","#e1e9f2"]],mountain:"#ffffff",mountainFar:"#cfdfee"}};function cu(i,e){let t=new zt(1,1,7,1);t.translate(0,.5,0);let n=new ft({color:16777215,flatShading:!0,fog:!1,roughness:1}),s=new Jt(t,n,26),r=new Jt(t,n.clone(),22);s.frustumCulled=r.frustumCulled=!1;let o=new _t,a=new qe,c=(f,x,y,g,p,b,m,_)=>{for(let A=0;A<x;A++){let T=-g+2*g*(A+.5)/x+(Math.random()-.5)*60,R=y+Math.random()*120,P=p+Math.random()*(b-p),S=m+Math.random()*(_-m);o.position.set(T,-2,R),o.scale.set(S,P,S*(.8+Math.random()*.5)),o.rotation.set(0,Math.random()*6,0),o.updateMatrix(),f.setMatrixAt(A,o.matrix),f.setColorAt(A,a.set("#ffffff"))}f.instanceMatrix.needsUpdate=!0};c(s,26,620,900,60,150,110,220),c(r,22,900,1300,140,260,220,380),i.add(s,r);let l=au(),h=[];for(let f=0;f<14;f++){let x=new Be(new St(1,1),new Ct({map:l,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1})),y=60+Math.random()*90;x.scale.set(y,y*.5,1),x.position.set((Math.random()-.5)*900,70+Math.random()*80,300+Math.random()*500),x.userData.vx=(Math.random()*.5+.2)*(Math.random()<.5?-1:1),i.add(x),h.push(x)}function u(f){let x=ou[f]||ou.town,y=document.documentElement.style;return y.setProperty("--bg-top",x.skyTop),y.setProperty("--bg-bottom",x.skyBottom),i.fog=new Zr(x.fog,x.fogDensity),e.sun.color.set(x.sun),e.sun.intensity=x.sunI,e.hemi.color.set(x.hemiSky),e.hemi.groundColor.set(x.hemiGround),e.hemi.intensity=x.hemiI,s.material.color.set(x.mountain),r.material.color.set(x.mountainFar),x}function d(f,x){for(let y of h)y.position.x+=y.userData.vx*f,y.position.x>520&&(y.position.x=-520),y.position.x<-520&&(y.position.x=520),y.lookAt(e.camera.position.x,y.position.y,e.camera.position.z)}return{setTheme:u,update:d}}var je={road:{width:12,loop:600},speed:{vMax:40,accel:12,sprintAccel:24,brakeMax:30,boostMax:26,boostDecay:1.2,hit:6,comboStep:.06,comboCap:20,missBoost:.5,missSpeed:.8},gate:{stride:28,maxSpacing:240,stopDist:8,chase:1.2,vMin:8,easeDist:6,easeBrake:5,missCost:4,finishDist:45,coastDecel:28},rival:{paceFactor:1.3,sprint:2.2,pad:1,leadCap:.25,leadCapSpeed:.45,giveUpLead:.55,giveUpSpeed:1.8,behindCap:.12,behindSpeed:1.25},countdown:3,letters:{minNew:[2,4,3,3,3,3],minRecent:[0,1,1,1,1,2]},signsPerGate:[1,1,2,2,3,3],golden:[0,0,1,1,2,2],coins:{first:[20,40,60],bossMul:2,replay:10,golden:10,goldenBoss:20},starAcc:[.9,.97],practice:{minItems:4}},oi=["#e5484d","#f78b31","#f5c518","#3cb043","#2f7de1","#8b5cf6"],lu=["\u7EA2\u8272","\u6A59\u8272","\u9EC4\u8272","\u7EFF\u8272","\u84DD\u8272","\u7D2B\u8272"];function Hn(i,e){if(!i)return 0;let t=1;for(let n of je.starAcc)e>=n&&(t+=1);return t}var fn=je.road.width,Ks=720,Qc=-110,el=8;function hu(i){let e=Jc(),t=Jc({snowy:!0});for(let p of[e,t])p.repeat.set(1,Ks/el);let n=new ft({map:e,roughness:.95}),s=new Be(new St(fn,Ks).rotateX(-Math.PI/2).translate(0,0,Qc+Ks/2),n);s.receiveShadow=!0,i.add(s);let r=new ft({color:8703328,roughness:1}),o={},a=new Be(new St(5e3,5e3).rotateX(-Math.PI/2),r);a.position.y=-.04,i.add(a);let c=(p,b,m,_,A,T=Ks)=>{let R=new Be(new dt(p,b,T),new ft({color:m,roughness:.9}));return R.position.set(_,A,Qc+T/2),R.receiveShadow=!0,i.add(R),R},l={curbs:[c(.3,.16,15262940,-(fn/2)-.15,.08),c(.3,.16,15262940,fn/2+.15,.08)],walks:[c(4,.14,13488856,-(fn/2)-2.3,.07),c(4,.14,13488856,fn/2+2.3,.07)],banks:[c(2.2,.5,16185853,-(fn/2)-1.1,.25),c(2.2,.5,16185853,fn/2+1.1,.25)],rails:[c(.08,.26,12172998,-(fn/2)-.5,.62),c(.08,.26,12172998,fn/2+.5,.62)]},h=4,u=Math.floor((Ks-4)/h),d=new dt(.12,.7,.12),f=new Jt(d,new ft({color:15922165,roughness:.7}),2*u);f.instanceMatrix.setUsage(ri),f.frustumCulled=!1,i.add(f);let x=new _t;function y(p){n.map=p==="snow"?t:e,n.needsUpdate=!0;let b={town:["#84cd60",["#77c253","#91d96c","#6db54c"]],highway:["#b3d866",["#a6cf5b","#c3e37a","#9bc74f"]],city:["#a4aab1",["#999fa7","#aeb4bb","#92989f"]],snow:["#f2f6fb",["#e8eef5","#fbfdff","#e1e9f2"]]}[p],m=b[0];if(!o[m]){let A=ru(b[0],b[1]);A.repeat.set(400,400),o[m]=A}r.map=o[m],r.color.set(16777215),r.needsUpdate=!0;for(let[A,T]of Object.entries(l))for(let R of T)R.visible=!1;let _={town:["curbs"],highway:["rails"],city:["curbs","walks"],snow:["banks"]}[p]||[];for(let A of _)for(let T of l[A])T.visible=!0;f.visible=p==="highway"}function g(p){if(e.offset.y=p/el%1,t.offset.y=p/el%1,f.visible){let b=u*h,m=(p%h+h)%h,_=0;for(let A of[-1,1])for(let T=0;T<u;T++)x.position.set(A*(fn/2+.5),.35,Qc+2+((T*h-m)%b+b)%b),x.updateMatrix(),f.setMatrixAt(_++,x.matrix);f.instanceMatrix.needsUpdate=!0}}return y("town"),g(0),{setTheme:y,setDist:g,road:s,ground:a,width:fn}}var Ui=600,du=-70,uu=i=>((i%Ui+Ui)%Ui+Ui)%Ui+du,It=(i,e={})=>new ft({color:i,roughness:.85,...e}),gx=()=>new ft({color:16777215,roughness:.85,flatShading:!0});function fu(i){let e=Ii(20261216),t={},n={},s={},r={},o=new _t,a=new nt,c=new nt,l=new qe,h=null,u=0,d={box:new dt(1,1,1),sphere:new bn(1,10,8),trunk:new Mn(.14,.2,1.3,6),trunkTall:new Mn(.14,.2,2.6,6),crown:new aa(1.15,0),pine1:new zt(1.2,1.8,7),pine2:new zt(.92,1.6,7),pine3:new zt(.6,1.4,7),cap:new zt(.62,.45,7),roof:new zt(1,1,4).rotateY(Math.PI/4),pole:new Mn(1,1,1,8),rock:new sa(1,0),carrot:new zt(.09,.45,6).rotateX(Math.PI/2)},f={trunk:It(9132587),white:It(16250869),dark:It(2764598),glass:It(9421800,{roughness:.25,metalness:.3}),pole:It(9278620,{roughness:.5,metalness:.4}),lamp:It(16774864,{emissive:16773552,emissiveIntensity:1.4}),hay:It(14860362),brown:It(8015653),red:It(15026253,{emissive:15026253,emissiveIntensity:.6}),amber:It(16106776,{emissive:16106776,emissiveIntensity:.2}),green:It(3977283,{emissive:3977283,emissiveIntensity:1.6}),winA:new ft({map:Kc("#f4eadc","#5b86ad",4,6),roughness:.9}),winB:new ft({map:Kc("#e3ecf4","#3f6f94",5,8),roughness:.9}),tower:It(16054008,{roughness:.6})};function x(L){return t[L]=new gt,i.add(t[L]),t[L].visible=!1,n[L]=[],s[L]=[],r[L]=[],t[L]}function y(L,Z,ne){let ue=new Jt(L,Z,ne);return ue.instanceMatrix.setUsage(ri),ue.castShadow=!0,ue.receiveShadow=!1,ue.frustumCulled=!1,ue}function g(L,Z,ne){let ue=Z.map(V=>y(V.geo,V.tint?V.map?It(16777215,{map:V.map,roughness:.9}):gx():V.mat,ne.length));ne.forEach((V,se)=>{Z.forEach((U,X)=>{U.tint&&ue[X].setColorAt(se,l.set(V[U.tint]||"#ffffff"))})});for(let V of ue)V.instanceColor&&(V.instanceColor.needsUpdate=!0),t[L].add(V);n[L].push({meshes:ue,parts:Z,list:ne})}function p(L,Z,ne,ue,V){t[L].add(Z),s[L].push({obj:Z,at:ne,x:ue}),V&&r[L].push(V)}let b=(L,Z=.4)=>Array.from({length:L},(ne,ue)=>(ue+.5+(e()-.5)*2*Z)*(Ui/L)),m=()=>e()<.5?-1:1,_=["#ffe3b8","#ffd4e0","#d4e8ff","#fff5c7","#d8f4d8","#f2d8ff","#ffe0c8"],A=["#d9534f","#8b5a2b","#4a6fa5","#b5552d","#5e8c3a"],T=["#3f9e4d","#58b868","#2f8f3e","#6cc47a","#46a85a"],R=["#8fcf6a","#7fc25a","#a2d97a"],P=["#ff5a7a","#ffd23f","#ffffff","#ff9ad5","#6ec3ff"];function S(L){return[{geo:d.pole,mat:f.pole,pos:[0,2.3,0],scale:[.07,4.6,.07]},{geo:d.box,mat:f.pole,pos:[L*.55,4.55,0],scale:[1.2,.08,.08]},{geo:d.sphere,mat:f.lamp,pos:[L*1,4.45,0],scale:[.24,.2,.24]}]}function v(L,Z,ne,ue=3.2,V=1.6){let se=new gt,U=new Be(d.pole,f.pole);U.scale.set(.08,3.2,.08),U.position.y=1.6;let X=new Be(new St(ue,V),new Ct({map:gs(L,{bg:Z,fg:"#ffffff",font:56}),toneMapped:!1}));return X.position.y=3.4,X.rotation.y=Math.PI,se.add(U,X),se}x("town"),g("town",[{geo:d.box,mat:null,pos:[0,1.5,0],scale:[4.2,3,4.2],tint:"c"},{geo:d.roof,mat:null,pos:[0,3.75,0],scale:[3.2,1.6,3.2],tint:"roof"},{geo:d.box,mat:f.dark,pos:[0,.95,2.12],scale:[.9,1.9,.06]},{geo:d.box,mat:f.glass,pos:[-1.3,1.9,2.12],scale:[1,1,.06]},{geo:d.box,mat:f.glass,pos:[1.3,1.9,2.12],scale:[1,1,.06]}],b(22).map(L=>{let Z=m()*(12.5+e()*4);return{at:L,x:Z,ry:Z<0?Math.PI/2:-Math.PI/2,s:.9+e()*.4,c:wn(e,_),roof:wn(e,A)}}));let I=[{geo:d.trunk,mat:f.trunk,pos:[0,.65,0]},{geo:d.crown,mat:null,pos:[0,2,0],tint:"c"}];g("town",I,b(36).map(L=>({at:L,x:m()*(8.8+e()*7),s:.8+e()*.6,c:wn(e,T)}))),g("town",[{geo:d.sphere,mat:null,pos:[0,.5,0],scale:[.7,.55,.7],tint:"c"}],b(30).map(L=>({at:L,x:m()*7.6,s:.8+e()*.5,c:wn(e,T)}))),g("town",[{geo:d.sphere,mat:null,pos:[0,.22,0],scale:[.16,.16,.16],tint:"c"}],b(60).map(L=>({at:L,x:m()*(8.2+e()*1.4),c:wn(e,P)}))),g("town",[{geo:d.box,mat:f.white,pos:[0,.72,0],scale:[3.6,.3,.08]},{geo:d.box,mat:f.white,pos:[0,.42,0],scale:[3.6,.08,.08]}],b(24).map(L=>({at:L,x:m()*7.15}))),g("town",S(1),b(16).map((L,Z)=>({at:L,x:(Z%2?1:-1)*6.9,ry:Z%2?Math.PI:0}))),p("town",v(["\u52A0\u6CB9\u7AD9"],"#ff6b35"),100,-10.5),p("town",v(["\u5C0F\u9547","\u6B22\u8FCE\u4F60"],"#2f7de1"),360,10.5),x("highway"),g("highway",[{geo:d.sphere,mat:f.hay,pos:[0,.9,0],scale:[1.5,1.05,1.5]}],b(20).map(L=>({at:L,x:m()*(15+e()*14),s:.8+e()*.6}))),g("highway",[{geo:d.trunkTall,mat:f.trunk,pos:[0,1.3,0]},{geo:d.sphere,mat:null,pos:[0,3.4,0],scale:[.85,2.5,.85],tint:"c"}],b(30).map(L=>({at:L,x:m()*(9.5+e()*5),s:.8+e()*.5,c:wn(e,R)})));for(let[L,Z]of[[60,-1],[180,1],[300,-1],[420,1],[540,-1]]){let ne=new gt,ue=new Be(new zt(1.3,24,10),f.tower);ue.position.y=12;let V=new Be(d.box,f.tower);V.scale.set(1.2,1.2,2.4),V.position.set(0,24,.2);let se=new gt;for(let U=0;U<3;U++){let X=new Be(d.box,f.white);X.scale.set(.7,9,.16),X.position.y=4.5;let fe=new gt;fe.rotation.z=U*Math.PI*2/3,fe.add(X),se.add(fe)}se.position.set(0,24,-1.1),ne.add(ue,V,se),p("highway",ne,L,Z*(48+e()*22),U=>se.rotation.z+=U*.9)}p("highway",v(["\u670D\u52A1\u533A","2 km"],"#2e8b57"),120,9),p("highway",v(["\u51FA\u53E3","500 m"],"#2e8b57"),330,-9),p("highway",v(["\u9650\u901F","100"],"#d93025",2.4,2.4),480,9),x("city");let W=b(44,.3).map(L=>{let Z=m()*(18+e()*12);return{at:L,x:Z,ry:Z<0?Math.PI/2:-Math.PI/2,s:[8+e()*4,10+e()*22,8+e()*4],c:wn(e,_)}}),k=L=>[{geo:d.box,pos:[0,.5,0],scale:[1,1,1],tint:"c",map:L.map}];g("city",k(f.winA),W.filter((L,Z)=>Z%2===0)),g("city",k(f.winB),W.filter((L,Z)=>Z%2===1)),g("city",S(1),b(20).map((L,Z)=>({at:L,x:(Z%2?1:-1)*7.3,ry:Z%2?Math.PI:0}))),g("city",[{geo:d.pole,mat:f.pole,pos:[0,2.5,0],scale:[.07,5,.07]},{geo:d.box,mat:f.dark,pos:[0,4.5,0],scale:[.5,1.35,.4]},{geo:d.sphere,mat:f.red,pos:[0,4.95,-.21],scale:[.15,.15,.15]},{geo:d.sphere,mat:f.amber,pos:[0,4.5,-.21],scale:[.15,.15,.15]},{geo:d.sphere,mat:f.green,pos:[0,4.05,-.21],scale:[.15,.15,.15]}],b(10).map((L,Z)=>({at:L,x:(Z%2?1:-1)*7}))),g("city",[{geo:d.box,mat:It(4878245),pos:[0,2.7,0],scale:[3.2,.16,1.8]},{geo:d.pole,mat:f.pole,pos:[-1.4,1.35,.7],scale:[.06,2.7,.06]},{geo:d.pole,mat:f.pole,pos:[1.4,1.35,.7],scale:[.06,2.7,.06]},{geo:d.box,mat:f.glass,pos:[0,1.4,.75],scale:[2.9,2.2,.05]}],b(4).map((L,Z)=>({at:L,x:(Z%2?1:-1)*9.6,ry:Z%2?Math.PI:0}))),g("city",I,b(24).map(L=>({at:L,x:m()*8.6,s:.55+e()*.25,c:wn(e,T)}))),x("snow"),g("snow",[{geo:d.trunk,mat:f.trunk,pos:[0,.65,0]},{geo:d.pine1,mat:It(3112271),pos:[0,1.25,0]},{geo:d.pine2,mat:It(3837788),pos:[0,2.25,0]},{geo:d.pine3,mat:It(3112271),pos:[0,3.15,0]},{geo:d.cap,mat:f.white,pos:[0,3.6,0]}],b(70).map(L=>({at:L,x:m()*(8.6+e()*22),s:.7+e()*.8}))),g("snow",[{geo:d.rock,mat:null,pos:[0,.35,0],tint:"c"}],b(18).map(L=>({at:L,x:m()*(9.5+e()*9),s:.5+e()*.9,ry:e()*6,c:wn(e,["#9aa3ad","#8791a0","#b3bbc4"])}))),g("snow",[{geo:d.sphere,mat:f.white,pos:[0,.7,0],scale:[.7,.7,.7]},{geo:d.sphere,mat:f.white,pos:[0,1.62,0],scale:[.46,.46,.46]},{geo:d.carrot,mat:It(16223025),pos:[0,1.68,.5]},{geo:d.box,mat:f.dark,pos:[0,2.12,0],scale:[.5,.38,.5]}],b(6).map((L,Z)=>({at:L,x:(Z%2?1:-1)*8.8,ry:Z%2?-Math.PI/2:Math.PI/2}))),g("snow",[{geo:d.pole,mat:f.brown,pos:[0,.45,0],scale:[.08,.9,.08]}],b(40).map((L,Z)=>({at:L,x:(Z%2?1:-1)*7.4})));function G(L){h=L;for(let[Z,ne]of Object.entries(t))ne.visible=Z===L;q()}function te(L){u=L,q()}function q(){let L=n[h];if(L){for(let Z of L){Z.list.forEach((ne,ue)=>{o.position.set(ne.x,0,uu(ne.at-u)),o.rotation.set(0,ne.ry||0,0),Array.isArray(ne.s)?o.scale.set(ne.s[0],ne.s[1],ne.s[2]):o.scale.setScalar(ne.s||1),o.updateMatrix(),Z.parts.forEach((V,se)=>{let U=V.scale||[1,1,1];a.makeScale(U[0],U[1],U[2]),a.setPosition(V.pos[0],V.pos[1],V.pos[2]),c.multiplyMatrices(o.matrix,a),Z.meshes[se].setMatrixAt(ue,c)})});for(let ne of Z.meshes)ne.instanceMatrix.needsUpdate=!0}for(let Z of s[h]){let ne=uu(Z.at-u);Z.obj.position.set(Z.x,0,ne),Z.obj.visible=ne>du+2}}}function le(L,Z){for(let ne of r[h]||[])ne(L,Z)}return{setTheme:G,setDist:te,update:le,LOOP:Ui}}var xx=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    vColor = aColor;
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    mv.xy += position.xy * aSize;
    gl_Position = projectionMatrix * mv;
  }
`,_x=`
  varying vec2 vUv;
  varying float vAlpha;
  varying vec3 vColor;
  uniform float uSoft;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float a = smoothstep(1.0, uSoft, d) * vAlpha;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vColor, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,js=class{constructor(e,{additive:t=!1,soft:n=.1}={}){this.count=e,this.n=0;let s=a=>new Float32Array(e*a);this.x=s(1),this.y=s(1),this.z=s(1),this.vx=s(1),this.vy=s(1),this.vz=s(1),this.life=s(1),this.maxLife=s(1),this.size=s(1),this.grow=s(1),this.alpha=s(1),this.r=s(1),this.g=s(1),this.b=s(1),this.drag=s(1),this.grav=s(1),this.flowZ=0;let r=new St(1,1);this.aSize=new si(s(1),1),this.aAlpha=new si(s(1),1),this.aColor=new si(s(3),3),r.setAttribute("aSize",this.aSize),r.setAttribute("aAlpha",this.aAlpha),r.setAttribute("aColor",this.aColor);let o=new en({uniforms:{uSoft:{value:n}},vertexShader:xx,fragmentShader:_x,transparent:!0,depthWrite:!1,blending:t?rs:Qn});this.mesh=new Jt(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0,this.m4=new nt,this.mesh.instanceMatrix.setUsage(ri)}spawn(e,t,n,s,r,o,a){if(this.n>=this.count)return;let c=this.n++;this.x[c]=e,this.y[c]=t,this.z[c]=n,this.vx[c]=s,this.vy[c]=r,this.vz[c]=o,this.life[c]=0,this.maxLife[c]=a.life,this.size[c]=a.size,this.grow[c]=a.grow||0,this.alpha[c]=a.alpha,this.r[c]=a.r,this.g[c]=a.g,this.b[c]=a.b,this.drag[c]=a.drag||0,this.grav[c]=a.grav||0}update(e){let t=0,n=this.flowZ*e;for(;t<this.n;){if(this.life[t]+=e,this.life[t]>=this.maxLife[t]){let a=--this.n;if(t!==a)for(let c of["x","y","z","vx","vy","vz","life","maxLife","size","grow","alpha","r","g","b","drag","grav"])this[c][t]=this[c][a];continue}let o=1-Math.min(1,this.drag[t]*e);this.vx[t]*=o,this.vz[t]*=o,this.vy[t]=this.vy[t]*o+this.grav[t]*e,this.x[t]+=this.vx[t]*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e-n,this.size[t]+=this.grow[t]*e,t++}let s=this.life,r=this.maxLife;for(let o=0;o<this.n;o++){let a=s[o]/r[o];this.m4.makeTranslation(this.x[o],this.y[o],this.z[o]),this.mesh.setMatrixAt(o,this.m4),this.aSize.array[o]=this.size[o],this.aAlpha.array[o]=this.alpha[o]*(1-a)*Math.min(1,a*8),this.aColor.array[o*3]=this.r[o],this.aColor.array[o*3+1]=this.g[o],this.aColor.array[o*3+2]=this.b[o]}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.aColor.needsUpdate=!0}};function pu(i){let e=new js(500,{soft:.05}),t=new js(400,{additive:!0,soft:.35}),n=new js(700,{soft:.2});i.add(e.mesh,t.mesh,n.mesh);let s=!1,r=0,o=a=>(Math.random()-.5)*2*a;return{boost(a){for(let c of a)for(let l=0;l<2;l++){let h=Math.random()<.5;t.spawn(c.x+o(.1),c.y+o(.1),c.z,o(1.2),o(1.2),-5-Math.random()*4,{life:.25+Math.random()*.25,size:.32,grow:.5,alpha:.9,r:h?1:.4,g:h?.65:.8,b:h?.2:1,drag:3})}},miss(a,c,l){for(let h=0;h<12;h++)e.spawn(a+o(.5),c,l-.4,o(1.5),1+Math.random()*2,-1-Math.random()*2,{life:.9+Math.random()*.6,size:.5,grow:2.4,alpha:.55,r:.12,g:.12,b:.13,drag:1.5,grav:.6})},spray(a,c,l){e.spawn(a+o(.4),c,l,o(1.5),.8+Math.random()*1.5,-2-Math.random()*3,{life:.6+Math.random()*.4,size:.4,grow:2.2,alpha:.5,r:.95,g:.97,b:1,drag:2,grav:1.5})},setSnow(a){s=a,a||(n.n=0)},reset(){e.n=0,t.n=0,n.n=0},update(a,c=0){if(s)for(n.flowZ=c,r-=a;r<=0;)r+=.012,n.spawn(o(40),8+Math.random()*16,5+Math.random()*90,o(.6),-1.6-Math.random()*1.4,o(.6),{life:9,size:.14,alpha:.9,r:1,g:1,b:1,drag:0});e.update(a),t.update(a),n.update(a)}}}function mu(i){let e=i.getContext("2d"),t=Array.from({length:70},()=>({a:Math.random()*Math.PI*2,r:.3+Math.random()*.9,len:.08+Math.random()*.25,w:1+Math.random()*2,sp:.8+Math.random()*1.6})),n=0,s=0;return{draw(r,o){let a=i.clientWidth,c=i.clientHeight;if((a!==n||c!==s)&&(n=i.width=a,s=i.height=c),e.clearRect(0,0,n,s),o<.03)return;let l=n/2,h=s*.42,u=Math.hypot(n,s)*.6;e.lineCap="round";for(let d of t){d.r+=d.sp*o*r*1.8,d.r>1.3&&(d.r=.28+Math.random()*.2,d.a=Math.random()*Math.PI*2);let f=l+Math.cos(d.a)*d.r*u,x=h+Math.sin(d.a)*d.r*u,y=l+Math.cos(d.a)*(d.r+d.len*(.3+o))*u,g=h+Math.sin(d.a)*(d.r+d.len*(.3+o))*u;e.strokeStyle=`rgba(255,255,255,${(Math.min(1,(d.r-.25)*1.4)*o*.55).toFixed(3)})`,e.lineWidth=d.w,e.beginPath(),e.moveTo(f,x),e.lineTo(y,g),e.stroke()}}}}var xs=new D,tl=new D;function gu(i){let e={mode:"chase",pos:new D(0,3.6,-8.5),look:new D(0,1.4,12),fov:58,shake:0,kick:0,orbitA:.6,ready:!1,focus:new D(0,1,0),orbitR:9.5,orbitH:3.2};function t(o){e.shake=Math.min(1.5,e.shake+o)}function n(o){e.kick=Math.min(1,e.kick+o)}function s(o,{angle:a,radius:c,height:l,focus:h}={}){e.mode=o,e.ready=!1,a!==void 0&&(e.orbitA=a),c&&(e.orbitR=c),l!==void 0&&(e.orbitH=l),h&&e.focus.copy(h),e.shake=0,e.kick=0}function r(o,{speed:a=0,speedMax:c=40,time:l=0,orbitSpeed:h=.35}={}){let u=58;if(e.shake=Math.max(0,e.shake-o*2.2),e.kick*=Math.exp(-o*5),e.mode==="orbit"){if(e.orbitA+=o*h,xs.set(e.focus.x+Math.sin(e.orbitA)*e.orbitR,e.focus.y+e.orbitH,e.focus.z+Math.cos(e.orbitA)*e.orbitR),!e.ready)e.pos.copy(xs),e.look.copy(e.focus);else{let x=1-Math.exp(-4*o);e.pos.lerp(xs,x),e.look.lerp(e.focus,x*2)}u=46}else{let x=Wt(a/c,0,1),y=8.6+x*2.4+e.kick*.5,g=4.2+x*.7;xs.set(0,g,-y),tl.set(0,.2,10+x*6),e.ready?(e.pos.lerp(xs,1-Math.exp(-7*o)),e.look.lerp(tl,1-Math.exp(-11*o))):(e.pos.copy(xs),e.look.copy(tl)),u=58+14*x*x+7*e.kick}e.fov=ai(e.fov,u,5,o),i.fov=e.fov,i.updateProjectionMatrix(),i.position.copy(e.pos);let d=e.shake,f=l*47;d>.001&&(i.position.x+=Math.sin(f*1.3)*d*.22,i.position.y+=Math.sin(f*1.7+1)*d*.18,i.position.z+=Math.cos(f*1.1+2)*d*.2),i.lookAt(e.look),d>.001&&(i.rotation.z+=Math.sin(f*2.3)*d*.02),e.ready=!0}return{update:r,addShake:t,kick:n,setMode:s,state:e}}function xu(){let i={enabled:!0},e=null,t=null,n=null,s=null,r=!1;function o(){if(e)return!0;if(!r)return!1;let x=window.AudioContext||window.webkitAudioContext;if(!x)return!1;try{e=new x}catch{return!1}t=e.createGain(),t.gain.value=.9,t.connect(e.destination);let y=e.sampleRate;n=e.createBuffer(1,y,e.sampleRate);let g=n.getChannelData(0);for(let p=0;p<y;p++)g[p]=Math.random()*2-1;return!0}function a(x,y,{type:g="sine",gain:p=.18,delay:b=0,to:m=null}={}){let _=e.currentTime+b,A=e.createOscillator(),T=e.createGain();A.type=g,A.frequency.setValueAtTime(x,_),m&&A.frequency.exponentialRampToValueAtTime(m,_+y),T.gain.setValueAtTime(1e-4,_),T.gain.exponentialRampToValueAtTime(p,_+.012),T.gain.exponentialRampToValueAtTime(1e-4,_+y),A.connect(T),T.connect(t),A.start(_),A.stop(_+y+.02)}function c(x,{gain:y=.2,delay:g=0,from:p=1200,to:b=300,q:m=.8,type:_="lowpass"}={}){let A=e.currentTime+g,T=e.createBufferSource();T.buffer=n,T.loop=!0;let R=e.createBiquadFilter();R.type=_,R.Q.value=m,R.frequency.setValueAtTime(p,A),R.frequency.exponentialRampToValueAtTime(Math.max(40,b),A+x);let P=e.createGain();P.gain.setValueAtTime(1e-4,A),P.gain.exponentialRampToValueAtTime(y,A+.02),P.gain.exponentialRampToValueAtTime(1e-4,A+x),T.connect(R),R.connect(P),P.connect(t),T.start(A),T.stop(A+x+.05)}let l={click:()=>a(720,.07,{type:"triangle",gain:.08}),key:(x=0)=>{let y=523.25*Math.pow(2,Math.min(x,12)/12);a(y,.07,{type:"triangle",gain:.09}),a(y*2,.05,{type:"sine",gain:.04})},pop:()=>a(660,.12,{gain:.12,to:990}),gate:()=>{c(.5,{gain:.22,from:300,to:2400,type:"bandpass",q:1.2}),a(523.25,.16,{delay:.05}),a(783.99,.3,{delay:.17})},miss:()=>{a(140,.22,{type:"square",gain:.09,to:90}),c(.25,{gain:.12,from:900,to:200})},coin:(x=0)=>{a(1318.5,.08,{type:"square",gain:.05,delay:x}),a(1760,.18,{type:"square",gain:.05,delay:x+.07})},golden:()=>[1046.5,1318.5,1568,2093].forEach((x,y)=>a(x,.14,{delay:y*.06,gain:.1})),star:(x=0)=>a(1046.5*Math.pow(2,x*.25),.22,{gain:.12,type:"triangle"}),beep:()=>a(880,.12,{type:"square",gain:.06}),go:()=>a(1320,.4,{type:"square",gain:.07}),honk:()=>{a(392,.22,{type:"sawtooth",gain:.06}),a(494,.22,{type:"sawtooth",gain:.06})},win:()=>[523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5].forEach((x,y)=>a(x,.2,{delay:y*.12,type:"triangle"})),lose:()=>[392,349.23,293.66].forEach((x,y)=>a(x,.35,{delay:y*.25,type:"sine",gain:.14})),buy:()=>{c(.15,{gain:.1,from:2e3,to:4e3,type:"bandpass",q:2}),l.coin(.1)}};function h(x,y){!i.enabled||!l[x]||o()&&(e.state==="suspended"&&e.resume(),l[x](y))}function u(x,y,g){if(!i.enabled||!o())return;if(!s){let m=e.createOscillator(),_=e.createOscillator();m.type="sawtooth",_.type="sawtooth";let A=e.createBiquadFilter();A.type="lowpass",A.frequency.value=300;let T=e.createGain();T.gain.value=0,m.connect(A),_.connect(A),A.connect(T),T.connect(t),m.start(),_.start(),s={o1:m,o2:_,f:A,g:T}}let p=e.currentTime,b=g?.035+.03*x:0;s.g.gain.setTargetAtTime(b,p,.1),s.o1.frequency.setTargetAtTime(55+120*x+(y?30:0),p,.08),s.o2.frequency.setTargetAtTime(82+180*x+(y?45:0),p,.08),s.f.frequency.setTargetAtTime(280+900*x,p,.1)}function d(x){i.enabled=x,!x&&s&&s.g.gain.setTargetAtTime(0,e.currentTime,.05)}let f=()=>{r=!0,i.enabled&&o()};return document.addEventListener("pointerdown",f,{passive:!0}),document.addEventListener("keydown",f),{play:h,setEnabled:d,engine:u,state:i,ctxState:()=>e?e.state:"none"}}function _u(){let i={enabled:!0},e=[],t=typeof window<"u"&&"speechSynthesis"in window&&typeof SpeechSynthesisUtterance<"u",n=()=>{try{e=t?window.speechSynthesis.getVoices():[]}catch{e=[]}};if(t){n();try{window.speechSynthesis.addEventListener("voiceschanged",n)}catch{}}function s(a){if(!i.enabled||!t||!a)return!1;try{let c=window.speechSynthesis;c.cancel();let l=new SpeechSynthesisUtterance(a);l.lang="en-US",l.rate=.85,l.pitch=1.05;let h=e.find(u=>/^en[-_]US/i.test(u.lang))||e.find(u=>/^en/i.test(u.lang));return h&&(l.voice=h),c.speak(l),!0}catch{return!1}}function r(){if(t)try{window.speechSynthesis.cancel()}catch{}}function o(a){i.enabled=a,a||r()}return{speak:s,cancel:r,setEnabled:o,state:i,get available(){return t},get voiceCount(){return e.length}}}var yx=[{id:1,name:"\u5B57\u6BCD",kind:"letters",scene:"town",sceneName:"\u5C0F\u9547\u516C\u8DEF",rival:{name:"\u90AE\u8F66\u53D4\u53D4",car:"mail",rate:.55},counts:[18,16,18,20,26,30]},{id:2,name:"\u82F1\u6587\u5355\u8BCD",kind:"en",scene:"highway",sceneName:"\u7530\u91CE\u9AD8\u901F",rival:{name:"\u95EA\u7535\u8F66\u961F",car:"racer",rate:.62},bands:[[3,3],[3,4],[4,5],[5,6],[6,7],[7,9]],counts:[8,9,10,11,12,14]},{id:3,name:"\u4E2D\u6587\u5355\u5B57",kind:"zh1",scene:"city",sceneName:"\u57CE\u5E02\u5927\u9053",rival:{name:"\u561F\u561F\u8B66\u957F",car:"police",rate:.8},bands:[[1,2],[2,2],[2,3],[3,3],[3,4],[1,6]],counts:[10,11,12,13,14,16]},{id:4,name:"\u4E2D\u6587\u591A\u5B57",kind:"zh2",scene:"snow",sceneName:"\u96EA\u5C71\u62C9\u529B",rival:{name:"\u96EA\u8C79",car:"rally",rate:.85},bands:[[2,2],[2,2],[2,3],[3,3],[3,4],[4,4]],counts:[8,9,10,9,8,8]}],nl=yx.map(i=>({id:i.id,name:i.name,kind:i.kind,scene:i.scene,sceneName:i.sceneName,rival:i.rival,levels:i.counts.map((e,t)=>({id:`${i.id}-${t+1}`,stage:i.id,index:t,kind:i.kind,band:i.bands?i.bands[t]:null,count:e,signs:je.signsPerGate[t],golden:je.golden[t],boss:t===5,scene:i.scene,sceneName:i.sceneName,rival:i.rival,stageName:i.name}))})),it=nl.flatMap(i=>i.levels),ci=i=>it.find(e=>e.id===i)||null;function il(i){if(i.kind==="letters")return["\u57FA\u51C6\u952E","\u52A0\u4E0A E\u3001I","\u52A0\u4E0A G H R U","\u52A0\u4E0A T O N V","\u52A0\u4E0A M C Y W B","\u52A0\u4E0A P Q X Z"][i.index];if(i.kind==="en"){let[n,s]=i.band;return s>n?`${n}\u2013${s} \u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD`:`${n} \u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD`}if(i.kind==="zh1"){let[n,s]=i.band;return s>n&&s<6?`${n}\u2013${s} \u4E2A\u5B57\u6BCD\u7684\u62FC\u97F3`:s>=6?"\u957F\u77ED\u62FC\u97F3\u6DF7\u5408":`${n} \u4E2A\u5B57\u6BCD\u7684\u62FC\u97F3`}let[e,t]=i.band;return t>e?`${e}\u2013${t} \u4E2A\u5B57\u7684\u8BCD\u8BED`:`${e} \u4E2A\u5B57\u7684\u8BCD\u8BED`}function ga(i){let e=i.kind==="letters"&&i.index===5?"\u5168\u952E\u76D8\u5927\u6DF7\u6218\uFF08\u65B0\u5B66 P\u3001Q\u3001X\u3001Z\uFF09":il(i);return`\u7B2C ${i.index+1} \u5173 \xB7 ${e}`}var pn=[{id:"sedan",kind:"sedan",name:"\u5C0F\u8F7F\u8F66",price:0,desc:"\u4F60\u7684\u7B2C\u4E00\u8F86\u8F66\uFF0C\u7A33\u7A33\u5F53\u5F53"},{id:"taxi",kind:"taxi",name:"\u51FA\u79DF\u8F66",price:150,desc:"\u62DB\u624B\u5C31\u505C"},{id:"bus",kind:"bus",name:"\u6821\u8F66",price:180,desc:"\u63A5\u9001\u5C0F\u670B\u53CB\u7684\u5927\u9EC4\u8F66"},{id:"icecream",kind:"icecream",name:"\u51B0\u6FC0\u51CC\u8F66",price:200,desc:"\u8F66\u9876\u6709\u4E2A\u5927\u751C\u7B52"},{id:"tanker",kind:"tanker",name:"\u6CB9\u7F50\u8F66",price:220,desc:"\u80CC\u7740\u4E00\u4E2A\u5927\u6CB9\u7F50"},{id:"suv",kind:"suv",name:"\u8D8A\u91CE\u8F66",price:260,desc:"\u5927\u8F6E\u80CE\uFF0C\u54EA\u513F\u90FD\u80FD\u5F00"},{id:"ambulance",kind:"ambulance",name:"\u6551\u62A4\u8F66",price:300,desc:"\u5600\u561F\u5600\u561F\uFF0C\u8BF7\u8BA9\u4E00\u8BA9"},{id:"police",kind:"police",name:"\u8B66\u8F66",price:350,desc:"\u7EA2\u84DD\u706F\u4E00\u95EA\u4E00\u95EA"},{id:"fire",kind:"fire",name:"\u6D88\u9632\u8F66",price:450,desc:"\u5E26\u7740\u957F\u68AF\u5B50\u53BB\u6551\u706B"},{id:"f1",kind:"f1",name:"F1 \u8D5B\u8F66",price:600,desc:"\u5168\u573A\u6700\u5FEB"}],xa=i=>pn.find(e=>e.id===i)||pn[0];var yu="typing-rally.v1";function _a(){return{v:1,stars:{},cleared:{},coins:0,owned:["sedan"],car:"sedan",colors:{sedan:0},settings:{sfx:!0,speech:!0,keyboard:!0},tutorialSeen:!1,mistakes:{}}}function vx(){try{let i=window.localStorage,e="__typing-rally__";return i.setItem(e,"1"),i.removeItem(e),i}catch{return null}}function Ni(i){let e=_a(),t=!0,n=i===void 0?vx():i;try{let a=n&&n.getItem(yu);a&&(e={..._a(),...JSON.parse(a)})}catch{t=!1,e=_a()}e.owned.includes("sedan")||e.owned.unshift("sedan");function s(){if(!(!t||!n))try{n.setItem(yu,JSON.stringify(e))}catch{t=!1}}let r=a=>it.findIndex(c=>c.id===a),o={get data(){return e},get persistent(){return t},stars:a=>e.stars[a]||0,totalStars:()=>it.reduce((a,c)=>a+(e.stars[c.id]||0),0),stageStars:a=>it.filter(c=>c.stage===a).reduce((c,l)=>c+(e.stars[l.id]||0),0),unlocked:a=>{let c=r(a);return c===0||c>0&&(e.stars[it[c-1].id]||0)>=1},nextLevel:a=>{let c=r(a);return c>=0&&c+1<it.length?it[c+1].id:null},applyResult(a,c){let l=it[r(a)];if(c.practice)return{coins:0,stars:o.stars(a),newBest:!1,firstClear:!1,goldenCoins:0};let h=e.stars[a]||0,u=Math.max(h,c.stars||0);e.stars[a]=u;let d=c.win&&!e.cleared[a];c.win&&(e.cleared[a]=!0);let f=l&&l.boss,x=c.goldenOk*(f?je.coins.goldenBoss:je.coins.golden),y=0;return c.win&&(y=d?je.coins.first[Math.max(0,(c.stars||1)-1)]*(f?je.coins.bossMul:1):je.coins.replay),y+=x,e.coins+=y,s(),{coins:y,stars:u,newBest:u>h,firstClear:d,goldenCoins:x}},coins:()=>e.coins,owned:a=>e.owned.includes(a),buy:a=>{let c=xa(a);return e.owned.includes(a)||e.coins<c.price?!1:(e.coins-=c.price,e.owned.push(a),s(),!0)},car:()=>e.car,setCar:a=>{e.owned.includes(a)&&(e.car=a,s())},colorOf:a=>e.colors[a]||0,setColor:(a,c)=>{e.owned.includes(a)&&c>=0&&c<oi.length&&(e.colors[a]=c,s())},setting:a=>a in e.settings?e.settings[a]:!0,setSetting:(a,c)=>{e.settings[a]=!!c,s()},tutorialSeen:()=>e.tutorialSeen,setTutorialSeen:()=>{e.tutorialSeen=!0,s()},setMistakes:(a,c)=>{e.mistakes[a]=c||[],s()},mistakes:a=>e.mistakes[a]||[],reset:()=>{e=_a(),s()}};return o}function vu(){return{gates:[],gi:0,locked:null,correct:0,wrong:0,combo:0,maxCombo:0,keyErrors:{},goldenOk:0,goldenLost:0}}function mn(){let i=vu();function e(l){Object.assign(i,vu()),i.gates=l.map(h=>({at:h.at,signs:h.signs.map(u=>({...u,pos:0,errors:0,done:!1,goldenLost:!1}))}))}let t=()=>i.gates[i.gi]||null;function n(l,h){i.wrong+=1,i.combo=0,i.keyErrors[l]=(i.keyErrors[l]||0)+1,h&&(h.errors+=1,h.golden&&!h.goldenLost&&(h.goldenLost=!0,i.goldenLost+=1))}function s(l){if(typeof l!="string"||!/^[a-z]$/.test(l))return{type:"ignored",ch:l};let h=t();if(!h)return{type:"ignored",ch:l};let u=i.locked;if(!u){let d=h.signs.filter(f=>!f.done&&f.text[0]===l);if(!d.length)return n(l,h.signs.find(f=>!f.done)||null),{type:"miss",ch:l,sign:null};u=d[0],i.locked=u}return u.text[u.pos]!==l?(n(l,u),{type:"miss",ch:l,sign:u}):(u.pos+=1,i.correct+=1,i.combo+=1,i.combo>i.maxCombo&&(i.maxCombo=i.combo),u.pos<u.text.length?{type:"hit",ch:l,sign:u}:(u.done=!0,i.locked=null,u.golden&&!u.goldenLost&&(i.goldenOk+=1),h.signs.every(d=>d.done)?(i.gi+=1,{type:"gateDone",ch:l,sign:u}):{type:"signDone",ch:l,sign:u}))}function r(){let l=t();if(!l)return[];if(i.locked)return[i.locked.text[i.locked.pos]];let h=[];for(let u of l.signs)!u.done&&!h.includes(u.text[0])&&h.push(u.text[0]);return h}let o=l=>({text:l.text,pos:l.pos,done:l.done,errors:l.errors,golden:l.golden,goldenLost:l.goldenLost,kind:l.kind,label:l.label});function a(){let l=t(),h=i.correct+i.wrong;return{gateIndex:i.gi,gateCount:i.gates.length,finished:i.gi>=i.gates.length,gate:l?{at:l.at,signs:l.signs.map(o)}:null,locked:i.locked?o(i.locked):null,correct:i.correct,wrong:i.wrong,combo:i.combo,maxCombo:i.maxCombo,keyErrors:{...i.keyErrors},goldenOk:i.goldenOk,goldenLost:i.goldenLost,accuracy:h?i.correct/h:1,expected:r()}}function c(){let l=[];for(let h of i.gates)for(let u of h.signs)u.errors>0&&l.push(u.item);return l}return{load:e,key:s,expected:r,gate:t,mistakes:c,snapshot:a,state:i}}function _s(i,e=je){let t={state:"idle",level:null,practice:!1,dist:0,speed:0,target:0,sprint:!1,boost:0,stopped:!1,time:0,cd:0,rival:{dist:0,speed:0,pace:0,lead:0,mode:"even"},result:null,events:[]};function n(c,{practice:l=!1}={}){i.load(c.gates);let h=c.gates[0];Object.assign(t,{state:"countdown",level:c,practice:l,dist:0,speed:0,sprint:!1,boost:0,stopped:!1,time:0,target:h?h.at-e.gate.stopDist:c.length,cd:e.countdown,result:null,events:[]}),Object.assign(t.rival,{dist:0,speed:0,pace:l?0:c.pace,lead:0,mode:"even"}),t.events.push("countdown")}function s(c){if(t.state!=="running")return{type:"ignored",ch:c};let l=i.gate(),h=i.key(c),u=e.speed,d=e.gate,f=(x=0)=>t.boost=Math.min(u.boostMax,t.boost+u.hit*(1+u.comboStep*Math.min(i.state.combo,u.comboCap))+x);return h.type==="hit"||h.type==="signDone"?(f(),t.target=Math.min(l.at-d.stopDist,t.target+d.stride)):h.type==="gateDone"?(f(u.hit),t.target=l.at,i.gate()||(t.target=t.level.length,t.sprint=!0)):h.type==="miss"&&(t.boost*=u.missBoost,t.speed*=u.missSpeed,t.target=Math.max(t.dist,t.target-d.missCost)),t.events.push(h.type),h}function r(c){if(t.state==="countdown"){t.cd-=c,t.cd<=0&&(t.state="running",t.events.push("go"));return}if(t.state!=="running"){t.state==="finished"&&t.speed>0&&(t.speed=Math.max(0,t.speed-e.gate.coastDecel*c),t.dist+=t.speed*c,t.stopped=t.speed===0);return}t.time+=c;let l=e.speed,h=e.gate,u=t.level.length;t.boost*=Math.exp(-c/l.boostDecay);let d=i.gate(),f=0,x=l.accel;if(!d)f=l.vMax,x=l.sprintAccel;else{let m=t.target-t.dist;m>.05&&(f=Wt(m/h.chase,h.vMin,l.vMax),m<h.easeDist&&(f=Math.min(f,Math.sqrt(2*h.easeBrake*m))))}t.speed+=Wt(f-t.speed,-l.brakeMax*c,x*c),f===0&&t.speed<.3&&(t.speed=0);let y=t.dist+t.speed*c;d&&y>=t.target?(t.dist=t.target,f<1&&(t.speed=0)):t.dist=y,t.stopped=!!d&&t.speed<.5&&t.target-t.dist<.5;let g=e.rival,p=t.rival.dist-t.dist,b=1;t.rival.mode="even",t.practice||(p>u*g.giveUpLead?(b=g.giveUpSpeed,t.rival.mode="rush"):p>u*g.leadCap?(b=g.leadCapSpeed,t.rival.mode="wait"):p<-u*g.behindCap&&(b=g.behindSpeed,t.rival.mode="chase")),t.rival.speed=ai(t.rival.speed,t.rival.pace*b,2,c),t.practice||(t.rival.dist=Math.min(u,t.rival.dist+t.rival.speed*c)),t.rival.lead=t.rival.dist-Math.min(t.dist,u),t.dist>=u-1e-6?o(!0):t.rival.dist>=u-1e-6&&o(!1)}function o(c){t.state="finished";let l=i.state,h=l.correct+l.wrong,u=h?l.correct/h:1;t.result={win:c,practice:t.practice,time:t.time,correct:l.correct,wrong:l.wrong,accuracy:u,maxCombo:l.maxCombo,keyErrors:{...l.keyErrors},goldenOk:l.goldenOk,goldenLost:l.goldenLost,mistakes:i.mistakes(),stars:t.practice?0:Hn(c,u),kpm:t.time>0?l.correct/t.time*60:0},t.events.push(c?"win":"lose")}return{start:n,type:s,step:r,finish:o,snapshot:()=>({state:t.state,practice:t.practice,dist:t.dist,speed:t.speed,target:t.target,sprint:t.sprint,boost:t.boost,stopped:t.stopped,time:t.time,cd:t.cd,length:t.level?t.level.length:0,rival:{dist:t.rival.dist,speed:t.rival.speed,pace:t.rival.pace,lead:t.rival.lead,mode:t.rival.mode},result:t.result,events:t.events.slice()}),state:t}}var Sn=[["a","s","d","f","j","k","l"],["e","i"],["g","h","r","u"],["t","o","n","v"],["m","c","y","w","b"],["p","q","x","z"]],m_="abcdefghijklmnopqrstuvwxyz".split("");function li(i){let e=new Set;for(let t=0;t<=i&&t<Sn.length;t++)for(let n of Sn[t])e.add(n);return[...e]}var ya=[{w:"cat",zh:"\u732B"},{w:"dog",zh:"\u72D7"},{w:"sun",zh:"\u592A\u9633"},{w:"red",zh:"\u7EA2\u8272"},{w:"big",zh:"\u5927\u7684"},{w:"bag",zh:"\u4E66\u5305"},{w:"hat",zh:"\u5E3D\u5B50"},{w:"pen",zh:"\u94A2\u7B14"},{w:"pig",zh:"\u732A"},{w:"cow",zh:"\u5976\u725B"},{w:"hen",zh:"\u6BCD\u9E21"},{w:"egg",zh:"\u9E21\u86CB"},{w:"bus",zh:"\u516C\u5171\u6C7D\u8F66"},{w:"car",zh:"\u5C0F\u6C7D\u8F66"},{w:"bed",zh:"\u5E8A"},{w:"box",zh:"\u76D2\u5B50"},{w:"cup",zh:"\u676F\u5B50"},{w:"fox",zh:"\u72D0\u72F8"},{w:"ant",zh:"\u8682\u8681"},{w:"bee",zh:"\u871C\u8702"},{w:"jam",zh:"\u679C\u9171"},{w:"leg",zh:"\u817F"},{w:"map",zh:"\u5730\u56FE"},{w:"owl",zh:"\u732B\u5934\u9E70"},{w:"rat",zh:"\u8001\u9F20"},{w:"six",zh:"\u516D"},{w:"ten",zh:"\u5341"},{w:"two",zh:"\u4E8C"},{w:"toy",zh:"\u73A9\u5177"},{w:"arm",zh:"\u624B\u81C2"},{w:"ear",zh:"\u8033\u6735"},{w:"eye",zh:"\u773C\u775B"},{w:"ice",zh:"\u51B0"},{w:"key",zh:"\u94A5\u5319"},{w:"mud",zh:"\u6CE5"},{w:"one",zh:"\u4E00"},{w:"run",zh:"\u8DD1"},{w:"sit",zh:"\u5750"},{w:"wet",zh:"\u6E7F\u7684"},{w:"yes",zh:"\u662F"},{w:"zoo",zh:"\u52A8\u7269\u56ED"},{w:"hot",zh:"\u70ED\u7684"},{w:"new",zh:"\u65B0\u7684"},{w:"old",zh:"\u65E7\u7684"},{w:"fly",zh:"\u98DE"},{w:"eat",zh:"\u5403"},{w:"pay",zh:"\u4ED8\u94B1"},{w:"lab",zh:"\u5B9E\u9A8C\u5BA4"},{w:"foot",zh:"\u811A"},{w:"milk",zh:"\u725B\u5976"},{w:"fish",zh:"\u9C7C"},{w:"bird",zh:"\u9E1F"},{w:"duck",zh:"\u9E2D\u5B50"},{w:"frog",zh:"\u9752\u86D9"},{w:"tree",zh:"\u6811"},{w:"book",zh:"\u4E66"},{w:"desk",zh:"\u4E66\u684C"},{w:"door",zh:"\u95E8"},{w:"girl",zh:"\u5973\u5B69"},{w:"hand",zh:"\u624B"},{w:"head",zh:"\u5934"},{w:"kite",zh:"\u98CE\u7B5D"},{w:"lion",zh:"\u72EE\u5B50"},{w:"moon",zh:"\u6708\u4EAE"},{w:"nose",zh:"\u9F3B\u5B50"},{w:"park",zh:"\u516C\u56ED"},{w:"rain",zh:"\u96E8"},{w:"ship",zh:"\u8F6E\u8239"},{w:"star",zh:"\u661F\u661F"},{w:"swim",zh:"\u6E38\u6CF3"},{w:"ball",zh:"\u7403"},{w:"bell",zh:"\u94C3"},{w:"cake",zh:"\u86CB\u7CD5"},{w:"coat",zh:"\u5916\u5957"},{w:"farm",zh:"\u519C\u573A"},{w:"gift",zh:"\u793C\u7269"},{w:"goat",zh:"\u5C71\u7F8A"},{w:"leaf",zh:"\u53F6\u5B50"},{w:"sand",zh:"\u6C99\u5B50"},{w:"snow",zh:"\u96EA"},{w:"tail",zh:"\u5C3E\u5DF4"},{w:"taxi",zh:"\u51FA\u79DF\u8F66"},{w:"wind",zh:"\u98CE"},{w:"wall",zh:"\u5899"},{w:"year",zh:"\u5E74"},{w:"bear",zh:"\u718A"},{w:"boat",zh:"\u5C0F\u8239"},{w:"body",zh:"\u8EAB\u4F53"},{w:"blue",zh:"\u84DD\u8272"},{w:"cool",zh:"\u51C9\u723D\u7684"},{w:"dark",zh:"\u9ED1\u6697\u7684"},{w:"face",zh:"\u8138"},{w:"fall",zh:"\u79CB\u5929"},{w:"fast",zh:"\u5FEB\u7684"},{w:"fire",zh:"\u706B"},{w:"food",zh:"\u98DF\u7269"},{w:"fork",zh:"\u53C9\u5B50"},{w:"game",zh:"\u6E38\u620F"},{w:"hair",zh:"\u5934\u53D1"},{w:"help",zh:"\u5E2E\u52A9"},{w:"home",zh:"\u5BB6"},{w:"jump",zh:"\u8DF3"},{w:"king",zh:"\u56FD\u738B"},{w:"lake",zh:"\u6E56"},{w:"lamp",zh:"\u53F0\u706F"},{w:"math",zh:"\u6570\u5B66"},{w:"name",zh:"\u540D\u5B57"},{w:"open",zh:"\u6253\u5F00"},{w:"pink",zh:"\u7C89\u8272"},{w:"road",zh:"\u8DEF"},{w:"rock",zh:"\u5CA9\u77F3"},{w:"room",zh:"\u623F\u95F4"},{w:"rose",zh:"\u73AB\u7470"},{w:"shoe",zh:"\u978B"},{w:"sing",zh:"\u5531\u6B4C"},{w:"song",zh:"\u6B4C\u66F2"},{w:"soup",zh:"\u6C64"},{w:"tall",zh:"\u9AD8\u7684"},{w:"tent",zh:"\u5E10\u7BF7"},{w:"time",zh:"\u65F6\u95F4"},{w:"walk",zh:"\u8D70"},{w:"warm",zh:"\u6E29\u6696\u7684"},{w:"week",zh:"\u661F\u671F"},{w:"wolf",zh:"\u72FC"},{w:"wood",zh:"\u6728\u5934"},{w:"kids",zh:"\u5B69\u5B50\u4EEC"},{w:"city",zh:"\u57CE\u5E02"},{w:"bike",zh:"\u81EA\u884C\u8F66"},{w:"pond",zh:"\u6C60\u5858"},{w:"nest",zh:"\u9E1F\u7A9D"},{w:"seed",zh:"\u79CD\u5B50"},{w:"apple",zh:"\u82F9\u679C"},{w:"bread",zh:"\u9762\u5305"},{w:"chair",zh:"\u6905\u5B50"},{w:"clean",zh:"\u5E72\u51C0\u7684"},{w:"cloud",zh:"\u4E91"},{w:"dance",zh:"\u8DF3\u821E"},{w:"dream",zh:"\u68A6"},{w:"fruit",zh:"\u6C34\u679C"},{w:"green",zh:"\u7EFF\u8272"},{w:"happy",zh:"\u5F00\u5FC3\u7684"},{w:"horse",zh:"\u9A6C"},{w:"house",zh:"\u623F\u5B50"},{w:"juice",zh:"\u679C\u6C41"},{w:"light",zh:"\u706F"},{w:"money",zh:"\u94B1"},{w:"mouse",zh:"\u8001\u9F20"},{w:"mouth",zh:"\u5634"},{w:"music",zh:"\u97F3\u4E50"},{w:"night",zh:"\u591C\u665A"},{w:"party",zh:"\u805A\u4F1A"},{w:"pizza",zh:"\u62AB\u8428"},{w:"plant",zh:"\u690D\u7269"},{w:"quiet",zh:"\u5B89\u9759\u7684"},{w:"river",zh:"\u6CB3"},{w:"robot",zh:"\u673A\u5668\u4EBA"},{w:"salad",zh:"\u6C99\u62C9"},{w:"sheep",zh:"\u7EF5\u7F8A"},{w:"shirt",zh:"\u886C\u886B"},{w:"smile",zh:"\u5FAE\u7B11"},{w:"snake",zh:"\u86C7"},{w:"spoon",zh:"\u52FA\u5B50"},{w:"table",zh:"\u684C\u5B50"},{w:"tiger",zh:"\u8001\u864E"},{w:"train",zh:"\u706B\u8F66"},{w:"water",zh:"\u6C34"},{w:"white",zh:"\u767D\u8272"},{w:"young",zh:"\u5E74\u8F7B\u7684"},{w:"beach",zh:"\u6D77\u6EE9"},{w:"black",zh:"\u9ED1\u8272"},{w:"brave",zh:"\u52C7\u6562\u7684"},{w:"candy",zh:"\u7CD6\u679C"},{w:"clock",zh:"\u65F6\u949F"},{w:"dirty",zh:"\u810F\u7684"},{w:"early",zh:"\u65E9\u7684"},{w:"every",zh:"\u6BCF\u4E2A"},{w:"funny",zh:"\u6ED1\u7A3D\u7684"},{w:"grape",zh:"\u8461\u8404"},{w:"heavy",zh:"\u91CD\u7684"},{w:"honey",zh:"\u8702\u871C"},{w:"koala",zh:"\u8003\u62C9"},{w:"lemon",zh:"\u67E0\u6AAC"},{w:"lunch",zh:"\u5348\u9910"},{w:"mango",zh:"\u8292\u679C"},{w:"noisy",zh:"\u5435\u95F9\u7684"},{w:"panda",zh:"\u718A\u732B"},{w:"paper",zh:"\u7EB8"},{w:"piano",zh:"\u94A2\u7434"},{w:"puppy",zh:"\u5C0F\u72D7"},{w:"queen",zh:"\u5973\u738B"},{w:"radio",zh:"\u6536\u97F3\u673A"},{w:"rainy",zh:"\u4E0B\u96E8\u7684"},{w:"sunny",zh:"\u6674\u6717\u7684"},{w:"sweet",zh:"\u751C\u7684"},{w:"thank",zh:"\u611F\u8C22"},{w:"uncle",zh:"\u53D4\u53D4"},{w:"video",zh:"\u89C6\u9891"},{w:"watch",zh:"\u624B\u8868"},{w:"whale",zh:"\u9CB8\u9C7C"},{w:"world",zh:"\u4E16\u754C"},{w:"zebra",zh:"\u6591\u9A6C"},{w:"storm",zh:"\u66B4\u98CE\u96E8"},{w:"truck",zh:"\u5361\u8F66"},{w:"track",zh:"\u8DD1\u9053"},{w:"wheat",zh:"\u5C0F\u9EA6"},{w:"animal",zh:"\u52A8\u7269"},{w:"banana",zh:"\u9999\u8549"},{w:"bridge",zh:"\u6865"},{w:"camera",zh:"\u76F8\u673A"},{w:"doctor",zh:"\u533B\u751F"},{w:"carrot",zh:"\u80E1\u841D\u535C"},{w:"cheese",zh:"\u5976\u916A"},{w:"circle",zh:"\u5706"},{w:"coffee",zh:"\u5496\u5561"},{w:"cookie",zh:"\u997C\u5E72"},{w:"dinner",zh:"\u665A\u9910"},{w:"family",zh:"\u5BB6\u5EAD"},{w:"flower",zh:"\u82B1"},{w:"forest",zh:"\u68EE\u6797"},{w:"friend",zh:"\u670B\u53CB"},{w:"garden",zh:"\u82B1\u56ED"},{w:"guitar",zh:"\u5409\u4ED6"},{w:"island",zh:"\u5C9B\u5C7F"},{w:"jacket",zh:"\u5939\u514B"},{w:"kitten",zh:"\u5C0F\u732B"},{w:"monkey",zh:"\u7334\u5B50"},{w:"mother",zh:"\u5988\u5988"},{w:"museum",zh:"\u535A\u7269\u9986"},{w:"nature",zh:"\u81EA\u7136"},{w:"noodle",zh:"\u9762\u6761"},{w:"orange",zh:"\u6A59\u5B50"},{w:"people",zh:"\u4EBA\u4EEC"},{w:"picnic",zh:"\u91CE\u9910"},{w:"planet",zh:"\u884C\u661F"},{w:"rabbit",zh:"\u5154\u5B50"},{w:"rocket",zh:"\u706B\u7BAD"},{w:"school",zh:"\u5B66\u6821"},{w:"sister",zh:"\u59D0\u59B9"},{w:"spring",zh:"\u6625\u5929"},{w:"summer",zh:"\u590F\u5929"},{w:"ticket",zh:"\u7968"},{w:"tomato",zh:"\u897F\u7EA2\u67FF"},{w:"turtle",zh:"\u4E4C\u9F9F"},{w:"valley",zh:"\u5C71\u8C37"},{w:"violin",zh:"\u5C0F\u63D0\u7434"},{w:"window",zh:"\u7A97\u6237"},{w:"winter",zh:"\u51AC\u5929"},{w:"yellow",zh:"\u9EC4\u8272"},{w:"bright",zh:"\u660E\u4EAE\u7684"},{w:"castle",zh:"\u57CE\u5821"},{w:"dragon",zh:"\u9F99"},{w:"father",zh:"\u7238\u7238"},{w:"hammer",zh:"\u9524\u5B50"},{w:"insect",zh:"\u6606\u866B"},{w:"jungle",zh:"\u4E1B\u6797"},{w:"magnet",zh:"\u78C1\u94C1"},{w:"number",zh:"\u6570\u5B57"},{w:"office",zh:"\u529E\u516C\u5BA4"},{w:"pencil",zh:"\u94C5\u7B14"},{w:"purple",zh:"\u7D2B\u8272"},{w:"silver",zh:"\u94F6\u8272"},{w:"turkey",zh:"\u706B\u9E21"},{w:"wonder",zh:"\u5947\u8FF9"},{w:"engine",zh:"\u53D1\u52A8\u673A"},{w:"garage",zh:"\u8F66\u5E93"},{w:"station",zh:"\u8F66\u7AD9"},{w:"balloon",zh:"\u6C14\u7403"},{w:"bicycle",zh:"\u81EA\u884C\u8F66"},{w:"brother",zh:"\u5144\u5F1F"},{w:"chicken",zh:"\u9E21"},{w:"dolphin",zh:"\u6D77\u8C5A"},{w:"evening",zh:"\u508D\u665A"},{w:"factory",zh:"\u5DE5\u5382"},{w:"giraffe",zh:"\u957F\u9888\u9E7F"},{w:"holiday",zh:"\u5047\u65E5"},{w:"kitchen",zh:"\u53A8\u623F"},{w:"library",zh:"\u56FE\u4E66\u9986"},{w:"morning",zh:"\u65E9\u6668"},{w:"octopus",zh:"\u7AE0\u9C7C"},{w:"pancake",zh:"\u714E\u997C"},{w:"penguin",zh:"\u4F01\u9E45"},{w:"picture",zh:"\u56FE\u753B"},{w:"present",zh:"\u793C\u7269"},{w:"problem",zh:"\u95EE\u9898"},{w:"rainbow",zh:"\u5F69\u8679"},{w:"science",zh:"\u79D1\u5B66"},{w:"student",zh:"\u5B66\u751F"},{w:"teacher",zh:"\u8001\u5E08"},{w:"thunder",zh:"\u96F7"},{w:"traffic",zh:"\u4EA4\u901A"},{w:"volcano",zh:"\u706B\u5C71"},{w:"weather",zh:"\u5929\u6C14"},{w:"weekend",zh:"\u5468\u672B"},{w:"whistle",zh:"\u54E8\u5B50"},{w:"grandpa",zh:"\u7237\u7237"},{w:"grandma",zh:"\u5976\u5976"},{w:"popcorn",zh:"\u7206\u7C73\u82B1"},{w:"snowman",zh:"\u96EA\u4EBA"},{w:"birthday",zh:"\u751F\u65E5"},{w:"dinosaur",zh:"\u6050\u9F99"},{w:"elephant",zh:"\u5927\u8C61"},{w:"football",zh:"\u8DB3\u7403"},{w:"homework",zh:"\u5BB6\u5EAD\u4F5C\u4E1A"},{w:"hospital",zh:"\u533B\u9662"},{w:"kangaroo",zh:"\u888B\u9F20"},{w:"mountain",zh:"\u5C71"},{w:"notebook",zh:"\u7B14\u8BB0\u672C"},{w:"question",zh:"\u95EE\u9898"},{w:"tomorrow",zh:"\u660E\u5929"},{w:"triangle",zh:"\u4E09\u89D2\u5F62"},{w:"umbrella",zh:"\u96E8\u4F1E"},{w:"backpack",zh:"\u80CC\u5305"},{w:"alphabet",zh:"\u5B57\u6BCD\u8868"},{w:"dumpling",zh:"\u997A\u5B50"},{w:"lemonade",zh:"\u67E0\u6AAC\u6C34"},{w:"shoulder",zh:"\u80A9\u8180"},{w:"sandwich",zh:"\u4E09\u660E\u6CBB"},{w:"butterfly",zh:"\u8774\u8776"},{w:"crocodile",zh:"\u9CC4\u9C7C"},{w:"vegetable",zh:"\u852C\u83DC"},{w:"hamburger",zh:"\u6C49\u5821"},{w:"blueberry",zh:"\u84DD\u8393"},{w:"spaceship",zh:"\u5B87\u5B99\u98DE\u8239"},{w:"helicopter",zh:"\u76F4\u5347\u673A"},{w:"motorbike",zh:"\u6469\u6258\u8F66"}];var va=[["\u554A","a",0],["\u54E6","o",2],["\u9E45","e",2],["\u997F","e",4],["\u4E00","yi",1],["\u8863","yi",1],["\u533B","yi",1],["\u59E8","yi",2],["\u4E8C","er",4],["\u513F","er",2],["\u8033","er",3],["\u4E94","wu",3],["\u5C4B","wu",1],["\u65E0","wu",2],["\u4E03","qi",1],["\u9F50","qi",2],["\u9A91","qi",2],["\u68CB","qi",2],["\u8D77","qi",3],["\u6C14","qi",4],["\u6C7D","qi",4],["\u516B","ba",1],["\u7238","ba",4],["\u628A","ba",3],["\u5988","ma",1],["\u9A6C","ma",3],["\u5927","da",4],["\u6253","da",3],["\u8FBE","da",2],["\u65E5","ri",4],["\u6728","mu",4],["\u76EE","mu",4],["\u6BCD","mu",3],["\u7C73","mi",3],["\u8FF7","mi",2],["\u9C7C","yu",2],["\u96E8","yu",3],["\u7389","yu",4],["\u6211","wo",3],["\u4F60","ni",3],["\u6CE5","ni",2],["\u4ED6","ta",1],["\u5979","ta",1],["\u571F","tu",3],["\u56FE","tu",2],["\u5154","tu",4],["\u76AE","pi",2],["\u9F3B","bi",2],["\u7B14","bi",3],["\u5B57","zi",4],["\u5B50","zi",3],["\u81EA","zi",4],["\u7D2B","zi",3],["\u56DB","si",4],["\u601D","si",1],["\u4E0D","bu",4],["\u6B65","bu",4],["\u54E5","ge",1],["\u6B4C","ge",1],["\u8DEF","lu",4],["\u6E56","hu",2],["\u864E","hu",3],["\u6CB3","he",2],["\u548C","he",2],["\u8377","he",2],["\u53EF","ke",3],["\u79D1","ke",1],["\u8BFE","ke",4],["\u54ED","ku",1],["\u82E6","ku",3],["\u897F","xi",1],["\u6D17","xi",3],["\u559C","xi",3],["\u7231","ai",4],["\u5B89","an",1],["\u7259","ya",2],["\u9E2D","ya",1],["\u5F1F","di",4],["\u5730","di",4],["\u4F4E","di",1],["\u6EF4","di",1],["\u8BFB","du",2],["\u62FF","na",2],["\u53BB","qu",4],["\u4E09","san",1],["\u5341","shi",2],["\u4EBA","ren",2],["\u53E3","kou",3],["\u706B","huo",3],["\u6708","yue",4],["\u4E91","yun",2],["\u82B1","hua",1],["\u725B","niu",2],["\u8F66","che",1],["\u51FA","chu",1],["\u5403","chi",1],["\u98DE","fei",1],["\u9AD8","gao",1],["\u72D7","gou",3],["\u732B","mao",1],["\u86C7","she",2],["\u7334","hou",2],["\u4E0B","xia",4],["\u5DE6","zuo",3],["\u53F3","you",4],["\u5916","wai",4],["\u5357","nan",2],["\u5317","bei",3],["\u590F","xia",4],["\u79CB","qiu",1],["\u65E9","zao",3],["\u665A","wan",3],["\u96F7","lei",2],["\u96EA","xue",3],["\u6D77","hai",3],["\u5C9B","dao",3],["\u6811","shu",4],["\u8349","cao",3],["\u679C","guo",3],["\u74DC","gua",1],["\u8C46","dou",4],["\u8336","cha",2],["\u5976","nai",3],["\u9F9F","gui",1],["\u6BDB","mao",2],["\u773C","yan",3],["\u5634","zui",3],["\u5934","tou",2],["\u817F","tui",3],["\u8D70","zou",3],["\u8DD1","pao",3],["\u5199","xie",3],["\u95EE","wen",4],["\u73A9","wan",2],["\u5750","zuo",4],["\u95E8","men",2],["\u6905","yi",3],["\u7EB8","zhi",3],["\u4E66","shu",1],["\u5305","bao",1],["\u7403","qiu",2],["\u5BB6","jia",1],["\u6751","cun",1],["\u84DD","lan",2],["\u767D","bai",2],["\u7C89","fen",3],["\u7070","hui",1],["\u6162","man",4],["\u65B0","xin",1],["\u65E7","jiu",4],["\u597D","hao",3],["\u7F8E","mei",3],["\u5BF9","dui",4],["\u9519","cuo",4],["\u5728","zai",4],["\u6709","you",3],["\u6CA1","mei",2],["\u591A","duo",1],["\u4E70","mai",3],["\u5356","mai",4],["\u7ED9","gei",3],["\u5F00","kai",1],["\u6765","lai",2],["\u5230","dao",4],["\u56DE","hui",2],["\u8FC7","guo",4],["\u53D4","shu",1],["\u5B59","sun",1],["\u59D0","jie",3],["\u59B9","mei",4],["\u5B9D","bao",3],["\u77F3","shi",2],["\u6C99","sha",1],["\u753B","hua",4],["\u770B","kan",4],["\u6797","lin",2],["\u6E29","wen",1],["\u6587","wen",2],["\u8089","rou",4],["\u6E38","you",2],["\u4FEE","xiu",1],["\u4F11","xiu",1],["\u4E5D","jiu",3],["\u4E45","jiu",3],["\u9152","jiu",3],["\u6551","jiu",4],["\u5C71","shan",1],["\u6C34","shui",3],["\u5929","tian",1],["\u98CE","feng",1],["\u9E1F","niao",3],["\u7F8A","yang",2],["\u624B","shou",3],["\u524D","qian",2],["\u540E","hou",4],["\u4E1C","dong",1],["\u51AC","dong",1],["\u5E74","nian",2],["\u661F","xing",1],["\u7535","dian",4],["\u51B0","bing",1],["\u7CD6","tang",2],["\u811A","jiao",3],["\u8DF3","tiao",4],["\u542C","ting",1],["\u7B11","xiao",4],["\u7761","shui",4],["\u7AD9","zhan",4],["\u706F","deng",1],["\u684C","zhuo",1],["\u6865","qiao",2],["\u7EA2","hong",2],["\u5FEB","kuai",4],["\u574F","huai",4],["\u771F","zhen",1],["\u5C11","shao",3],["\u9001","song",4],["\u653E","fang",4],["\u5173","guan",1],["\u505C","ting",2],["\u7B49","deng",3],["\u627E","zhao",3],["\u660E","ming",2],["\u540D","ming",2],["\u6674","qing",2],["\u6E05","qing",1],["\u8BF7","qing",3],["\u5706","yuan",2],["\u56ED","yuan",2],["\u8FDC","yuan",3],["\u738B","wang",2],["\u7F51","wang",3],["\u6625","chun",1],["\u7EAF","chun",2],["\u987A","shun",4],["\u868A","wen",2],["\u5468","zhou",1],["\u53C8","you",4],["\u79C0","xiu",4],["\u677E","song",1],["\u7B97","suan",4],["\u7AF9","zhu",2],["\u4E3B","zhu",3],["\u4F4F","zhu",4],["\u795D","zhu",4],["\u732A","zhu",1],["\u820C","she",2],["\u5E95","di",3],["\u5B9A","ding",4],["\u61C2","dong",3],["\u52A8","dong",4],["\u51BB","dong",4],["\u6D1E","dong",4],["\u77ED","duan",3],["\u6BB5","duan",4],["\u961F","dui",4],["\u8E72","dun",1],["\u593A","duo",2],["\u7530","tian",2],["\u8BF4","shuo",1],["\u7528","yong",4],["\u4EAE","liang",4],["\u60F3","xiang",3],["\u9999","xiang",1],["\u4E0A","shang",4],["\u5149","guang",1],["\u9EC4","huang",2],["\u8BB2","jiang",3],["\u5956","jiang",3],["\u5899","qiang",2],["\u67AA","qiang",1],["\u5F20","zhang",1],["\u5546","shang",1],["\u5E7F","guang",3],["\u7A7F","chuan",1],["\u4E24","liang",3],["\u8C61","xiang",4],["\u50CF","xiang",4],["\u718A","xiong",2],["\u949F","zhong",1],["\u866B","chong",2],["\u51B2","chong",1],["\u5531","chang",4],["\u5382","chang",3],["\u57CE","cheng",2],["\u6210","cheng",2],["\u5F71","ying",3],["\u8FCE","ying",2],["\u8D62","ying",2],["\u786C","ying",4],["\u7CBE","jing",1],["\u9CB8","jing",1],["\u4EAC","jing",1],["\u60CA","jing",1],["\u4E95","jing",3],["\u666F","jing",3],["\u8B66","jing",3],["\u51C0","jing",4],["\u9759","jing",4],["\u656C","jing",4],["\u955C","jing",4],["\u9F99","long",2],["\u7B3C","long",2],["\u519C","nong",2],["\u6D53","nong",2],["\u8BA9","rang",4],["\u901A","tong",1],["\u540C","tong",2],["\u6876","tong",3],["\u75DB","tong",4],["\u7EDF","tong",3],["\u94DC","tong",2],["\u7AE5","tong",2],["\u6C38","yong",3],["\u6CF3","yong",3],["\u52C7","yong",3],["\u5144","xiong",1],["\u80F8","xiong",1],["\u96C4","xiong",2],["\u53CC","shuang",1],["\u971C","shuang",1],["\u5E8A","chuang",2],["\u7A97","chuang",1],["\u8239","chuan",2],["\u88C5","zhuang",1],["\u58EE","zhuang",4]],Ma=[["\u82F9\u679C",["ping","guo"],[2,3]],["\u8001\u5E08",["lao","shi"],[3,1]],["\u670B\u53CB",["peng","you"],[2,0]],["\u540C\u5B66",["tong","xue"],[2,2]],["\u5B66\u6821",["xue","xiao"],[2,4]],["\u5988\u5988",["ma","ma"],[1,0]],["\u7238\u7238",["ba","ba"],[4,0]],["\u54E5\u54E5",["ge","ge"],[1,0]],["\u5F1F\u5F1F",["di","di"],[4,0]],["\u59D0\u59D0",["jie","jie"],[3,0]],["\u7237\u7237",["ye","ye"],[2,0]],["\u5976\u5976",["nai","nai"],[3,0]],["\u592A\u9633",["tai","yang"],[4,0]],["\u6708\u4EAE",["yue","liang"],[4,0]],["\u661F\u661F",["xing","xing"],[1,0]],["\u5929\u7A7A",["tian","kong"],[1,1]],["\u767D\u4E91",["bai","yun"],[2,2]],["\u4E0B\u96E8",["xia","yu"],[4,3]],["\u5927\u6D77",["da","hai"],[4,3]],["\u5C0F\u6CB3",["xiao","he"],[3,2]],["\u9AD8\u5C71",["gao","shan"],[1,1]],["\u5927\u6811",["da","shu"],[4,4]],["\u82B1\u6735",["hua","duo"],[1,3]],["\u8349\u5730",["cao","di"],[3,4]],["\u516C\u56ED",["gong","yuan"],[1,2]],["\u52A8\u7269",["dong","wu"],[4,4]],["\u8001\u864E",["lao","hu"],[3,3]],["\u72EE\u5B50",["shi","zi"],[1,0]],["\u5927\u8C61",["da","xiang"],[4,4]],["\u718A\u732B",["xiong","mao"],[2,1]],["\u7334\u5B50",["hou","zi"],[2,0]],["\u5C0F\u9E1F",["xiao","niao"],[3,3]],["\u91D1\u9C7C",["jin","yu"],[1,2]],["\u8774\u8776",["hu","die"],[2,2]],["\u871C\u8702",["mi","feng"],[4,1]],["\u9752\u86D9",["qing","wa"],[1,1]],["\u4E4C\u9F9F",["wu","gui"],[1,1]],["\u9762\u5305",["mian","bao"],[4,1]],["\u725B\u5976",["niu","nai"],[2,3]],["\u9E21\u86CB",["ji","dan"],[1,4]],["\u7C73\u996D",["mi","fan"],[3,4]],["\u6C34\u679C",["shui","guo"],[3,3]],["\u852C\u83DC",["shu","cai"],[1,4]],["\u897F\u74DC",["xi","gua"],[1,1]],["\u9999\u8549",["xiang","jiao"],[1,1]],["\u8461\u8404",["pu","tao"],[2,0]],["\u8349\u8393",["cao","mei"],[3,2]],["\u6C7D\u8F66",["qi","che"],[4,1]],["\u706B\u8F66",["huo","che"],[3,1]],["\u98DE\u673A",["fei","ji"],[1,1]],["\u8F6E\u8239",["lun","chuan"],[2,2]],["\u4E66\u5305",["shu","bao"],[1,1]],["\u94C5\u7B14",["qian","bi"],[1,3]],["\u6A61\u76AE",["xiang","pi"],[4,2]],["\u5C3A\u5B50",["chi","zi"],[3,0]],["\u684C\u5B50",["zhuo","zi"],[1,0]],["\u6905\u5B50",["yi","zi"],[3,0]],["\u7535\u89C6",["dian","shi"],[4,4]],["\u7535\u8BDD",["dian","hua"],[4,4]],["\u7535\u8111",["dian","nao"],[4,3]],["\u624B\u673A",["shou","ji"],[3,1]],["\u7A97\u6237",["chuang","hu"],[1,0]],["\u5FEB\u4E50",["kuai","le"],[4,4]],["\u5F00\u5FC3",["kai","xin"],[1,1]],["\u9AD8\u5174",["gao","xing"],[1,4]],["\u4F24\u5FC3",["shang","xin"],[1,1]],["\u751F\u6C14",["sheng","qi"],[1,4]],["\u52C7\u6562",["yong","gan"],[3,3]],["\u6F02\u4EAE",["piao","liang"],[4,0]],["\u7F8E\u4E3D",["mei","li"],[3,4]],["\u806A\u660E",["cong","ming"],[1,0]],["\u8BA4\u771F",["ren","zhen"],[4,1]],["\u5E72\u51C0",["gan","jing"],[1,4]],["\u6574\u9F50",["zheng","qi"],[3,2]],["\u7EA2\u8272",["hong","se"],[2,4]],["\u9EC4\u8272",["huang","se"],[2,4]],["\u84DD\u8272",["lan","se"],[2,4]],["\u7D2B\u8272",["zi","se"],[3,4]],["\u767D\u8272",["bai","se"],[2,4]],["\u9ED1\u8272",["hei","se"],[1,4]],["\u6625\u5929",["chun","tian"],[1,1]],["\u590F\u5929",["xia","tian"],[4,1]],["\u79CB\u5929",["qiu","tian"],[1,1]],["\u51AC\u5929",["dong","tian"],[1,1]],["\u65E9\u4E0A",["zao","shang"],[3,0]],["\u4E2D\u5348",["zhong","wu"],[1,3]],["\u665A\u4E0A",["wan","shang"],[3,0]],["\u4ECA\u5929",["jin","tian"],[1,1]],["\u660E\u5929",["ming","tian"],[2,1]],["\u6628\u5929",["zuo","tian"],[2,1]],["\u65F6\u95F4",["shi","jian"],[2,1]],["\u8DF3\u821E",["tiao","wu"],[4,3]],["\u5531\u6B4C",["chang","ge"],[4,1]],["\u753B\u753B",["hua","hua"],[4,4]],["\u8BFB\u4E66",["du","shu"],[2,1]],["\u5199\u5B57",["xie","zi"],[3,4]],["\u8DD1\u6B65",["pao","bu"],[3,4]],["\u6E38\u6CF3",["you","yong"],[2,3]],["\u8E22\u7403",["ti","qiu"],[1,2]],["\u4E0B\u68CB",["xia","qi"],[4,2]],["\u7761\u89C9",["shui","jiao"],[4,4]],["\u8D77\u5E8A",["qi","chuang"],[3,2]],["\u5237\u7259",["shua","ya"],[1,2]],["\u6D17\u624B",["xi","shou"],[3,3]],["\u5403\u996D",["chi","fan"],[1,4]],["\u559D\u6C34",["he","shui"],[1,3]],["\u4E0A\u5B66",["shang","xue"],[4,2]],["\u653E\u5B66",["fang","xue"],[4,2]],["\u56DE\u5BB6",["hui","jia"],[2,1]],["\u51FA\u95E8",["chu","men"],[1,2]],["\u8C22\u8C22",["xie","xie"],[4,0]],["\u4F60\u597D",["ni","hao"],[3,3]],["\u518D\u89C1",["zai","jian"],[4,4]],["\u533B\u751F",["yi","sheng"],[1,1]],["\u62A4\u58EB",["hu","shi"],[4,0]],["\u8B66\u5BDF",["jing","cha"],[3,2]],["\u53F8\u673A",["si","ji"],[1,1]],["\u519C\u6C11",["nong","min"],[2,2]],["\u5DE5\u4EBA",["gong","ren"],[1,2]],["\u5361\u8F66",["ka","che"],[3,1]],["\u8D5B\u8F66",["sai","che"],[4,1]],["\u5B89\u5168",["an","quan"],[1,2]],["\u5371\u9669",["wei","xian"],[1,3]],["\u5DE6\u8FB9",["zuo","bian"],[3,1]],["\u53F3\u8FB9",["you","bian"],[4,1]],["\u524D\u9762",["qian","mian"],[2,4]],["\u540E\u9762",["hou","mian"],[4,4]],["\u4E0A\u9762",["shang","mian"],[4,4]],["\u4E0B\u9762",["xia","mian"],[4,4]],["\u91CC\u9762",["li","mian"],[3,4]],["\u5916\u9762",["wai","mian"],[4,4]],["\u65C1\u8FB9",["pang","bian"],[2,1]],["\u6559\u5BA4",["jiao","shi"],[4,4]],["\u64CD\u573A",["cao","chang"],[1,3]],["\u9ED1\u677F",["hei","ban"],[1,3]],["\u7C89\u7B14",["fen","bi"],[3,3]],["\u793C\u7269",["li","wu"],[3,4]],["\u751F\u65E5",["sheng","ri"],[1,4]],["\u65B0\u5E74",["xin","nian"],[1,2]],["\u5BD2\u5047",["han","jia"],[2,4]],["\u6691\u5047",["shu","jia"],[3,4]],["\u8DEF\u706F",["lu","deng"],[4,1]],["\u8DEF\u53E3",["lu","kou"],[4,3]],["\u8F66\u5E93",["che","ku"],[1,4]],["\u8F66\u8F6E",["che","lun"],[1,2]],["\u5C71\u9876",["shan","ding"],[1,3]],["\u6C34\u6C60",["shui","chi"],[3,2]],["\u6CB3\u9A6C",["he","ma"],[2,3]],["\u6D77\u8C5A",["hai","tun"],[3,2]],["\u873B\u8713",["qing","ting"],[1,2]],["\u8424\u706B\u866B",["ying","huo","chong"],[2,3,2]],["\u52A8\u7269\u56ED",["dong","wu","yuan"],[4,4,2]],["\u56FE\u4E66\u9986",["tu","shu","guan"],[2,1,3]],["\u5C0F\u5B66\u751F",["xiao","xue","sheng"],[3,2,1]],["\u81EA\u884C\u8F66",["zi","xing","che"],[4,2,1]],["\u6D17\u8863\u673A",["xi","yi","ji"],[3,1,1]],["\u7535\u51B0\u7BB1",["dian","bing","xiang"],[4,1,1]],["\u7535\u89C6\u673A",["dian","shi","ji"],[4,4,1]],["\u6D88\u9632\u8F66",["xiao","fang","che"],[1,2,1]],["\u6551\u62A4\u8F66",["jiu","hu","che"],[4,4,1]],["\u516C\u4EA4\u8F66",["gong","jiao","che"],[1,1,1]],["\u52A0\u6CB9\u7AD9",["jia","you","zhan"],[1,2,4]],["\u6591\u9A6C\u7EBF",["ban","ma","xian"],[1,3,4]],["\u65B9\u5411\u76D8",["fang","xiang","pan"],[1,4,2]],["\u6C49\u5821\u5305",["han","bao","bao"],[4,3,1]],["\u5DE7\u514B\u529B",["qiao","ke","li"],[3,4,4]],["\u51B0\u6FC0\u51CC",["bing","ji","ling"],[1,1,2]],["\u68D2\u68D2\u7CD6",["bang","bang","tang"],[4,4,2]],["\u6BDB\u6BDB\u866B",["mao","mao","chong"],[2,0,2]],["\u5927\u7070\u72FC",["da","hui","lang"],[4,1,2]],["\u5C0F\u767D\u5154",["xiao","bai","tu"],[3,2,4]],["\u5927\u718A\u732B",["da","xiong","mao"],[4,2,1]],["\u8FD0\u52A8\u4F1A",["yun","dong","hui"],[4,4,4]],["\u6E38\u4E50\u56ED",["you","le","yuan"],[2,4,2]],["\u5927\u81EA\u7136",["da","zi","ran"],[4,4,2]],["\u5317\u6781\u718A",["bei","ji","xiong"],[3,2,2]],["\u5706\u73E0\u7B14",["yuan","zhu","bi"],[2,1,3]],["\u6587\u5177\u76D2",["wen","ju","he"],[2,4,2]],["\u661F\u671F\u4E00",["xing","qi","yi"],[1,1,1]],["\u661F\u671F\u5929",["xing","qi","tian"],[1,1,1]],["\u5E7C\u513F\u56ED",["you","er","yuan"],[4,2,2]],["\u7EA2\u9886\u5DFE",["hong","ling","jin"],[2,3,1]],["\u70ED\u6C14\u7403",["re","qi","qiu"],[4,4,2]],["\u706B\u8F66\u7AD9",["huo","che","zhan"],[3,1,4]],["\u98DE\u673A\u573A",["fei","ji","chang"],[1,1,3]],["\u505C\u8F66\u573A",["ting","che","chang"],[2,1,3]],["\u6536\u8D39\u7AD9",["shou","fei","zhan"],[1,4,4]],["\u9AD8\u901F\u8DEF",["gao","su","lu"],[1,4,4]],["\u5BF9\u4E0D\u8D77",["dui","bu","qi"],[4,4,3]],["\u6CA1\u5173\u7CFB",["mei","guan","xi"],[2,1,4]],["\u4E0D\u5BA2\u6C14",["bu","ke","qi"],[2,4,4]],["\u6728\u5934\u4EBA",["mu","tou","ren"],[4,0,2]],["\u5723\u8BDE\u6811",["sheng","dan","shu"],[4,4,4]],["\u4E00\u5FC3\u4E00\u610F",["yi","xin","yi","yi"],[4,1,2,4]],["\u4E09\u5FC3\u4E8C\u610F",["san","xin","er","yi"],[1,1,4,4]],["\u56DB\u9762\u516B\u65B9",["si","mian","ba","fang"],[4,4,1,1]],["\u4E94\u989C\u516D\u8272",["wu","yan","liu","se"],[3,2,4,4]],["\u4E03\u4E0A\u516B\u4E0B",["qi","shang","ba","xia"],[1,4,1,4]],["\u4E5D\u725B\u4E00\u6BDB",["jiu","niu","yi","mao"],[3,2,4,2]],["\u5341\u5168\u5341\u7F8E",["shi","quan","shi","mei"],[2,2,2,3]],["\u767E\u53D1\u767E\u4E2D",["bai","fa","bai","zhong"],[3,1,3,4]],["\u5343\u519B\u4E07\u9A6C",["qian","jun","wan","ma"],[1,1,4,3]],["\u4E89\u5148\u6050\u540E",["zheng","xian","kong","hou"],[1,1,3,4]],["\u5927\u60CA\u5C0F\u602A",["da","jing","xiao","guai"],[4,1,3,4]],["\u5927\u516C\u65E0\u79C1",["da","gong","wu","si"],[4,1,2,1]],["\u540C\u5FC3\u534F\u529B",["tong","xin","xie","li"],[2,1,2,4]],["\u81EA\u8A00\u81EA\u8BED",["zi","yan","zi","yu"],[4,2,4,3]],["\u81EA\u7531\u81EA\u5728",["zi","you","zi","zai"],[4,2,4,4]],["\u5929\u957F\u5730\u4E45",["tian","chang","di","jiu"],[1,2,4,3]],["\u5929\u771F\u70C2\u6F2B",["tian","zhen","lan","man"],[1,1,4,4]],["\u5F00\u95E8\u89C1\u5C71",["kai","men","jian","shan"],[1,2,4,1]],["\u5F97\u5FC3\u5E94\u624B",["de","xin","ying","shou"],[2,1,4,3]],["\u5FC3\u82B1\u6012\u653E",["xin","hua","nu","fang"],[1,1,4,4]],["\u5FC3\u5E73\u6C14\u548C",["xin","ping","qi","he"],[1,2,4,2]],["\u6B22\u5929\u559C\u5730",["huan","tian","xi","di"],[1,1,3,4]],["\u5174\u9AD8\u91C7\u70C8",["xing","gao","cai","lie"],[4,1,3,4]],["\u624B\u5FD9\u811A\u4E71",["shou","mang","jiao","luan"],[3,2,3,4]],["\u624B\u821E\u8DB3\u8E48",["shou","wu","zu","dao"],[3,3,2,3]],["\u63A9\u8033\u76D7\u94C3",["yan","er","dao","ling"],[3,3,4,2]],["\u62D4\u82D7\u52A9\u957F",["ba","miao","zhu","zhang"],[2,2,4,3]],["\u5B88\u682A\u5F85\u5154",["shou","zhu","dai","tu"],[3,1,4,4]],["\u4EA1\u7F8A\u8865\u7262",["wang","yang","bu","lao"],[2,2,3,2]],["\u753B\u86C7\u6DFB\u8DB3",["hua","she","tian","zu"],[4,2,1,2]],["\u4E95\u5E95\u4E4B\u86D9",["jing","di","zhi","wa"],[3,3,1,1]],["\u72D0\u5047\u864E\u5A01",["hu","jia","hu","wei"],[2,3,3,1]],["\u53F6\u516C\u597D\u9F99",["ye","gong","hao","long"],[4,1,4,2]],["\u611A\u516C\u79FB\u5C71",["yu","gong","yi","shan"],[2,1,2,1]],["\u523B\u821F\u6C42\u5251",["ke","zhou","qiu","jian"],[4,1,2,4]],["\u534A\u9014\u800C\u5E9F",["ban","tu","er","fei"],[4,2,2,4]],["\u65E5\u65B0\u6708\u5F02",["ri","xin","yue","yi"],[4,1,4,4]],["\u5DDD\u6D41\u4E0D\u606F",["chuan","liu","bu","xi"],[1,2,4,1]],["\u70ED\u706B\u671D\u5929",["re","huo","chao","tian"],[4,3,2,1]],["\u9AD8\u9AD8\u5174\u5174",["gao","gao","xing","xing"],[1,1,4,4]],["\u5FEB\u5FEB\u4E50\u4E50",["kuai","kuai","le","le"],[4,4,4,4]],["\u5F00\u5F00\u5FC3\u5FC3",["kai","kai","xin","xin"],[1,1,1,1]],["\u5E73\u5E73\u5B89\u5B89",["ping","ping","an","an"],[2,2,1,1]],["\u6765\u6765\u5F80\u5F80",["lai","lai","wang","wang"],[2,2,3,3]],["\u660E\u660E\u767D\u767D",["ming","ming","bai","bai"],[2,2,2,2]],["\u5927\u5927\u65B9\u65B9",["da","da","fang","fang"],[4,4,1,1]],["\u5E72\u5E72\u51C0\u51C0",["gan","gan","jing","jing"],[1,1,4,4]],["\u6574\u6574\u9F50\u9F50",["zheng","zheng","qi","qi"],[3,3,2,2]],["\u8BA4\u8BA4\u771F\u771F",["ren","ren","zhen","zhen"],[4,4,1,1]],["\u4ED4\u4ED4\u7EC6\u7EC6",["zi","zi","xi","xi"],[3,3,4,4]],["\u4E0D\u614C\u4E0D\u5FD9",["bu","huang","bu","mang"],[4,1,4,2]],["\u4E0D\u77E5\u4E0D\u89C9",["bu","zhi","bu","jue"],[4,1,4,2]],["\u4E00\u4E94\u4E00\u5341",["yi","wu","yi","shi"],[4,3,4,2]],["\u4E09\u8A00\u4E24\u8BED",["san","yan","liang","yu"],[1,2,3,3]],["\u4E94\u5149\u5341\u8272",["wu","guang","shi","se"],[3,1,2,4]],["\u98CE\u5E73\u6D6A\u9759",["feng","ping","lang","jing"],[1,2,4,4]],["\u6625\u6696\u82B1\u5F00",["chun","nuan","hua","kai"],[1,3,1,1]],["\u79CB\u9AD8\u6C14\u723D",["qiu","gao","qi","shuang"],[1,1,4,3]],["\u98CE\u548C\u65E5\u4E3D",["feng","he","ri","li"],[1,2,4,4]],["\u5C71\u6E05\u6C34\u79C0",["shan","qing","shui","xiu"],[1,1,3,4]],["\u9E1F\u8BED\u82B1\u9999",["niao","yu","hua","xiang"],[3,3,1,1]],["\u83BA\u6B4C\u71D5\u821E",["ying","ge","yan","wu"],[1,1,4,3]],["\u4E07\u91CC\u65E0\u4E91",["wan","li","wu","yun"],[4,3,2,2]],["\u7535\u95EA\u96F7\u9E23",["dian","shan","lei","ming"],[4,3,2,2]],["\u503E\u76C6\u5927\u96E8",["qing","pen","da","yu"],[1,2,4,3]],["\u98CE\u96E8\u540C\u821F",["feng","yu","tong","zhou"],[1,3,2,1]],["\u4E00\u5E06\u98CE\u987A",["yi","fan","feng","shun"],[4,1,1,4]],["\u9A6C\u5230\u6210\u529F",["ma","dao","cheng","gong"],[3,4,2,1]],["\u4E00\u4E3E\u4E24\u5F97",["yi","ju","liang","de"],[4,3,3,2]],["\u5B66\u4EE5\u81F4\u7528",["xue","yi","zhi","yong"],[2,3,4,4]]];var Mx={a:"\u0101\xE1\u01CE\xE0",o:"\u014D\xF3\u01D2\xF2",e:"\u0113\xE9\u011B\xE8",i:"\u012B\xED\u01D0\xEC",u:"\u016B\xFA\u01D4\xF9",v:"\u01D6\u01D8\u01DA\u01DC"};function ys(i,e){if(!e)return i;let t=i.indexOf("a");return t<0&&(t=i.search(/[oe]/)),t<0&&(t=Math.max(i.lastIndexOf("i"),i.lastIndexOf("u"),i.lastIndexOf("v"))),t<0?i:i.slice(0,t)+Mx[i[t]][e-1]+i.slice(t+1)}function ba(i){return i.replace(/[āáǎà]/g,"a").replace(/[ōóǒò]/g,"o").replace(/[ēéěè]/g,"e").replace(/[īíǐì]/g,"i").replace(/[ūúǔù]/g,"u").replace(/[ǖǘǚǜ]/g,"v")}var bx=`
a o e ai ei ao ou an en ang eng er
yi ya yo ye yao you yan yin yang ying yong yu yue yuan yun
wu wa wo wai wei wan wen wang weng
ba bo bai bei bao ban ben bang beng bi bie biao bian bin bing bu
pa po pai pei pao pou pan pen pang peng pi pie piao pian pin ping pu
ma mo me mai mei mao mou man men mang meng mi mie miao miu mian min ming mu
fa fo fei fou fan fen fang feng fu
da de dai dei dao dou dan den dang deng dong di die diao diu dian ding du duo dui duan dun
ta te tai tao tou tan tang teng tong ti tie tiao tian ting tu tuo tui tuan tun
na ne nai nei nao nou nan nen nang neng nong ni nie niao niu nian nin niang ning nu nuo nuan nv
la le lai lei lao lou lan lang leng long li lia lie liao liu lian lin liang ling lu luo luan lun lv lve
ga ge gai gei gao gou gan gen gang geng gong gu gua guo guai gui guan gun guang
ka ke kai kei kao kou kan ken kang keng kong ku kua kuo kuai kui kuan kun kuang
ha he hai hei hao hou han hen hang heng hong hu hua huo huai hui huan hun huang
ji jia jie jiao jiu jian jin jiang jing jiong ju jue juan jun
qi qia qie qiao qiu qian qin qiang qing qiong qu que quan qun
xi xia xie xiao xiu xian xin xiang xing xiong xu xue xuan xun
zha zhe zhi zhai zhei zhao zhou zhan zhen zhang zheng zhong zhu zhua zhuo zhuai zhui zhuan zhun zhuang
cha che chi chai chao chou chan chen chang cheng chong chu chua chuo chuai chui chuan chun chuang
sha she shi shai shei shao shou shan shen shang sheng shu shua shuo shuai shui shuan shun shuang
re ri rao rou ran ren rang reng rong ru rua ruo rui ruan run
za ze zi zai zei zao zou zan zen zang zeng zong zu zuo zui zuan zun
ca ce ci cai cao cou can cen cang ceng cong cu cuo cui cuan cun
sa se si sai sao sou san sen sang seng song su suo sui suan sun
`,sl=new Set(bx.trim().split(/\s+/));function wx(){let i={letters:[],en:[],zh1:[],zh2:[]};for(let e of"abcdefghijklmnopqrstuvwxyz")i.letters.push({key:e,text:e,kind:"letters",label:{ch:e}});for(let{w:e,zh:t}of ya)i.en.push({key:e,text:e,kind:"en",label:{en:e,zh:t}});for(let[e,t,n]of va)i.zh1.push({key:e,text:t,kind:"zh1",label:{hanzi:e,py:[ys(t,n)]}});for(let[e,t,n]of Ma)i.zh2.push({key:e,text:t.join(""),kind:"zh2",label:{hanzi:e,py:t.map((s,r)=>ys(s,n[r]))}});return i}var rl=wx();function zi(i){if(i.kind==="letters")return li(i.index).map(n=>({key:n,text:n,kind:"letters",label:{ch:n}}));let[e,t]=i.band;return i.kind==="en"?rl.en.filter(n=>n.text.length>=e&&n.text.length<=t):i.kind==="zh1"?rl.zh1.filter(n=>n.text.length>=e&&n.text.length<=t):rl.zh2.filter(n=>n.label.hanzi.length>=e&&n.label.hanzi.length<=t)}function Mu(i,e){let t=[];for(let n=0;n<i.length;n+=e)t.push({at:0,signs:i.slice(n,n+e).map(s=>({...s,pos:0,golden:!1}))});return t}function Sx(i,e){let t=zi(i);if(i.kind==="letters")return Ex(i,e);let n=i.signs,s=t.length>=i.count*1.5,r=()=>t[Math.floor(e()*t.length)],o=[],a=new Set;for(let c=0;c<i.count;c++){let l=o.length-o.length%n,h=o.slice(l),u=null,d=s?[0,1,2,3]:[1,2,3];e:for(let f of d)for(let x=0;x<300;x++){let y=r();if(!(f<1&&a.has(y.key))&&!(f<2&&h.some(g=>g.text[0]===y.text[0]))&&!(f<3&&o.length&&o[o.length-1].key===y.key&&t.length>1)){u=y;break e}}u||(u=r()),o.push(u),a.add(u.key)}return o}function Ex(i,e){let t=je.letters,n=i.index,s=Sn[n]||[],r=n>0?Sn[n-1]:[],o=li(n),a=o.filter(h=>!s.includes(h)&&!r.includes(h)),c=[];for(let h=0;h<t.minNew[n];h++)c.push(...s);for(let h=0;h<t.minRecent[n];h++)c.push(...r);c.length=Math.min(c.length,i.count);let l=ma(e,a);for(;c.length<i.count;)l.length||(l=ma(e,o)),c.push(l.pop());return Tx(c,i.signs,e).map(h=>({key:h,text:h,kind:"letters",label:{ch:h}}))}function Tx(i,e,t){let n=i.length;for(let s=0;;s++){let r=new Map;for(let c of i)r.set(c,(r.get(c)||0)+1);let o=[],a=!1;for(;o.length<n&&!a;){let c=[...r.keys()].filter(p=>r.get(p)>0),l=o[o.length-1],h=o.slice(o.length-o.length%e),u=Math.min(e-1-o.length%e,n-o.length-1),d=p=>{let b=Math.ceil((n-o.length)/2),m=0;for(let _ of c){let A=r.get(_)-(_===p?1:0);if(A+(_===p?1:0)>b)return!1;A>0&&_!==p&&!h.includes(_)&&(m+=1)}return m>=u},f=c.filter(p=>p!==l&&!h.includes(p));f.length||(f=c.filter(p=>!h.includes(p))),f.length||(f=c),a=f.some(p=>p===l||h.includes(p));let x=f.filter(d),y=x.length?x:f,g=y[Math.floor(t()*y.length)];r.set(g,r.get(g)-1),o.push(g)}if(!a||s>=50)return o}}function bu(i,e){let t=je.gate,n=je.rival,s=0;for(let c of e){let l=c.signs.reduce((h,u)=>h+u.text.length,0);s+=Math.min(t.maxSpacing,l*t.stride),c.at=s}let r=s+t.finishDist,o=e.reduce((c,l)=>c+l.signs.reduce((h,u)=>h+u.text.length,0),0),a=o/(i.rival.rate||1)+n.sprint+n.pad;return{length:r,totalChars:o,expectTime:a,pace:r/(a*n.paceFactor)}}function bt(i,e){let t=e===void 0?(Date.now()^Zc(i.id))>>>0:e,n=Ii(t),s=Sx(i,n),r=Mu(s,i.signs),o=[];r.forEach((a,c)=>a.signs.forEach((l,h)=>{c>0&&o.push([c,h])}));for(let[a,c]of ma(n,o).slice(0,i.golden))r[a].signs[c].golden=!0;return{id:i.id,level:i,seed:t,gates:r,...bu(i,r),practice:!1}}function wa(i,e,t){let n=t===void 0?(Date.now()^Zc(i.id+"p"))>>>0:t,s=Ii(n),r=zi(i),o=[],a=new Set;for(let h of e||[])h&&h.text&&!a.has(h.key)&&(o.push(h),a.add(h.key));let c=0;for(;o.length<je.practice.minItems&&c++<500;){let h=r[Math.floor(s()*r.length)];a.has(h.key)||(o.push(h),a.add(h.key))}let l=Mu(o,1);return{id:i.id,level:i,seed:n,gates:l,...bu(i,l),practice:!0,pace:0}}var al=new Map,ol=new Map;function Fe(i,e,t,n=.12,s=.04){let r=`rb:${i}:${e}:${t}:${n}:${s}`;if(al.has(r))return al.get(r);let o=new Vs,a=i/2-s,c=t/2-s;o.moveTo(-a+n,-c),o.lineTo(a-n,-c),o.quadraticCurveTo(a,-c,a,-c+n),o.lineTo(a,c-n),o.quadraticCurveTo(a,c,a-n,c),o.lineTo(-a+n,c),o.quadraticCurveTo(-a,c,-a,c-n),o.lineTo(-a,-c+n),o.quadraticCurveTo(-a,-c,-a+n,-c);let l=new ra(o,{depth:e-2*s,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:4});return l.rotateX(-Math.PI/2),l.center(),al.set(r,l),l}function At(i,e={}){let t=`${i}:${JSON.stringify(e)}`;return ol.has(t)||ol.set(t,new ft({color:i,roughness:.55,metalness:.05,...e})),ol.get(t)}var Ne={tire:At(1776929,{roughness:.92}),hub:At(14212064,{roughness:.35,metalness:.6}),glass:At(9425136,{roughness:.12,metalness:.25}),dark:At(2764598),chrome:At(14935530,{roughness:.25,metalness:.8}),head:At(16774870,{emissive:16773568,emissiveIntensity:1.8}),white:At(16250869),silver:At(13225170,{metalness:.6,roughness:.35}),tan:At(14723178),pink:At(16751317),red:At(15026253),blue:At(3112417),green:At(3050327),barRed:At(16726832,{emissive:16719904,emissiveIntensity:2.2}),barBlue:At(3112417,{emissive:2121983,emissiveIntensity:2.2}),flame:new Ct({color:8378623,transparent:!0,opacity:.85,blending:rs,depthWrite:!1,toneMapped:!1})},Ax=new zt(.13,.9,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.45),cl={},Rx=(i,e)=>{let t=`${i}:${e}`;return cl[t]||(cl[t]={t:new Mn(i,i,e,18).rotateZ(Math.PI/2),h:new Mn(i*.55,i*.55,e+.03,12).rotateZ(Math.PI/2)}),cl[t]};function nn(i){let e=new gt,t=new gt;e.add(t);let n=new ft({color:i,roughness:.42,metalness:.08});return{root:e,body:t,paint:n,wheels:[],flames:[],tails:[],bars:null,wheelAngle:0,wheelR:.36,length:4}}function Ue(i,e,t,n,s,r){let o=new Be(e,t);return o.position.set(n,s,r),o.castShadow=!0,i.add(o),o}function hi(i,{r:e,w:t,x:n,front:s,rear:r,extraRear:o=null}){i.wheelR=e;let a=o===null?[[s,!0],[r,!1]]:[[s,!0],[r,!1],[o,!1]];for(let[c,l]of a)for(let h of[-1,1]){let u=new gt;u.position.set(h*n,e,c);let d=new gt,f=Rx(e,t),x=new Be(f.t,Ne.tire);x.castShadow=!0,d.add(x),d.add(new Be(f.h,Ne.hub)),u.add(d),i.body.add(u),i.wheels.push({pivot:u,spin:d,front:l})}}function Oi(i,{y:e=.72,z:t=2.1,dx:n=.6,w:s=.42,h:r=.16,tailY:o=null}){for(let a of[-1,1]){Ue(i.body,Fe(s,r,.08,.03,.01),Ne.head,a*n,e,t);let c=Ue(i.body,Fe(s,r*.9,.08,.03,.01),Ne.tailPer(i),a*n,o===null?e+.02:o,-t);i.tails.push(c)}}Ne.tailPer=i=>(i._tail||(i._tail=At(16723245,{emissive:16718362,emissiveIntensity:1}).clone()),i._tail);function ui(i,e){for(let[t,n,s]of e){let r=new Be(Ax,Ne.flame);r.position.set(t,n,s),r.scale.setScalar(.001),i.body.add(r),i.flames.push(r)}}var vs=(i,e,t,n,s,r,o,a)=>{for(let c of[-1,1])Ue(i.body,new dt(r,o,a),e,c*t,n,s)},wu=(i,e,t,n,s,r,o=1)=>{let a=gs(e,{bg:t,fg:"#ffffff",font:120,w:256,h:256});for(let c of[-1,1]){let l=new Be(new St(o,o),new Ct({map:a,toneMapped:!1}));l.position.set(c*n,s,r),l.rotation.y=c>0?Math.PI/2:-Math.PI/2,i.body.add(l)}};function ll(i,{paintRoof:e=!0}={}){Ue(i.body,Fe(1.85,.62,4.2,.3,.06),i.paint,0,.62,0),Ue(i.body,Fe(1.66,.56,2.1,.3,.05),Ne.glass,0,1.2,-.15),e&&Ue(i.body,Fe(1.5,.1,1.7,.25,.02),i.paint,0,1.5,-.15),Ue(i.body,Fe(1.9,.2,.16,.05,.02),Ne.chrome,0,.46,2.1),Ue(i.body,Fe(1.9,.2,.16,.05,.02),Ne.chrome,0,.46,-2.1),Ue(i.body,Fe(.7,.18,.06,.03,.01),Ne.dark,0,.64,2.1);for(let t of[-1,1])Ue(i.body,Fe(.2,.1,.12,.03,.01),i.paint,t*.98,1,.72);return Oi(i,{dx:.6}),hi(i,{r:.36,w:.26,x:.82,front:1.32,rear:-1.32}),ui(i,[[-.45,.34,-2.12],[.45,.34,-2.12]]),i.length=4.2,i}function hl(i,{h:e=1.5,len:t=4.6,cabZ:n=1.5}={}){return Ue(i.body,Fe(2,e,t,.3,.06),i.paint,0,.35+e/2,0),Ue(i.body,Fe(2.04,.6,1.2,.2,.03),Ne.glass,0,.35+e-.3,n),Ue(i.body,Fe(2.04,.5,1.4,.2,.03),Ne.glass,0,.35+e-.35,n-2),Ue(i.body,Fe(2.04,.2,.16,.05,.02),Ne.dark,0,.5,t/2),Ue(i.body,Fe(2.04,.2,.16,.05,.02),Ne.dark,0,.5,-t/2),Oi(i,{y:.35+e*.45,z:t/2,dx:.7,w:.34,h:.2}),hi(i,{r:.38,w:.28,x:.88,front:t/2-.85,rear:-t/2+.85}),ui(i,[[-.5,.34,-t/2-.02],[.5,.34,-t/2-.02]]),i.length=t,i}var ul={sedan:i=>ll(nn(i)),taxi:i=>{let e=ll(nn(i));return Ue(e.body,Fe(.8,.26,.3,.06,.02),Ne.matTaxi(),0,1.68,-.15),e},suv:i=>{let e=nn(i);Ue(e.body,Fe(1.95,.8,4.4,.3,.06),e.paint,0,.78,0),Ue(e.body,Fe(1.78,.7,2.9,.3,.05),Ne.glass,0,1.5,-.2),Ue(e.body,Fe(1.62,.1,2.6,.25,.02),e.paint,0,1.9,-.2);for(let t of[-1,1])Ue(e.body,Fe(.06,.08,2.2,.02,.01),Ne.dark,t*.6,2,-.2);return Ue(e.body,Fe(2,.24,.18,.05,.02),Ne.dark,0,.48,2.2),Ue(e.body,Fe(2,.24,.18,.05,.02),Ne.dark,0,.48,-2.2),Oi(e,{y:.9,z:2.2,dx:.68,w:.36,h:.18}),hi(e,{r:.45,w:.32,x:.86,front:1.42,rear:-1.42}),ui(e,[[-.5,.36,-2.22],[.5,.36,-2.22]]),e.length=4.4,e},bus:i=>{let e=nn(i);return Ue(e.body,Fe(2.3,1.75,6.4,.25,.05),e.paint,0,1.2,0),Ue(e.body,Fe(2.34,.55,5.2,.15,.02),Ne.glass,0,1.72,.1),vs(e,Ne.dark,1.16,.95,0,.02,.12,6),Ue(e.body,Fe(.03,1.2,.8,.01,0),Ne.dark,1.16,.95,1.9),Oi(e,{y:.8,z:3.2,dx:.85,w:.34,h:.2}),hi(e,{r:.45,w:.3,x:1,front:2.1,rear:-2}),ui(e,[[.6,.34,-3.22]]),e.length=6.4,e},icecream:i=>{let e=hl(nn(i),{h:1.5,len:4.6,cabZ:1.5}),t=new Be(new zt(.45,.9,10).rotateX(Math.PI),Ne.tan);t.position.set(0,2.35,-.3),t.castShadow=!0;let n=new Be(new bn(.46,12,10),Ne.pink);n.position.set(0,2.95,-.3),n.castShadow=!0;let s=new Be(new bn(.12,8,6),Ne.red);return s.position.set(0,3.38,-.3),e.body.add(t,n,s),vs(e,Ne.pink,1.01,.9,0,.02,.3,4.2),e},tanker:i=>{let e=nn(i);Ue(e.body,Fe(1.7,.3,5.8,.05,.01),Ne.dark,0,.5,0),Ue(e.body,Fe(2,1.35,1.9,.3,.06),e.paint,0,1.15,1.75),Ue(e.body,Fe(2.04,.6,1,.2,.03),Ne.glass,0,1.55,2.1);let t=new Be(new na(.95,3,6,18).rotateX(Math.PI/2),Ne.silver);return t.position.set(0,1.4,-1.3),t.castShadow=!0,e.body.add(t),Ue(e.body,Fe(.2,.9,.2,.05,.01),Ne.chrome,.95,2.1,1),Oi(e,{y:.9,z:2.7,dx:.7,w:.34,h:.2}),hi(e,{r:.42,w:.32,x:.9,front:1.9,rear:-.7,extraRear:-2}),ui(e,[[-.5,.36,-3],[.5,.36,-3]]),e.length=5.8,e},ambulance:i=>{let e=hl(nn(i),{h:1.6,len:4.8,cabZ:1.65});vs(e,Ne.red,1.01,1,-.6,.02,.22,3);for(let s of[-1,1])Ue(e.body,new dt(.03,.5,.16),Ne.red,s*1.02,1.5,-.9),Ue(e.body,new dt(.03,.16,.5),Ne.red,s*1.02,1.5,-.9);let t=Ue(e.body,Fe(.5,.16,.3,.04,.01),Ne.barRed,-.35,2.03,1.3),n=Ue(e.body,Fe(.5,.16,.3,.04,.01),Ne.barBlue,.35,2.03,1.3);return e.bars={red:t,blue:n},e},police:i=>{let e=ll(nn(16250869));vs(e,Ne.blue,.93,.74,0,.02,.14,3.6);let t=Ue(e.body,Fe(.5,.16,.28,.04,.01),Ne.barRed,-.33,1.62,-.15),n=Ue(e.body,Fe(.5,.16,.28,.04,.01),Ne.barBlue,.33,1.62,-.15);return e.bars={red:t,blue:n},e},fire:i=>{let e=nn(i);Ue(e.body,Fe(2.2,1.6,2.2,.3,.06),e.paint,0,1.2,1.9),Ue(e.body,Fe(2.24,.6,1.2,.2,.03),Ne.glass,0,1.65,2.2),Ue(e.body,Fe(2.3,1.5,3.4,.2,.05),e.paint,0,1.15,-1.3),vs(e,Ne.silver,1.16,1,-1.3,.02,.22,3.2);for(let s of[-1,1])Ue(e.body,new dt(.08,.08,3.2),Ne.silver,s*.35,2.08,-1.3);for(let s=0;s<8;s++)Ue(e.body,new dt(.7,.06,.06),Ne.silver,0,2.08,-2.7+s*.4);let t=Ue(e.body,Fe(.5,.16,.3,.04,.01),Ne.barRed,-.35,2.08,1.9),n=Ue(e.body,Fe(.5,.16,.3,.04,.01),Ne.barBlue,.35,2.08,1.9);return e.bars={red:t,blue:n},Oi(e,{y:.9,z:3,dx:.8,w:.34,h:.2}),hi(e,{r:.45,w:.32,x:1,front:1.9,rear:-1.6}),ui(e,[[-.5,.36,-3.02],[.5,.36,-3.02]]),e.length=6,e},f1:i=>{let e=nn(i);Ue(e.body,Fe(.95,.42,4.3,.2,.04),e.paint,0,.5,0);let t=new Be(new zt(.38,.9,10).rotateX(Math.PI/2),e.paint);t.position.set(0,.5,2.55),t.castShadow=!0,e.body.add(t),Ue(e.body,Fe(.5,.42,.8,.12,.02),e.paint,0,.92,-.9);let n=new Be(new bn(.22,10,8),Ne.red);n.position.set(0,.95,-.2),e.body.add(n);for(let s of[-1,1])Ue(e.body,Fe(.45,.36,1.7,.12,.03),e.paint,s*.62,.5,-.3);Ue(e.body,Fe(1.9,.06,.55,.03,.01),e.paint,0,.22,2.2),Ue(e.body,Fe(1.5,.5,.08,.03,.01),e.paint,0,1.05,-2);for(let s of[-1,1])Ue(e.body,Fe(.06,.5,.3,.02,.01),Ne.dark,s*.5,.75,-2);for(let s of[-1,1])Ue(e.body,Fe(.3,.12,.06,.02,.01),Ne.head,s*.25,.5,2.2);return ui(e,[[-.18,.56,-2.2],[.18,.56,-2.2]]),hi(e,{r:.42,w:.42,x:.95,front:1.45,rear:-1.4}),e.length=4.5,e},mail:i=>{let e=hl(nn(16250869),{h:1.5,len:4.6,cabZ:1.5});return vs(e,Ne.green,1.01,.9,0,.02,.26,4.2),wu(e,["\u90AE"],"#2e8b57",1.03,1.5,-.6,.9),e},racer:i=>{let e=nn(i);Ue(e.body,Fe(1.9,.5,4.3,.3,.06),e.paint,0,.58,0),Ue(e.body,Fe(1.5,.46,1.8,.3,.05),Ne.glass,0,1.03,-.3),Ue(e.body,Fe(1.36,.08,1.5,.25,.02),e.paint,0,1.28,-.3),Ue(e.body,Fe(1.7,.06,.4,.03,.01),Ne.dark,0,1.08,-2);for(let t of[-1,1])Ue(e.body,Fe(.06,.3,.2,.02,.01),Ne.dark,t*.55,.9,-2);return Ue(e.body,Fe(1.9,.16,.2,.04,.01),Ne.dark,0,.4,2.1),Oi(e,{y:.68,z:2.15,dx:.62,w:.4,h:.12}),hi(e,{r:.36,w:.3,x:.84,front:1.35,rear:-1.35}),ui(e,[[-.4,.36,-2.2],[.4,.36,-2.2]]),e.length=4.3,e},rally:i=>{let e=ul.suv(i);return Ue(e.body,Fe(.6,.14,.5,.05,.01),Ne.white,0,2.1,.2),wu(e,["7"],"#ffffff",1,1.2,.2,.8),e}};Ne.matTaxi=()=>At(16106776,{emissive:16106776,emissiveIntensity:.3});var Cx={sedan:1.14,taxi:1.14,police:1.14,racer:1.12,f1:1.1,suv:1,rally:1,bus:1,fire:.95,tanker:.95,icecream:.9,ambulance:.9,mail:.9};function dl(i,e=15026253){let t=(ul[i]||ul.sedan)(e);return t.root.scale.setScalar(Cx[i]||1),t.kind=i,t.root.userData.model=t,t}var Su=(i,e)=>i.paint.color.set(e);function Sa(i,e){let{dt:t=0,time:n=0,speed:s=0,accel:r=0,boosting:o=!1,braking:a=!1,steer:c=0,spin:l=0}=e;i.wheelAngle+=s/i.wheelR*t;for(let d of i.wheels)d.front&&(d.pivot.rotation.y=c*.5),d.spin.rotation.x=i.wheelAngle;let h=Wt(-r*.012,-.07,.08);i.body.rotation.x=ai(i.body.rotation.x,h,6,t);let u=Wt(s/30,0,1);if(i.body.position.y=o?.015*Math.sin(n*40):.006*Math.sin(n*23)*u,i._tail&&(i._tail.emissiveIntensity=a?3.6:1),i.flames.length){let d=o?.7+Math.random()*.6:.001;for(let f of i.flames)f.scale.set(d,d,d*(.8+Math.random()*.7))}if(i.bars){let d=Math.floor(n*4)%2===0;i.bars.red.material=d?Ne.barRed:At(8003354),i.bars.blue.material=d?At(1716070):Ne.barBlue}l&&(i.root.rotation.y=l)}function Eu(i,e=[]){e.length=0;for(let t of i.flames)e.push(t.getWorldPosition(new D));return e}function Tu(i){let e=[],t=jc("#f4f4f0","#e5484d",6,!1),n=jc("#ffffff","#e5484d",8,!0),s=new ft({map:t,roughness:.7}),r=new ft({color:16747069,roughness:.6}),o=new ft({map:n,roughness:.6}),a=()=>new Ct({color:16726832,toneMapped:!1}),c=()=>new Ct({color:3133530,toneMapped:!1});function l(){let f=new gt,x=new dt(.5,5.6,.5);for(let _ of[-1,1]){let A=new Be(x,s);A.position.set(_*6.6,2.8,0),A.castShadow=!0,f.add(A)}let y=new Be(new dt(13.7,.55,.55),r);y.position.y=5.55,y.castShadow=!0,f.add(y);let g=[];for(let _ of[-1.3,0,1.3]){let A=new Be(new bn(.2,10,8),a());A.position.set(_,5.55,-.32),f.add(A),g.push(A)}let p=new Be(new dt(.5,.9,.5),new ft({color:15911244,roughness:.8}));p.position.set(2.45,.45,0),p.castShadow=!0,f.add(p);let b=new gt;b.position.set(2.45,1.05,0);let m=new Be(new dt(4.6,.13,.13),o);return m.position.x=-2.3,m.castShadow=!0,b.add(m),f.add(b),f.visible=!1,i.add(f),{group:f,pivot:b,arm:m,lights:g,cleared:0,wasCleared:!1}}let h=[];function u(f){for(h=f.gates;e.length<h.length;)e.push(l());e.forEach((x,y)=>{x.group.visible=!1,x.cleared=0,x.wasCleared=!1,x.pivot.rotation.z=0,x.lights.forEach(g=>g.material=a())})}function d(f,x,y){e.forEach((g,p)=>{if(p>=h.length){g.group.visible=!1;return}let b=h[p].at-f,m=b>-45&&b<460;if(g.group.visible=m,!m)return;if(g.group.position.z=b,p<x.gateIndex&&(g.wasCleared||(g.wasCleared=!0,g.cleared=1e-4),g.cleared<1)){g.cleared=Math.min(1,g.cleared+y*3);let A=pa(g.cleared);g.pivot.rotation.z=-1.35*A,g.cleared>.35&&g.lights.forEach(T=>T.material=c())}})}return{load:u,sync:d,pool:e}}function Au(i){let e=new gt,t=new Be(new St(12,2.6).rotateX(-Math.PI/2),new Ct({map:su(),toneMapped:!1}));t.position.y=.02,e.add(t);let n=new ft({color:16053488,roughness:.7});for(let a of[-1,1]){let c=new Be(new dt(.5,6.6,.5),n);c.position.set(a*6.6,3.3,0),c.castShadow=!0,e.add(c)}let s=new Be(new St(10,1.4),new Ct({map:gs(["\u7EC8 \u70B9"],{bg:"#2f7de1",fg:"#ffffff",w:512,h:72,font:52,border:"#ffffff"}),toneMapped:!1}));s.position.set(0,5.9,-.3),s.rotation.y=Math.PI,e.add(s);let r=new ft({color:16734815,roughness:.8,side:ln});for(let a of[-1,1]){let c=new Be(new St(1.2,.8),r);c.position.set(a*6,6.3,0),e.add(c)}e.visible=!1,i.add(e);function o(a,c){let l=c-a;e.visible=l>-45&&l<460,e.position.z=l}return{sync:o,group:e}}function z(i,e,...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e||{}))r==null||r===!1||(s==="class"?n.className=r:s==="html"?n.innerHTML=r:s==="style"?n.style.cssText=r:s==="dataset"?Object.assign(n.dataset,r):s.startsWith("on")?n.addEventListener(s.slice(2),r):n.setAttribute(s,r===!0?"":r));for(let s of t.flat(1/0))s==null||s===!1||n.append(s instanceof Node?s:String(s));return n}var Ru=(i,e=3,t="stars")=>`<span class="${t}">${"\u2605".repeat(i)}<span class="off">${"\u2605".repeat(Math.max(0,e-i))}</span></span>`,Ea=(i,e="coins")=>z("span",{class:e},z("i",{class:"coin"}),z("b",null,String(i)));function Cu(i){let e=Math.max(0,Math.round(i));return e>=60?`${Math.floor(e/60)} \u5206 ${e%60} \u79D2`:`${e} \u79D2`}function Iu(i){return`${Math.round(i*100)}%`}function Qs(i,e){return[...i].map((t,n)=>z("span",{class:"k"+(n<e?" done":n===e?" next":"")},t))}function Pu(i,e){let t=0;return i.py.map((n,s)=>{let r=ba(n).length,o=e>=t+r,a=!o&&e>=t;return t+=r,z("span",{class:"syl"+(o?" done":a?" active":"")},z("i",null,n),z("b",null,[...i.hanzi][s]))})}var Ta={mail:"\u{1F69A}",racer:"\u{1F3CE}\uFE0F",police:"\u{1F693}",rally:"\u{1F699}"};function Lu({store:i,onSelect:e,onGarage:t,onSettings:n,onTutorial:s}){let r=z("div",{id:"map",class:"screen map"}),o=z("div",{class:"topbar"},z("div",{class:"brand"},z("span",{class:"logo"},"\u{1F3C1}"),z("b",null,"\u6253\u5B57\u62C9\u529B\u8D5B")),z("div",{class:"top-actions"},z("button",{class:"btn",id:"btn-tutorial",onclick:s},"\u{1F590} \u6307\u6CD5\u5361"),z("button",{class:"btn",id:"btn-garage",onclick:t},"\u{1F697} \u8F66\u5E93"),z("button",{class:"btn icon",id:"btn-settings",onclick:n,title:"\u8BBE\u7F6E"},"\u2699\uFE0F"),Ea(i.coins(),"coins big"))),a=z("div",{class:"stages"});for(let c of nl){let l=c.levels.reduce((h,u)=>h+i.stars(u.id),0);a.append(z("div",{class:"stage",dataset:{stage:String(c.id)}},z("div",{class:"stage-head"},z("div",{class:"stage-name"},z("b",null,c.name),z("span",null,c.sceneName)),z("div",{class:"stage-rival"},z("span",{class:"emoji"},Ta[c.rival.car]),z("span",null,`\u5BF9\u624B\uFF1A${c.rival.name}`)),z("div",{class:"stage-stars"},"\u2605 ",z("b",null,String(l))," / 18")),z("div",{class:"levels"},c.levels.map(h=>{let u=i.unlocked(h.id),d=i.stars(h.id);return z("button",{class:"lvl"+(u?"":" locked")+(h.boss?" boss":"")+(u&&d===0?" new":""),id:"lvl-"+h.id,dataset:{id:h.id,unlocked:u?"1":"0"},title:u?ga(h):"\u5148\u901A\u8FC7\u4E0A\u4E00\u5173",onclick:()=>u&&e(h.id)},z("span",{class:"num"},h.boss?"\u{1F451}":String(h.index+1)),z("span",{class:"stars",html:u?Ru(d):"\u{1F512}"}),z("span",{class:"hint"},u?il(h):"\u672A\u89E3\u9501"))}))))}return r.append(o,z("div",{class:"map-body"},a),z("div",{class:"map-foot"},"\u70B9\u4EAE\u7740\u7684\u5173\u5361\u5F00\u59CB\u6BD4\u8D5B \xB7 \u6253\u5B57\u7528\u952E\u76D8\uFF0C\u83DC\u5355\u7528\u9F20\u6807")),r}function Du({store:i,index:e,onChange:t,onClose:n,onBuy:s}){let r=pn[e],o=i.owned(r.id),a=i.car()===r.id,c=i.colorOf(r.id),l=i.coins()>=r.price;return z("div",{id:"garage",class:"screen garage"},z("div",{class:"garage-top"},z("button",{class:"btn",id:"btn-garage-close",onclick:n},"\u2190 \u56DE\u5730\u56FE"),z("div",{class:"garage-title"},z("b",null,"\u8F66\u5E93"),z("span",null,"\u6512\u91D1\u5E01\u6362\u65B0\u8F66")),Ea(i.coins(),"coins big")),z("div",{class:"garage-panel"},z("button",{class:"arrow",id:"car-prev",title:"\u4E0A\u4E00\u8F86",onclick:()=>t((e+pn.length-1)%pn.length)},"\u25C0"),z("div",{class:"car-info"},z("div",{class:"car-name"},r.name,a&&o?z("span",{class:"tag"},"\u6B63\u5728\u5F00"):""),z("div",{class:"car-desc"},r.desc),z("div",{class:"swatches"},oi.map((u,d)=>z("span",{class:"swatch"+(d===c?" on":"")+(o?"":" disabled"),style:`--c:${u}`,title:lu[d],onclick:()=>{o&&(i.setColor(r.id,d),t(e))}}))),z("div",{class:"car-actions"},o?z("button",{class:"btn primary",id:"btn-car-select",disabled:a,onclick:()=>{i.setCar(r.id),t(e)}},a?"\u2713 \u5C31\u5F00\u8FD9\u8F86":"\u5F00\u8FD9\u8F86"):z("button",{class:"btn primary",id:"btn-car-buy",disabled:!l,onclick:()=>s(r.id)},`\u{1FA99} ${r.price} \u4E70\u4E0B`,l?"":z("small",{class:"sub"},`\u8FD8\u5DEE ${r.price-i.coins()} \u91D1\u5E01`)))),z("button",{class:"arrow",id:"car-next",title:"\u4E0B\u4E00\u8F86",onclick:()=>t((e+1)%pn.length)},"\u25B6")),z("div",{class:"garage-dots"},pn.map((u,d)=>z("span",{class:"dot"+(d===e?" on":"")+(i.owned(u.id)?"":" locked"),title:u.name}))))}function Uu({store:i,onChange:e,onClose:t,onReset:n}){let s=(a,c,l)=>z("label",{class:"setting"},z("input",{type:"checkbox",id:"set-"+a,checked:i.setting(a)?"checked":null,onchange:h=>{i.setSetting(a,h.target.checked),e(a,h.target.checked)}}),z("span",{class:"switch"}),z("span",{class:"setting-text"},z("b",null,c),z("small",null,l))),r=null,o=z("button",{class:"btn danger",id:"btn-reset",onclick:()=>{if(r){clearTimeout(r),n();return}o.textContent="\u518D\u70B9\u4E00\u6B21\uFF0C\u786E\u8BA4\u6E05\u7A7A",o.classList.add("armed"),r=setTimeout(()=>{o.textContent="\u6E05\u7A7A\u8FDB\u5EA6",o.classList.remove("armed"),r=null},3e3)}},"\u6E05\u7A7A\u8FDB\u5EA6");return z("div",{id:"settings",class:"overlay"},z("div",{class:"card settings-card"},z("h2",null,"\u8BBE\u7F6E"),s("sfx","\u97F3\u6548","\u5F15\u64CE\u58F0\u3001\u6309\u952E\u58F0\u3001\u8FC7\u5173\u7684\u97F3\u4E50"),s("speech","\u82F1\u6587\u6717\u8BFB","\u82F1\u6587\u5355\u8BCD\u51FA\u73B0\u65F6\u8BFB\u4E00\u904D"),s("keyboard","\u5C4F\u5E55\u5C0F\u952E\u76D8","\u9AD8\u4EAE\u4E0B\u4E00\u4E2A\u8981\u6309\u7684\u952E\uFF0C\u6309\u624B\u6307\u5206\u989C\u8272"),i.persistent?"":z("p",{class:"note"},"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u4FDD\u5B58\u8FDB\u5EA6\uFF0C\u5173\u6389\u9875\u9762\u540E\u8FDB\u5EA6\u4F1A\u4E22\u3002"),z("div",{class:"row"},o,z("button",{class:"btn primary",id:"btn-settings-close",onclick:t},"\u5B8C\u6210"))))}function Nu({onStart:i,onClose:e,firstTime:t}){let n=z("div",{class:"tutorial-kb"});for(let r of Pi){let o=z("div",{class:"krow"});for(let a of r){let c=a==="f"||a==="j";o.append(z("span",{class:`key f-${kt[a]}`+(c?" home":"")},a.toUpperCase(),c?z("i",{class:"bump"}):""))}n.append(o)}n.append(z("div",{class:"krow"},z("span",{class:"key space f-thumb"},"\u5927\u62C7\u6307\u653E\u5728\u7A7A\u683C\u4E0A")));let s=z("div",{class:"legend"},Object.values(Js).map(r=>z("span",{class:"legend-item",style:`--c:${r.color}`},z("i",null),r.name)));return z("div",{id:"tutorial",class:"overlay"},z("div",{class:"card tutorial-card"},z("h2",null,t?"\u51FA\u53D1\u524D\uFF0C\u5148\u628A\u624B\u653E\u597D":"\u6307\u6CD5\u5361"),z("div",{class:"tutorial-body"},n,s),z("ol",{class:"steps"},z("li",null,z("b",null,"\u98DF\u6307\u653E\u5728 F \u548C J \u4E0A"),"\u2014\u2014\u8FD9\u4E24\u4E2A\u952E\u4E0A\u6709\u4E00\u6761\u5C0F\u51F8\u8D77\uFF0C\u6478\u5F97\u5230\u3002\u5176\u5B83\u624B\u6307\u4F9D\u6B21\u6392\u5F00\uFF0C\u6BCF\u4E2A\u624B\u6307\u7BA1\u4E00\u79CD\u989C\u8272\u7684\u952E\u3002"),z("li",null,z("b",null,"\u773C\u775B\u770B\u8DEF\u724C\uFF0C\u522B\u770B\u624B"),"\u2014\u2014\u8DEF\u724C\u4E0A\u4EAE\u7740\u7684\u5B57\u6BCD\u5C31\u662F\u8981\u6572\u7684\u952E\uFF0C\u5C4F\u5E55\u4E0B\u65B9\u7684\u5C0F\u952E\u76D8\u4F1A\u544A\u8BC9\u4F60\u7528\u54EA\u6839\u624B\u6307\u3002"),z("li",null,z("b",null,"\u6253\u4E00\u4E2A\u5B57\u6BCD\uFF0C\u8F66\u5F80\u524D\u51B2\u4E00\u6BB5"),"\uFF0C\u505C\u624B\u8F66\u5C31\u505C\uFF0C\u6253\u9519\u4F1A\u6389\u4E00\u70B9\u901F\u5EA6\u3002\u8DEF\u724C\u6CA1\u6253\u5B8C\uFF0C\u8F66\u5C31\u505C\u5728\u95F8\u524D\uFF1B\u6253\u5B8C\u9053\u95F8\u5C31\u62AC\u8D77\u3002\u6700\u540E\u4E00\u4E2A\u5B57\u6BCD\u6253\u5B8C\u540E\u51B2\u8FC7\u7EC8\u70B9\uFF0C\u6BD4\u5BF9\u624B\u5148\u5230\u5C31\u8D62\uFF01"),z("li",null,z("b",null,"\u8DEF\u724C\u662F\u5C0F\u5199\uFF0C\u952E\u76D8\u662F\u5927\u5199"),"\u2014\u2014\u6309\u540C\u4E00\u4E2A\u5B57\u6BCD\u7684\u952E\u5C31\u884C\uFF0C\u4E0D\u7528\u6309 Shift\u3002\u8DEF\u724C\u4E0A\u5934\u4E0A\u6709\u70B9\u7684\u662F\u5C0F\u5199 i\uFF0C\u6309 ",z("i",{class:"key mini f-"+kt.i},"I")," \u952E\uFF1B\u5E95\u4E0B\u6709\u4E00\u6487\u5C0F\u52FE\u7684\u662F\u5C0F\u5199 l\uFF0C\u6309 ",z("i",{class:"key mini f-"+kt.l},"L")," \u952E\uFF0C\u522B\u8BA4\u9519\u3002")),z("div",{class:"row"},e?z("button",{class:"btn",id:"btn-tutorial-close",onclick:e},"\u5173\u95ED"):"",z("button",{class:"btn primary",id:"btn-tutorial-start",onclick:i},t?"\u77E5\u9053\u4E86\uFF0C\u51FA\u53D1\uFF01":"\u7EE7\u7EED"))))}function zu({onPause:i}){let e=z("b",{id:"hud-title"}),t=z("span",{id:"hud-sub"}),n=z("span",{class:"marker me",id:"prog-me"},"\u{1F697}"),s=z("span",{class:"marker rival",id:"prog-rival"},"\u{1F69A}"),r=z("b",{id:"hud-coins"},"0"),o=z("b",{id:"combo-n"},"0"),a=z("div",{id:"combo",class:"combo hidden"},"\u{1F525} \u8FDE\u51FB \xD7",o),c=z("div",{id:"signs",class:"signs"}),l=z("div",{id:"announce",class:"announce hidden"}),h=z("div",{id:"banner-caps",class:"banner hidden"},"\u{1F513} \u5927\u5199\u9501\u5B9A\u5F00\u7740\uFF0C\u6309\u4E00\u4E0B Caps Lock \u5173\u6389"),u=z("div",{id:"banner-ime",class:"banner hidden"},"\u2328\uFE0F \u8BF7\u5207\u5230\u82F1\u6587\u8F93\u5165\u6CD5\uFF08\u6309 Caps Lock \u6216 Control + \u7A7A\u683C\uFF09"),d=z("div",{id:"hud-practice",class:"pill hidden"},"\u{1F3AF} \u53EA\u7EC3\u6253\u9519\u7684 \xB7 \u6CA1\u6709\u5BF9\u624B"),f=z("div",{id:"hud",class:"screen hud hidden"},z("div",{class:"hud-top"},z("button",{class:"btn icon",id:"btn-pause",title:"\u6682\u505C\uFF08Esc\uFF09",onclick:i},"\u23F8"),z("div",{class:"hud-level"},e,t),z("div",{class:"progress"},z("div",{class:"track"},s,n,z("span",{class:"flag"},"\u{1F3C1}"))),z("div",{class:"hud-coins"},z("i",{class:"coin"}),r),d),a,c,l,h,u),x=null,y=[],g=null;function p(m,_){let A=z("div",{class:"board"});return m.kind==="letters"?A.append(z("div",{class:"txt letter"},Qs(m.text,_.pos))):m.kind==="en"?A.append(z("div",{class:"txt"},Qs(m.text,_.pos)),z("div",{class:"sub"},m.label.zh)):A.append(z("div",{class:"hanzi"},Pu(m.label,_.pos)),z("div",{class:"txt keys"},Qs(m.text,_.pos))),A}return{el:f,show(){f.classList.remove("hidden")},hide(){f.classList.add("hidden"),c.replaceChildren(),y=[],l.classList.add("hidden")},setLevel(m,{practice:_=!1,rivalEmoji:A="\u{1F69A}"}={}){e.textContent=`${m.stageName} \xB7 \u7B2C ${m.index+1} \u5173${m.boss?"\uFF08Boss\uFF09":""}`,t.textContent=`${m.sceneName} \xB7 \u5BF9\u624B\uFF1A${m.rival.name} \xB7 ${ga(m)}`,s.textContent=A,d.classList.toggle("hidden",!_),s.classList.toggle("hidden",_),r.textContent="0",a.classList.add("hidden")},progress(m,_){n.style.left=`${(Math.max(0,Math.min(1,m))*100).toFixed(2)}%`,s.style.left=`${(Math.max(0,Math.min(1,_))*100).toFixed(2)}%`},coins(m){r.textContent=String(m)},combo(m){o.textContent=String(m),m>=3?(a.classList.remove("hidden","pop"),a.offsetWidth,a.classList.add("pop")):a.classList.add("hidden")},announce(m,_="",A=900){l.textContent=m,l.className="announce "+_,clearTimeout(x),_!=="count"&&(x=setTimeout(()=>l.classList.add("hidden"),A))},hint(m,_=1800){clearTimeout(x),l.className="announce hint";let A=m==="l"?"i":"l";l.replaceChildren("\u8981\u6309 ",z("i",{class:`key f-${kt[m]}`},m.toUpperCase())," \u952E\uFF0C\u4E0D\u662F ",z("i",{class:`key wrong f-${kt[A]}`},A.toUpperCase())," \u952E"),x=setTimeout(()=>l.classList.add("hidden"),_)},banners({caps:m,ime:_}){h.classList.toggle("hidden",!m),u.classList.toggle("hidden",!_)},showGate(m,_){if(c.replaceChildren(),c.dataset.n=String(m.signs.length),y=m.signs.map(A=>{let T=z("div",{class:"sign"+(A.golden?" golden":"")},p(A,A),z("div",{class:"lock"},"\u{1F447} \u5148\u6253\u6211"));return c.append(T),T}),_){for(let A of y){let T=A.getBoundingClientRect();A.style.transform=`translate(${(_.x-(T.left+T.width/2)).toFixed(0)}px, ${(_.y-(T.top+T.height/2)).toFixed(0)}px) scale(0.12)`,A.style.opacity="0"}c.offsetWidth}for(let A of y)A.classList.add("in"),A.style.transform="",A.style.opacity=""},updateSigns(m,_){m&&m.signs.forEach((A,T)=>{let R=y[T];if(!R)return;R.querySelector(".board").replaceWith(p(A,A));let P=A===_;R.classList.toggle("locked",P),R.classList.toggle("done",A.done),R.querySelector(".lock").textContent=P?"\u{1F449} \u5728\u6253\u8FD9\u5757":"\u{1F447} \u5148\u6253\u6211"})},popSigns(){for(let m of y)m.classList.remove("in"),m.classList.add("pop");clearTimeout(g),g=setTimeout(()=>{for(let m of y)m.classList.contains("pop")&&m.remove();y=y.filter(m=>!m.classList.contains("pop"))},420)},clearSigns(){c.replaceChildren(),y=[]},flashMiss(){for(let m of y)!m.classList.contains("locked")&&y.length>1||(m.classList.remove("err"),m.offsetWidth,m.classList.add("err"))}}}function Ou({result:i,reward:e,level:t,rivalName:n,hasNext:s,onRetry:r,onPractice:o,onNext:a,onMap:c,onStar:l}){let h=i.practice,u=h?"\u{1F3AF} \u7EC3\u4E60\u5B8C\u6210":i.win?e&&e.firstClear?"\u{1F3C6} \u8FC7\u5173\u5566\uFF01":"\u2705 \u53C8\u8D62\u4E86\u4E00\u6B21":"\u{1F4A8} \u5BF9\u624B\u5148\u5230\u7EC8\u70B9\u4E86",d=h?"\u8FD9\u4E9B\u8BCD\u518D\u7EC3\u51E0\u904D\u5C31\u719F\u4E86":i.win?`\u6BD4${n}\u5148\u5230\u4E86\u7EC8\u70B9\uFF0C\u6F02\u4EAE\uFF01`:`${n}\u5148\u5230\u4E86\u7EC8\u70B9\u3002\u522B\u7070\u5FC3\uFF0C\u773C\u775B\u770B\u8DEF\u724C\u3001\u624B\u6307\u8BB0\u4F4F\u4F4D\u7F6E\uFF0C\u518D\u6765\u4E00\u6B21\u4E00\u5B9A\u884C\uFF01`,f=i.correct+i.wrong,x=Object.entries(i.keyErrors).sort((_,A)=>A[1]-_[1]).slice(0,3),y=z("div",{class:"stat"},z("span",null,f?"\u6700\u5BB9\u6613\u6253\u9519":"\u5C0F\u63D0\u793A"),z("div",{class:"wrong-keys"},f?x.length?x.map(([_,A])=>z("span",{class:"wkey"},z("i",{class:`key f-${kt[_]}`,title:Js[kt[_]].name},_.toUpperCase()),`\xD7${A}`,z("small",null,Js[kt[_]].short))):z("b",{class:"good"},"\u4E00\u4E2A\u90FD\u6CA1\u9519\uFF01"):z("b",{class:"good"},"\u8DEF\u724C\u4E0A\u4EAE\u7740\u7684\u5B57\u6BCD\uFF0C\u7167\u7740\u6572\u5C31\u884C"))),g=[];if(!h&&e){e.coins>0&&g.push(`+${e.coins} \u91D1\u5E01`);let _=[];e.firstClear?_.push(`\u9996\u6B21\u901A\u5173 ${i.stars} \u661F`):i.win&&_.push("\u518D\u6B21\u901A\u5173"),e.goldenCoins&&_.push(`\u91D1\u8272\u8DEF\u724C +${e.goldenCoins}`),_.length&&g.push(_.join(" \xB7 "))}let p=z("div",{class:"big-stars"},[0,1,2].map(_=>z("span",{class:"star"+(_<i.stars?"":" off"),dataset:{i:String(_)}},"\u2605"))),b=z("div",{class:"card result-card"+(i.win||h?"":" lose")},z("h2",{id:"result-title"},u),z("p",{class:"sub"},d),h?"":p,g.length?z("div",{class:"coin-line"},z("i",{class:"coin"}),g.join("\u3000")):"",z("div",{class:"stats"},z("div",{class:"stat"},z("span",null,"\u6B63\u786E\u7387"),z("b",null,f?Iu(i.accuracy):"\u2014")),z("div",{class:"stat"},z("span",null,"\u901F\u5EA6"),z("b",null,`${Math.round(i.kpm)} \u4E2A/\u5206\u949F`)),z("div",{class:"stat"},z("span",null,"\u6700\u957F\u8FDE\u51FB"),z("b",null,`${i.maxCombo} \u4E0B`)),z("div",{class:"stat"},z("span",null,"\u7528\u65F6"),z("b",null,Cu(i.time))),y),z("div",{class:"row result-actions"},z("button",{class:"btn",id:"btn-retry",onclick:r},"\u518D\u6765\u4E00\u6B21"),!h&&i.mistakes.length?z("button",{class:"btn",id:"btn-practice",onclick:o},"\u53EA\u7EC3\u6253\u9519\u7684"):"",h?z("button",{class:"btn primary",id:"btn-race",onclick:r},"\u518D\u53BB\u6BD4\u4E00\u6B21"):"",!h&&i.win&&s?z("button",{class:"btn primary",id:"btn-next",onclick:a},"\u4E0B\u4E00\u5173 \u25B6"):"",z("button",{class:"btn",id:"btn-map",onclick:c},"\u56DE\u5730\u56FE"))),m=z("div",{id:"result",class:"overlay"},b);return!h&&i.stars>0&&[...p.querySelectorAll(".star:not(.off)")].forEach((_,A)=>{_.classList.add("wait"),setTimeout(()=>{_.classList.remove("wait"),l&&l(A)},350+A*320)}),m}function Fu(){let i=z("div",{id:"keyboard",class:"keyboard","aria-hidden":"true"}),e={};for(let n of Pi){let s=z("div",{class:"krow"});for(let r of n){let o=z("span",{class:`key f-${kt[r]}`,dataset:{key:r}},r.toUpperCase());e[r]=o,s.append(o)}i.append(s)}let t={};return{el:i,setNext(n){for(let[s,r]of Object.entries(e))r.classList.toggle("next",n.includes(s))},flash(n,s){let r=e[n];r&&(r.classList.remove("hit","miss"),r.offsetWidth,r.classList.add(s?"hit":"miss"),clearTimeout(t[n]),t[n]=setTimeout(()=>r.classList.remove("hit","miss"),260))},reset(){for(let n of Object.values(e))n.classList.remove("next","hit","miss")}}}var Ix={mail:16250869,racer:13635626,police:16250869,rally:3112417},Px={mail:3050327,racer:16106776,police:2042436,rally:15026253};function ku(i){let{stage:e,sky:t,road:n,scenery:s,effects:r,cam:o,audio:a,speech:c,store:l,ui:h,speedlines:u}=i,d=mn(),f=_s(d),x=Tu(e.scene),y=Au(e.scene),g=Fu(),p=zu({onPause:()=>oe(!0)});h.append(p.el);let b=z("div",{id:"kb-wrap",class:"kb-wrap hidden"},g.el);h.append(b);let m={screen:"map",paused:!1,overlay:null,level:null,track:null,practice:!1,mapEl:null,garageEl:null,garageIndex:0,runCoins:0,goldenShown:0,spinT:0,spinStarted:!1,finishT:-1,resultShown:!1,prevSpeed:0,prevLead:0,jolt:0,menuDist:0,lastCd:null,caps:!1,ime:!1,shownGate:-1,lastReward:null,confettiT:0},_=null,A=null,T=[],R=new D(0,-1.1,0),P=new D(0,-1.3,0),S=[];function v(H,J){_&&e.scene.remove(_.root);let w=xa(H);_=dl(w.kind,oi[J]||oi[0]),_.root.position.set(0,0,0),e.scene.add(_.root)}function I(H,J){A&&e.scene.remove(A.root),A=dl(H,(J?Px:Ix)[H]||16777215),A.root.position.set(4,0,-60),A.root.visible=!1,e.scene.add(A.root)}function W(H){t.setTheme(H),n.setTheme(H),s.setTheme(H),r.setSnow(H==="snow")}function k(H){document.documentElement.dataset.theme=H}function G(){for(let H of h.querySelectorAll(":scope > .overlay"))H.remove();m.overlay=null}function te(H,J){G(),J&&h.append(J),m.overlay=H}function q(H,J=1600){!A||!A.root.visible||(e.label("rival-bubble",{html:`<span class="bubble">${H}</span>`,anchor:()=>A.root.position.clone().add(new D(0,3.4,0)),cls:"bubble-wrap"}),clearTimeout(q.t),q.t=setTimeout(()=>e.hideLabel("rival-bubble"),J))}q.t=null;function le(H,J){e.label("coin-pop",{html:`<span class="coin-pop">${H}</span>`,anchor:[J.x,J.y,J.z]});let w=e.label("coin-pop");w.classList.remove("rise"),w.offsetWidth,w.classList.add("rise"),clearTimeout(le.t),le.t=setTimeout(()=>e.hideLabel("coin-pop"),1100)}le.t=null;function L(){a.setEnabled(l.setting("sfx")),c.setEnabled(l.setting("speech")),b.classList.toggle("hidden",m.screen!=="play"||!l.setting("keyboard"))}function Z(){let H=it[0];for(let J of it)l.unlocked(J.id)&&(H=J);return H.scene}function ne(){G(),m.screen="map",m.paused=!1,f.state.state="idle",p.hide(),m.garageEl&&(m.garageEl.remove(),m.garageEl=null),m.mapEl&&m.mapEl.remove(),k(Z()),W(Z()),v(l.car(),l.colorOf(l.car())),A&&(A.root.visible=!1);for(let H of x.pool)H.group.visible=!1;y.group.visible=!1,r.reset(),e.hideLabel("rival-bubble"),e.hideLabel("coin-pop"),m.mapEl=Lu({store:l,onSelect:H=>ve(H),onGarage:ue,onSettings:()=>U(),onTutorial:()=>X(!1)}),h.prepend(m.mapEl),L(),o.setMode("orbit",{focus:R,radius:10,height:2.8,angle:.7})}function ue(){G(),m.screen="garage",p.hide(),m.mapEl&&(m.mapEl.remove(),m.mapEl=null),m.garageIndex=Math.max(0,pn.findIndex(H=>H.id===l.car())),V(),L(),o.setMode("orbit",{focus:P,radius:8.6,height:2.6,angle:1})}function V(){m.garageEl&&m.garageEl.remove(),m.garageEl=Du({store:l,index:m.garageIndex,onChange:H=>{m.garageIndex=H,V(),se()},onClose:ne,onBuy:H=>{l.buy(H)&&(a.play("buy"),l.setCar(H)),V(),se()}}),h.prepend(m.garageEl)}function se(){let H=pn[m.garageIndex],J=l.owned(H.id);v(H.id,J?l.colorOf(H.id):0),Su(_,oi[J?l.colorOf(H.id):0])}function U(){let H=Uu({store:l,onChange:()=>L(),onClose:()=>{G(),m.screen==="play"&&oe(!0)},onReset:()=>{l.reset(),L(),G(),m.screen==="garage"?ue():m.screen==="map"?ne():ve(m.level.id,{practice:m.practice})}});te("settings",H)}function X(H,J){let w=!H&&m.screen==="play"&&m.paused,M=()=>w?fe():G(),B=Nu({firstTime:H,onStart:()=>{J?J():M()},onClose:H?null:M});te("tutorial",B)}function fe(){m.paused=!0;let H=z("div",{id:"pause",class:"overlay"},z("div",{class:"card"},z("h2",null,"\u6682\u505C\u4E2D"),z("div",{class:"col"},z("button",{class:"btn primary",id:"btn-resume",onclick:()=>oe(!1)},"\u7EE7\u7EED\u6BD4\u8D5B"),z("button",{class:"btn",id:"btn-fingers",onclick:()=>X(!1)},"\u{1F590} \u770B\u770B\u6307\u6CD5\u5361"),z("button",{class:"btn",id:"btn-restart",onclick:()=>ve(m.level.id,{practice:m.practice})},"\u91CD\u65B0\u5F00\u59CB"),z("button",{class:"btn",id:"btn-quit",onclick:ne},"\u56DE\u5730\u56FE"))));te("pause",H)}function oe(H){m.screen!=="play"||f.state.state==="finished"||(H?(!m.paused||m.overlay!=="pause")&&fe():m.paused&&(m.paused=!1,(m.overlay==="pause"||m.overlay==="tutorial")&&G()))}function ve(H,{practice:J=!1,seed:w}={}){let M=ci(H);return M?(G(),m.mapEl&&(m.mapEl.remove(),m.mapEl=null),m.garageEl&&(m.garageEl.remove(),m.garageEl=null),m.level=M,m.practice=J,m.track=J?wa(M,l.mistakes(H),w):bt(M,w),k(M.scene),W(M.scene),f.start(m.track,{practice:J}),x.load(m.track),I(M.rival.car,M.boss),v(l.car(),l.colorOf(l.car())),r.reset(),Object.assign(m,{runCoins:0,goldenShown:0,spinT:0,spinStarted:!1,finishT:-1,resultShown:!1,prevSpeed:0,prevLead:0,jolt:0,lastCd:null,shownGate:-1,lastReward:null,confettiT:0}),m.screen="play",m.paused=!1,p.setLevel(M,{practice:J,rivalEmoji:Ta[M.rival.car]}),p.show(),g.reset(),L(),o.setMode("chase"),e.hideLabel("rival-bubble"),e.hideLabel("coin-pop"),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),!J&&!l.tutorialSeen()&&(m.paused=!0,X(!0,()=>{l.setTutorialSeen(),G(),m.paused=!1})),!0):!1}function Le(H){for(let J of S)clearTimeout(J);S=[],c.cancel(),m.level.kind==="en"&&H.signs.forEach((J,w)=>{S.push(setTimeout(()=>c.speak(J.label.en),150+w*1200))})}function ze(H){let J=d.state,w=f.type(H);if(w.type==="ignored")return w;if(w.type==="miss"){a.play("miss"),g.flash(H,!1),o.addShake(.7),m.jolt=1,r.miss(0,.5,-2.3),p.flashMiss();let M=H==="i"?"l":H==="l"?"i":null;M&&d.expected().includes(M)&&p.hint(M)}else if(a.play("key",J.combo),g.flash(H,!0),o.kick(.22),p.combo(J.combo),w.type==="signDone"&&a.play("pop"),w.type==="gateDone"){a.play("gate"),p.popSigns();let M=J.goldenOk-m.goldenShown;if(M>0){m.goldenShown=J.goldenOk;let B=(m.level.boss?je.coins.goldenBoss:je.coins.golden)*M;m.runCoins+=B,p.coins(m.runCoins),a.play("golden"),le(`\u{1FA99} +${B}`,{x:0,y:4.5,z:6})}}return p.updateSigns(d.gate(),d.state.locked),w}function Oe(H){if(H.metaKey||H.ctrlKey||H.altKey||(m.caps=typeof H.getModifierState=="function"?H.getModifierState("CapsLock"):!1,m.screen!=="play"))return null;if(H.key==="Escape")return(!m.overlay||m.overlay==="pause")&&oe(!m.paused),null;if(m.paused||m.overlay)return null;let J=H.key&&H.key.length===1?H.key.toLowerCase():H.key;return!/^[a-z]$/.test(J)||H.repeat?null:(H.preventDefault(),ze(J))}let ee="";function ce(H,J){if(H==="start")m.ime=!0,ee="";else if(H==="update"){m.ime=!0;let w=(J||"").toLowerCase();if(w.startsWith(ee))for(let M of w.slice(ee.length))/^[a-z]$/.test(M)&&ze(M);ee=w.length>=ee.length?w:""}else H==="end"&&(ee="",setTimeout(()=>m.ime=!1,1200))}function C(H,J){let w=f.state,M=d.state;n.setDist(w.dist),s.setDist(w.dist),x.sync(w.dist,{gateIndex:M.gi},H),y.sync(w.dist,m.track.length);let B=H>0?(w.speed-m.prevSpeed)/H:0;m.prevSpeed=w.speed,m.jolt=Math.max(0,m.jolt-H*3);let j=w.boost>7&&w.speed>1,re=m.spinT>0?Zs(1-Wt(m.spinT/1.4,0,1))*Math.PI*2:0;Sa(_,{dt:H,time:J,speed:w.speed+(m.spinT>0?8:0),accel:B,boosting:j,braking:w.stopped||B<-9,spin:re}),m.jolt>0?_.body.rotation.z=Math.sin(J*60)*.08*m.jolt:_.body.rotation.z=ai(_.body.rotation.z,0,10,H),j&&r.boost(Eu(_,T)),m.level.scene==="snow"&&w.speed>6&&Math.random()<.6&&r.spray((Math.random()-.5)*1.8,.1,1.3);let Q=w.practice?-999:w.rival.dist-w.dist,Re=Q>-40&&Q<450;if(A.root.visible=Re,Re&&(A.root.position.set(4,0,Q),Sa(A,{dt:H,time:J,speed:w.rival.speed,boosting:!1,braking:!1})),!w.practice&&w.state==="running"&&(m.prevLead>0&&w.rival.lead<=0?(a.play("honk"),q("\u{1F624}")):m.prevLead<0&&w.rival.lead>0&&w.time>2&&q("\u{1F60F}"),m.prevLead=w.rival.lead),M.gi!==m.shownGate){m.shownGate=M.gi;let xe=d.gate();xe&&(p.showGate(xe,e.project(0,5.5,xe.at-w.dist)),Le(xe))}if(p.progress(w.dist/m.track.length,w.practice?1:w.rival.dist/m.track.length),p.banners({caps:m.caps,ime:m.ime}),g.setNext(w.state==="running"&&!m.paused?d.expected():[]),w.state==="countdown"){let xe=Math.ceil(w.cd);xe!==m.lastCd&&(m.lastCd=xe,p.announce(String(xe),"count"),a.play("beep"))}else w.state==="running"&&m.lastCd!==0&&(m.lastCd=0,p.announce("\u51FA\u53D1\uFF01","go"),a.play("go"));r.update(H,w.speed),o.update(H,{speed:w.speed,time:J});let _e=Wt((w.speed-15)/22,0,1)*(j?1:.55);if(w.state==="finished"&&m.finishT<0&&(m.finishT=0,Se(w.result)),m.finishT>=0){m.finishT+=H,w.result.win&&!m.spinStarted&&(w.speed<.5||m.finishT>1.3)&&(m.spinStarted=!0,m.spinT=1.4),m.spinT>0&&(m.spinT=Math.max(0,m.spinT-H));let xe=w.result.win?2.8:1.4;w.result.win&&m.finishT<1.8&&(m.confettiT-=H,m.confettiT<=0&&(m.confettiT=.3,e.burst((Math.random()-.5)*8,4,4+Math.random()*4,90))),!m.resultShown&&m.finishT>xe&&(m.resultShown=!0,ae(w.result))}return _e}function Se(H){p.popSigns(),p.combo(0),a.play(H.win?"win":"lose"),m.practice||q(H.win?"\u{1F44D}":"\u{1F389}",2200),H.win&&e.burst(0,3,5,160)}function ae(H){p.clearSigns();let J=l.applyResult(m.level.id,H);l.setMistakes(m.level.id,H.mistakes),m.lastReward=J;let w=l.nextLevel(m.level.id),M=Ou({result:H,reward:J,level:m.level,rivalName:m.level.rival.name,hasNext:!!(w&&l.unlocked(w)),onRetry:()=>ve(m.level.id,{practice:!1}),onPractice:()=>ve(m.level.id,{practice:!0}),onNext:()=>ve(w,{practice:!1}),onMap:ne,onStar:B=>a.play("star",B)});te("result",M)}function ge(H){let J=e.st.time,w=0;m.screen==="play"?(m.paused||f.step(H),w=C(H,J)||0,m.paused&&(w=0),a.engine(Wt(f.state.speed/40,0,1),f.state.boost>7,!m.paused&&f.state.state==="running")):(m.menuDist+=H*2.5,n.setDist(m.menuDist),s.setDist(m.menuDist),_&&(_.root.position.set(0,0,0),Sa(_,{dt:H,time:J,speed:0})),o.update(H,{time:J}),a.engine(0,!1,!1)),t.update(H,J),s.update(H,J),u.draw(H,w)}return{typing:d,race:f,store:l,hud:p,keyboard:g,showMap:ne,showGarage:ue,startLevel:ve,handleKey:ze,onKey:Oe,onComposition:ce,pause:oe,openSettings:U,openTutorial:X,update:ge,state:()=>({screen:m.screen,paused:m.paused,overlay:m.overlay,level:m.level?m.level.id:null,practice:m.practice,runCoins:m.runCoins,caps:m.caps,ime:m.ime,lastReward:m.lastReward,race:f.snapshot(),typing:d.snapshot(),cam:o.state.mode,rivalVisible:!!(A&&A.root.visible),signs:[...p.el.querySelectorAll("#signs .sign")].map(H=>({cls:H.className,text:H.querySelector(".txt")?H.querySelector(".txt").textContent:""}))}),get G(){return m},playerModel:()=>_,rivalModel:()=>A}}var Lx="abcdefghijklmnopqrstuvwxyz".split("");function Bu(i,e,t){let n=mn(),s=_s(n),r=bt(i,t);s.start(r);let o=Ii(t*7+13),a=1/60,c=()=>e.rate>0?-Math.log(1-o())/e.rate:1/0,l=c(),h=0,u=-1/0,d=0,f=null;for(;s.state.state!=="finished"&&h<900;)if(s.step(a),h+=a,s.state.state==="running"){if(h>=l){let y=n.expected(),g;if(y.length&&o()>=e.err)g=y[Math.floor(o()*y.length)];else do g=Lx[Math.floor(o()*26)];while(y.includes(g));let p=n.state.correct;s.type(g),n.state.correct>p&&(f=h),l=h+c()}s.state.stopped&&(d+=a),u=Math.max(u,s.state.rival.lead/r.length)}let x=s.state.result;return{id:i.id,finished:s.state.state==="finished",win:!!(x&&x.win),stars:x?x.stars:-1,time:x?Math.round(x.time):-1,acc:x?Math.round(x.accuracy*100):-1,maxLead:Math.round(u*100)/100,stopped:Math.round(d),dist:Math.round(s.state.dist),postType:x&&x.win&&f!==null?Math.round((x.time-f)*10)/10:null,simT:Math.round(h),margin:x&&x.win?Math.round((r.length-s.state.rival.dist)/r.length*100)/100:null}}var st=i=>document.querySelector(i),En=i=>[...document.querySelectorAll(i)],fl=()=>new Promise(i=>setTimeout(i,0)),Ms=i=>window.dispatchEvent(new KeyboardEvent("keydown",{key:i,bubbles:!0,cancelable:!0})),pt=i=>{let e=typeof i=="string"?st(i):i;if(!e)throw new Error("\u627E\u4E0D\u5230\u5143\u7D20 "+i);e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))};function Aa(i){let e=getComputedStyle(i),t=o=>{let a=document.createElement("canvas");a.width=160,a.height=200;let c=a.getContext("2d");return c.font=`${e.fontWeight} 100px ${e.fontFamily}`,c.textBaseline="alphabetic",c.fillStyle="#000",c.fillText(o,20,150),c.getImageData(0,0,160,200).data},n=t("l"),s=t("I"),r=0;for(let o=3;o<n.length;o+=4)n[o]!==s[o]&&(r+=1);return r}async function Hu(i){let e=[],t=0,n=(c,l,h)=>{e.push({name:c,pass:!!l,info:h}),l||(t+=1)},s=()=>i.state(),r=async c=>{i.settle(c),await fl()};i.setPaused(!1),i.showMap(),await r(.5),n("\u6253\u5F00\u540E\u662F\u5730\u56FE",s().screen==="map"&&s().overlay===null),n("\u5730\u56FE\u4E0A\u6709 4 \u4E2A\u5927\u5173\u300124 \u4E2A\u5173\u5361\u6309\u94AE",En(".stage").length===4&&En(".lvl").length===24),n("\u4E00\u5F00\u59CB\u53EA\u6709\u7B2C 1 \u5173\u89E3\u9501",En('.lvl[data-unlocked="1"]').length===1),n("\u8F66\u5728\u955C\u5934\u91CC\uFF08\u5730\u56FE\u80CC\u666F\uFF09",s().cam==="orbit"),pt("#lvl-1-1"),await r(.2),n("\u7B2C\u4E00\u6B21\u8FDB\u5173\u5148\u51FA\u6307\u6CD5\u5361\uFF0C\u6BD4\u8D5B\u6682\u505C",s().screen==="play"&&s().overlay==="tutorial"&&s().paused),pt("#btn-tutorial-start"),await r(.1),n("\u5173\u6389\u6307\u6CD5\u5361\u540E\u5F00\u59CB\u5012\u8BA1\u65F6",s().overlay===null&&!s().paused&&s().race.state==="countdown"&&s().cam==="chase"),n("\u5012\u8BA1\u65F6\u663E\u793A 3",st("#announce").textContent==="3",st("#announce").textContent),await r(3.2),n("\u5012\u8BA1\u65F6\u7ED3\u675F\u8FDB\u5165\u6BD4\u8D5B",s().race.state==="running"),n("\u8DEF\u724C\u51FA\u73B0",En("#signs .sign").length>=1,s().signs),n("\u8DEF\u724C\u4E0A\u7684\u5B57\u6BCD\u662F\u5C0F\u5199",st("#signs .txt.letter").textContent===st("#signs .txt.letter").textContent.toLowerCase(),s().signs),n("\u8DEF\u724C\u5B57\u4F53\u91CC\u5C0F\u5199 l \u548C\u5927\u5199 I \u753B\u5F97\u4E0D\u4E00\u6837",Aa(st("#signs .txt.letter"))>500,Aa(st("#signs .txt.letter"))),n("\u5C0F\u952E\u76D8\u5B57\u4F53\u91CC I \u548C l \u4E5F\u5206\u5F97\u6E05",Aa(st("#keyboard .key"))>500,Aa(st("#keyboard .key"))),n("\u5C4F\u5E55\u952E\u76D8\u9AD8\u4EAE\u4E0B\u4E00\u4E2A\u952E",En("#keyboard .key.next").length>=1,s().typing.expected),n("\u6307\u6CD5\u5361\u53EA\u51FA\u4E00\u6B21",i.store.tutorialSeen());let o=await er(i,{pace:1});n("\u6BCF\u4E2A\u6309\u952E\u90FD\u88AB\u5224\u5BF9",o.typed>0&&o.ignored===0,o),n("\u6253\u5B8C\u6700\u540E\u4E00\u4E2A\u5B57\u6BCD\u540E 4 \u79D2\u5185\u51B2\u7EBF",o.postType!==null&&o.postType<=4,o.postType),await r(1.6),n("\u51B2\u7EBF\u540E\u8F66\u6ED1\u8FC7\u7EC8\u70B9\u95E8\u67B6\u624D\u505C",s().race.dist>s().race.length+10,{dist:s().race.dist,length:s().race.length}),n("\u8F66\u505C\u7A33\u540E\u5728\u8F6C\u5708\u5E86\u795D",Math.abs(i.playerModel().root.rotation.y%(Math.PI*2))>.2,i.playerModel().root.rotation.y),await r(1.6),n("\u7ED3\u7B97\u6D6E\u5C42\u51FA\u73B0",s().overlay==="result",s().overlay),n("\u8D62\u4E86\u30013 \u661F",o.win&&o.stars===3,o),n("\u9996\u6B21\u901A\u5173 3 \u661F\u7ED9 60 \u91D1\u5E01",s().coins===60,s().coins),n("\u8DEF\u724C\u6E05\u7A7A",En("#signs .sign").length===0,En("#signs .sign").length),n("\u4E0B\u4E00\u5173\u6309\u94AE\u5728",!!st("#btn-next")),pt("#btn-next"),await r(.3),n("\u4E0B\u4E00\u5173\u5F00\u59CB",s().level==="1-2"&&s().race.state==="countdown"),Ms("Escape"),await r(.1),n("Esc \u6682\u505C",s().paused&&s().overlay==="pause"),pt("#btn-fingers"),await r(.1),n("\u6682\u505C\u91CC\u80FD\u770B\u6307\u6CD5\u5361",s().overlay==="tutorial"&&s().paused),pt("#btn-tutorial-close"),await r(.1),n("\u5173\u6389\u6307\u6CD5\u5361\u56DE\u5230\u6682\u505C",s().overlay==="pause"&&s().paused),pt("#btn-resume"),await r(.2),n("\u7EE7\u7EED\u6BD4\u8D5B",!s().paused&&s().overlay===null),await r(2.8),Ms("q"),await r(.1),n("\u6253\u9519\u88AB\u8BB0\u4E0B\u6765",s().typing.wrong===1&&s().typing.keyErrors.q===1,s().typing.keyErrors),n("\u6253\u9519\u540E\u8FDE\u51FB\u6E05\u96F6",s().typing.combo===0);for(let c=0;c<200&&s().race.state!=="finished";c++)await r(1);await r(2),n("\u8F93\u4E86\u4E5F\u6709\u7ED3\u7B97\uFF0C0 \u661F",s().overlay==="result"&&s().race.result.win===!1&&s().race.result.stars===0,s().overlay),n('\u6709"\u53EA\u7EC3\u6253\u9519\u7684"\u6309\u94AE',!!st("#btn-practice")),pt("#btn-practice"),await r(.3),n("\u53EA\u7EC3\u6253\u9519\u7684\uFF1A\u6CA1\u6709\u5BF9\u624B\u3001\u5E26\u7EC3\u4E60\u6807\u8BB0",s().practice&&s().race.state==="countdown"&&!s().rivalVisible&&!st("#hud-practice").classList.contains("hidden")),await r(3.2);let a=await er(i,{errRate:0});await r(3.2),n("\u7EC3\u4E60\u5B8C\u6210\u6709\u7ED3\u7B97\u3001\u4E0D\u7ED9\u661F\u661F",a.win&&s().overlay==="result"&&s().race.result.practice&&i.store.stars("1-2")===0,s().race.result),pt("#btn-map"),await r(.5),n("\u56DE\u5230\u5730\u56FE",s().screen==="map"),n("\u5730\u56FE\u4E0A\u4E24\u5173\u89E3\u9501\u3001\u7B2C 1 \u5173 3 \u661F",En('.lvl[data-unlocked="1"]').length===2&&st("#lvl-1-1 .stars").textContent==="\u2605\u2605\u2605",{unlocked:En('.lvl[data-unlocked="1"]').map(c=>c.dataset.id),stars:st("#lvl-1-1 .stars")&&st("#lvl-1-1 .stars").textContent,store:[i.store.stars("1-1"),i.store.stars("1-2")]}),pt("#btn-garage"),await r(.3),n("\u8F66\u5E93\u6253\u5F00",s().screen==="garage"&&s().cam==="orbit"),n("\u9ED8\u8BA4\u5F00\u7740\u5C0F\u8F7F\u8F66",st(".car-name").textContent.startsWith("\u5C0F\u8F7F\u8F66")&&st("#btn-car-select").disabled),pt("#car-next"),await r(.1),n("\u4E0B\u4E00\u8F86\u662F\u51FA\u79DF\u8F66\uFF0C60 \u91D1\u5E01\u4E70\u4E0D\u8D77",st(".car-name").textContent.startsWith("\u51FA\u79DF\u8F66")&&st("#btn-car-buy").disabled),i.store.applyResult("1-5",{win:!0,stars:3,accuracy:1,goldenOk:0}),i.store.applyResult("2-1",{win:!0,stars:3,accuracy:1,goldenOk:0}),pt("#car-prev"),pt("#car-next"),await r(.1),n("\u94B1\u591F\u4E86\u4E70\u5165\u6309\u94AE\u4EAE\u8D77",!st("#btn-car-buy").disabled),pt("#btn-car-buy"),await r(.1),n("\u4E70\u8F66\u6210\u529F\u3001\u81EA\u52A8\u9009\u4E2D\u3001\u6263\u4E86\u91D1\u5E01",s().car==="taxi"&&st("#btn-car-select").disabled&&s().coins===30,s().coins),pt(".swatch:nth-child(4)"),await r(.1),n("\u6362\u4E86\u989C\u8272",i.store.colorOf("taxi")===3),pt("#btn-garage-close"),await r(.3),n("\u56DE\u5730\u56FE",s().screen==="map"),pt("#btn-settings"),await r(.1),n("\u8BBE\u7F6E\u6253\u5F00",s().overlay==="settings"),st("#set-keyboard").click(),await r(.1),n("\u5173\u6389\u5C4F\u5E55\u5C0F\u952E\u76D8\uFF08\u5B58\u8FDB\u4E86\u8BBE\u7F6E\uFF09",i.store.setting("keyboard")===!1),st("#set-sfx").click(),await r(.1),n("\u5173\u6389\u97F3\u6548",i.store.setting("sfx")===!1&&s().audio.enabled===!1),st("#set-sfx").click(),pt("#btn-settings-close"),await r(.1),n("\u5173\u6389\u8BBE\u7F6E",s().overlay===null),pt("#btn-tutorial"),await r(.1),n("\u9876\u680F\u80FD\u6253\u5F00\u6307\u6CD5\u5361",s().overlay==="tutorial"),pt("#btn-tutorial-close"),await r(.1),n("\u6307\u6CD5\u5361\u5173\u95ED",s().overlay===null),pt("#lvl-1-1"),await r(.3),n("\u7B2C\u4E8C\u6B21\u8FDB\u5173\u4E0D\u5F39\u6307\u6CD5\u5361",s().overlay===null&&s().race.state==="countdown"),n("\u8BBE\u7F6E\u5173\u6389\u540E\u4E0D\u663E\u793A\u5C4F\u5E55\u952E\u76D8",st("#kb-wrap").classList.contains("hidden")),n("\u5F00\u7684\u662F\u521A\u4E70\u7684\u8F66",i.playerModel().kind==="taxi",i.playerModel().kind),i.store.setSetting("keyboard",!0),i.showMap(),await r(.2),i.openSettings(),await r(.1),pt("#btn-reset"),await r(.1),n("\u6E05\u7A7A\u8FDB\u5EA6\u8981\u5148\u786E\u8BA4",s().coins===30),pt("#btn-reset"),await r(.3),n("\u6E05\u7A7A\u540E\u56DE\u5230\u521D\u59CB",s().screen==="map"&&s().coins===0&&s().car==="sedan"&&En('.lvl[data-unlocked="1"]').length===1);{let c=1;for(;c<200&&bt(ci("1-1"),c).gates[0].signs[0].text!=="l";)c+=1;i.startLevel("1-1",{seed:c}),await r(.2),pt("#btn-tutorial-start"),await r(3.2),n("\u8FD9\u4E00\u5C40\u7B2C\u4E00\u5757\u8DEF\u724C\u662F l",s().typing.expected[0]==="l",s().typing.expected),Ms("i"),await r(.1),n("\u628A l \u6309\u6210 i\uFF1A\u7B97\u6253\u9519\uFF0C\u5E76\u63D0\u793A\u8BE5\u6309 L",s().typing.wrong===1&&st("#announce").classList.contains("hint")&&!st("#announce").classList.contains("hidden")&&st("#announce").textContent.includes("L"),st("#announce").textContent),Ms("l"),await r(.1),n("\u518D\u6309 L \u5C31\u6253\u5BF9\u4E86",s().typing.correct===1&&s().typing.wrong===1,s().typing),i.showMap(),await r(.2)}return n("\u6CA1\u6709\u8FD0\u884C\u65F6\u9519\u8BEF",!s().lastError,s().lastError),n("\u6CA1\u6709\u7740\u8272\u5668\u9519\u8BEF",s().shaderErrors.length===0,s().shaderErrors),{ok:t===0,failed:t,checks:e.length,failures:e.filter(c=>!c.pass)}}async function er(i,{errRate:e=0,stopWhen:t,pace:n=0}={}){let s={typed:0,ignored:0,wrong:0,win:!1,stars:0,postType:null,lastAt:null},r=0;for(let a=0;a<4e4;a++){let c=i.state();if(c.race.state==="finished"||t&&t(c))break;if(c.race.state==="running"&&!c.paused&&!c.overlay&&c.race.time>=r){r=c.race.time+n;let l=c.typing.expected;l.length&&(Math.random()<e?(Ms(l[0]==="q"?"w":"q"),s.wrong+=1):(s.lastAt=c.race.time,Ms(l[0])),s.typed+=1)}i.settle(1/30),a%20===0&&await fl()}await fl();let o=i.state();return s.win=!!(o.race.result&&o.race.result.win),s.stars=o.race.result?o.race.result.stars:0,s.win&&s.lastAt!==null&&(s.postType=Math.round((o.race.result.time-s.lastAt)*10)/10),s}async function Vu(i,e){let[t,n]=e.split(":");if(i.setPaused(!1),i.showMap(),t==="map"){if(n){let o=it.map(a=>a.id);for(let a of o.slice(0,o.indexOf(n)+1))i.store.applyResult(a,{win:!0,stars:3,accuracy:1,goldenOk:0});i.showMap()}i.settle(1.5)}else if(t==="garage"){if(i.showGarage(),n)for(let o=0;o<Number(n)-1;o++)pt("#car-next");i.settle(1.5)}else if(t==="tutorial")i.openTutorial(!0),i.settle(.3);else{let o=t==="sign"?"1-3":n||"1-1";t==="practice"?(i.store.setMistakes(o,zi(ci(o)).slice(0,4)),i.startLevel(o,{practice:!0,seed:7})):i.startLevel(o,{seed:7});let a=st("#btn-tutorial-start");if(a&&a.click(),t==="play")i.settle(3.6);else if(t==="sign"){i.settle(3.6);let c=i.typing.gate();(n||"l,i").split(",").forEach((l,h)=>{c&&c.signs[h]&&Object.assign(c.signs[h],{text:l,label:{ch:l}})}),i.hud.updateSigns(c,null)}else if(t==="hint"){let c=1;for(;c<200&&bt(ci("1-1"),c).gates[0].signs[0].text!=="l";)c+=1;i.startLevel("1-1",{seed:c}),i.settle(3.6),i.handleKey("i"),i.settle(.2),i.hud.hint("l",6e4)}else if(t==="gate"){for(let c=0;c<40&&!i.state().race.stopped;c++){let l=i.state();l.race.state==="running"&&l.typing.expected.length&&i.handleKey(l.typing.expected[0]),i.settle(.4)}for(let c=0;c<100&&!i.state().race.stopped;c++)i.settle(.1);i.settle(.6)}else if(t==="cross")await er(i,{}),i.settle(.06);else if(t==="boost")for(let c=0;c<2e3&&i.state().race.boost<20;c++){let l=i.state();l.typing.expected.length&&i.handleKey(l.typing.expected[0]),i.settle(.1)}else if(t==="win"||t==="result")await er(i,{}),i.settle(t==="win"?.7:3.6);else if(t==="lose"||t==="lresult"){for(let c=0;c<900&&i.state().race.state!=="finished";c++)i.settle(.5);i.settle(t==="lose"?.9:3.2)}else if(t==="practice")await er(i,{}),i.settle(3.6);else throw new Error("unknown shot "+e)}i.settle(.05),i.setPaused(!0),i.frame();let s=i.state(),r=document.createElement("div");r.id="shot-info",r.textContent=JSON.stringify({spec:e,screen:s.screen,overlay:s.overlay,level:s.level,race:{state:s.race.state,dist:Math.round(s.race.dist),speed:Math.round(s.race.speed*10)/10,stopped:s.race.stopped,lead:Math.round(s.race.rival.lead),mode:s.race.rival.mode},signs:s.signs.length,rivalVisible:s.rivalVisible,calls:s.calls,triangles:s.triangles,lastError:s.lastError,shaderErrors:s.shaderErrors.length}),document.body.appendChild(r),document.title="SHOT_READY"}var Dx=i=>document.getElementById(i),Ux=()=>new Promise(i=>setTimeout(i,0)),Gu="abcdefghijklmnopqrstuvwxyz".split("");function Nx(){let i=[],e=0;return{check(t,n,s){i.push({name:t,pass:!!n,info:s}),n||(e+=1)},get failed(){return e},get checks(){return i}}}function Wu(i){let e=location.hash,t=e.includes("=")?e.slice(e.indexOf("=")+1):"logic",n=Dx("autotest-result"),s=r=>{n.textContent=JSON.stringify(r),n.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{t==="logic"?zx(i).then(s,r=>s({error:String(r&&r.stack||r)})):t==="flow"?Hu(i.app).then(s,r=>s({error:String(r&&r.stack||r)})):t.startsWith("shot:")?Vu(i.app,t.slice(5)):s({error:"unknown mode "+t})}catch(r){s({error:String(r&&r.stack||r)})}}async function zx(i){let e=Nx(),t=new Set;for(let{w:a,zh:c}of ya)e.check(`\u82F1\u6587\u8BCD ${a} \u53EA\u6709\u5C0F\u5199\u5B57\u6BCD`,/^[a-z]+$/.test(a)),e.check(`\u82F1\u6587\u8BCD ${a} \u4E0D\u91CD\u590D`,!t.has(a)),e.check(`\u82F1\u6587\u8BCD ${a} \u6709\u4E2D\u6587\u610F\u601D`,!!c),t.add(a);let n=new Set;for(let[a,c,l]of va)e.check(`\u5355\u5B57 ${a} \u662F\u4E00\u4E2A\u5B57`,[...a].length===1),e.check(`\u5355\u5B57 ${a} \u62FC\u97F3 ${c} \u662F\u5408\u6CD5\u97F3\u8282`,sl.has(c)),e.check(`\u5355\u5B57 ${a} \u4E0D\u91CD\u590D`,!n.has(a)),e.check(`\u5355\u5B57 ${a} \u58F0\u8C03 ${l} \u5728 0\u20134`,Number.isInteger(l)&&l>=0&&l<=4),e.check(`\u5355\u5B57 ${a} \u6807\u8C03\u540E\u53BB\u8C03\u7B49\u4E8E\u539F\u62FC\u97F3`,ba(ys(c,l))===c,ys(c,l)),e.check(`\u5355\u5B57 ${a} \u6CA1\u6709 \xFC`,!c.includes("v")),n.add(a);for(let[a,c,l]of Ma){let h=[...a].length;e.check(`\u8BCD ${a} \u62FC\u97F3\u5B57\u6570\u76F8\u7B49`,c.length===h&&l.length===h),e.check(`\u8BCD ${a} \u4E0D\u91CD\u590D`,!n.has(a)),e.check(`\u8BCD ${a} \u6CA1\u6709 \xFC`,!c.some(u=>u.includes("v"))),c.forEach((u,d)=>e.check(`\u8BCD ${a} \u7B2C ${d+1} \u4E2A\u62FC\u97F3 ${u} \u5408\u6CD5`,sl.has(u)&&l[d]>=0&&l[d]<=4)),n.add(a)}e.check("26 \u4E2A\u5B57\u6BCD\u90FD\u6709\u624B\u6307",Gu.every(a=>kt[a])),e.check("\u5C4F\u5E55\u952E\u76D8\u753B\u5168 26 \u4E2A\u952E",Pi.flat().length===26&&new Set(Pi.flat()).size===26);{let a=li(5);e.check("\u5B57\u6BCD\u5173 6 \u5173\u5B66\u5B8C\u5168\u90E8\u5B57\u6BCD\uFF0C\u6CA1\u6709\u91CD\u590D\u4E5F\u6CA1\u6709\u6F0F",a.length===26&&Gu.every(c=>a.includes(c))),e.check("\u5B57\u6BCD\u5173\u5206\u7EC4\uFF1A7 / 2 / 4 / 4 / 5 / 4 \u4E2A\u952E",Sn.map(c=>c.length).join()==="7,2,4,4,5,4",Sn.map(c=>c.length).join())}e.check("\u4E00\u5171 24 \u5173\u30014 \u5927\u5173",it.length===24&&new Set(it.map(a=>a.stage)).size===4);for(let a of it){let c=zi(a),l=a.kind==="letters"?a.signs+1:Math.ceil(a.count*1.5);e.check(`${a.id} \u8BCD\u5E93\u591F\u62BD\uFF08${c.length} \u2265 ${l}\uFF09`,c.length>=l),e.check(`${a.id} \u8BCD\u5E93\u548C\u8FD9\u4E00\u5173\u5B66\u7684\u952E\u5BF9\u5F97\u4E0A`,a.kind!=="letters"||c.length===li(a.index).length,c.length),e.check(`${a.id} \u6709\u8DEF\u724C\u6570\u548C\u91D1\u8272\u8DEF\u724C\u6570`,a.signs>=1&&a.signs<=3&&a.golden>=0),a.golden>0&&e.check(`${a.id} \u91D1\u8272\u8DEF\u724C\u53EA\u4ECE\u7B2C 3 \u5173\u8D77`,a.index>=2)}for(let a of it){for(let h of[1,2,3]){let u=bt(a,h),d=u.gates.flatMap(y=>y.signs);e.check(`${a.id} \u9898\u91CF ${d.length} = ${a.count}`,d.length===a.count,h),e.check(`${a.id} \u95F8\u6570 = \u5411\u4E0A\u53D6\u6574(\u9898\u91CF / \u8DEF\u724C\u6570)`,u.gates.length===Math.ceil(a.count/a.signs),h),e.check(`${a.id} \u9664\u6700\u540E\u4E00\u9053\u95F8\u5916\u90FD\u662F\u6EE1\u7684`,u.gates.slice(0,-1).every(y=>y.signs.length===a.signs),h);let f=u.gates.filter(y=>new Set(y.signs.map(g=>g.text[0])).size!==y.signs.length);e.check(`${a.id} \u540C\u4E00\u9053\u95F8\u91CC\u9996\u5B57\u6BCD\u4E0D\u540C`,f.length===0,f.map(y=>y.signs.map(g=>g.text)).join("|"));let x=d.filter(y=>y.golden).length;e.check(`${a.id} \u91D1\u8272\u8DEF\u724C ${x} \u5757`,x===Math.min(a.golden,d.length-a.signs)),e.check(`${a.id} \u7B2C\u4E00\u9053\u95F8\u6CA1\u6709\u91D1\u8272\u8DEF\u724C`,u.gates[0].signs.every(y=>!y.golden)),e.check(`${a.id} \u5BF9\u624B\u914D\u901F\u4E3A\u6B63`,u.pace>0&&u.length>0)}e.check(`${a.id} \u540C\u4E00\u4E2A\u79CD\u5B50\u751F\u6210\u7684\u5173\u5361\u4E00\u6837`,JSON.stringify(bt(a,42))===JSON.stringify(bt(a,42)));let c=JSON.stringify(bt(a,1)),l=JSON.stringify(bt(a,2));zi(a).length>a.count&&e.check(`${a.id} \u4E0D\u540C\u79CD\u5B50\u62BD\u5230\u7684\u8BCD\u4E0D\u4E00\u6837`,c!==l)}for(let a of it.filter(c=>c.kind==="letters")){let c=a.index,l=Sn[c],h=c>0?Sn[c-1]:[],u=li(c).filter(b=>!l.includes(b)&&!h.includes(b)),d=je.letters.minNew[c],f=je.letters.minRecent[c],x=l.length*d+h.length*f,y=Math.min(u.length,a.count-x);e.check(`${a.id} \u4FDD\u5E95\u6B21\u6570\u52A0\u8D77\u6765\u4E0D\u8D85\u8FC7\u9898\u91CF\uFF08${x} \u2264 ${a.count}\uFF09`,x<=a.count,x);let g=[],p=[];for(let b=1;b<=40;b++){let m=bt(a,b),_=m.gates.flatMap(v=>v.signs),A={};for(let v of _)A[v.text]=(A[v.text]||0)+1;let T=v=>g.push(`\u79CD\u5B50 ${b}\uFF1A${v}`),R=v=>v.map(I=>`${I} ${A[I]||0} \u6B21`).join("\uFF0C"),P=Object.keys(A).filter(v=>!li(c).includes(v));P.length&&T(`\u51FA\u73B0\u6CA1\u5B66\u8FC7\u7684\u952E ${P.join(" ")}`),l.some(v=>(A[v]||0)<d)&&T(`\u65B0\u952E\u4E0D\u591F ${d} \u6B21\uFF1A${R(l.filter(v=>(A[v]||0)<d))}`),h.some(v=>(A[v]||0)<f)&&T(`\u4E0A\u4E00\u5173\u7684\u952E\u4E0D\u591F ${f} \u6B21\uFF1A${R(h.filter(v=>(A[v]||0)<f))}`),u.filter(v=>A[v]>0).length<y&&T(`\u8001\u952E\u53EA\u51FA\u73B0 ${u.filter(v=>A[v]>0).length} \u79CD\uFF0C\u5E94\u8BE5 ${y} \u79CD`);let S=m.gates.filter(v=>new Set(v.signs.map(I=>I.text)).size!==v.signs.length);S.length&&T(`\u540C\u4E00\u9053\u95F8\u91CC\u5B57\u6BCD\u91CD\u590D\uFF1A${S.map(v=>v.signs.map(I=>I.text).join("")).join(" ")}`),_.some((v,I)=>I&&v.text===_[I-1].text)&&T("\u76F8\u90BB\u4E24\u5757\u8DEF\u724C\u5B57\u6BCD\u76F8\u540C"),p.push(l.reduce((v,I)=>v+A[I],0)/_.length)}if(e.check(`${a.id} 40 \u4E2A\u79CD\u5B50\uFF1A\u65B0\u952E\u6BCF\u4E2A\u81F3\u5C11 ${d} \u6B21\u3001\u4E0A\u4E00\u5173\u7684\u952E\u6BCF\u4E2A\u81F3\u5C11 ${f} \u6B21\u3001\u8001\u952E\u51FA\u73B0 ${y} \u79CD\u3001\u6CA1\u6709\u6CA1\u5B66\u8FC7\u7684\u952E\u3001\u95F8\u5185\u548C\u76F8\u90BB\u4E0D\u91CD\u590D`,g.length===0,g.slice(0,5)),c>0){let b=Math.min(...p),m=Math.max(...p);e.check(`${a.id} \u65B0\u952E\u5360 40%\u201385%`,b>=.4&&m<=.85,{lo:b,hi:m})}}{let a=mn();a.load([{at:90,signs:[{text:"cat",golden:!1,item:{}}]}]);let c=["c","x","a","t"].map(l=>a.key(l).type);e.check("\u5355\u8DEF\u724C\uFF1A\u5BF9\u3001\u9519\u3001\u5BF9\u3001\u5B8C\u6210",c.join()==="hit,miss,hit,gateDone",c.join()),e.check("\u6253\u9519\u4E0D\u4E22\u8FDB\u5EA6\u3001\u8FDE\u51FB\u6E05\u96F6",a.state.correct===3&&a.state.wrong===1&&a.state.maxCombo===2),e.check("\u6253\u9519\u7684\u952E\u88AB\u8BB0\u4E0B\u6765",a.state.keyErrors.x===1),e.check("\u5168\u90E8\u6253\u5B8C\u540E\u6309\u952E\u88AB\u5FFD\u7565",a.key("a").type==="ignored"),e.check("\u4E0D\u662F\u5C0F\u5199\u5B57\u6BCD\u7684\u6309\u952E\u88AB\u5FFD\u7565",mn().key("A").type==="ignored")}{let a=mn();a.load([{at:90,signs:[{text:"dog"},{text:"sun"},{text:"cat"}].map(u=>({...u,golden:!1,item:{}}))}]);let c=["s","d","u","n","c","a","t","d","o","g"].map(u=>a.key(u).type);e.check("\u591A\u8DEF\u724C\uFF1A\u9996\u5B57\u6BCD\u9501\u5B9A\uFF0C\u9501\u5B9A\u540E\u522B\u7684\u9996\u5B57\u6BCD\u7B97\u6253\u9519",c.join()==="hit,miss,hit,signDone,hit,hit,signDone,hit,hit,gateDone",c.join()),e.check("\u591A\u8DEF\u724C\u7EDF\u8BA1",a.state.correct===9&&a.state.wrong===1);let l=mn();l.load([{at:90,signs:[{text:"dog"},{text:"sun"}].map(u=>({...u,item:{}}))}]);let h=l.expected();e.check("\u6CA1\u9501\u5B9A\u65F6\uFF0C\u53EF\u6309\u7684\u952E\u662F\u5404\u8DEF\u724C\u9996\u5B57\u6BCD",h.join()==="d,s",h.join()),l.key("q"),e.check("\u9996\u5B57\u6BCD\u90FD\u4E0D\u5339\u914D\u7B97\u6253\u9519",l.state.wrong===1&&l.snapshot().locked===null),l.key("s"),e.check("\u9501\u5B9A\u540E\u53EF\u6309\u7684\u952E\u53EA\u6709\u5B83\u7684\u4E0B\u4E00\u4E2A\u5B57\u6BCD",l.expected().join()==="u",l.expected().join())}{let a=mn();a.load([{at:90,signs:[{text:"ab",golden:!0,item:{}}]},{at:180,signs:[{text:"cd",golden:!0,item:{}}]}]),a.key("a"),a.key("x"),a.key("b"),e.check("\u91D1\u8272\u8DEF\u724C\u4E2D\u9014\u6253\u9519\u5C31\u4F5C\u5E9F",a.state.goldenLost===1&&a.state.goldenOk===0),a.key("c"),a.key("d"),e.check("\u91D1\u8272\u8DEF\u724C\u4E00\u6B21\u4E0D\u6253\u9519\u5C31\u6210\u529F",a.state.goldenOk===1)}e.check("\u661F\u661F\uFF1A\u8F93\u4E86 0 \u9897",Hn(!1,1)===0),e.check("\u661F\u661F\uFF1A\u8D62\u4E86\u6B63\u786E\u7387\u4E0D\u591F 1 \u9897",Hn(!0,.5)===1&&Hn(!0,.899)===1),e.check("\u661F\u661F\uFF1A\u6B63\u786E\u7387 90% \u4E24\u9897",Hn(!0,.9)===2&&Hn(!0,.969)===2),e.check("\u661F\u661F\uFF1A\u6B63\u786E\u7387 97% \u4E09\u9897",Hn(!0,.97)===3);{let a=new Map,c={getItem:g=>a.has(g)?a.get(g):null,setItem:(g,p)=>a.set(g,p)},l=Ni(c);e.check("\u4E00\u5F00\u59CB\u53EA\u6709\u7B2C 1 \u5173\u89E3\u9501",l.unlocked("1-1")&&!l.unlocked("1-2"));let h=l.applyResult("1-1",{win:!0,stars:3,accuracy:.98,goldenOk:0});e.check("\u7B2C\u4E00\u6B21\u901A\u5173 3 \u661F\u7ED9 60 \u91D1\u5E01",h.coins===60&&h.firstClear&&l.coins()===60,h),e.check("\u901A\u5173\u540E\u4E0B\u4E00\u5173\u89E3\u9501",l.unlocked("1-2"));let u=l.applyResult("1-1",{win:!0,stars:1,accuracy:.5,goldenOk:0});e.check("\u91CD\u590D\u901A\u5173\u53EA\u7ED9 10\uFF0C\u661F\u661F\u4FDD\u7559\u6700\u597D\u7684",u.coins===10&&l.stars("1-1")===3&&!u.newBest,u);let d=l.applyResult("1-6",{win:!0,stars:2,accuracy:.95,goldenOk:1});e.check("Boss \u5173\u7FFB\u500D + \u91D1\u8272\u8DEF\u724C 20",d.coins===100,d);let f=l.applyResult("2-3",{win:!1,stars:0,accuracy:1,goldenOk:1});e.check("\u8F93\u4E86\u6CA1\u6709\u901A\u5173\u91D1\u5E01\uFF0C\u4F46\u91D1\u8272\u8DEF\u724C\u7167\u7ED9",f.coins===10&&!l.unlocked("2-4"),f);let x=l.applyResult("1-2",{win:!0,stars:0,accuracy:1,practice:!0});e.check("\u53EA\u7EC3\u6253\u9519\u7684\u4E0D\u7ED9\u661F\u661F\u91D1\u5E01",x.coins===0&&!l.unlocked("1-3"),x),e.check("\u4E70\u8F66\uFF1A\u94B1\u4E0D\u591F\u4E70\u4E0D\u4E86",!l.buy("f1")&&!l.owned("f1")),e.check("\u4E70\u8F66\uFF1A\u94B1\u591F\u5C31\u80FD\u4E70\u5E76\u6263\u94B1",l.buy("taxi")&&l.owned("taxi")&&l.coins()===30),l.setCar("taxi"),l.setColor("taxi",3),e.check("\u9009\u8F66\u3001\u6362\u8272",l.car()==="taxi"&&l.colorOf("taxi")===3),l.setSetting("sfx",!1),e.check("\u8BBE\u7F6E\u53EF\u5F00\u5173",l.setting("sfx")===!1&&l.setting("speech")===!0);let y=Ni(c);e.check("\u91CD\u65B0\u6253\u5F00\u540E\u8FDB\u5EA6\u8FD8\u5728",y.coins()===l.coins()&&y.stars("1-1")===3&&y.car()==="taxi"&&y.setting("sfx")===!1),l.reset(),e.check("\u6E05\u7A7A\u8FDB\u5EA6",l.coins()===0&&l.stars("1-1")===0&&l.car()==="sedan"&&!l.unlocked("1-2"))}{let c=Ni({getItem(){throw new Error("blocked")},setItem(){throw new Error("blocked")}});e.check("\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u5B58\u50A8\u65F6\u9000\u56DE\u5185\u5B58",c.persistent===!1),c.applyResult("1-1",{win:!0,stars:2,accuracy:.95,goldenOk:0}),e.check("\u5185\u5B58\u91CC\u4E5F\u80FD\u8BB0\u8FDB\u5EA6",c.coins()===40&&c.unlocked("1-2"));let l=Ni(null);e.check("\u6CA1\u6709\u5B58\u50A8\u5BF9\u8C61\u4E5F\u4E0D\u5D29",l.coins()===0)}{let a=it[7],c=wa(a,[{key:"cat",text:"cat",kind:"en",label:{}}],5),l=c.gates.flatMap(h=>h.signs);e.check("\u53EA\u7EC3\u6253\u9519\u7684\uFF1A\u4E0D\u591F 4 \u4E2A\u4F1A\u8865\u9F50\uFF0C\u4E00\u9053\u95F8\u4E00\u5757\u8DEF\u724C\uFF0C\u6CA1\u6709\u5BF9\u624B",l.length>=4&&c.gates.every(h=>h.signs.length===1)&&c.pace===0&&c.practice)}let s={fast:{rate:3,err:0},steady:{rate:1,err:.08},slow:{rate:.6,err:.05},idle:{rate:0,err:0}},r={};for(let[a,c]of Object.entries(s))r[a]=it.map((l,h)=>Bu(l,c,100+h));e.check("\u6BCF\u79D2 3 \u952E\u96F6\u9519\u8BEF\uFF1A24 \u5173\u5168\u8D62\u4E14\u90FD\u662F 3 \u661F",r.fast.every(a=>a.win&&a.stars===3),r.fast.filter(a=>!(a.win&&a.stars===3))),e.check("\u6BCF\u79D2 1 \u952E 8% \u9519\u8BEF\uFF1A24 \u5173\u5168\u8D62",r.steady.every(a=>a.win),r.steady.filter(a=>!a.win)),e.check("\u5B8C\u5168\u4E0D\u6253\u7684\uFF1A24 \u5173\u5168\u8F93\uFF0C\u800C\u4E14\u6BD4\u8D5B\u4F1A\u81EA\u5DF1\u7ED3\u675F",r.idle.every(a=>a.finished&&!a.win),r.idle.filter(a=>!(a.finished&&!a.win))),e.check("\u6162\u901F\u673A\u5668\u4EBA\u8F93\u7684\u65F6\u5019\uFF0C\u5BF9\u624B\u4E0D\u4F1A\u4E00\u9A91\u7EDD\u5C18",r.slow.every(a=>a.maxLead<=.45),r.slow.filter(a=>a.maxLead>.45).map(a=>`${a.id}:${a.maxLead}`)),e.check("\u4E0D\u6253\u5B57\u7684\u8F66\u4E0D\u52A8\uFF1A\u53EA\u4F1A\u5F00\u5230\u7B2C\u4E00\u9053\u95F8\u524D",r.idle.every((a,c)=>a.dist<=bt(it[c],100+c).gates[0].at-je.gate.stopDist+1),r.idle.filter((a,c)=>a.dist>bt(it[c],100+c).gates[0].at-je.gate.stopDist+1).map(a=>`${a.id}:${a.dist}`)),e.check("\u6BCF\u79D2 3 \u952E\u7684\u4EBA\uFF1A\u8F66\u5168\u901F\u5F00\u5B8C\u5168\u7A0B\u5C31\u5230\u7EC8\u70B9",r.fast.every((a,c)=>{let l=bt(it[c],100+c);return a.time<=l.length/je.speed.vMax+l.totalChars/3+4}),r.fast.filter((a,c)=>{let l=bt(it[c],100+c);return a.time>l.length/je.speed.vMax+l.totalChars/3+4}).map(a=>`${a.id}:${a.time}`));{let c=["fast","steady","slow"].flatMap(u=>r[u].map(d=>({...d,bot:u}))).filter(u=>u.win).filter(u=>u.bot!=="fast");e.check("\u6253\u5B8C\u6700\u540E\u4E00\u4E2A\u5B57\u6BCD\u540E 4 \u79D2\u5185\u51B2\u7EBF",c.length>0&&c.every(u=>u.postType!==null&&u.postType<=4),c.filter(u=>!(u.postType<=4)).map(u=>`${u.bot}:${u.id}:${u.postType}`)),e.check("\u6253\u5F97\u6BD4\u8F66\u5FEB\u7684\u4EBA\uFF1A\u5269\u4E0B\u7684\u8DEF\u6309\u6700\u9AD8\u901F\u5EA6\u5F00\u5B8C",r.fast.every((u,d)=>{let f=bt(it[d],100+d);return u.win&&u.postType<=f.length/je.speed.vMax+1.5}),r.fast.filter((u,d)=>{let f=bt(it[d],100+d);return!(u.win&&u.postType<=f.length/je.speed.vMax+1.5)}).map(u=>`${u.id}:${u.postType}`));let l=it.map((u,d)=>["fast","steady","slow"].map(f=>r[f][d])).filter(u=>u.every(d=>d.win));e.check("\u6253\u5F97\u8D8A\u5FEB\uFF0C\u4E00\u5C40\u7528\u65F6\u8D8A\u77ED",l.length>0&&l.every(([u,d,f])=>u.time<=d.time&&d.time<=f.time),l.filter(([u,d,f])=>!(u.time<=d.time&&d.time<=f.time)).map(([u,d,f])=>`${u.id}:${u.time}/${d.time}/${f.time}`)),e.check("\u6BCF\u79D2 1 \u952E\u7684\u4EBA\u4E00\u5C40 10\u2013150 \u79D2",r.steady.every(u=>u.time>=10&&u.time<=150),r.steady.filter(u=>u.time<10||u.time>150).map(u=>`${u.id}:${u.time}`));let h=u=>r.slow.filter(d=>d.id.startsWith(u+"-"));e.check("\u6162\u901F\u673A\u5668\u4EBA\uFF1A\u5B57\u6BCD\u5173\u80FD\u8FC7\uFF0C\u96EA\u5C71\u62C9\u529B\u4F1A\u8F93",h(1).every(u=>u.win)&&h(4).some(u=>!u.win),{\u5B57\u6BCD:h(1).map(u=>u.win),\u96EA\u5C71:h(4).map(u=>u.win)})}{let a=mn(),c=_s(a),l=bt(it[3],1);c.start(l);let h=c.state,u=l.length,d=l.pace,f=g=>{for(let p=0;p<g;p++)c.step(1/60)},x=()=>{for(let g of a.gate().signs)for(let p of g.text)c.type(p)};f(200);let y=0;for(;h.state==="running"&&h.dist<u*.5&&y++<20;)x(),f(400);for(let g=0;g<900&&!h.stopped&&h.state==="running";g++)c.step(1/60);e.check("\u653E\u6C34\u6D4B\u8BD5\u7684\u524D\u7F6E\uFF1A\u8F66\u505C\u5728\u95F8\u524D\u3001\u6BD4\u8D5B\u8FD8\u5728\u8FDB\u884C",h.stopped&&h.state==="running"&&h.dist>u*.3,{dist:h.dist,stopped:h.stopped,state:h.state}),h.rival.dist=h.dist+u*(je.rival.leadCap+.03),f(60),e.check("\u5BF9\u624B\u9886\u5148\u592A\u591A\uFF1A\u653E\u6162\u7B49\u5F85",h.rival.mode==="wait"&&h.rival.speed<d*.7,{mode:h.rival.mode,speed:h.rival.speed,pace:d}),h.rival.dist=h.dist-u*(je.rival.behindCap+.15),f(60),e.check("\u5BF9\u624B\u843D\u540E\u592A\u591A\uFF1A\u8FFD\u4E00\u8FFD",h.rival.mode==="chase"&&h.rival.speed>d*1.05,{mode:h.rival.mode,speed:h.rival.speed,pace:d})}await Ux();let o=i&&i.app;return{ok:e.failed===0,failed:e.failed,checks:e.checks.length,failures:e.checks.filter(a=>!a.pass),lastError:o&&o.state?o.state().lastError:null,bots:r}}var Vn=i=>document.getElementById(i),tr={lastError:null};window.addEventListener("error",i=>{tr.lastError=i.message;let e=document.createElement("div");e.id="boot-log",e.className="hidden",e.textContent="ERROR: "+i.message,document.body.appendChild(e)});window.addEventListener("unhandledrejection",i=>{tr.lastError=String(i.reason&&i.reason.stack||i.reason)});function Ox(i){console.error(i),Vn("loading").classList.add("hidden"),Vn("errorText").textContent=i&&i.message?i.message:String(i),Vn("error").classList.remove("hidden")}function Fx(){let i=Vn("scene");window.location.hash.startsWith("#autotest")&&document.body.classList.add("autotest");let e=null;try{e=new $r({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{e=null}let t=nu({canvas:i,renderer:e,labelsEl:Vn("labels")});e?(e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=zc,e.toneMapping=Oc,e.toneMappingExposure=1.05,e.outputColorSpace=Nt,e.info.autoReset=!1):Vn("nogl").classList.remove("hidden");let n=cu(t.scene,t),s=hu(t.scene),r=fu(t.scene),o=pu(t.scene),a=gu(t.camera),c=xu(),l=_u(),h=Ni(),u=mu(Vn("speedlines")),d=ku({stage:t,sky:n,road:s,scenery:r,effects:o,cam:a,audio:c,speech:l,store:h,ui:Vn("ui"),speedlines:u});d.showMap();let f=()=>t.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",f),f();let x={paused:window.location.hash.includes("pause")},y=performance.now();function g(T){try{e&&e.info.reset(),x.paused||d.update(T),t.update(T),t.render()}catch(R){tr.lastError=R&&R.stack||String(R),console.error(R)}}let p=T=>{let R=Math.min((T-y)/1e3,.05);y=T,g(R),requestAnimationFrame(p)};requestAnimationFrame(p),window.addEventListener("keydown",T=>{try{d.onKey(T)}catch(R){tr.lastError=R&&R.stack||String(R),console.error(R)}}),window.addEventListener("compositionstart",T=>d.onComposition("start",T.data)),window.addEventListener("compositionupdate",T=>d.onComposition("update",T.data)),window.addEventListener("compositionend",T=>d.onComposition("end",T.data));let b=window.location.hash,m=/[#&]level=([\d]-[\d])/.exec(b);m&&ci(m[1])?d.startLevel(m[1],{seed:7}):/[#&]screen=garage/.test(b)&&d.showGarage();let _=d.state,A={...d,state:()=>({..._(),calls:e?e.info.render.calls:0,triangles:e?e.info.render.triangles:0,shaderErrors:e?e.info.programs.filter(T=>T.diagnostics).map(T=>T.diagnostics):[],audio:{enabled:c.state.enabled,ctx:c.ctxState()},speech:{enabled:l.state.enabled,available:l.available},webgl2:e?e.capabilities.isWebGL2:!1,persistent:h.persistent,coins:h.coins(),car:h.car(),lastError:tr.lastError}),setPaused:T=>{x.paused=T},settle:T=>{let R=Math.max(0,Math.round(T*60));for(let P=0;P<R;P++)d.update(1/60),t.update(1/60);g(0)},frame:()=>{y=performance.now(),g(1/60)},stage:t,renderer:e,speedlines:u};window.__game=A,Vn("loading").classList.add("hidden"),window.location.hash.startsWith("#autotest")&&setTimeout(()=>Wu({app:A,setPaused:A.setPaused,settle:A.settle,frame:A.frame}),50)}setTimeout(()=>{try{Fx()}catch(i){Ox(i)}},50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
