(()=>{var ud=0,Nc=1,dd=2;var Gh=1,nc=2,Jn=3,vi=0,sn=1,Ce=2,xi=0,ti=1,_i=2,Fc=3,Oc=4,fd=5,Ui=100,pd=101,md=102,gd=103,xd=104,yd=200,vd=201,_d=202,Md=203,La=204,Da=205,Sd=206,Ed=207,bd=208,wd=209,Td=210,Ad=211,Rd=212,Cd=213,Id=214,Ua=0,Na=1,Fa=2,ps=3,Oa=4,ka=5,Ba=6,Ha=7,Wh=0,Pd=1,Ld=2,yi=0,Dd=1,Ud=2,Nd=3,ic=4,Fd=5,Od=6,kd=7;var Xh=300,ms=301,gs=302,za=303,Va=304,yo=306,ki=1e3,kn=1001,Ga=1002,Mn=1003,Bd=1004;var yr=1005;var Bn=1006,Jo=1007;var Oi=1008;var Pn=1009,qh=1010,Yh=1011,Qs=1012,sc=1013,Bi=1014,Hn=1015,ri=1016,rc=1017,oc=1018,xs=1020,$h=35902,Zh=1021,Kh=1022,In=1023,Jh=1024,Qh=1025,us=1026,ys=1027,ac=1028,lc=1029,jh=1030,cc=1031;var hc=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,$a=36196,Za=37492,Ka=37496,Ja=37808,Qa=37809,ja=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,$r=36492,ul=36494,dl=36495,tu=36283,fl=36284,pl=36285,ml=36286;var Zr=2300,gl=2301,Qo=2302,kc=2400,Bc=2401,Hc=2402;var Hd=3200,zd=3201;var eu=0,Vd=1,On="",en="srgb",As="srgb-linear",vo="linear",Te="srgb";var $i=7680;var zc=519,Gd=512,Wd=513,Xd=514,nu=515,qd=516,Yd=517,$d=518,Zd=519,Vc=35044,_o=35048;var Gc="300 es",jn=2e3,Kr=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,xl=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function Kd(i,t){return(i%t+t)%t}function ta(i,t,e){return(1-e)*i+e*t}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var X=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],I=s[2],S=s[5],b=s[8];return r[0]=o*x+a*y+l*I,r[3]=o*g+a*_+l*S,r[6]=o*m+a*v+l*b,r[1]=c*x+u*y+h*I,r[4]=c*g+u*_+h*S,r[7]=c*m+u*v+h*b,r[2]=d*x+f*y+p*I,r[5]=d*g+f*_+p*S,r[8]=d*m+f*v+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ea=new se;function iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Jr("canvas");return i.style.display="block",i}var Wc={};function qs(i){i in Wc||(Wc[i]=!0,console.warn(i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],Yc=[.3127,.329],$c=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[As]:{primaries:Xc,whitePoint:Yc,transfer:vo,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Xc,whitePoint:Yc,transfer:Te,toXYZ:$c,fromXYZ:Zc,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Zi,yl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=Jr("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ef=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(na(s[o].image)):r.push(na(s[o]))}else r=na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nf=0,pn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=Bn,o=Oi,a=In,l=Pn,c=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Rs(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Xh;pn.DEFAULT_ANISOTROPY=1;var Ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,I=(m+1)/2,S=(u+d)/4,b=(h+x)/4,A=(p+g)/4;return _>v&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=b/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=b/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let I=Math.sqrt(_),S=Math.atan2(I,m*y);g=Math.sin(g*S)/I,a=Math.sin(a*S)/I}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new D,Kc=new Ge,ni=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),_r.subVectors(this.max,Bs),Ki.subVectors(t.a,Bs),Ji.subVectors(t.b,Bs),Qi.subVectors(t.c,Bs),ui.subVectors(Ji,Ki),di.subVectors(Qi,Ji),Ai.subVectors(Ki,Qi);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ai.z,Ai.y,ui.z,0,-ui.x,di.z,0,-di.x,Ai.z,0,-Ai.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ai.y,Ai.x,0];return!sa(e,Ki,Ji,Qi,_r)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,Ki,Ji,Qi,_r))?!1:(Mr.crossVectors(ui,di),e=[Mr.x,Mr.y,Mr.z],sa(e,Ki,Ji,Qi,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new D,new D,new D,new D,new D,new D,new D,new D],An=new D,vr=new ni,Ki=new D,Ji=new D,Qi=new D,ui=new D,di=new D,Ai=new D,Bs=new D,_r=new D,Mr=new D,Ri=new D;function sa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ri.fromArray(i,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=e.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sf=new ni,Hs=new D,ra=new D,Hi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(ra)),this.expandByPoint(Hs.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new D,oa=new D,Sr=new D,fi=new D,aa=new D,Er=new D,la=new D,Ml=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oa.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(oa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=fi.dot(this.direction),l=-fi.dot(Sr),c=fi.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(oa).addScaledVector(Sr,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){aa.subVectors(e,t),Er.subVectors(n,t),la.crossVectors(aa,Er);let o=this.direction.dot(la),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);let l=a*this.direction.dot(Er.crossVectors(fi,Er));if(l<0)return null;let c=a*this.direction.dot(aa.cross(fi));if(c<0||l+c>o)return null;let u=-a*fi.dot(la);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;e[0]=d-x*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rf,t,of)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),pi.crossVectors(n,vn),pi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),pi.crossVectors(n,vn)),pi.normalize(),br.crossVectors(vn,pi),s[0]=pi.x,s[4]=br.x,s[8]=vn.x,s[1]=pi.y,s[5]=br.y,s[9]=vn.y,s[2]=pi.z,s[6]=br.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],I=n[15],S=s[0],b=s[4],A=s[8],E=s[12],M=s[1],T=s[5],L=s[9],N=s[13],U=s[2],k=s[6],O=s[10],Q=s[14],V=s[3],dt=s[7],It=s[11],Nt=s[15];return r[0]=o*S+a*M+l*U+c*V,r[4]=o*b+a*T+l*k+c*dt,r[8]=o*A+a*L+l*O+c*It,r[12]=o*E+a*N+l*Q+c*Nt,r[1]=u*S+h*M+d*U+f*V,r[5]=u*b+h*T+d*k+f*dt,r[9]=u*A+h*L+d*O+f*It,r[13]=u*E+h*N+d*Q+f*Nt,r[2]=p*S+x*M+g*U+m*V,r[6]=p*b+x*T+g*k+m*dt,r[10]=p*A+x*L+g*O+m*It,r[14]=p*E+x*N+g*Q+m*Nt,r[3]=y*S+_*M+v*U+I*V,r[7]=y*b+_*T+v*k+I*dt,r[11]=y*A+_*L+v*O+I*It,r[15]=y*E+_*N+v*Q+I*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=h*g*c-x*d*c+x*l*f-a*g*f-h*l*m+a*d*m,_=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,v=u*x*c-p*h*c+p*a*f-o*x*f-u*a*m+o*h*m,I=p*h*l-u*x*l-p*a*d+o*x*d+u*a*g-o*h*g,S=e*y+n*_+s*v+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return t[0]=y*b,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*m-n*d*m)*b,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*m+n*l*m)*b,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,t[4]=_*b,t[5]=(u*g*r-p*d*r+p*s*f-e*g*f-u*s*m+e*d*m)*b,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*b,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*b,t[8]=v*b,t[9]=(p*h*r-u*x*r-p*n*f+e*x*f+u*n*m-e*h*m)*b,t[10]=(o*x*r-p*a*r+p*n*c-e*x*c-o*n*m+e*a*m)*b,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*b,t[12]=I*b,t[13]=(u*x*s-p*h*s+p*n*d-e*x*d-u*n*g+e*h*g)*b,t[14]=(p*a*s-o*x*s-p*n*l+e*x*l+o*n*g-e*a*g)*b,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,y=l*c,_=l*u,v=l*h,I=n.x,S=n.y,b=n.z;return s[0]=(1-(x+m))*I,s[1]=(f+v)*I,s[2]=(p-_)*I,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*b,s[9]=(g-y)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,u=1/o,h=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===jn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Kr)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u,p,x;if(a===jn)p=(o+r)*h,x=-2*h;else if(a===Kr)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new D,Rn=new ue,rf=new D(0,0,0),of=new D(1,1,1),pi=new D,br=new D,vn=new D,Jc=new ue,Qc=new Ge,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},af=0,jc=new D,ts=new Ge,$n=new ue,wr=new D,zs=new D,lf=new D,cf=new Ge,th=new D(1,0,0),eh=new D(0,1,0),nh=new D(0,0,1),ih={type:"added"},hf={type:"removed"},es={type:"childadded",child:null},ca={type:"childremoved",child:null},cn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Qe,n=new Ge,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new se}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(zs,wr,this.up):$n.lookAt(wr,zs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),ts.setFromRotationMatrix($n),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hf),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new D(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new D,Zn=new D,ha=new D,Kn=new D,ns=new D,is=new D,sh=new D,ua=new D,da=new D,fa=new D,pa=new Ae,ma=new Ae,ga=new Ae,Ni=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Zn.subVectors(n,e),ha.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(Zn),l=Cn.dot(ha),c=Zn.dot(Zn),u=Zn.dot(ha),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pa.setScalar(0),ma.setScalar(0),ga.setScalar(0),pa.fromBufferAttribute(t,e),ma.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pa,r.x),o.addScaledVector(ma,r.y),o.addScaledVector(ga,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Zn.subVectors(t,e),Cn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Cn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),ua.subVectors(t,n);let l=ns.dot(ua),c=is.dot(ua);if(l<=0&&c<=0)return e.copy(n);da.subVectors(t,s);let u=ns.dot(da),h=is.dot(da);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ns,o);fa.subVectors(t,r);let f=ns.dot(fa),p=is.dot(fa);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(is,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return sh.subVectors(r,s),a=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(sh,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Kd(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xa(o,r,t+1/3),this.g=xa(o,r,t),this.b=xa(o,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ge.fromWorkingColorSpace(tn.copy(this),t),Math.round(Ze(tn.r*255,0,255))*65536+Math.round(Ze(tn.g*255,0,255))*256+Math.round(Ze(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){ge.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Tr);let n=ta(mi.h,Tr.h,e),s=ta(mi.s,Tr.s,e),r=ta(mi.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new At;At.NAMES=su;var uf=0,zi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Rs(),this.name="",this.blending=ti,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vs=class extends zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new D,Ar=new X,de=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var eo=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},df=0,bn=new ue,ya=new cn,ss=new D,_n=new ni,Vs=new ni,$e=new D,ke=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(_n.min,Vs.min),_n.expandByPoint($e),$e.addVectors(_n.max,Vs.max),_n.expandByPoint($e)):(_n.expandByPoint(Vs.min),_n.expandByPoint(Vs.max))}_n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(t,c),$e.add(ss)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,u=new D,h=new D,d=new X,f=new X,p=new X,x=new D,g=new D;function m(A,E,M){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let T=1/(f.x*p.y-p.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(T),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(T),a[A].add(x),a[E].add(x),a[M].add(x),l[A].add(g),l[E].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){let M=y[A],T=M.start,L=M.count;for(let N=T,U=T+L;N<U;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new D,v=new D,I=new D,S=new D;function b(A){I.fromBufferAttribute(s,A),S.copy(I);let E=a[A];_.copy(E),_.sub(I.multiplyScalar(I.dot(E))).normalize(),v.crossVectors(S,E);let T=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,T)}for(let A=0,E=y.length;A<E;++A){let M=y[A],T=M.start,L=M.count;for(let N=T,U=T+L;N<U;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new de(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new ue,Ci=new Ml,Rr=new Hi,oh=new D,Cr=new D,Ir=new D,Pr=new D,va=new D,Lr=new D,ah=new D,Dr=new D,ot=class extends cn{constructor(t=new ke,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(va.fromBufferAttribute(h,t),o?Lr.addScaledVector(va,u):Lr.addScaledVector(va.sub(e),u))}e.add(Lr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Rr,oh)===null||Ci.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,I=_;v<I;v+=3){let S=a.getX(v),b=a.getX(v+1),A=a.getX(v+2);s=Ur(this,m,t,n,c,u,h,S,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Ur(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,I=_;v<I;v+=3){let S=v,b=v+1,A=v+2;s=Ur(this,m,t,n,c,u,h,S,b,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Ur(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ff(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vi,a),l===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Dr);return c<e.near||c>e.far?null:{distance:c,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Cr),i.getVertexPosition(l,Ir),i.getVertexPosition(c,Pr);let u=ff(i,t,e,n,Cr,Ir,Pr,ah);if(u){let h=new D;Ni.getBarycoord(ah,Cr,Ir,Pr,h),s&&(u.uv=Ni.getInterpolatedAttribute(s,a,l,c,h,new X)),r&&(u.uv1=Ni.getInterpolatedAttribute(r,a,l,c,h,new X)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Ni.getNormal(Cr,Ir,Pr,d.normal),u.face=d,u.barycoord=h}return u}var Ht=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(h,2));function p(x,g,m,y,_,v,I,S,b,A,E){let M=v/b,T=I/A,L=v/2,N=I/2,U=S/2,k=b+1,O=A+1,Q=0,V=0,dt=new D;for(let It=0;It<O;It++){let Nt=It*T-N;for(let Zt=0;Zt<k;Zt++){let he=Zt*M-L;dt[x]=he*y,dt[g]=Nt*_,dt[m]=U,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[g]=0,dt[m]=S>0?1:-1,u.push(dt.x,dt.y,dt.z),h.push(Zt/b),h.push(1-It/A),Q+=1}}for(let It=0;It<A;It++)for(let Nt=0;Nt<b;Nt++){let Zt=d+Nt+k*It,he=d+Nt+k*(It+1),j=d+(Nt+1)+k*(It+1),rt=d+(Nt+1)+k*It;l.push(Zt,he,rt),l.push(he,j,rt),V+=6}a.addGroup(f,V,E),f+=V,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var mf={clone:_s,merge:ln},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},io=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new D,lh=new X,ch=new X,nn=class extends io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,Sl=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new nn(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new nn(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new nn(rs,os,t,e);a.layers=this.layers,this.add(a);let l=new nn(rs,os,t,e);l.layers=this.layers,this.add(l);let c=new nn(rs,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},so=class extends pn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:xi});r.uniforms.tEquirect.value=e;let o=new ot(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Bn),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_a=new D,yf=new D,vf=new se,Qn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_a.subVectors(n,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(_a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new Hi,Nr=new D,js=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,g-f,v-m).normalize(),n[1].setComponents(l+r,d+c,g+f,v+m).normalize(),n[2].setComponents(l+o,d+u,g+p,v+y).normalize(),n[3].setComponents(l-o,d-u,g-p,v-y).normalize(),n[4].setComponents(l-a,d-h,g-x,v-_).normalize(),e===jn)n[5].setComponents(l+a,d+h,g+x,v+_).normalize();else if(e===Kr)n[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ou(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ne=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<c;_++){let v=_*h-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),I=y+1+c*(m+1),S=y+1+c*m;f.push(_,v,S),f.push(v,I,S)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cf=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Df=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wf=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ip=`#if defined( USE_POINTS_UV )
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
#endif`,Pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,k0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Mf,alphahash_pars_fragment:Sf,alphamap_fragment:Ef,alphamap_pars_fragment:bf,alphatest_fragment:wf,alphatest_pars_fragment:Tf,aomap_fragment:Af,aomap_pars_fragment:Rf,batching_pars_vertex:Cf,batching_vertex:If,begin_vertex:Pf,beginnormal_vertex:Lf,bsdfs:Df,iridescence_fragment:Uf,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Ff,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Bf,color_fragment:Hf,color_pars_fragment:zf,color_pars_vertex:Vf,color_vertex:Gf,common:Wf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:$f,emissivemap_fragment:Zf,emissivemap_pars_fragment:Kf,colorspace_fragment:Jf,colorspace_pars_fragment:Qf,envmap_fragment:jf,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:yp,lights_physical_pars_fragment:vp,lights_fragment_begin:_p,lights_fragment_maps:Mp,lights_fragment_end:Sp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Tp,map_fragment:Ap,map_pars_fragment:Rp,map_particle_fragment:Cp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Pp,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Dp,morphcolor_vertex:Up,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:kp,normal_fragment_maps:Bp,normal_pars_fragment:Hp,normal_pars_vertex:zp,normal_vertex:Vp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:$p,packing:Zp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:Qp,dithering_pars_fragment:jp,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:y0,worldpos_vertex:v0,background_vert:_0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:E0,cube_vert:b0,cube_frag:w0,depth_vert:T0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:k0,meshmatcap_frag:B0,meshnormal_vert:H0,meshnormal_frag:z0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:$0,points_frag:Z0,shadow_vert:K0,shadow_frag:J0,sprite_vert:Q0,sprite_frag:j0},Dt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Fn={basic:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:ln([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:ln([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new At(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:ln([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:ln([Dt.points,Dt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:ln([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:ln([Dt.common,Dt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:ln([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:ln([Dt.sprite,Dt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:ln([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:ln([Dt.lights,Dt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Fn.physical={uniforms:ln([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Fr={r:0,b:0,g:0},Pi=new Qe,tm=new ue;function em(i,t,e,n,s,r,o){let a=new At(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=p(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===yo)?(u===void 0&&(u=new ot(new Ht(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:_s(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Pi.copy(_.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Pi)),u.material.toneMapped=ge.getTransfer(v.colorSpace)!==Te,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ot(new Ne(2,2),new Ke({name:"BackgroundMaterial",uniforms:_s(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,_){y.getRGB(Fr,ru(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:x,addToRenderList:g}}function nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,T,L,N,U){let k=!1,O=h(N,L,T);r!==O&&(r=O,c(r.object)),k=f(M,N,L,U),k&&p(M,N,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(M,T,L,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,T,L){let N=L.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let k=U[T.id];k===void 0&&(k={},U[T.id]=k);let O=k[N];return O===void 0&&(O=d(l()),k[N]=O),O}function d(M){let T=[],L=[],N=[];for(let U=0;U<e;U++)T[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,T,L,N){let U=r.attributes,k=T.attributes,O=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let It=U[V],Nt=k[V];if(Nt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Nt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Nt=M.instanceColor)),It===void 0||It.attribute!==Nt||Nt&&It.data!==Nt.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(M,T,L,N){let U={},k=T.attributes,O=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let It=k[V];It===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(It=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(It=M.instanceColor));let Nt={};Nt.attribute=It,It&&It.data&&(Nt.data=It.data),U[V]=Nt,O++}r.attributes=U,r.attributesNum=O,r.index=N}function x(){let M=r.newAttributes;for(let T=0,L=M.length;T<L;T++)M[T]=0}function g(M){m(M,0)}function m(M,T){let L=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;L[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),U[M]!==T&&(i.vertexAttribDivisor(M,T),U[M]=T)}function y(){let M=r.newAttributes,T=r.enabledAttributes;for(let L=0,N=T.length;L<N;L++)T[L]!==M[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function _(M,T,L,N,U,k,O){O===!0?i.vertexAttribIPointer(M,T,L,U,k):i.vertexAttribPointer(M,T,L,N,U,k)}function v(M,T,L,N){x();let U=N.attributes,k=L.getAttributes(),O=T.defaultAttributeValues;for(let Q in k){let V=k[Q];if(V.location>=0){let dt=U[Q];if(dt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let It=dt.normalized,Nt=dt.itemSize,Zt=t.get(dt);if(Zt===void 0)continue;let he=Zt.buffer,j=Zt.type,rt=Zt.bytesPerElement,wt=j===i.INT||j===i.UNSIGNED_INT||dt.gpuType===sc;if(dt.isInterleavedBufferAttribute){let $=dt.data,it=$.stride,ct=dt.offset;if($.isInstancedInterleavedBuffer){for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt,$.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let lt=0;lt<V.locationSize;lt++)g(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let lt=0;lt<V.locationSize;lt++)_(V.location+lt,Nt/V.locationSize,j,It,it*rt,(ct+Nt/V.locationSize*lt)*rt,wt)}else{if(dt.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)m(V.location+$,dt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let $=0;$<V.locationSize;$++)g(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,he);for(let $=0;$<V.locationSize;$++)_(V.location+$,Nt/V.locationSize,j,It,Nt*rt,Nt/V.locationSize*$*rt,wt)}}else if(O!==void 0){let It=O[Q];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(V.location,It);break;case 3:i.vertexAttrib3fv(V.location,It);break;case 4:i.vertexAttrib4fv(V.location,It);break;default:i.vertexAttrib1fv(V.location,It)}}}}y()}function I(){A();for(let M in n){let T=n[M];for(let L in T){let N=T[L];for(let U in N)u(N[U].object),delete N[U];delete T[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let L in T){let N=T[L];for(let U in N)u(N[U].object),delete N[U];delete T[L]}delete n[M.id]}function b(M){for(let T in n){let L=n[T];if(L[M.id]===void 0)continue;let N=L[M.id];for(let U in N)u(N[U].object),delete N[U];delete L[M.id]}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function im(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==In&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let A=b===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Pn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Hn&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:S}}function rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,_,f);for(let I=0;I!==_;++I)v[I]=e[I];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function om(i){let t=new WeakMap;function e(o,a){return a===za?o.mapping=ms:a===Va&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===za||a===Va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new El(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ms=class extends io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,hh=[.125,.215,.35,.446,.526,.582],Fi=20,Ma=new Ms,uh=new At,Sa=null,Ea=0,ba=0,wa=!1,Di=(1+Math.sqrt(5))/2,as=1/Di,dh=[new D(-Di,as,0),new D(Di,as,0),new D(-as,0,Di),new D(as,0,Di),new D(0,Di,-as),new D(0,Di,as),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ss=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,Ea,ba),this._renderer.xr.enabled=wa,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ri,format:In,colorSpace:As,depthBuffer:!1},s=fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){let e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,s){let a=new nn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(uh),u.toneMapping=yi,u.autoClear=!1;let f=new vs({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new ot(new Ht,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(uh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;Or(s,y*_,m>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ma)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);let m=[],y=0;for(let b=0;b<Fi;++b){let A=b/x,E=Math.exp(-A*A/2);m.push(E),b===0?y+=E:b<g&&(y+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let v=this._sizeLods[s],I=3*v*(s>_-cs?s-_+cs:0),S=4*(this._cubeSize-v);Or(e,I,S,3*v,2*v),l.setRenderTarget(e),l.render(h,Ma)}};function am(i){let t=[],e=[],n=[],s=i,r=i-cs+1+hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-cs?l=hh[o-i+cs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let S=0;S<f;S++){let b=S%3*2/3-1,A=S>2?0:-1,E=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];y.set(E,x*p*S),_.set(d,g*p*S);let M=[S,S,S,S,S,S];v.set(M,m*p*S)}let I=new ke;I.setAttribute("position",new de(y,x)),I.setAttribute("uv",new de(_,g)),I.setAttribute("faceIndex",new de(v,m)),t.push(I),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fh(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){let n=new Float32Array(Fi),s=new D(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ph(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function mh(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function cm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===za||l===Va,u=l===ms||l===gs;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ss(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Ss(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let I=y[_+0],S=y[_+1],b=y[_+2];d.push(I,S,S,b,b,I)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let I=_+0,S=_+1,b=_+2;d.push(I,S,S,b,b,I)}}else return;let g=new(iu(d)?no:eo)(d,1);g.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function dm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*I*4*h),b=new jr(S,v,I,h);b.type=Hn,b.needsUpdate=!0;let A=_*4;for(let M=0;M<h;M++){let T=g[M],L=m[M],N=y[M],U=v*I*4*M;for(let k=0;k<T.count;k++){let O=k*A;f===!0&&(s.fromBufferAttribute(T,k),S[U+O+0]=s.x,S[U+O+1]=s.y,S[U+O+2]=s.z,S[U+O+3]=0),p===!0&&(s.fromBufferAttribute(L,k),S[U+O+4]=s.x,S[U+O+5]=s.y,S[U+O+6]=s.z,S[U+O+7]=0),x===!0&&(s.fromBufferAttribute(N,k),S[U+O+8]=s.x,S[U+O+9]=s.y,S[U+O+10]=s.z,S[U+O+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new X(v,I)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ro=class extends pn{constructor(t,e,n,s,r,o,a,l,c,u=us){if(u!==us&&u!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===us&&(n=Bi),n===void 0&&u===ys&&(n=xs),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},au=new pn,gh=new ro(1,1),lu=new jr,cu=new _l,hu=new so,xh=[],yh=[],vh=new Float32Array(16),_h=new Float32Array(9),Mh=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),Ye(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;_h.set(n),i.uniformMatrix3fv(this.addr,!1,_h),Ye(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Ye(e,n)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=nu,r=gh):r=au,e.setTexture2D(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hu,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lu,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return xm;case 35665:return ym;case 35666:return vm;case 35674:return _m;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return bm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function km(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Bm(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Hm(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zm(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vm(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function Xm(i,t){i.uniform3iv(this.addr,t)}function qm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Zm(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||au,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cu,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hu,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lu,r[o])}function eg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return km;case 35666:return Bm;case 35674:return Hm;case 35675:return zm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return $m;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return tg}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}},wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},Tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function Sh(i,t){i.seq.push(t),i.map[t.id]=t}function ng(i,t,e){let n=i.name,s=n.length;for(Ta.lastIndex=0;;){let r=Ta.exec(n),o=Ta.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sh(e,c===void 0?new bl(a,i,t):new wl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Tl(a),Sh(e,h)),e=h}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ng(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ig=37297,sg=0;function rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bh=new se;function og(i){ge._getMatrix(bh,ge.workingColorSpace,i);let t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+rg(i.getShaderSource(t),o)}else return s}function ag(i,t){let e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case ic:e="ACESFilmic";break;case Od:e="AgX";break;case kd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new D;function cg(){ge.getLuminanceCoefficients(kr);let i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ys(i){return i!==""}function Th(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(fg,mg)}var pg=new Map;function mg(i,t){let e=re[t];if(e===void 0){let n=pg.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(gg,xg)}function xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function Mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yg(e),c=vg(e),u=_g(e),h=Mg(e),d=Sg(e),f=hg(e),p=ug(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ys).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ys).join(`
`),m.length>0&&(m+=`
`)):(g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?re.tonemapping_pars_fragment:"",e.toneMapping!==yi?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=Al(o),o=Th(o,e),o=Ah(o,e),a=Al(a),a=Th(a,e),a=Ah(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,v=y+m+a,I=Eh(s,s.VERTEX_SHADER,_),S=Eh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(I).trim(),U=s.getShaderInfoLog(S).trim(),k=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,S);else{let Q=wh(s,I,"vertex"),V=wh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+Q+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||U==="")&&(O=!1);O&&(T.diagnostics={runnable:k,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(I),s.deleteShader(S),A=new fs(s,x),E=dg(s,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ig)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=S,this}var bg=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cl(t),e.set(t,n)),n}},Cl=class{constructor(t){this.id=bg++,this.code=t,this.usedTimes=0}};function wg(i,t,e,n,s,r,o){let a=new to,l=new Rl,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,M,T,L,N){let U=L.fog,k=N.geometry,O=E.isMeshStandardMaterial?L.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||O),V=Q&&Q.mapping===yo?Q.image.height:null,dt=p[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let It=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Nt=It!==void 0?It.length:0,Zt=0;k.morphAttributes.position!==void 0&&(Zt=1),k.morphAttributes.normal!==void 0&&(Zt=2),k.morphAttributes.color!==void 0&&(Zt=3);let he,j,rt,wt;if(dt){let pe=Fn[dt];he=pe.vertexShader,j=pe.fragmentShader}else he=E.vertexShader,j=E.fragmentShader,l.update(E),rt=l.getVertexShaderID(E),wt=l.getFragmentShaderID(E);let $=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),ct=N.isInstancedMesh===!0,lt=N.isBatchedMesh===!0,vt=!!E.map,W=!!E.matcap,tt=!!Q,P=!!E.aoMap,Tt=!!E.lightMap,ht=!!E.bumpMap,Et=!!E.normalMap,ft=!!E.displacementMap,Rt=!!E.emissiveMap,gt=!!E.metalnessMap,R=!!E.roughnessMap,w=E.anisotropy>0,z=E.clearcoat>0,Z=E.dispersion>0,nt=E.iridescence>0,J=E.sheen>0,bt=E.transmission>0,at=w&&!!E.anisotropyMap,Mt=z&&!!E.clearcoatMap,$t=z&&!!E.clearcoatNormalMap,st=z&&!!E.clearcoatRoughnessMap,yt=nt&&!!E.iridescenceMap,Ot=nt&&!!E.iridescenceThicknessMap,Vt=J&&!!E.sheenColorMap,Pt=J&&!!E.sheenRoughnessMap,Jt=!!E.specularMap,Kt=!!E.specularColorMap,ce=!!E.specularIntensityMap,F=bt&&!!E.transmissionMap,ut=bt&&!!E.thicknessMap,K=!!E.gradientMap,et=!!E.alphaMap,Ct=E.alphaTest>0,Lt=!!E.alphaHash,jt=!!E.extensions,we=yi;E.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(we=i.toneMapping);let xe={shaderID:dt,shaderType:E.type,shaderName:E.name,vertexShader:he,fragmentShader:j,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:lt,batchingColor:lt&&N._colorsTexture!==null,instancing:ct,instancingColor:ct&&N.instanceColor!==null,instancingMorph:ct&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:As,alphaToCoverage:!!E.alphaToCoverage,map:vt,matcap:W,envMap:tt,envMapMode:tt&&Q.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:Tt,bumpMap:ht,normalMap:Et,displacementMap:d&&ft,emissiveMap:Rt,normalMapObjectSpace:Et&&E.normalMapType===Vd,normalMapTangentSpace:Et&&E.normalMapType===eu,metalnessMap:gt,roughnessMap:R,anisotropy:w,anisotropyMap:at,clearcoat:z,clearcoatMap:Mt,clearcoatNormalMap:$t,clearcoatRoughnessMap:st,dispersion:Z,iridescence:nt,iridescenceMap:yt,iridescenceThicknessMap:Ot,sheen:J,sheenColorMap:Vt,sheenRoughnessMap:Pt,specularMap:Jt,specularColorMap:Kt,specularIntensityMap:ce,transmission:bt,transmissionMap:F,thicknessMap:ut,gradientMap:K,opaque:E.transparent===!1&&E.blending===ti&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:Ct,alphaHash:Lt,combine:E.combine,mapUv:vt&&x(E.map.channel),aoMapUv:P&&x(E.aoMap.channel),lightMapUv:Tt&&x(E.lightMap.channel),bumpMapUv:ht&&x(E.bumpMap.channel),normalMapUv:Et&&x(E.normalMap.channel),displacementMapUv:ft&&x(E.displacementMap.channel),emissiveMapUv:Rt&&x(E.emissiveMap.channel),metalnessMapUv:gt&&x(E.metalnessMap.channel),roughnessMapUv:R&&x(E.roughnessMap.channel),anisotropyMapUv:at&&x(E.anisotropyMap.channel),clearcoatMapUv:Mt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(E.sheenRoughnessMap.channel),specularMapUv:Jt&&x(E.specularMap.channel),specularColorMapUv:Kt&&x(E.specularColorMap.channel),specularIntensityMapUv:ce&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:ut&&x(E.thicknessMap.channel),alphaMapUv:et&&x(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Et||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(vt||et),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:it,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:vt&&E.map.isVideoTexture===!0&&ge.getTransfer(E.map.colorSpace)===Te,decodeVideoTextureEmissive:Rt&&E.emissiveMap.isVideoTexture===!0&&ge.getTransfer(E.emissiveMap.colorSpace)===Te,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ce,flipSided:E.side===sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:jt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&E.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function m(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)M.push(T),M.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(y(M,E),_(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){let M=p[E.type],T;if(M){let L=Fn[M];T=mf.clone(L.uniforms)}else T=E.uniforms;return T}function I(E,M){let T;for(let L=0,N=u.length;L<N;L++){let U=u[L];if(U.cacheKey===M){T=U,++T.usedTimes;break}}return T===void 0&&(T=new Eg(i,M,E,r),u.push(T)),T}function S(E){if(--E.usedTimes===0){let M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function b(E){l.remove(E)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:I,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:A}}function Tg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ph(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),t++,m}function a(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||Ag),n.length>1&&n.sort(d||Ih),s.length>1&&s.sort(d||Ih)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ph,i.set(n,[o])):s>=r.length?(o=new Ph,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new At};break;case"SpotLight":e={position:new D,direction:new D,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){let t=new Cg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ue,o=new ue;function a(c){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,I=0,S=0,b=0;c.sort(Lg);for(let E=0,M=c.length;E<M;E++){let T=c[E],L=T.color,N=T.intensity,U=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],N);b++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q=T.shadow,V=e.get(T);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=T.shadow.matrix,y++}n.directional[f]=O,f++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(L).multiplyScalar(N),O.distance=U,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[x]=O;let Q=T.shadow;if(T.map&&(n.spotLightMap[I]=T.map,I++,Q.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=Q.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=k,v++}x++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(L).multiplyScalar(N),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=O,g++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let Q=T.shadow,V=e.get(T);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=T.shadow.matrix,_++}n.point[p]=O,p++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(N),O.groundColor.copy(T.groundColor).multiplyScalar(N),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==I||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+I-S,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,A.directionalLength=f,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=I,A.numLightProbes=b,n.version=Pg++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Lh(i){let t=new Dg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Lh(i),t.set(s,[a])):r>=o.length?(a=new Lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Il=class extends zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Og(i,t,e){let n=new js,s=new X,r=new X,o=new Ae,a=new Il({depthPacking:zd}),l=new Pl,c={},u=e.maxTextureSize,h={[vi]:sn,[sn]:vi,[Ce]:Ce},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:Ng,fragmentShader:Fg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let m=this.type;this.render=function(S,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=m!==Jn&&this.type===Jn,U=m===Jn&&this.type!==Jn;for(let k=0,O=S.length;k<O;k++){let Q=S[k],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let dt=V.getFrameExtents();if(s.multiply(dt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,V.mapSize.y=r.y)),V.map===null||N===!0||U===!0){let Nt=this.type!==Jn?{minFilter:Mn,magFilter:Mn}:{};V.map!==null&&V.map.dispose(),V.map=new Sn(s.x,s.y,Nt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let It=V.getViewportCount();for(let Nt=0;Nt<It;Nt++){let Zt=V.getViewport(Nt);o.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),L.viewport(o),V.updateMatrices(Q,Nt),n=V.getFrustum(),v(b,A,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&y(V,A),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,M,T)};function y(S,b){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,A,f,x,null)}function _(S,b,A,E){let M=null,T=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=M.uuid,N=b.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let k=U[N];k===void 0&&(k=M.clone(),U[N]=k,b.addEventListener("dispose",I)),M=k}if(M.visible=b.visible,M.wireframe=b.wireframe,E===Jn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=A}return M}function v(S,b,A,E,M){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Jn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let N=t.update(S),U=S.material;if(Array.isArray(U)){let k=N.groups;for(let O=0,Q=k.length;O<Q;O++){let V=k[O],dt=U[V.materialIndex];if(dt&&dt.visible){let It=_(S,dt,E,M);S.onBeforeShadow(i,S,b,A,N,It,V),i.renderBufferDirect(A,null,N,It,S,V),S.onAfterShadow(i,S,b,A,N,It,V)}}}else if(U.visible){let k=_(S,U,E,M);S.onBeforeShadow(i,S,b,A,N,k,null),i.renderBufferDirect(A,null,N,k,S,null),S.onAfterShadow(i,S,b,A,N,k,null)}}let L=S.children;for(let N=0,U=L.length;N<U;N++)v(L[N],b,A,E,M)}function I(S){S.target.removeEventListener("dispose",I);for(let A in c){let E=c[A],M=S.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var kg={[Ua]:Na,[Fa]:Ba,[Oa]:Ha,[ps]:ka,[Na]:Ua,[Ba]:Fa,[Ha]:Oa,[ka]:ps};function Bg(i,t){function e(){let F=!1,ut=new Ae,K=null,et=new Ae(0,0,0,0);return{setMask:function(Ct){K!==Ct&&!F&&(i.colorMask(Ct,Ct,Ct,Ct),K=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Lt,jt,we,xe){xe===!0&&(Ct*=we,Lt*=we,jt*=we),ut.set(Ct,Lt,jt,we),et.equals(ut)===!1&&(i.clearColor(Ct,Lt,jt,we),et.copy(ut))},reset:function(){F=!1,K=null,et.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,K=null,et=null,Ct=null;return{setReversed:function(Lt){if(ut!==Lt){let jt=t.get("EXT_clip_control");ut?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let we=Ct;Ct=null,this.setClear(we)}ut=Lt},getReversed:function(){return ut},setTest:function(Lt){Lt?$(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Lt){K!==Lt&&!F&&(i.depthMask(Lt),K=Lt)},setFunc:function(Lt){if(ut&&(Lt=kg[Lt]),et!==Lt){switch(Lt){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Ct!==Lt&&(ut&&(Lt=1-Lt),i.clearDepth(Lt),Ct=Lt)},reset:function(){F=!1,K=null,et=null,Ct=null,ut=!1}}}function s(){let F=!1,ut=null,K=null,et=null,Ct=null,Lt=null,jt=null,we=null,xe=null;return{setTest:function(pe){F||(pe?$(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(pe){ut!==pe&&!F&&(i.stencilMask(pe),ut=pe)},setFunc:function(pe,an,ye){(K!==pe||et!==an||Ct!==ye)&&(i.stencilFunc(pe,an,ye),K=pe,et=an,Ct=ye)},setOp:function(pe,an,ye){(Lt!==pe||jt!==an||we!==ye)&&(i.stencilOp(pe,an,ye),Lt=pe,jt=an,we=ye)},setLocked:function(pe){F=pe},setClear:function(pe){xe!==pe&&(i.clearStencil(pe),xe=pe)},reset:function(){F=!1,ut=null,K=null,et=null,Ct=null,Lt=null,jt=null,we=null,xe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,I=null,S=null,b=new At(0,0,0),A=0,E=!1,M=null,T=null,L=null,N=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=Q>=2);let dt=null,It={},Nt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),he=new Ae().fromArray(Nt),j=new Ae().fromArray(Zt);function rt(F,ut,K,et){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<K;jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(ut+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let wt={};wt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(ps),ht(!1),Et(Nc),$(i.CULL_FACE),P(xi);function $(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function it(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function ct(F,ut){return h[F]!==ut?(i.bindFramebuffer(F,ut),h[F]=ut,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ut),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function lt(F,ut){let K=f,et=!1;if(F){K=d.get(ut),K===void 0&&(K=[],d.set(ut,K));let Ct=F.textures;if(K.length!==Ct.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,jt=Ct.length;Lt<jt;Lt++)K[Lt]=i.COLOR_ATTACHMENT0+Lt;K.length=Ct.length,et=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,et=!0);et&&i.drawBuffers(K)}function vt(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let W={[Ui]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};W[gd]=i.MIN,W[xd]=i.MAX;let tt={[yd]:i.ZERO,[vd]:i.ONE,[_d]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,ut,K,et,Ct,Lt,jt,we,xe,pe){if(F===xi){x===!0&&(it(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),F!==fd){if(F!==g||pe!==E){if((m!==Ui||v!==Ui)&&(i.blendEquation(i.FUNC_ADD),m=Ui,v=Ui),pe)switch(F){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _i:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,_=null,I=null,S=null,b.set(0,0,0),A=0,g=F,E=pe}return}Ct=Ct||ut,Lt=Lt||K,jt=jt||et,(ut!==m||Ct!==v)&&(i.blendEquationSeparate(W[ut],W[Ct]),m=ut,v=Ct),(K!==y||et!==_||Lt!==I||jt!==S)&&(i.blendFuncSeparate(tt[K],tt[et],tt[Lt],tt[jt]),y=K,_=et,I=Lt,S=jt),(we.equals(b)===!1||xe!==A)&&(i.blendColor(we.r,we.g,we.b,xe),b.copy(we),A=xe),g=F,E=!1}function Tt(F,ut){F.side===Ce?it(i.CULL_FACE):$(i.CULL_FACE);let K=F.side===sn;ut&&(K=!K),ht(K),F.blending===ti&&F.transparent===!1?P(xi):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Et(F){F!==ud?($(i.CULL_FACE),F!==T&&(F===Nc?i.cullFace(i.BACK):F===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),T=F}function ft(F){F!==L&&(O&&i.lineWidth(F),L=F)}function Rt(F,ut,K){F?($(i.POLYGON_OFFSET_FILL),(N!==ut||U!==K)&&(i.polygonOffset(ut,K),N=ut,U=K)):it(i.POLYGON_OFFSET_FILL)}function gt(F){F?$(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+k-1),dt!==F&&(i.activeTexture(F),dt=F)}function w(F,ut,K){K===void 0&&(dt===null?K=i.TEXTURE0+k-1:K=dt);let et=It[K];et===void 0&&(et={type:void 0,texture:void 0},It[K]=et),(et.type!==F||et.texture!==ut)&&(dt!==K&&(i.activeTexture(K),dt=K),i.bindTexture(F,ut||wt[F]),et.type=F,et.texture=ut)}function z(){let F=It[dt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){he.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),he.copy(F))}function Pt(F){j.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function Jt(F,ut){let K=c.get(ut);K===void 0&&(K=new WeakMap,c.set(ut,K));let et=K.get(F);et===void 0&&(et=i.getUniformBlockIndex(ut,F.name),K.set(F,et))}function Kt(F,ut){let et=c.get(ut).get(F);l.get(ut)!==et&&(i.uniformBlockBinding(ut,et,F.__bindingPointIndex),l.set(ut,et))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},dt=null,It={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,I=null,S=null,b=new At(0,0,0),A=0,E=!1,M=null,T=null,L=null,N=null,U=null,he.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:it,bindFramebuffer:ct,drawBuffers:lt,useProgram:vt,setBlending:P,setMaterial:Tt,setFlipSided:ht,setCullFace:Et,setLineWidth:ft,setPolygonOffset:Rt,setScissorTest:gt,activeTexture:R,bindTexture:w,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:yt,texImage3D:Ot,updateUBOMapping:Jt,uniformBlockBinding:Kt,texStorage2D:$t,texStorage3D:st,texSubImage2D:J,texSubImage3D:bt,compressedTexSubImage2D:at,compressedTexSubImage3D:Mt,scissor:Vt,viewport:Pt,reset:ce}}function Dh(i,t,e,n){let s=Hg(n);switch(e){case Zh:return i*t;case Jh:return i*t;case Qh:return i*t*2;case ac:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case jh:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case Kh:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $r:case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tu:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case Pn:case qh:return{byteLength:1,components:1};case Qs:case Yh:case ri:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case Bi:case sc:case Hn:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function zg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new X,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return f?new OffscreenCanvas(R,w):Jr("canvas")}function x(R,w,z){let Z=1,nt=gt(R);if((nt.width>z||nt.height>z)&&(Z=z/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(Z*nt.width),bt=Math.floor(Z*nt.height);h===void 0&&(h=p(J,bt));let at=w?p(J,bt):h;return at.width=J,at.height=bt,at.getContext("2d").drawImage(R,0,0,J,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+bt+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,z,Z,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=w;if(w===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),w===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),w===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){let bt=nt?vo:ge.getTransfer(Z);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=bt===Te?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(R,w){let z;return R?w===null||w===Bi||w===xs?z=i.DEPTH24_STENCIL8:w===Hn?z=i.DEPTH32F_STENCIL8:w===Qs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===xs?z=i.DEPTH_COMPONENT24:w===Hn?z=i.DEPTH_COMPONENT32F:w===Qs&&(z=i.DEPTH_COMPONENT16),z}function I(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&u.delete(w)}function b(R){let w=R.target;w.removeEventListener("dispose",b),M(w)}function A(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,Z=d.get(z);if(Z){let nt=Z[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(R),Object.keys(Z).length===0&&d.delete(z)}n.remove(R)}function E(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let z=R.source,Z=d.get(z);delete Z[w.__cacheKey],o.memory.textures--}function M(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let nt=0;nt<w.__webglFramebuffer[Z].length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[Z][nt]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=R.textures;for(let Z=0,nt=z.length;Z<nt;Z++){let J=n.get(z[Z]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(R)}let T=0;function L(){T=0}function N(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function U(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function k(R,w){let z=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,R,w);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function O(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){j(z,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Q(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){j(z,R,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function V(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){rt(z,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let dt={[ki]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},It={[Mn]:i.NEAREST,[Bd]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Jo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Nt={[Gd]:i.NEVER,[Zd]:i.ALWAYS,[Wd]:i.LESS,[nu]:i.LEQUAL,[Xd]:i.EQUAL,[$d]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function Zt(R,w){if(w.type===Hn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Bn||w.magFilter===Jo||w.magFilter===yr||w.magFilter===Oi||w.minFilter===Bn||w.minFilter===Jo||w.minFilter===yr||w.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,dt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,dt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,dt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,It[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,It[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mn||w.minFilter!==yr&&w.minFilter!==Oi||w.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let Z=w.source,nt=d.get(Z);nt===void 0&&(nt={},d.set(Z,nt));let J=U(w);if(J!==R.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[J].usedTimes++;let bt=nt[R.__cacheKey];bt!==void 0&&(nt[R.__cacheKey].usedTimes--,bt.usedTimes===0&&E(w)),R.__cacheKey=J,R.__webglTexture=nt[J].texture}return z}function j(R,w,z){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);let nt=he(R,w),J=w.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+z);let bt=n.get(J);if(J.version!==bt.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let at=ge.getPrimaries(ge.workingColorSpace),Mt=w.colorSpace===On?null:ge.getPrimaries(w.colorSpace),$t=w.colorSpace===On||at===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let st=x(w.image,!1,s.maxTextureSize);st=Rt(w,st);let yt=r.convert(w.format,w.colorSpace),Ot=r.convert(w.type),Vt=_(w.internalFormat,yt,Ot,w.colorSpace,w.isVideoTexture);Zt(Z,w);let Pt,Jt=w.mipmaps,Kt=w.isVideoTexture!==!0,ce=bt.__version===void 0||nt===!0,F=J.dataReady,ut=I(w,st);if(w.isDepthTexture)Vt=v(w.format===ys,w.type),ce&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Vt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Vt,st.width,st.height,0,yt,Ot,null));else if(w.isDataTexture)if(Jt.length>0){Kt&&ce&&e.texStorage2D(i.TEXTURE_2D,ut,Vt,Jt[0].width,Jt[0].height);for(let K=0,et=Jt.length;K<et;K++)Pt=Jt[K],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,yt,Ot,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Pt.width,Pt.height,0,yt,Ot,Pt.data);w.generateMipmaps=!1}else Kt?(ce&&e.texStorage2D(i.TEXTURE_2D,ut,Vt,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,yt,Ot,st.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,st.width,st.height,0,yt,Ot,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Vt,Jt[0].width,Jt[0].height,st.depth);for(let K=0,et=Jt.length;K<et;K++)if(Pt=Jt[K],w.format!==In)if(yt!==null)if(Kt){if(F)if(w.layerUpdates.size>0){let Ct=Dh(Pt.width,Pt.height,w.format,w.type);for(let Lt of w.layerUpdates){let jt=Pt.data.subarray(Lt*Ct/Pt.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Lt,Pt.width,Pt.height,1,yt,jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,st.depth,yt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Pt.width,Pt.height,st.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,st.depth,yt,Ot,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Vt,Pt.width,Pt.height,st.depth,0,yt,Ot,Pt.data)}else{Kt&&ce&&e.texStorage2D(i.TEXTURE_2D,ut,Vt,Jt[0].width,Jt[0].height);for(let K=0,et=Jt.length;K<et;K++)Pt=Jt[K],w.format!==In?yt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,yt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Vt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,yt,Ot,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Vt,Pt.width,Pt.height,0,yt,Ot,Pt.data)}else if(w.isDataArrayTexture)if(Kt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Vt,st.width,st.height,st.depth),F)if(w.layerUpdates.size>0){let K=Dh(st.width,st.height,w.format,w.type);for(let et of w.layerUpdates){let Ct=st.data.subarray(et*K/st.data.BYTES_PER_ELEMENT,(et+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,yt,Ot,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Ot,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,st.width,st.height,st.depth,0,yt,Ot,st.data);else if(w.isData3DTexture)Kt?(ce&&e.texStorage3D(i.TEXTURE_3D,ut,Vt,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Ot,st.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,st.width,st.height,st.depth,0,yt,Ot,st.data);else if(w.isFramebufferTexture){if(ce)if(Kt)e.texStorage2D(i.TEXTURE_2D,ut,Vt,st.width,st.height);else{let K=st.width,et=st.height;for(let Ct=0;Ct<ut;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Vt,K,et,0,yt,Ot,null),K>>=1,et>>=1}}else if(Jt.length>0){if(Kt&&ce){let K=gt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Vt,K.width,K.height)}for(let K=0,et=Jt.length;K<et;K++)Pt=Jt[K],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,yt,Ot,Pt):e.texImage2D(i.TEXTURE_2D,K,Vt,yt,Ot,Pt);w.generateMipmaps=!1}else if(Kt){if(ce){let K=gt(st);e.texStorage2D(i.TEXTURE_2D,ut,Vt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ot,st)}else e.texImage2D(i.TEXTURE_2D,0,Vt,yt,Ot,st);g(w)&&m(Z),bt.__version=J.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,z){if(w.image.length!==6)return;let Z=he(R,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let J=n.get(nt);if(nt.version!==J.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);let bt=ge.getPrimaries(ge.workingColorSpace),at=w.colorSpace===On?null:ge.getPrimaries(w.colorSpace),Mt=w.colorSpace===On||bt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let $t=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++)!$t&&!st?yt[et]=x(w.image[et],!0,s.maxCubemapSize):yt[et]=st?w.image[et].image:w.image[et],yt[et]=Rt(w,yt[et]);let Ot=yt[0],Vt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Jt=_(w.internalFormat,Vt,Pt,w.colorSpace),Kt=w.isVideoTexture!==!0,ce=J.__version===void 0||Z===!0,F=nt.dataReady,ut=I(w,Ot);Zt(i.TEXTURE_CUBE_MAP,w);let K;if($t){Kt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Jt,Ot.width,Ot.height);for(let et=0;et<6;et++){K=yt[et].mipmaps;for(let Ct=0;Ct<K.length;Ct++){let Lt=K[Ct];w.format!==In?Vt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,Lt.width,Lt.height,Vt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,Jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,0,0,Lt.width,Lt.height,Vt,Pt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct,Jt,Lt.width,Lt.height,0,Vt,Pt,Lt.data)}}}else{if(K=w.mipmaps,Kt&&ce){K.length>0&&ut++;let et=gt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(st){Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Vt,Pt,yt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,yt[et].width,yt[et].height,0,Vt,Pt,yt[et].data);for(let Ct=0;Ct<K.length;Ct++){let jt=K[Ct].image[et].image;Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,jt.width,jt.height,Vt,Pt,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,Jt,jt.width,jt.height,0,Vt,Pt,jt.data)}}else{Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Vt,Pt,yt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Vt,Pt,yt[et]);for(let Ct=0;Ct<K.length;Ct++){let Lt=K[Ct];Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,0,0,Vt,Pt,Lt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ct+1,Jt,Vt,Pt,Lt.image[et])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),J.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function wt(R,w,z,Z,nt,J){let bt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),Mt=_(z.internalFormat,bt,at,z.colorSpace),$t=n.get(w),st=n.get(z);if(st.__renderTarget=w,!$t.__hasExternalTextures){let yt=Math.max(1,w.width>>J),Ot=Math.max(1,w.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Mt,yt,Ot,w.depth,0,bt,at,null):e.texImage2D(nt,J,Mt,yt,Ot,0,bt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Et(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,nt,st.__webglTexture,0,ht(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,nt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(R,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let Z=w.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,J=v(w.stencilBuffer,nt),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=ht(w);Et(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,J,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,R)}else{let Z=w.textures;for(let nt=0;nt<Z.length;nt++){let J=Z[nt],bt=r.convert(J.format,J.colorSpace),at=r.convert(J.type),Mt=_(J.internalFormat,bt,at,J.colorSpace),$t=ht(w);z&&Et(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Mt,w.width,w.height):Et(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let nt=Z.__webglTexture,J=ht(w);if(w.depthTexture.format===us)Et(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(w.depthTexture.format===ys)Et(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ct(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=Z}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");it(w.__webglFramebuffer,R)}else if(z){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),$(w.__webglDepthbuffer[Z],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$(w.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,w,z){let Z=n.get(R);w!==void 0&&wt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ct(R)}function vt(R){let w=R.texture,z=n.get(R),Z=n.get(w);R.addEventListener("dispose",b);let nt=R.textures,J=R.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)z.__webglFramebuffer[at][Mt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let at=0,Mt=nt.length;at<Mt;at++){let $t=n.get(nt[at]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Et(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<nt.length;at++){let Mt=nt[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let $t=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),yt=_(Mt.internalFormat,$t,st,Mt.colorSpace,R.isXRRenderTarget===!0),Ot=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,yt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),$(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)wt(z.__webglFramebuffer[at][Mt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Mt);else wt(z.__webglFramebuffer[at],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let at=0,Mt=nt.length;at<Mt;at++){let $t=nt[at],st=n.get($t);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Zt(i.TEXTURE_2D,$t),wt(z.__webglFramebuffer,R,$t,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),g($t)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),Zt(at,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)wt(z.__webglFramebuffer[Mt],R,w,i.COLOR_ATTACHMENT0,at,Mt);else wt(z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,at,0);g(w)&&m(at),e.unbindTexture()}R.depthBuffer&&ct(R)}function W(R){let w=R.textures;for(let z=0,Z=w.length;z<Z;z++){let nt=w[z];if(g(nt)){let J=y(R),bt=n.get(nt).__webglTexture;e.bindTexture(J,bt),m(J),e.unbindTexture()}}}let tt=[],P=[];function Tt(R){if(R.samples>0){if(Et(R)===!1){let w=R.textures,z=R.width,Z=R.height,nt=i.COLOR_BUFFER_BIT,J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(R),at=w.length>1;if(at)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let $t=n.get(w[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,nt,i.NEAREST),l===!0&&(tt.length=0,P.length=0,tt.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(tt.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Mt]);let $t=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ht(R){return Math.min(s.maxSamples,R.samples)}function Et(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ft(R){let w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Rt(R,w){let z=R.colorSpace,Z=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==As&&z!==On&&(ge.getTransfer(z)===Te?(Z!==In||nt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=lt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Et}function Vg(i,t){function e(n,s=On){let r,o=ge.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Kh)return i.RGB;if(n===In)return i.RGBA;if(n===Jh)return i.LUMINANCE;if(n===Qh)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===jh)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Za)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===Qa||n===ja||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$r||n===ul||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$r)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tu||n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ll=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},te=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=new Dl,g=e.getContextAttributes(),m=null,y=null,_=[],v=[],I=new X,S=null,b=new nn;b.viewport=new Ae;let A=new nn;A.viewport=new Ae;let E=[b,A],M=new Ll,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=_[j];return rt===void 0&&(rt=new $s,_[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=_[j];return rt===void 0&&(rt=new $s,_[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=_[j];return rt===void 0&&(rt=new $s,_[j]=rt),rt.getHandSpace()};function N(j){let rt=v.indexOf(j.inputSource);if(rt===-1)return;let wt=_[rt];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let j=0;j<_.length;j++){let rt=v[j];rt!==null&&(v[j]=null,_[j].disconnect(rt))}T=null,L=null,x.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,y=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,wt=null,$=null;g.depth&&($=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?ys:us,wt=g.stencil?xs:Bi);let it={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:In,type:Pn,depthTexture:new ro(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(j){for(let rt=0;rt<j.removed.length;rt++){let wt=j.removed[rt],$=v.indexOf(wt);$>=0&&(v[$]=null,_[$].disconnect(wt))}for(let rt=0;rt<j.added.length;rt++){let wt=j.added[rt],$=v.indexOf(wt);if($===-1){for(let ct=0;ct<_.length;ct++)if(ct>=v.length){v.push(wt),$=ct;break}else if(v[ct]===null){v[ct]=wt,$=ct;break}if($===-1)break}let it=_[$];it&&it.connect(wt)}}let O=new D,Q=new D;function V(j,rt,wt){O.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);let $=O.distanceTo(Q),it=rt.projectionMatrix.elements,ct=wt.projectionMatrix.elements,lt=it[14]/(it[10]-1),vt=it[14]/(it[10]+1),W=(it[9]+1)/it[5],tt=(it[9]-1)/it[5],P=(it[8]-1)/it[0],Tt=(ct[8]+1)/ct[0],ht=lt*P,Et=lt*Tt,ft=$/(-P+Tt),Rt=ft*-P;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Rt),j.translateZ(ft),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),it[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let gt=lt+ft,R=vt+ft,w=ht-Rt,z=Et+($-Rt),Z=W*vt/R*gt,nt=tt*vt/R*gt;j.projectionMatrix.makePerspective(w,z,Z,nt,gt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function dt(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,wt=j.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),M.near=A.near=b.near=rt,M.far=A.far=b.far=wt,(T!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),T=M.near,L=M.far),b.layers.mask=j.layers.mask|2,A.layers.mask=j.layers.mask|4,M.layers.mask=b.layers.mask|A.layers.mask;let $=j.parent,it=M.cameras;dt(M,$);for(let ct=0;ct<it.length;ct++)dt(it[ct],$);it.length===2?V(M,b,A):M.projectionMatrix.copy(b.projectionMatrix),It(j,M,$)};function It(j,rt,wt){wt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Nt=null;function Zt(j,rt){if(u=rt.getViewerPose(c||o),p=rt,u!==null){let wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let $=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,$=!0);for(let ct=0;ct<wt.length;ct++){let lt=wt[ct],vt=null;if(f!==null)vt=f.getViewport(lt);else{let tt=h.getViewSubImage(d,lt);vt=tt.viewport,ct===0&&(t.setRenderTargetTextures(y,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(y))}let W=E[ct];W===void 0&&(W=new nn,W.layers.enable(ct),W.viewport=new Ae,E[ct]=W),W.matrix.fromArray(lt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(lt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(vt.x,vt.y,vt.width,vt.height),ct===0&&(M.matrix.copy(W.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),$===!0&&M.cameras.push(W)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")){let ct=h.getDepthInformation(wt[0]);ct&&ct.isValid&&ct.texture&&x.init(t,ct,s.renderState)}}for(let wt=0;wt<_.length;wt++){let $=v[wt],it=_[wt];$!==null&&it!==void 0&&it.update($,rt,c||o)}Nt&&Nt(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let he=new ou;he.setAnimationLoop(Zt),this.setAnimationLoop=function(j){Nt=j},this.dispose=function(){}}},Li=new Qe,qg=new ue;function Yg(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ru(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),g.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Li)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(p(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",g));let I=_.program;n.updateUBOMapping(y,I);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),I=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,b=v.length;S<b;S++){let A=Array.isArray(v[S])?v[S]:[v[S]];for(let E=0,M=A.length;E<M;E++){let T=A[E];if(f(T,S,E,I)===!0){let L=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],U=0;for(let k=0;k<N.length;k++){let O=N[k],Q=x(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+U,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,U),U+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,I){let S=y.value,b=_+"_"+v;if(I[b]===void 0)return typeof S=="number"||typeof S=="boolean"?I[b]=S:I[b]=S.clone(),!0;{let A=I[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return I[b]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(y){let _=y.uniforms,v=0,I=16;for(let b=0,A=_.length;b<A;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,T=E.length;M<T;M++){let L=E[M],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,k=N.length;U<k;U++){let O=N[U],Q=x(O),V=v%I,dt=V%Q.boundary,It=V+dt;v+=dt,It!==0&&I-It<Q.storage&&(v+=I-It),L.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=Q.storage}}}let S=v%I;return S>0&&(v+=I-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var oo=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=yi,this.toneMappingExposure=1;let v=this,I=!1,S=0,b=0,A=null,E=-1,M=null,T=new Ae,L=new Ae,N=null,U=new At(0),k=0,O=e.width,Q=e.height,V=1,dt=null,It=null,Nt=new Ae(0,0,O,Q),Zt=new Ae(0,0,O,Q),he=!1,j=new js,rt=!1,wt=!1,$=new ue,it=new ue,ct=new D,lt=new Ae,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function tt(){return A===null?V:1}let P=n;function Tt(C,B){return e.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){let B="webgl2";if(P=Tt(B,C),P===null)throw Tt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ht,Et,ft,Rt,gt,R,w,z,Z,nt,J,bt,at,Mt,$t,st,yt,Ot,Vt,Pt,Jt,Kt,ce,F;function ut(){ht=new hm(P),ht.init(),Kt=new Vg(P,ht),Et=new sm(P,ht,t,Kt),ft=new Bg(P,ht),Et.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Rt=new fm(P),gt=new Tg,R=new zg(P,ht,ft,gt,Et,Kt,Rt),w=new om(v),z=new cm(v),Z=new _f(P),ce=new nm(P,Z),nt=new um(P,Z,Rt,ce),J=new mm(P,nt,Z,Rt),Vt=new pm(P,Et,R),st=new rm(gt),bt=new wg(v,w,z,ht,Et,ce,st),at=new Yg(v,gt),Mt=new Rg,$t=new Ug(ht),Ot=new em(v,w,z,ft,J,f,l),yt=new Og(v,J,Et),F=new $g(P,Rt,Et,ft),Pt=new im(P,ht,Rt),Jt=new dm(P,ht,Rt),Rt.programs=bt.programs,v.capabilities=Et,v.extensions=ht,v.properties=gt,v.renderLists=Mt,v.shadowMap=yt,v.state=ft,v.info=Rt}ut();let K=new Ul(v,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(O,Q,!1))},this.getSize=function(C){return C.set(O,Q)},this.setSize=function(C,B,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,Q=B,e.width=Math.floor(C*V),e.height=Math.floor(B*V),q===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(O*V,Q*V).floor()},this.setDrawingBufferSize=function(C,B,q){O=C,Q=B,V=q,e.width=Math.floor(C*q),e.height=Math.floor(B*q),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(Nt)},this.setViewport=function(C,B,q,Y){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,B,q,Y),ft.viewport(T.copy(Nt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Zt)},this.setScissor=function(C,B,q,Y){C.isVector4?Zt.set(C.x,C.y,C.z,C.w):Zt.set(C,B,q,Y),ft.scissor(L.copy(Zt).multiplyScalar(V).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){ft.setScissorTest(he=C)},this.setOpaqueSort=function(C){dt=C},this.setTransparentSort=function(C){It=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(C=!0,B=!0,q=!0){let Y=0;if(C){let H=!1;if(A!==null){let St=A.texture.format;H=St===hc||St===cc||St===lc}if(H){let St=A.texture.type,Ft=St===Pn||St===Bi||St===Qs||St===xs||St===rc||St===oc,Gt=Ot.getClearColor(),Wt=Ot.getClearAlpha(),ne=Gt.r,ie=Gt.g,Xt=Gt.b;Ft?(p[0]=ne,p[1]=ie,p[2]=Xt,p[3]=Wt,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=ne,x[1]=ie,x[2]=Xt,x[3]=Wt,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}B&&(Y|=P.DEPTH_BUFFER_BIT),q&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Mt.dispose(),$t.dispose(),gt.dispose(),w.dispose(),z.dispose(),J.dispose(),ce.dispose(),F.dispose(),bt.dispose(),K.dispose(),K.removeEventListener("sessionstart",mt),K.removeEventListener("sessionend",Bt),kt.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let C=Rt.autoReset,B=yt.enabled,q=yt.autoUpdate,Y=yt.needsUpdate,H=yt.type;ut(),Rt.autoReset=C,yt.enabled=B,yt.autoUpdate=q,yt.needsUpdate=Y,yt.type=H}function Lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){let B=C.target;B.removeEventListener("dispose",jt),we(B)}function we(C){xe(C),gt.remove(C)}function xe(C){let B=gt.get(C).programs;B!==void 0&&(B.forEach(function(q){bt.releaseProgram(q)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,q,Y,H,St){B===null&&(B=vt);let Ft=H.isMesh&&H.matrixWorld.determinant()<0,Gt=Ko(C,B,q,Y,H);ft.setMaterial(Y,Ft);let Wt=q.index,ne=1;if(Y.wireframe===!0){if(Wt=nt.getWireframeAttribute(q),Wt===void 0)return;ne=2}let ie=q.drawRange,Xt=q.attributes.position,ve=ie.start*ne,Re=(ie.start+ie.count)*ne;St!==null&&(ve=Math.max(ve,St.start*ne),Re=Math.min(Re,(St.start+St.count)*ne)),Wt!==null?(ve=Math.max(ve,0),Re=Math.min(Re,Wt.count)):Xt!=null&&(ve=Math.max(ve,0),Re=Math.min(Re,Xt.count));let Pe=Re-ve;if(Pe<0||Pe===1/0)return;ce.setup(H,Y,Gt,q,Wt);let dn,Me=Pt;if(Wt!==null&&(dn=Z.get(Wt),Me=Jt,Me.setIndex(dn)),H.isMesh)Y.wireframe===!0?(ft.setLineWidth(Y.wireframeLinewidth*tt()),Me.setMode(P.LINES)):Me.setMode(P.TRIANGLES);else if(H.isLine){let qt=Y.linewidth;qt===void 0&&(qt=1),ft.setLineWidth(qt*tt()),H.isLineSegments?Me.setMode(P.LINES):H.isLineLoop?Me.setMode(P.LINE_LOOP):Me.setMode(P.LINE_STRIP)}else H.isPoints?Me.setMode(P.POINTS):H.isSprite&&Me.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Me.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qt=H._multiDrawStarts,Xn=H._multiDrawCounts,Se=H._multiDrawCount,Tn=Wt?Z.get(Wt).bytesPerElement:1,Yi=gt.get(Y).currentProgram.getUniforms();for(let yn=0;yn<Se;yn++)Yi.setValue(P,"_gl_DrawID",yn),Me.render(qt[yn]/Tn,Xn[yn])}else if(H.isInstancedMesh)Me.renderInstances(ve,Pe,H.count);else if(q.isInstancedBufferGeometry){let qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Xn=Math.min(q.instanceCount,qt);Me.renderInstances(ve,Pe,Xn)}else Me.render(ve,Pe)};function pe(C,B,q){C.transparent===!0&&C.side===Ce&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,Un(C,B,q),C.side=vi,C.needsUpdate=!0,Un(C,B,q),C.side=Ce):Un(C,B,q)}this.compile=function(C,B,q=null){q===null&&(q=C),m=$t.get(q),m.init(B),_.push(m),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),C!==q&&C.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let Y=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let St=H.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){let Gt=St[Ft];pe(Gt,q,H),Y.add(Gt)}else pe(St,q,H),Y.add(St)}),_.pop(),m=null,Y},this.compileAsync=function(C,B,q=null){let Y=this.compile(C,B,q);return new Promise(H=>{function St(){if(Y.forEach(function(Ft){gt.get(Ft).currentProgram.isReady()&&Y.delete(Ft)}),Y.size===0){H(C);return}setTimeout(St,10)}ht.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let an=null;function ye(C){an&&an(C)}function mt(){kt.stop()}function Bt(){kt.start()}let kt=new ou;kt.setAnimationLoop(ye),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(C){an=C,K.setAnimationLoop(C),C===null?kt.stop():kt.start()},K.addEventListener("sessionstart",mt),K.addEventListener("sessionend",Bt),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,A),m=$t.get(C,_.length),m.init(B),_.push(m),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(it),wt=this.localClippingEnabled,rt=st.init(this.clippingPlanes,wt),g=Mt.get(C,y.length),g.init(),y.push(g),K.enabled===!0&&K.isPresenting===!0){let St=v.xr.getDepthSensingMesh();St!==null&&Yt(St,B,-1/0,v.sortObjects)}Yt(C,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(dt,It),W=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,W&&Ot.addToRenderList(g,C),this.info.render.frame++,rt===!0&&st.beginShadows();let q=m.state.shadowsArray;yt.render(q,C,B),rt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,H=g.transmissive;if(m.setupLights(),B.isArrayCamera){let St=B.cameras;if(H.length>0)for(let Ft=0,Gt=St.length;Ft<Gt;Ft++){let Wt=St[Ft];ae(Y,H,C,Wt)}W&&Ot.render(C);for(let Ft=0,Gt=St.length;Ft<Gt;Ft++){let Wt=St[Ft];oe(g,C,Wt,Wt.viewport)}}else H.length>0&&ae(Y,H,C,B),W&&Ot.render(C),oe(g,C,B);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,B),ce.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],rt===!0&&st.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Yt(C,B,q,Y){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){Y&&lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);let Ft=J.update(C),Gt=C.material;Gt.visible&&g.push(C,Ft,Gt,q,lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){let Ft=J.update(C),Gt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),lt.copy(C.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),lt.copy(Ft.boundingSphere.center)),lt.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Gt)){let Wt=Ft.groups;for(let ne=0,ie=Wt.length;ne<ie;ne++){let Xt=Wt[ne],ve=Gt[Xt.materialIndex];ve&&ve.visible&&g.push(C,Ft,ve,q,lt.z,Xt)}}else Gt.visible&&g.push(C,Ft,Gt,q,lt.z,null)}}let St=C.children;for(let Ft=0,Gt=St.length;Ft<Gt;Ft++)Yt(St[Ft],B,q,Y)}function oe(C,B,q,Y){let H=C.opaque,St=C.transmissive,Ft=C.transparent;m.setupLightsView(q),rt===!0&&st.setGlobalState(v.clippingPlanes,q),Y&&ft.viewport(T.copy(Y)),H.length>0&&me(H,B,q),St.length>0&&me(St,B,q),Ft.length>0&&me(Ft,B,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ae(C,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Sn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?ri:Pn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let St=m.state.transmissionRenderTarget[Y.id],Ft=Y.viewport||T;St.setSize(Ft.z,Ft.w);let Gt=v.getRenderTarget();v.setRenderTarget(St),v.getClearColor(U),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),W&&Ot.render(q);let Wt=v.toneMapping;v.toneMapping=yi;let ne=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),rt===!0&&st.setGlobalState(v.clippingPlanes,Y),me(C,q,Y),R.updateMultisampleRenderTarget(St),R.updateRenderTargetMipmap(St),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Xt=0,ve=B.length;Xt<ve;Xt++){let Re=B[Xt],Pe=Re.object,dn=Re.geometry,Me=Re.material,qt=Re.group;if(Me.side===Ce&&Pe.layers.test(Y.layers)){let Xn=Me.side;Me.side=sn,Me.needsUpdate=!0,He(Pe,q,Y,dn,Me,qt),Me.side=Xn,Me.needsUpdate=!0,ie=!0}}ie===!0&&(R.updateMultisampleRenderTarget(St),R.updateRenderTargetMipmap(St))}v.setRenderTarget(Gt),v.setClearColor(U,k),ne!==void 0&&(Y.viewport=ne),v.toneMapping=Wt}function me(C,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,St=C.length;H<St;H++){let Ft=C[H],Gt=Ft.object,Wt=Ft.geometry,ne=Y===null?Ft.material:Y,ie=Ft.group;Gt.layers.test(q.layers)&&He(Gt,B,q,Wt,ne,ie)}}function He(C,B,q,Y,H,St){C.onBeforeRender(v,B,q,Y,H,St),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(v,B,q,Y,C,St),H.transparent===!0&&H.side===Ce&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,v.renderBufferDirect(q,B,Y,H,C,St),H.side=vi,H.needsUpdate=!0,v.renderBufferDirect(q,B,Y,H,C,St),H.side=Ce):v.renderBufferDirect(q,B,Y,H,C,St),C.onAfterRender(v,B,q,Y,H,St)}function Un(C,B,q){B.isScene!==!0&&(B=vt);let Y=gt.get(C),H=m.state.lights,St=m.state.shadowsArray,Ft=H.state.version,Gt=bt.getParameters(C,H.state,St,B,q),Wt=bt.getProgramCacheKey(Gt),ne=Y.programs;Y.environment=C.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(C.isMeshStandardMaterial?z:w).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",jt),ne=new Map,Y.programs=ne);let ie=ne.get(Wt);if(ie!==void 0){if(Y.currentProgram===ie&&Y.lightsStateVersion===Ft)return xr(C,Gt),ie}else Gt.uniforms=bt.getUniforms(C),C.onBeforeCompile(Gt,v),ie=bt.acquireProgram(Gt,Wt),ne.set(Wt,ie),Y.uniforms=Gt.uniforms;let Xt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=st.uniform),xr(C,Gt),Y.needsLights=hd(C),Y.lightsStateVersion=Ft,Y.needsLights&&(Xt.ambientLightColor.value=H.state.ambient,Xt.lightProbe.value=H.state.probe,Xt.directionalLights.value=H.state.directional,Xt.directionalLightShadows.value=H.state.directionalShadow,Xt.spotLights.value=H.state.spot,Xt.spotLightShadows.value=H.state.spotShadow,Xt.rectAreaLights.value=H.state.rectArea,Xt.ltc_1.value=H.state.rectAreaLTC1,Xt.ltc_2.value=H.state.rectAreaLTC2,Xt.pointLights.value=H.state.point,Xt.pointLightShadows.value=H.state.pointShadow,Xt.hemisphereLights.value=H.state.hemi,Xt.directionalShadowMap.value=H.state.directionalShadowMap,Xt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Xt.spotShadowMap.value=H.state.spotShadowMap,Xt.spotLightMatrix.value=H.state.spotLightMatrix,Xt.spotLightMap.value=H.state.spotLightMap,Xt.pointShadowMap.value=H.state.pointShadowMap,Xt.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=ie,Y.uniformsList=null,ie}function li(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=fs.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function xr(C,B){let q=gt.get(C);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Ko(C,B,q,Y,H){B.isScene!==!0&&(B=vt),R.resetTextureUnits();let St=B.fog,Ft=Y.isMeshStandardMaterial?B.environment:null,Gt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:As,Wt=(Y.isMeshStandardMaterial?z:w).get(Y.envMap||Ft),ne=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ie=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xt=!!q.morphAttributes.position,ve=!!q.morphAttributes.normal,Re=!!q.morphAttributes.color,Pe=yi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let dn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=dn!==void 0?dn.length:0,qt=gt.get(Y),Xn=m.state.lights;if(rt===!0&&(wt===!0||C!==M)){let En=C===M&&Y.id===E;st.setState(Y,C,En)}let Se=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Xn.state.version||qt.outputColorSpace!==Gt||H.isBatchedMesh&&qt.batching===!1||!H.isBatchedMesh&&qt.batching===!0||H.isBatchedMesh&&qt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&qt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&qt.instancing===!1||!H.isInstancedMesh&&qt.instancing===!0||H.isSkinnedMesh&&qt.skinning===!1||!H.isSkinnedMesh&&qt.skinning===!0||H.isInstancedMesh&&qt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&qt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&qt.instancingMorph===!1&&H.morphTexture!==null||qt.envMap!==Wt||Y.fog===!0&&qt.fog!==St||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==st.numPlanes||qt.numIntersection!==st.numIntersection)||qt.vertexAlphas!==ne||qt.vertexTangents!==ie||qt.morphTargets!==Xt||qt.morphNormals!==ve||qt.morphColors!==Re||qt.toneMapping!==Pe||qt.morphTargetsCount!==Me)&&(Se=!0):(Se=!0,qt.__version=Y.version);let Tn=qt.currentProgram;Se===!0&&(Tn=Un(Y,B,H));let Yi=!1,yn=!1,Fs=!1,Le=Tn.getUniforms(),Nn=qt.uniforms;if(ft.useProgram(Tn.program)&&(Yi=!0,yn=!0,Fs=!0),Y.id!==E&&(E=Y.id,yn=!0),Yi||M!==C){ft.buffers.depth.getReversed()?($.copy(C.projectionMatrix),jd($),tf($),Le.setValue(P,"projectionMatrix",$)):Le.setValue(P,"projectionMatrix",C.projectionMatrix),Le.setValue(P,"viewMatrix",C.matrixWorldInverse);let ci=Le.map.cameraPosition;ci!==void 0&&ci.setValue(P,ct.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&Le.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Le.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,yn=!0,Fs=!0)}if(H.isSkinnedMesh){Le.setOptional(P,H,"bindMatrix"),Le.setOptional(P,H,"bindMatrixInverse");let En=H.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Le.setValue(P,"boneTexture",En.boneTexture,R))}H.isBatchedMesh&&(Le.setOptional(P,H,"batchingTexture"),Le.setValue(P,"batchingTexture",H._matricesTexture,R),Le.setOptional(P,H,"batchingIdTexture"),Le.setValue(P,"batchingIdTexture",H._indirectTexture,R),Le.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&Le.setValue(P,"batchingColorTexture",H._colorsTexture,R));let Os=q.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&Vt.update(H,q,Tn),(yn||qt.receiveShadow!==H.receiveShadow)&&(qt.receiveShadow=H.receiveShadow,Le.setValue(P,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Nn.envMap.value=Wt,Nn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Nn.envMapIntensity.value=B.environmentIntensity),yn&&(Le.setValue(P,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&cd(Nn,Fs),St&&Y.fog===!0&&at.refreshFogUniforms(Nn,St),at.refreshMaterialUniforms(Nn,Y,V,Q,m.state.transmissionRenderTarget[C.id]),fs.upload(P,li(qt),Nn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(fs.upload(P,li(qt),Nn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Le.setValue(P,"center",H.center),Le.setValue(P,"modelViewMatrix",H.modelViewMatrix),Le.setValue(P,"normalMatrix",H.normalMatrix),Le.setValue(P,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let En=Y.uniformsGroups;for(let ci=0,hi=En.length;ci<hi;ci++){let Uc=En[ci];F.update(Uc,Tn),F.bind(Uc,Tn)}}return Tn}function cd(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function hd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,B,q){gt.get(C.texture).__webglTexture=B,gt.get(C.depthTexture).__webglTexture=q;let Y=gt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let q=gt.get(C);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,q=0){A=C,S=B,b=q;let Y=!0,H=null,St=!1,Ft=!1;if(C){let Wt=gt.get(C);if(Wt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Wt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(Wt.__hasExternalTextures)R.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xt=C.depthTexture;if(Wt.__boundDepthTexture!==Xt){if(Xt!==null&&gt.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let ne=C.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ft=!0);let ie=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[B])?H=ie[B][q]:H=ie[B],St=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?H=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?H=ie[q]:H=ie,T.copy(C.viewport),L.copy(C.scissor),N=C.scissorTest}else T.copy(Nt).multiplyScalar(V).floor(),L.copy(Zt).multiplyScalar(V).floor(),N=he;if(ft.bindFramebuffer(P.FRAMEBUFFER,H)&&Y&&ft.drawBuffers(C,H),ft.viewport(T),ft.scissor(L),ft.setScissorTest(N),St){let Wt=gt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Wt.__webglTexture,q)}else if(Ft){let Wt=gt.get(C.texture),ne=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.__webglTexture,q||0,ne)}E=-1},this.readRenderTargetPixels=function(C,B,q,Y,H,St,Ft){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){ft.bindFramebuffer(P.FRAMEBUFFER,Gt);try{let Wt=C.texture,ne=Wt.format,ie=Wt.type;if(!Et.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Y&&q>=0&&q<=C.height-H&&P.readPixels(B,q,Y,H,Kt.convert(ne),Kt.convert(ie),St)}finally{let Wt=A!==null?gt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(C,B,q,Y,H,St,Ft){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){let Wt=C.texture,ne=Wt.format,ie=Wt.type;if(!Et.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-Y&&q>=0&&q<=C.height-H){ft.bindFramebuffer(P.FRAMEBUFFER,Gt);let Xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.bufferData(P.PIXEL_PACK_BUFFER,St.byteLength,P.STREAM_READ),P.readPixels(B,q,Y,H,Kt.convert(ne),Kt.convert(ie),0);let ve=A!==null?gt.get(A).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,ve);let Re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qd(P,Re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,St),P.deleteBuffer(Xt),P.deleteSync(Re),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,q=0){C.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-q),H=Math.floor(C.image.width*Y),St=Math.floor(C.image.height*Y),Ft=B!==null?B.x:0,Gt=B!==null?B.y:0;R.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Ft,Gt,H,St),ft.unbindTexture()},this.copyTextureToTexture=function(C,B,q=null,Y=null,H=0){C.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],B=arguments[2],H=arguments[3]||0,q=null);let St,Ft,Gt,Wt,ne,ie,Xt,ve,Re,Pe=C.isCompressedTexture?C.mipmaps[H]:C.image;q!==null?(St=q.max.x-q.min.x,Ft=q.max.y-q.min.y,Gt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,ne=q.min.y,ie=q.isBox3?q.min.z:0):(St=Pe.width,Ft=Pe.height,Gt=Pe.depth||1,Wt=0,ne=0,ie=0),Y!==null?(Xt=Y.x,ve=Y.y,Re=Y.z):(Xt=0,ve=0,Re=0);let dn=Kt.convert(B.format),Me=Kt.convert(B.type),qt;B.isData3DTexture?(R.setTexture3D(B,0),qt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),qt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),qt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Xn=P.getParameter(P.UNPACK_ROW_LENGTH),Se=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Tn=P.getParameter(P.UNPACK_SKIP_PIXELS),Yi=P.getParameter(P.UNPACK_SKIP_ROWS),yn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ie);let Fs=C.isDataArrayTexture||C.isData3DTexture,Le=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Nn=gt.get(C),Os=gt.get(B),En=gt.get(Nn.__renderTarget),ci=gt.get(Os.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let hi=0;hi<Gt;hi++)Fs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,H,ie+hi),C.isDepthTexture?(Le&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(B).__webglTexture,H,Re+hi),P.blitFramebuffer(Wt,ne,St,Ft,Xt,ve,St,Ft,P.DEPTH_BUFFER_BIT,P.NEAREST)):Le?P.copyTexSubImage3D(qt,H,Xt,ve,Re+hi,Wt,ne,St,Ft):P.copyTexSubImage2D(qt,H,Xt,ve,Re+hi,Wt,ne,St,Ft);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Le?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(qt,H,Xt,ve,Re,St,Ft,Gt,dn,Me,Pe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(qt,H,Xt,ve,Re,St,Ft,Gt,dn,Pe.data):P.texSubImage3D(qt,H,Xt,ve,Re,St,Ft,Gt,dn,Me,Pe):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,H,Xt,ve,St,Ft,dn,Me,Pe.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,H,Xt,ve,Pe.width,Pe.height,dn,Pe.data):P.texSubImage2D(P.TEXTURE_2D,H,Xt,ve,St,Ft,dn,Me,Pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,yn),H===0&&B.generateMipmaps&&P.generateMipmap(qt),ft.unbindTexture()},this.copyTextureToTexture3D=function(C,B,q=null,Y=null,H=0){return C.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],B=arguments[3],H=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,q,Y,H)},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),ft.unbindTexture()},this.resetState=function(){S=0,b=0,A=null,ft.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}},ao=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tr=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Mn,u=Mn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new ue,Uh=new ue,Br=[],Nh=new ni,Zg=new ue,Gs=new ot,Ws=new Hi,We=class extends ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Nh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ws.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Uh.multiplyMatrices(n,ls),Gs.matrixWorld=Uh,Gs.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,ac,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lo=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new X:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],o=[],a=new D,l=new ue;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new X){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends er{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hr=new D,Aa=new dc,Ra=new dc,Ca=new dc,nr=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Aa.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Ra.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Ca.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ra.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Ca.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Kg(i,t){let e=1-i;return e*e*t}function Jg(i,t){return 2*(1-i)*i*t}function Qg(i,t){return i*i*t}function Zs(i,t,e,n){return Kg(i,t)+Jg(i,e)+Qg(i,n)}function jg(i,t){let e=1-i;return e*e*e*t}function tx(i,t){let e=1-i;return 3*e*e*i*t}function ex(i,t){return 3*(1-i)*i*i*t}function nx(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return jg(i,t)+tx(i,e)+ex(i,n)+nx(i,s)}var co=class extends wn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends wn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y),Ks(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends wn{constructor(t=new X,e=new X){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends wn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,s.x,r.x,o.x),Zs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends wn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,s.x,r.x,o.x),Zs(t,s.y,r.y,o.y),Zs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new X){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Fh(a,l.x,c.x,u.x,h.x),Fh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:nr,CubicBezierCurve:co,CubicBezierCurve3:Fl,EllipseCurve:er,LineCurve:ho,LineCurve3:Ol,QuadraticBezierCurve:uo,QuadraticBezierCurve3:kl,SplineCurve:fo}),Hl=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Es=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new X,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ho(this.currentPoint.clone(),new X(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new uo(this.currentPoint.clone(),new X(t,e),new X(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new co(this.currentPoint.clone(),new X(t,e),new X(n,s),new X(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new er(t,e,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zn=class i extends ke{constructor(t=[new X(0,-.5),new X(.5,0),new X(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new D,d=new X,f=new D,p=new D,x=new D,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let _=n+y*u*s,v=Math.sin(_),I=Math.cos(_);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*v,h.y=t[S].y,h.z=t[S].x*I,o.push(h.x,h.y,h.z),d.x=y/e,d.y=S/(t.length-1),a.push(d.x,d.y);let b=l[3*S+0]*v,A=l[3*S+1],E=l[3*S+0]*I;c.push(b,A,E)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,I=v,S=v+t.length,b=v+t.length+1,A=v+1;r.push(I,S,A),r.push(b,A,S)}this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Vn=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,u=new X;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function y(){let v=new D,I=new D,S=0,b=(e-t)/n;for(let A=0;A<=r;A++){let E=[],M=A/r,T=M*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,U=N*l+a,k=Math.sin(U),O=Math.cos(U);I.x=T*k,I.y=-M*n+g,I.z=T*O,h.push(I.x,I.y,I.z),v.set(k,b,O).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-M),E.push(p++)}x.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){let M=x[E][A],T=x[E+1][A],L=x[E+1][A+1],N=x[E][A+1];(t>0||E!==0)&&(u.push(M,T,N),S+=3),(e>0||E!==r-1)&&(u.push(T,L,N),S+=3)}c.addGroup(m,S,0),m+=S}function _(v){let I=p,S=new X,b=new D,A=0,E=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let T=p;for(let L=0;L<=s;L++){let U=L/s*l+a,k=Math.cos(U),O=Math.sin(U);b.x=E*O,b.y=g*M,b.z=E*k,h.push(b.x,b.y,b.z),d.push(0,M,0),S.x=k*.5+.5,S.y=O*.5*M+.5,f.push(S.x,S.y),p++}for(let L=0;L<s;L++){let N=I+L,U=T+L;v===!0?u.push(U,U+1,N):u.push(U+1,U,N),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gn=class i extends Qt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zl=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new D,v=new D,I=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],v),f(e[S+2],I),l(_,v,I,y)}function l(y,_,v,I){let S=I+1,b=[];for(let A=0;A<=S;A++){b[A]=[];let E=y.clone().lerp(v,A/S),M=_.clone().lerp(v,A/S),T=S-A;for(let L=0;L<=T;L++)L===0&&A===S?b[A][L]=E:b[A][L]=E.clone().lerp(M,L/T)}for(let A=0;A<S;A++)for(let E=0;E<2*(S-A)-1;E++){let M=Math.floor(E/2);E%2===0?(d(b[A][M+1]),d(b[A+1][M]),d(b[A][M])):(d(b[A][M+1]),d(b[A+1][M+1]),d(b[A+1][M]))}}function c(y){let _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function u(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,I=m(y)/Math.PI+.5;o.push(v,1-I)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],I=o[y+4],S=Math.max(_,v,I),b=Math.min(_,v,I);S>.9&&b<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new D,_=new D,v=new D,I=new D,S=new X,b=new X,A=new X;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),S.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),I.copy(y).add(_).add(v).divideScalar(3);let T=g(I);x(S,M+0,y,T),x(b,M+2,_,T),x(A,M+4,v,T)}}function x(y,_,v,I){I<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var si=class extends Es{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Es().fromJSON(s))}return this}},ix={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=lx(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let p=e;p<s;p+=e)h=i[p],d=i[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return ir(r,o,e,a,l,f,0),o}};function uu(i,t,e,n,s){let r,o;if(s===vx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Oh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Oh(r,i[r],i[r+1],o);return o&&So(o,o.next)&&(rr(o),o=o.next),o}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(So(e,e.next)||Oe(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?rx(i,n,s,r):sx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),rr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ox(Vi(i),t,e),ir(i,t,e,n,s,r,2)):o===2&&ax(i,t,e,n,s,r):ir(Vi(i),t,e,n,s,r,1);break}}}function sx(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&hs(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rx(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=u<h?u<d?u:d:h<d?h:d,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,m=Vl(f,p,t,e,n),y=Vl(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&hs(a,u,l,h,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&hs(a,u,l,h,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&hs(a,u,l,h,c,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&hs(a,u,l,h,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ox(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!So(s,r)&&du(s,n,n.next,r)&&sr(s,r)&&sr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),rr(n),rr(n.next),n=i=r),n=n.next}while(n!==i);return Vi(n)}function ax(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gx(o,a)){let l=fu(o,a);o=Vi(o,o.next),l=Vi(l,l.next),ir(o,t,e,n,s,r,0),ir(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lx(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=uu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(mx(c));for(s.sort(cx),r=0;r<s.length;r++)e=hx(s[r],e);return e}function cx(i,t){return i.x-t.x}function hx(i,t){let e=ux(i,t);if(!e)return t;let n=fu(e,i);return Vi(n,n.next),Vi(e,e.next)}function ux(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&hs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),sr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&dx(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function dx(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function fx(i,t,e,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,px(s)}function px(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Vl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function mx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xx(i,t)&&(sr(i,t)&&sr(t,i)&&yx(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||So(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function So(i,t){return i.x===t.x&&i.y===t.y}function du(i,t,e,n){let s=Vr(Oe(i,t,e)),r=Vr(Oe(i,t,n)),o=Vr(Oe(e,n,i)),a=Vr(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&zr(i,e,t)||r===0&&zr(i,n,t)||o===0&&zr(e,i,n)||a===0&&zr(e,t,n))}function zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vr(i){return i>0?1:i<0?-1:0}function xx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&du(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function yx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fu(i,t){let e=new Gl(i.i,i.x,i.y),n=new Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oh(i,t,e,n){let s=new Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kh(t),Bh(n,t);let o=t.length;e.forEach(kh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bh(n,e[l]);let a=ix.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends ke{constructor(t=new si([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_x,_,v=!1,I,S,b,A;m&&(_=m.getSpacedPoints(u),v=!0,d=!1,I=m.computeFrenetFrames(u,!1),S=new D,b=new D,A=new D),d||(g=0,f=0,p=0,x=0);let E=a.extractPoints(c),M=E.shape,T=E.holes;if(!Js.isClockWise(M)){M=M.reverse();for(let W=0,tt=T.length;W<tt;W++){let P=T[W];Js.isClockWise(P)&&(T[W]=P.reverse())}}let N=Js.triangulateShape(M,T),U=M;for(let W=0,tt=T.length;W<tt;W++){let P=T[W];M=M.concat(P)}function k(W,tt,P){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(tt,P)}let O=M.length,Q=N.length;function V(W,tt,P){let Tt,ht,Et,ft=W.x-tt.x,Rt=W.y-tt.y,gt=P.x-W.x,R=P.y-W.y,w=ft*ft+Rt*Rt,z=ft*R-Rt*gt;if(Math.abs(z)>Number.EPSILON){let Z=Math.sqrt(w),nt=Math.sqrt(gt*gt+R*R),J=tt.x-Rt/Z,bt=tt.y+ft/Z,at=P.x-R/nt,Mt=P.y+gt/nt,$t=((at-J)*R-(Mt-bt)*gt)/(ft*R-Rt*gt);Tt=J+ft*$t-W.x,ht=bt+Rt*$t-W.y;let st=Tt*Tt+ht*ht;if(st<=2)return new X(Tt,ht);Et=Math.sqrt(st/2)}else{let Z=!1;ft>Number.EPSILON?gt>Number.EPSILON&&(Z=!0):ft<-Number.EPSILON?gt<-Number.EPSILON&&(Z=!0):Math.sign(Rt)===Math.sign(R)&&(Z=!0),Z?(Tt=-Rt,ht=ft,Et=Math.sqrt(w)):(Tt=ft,ht=Rt,Et=Math.sqrt(w/2))}return new X(Tt/Et,ht/Et)}let dt=[];for(let W=0,tt=U.length,P=tt-1,Tt=W+1;W<tt;W++,P++,Tt++)P===tt&&(P=0),Tt===tt&&(Tt=0),dt[W]=V(U[W],U[P],U[Tt]);let It=[],Nt,Zt=dt.concat();for(let W=0,tt=T.length;W<tt;W++){let P=T[W];Nt=[];for(let Tt=0,ht=P.length,Et=ht-1,ft=Tt+1;Tt<ht;Tt++,Et++,ft++)Et===ht&&(Et=0),ft===ht&&(ft=0),Nt[Tt]=V(P[Tt],P[Et],P[ft]);It.push(Nt),Zt=Zt.concat(Nt)}for(let W=0;W<g;W++){let tt=W/g,P=f*Math.cos(tt*Math.PI/2),Tt=p*Math.sin(tt*Math.PI/2)+x;for(let ht=0,Et=U.length;ht<Et;ht++){let ft=k(U[ht],dt[ht],Tt);$(ft.x,ft.y,-P)}for(let ht=0,Et=T.length;ht<Et;ht++){let ft=T[ht];Nt=It[ht];for(let Rt=0,gt=ft.length;Rt<gt;Rt++){let R=k(ft[Rt],Nt[Rt],Tt);$(R.x,R.y,-P)}}}let he=p+x;for(let W=0;W<O;W++){let tt=d?k(M[W],Zt[W],he):M[W];v?(b.copy(I.normals[0]).multiplyScalar(tt.x),S.copy(I.binormals[0]).multiplyScalar(tt.y),A.copy(_[0]).add(b).add(S),$(A.x,A.y,A.z)):$(tt.x,tt.y,0)}for(let W=1;W<=u;W++)for(let tt=0;tt<O;tt++){let P=d?k(M[tt],Zt[tt],he):M[tt];v?(b.copy(I.normals[W]).multiplyScalar(P.x),S.copy(I.binormals[W]).multiplyScalar(P.y),A.copy(_[W]).add(b).add(S),$(A.x,A.y,A.z)):$(P.x,P.y,h/u*W)}for(let W=g-1;W>=0;W--){let tt=W/g,P=f*Math.cos(tt*Math.PI/2),Tt=p*Math.sin(tt*Math.PI/2)+x;for(let ht=0,Et=U.length;ht<Et;ht++){let ft=k(U[ht],dt[ht],Tt);$(ft.x,ft.y,h+P)}for(let ht=0,Et=T.length;ht<Et;ht++){let ft=T[ht];Nt=It[ht];for(let Rt=0,gt=ft.length;Rt<gt;Rt++){let R=k(ft[Rt],Nt[Rt],Tt);v?$(R.x,R.y+_[u-1].y,_[u-1].x+P):$(R.x,R.y,h+P)}}}j(),rt();function j(){let W=s.length/3;if(d){let tt=0,P=O*tt;for(let Tt=0;Tt<Q;Tt++){let ht=N[Tt];it(ht[2]+P,ht[1]+P,ht[0]+P)}tt=u+g*2,P=O*tt;for(let Tt=0;Tt<Q;Tt++){let ht=N[Tt];it(ht[0]+P,ht[1]+P,ht[2]+P)}}else{for(let tt=0;tt<Q;tt++){let P=N[tt];it(P[2],P[1],P[0])}for(let tt=0;tt<Q;tt++){let P=N[tt];it(P[0]+O*u,P[1]+O*u,P[2]+O*u)}}n.addGroup(W,s.length/3-W,0)}function rt(){let W=s.length/3,tt=0;wt(U,tt),tt+=U.length;for(let P=0,Tt=T.length;P<Tt;P++){let ht=T[P];wt(ht,tt),tt+=ht.length}n.addGroup(W,s.length/3-W,1)}function wt(W,tt){let P=W.length;for(;--P>=0;){let Tt=P,ht=P-1;ht<0&&(ht=W.length-1);for(let Et=0,ft=u+g*2;Et<ft;Et++){let Rt=O*Et,gt=O*(Et+1),R=tt+Tt+Rt,w=tt+ht+Rt,z=tt+ht+gt,Z=tt+Tt+gt;ct(R,w,z,Z)}}}function $(W,tt,P){l.push(W),l.push(tt),l.push(P)}function it(W,tt,P){lt(W),lt(tt),lt(P);let Tt=s.length/3,ht=y.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);vt(ht[0]),vt(ht[1]),vt(ht[2])}function ct(W,tt,P,Tt){lt(W),lt(tt),lt(Tt),lt(tt),lt(P),lt(Tt);let ht=s.length/3,Et=y.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);vt(Et[0]),vt(Et[1]),vt(Et[3]),vt(Et[1]),vt(Et[2]),vt(Et[3])}function lt(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function vt(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,t.options)}},_x={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new X(r,o),new X(a,l),new X(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new X(o,1-l),new X(c,1-h),new X(d,1-p),new X(x,1-m)]:[new X(a,1-l),new X(u,1-h),new X(f,1-p),new X(g,1-m)]}};function Mx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bs=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Wn=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,d=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let S=I/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(S+v,1-_),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=u[m][y+1],v=u[m][y],I=u[m+1][y],S=u[m+1][y+1];(m!==0||o>0)&&f.push(_,v,S),(m!==n-1||l<Math.PI)&&f.push(v,I,S)}this.setIndex(f),this.setAttribute("position",new _e(p,3)),this.setAttribute("normal",new _e(x,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ut=class extends zi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Je=class extends Ut{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new X(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-n;break;case Hc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*n-e;break;case Hc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let I=0;I!==a;++I)r[I]=m*o[u+I]+y*o[c+I]+_*o[l+I]+v*o[h+I];return r}},Xl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},ql=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=gl;var Gi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Zr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Ln{};Yl.prototype.ValueTypeName="color";var $l=class extends Ln{};$l.prototype.ValueTypeName="number";var Zl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},po=class extends Ln{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Zr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Ln{};Kl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},Ex=new Jl,Ql=class{constructor(t){this.manager=t!==void 0?t:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends cn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},mo=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ia=new ue,Hh=new D,zh=new D,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),Ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ia),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vh=new ue,Xs=new D,Pa=new D,jl=class extends go{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new X(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh)}},ar=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},tc=class extends go{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fc="\\[\\]\\.:\\/",bx=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",wx="[^"+fc.replace("\\.","")+"]",Tx=/((?:WC+[\/:])*)/.source.replace("WC",pc),Ax=/(WCOD+)?/.source.replace("WCOD",wx),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Ix=new RegExp("^"+Tx+Ax+Rx+Cx+"$"),Px=["material","materials","bones","map"],ec=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=ec;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Is="apex-circuit",ze={circuit:{name:"\u94FA\u88C5\u73AF\u9053",meta:"2.0 km \xB7 \u6CA5\u9752 \xB7 \u9EC4\u91D1\u5348\u540E",desc:"2 km \u56FD\u9645\u6807\u51C6\u6CA5\u9752\u8D5B\u9053\uFF1A\u4E0A\u5761\u9AD8\u901F\u5F2F\u3001\u91CD\u5239\u53D1\u5361\u5F2F\uFF0CFIA \u8DEF\u80A9\u3001\u8F6E\u80CE\u5899\u4E0E\u5B8C\u6574\u7EF4\u4FEE\u533A\u3002AI \u9A7E\u9A76\u8D85\u8DD1\u3002",points:[[-120,0,0],[200,0,.4],[300,25,1.6],[335,100,3.4],[325,195,5.6],[265,260,7],[180,282,7.6],[100,282,7.4],[80,282,7.2],[44.6,267.4,6.4],[30,232,5.4],[30,150,3.6],[21.8,130.2,3],[2,122,2.8],[-17.8,130.2,2.8],[-26,150,3],[-26,200,4.2],[-43.6,242.4,5.6],[-86,260,6.8],[-200,268,7.4],[-320,268,7.4],[-385,240,6.4],[-405,170,4.6],[-405,90,2.4],[-390,30,1],[-340,0,.2],[-200,0,0]],halfWidth:7,curbWidth:1.2,runoff:12,samples:2048,laps:3,tileLength:8,surface:"asphalt",theme:"meadow",offroadPenalty:1,aiModels:["sport","sport","sport","sport","sport"],defaultCar:"sport"},wasteland:{name:"\u8352\u91CE\u8D8A\u91CE",meta:"1.9 km \xB7 \u7EA2\u571F \xB7 \u5DF4\u54C8\u65E5\u843D",desc:"1.9 km \u7EA2\u5CA9\u571F\u8DEF\uFF1A\u5267\u70C8\u8D77\u4F0F\u3001\u5C71\u810A\u8FDE\u7EED S \u5F2F\uFF0C\u6728\u6869\u94C1\u4E1D\u7F51\u4E0E\u843D\u65E5\u7EA2\u5CA9\u5CE1\u8C37\u3002\u6EDA\u6EDA\u6C99\u5C18\uFF0CAI \u9A7E\u9A76\u8D8A\u91CE\u8F66\u3002",points:[[-200,0,0],[120,0,4],[260,20,8],[340,90,13],[350,180,18],[300,250,22],[230,255,24],[170,215,24],[95,225,25],[40,280,26],[-30,310,26],[-150,300,24],[-220,250,22],[-310,230,20],[-380,170,16],[-390,80,11],[-340,10,6],[-270,0,2]],halfWidth:8,curbWidth:0,runoff:10,samples:2048,laps:3,tileLength:8,surface:"dirt",theme:"wasteland",offroadPenalty:.5,aiModels:["suv","buggy","dakar","suv","buggy"],defaultCar:"suv"},forest:{name:"\u68EE\u6797\u788E\u77F3",meta:"1.7 km \xB7 \u788E\u77F3 \xB7 \u5317\u6B27\u6668\u96FE",desc:"1.7 km \u6797\u9053\u788E\u77F3\u8D5B\u6BB5\uFF1A\u5BC6\u96C6\u6280\u672F\u5F2F\u4E0E\u53D1\u5361\u5F2F\uFF0C\u8DEF\u4FA7\u5DE8\u77F3\u4E0E\u5C42\u53E0\u9488\u53F6\u6797\u73AF\u7ED5\u3002\u6E05\u51B7\u6668\u96FE\uFF0CAI \u9A7E\u9A76\u8D8A\u91CE\u8F66\u3002",points:[[110,0,.4],[200,0,.3],[230,8,.5],[252,30,1.1],[260,60,2],[260,130,4.1],[256.2,149.1,4.7],[245.4,165.4,5.3],[202.9,207.8,6.8],[191.3,228,7.4],[191.3,251.2,8.1],[202.9,271.4,8.7],[238.3,306.8,9.7],[249.9,326.9,10.3],[249.9,350.2,11],[238.3,370.4,11.7],[188.8,419.9,13.4],[169.3,432.9,13.8],[146.4,437.5,14],[45,437.5,13.8],[10,428.1,13.3],[-15.7,402.5,12.4],[-25,367.5,11.3],[-25,297.5,9.1],[-31.7,272.5,8.3],[-50,254.2,7.7],[-75,247.5,7.4],[-225,247.5,7.4],[-250,240.8,7.3],[-268.3,222.5,6.8],[-275,197.5,6.1],[-275,45,1.4],[-269,22.5,.6],[-252.5,6,.1],[-230,0,0]],halfWidth:5.5,curbWidth:0,runoff:5,samples:2048,laps:3,tileLength:8,surface:"gravel",theme:"forest",offroadPenalty:.5,aiModels:["dakar","suv","buggy","dakar","suv"],defaultCar:"dakar"}},mc={asphalt:{name:"\u6CA5\u9752",aLat:1,grip:1,drag:0,dust:0},dirt:{name:"\u571F\u8DEF",aLat:.85,grip:.8,drag:.6,dust:1},gravel:{name:"\u788E\u77F3",aLat:.8,grip:.75,drag:.5,dust:.7}},pu={meadow:{ground:"grass",hills:24,trees:"broadleaf",treeCount:1500,scrub:0,rocks:0,sky:{zenith:[.05,.19,.58],mid:[.18,.43,.82],horizon:[.96,.8,.62],horizonGain:1,sun:[1,.88,.66],ground:[.16,.18,.13],overcast:0,disk:30,cloudCover:.53,cloudDensity:.86,cloudWarm:[1.14,1.02,.88],cloudShadow:[.22,.33,.5]},sunDir:[-.66,.37,.65],sunColor:[1,.91,.76],sunIntensity:4,hemiSky:8171762,hemiGround:4866868,hemiIntensity:.94,envIntensity:.92,fogColor:[.66,.75,.86],fogDensity:44e-5,exposure:1.04,nearHill:3887664,farMountain:4544623,peakColor:13950440,grade:{contrast:1.04,saturation:1.05,shadowTint:[.95,.98,1.03],highlightTint:[1.04,1.01,.96],sunGlare:.22}},wasteland:{ground:"dry",hills:42,trees:"scrub",treeCount:720,scrub:1,rocks:260,sky:{zenith:[.11,.16,.36],mid:[.44,.28,.36],horizon:[1.18,.58,.28],horizonGain:1,sun:[1,.7,.38],ground:[.28,.19,.12],overcast:0,disk:24,cloudCover:.52,cloudDensity:.78,cloudWarm:[1.2,.66,.34],cloudShadow:[.26,.2,.3]},sunDir:[-.7,.26,.66],sunColor:[1,.72,.44],sunIntensity:3.6,hemiSky:14461060,hemiGround:6966326,hemiIntensity:1.06,envIntensity:.92,fogColor:[.84,.58,.42],fogDensity:54e-5,exposure:1.08,nearHill:8740928,farMountain:6834237,peakColor:12748378,grade:{contrast:1.04,saturation:1.01,shadowTint:[.96,.97,1.03],highlightTint:[1.05,1,.93],sunGlare:.28}},forest:{ground:"moss",hills:32,trees:"pine",treeCount:3200,scrub:0,rocks:280,sky:{zenith:[.2,.3,.4],mid:[.44,.53,.6],horizon:[.76,.82,.84],horizonGain:1,sun:[1,.94,.8],ground:[.09,.12,.08],overcast:.44,disk:12,cloudCover:.7,cloudDensity:.82,cloudWarm:[.94,.94,.9],cloudShadow:[.32,.39,.45]},sunDir:[-.52,.44,.73],sunColor:[.96,.94,.87],sunIntensity:2.7,hemiSky:8165288,hemiGround:2239775,hemiIntensity:.95,envIntensity:.95,fogColor:[.62,.7,.73],fogDensity:.00105,exposure:1.02,nearHill:2308648,farMountain:3360850,peakColor:7506066,grade:{contrast:1.07,saturation:.98,shadowTint:[.92,.99,1.03],highlightTint:[1.03,1.02,.97],sunGlare:.16}}},Ie={wheelBase:2.84,halfWidth:.98,halfLength:2.3,vMax:80,accel:8.6,accelFalloff:.9,brake:26,reverseMax:12,coast:1,coastV:.012,steerMaxLow:.55,steerMaxHigh:.1,steerHighSpeed:70,steerIn:9,steerOut:13,aLatMax:14.5,gripLat:9.5,gripHandbrake:1.7,wallRestitution:.35,grass:{grip:.42,aLat:.5,accel:.45,drag:1.2,dragV:.008},nitro:{accel:1.4,vMax:1.13,drain:.28,chargeDrift:.22,chargeSlip:.1,start:.35},gears:[3.2,2.2,1.65,1.3,1.08,.9],finalDrive:3.9,wheelR:.33,rpmIdle:950,rpmMax:7800,shiftUp:7400,shiftDown:3100},mn={aLat:12.5,brake:20,lookNear:7,lookSpeed:.32,lookFar:42,steerGain:2.6,avoidDist:18,avoidSide:3.6,liftDist:12,stuckTime:2.5},hn={rookie:{name:"\u65B0\u624B",desc:"AI \u8F83\u6162\u3001\u8FC7\u5F2F\u4FDD\u5B88\uFF0C\u9002\u5408\u5148\u719F\u6089\u8D5B\u9053",speed:.84,aLat:.8,rubber:.06},normal:{name:"\u666E\u901A",desc:"\u5BF9\u624B\u6709\u7ADE\u4E89\u529B\uFF0C\u9700\u8981\u5E72\u51C0\u7684\u8D70\u7EBF\u548C\u6070\u5230\u597D\u5904\u7684\u6C2E\u6C14",speed:.92,aLat:.9,rubber:.035},pro:{name:"\u804C\u4E1A",desc:"AI \u8D34\u8FD1\u6781\u9650\uFF0C\u4E00\u4E2A\u5931\u8BEF\u5C31\u4F1A\u88AB\u7529\u5F00",speed:.985,aLat:.98,rubber:.02}},mu="\u4F60",gc=13111342,xc=[{name:"K. \u5C71\u672C",color:1462978,skill:.99},{name:"L. \u83AB\u7F57",color:15248392,skill:.97},{name:"A. \u8BFA\u74E6\u514B",color:15659510,skill:.955},{name:"J. \u5361\u74E6\u7565",color:818248,skill:.94},{name:"M. \u675C\u5170",color:15623697,skill:.925}],Fe={sport:{name:"\u8DD1\u8F66",short:"\u8DD1\u8F66",tag:"\u4E2D\u7F6E\u8D85\u8DD1 \xB7 GT",desc:"\u6E05\u6F06\u6D82\u88C5\u7684\u4E2D\u7F6E\u5F15\u64CE\u8D85\u8DD1\uFF1A\u9CA8\u9C7C\u9F3B\u7A7A\u529B\u5957\u4EF6\u3001\u7ACB\u4F53\u953B\u9020\u8F6E\u6BC2\u3001\u4F4E\u8DB4\u7A33\u5065\uFF0C\u94FA\u88C5\u8D5B\u9053\u6807\u6746\u3002",wheelR:.33,halfWidth:.98,circles:[{z:-1.15,r:1.02},{z:1.15,r:1.02}],rearWheels:{z:-1.45,x:.86},exhaust:[{x:-.3,y:.37,z:-2.45},{x:.3,y:.37,z:-2.45}],cam:{back:5.5,backK:1.3,up:1.8,upK:.3,look:7,lookK:10,orbitR:7.4,orbitH:1.85,hood:{fwd:.55,up:1.02,lookY:.55,fov:70},roof:{fwd:-.2,up:1.46,lookY:.25,fov:66}}},toy:{name:"\u73A9\u5177\u5766\u514B",short:"\u73A9\u5177\u5766\u514B",tag:"\u624B\u4F5C\u5FAE\u7F29 \xB7 \u8DA3\u5473",desc:"\u7CBE\u4FEE\u624B\u5DE5\u62FC\u88C5\u6A61\u76AE\u7B4B\u5C0F\u5766\u514B\uFF1A\u8584\u8377\u7EFF\u5370\u82B1\u6CE1\u6CAB\u677F\u3001\u74E6\u695E\u7EB8\u70AE\u5854\u3001\u6CE8\u5851\u8F6E\u4E0E\u4E73\u80F6\u5C65\u5E26\uFF0C\u5999\u8DA3\u6A2A\u751F\u3002",wheelR:.25,halfWidth:1.3,circles:[{z:-.5,r:1.15},{z:.5,r:1.15}],rearWheels:{z:-.44,x:1.21},exhaust:[{x:0,y:.32,z:-.9}],cam:{back:4.4,backK:1,up:1.6,upK:.25,look:5.5,lookK:8,orbitR:5.2,orbitH:1.65,hood:{fwd:.3,up:1.3,lookY:.45,fov:68},roof:{fwd:-.06,up:1.68,lookY:.25,fov:64}}},suv:{name:"\u62C9\u529B\u76AE\u5361",short:"\u62C9\u529B\u76AE\u5361",tag:"\u5DF4\u54C8 4\xD74 \xB7 \u8D8A\u91CE",desc:"\u7ADE\u6280\u5DF4\u54C8\u76AE\u5361\uFF1A\u9632\u6EDA\u67B6\u659C\u7F6E\u53CC\u5907\u80CE\u3001\u5BBD\u4F53\u8F6E\u7709\u3001LED \u5C04\u706F\u6392\u4E0E\u5E95\u76D8\u62A4\u677F\uFF0C\u571F\u8DEF\u6781\u7A33\u3002",offroad:!0,wheelR:.42,halfWidth:1.18,circles:[{z:-1.35,r:1.1},{z:1.35,r:1.1}],rearWheels:{z:-1.5,x:.95},exhaust:[{x:.5,y:.5,z:-2.2}],cam:{back:6.3,backK:1.4,up:2.25,upK:.3,look:7.5,lookK:10,orbitR:8.2,orbitH:2.35,hood:{fwd:1,up:1.5,lookY:.6,fov:70},roof:{fwd:-.3,up:2.1,lookY:.3,fov:66}}},buggy:{name:"\u8D8A\u91CE Buggy",short:"Buggy",tag:"\u7BA1\u67B6\u6218\u8F66 \xB7 \u8D8A\u91CE",desc:"\u5168\u5916\u9732\u94A2\u7BA1\u9632\u6EDA\u67B6\u6C99\u6F20\u6218\u8F66\uFF1A\u53CC\u53C9\u81C2\u7EDE\u7259\u51CF\u9707\u3001\u6DA1\u8F6E\u5F15\u64CE\u5C3E\u8231\u4E0E\u9632\u8131\u5708\u5927\u80CE\uFF0C\u8F7B\u76C8\u7280\u5229\u3002",offroad:!0,wheelR:.45,halfWidth:1.22,circles:[{z:-1.3,r:1.1},{z:1.3,r:1.1}],rearWheels:{z:-1.35,x:1},exhaust:[{x:.2,y:.75,z:-2}],cam:{back:6.1,backK:1.4,up:2.25,upK:.3,look:7.5,lookK:10,orbitR:7.9,orbitH:2.3,hood:{fwd:.5,up:1.35,lookY:.6,fov:70},roof:{fwd:-.3,up:2,lookY:.3,fov:66}}},dakar:{name:"\u8FBE\u5580\u5C14\u8D5B\u8F66",short:"\u8FBE\u5580\u5C14",tag:"\u62C9\u529B T1+ \xB7 \u8D8A\u91CE",desc:"\u4F4E\u77EE\u5BBD\u4F53\u957F\u8DDD\u79BB\u8FBE\u5580\u5C14\u62C9\u529B\u8D5B\u8F66\uFF1A\u4E00\u4F53\u6D41\u7EBF\u5EA7\u8231\u3001\u8F66\u9876\u8FDB\u6C14\u6597\u3001\u957F\u884C\u7A0B\u907F\u9707\u4E0E\u7ADE\u6280\u5C3E\u7FFC\u3002",offroad:!0,wheelR:.45,halfWidth:1.18,circles:[{z:-1.4,r:1.08},{z:1.4,r:1.08}],rearWheels:{z:-1.5,x:.98},exhaust:[{x:-.35,y:.62,z:-2.45},{x:.35,y:.62,z:-2.45}],cam:{back:6.1,backK:1.3,up:2.05,upK:.3,look:7.2,lookK:10,orbitR:8,orbitH:2.2,hood:{fwd:.8,up:1.35,lookY:.6,fov:70},roof:{fwd:-.4,up:1.9,lookY:.3,fov:66}}}},lr={color:10410148,deckW:2.3,deckL:1.65,deckT:.06,hullW:2.24,hullL:1.58,hullH:.3,clearance:.33,wheelR:.25,wheelW:.13,wheelX:1.21,wheelZ:.44,outerR:.21,outerW:.12,outerX:1.13,outerZ:.7,bandW:.03,bandT:.01,axleR:.025,blockW:.1,blockH:.06,blockL:.36,blockX:.92,blockZ:[-.58,-.18,.22],turretW:.78,turretD:.6,turretH:.62,turretZ:-.06,wall:.03,barrelR:.03,barrelLen:1.81,barrelTip:[0,.78,1.12],barrelPitch:-.28,swabR:.011,swabLen:.28,headR:.038},Xi={low:{name:"\u4F4E",pixelRatio:1,shadow:1024,samples:0,bloom:!1,trees:.35,aniso:2},medium:{name:"\u4E2D",pixelRatio:1.25,shadow:2048,samples:2,bloom:!0,trees:.6,aniso:4},high:{name:"\u9AD8",pixelRatio:1.5,shadow:2048,samples:4,bloom:!0,trees:1,aniso:8},ultra:{name:"\u6781\u81F4",pixelRatio:2,shadow:4096,samples:4,bloom:!0,trees:1,aniso:16}},cr={chase:"\u8FFD\u5C3E",hood:"\u5F15\u64CE\u76D6",roof:"\u8F66\u9876"},yc={quality:"high",camera:"chase",car:"sport",event:"circuit",carByEvent:{circuit:"sport",wasteland:"suv",forest:"dakar"},master:.8,sfx:1,autoQuality:!0};var le=Math.PI*2,_t=(i,t,e)=>i<t?t:i>e?e:i,De=(i,t,e)=>i+(t-i)*e,Be=(i,t,e)=>{let n=_t((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ps=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function oi(i){return i=(i+Math.PI)%le,i<0&&(i+=le),i-Math.PI}function rn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function on(i,t=2){if(!(i>=0)||!isFinite(i))return"--:--.--";let e=Math.floor(i/60),n=i-e*60;return`${e}:${n.toFixed(t).padStart(t+3,"0")}`}function Eo(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function bi(i,t,e=0,n=0){let s=Math.floor(i),r=Math.floor(t),o=i-s,a=t-r,l=o*o*(3-2*o),c=a*a*(3-2*a),u=s,h=s+1,d=r,f=r+1;e&&(u=(u%e+e)%e,h=(h%e+e)%e),n&&(d=(d%n+n)%n,f=(f%n+n)%n);let p=Eo(u,d),x=Eo(h,d),g=Eo(u,f),m=Eo(h,f);return De(De(p,x,l),De(g,m,l),c)}function Xe(i,t,e=4,n=0,s=0){let r=0,o=.5,a=1,l=0;for(let c=0;c<e;c++)r+=bi(i*a,t*a,n?n*a:0,s?s*a:0)*o,l+=o,o*=.5,a*=2;return r/l}function Ro(i,t,e=4,n=0,s=0){let r=0,o=.5,a=1,l=0,c=1;for(let u=0;u<e;u++){let h=bi(i*a,t*a,n?n*a:0,s?s*a:0);h=1-Math.abs(h*2-1),h=h*h*c,c=_t(h*1.8,.15,1),r+=h*o,l+=o,o*=.5,a*=2.05}return r/l}function fe(i){let t=0,e=0,n=!1;for(let d of i)t+=d.attributes.position.count,e+=d.index?d.index.count:d.attributes.position.count,d.attributes.color&&(n=!0);let s=new Float32Array(t*3),r=new Float32Array(t*2),o=new Float32Array(t*3),a=n?new Float32Array(t*3):null,l=t>65535?new Uint32Array(e):new Uint16Array(e),c=0,u=0;for(let d of i){let f=d.attributes.position.count;if(s.set(d.attributes.position.array,c*3),d.attributes.uv&&r.set(d.attributes.uv.array,c*2),d.attributes.normal&&o.set(d.attributes.normal.array,c*3),n&&(d.attributes.color?a.set(d.attributes.color.array,c*3):a.fill(1,c*3,(c+f)*3)),d.index){let p=d.index.array;for(let x=0;x<p.length;x++)l[u+x]=p[x]+c;u+=p.length}else{for(let p=0;p<f;p++)l[u+p]=c+p;u+=f}c+=f}let h=new ke;return h.setAttribute("position",new de(s,3)),h.setAttribute("uv",new de(r,2)),h.setAttribute("normal",new de(o,3)),n&&h.setAttribute("color",new de(a,3)),h.setIndex(new de(l,1)),h}function Ee(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function be(i,{srgb:t=!1,aniso:e=4,clampU:n=!1,clampV:s=!1}={}){let r=new lo(i);return r.wrapS=n?kn:ki,r.wrapT=s?kn:ki,r.colorSpace=t?en:On,r.anisotropy=e,r.needsUpdate=!0,r}function gu(i=4){let e=Ee(512,512),n=e.getContext("2d"),s=Ee(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=rn(17);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=Xe(p*6,d*6,3,6,6),g=bi(p*48,d*48,48,48),m=bi(p*128,d*128,128,128),y=u(),_=66+(x-.5)*18+(g-.5)*14+(m-.5)*12+(y-.5)*20;y>.94?_+=16:y<.06&&(_-=12);let v=Math.exp(-((p-.5)**2)/(2*.22**2)),I=Math.exp(-((p-.36)**2)/(2*.075**2)),S=Math.exp(-((p-.64)**2)/(2*.075**2)),b=Math.min(1,v*.35+(I+S)*.38)*(.65+.35*x);_*=1-b*.2;let A=Math.exp(-((p-.5)**2)/(2*.004**2));_*=1-A*.14;let E=_,M=_+1,T=_+3.5,L=.91-b*.12+(m-.5)*.07+(y-.5)*.04,N=Math.min(p,1-p);if(N>.012&&N<.032){let O=_t(.68+.32*g-(y<.18?.25:0),.35,1),Q=Be(.012,.015,N)*(1-Be(.029,.032,N));E=De(E,224*O,Q),M=De(M,222*O,Q),T=De(T,215*O,Q),L=De(L,.74,Q)}else N<=.012&&(E*=.82,M*=.82,T*=.8,L=.95);let U=(h*512+f)*4;a[U]=_t(E,0,255),a[U+1]=_t(M,0,255),a[U+2]=_t(T,0,255),a[U+3]=255;let k=_t(L,.65,.98)*255;c[U]=k,c[U+1]=k,c[U+2]=k,c[U+3]=255}}n.putImageData(o,0,0),r.putImageData(l,0,0),n.strokeStyle="rgba(22, 24, 28, 0.38)",n.lineWidth=1.4;for(let h=0;h<5;h++){let d=(.15+u()*.7)*512,f=u()*512;n.beginPath(),n.moveTo(d,f);for(let p=0;p<8;p++)d+=(u()-.5)*32,f+=10+u()*24,n.lineTo(d,f);n.stroke()}return{map:be(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:be(s,{aniso:i,clampU:!0})}}function ai(i=256,t=1.5,e=20,n=0){let s=new Uint8Array(i*i*4),r=new Float32Array(i*i);for(let a=0;a<i;a++)for(let l=0;l<i;l++)r[a*i+l]=Xe(l/i*e+n,a/i*e+n*.37,3,e,e);for(let a=0;a<i;a++){let l=(a-1+i)%i,c=(a+1)%i;for(let u=0;u<i;u++){let h=(u-1+i)%i,d=(u+1)%i,f=(r[a*i+d]-r[a*i+h])*t,p=(r[c*i+u]-r[l*i+u])*t,x=Math.hypot(f,p,1),g=(a*i+u)*4;s[g]=(-f/x*.5+.5)*255,s[g+1]=(-p/x*.5+.5)*255,s[g+2]=(1/x*.5+.5)*255,s[g+3]=255}}let o=new tr(s,i,i);return o.wrapS=o.wrapT=ki,o.needsUpdate=!0,o}function xu(i=4,t="grass"){let n=Ee(512,512),s=n.getContext("2d"),r=s.createImageData(512,512),o=r.data,a=rn(t==="dry"?41:t==="moss"?59:31),l={grass:{base:[56,84,38],varn:[26,36,16],speck:[22,32,14],dry:[112,102,56],soil:[64,58,38]},dry:{base:[134,96,56],varn:[42,30,18],speck:[28,22,14],dry:[168,126,78],soil:[104,68,42]},moss:{base:[42,60,34],varn:[22,28,16],speck:[18,22,12],dry:[76,62,38],soil:[34,42,26]}}[t]||{base:[56,84,38],varn:[26,36,16],speck:[22,32,14],dry:[112,102,56],soil:[64,58,38]};for(let c=0;c<512;c++){let u=c/512;for(let h=0;h<512;h++){let d=h/512,f=Xe(d*5,u*5,3,5,5),p=bi(d*96,u*96,96,96),x=Be(.56,.74,Xe(d*3+7,u*3+3,3,3,3)),g=Be(.68,.84,Xe(d*4+13,u*4+19,2,4,4)),m=(a()-.5)*14,y=(c*512+h)*4;for(let _=0;_<3;_++){let v=l.base[_]+(f-.5)*l.varn[_]+(p-.5)*l.speck[_]+m;v=De(v,l.dry[_]+m*.6,x*.72),v=De(v,l.soil[_]+m*.5,g*.45),o[y+_]=_t(v,0,255)}o[y+3]=255}}return s.putImageData(r,0,0),be(n,{srgb:!0,aniso:i})}function yu(i=4,t="dry"){let n=Ee(256,256),s=n.getContext("2d"),r=s.createImageData(256,256),o=r.data,a=rn(83),l=t==="dry",c=l?[128,82,54]:t==="moss"?[68,74,70]:[96,98,94],u=l?[168,114,72]:t==="moss"?[50,56,52]:[76,78,76];for(let h=0;h<256;h++){let d=h/256;for(let f=0;f<256;f++){let p=f/256,x=Xe(p*4,d*4,3,4,4)*.16,g=Math.sin((d+x)*le*7)*.5+.5,m=Ro(p*8,d*8,3,8,8),y=(a()-.5)*18,_=(h*256+f)*4;for(let v=0;v<3;v++){let I=De(c[v],u[v],g*.65)*(.72+m*.42)+y;o[_+v]=_t(I,0,255)}o[_+3]=255}}return s.putImageData(r,0,0),be(n,{srgb:!0,aniso:i})}function vu(i=4){let e=Ee(512,512),n=e.getContext("2d"),s=Ee(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=rn(11);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=Xe(p*6,d*6,3,6,6),g=bi(p*56,d*56,56,56),m=u(),y=148+(x-.5)*32+(g-.5)*18+(m-.5)*20,_=112+(x-.5)*24+(g-.5)*14+(m-.5)*16,v=74+(x-.5)*16+(g-.5)*10+(m-.5)*12;m>.94?(y+=26,_+=20,v+=14):m<.05&&(y-=24,_-=18,v-=12);let I=Math.exp(-((p-.36)**2)/(2*.06**2))+Math.exp(-((p-.64)**2)/(2*.06**2)),S=Math.min(1,I)*(.65+.35*x);y*=1-S*.17,_*=1-S*.19,v*=1-S*.21;let b=Be(.35,.5,Math.abs(p-.5));y=De(y,144+(x-.5)*24,b*.72),_=De(_,104+(x-.5)*18,b*.72),v=De(v,64+(x-.5)*12,b*.72);let A=.95-S*.09+(g-.5)*.05,E=(h*512+f)*4;a[E]=_t(y,0,255),a[E+1]=_t(_,0,255),a[E+2]=_t(v,0,255),a[E+3]=255;let M=_t(A,.78,.98)*255;c[E]=M,c[E+1]=M,c[E+2]=M,c[E+3]=255}}return n.putImageData(o,0,0),r.putImageData(l,0,0),{map:be(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:be(s,{aniso:i,clampU:!0})}}function _u(i=4){let e=Ee(512,512),n=e.getContext("2d"),s=Ee(512,512),r=s.getContext("2d"),o=n.createImageData(512,512),a=o.data,l=r.createImageData(512,512),c=l.data,u=rn(23);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let p=f/512,x=Xe(p*5,d*5,3,5,5),g=bi(p*64,d*64,64,64),m=u(),y=104+(x-.5)*24+(g-.5)*18+(m-.5)*42,_=104+(x-.5)*22+(g-.5)*18+(m-.5)*40,v=100+(x-.5)*20+(g-.5)*16+(m-.5)*38;m>.91?(y+=34,_+=34,v+=32):m<.08&&(y-=32,_-=32,v-=30);let I=Math.exp(-((p-.37)**2)/(2*.065**2))+Math.exp(-((p-.63)**2)/(2*.065**2)),S=Math.min(1,I)*(.65+.35*x);y*=1-S*.18,_*=1-S*.18,v*=1-S*.16;let b=Be(.62,.8,Xe(p*4+3,d*4+9,2,4,4))*S,A=Be(.34,.5,Math.abs(p-.5));y=De(y,64,A*.78),_=De(_,66,A*.78),v=De(v,48,A*.78);let E=_t(.9-S*.12-b*.28,.42,.96),M=(h*512+f)*4;a[M]=_t(y,0,255),a[M+1]=_t(_,0,255),a[M+2]=_t(v,0,255),a[M+3]=255;let T=E*255;c[M]=T,c[M+1]=T,c[M+2]=T,c[M+3]=255}}return n.putImageData(o,0,0),r.putImageData(l,0,0),{map:be(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:be(s,{aniso:i,clampU:!0})}}function Mu(i="dirt",t=4){let s=Ee(128,256),r=s.getContext("2d"),o=r.createImageData(128,256),a=o.data,l=rn(i==="gravel"?73:71),c=i==="gravel"?[82,82,74]:[138,96,58];for(let u=0;u<256;u++){let h=u/256;for(let d=0;d<128;d++){let f=d/128,p=Xe(f*4,h*12,3,4,12),x=(l()-.5)*28,g=1-Be(.12,.94,f+(p-.5)*.32),m=(u*128+d)*4;a[m]=_t(c[0]+x,0,255),a[m+1]=_t(c[1]+x*.85,0,255),a[m+2]=_t(c[2]+x*.7,0,255),a[m+3]=_t(g*255,0,255)}}return r.putImageData(o,0,0),be(s,{srgb:!0,aniso:t,clampU:!0})}function Co(i){let t=new Set,e=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose&&s.dispose(),s.geometry&&t.add(s.geometry);let r=s.material;if(r)for(let o of Array.isArray(r)?r:[r]){e.add(o);for(let a in o){let l=o[a];l&&l.isTexture&&n.add(l)}}});for(let s of n)s.dispose();for(let s of e)s.dispose();for(let s of t)s.dispose()}function Su(i=4){let n=Ee(64,256),s=n.getContext("2d"),r=s.createImageData(64,256),o=r.data,a=rn(55);for(let l=0;l<256;l++){let c=l<128,u=Math.min(l,Math.abs(l-256/2),255-l)<3;for(let h=0;h<64;h++){let d=h/64,f=bi(h*.25,l*.25)-.5,p=Be(.52,.82,Xe(d*4,l/256*8,2,4,8))*(1-d)*.35,x=(a()-.5)*14,g,m,y;d>.88?(g=104+x,m=108+x,y=104+x):c?(g=198+f*24+x,m=28+f*10+x*.4,y=36+f*10+x*.4):(g=232+f*20+x,m=230+f*20+x,y=224+f*18+x),u&&(g*=.45,m*=.45,y*=.45),g*=1-p,m*=1-p,y*=1-p;let _=(l*64+h)*4;o[_]=_t(g,0,255),o[_+1]=_t(m,0,255),o[_+2]=_t(y,0,255),o[_+3]=255}}return s.putImageData(r,0,0),be(n,{srgb:!0,aniso:i,clampU:!0})}function un(i,{w:t=1024,h:e=256,bg:n="#101520",fg:s="#ffffff",accent:r="#e61e32",sub:o="",font:a=900}={}){let l=Ee(t,e),c=l.getContext("2d"),u=c.createLinearGradient(0,0,t,e);u.addColorStop(0,n),u.addColorStop(1,"#090b0f"),c.fillStyle=u,c.fillRect(0,0,t,e),c.save(),c.fillStyle="rgba(255,255,255,0.035)";for(let h=-e;h<t+e;h+=44)c.beginPath(),c.moveTo(h,0),c.lineTo(h+18,0),c.lineTo(h-e*.35+18,e),c.lineTo(h-e*.35,e),c.closePath(),c.fill();return c.restore(),c.fillStyle=r,c.beginPath(),c.moveTo(0,0),c.lineTo(t*.055,0),c.lineTo(t*.025,e),c.lineTo(0,e),c.closePath(),c.fill(),c.fillRect(0,e-Math.max(8,e*.055),t,Math.max(8,e*.055)),c.fillStyle="rgba(255,255,255,0.14)",c.beginPath(),c.moveTo(t*.92,0),c.lineTo(t*.945,0),c.lineTo(t*.915,e),c.lineTo(t*.89,e),c.closePath(),c.fill(),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle",c.font=`italic ${a} ${Math.round(e*.42)}px "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,c.fillText(i,t/2,o?e*.41:e*.48),o&&(c.font=`700 ${Math.round(e*.14)}px "Helvetica Neue", "PingFang SC", sans-serif`,c.fillStyle="rgba(255,255,255,0.72)",c.fillText(o,t/2,e*.76)),be(l,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function Io(i){let t=Ee(256,256),e=t.getContext("2d");return e.fillStyle="#f4f4f0",e.fillRect(0,0,256,256),e.strokeStyle="#181a1f",e.lineWidth=14,e.strokeRect(10,10,236,236),e.fillStyle="#e01e32",e.fillRect(17,17,222,30),e.fillStyle="#111318",e.font='italic 900 112px "Helvetica Neue", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),124,152),be(t,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function hr(i=1){let t=Ee(512,160),e=t.getContext("2d");e.fillStyle="#14171d",e.fillRect(0,0,512,160),e.fillStyle="#f2f3f5";let n=128;for(let s=0;s<4;s++){let r=s*n+18;e.beginPath(),i>0?(e.moveTo(r,14),e.lineTo(r+52,14),e.lineTo(r+96,80),e.lineTo(r+52,146),e.lineTo(r,146),e.lineTo(r+44,80)):(e.moveTo(r+96,14),e.lineTo(r+44,14),e.lineTo(r,80),e.lineTo(r+44,146),e.lineTo(r+96,146),e.lineTo(r+52,80)),e.closePath(),e.fill()}return e.fillStyle="#e61e32",e.fillRect(0,0,512,10),e.fillRect(0,150,512,10),be(t,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function Eu(){let e=Ee(512,256),n=e.getContext("2d");n.fillStyle="#252932",n.fillRect(0,0,512,256);let s=rn(99),r=["#dde2ea","#c82034","#1d5bc4","#e8b01a","#1e8a4c","#e86820","#2e3440","#54647a","#f2f2f2","#82b6e6"],o=["#e6be9a","#c99772","#f0cfb2","#8d5b3e","#26262a","#d82032"];for(let a=0;a<12;a++){let l=14+a*20;n.fillStyle=a%2?"#2e333e":"#252932",n.fillRect(0,l-6,512,18),n.fillStyle="rgba(0,0,0,0.28)",n.fillRect(0,l+9,512,3);for(let c=6;c<512;c+=10){if(s()<.22)continue;let u=c+(s()-.5)*3;n.fillStyle=r[Math.floor(s()*r.length)],n.fillRect(u-3.2,l-1,6.4,8),n.fillStyle=o[Math.floor(s()*o.length)],n.beginPath(),n.arc(u,l-4,2.4,0,le),n.fill()}}return be(e,{srgb:!0,aniso:4})}var bo=null;function Po(){if(bo)return bo;let i=256,t=Ee(i,i),e=t.getContext("2d"),n=i/2,s=i/2;e.fillStyle="#6d7178",e.fillRect(0,0,i,i);for(let r=46;r<124;r+=3)e.strokeStyle=r%6===0?"rgba(220,225,235,0.25)":"rgba(30,32,38,0.22)",e.lineWidth=1.5,e.beginPath(),e.arc(n,s,r,0,le),e.stroke();e.fillStyle="#24272d",e.beginPath(),e.arc(n,s,46,0,le),e.fill(),e.fillStyle="#181a1e";for(let r=0;r<12;r++){let o=r/12*le;for(let a=0;a<3;a++){let l=o+a*.08,c=66+a*20;e.beginPath(),e.arc(n+Math.cos(l)*c,s+Math.sin(l)*c,3.2,0,le),e.fill()}}return bo=be(t,{srgb:!0,aniso:4,clampU:!0,clampV:!0}),bo}var wo=null;function bu(){if(wo)return wo;let i=128,t=Ee(i,i),e=t.getContext("2d"),n=e.createImageData(i,i),s=n.data;for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i*2-1,l=r/i*2-1,c=Math.hypot(a,l),u=Xe(a*2.4+4.1,l*2.4+2.7,4),h=Xe(a*5.2+9.3,l*5.2+1.1,3),d=Be(.96,.14,c+(u-.5)*.55),f=_t(d*(.62+.55*h),0,1),p=_t(.76-l*.22+(h-.5)*.28,.45,1),x=(r*i+o)*4;s[x]=s[x+1]=s[x+2]=Math.round(p*255),s[x+3]=Math.round(f*255)}return e.putImageData(n,0,0),wo=be(t,{srgb:!1,aniso:1,clampU:!0,clampV:!0}),wo}var To=null;function Lx(){if(To)return To;let i=256,t=256,e=Ee(i,t),n=e.getContext("2d"),s=n.createImageData(i,t),r=s.data;for(let o=0;o<t;o++){let a=o/t*2-1;for(let l=0;l<i;l++){let c=l/i*2-1,u=Math.max(Math.abs(c)-.52,0),h=Math.max(Math.abs(a)-.62,0),d=Math.hypot(u,h),f=Be(.46,0,d),p=Math.abs(c)-.56,x=Math.abs(a)-.56,g=Math.exp(-(p*p*18+x*x*16))*.45,m=_t(f*.88+g,0,.94),y=(o*i+l)*4;r[y]=4,r[y+1]=6,r[y+2]=10,r[y+3]=Math.round(m*255)}}return n.putImageData(s,0,0),To=be(e,{srgb:!0,aniso:2,clampU:!0,clampV:!0}),To}var Ao=null;function wi(i,t,e=.86){Ao||(Ao=new vs({map:Lx(),transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));let n=new Ne(i,t);n.rotateX(-Math.PI/2);let s=e===.86?Ao:Ao.clone();e!==.86&&(s.opacity=e);let r=new ot(n,s);return r.position.y=.018,r.renderOrder=1,r}function Ls({radius:i=.33,width:t=.26,rimRatio:e=.68,offroad:n=!1}={}){let s=i,r=t*.5,o=s*e,a=n?s-.028:s,l=[new X(o-.008,-r*.9),new X(o+(a-o)*.35,-r*1.02),new X(a-.022,-r*.98),new X(a,-r*.78),new X(a,r*.78),new X(a-.022,r*.98),new X(o+(a-o)*.35,r*1.02),new X(o-.008,r*.9)],c=[new zn(l,32).rotateZ(-Math.PI/2)];if(n)for(let N=0;N<18;N++){let U=N/18*le,k=(N%2===0?1:-1)*r*.26,O=new Ht(t*.44,.052,.095);O.translate(k,s-.02,0),O.rotateX(U),c.push(O);let Q=new Ht(t*.36,.048,.085);Q.translate(-k,s-.02,0),Q.rotateX(U+le/36),c.push(Q);for(let V of[-1,1]){let dt=new Ht(.045,.065,.055);dt.translate(V*(r*.94),s-.055,0),dt.rotateX(U+(V>0?0:.14)),c.push(dt)}}let u=fe(c),h=[new X(o*.86,-r*.82),new X(o,-r*.82),new X(o+.006,-r*.88),new X(o+.006,r*.88),new X(o,r*.92),new X(o*.9,r*.92),new X(o*.87,r*.56),new X(o*.85,-r*.72)],d=[new zn(h,28).rotateZ(-Math.PI/2)];if(n)for(let L=0;L<12;L++){let N=L/12*le,U=new Qt(.011,.011,.022,6).rotateZ(-Math.PI/2);U.translate(r*.92,Math.cos(N)*o*.94,Math.sin(N)*o*.94),d.push(U)}let f=fe(d),p=[],x=new Qt(o*.28,o*.3,t*.28,18).rotateZ(-Math.PI/2);x.translate(r*.38,0,0),p.push(x);let g=r*.44,m=r*.82,y=o*.24,_=o*.91,v=Math.hypot(_-y,m-g),I=Math.atan2(m-g,_-y);if(n)for(let L=0;L<6;L++){let N=L/6*le,U=new Ht(.026,v,o*.19);U.rotateZ(-I),U.translate((g+m)*.5,(y+_)*.5,0),U.rotateX(N),p.push(U)}else for(let L=0;L<5;L++){let N=L/5*le;for(let U of[-1,1]){let k=new Ht(.02,v,o*.082);k.rotateZ(-I),k.rotateX(U*.14),k.translate((g+m)*.5,(y+_)*.5,U*o*.065),k.rotateX(N),p.push(k)}}let S=fe(p),b=[new Qt(o*.12,o*.15,.036,12).rotateZ(-Math.PI/2).translate(r*.52,0,0)];for(let L=0;L<5;L++){let N=L/5*le,U=new Qt(.009,.009,.025,6).rotateZ(-Math.PI/2);U.translate(r*.52,Math.cos(N)*o*.21,Math.sin(N)*o*.21),b.push(U)}let A=fe(b),E=o*.8,M=new Qt(E,E,.032,24).rotateZ(-Math.PI/2);M.translate(r*.1,0,0);let T=new Ht(.062,E*.72,E*.42);return T.translate(r*.16,E*.42,-E*.56),{tireGeo:u,barrelGeo:f,spokeGeo:S,lugGeo:A,discGeo:M,caliperGeo:T}}function Lo(i,t,e,n=10,{lean:s=.14,nLow:r=3.2,nHigh:o=2.3}={}){let a=[],l=(t+e)/2,c=(e-t)/2;for(let u=0;u<n;u++){let h=u/(n-1),d=(h-.5)*Math.PI,f=h<.5?r:o,p=Math.cos(d),x=Math.sin(d),g=i*Math.sign(p)*Math.abs(p)**(2/f)*(1-s*h),m=l+c*Math.sign(x)*Math.abs(x)**(2/f);a.push([Math.max(0,g),m])}return a}function Do(i){let t=i[0].pts.length,e=2*t-2,n=[],s=[];for(let h of i){for(let d=0;d<t;d++)n.push(h.pts[d][0],h.pts[d][1],h.z);for(let d=t-2;d>=1;d--)n.push(-h.pts[d][0],h.pts[d][1],h.z)}for(let h=0;h<i.length-1;h++){let d=h*e,f=(h+1)*e;for(let p=0;p<e;p++){let x=(p+1)%e;s.push(d+p,f+x,f+p,d+p,d+x,f+x)}}let r=i.length-1,o=n.length/3,a=i[0],l=i[r];n.push(0,(a.pts[0][1]+a.pts[t-1][1])/2,a.z);let c=n.length/3;n.push(0,(l.pts[0][1]+l.pts[t-1][1])/2,l.z);for(let h=0;h<e;h++){let d=(h+1)%e;s.push(o,d,h),s.push(c,r*e+h,r*e+d)}let u=new ke;return u.setAttribute("position",new _e(n,3)),u.setIndex(s),u.computeVertexNormals(),u}var Uo=class{constructor(){this.keys=new Set,this.pressed=new Set}init(){window.addEventListener("keydown",t=>{let e=t.target&&t.target.tagName;e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),(t.code==="Space"||t.code==="Tab"||t.code.startsWith("Arrow"))&&t.preventDefault())}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.clear())}drive(){let t=this.keys,e=t.has("KeyW")||t.has("ArrowUp"),n=t.has("KeyS")||t.has("ArrowDown"),s=t.has("KeyA")||t.has("ArrowLeft"),r=t.has("KeyD")||t.has("ArrowRight");return{throttle:e?1:0,brake:n?1:0,steer:(s?1:0)-(r?1:0),handbrake:t.has("Space"),nitro:t.has("ShiftLeft")||t.has("ShiftRight")}}endFrame(){this.pressed.clear()}hit(t){return this.pressed.has(t)}down(t){return this.keys.has(t)}clear(){this.keys.clear(),this.pressed.clear()}setKey(t,e){e?(this.keys.has(t)||this.pressed.add(t),this.keys.add(t)):this.keys.delete(t)}};var ur=class{constructor(t){let e=t.samples,n=t.points.map(([o,a,l])=>new D(o,l,a)),s=new nr(n,!0,"centripetal");s.arcLengthDivisions=4e3,this.curve=s,this.def=t,this.N=e,this.length=s.getLength(),this.ds=this.length/e,this.halfWidth=t.halfWidth,this.curbWidth=t.curbWidth,this.barrierLat=t.halfWidth+t.runoff,this.laps=t.laps,this.surface=t.surface,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e);let r=new D;for(let o=0;o<e;o++)s.getPointAt(o/e,r),this.px[o]=r.x,this.py[o]=r.y,this.pz[o]=r.z;this._derive(),this._markCurbs(),this._racingLine(),this._speedProfile()}_derive(){let t=this.N,e=this.ds;this.tx=new Float32Array(t),this.tz=new Float32Array(t),this.rx=new Float32Array(t),this.rz=new Float32Array(t),this.yaw=new Float32Array(t),this.kappa=new Float32Array(t),this.grade=new Float32Array(t);for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t,o=this.px[r]-this.px[s],a=this.pz[r]-this.pz[s],l=Math.hypot(o,a)||1;this.tx[n]=o/l,this.tz[n]=a/l,this.rx[n]=-this.tz[n],this.rz[n]=this.tx[n],this.yaw[n]=Math.atan2(this.tx[n],this.tz[n]),this.grade[n]=(this.py[r]-this.py[s])/(2*e)}for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t;this.kappa[n]=oi(this.yaw[r]-this.yaw[s])/(2*e)}this.ks=wu(this.kappa,4),this.kd=Dx(this.ks,10)}_markCurbs(){let t=this.N;if(this.curb=new Uint8Array(t),this.curbRuns=[],!this.curbWidth)return;let e=new Uint8Array(t);for(let r=0;r<t;r++)e[r]=Math.abs(this.ks[r])>1/120?1:0;let n=new Uint8Array(t);for(let r=0;r<t;r++)if(e[r])for(let o=-18;o<=18;o++)n[(r+o+t)%t]=1;this.curb=n,this.curbRuns=[];let s=-1;for(let r=0;r<t;r++)n[r]&&s<0&&(s=r),!n[r]&&s>=0&&(this.curbRuns.push([s,r]),s=-1);s>=0&&(this.curbRuns.length&&this.curbRuns[0][0]===0?this.curbRuns[0][0]=s-t:this.curbRuns.push([s,t]))}_racingLine(){let t=this.N,e=wu(this.kappa,10),n=this.halfWidth-2;this.lineLat=new Float32Array(t);for(let s=0;s<t;s++)this.lineLat[s]=-_t(e[s]*55,-1,1)*n}_speedProfile(){let t=this.N,e=new Float32Array(t);for(let n=0;n<t;n++)e[n]=Math.min(Ie.vMax,Math.sqrt(mn.aLat/Math.max(Math.abs(this.kd[n]),1e-4)));for(let n=2*t;n>=0;n--){let s=n%t,r=(s+1)%t;e[s]=Math.min(e[s],Math.sqrt(e[r]*e[r]+2*mn.brake*this.ds))}this.vProf=e}nearest(t,e,n=-1){let s=this.N,r=-1,o=1/0;if(n>=0){for(let f=-50;f<=50;f++){let p=(n+f+s)%s,x=t-this.px[p],g=e-this.pz[p],m=x*x+g*g;m<o&&(o=m,r=p)}o>3600&&(r=-1)}if(r<0){o=1/0;for(let f=0;f<s;f++){let p=t-this.px[f],x=e-this.pz[f],g=p*p+x*x;g<o&&(o=g,r=f)}}let a=r,l=(a+1)%s,c=t-this.px[a],u=e-this.pz[a],h=_t((c*this.tx[a]+u*this.tz[a])/this.ds,-1,1),d=(a+h)*this.ds;return d<0&&(d+=this.length),d>=this.length&&(d-=this.length),{idx:a,t:h,s:d,lat:c*this.rx[a]+u*this.rz[a],y:this.py[a]+h*(this.py[l]-this.py[a]),yaw:this.yaw[a],grade:this.grade[a],dist:Math.sqrt(o)}}worldAt(t,e=0,n={}){let s=this.N,r=t/this.ds%s;r<0&&(r+=s);let o=Math.floor(r)%s,a=(o+1)%s,l=r-Math.floor(r);return n.x=this.px[o]+(this.px[a]-this.px[o])*l+this.rx[o]*e,n.y=this.py[o]+(this.py[a]-this.py[o])*l,n.z=this.pz[o]+(this.pz[a]-this.pz[o])*l+this.rz[o]*e,n.yaw=this.yaw[o],n.idx=o,n}lineAt(t,e={}){let n=this.N,s=t/this.ds%n;s<0&&(s+=n);let r=Math.floor(s)%n;return this.worldAt(t,this.lineLat[r],e)}speedAt(t){let e=this.N,n=Math.floor(t/this.ds)%e;return n<0&&(n+=e),this.vProf[n]}onCurb(t,e){let n=Math.abs(e);return this.curb[t]===1&&n>this.halfWidth-.15&&n<this.halfWidth+this.curbWidth}gridSlot(t){let e=Math.floor(t/2),n=this.length-14-e*9,s=t%2===0?-2.8:2.8;return this.worldAt(n,s,{})}check(){let t=this.N,e=0,n=0,s=0;for(let d=0;d<t;d++)Math.abs(this.kappa[d])>e&&(e=Math.abs(this.kappa[d]),s=d),n=Math.max(n,Math.abs(this.grade[d]));let r=[];{let d=Array.from({length:t},(f,p)=>p).sort((f,p)=>Math.abs(this.kappa[p])-Math.abs(this.kappa[f]));for(let f of d)if(r.every(p=>Math.min(Math.abs(f-p),t-Math.abs(f-p))>40)&&r.push(f),r.length>=6)break}let o=1/0,a=null;for(let d=0;d<t;d+=2)for(let f=d+60;f<t;f+=2){if(t-(f-d)<60)continue;let p=this.px[d]-this.px[f],x=this.pz[d]-this.pz[f],g=p*p+x*x;g<o&&(o=g,a=[d,f])}let l=0;for(let d=0;d<t;d++)l=Math.max(l,this.py[d]);let c=0;for(let d=0;d<6;d++){let p=this.gridSlot(d).idx;for(let x=-6;x<=6;x++)c=Math.max(c,Math.abs(this.ks[((p+x)%t+t)%t]))}let u=c<1/300;return{length:Math.round(this.length),minRadius:1/e,minRadiusAt:[s,Math.round(this.px[s]),Math.round(this.pz[s])],tight:r.map(d=>[d,+(1/Math.abs(this.kappa[d])).toFixed(1),Math.round(this.px[d]),Math.round(this.pz[d])]),maxGrade:n,minClearance:Math.sqrt(o),clearanceAt:a,maxElevation:l,curbRuns:this.curbRuns.length,gridStraight:u,gridMinRadius:+(1/Math.max(c,1e-9)).toFixed(0),gridBehindLine:14}}};function wu(i,t){let e=i.length,n=new Float32Array(e),s=0;for(let r=-t;r<=t;r++)s+=i[(r+e)%e];for(let r=0;r<e;r++)n[r]=s/(2*t+1),s+=i[(r+t+1)%e]-i[(r-t+e)%e];return n}function Dx(i,t){let e=i.length,n=new Float32Array(e);for(let s=0;s<e;s++){let r=0;for(let o=-t;o<=t;o++)r=Math.max(r,Math.abs(i[(s+o+e)%e]));n[s]=r}return n}function gn(i,t,{from:e=0,to:n=i.N,vScale:s=0,worldUV:r=0,flip:o=!1,rubberVertexColor:a=!1}={}){let l=i.N,c=t.length,u=n-e+1,h=new Float32Array(u*c*3),d=new Float32Array(u*c*2),f=new Float32Array(u*c*3),p=a?new Float32Array(u*c*3):null;for(let m=0;m<u;m++){let y=e+m,_=(y%l+l)%l,v=y*i.ds,I=i.kd[(_+14)%l],S=_t((Math.abs(i.ks[_])*.65+I*.45)*28,0,1),b=i.lineLat?i.lineLat[_]:0;for(let A=0;A<c;A++){let E=t[A],M=(m*c+A)*3,T=i.px[_]+i.rx[_]*E.lat,L=i.py[_]+E.dy,N=i.pz[_]+i.rz[_]*E.lat;h[M]=T,h[M+1]=L,h[M+2]=N;let U=(m*c+A)*2;if(r?(d[U]=T*r,d[U+1]=N*r):(d[U]=E.u,d[U+1]=v*s%64),E.nr?(f[M]=i.rx[_]*E.nr,f[M+1]=0,f[M+2]=i.rz[_]*E.nr):(f[M]=0,f[M+1]=1,f[M+2]=0),p){let k=Math.abs(E.lat-b),O=Math.exp(-(k*k)/(2*2.4*2.4)),Q=1-S*O*.24;p[M]=Q,p[M+1]=Q,p[M+2]=Q*1.01}}}let x=[];for(let m=0;m<u-1;m++)for(let y=0;y<c-1;y++){let _=m*c+y,v=_+1,I=_+c,S=I+1;o?x.push(_,I,S,_,S,v):x.push(_,S,I,_,v,S)}let g=new ke;return g.setAttribute("position",new de(h,3)),g.setAttribute("uv",new de(d,2)),g.setAttribute("normal",new de(f,3)),p&&g.setAttribute("color",new de(p,3)),g.setIndex(x),g}function Ux(){let i=Ee(256,64),t=i.getContext("2d");for(let e=0;e<4;e++)for(let n=0;n<16;n++)t.fillStyle=(n+e)%2?"#14161a":"#ecece8",t.fillRect(n*16,e*16,16,16);return t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(0,0,256,3),t.fillRect(0,61,256,3),be(i,{srgb:!0,aniso:8,clampU:!0})}function Nx(){let i=Ee(128,256),t=i.getContext("2d");return t.clearRect(0,0,128,256),t.fillStyle="rgba(238, 238, 234, 0.86)",t.fillRect(8,10,112,16),t.fillRect(8,10,12,170),t.fillRect(108,10,12,170),be(i,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function Fx(){let i=Ee(64,64),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"#c6cad2"),e.addColorStop(.18,"#7d828c"),e.addColorStop(.32,"#e2e6ee"),e.addColorStop(.5,"#6a6f78"),e.addColorStop(.68,"#e2e6ee"),e.addColorStop(.84,"#7d828c"),e.addColorStop(1,"#c6cad2"),t.fillStyle=e,t.fillRect(0,0,64,64),t.fillStyle="rgba(30,34,40,0.32)",t.fillRect(0,0,2,64),t.fillStyle="rgba(240,244,250,0.28)",t.fillRect(2,0,1,64),be(i,{srgb:!0,aniso:8})}function Ox(){let e=Ee(1024,256),n=e.getContext("2d");n.fillStyle="#1b1f26",n.fillRect(0,0,1024,256);let s=n.createLinearGradient(0,18,0,96);s.addColorStop(0,"#2a3e54"),s.addColorStop(.5,"#131d29"),s.addColorStop(1,"#202c3a"),n.fillStyle=s,n.fillRect(16,22,992,74),n.fillStyle="rgba(180,215,255,0.08)";for(let a=0;a<1024;a+=90)n.beginPath(),n.moveTo(a,22),n.lineTo(a+36,22),n.lineTo(a+10,96),n.lineTo(a-26,96),n.closePath(),n.fill();n.fillStyle="#12151a";for(let a=16;a<=1008;a+=48)n.fillRect(a,22,4,74);n.fillStyle="#e01e32",n.fillRect(0,102,1024,10),n.fillStyle="#d4d8df",n.fillRect(0,112,1024,4);let r=10,o=984/r;for(let a=0;a<r;a++){let l=20+a*o+6,c=o-12,u=a%3!==1;if(n.fillStyle="#0e1014",n.fillRect(l,122,c,18),n.fillStyle="#e8ecf2",n.font='700 12px "Helvetica Neue", sans-serif',n.textAlign="center",n.fillText(`PIT ${String(a+1).padStart(2,"0")}`,l+c/2,135),u){let h=n.createLinearGradient(0,144,0,250);h.addColorStop(0,"#ffd89a"),h.addColorStop(.22,"#5a4630"),h.addColorStop(1,"#121418"),n.fillStyle=h,n.fillRect(l,144,c,106),n.fillStyle="#fff3d6",n.fillRect(l+10,147,c-20,4),n.fillStyle="#1b1d22",n.fillRect(l+8,206,18,44),n.fillStyle="#b81d2c",n.fillRect(l+c-26,212,18,38)}else{n.fillStyle="#333842",n.fillRect(l,144,c,106),n.fillStyle="rgba(0,0,0,0.28)";for(let h=152;h<248;h+=8)n.fillRect(l,h,c,2)}}return be(e,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}function xn(i,t,e=.06){let n=new D(...i),s=new D(...t),r=s.clone().sub(n),o=new Qt(e,e,r.length(),6);return o.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),r.normalize())),o.translate((n.x+s.x)/2,(n.y+s.y)/2,(n.z+s.z)/2),o}function kx(i){let t=i.N,e=[],n=new Uint8Array(t),s=Array.from({length:t},(r,o)=>o).sort((r,o)=>Math.abs(i.ks[o])-Math.abs(i.ks[r]));for(let r of s){if(Math.abs(i.ks[r])<.011)break;if(n[r])continue;e.push({idx:r,s:r*i.ds,k:i.ks[r]});let o=Math.round(75/i.ds);for(let a=-o;a<=o;a++)n[(r+a+t)%t]=1;if(e.length>=9)break}return e}function Tu(i,t,e){let n=new te;n.name="track";let s=i.def,r=s.surface==="asphalt",o=t.aniso,a=i.halfWidth,l=i.barrierLat,c=i.N,u;if(r){let $=gu(o),it=ai(256,1.35,28,3);it.repeat.set(2,3),u=new Ut({map:$.map,roughnessMap:$.roughnessMap,normalMap:it,normalScale:new X(.32,.32),roughness:1,metalness:0,envMapIntensity:.65,vertexColors:!0})}else{let $=s.surface==="dirt"?vu(o):_u(o),it=ai(256,s.surface==="dirt"?2.2:1.7,24,3);it.repeat.set(2,3),u=new Ut({map:$.map,roughnessMap:$.roughnessMap,normalMap:it,normalScale:new X(.55,.55),roughness:1,metalness:0,envMapIntensity:s.surface==="gravel"?.55:.28})}let h=r?[{lat:-a,dy:0,u:0},{lat:-a*.5,dy:0,u:.25},{lat:0,dy:0,u:.5},{lat:a*.5,dy:0,u:.75},{lat:a,dy:0,u:1}]:[{lat:-a,dy:0,u:0},{lat:a,dy:0,u:1}],d=new ot(gn(i,h,{vScale:1/s.tileLength,rubberVertexColor:r}),u);if(d.receiveShadow=!0,d.name="road",n.add(d),!r){let $=Mu(s.surface,o),it=new Ut({map:$,transparent:!0,roughness:.96,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ct=[{lat:a-.55,dy:.008,u:0},{lat:a+1.55,dy:-.045,u:1}],lt=[{lat:-a-1.55,dy:-.045,u:1},{lat:-a+.55,dy:.008,u:0}],vt=new ot(gn(i,ct,{vScale:1/6}),it),W=new ot(gn(i,lt,{vScale:1/6}),it);vt.receiveShadow=!0,W.receiveShadow=!0,n.add(vt,W)}let f=new ot(gn(i,[{lat:-a+.3,dy:.014,u:0},{lat:a-.3,dy:.014,u:1}],{from:0,to:3,vScale:1/3.2}),new Ut({map:Ux(),roughness:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));f.receiveShadow=!0,n.add(f);let p=new ue,x=new Ge,g=new D(0,1,0),m=new D(1,1,1),y={};if(r){let $=new Ut({map:Nx(),transparent:!0,roughness:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),it=new Ne(2.5,4.8);it.rotateX(-Math.PI/2);for(let ct=0;ct<6;ct++){let lt=i.gridSlot(ct),vt=new ot(it,$);vt.position.set(lt.x,lt.y+.015,lt.z),vt.rotation.y=lt.yaw,vt.receiveShadow=!0,n.add(vt)}}if(r){let $=new Ut({map:Su(o),roughness:.62,envMapIntensity:.65}),it=i.curbWidth,ct=[{lat:a-.04,dy:.012,u:0},{lat:a+it*.45,dy:.068,u:.45},{lat:a+it,dy:.082,u:1}],lt=[{lat:-a+.04,dy:.012,u:0},{lat:-a-it*.45,dy:.068,u:.45},{lat:-a-it,dy:.082,u:1}],vt=[];for(let[tt,P]of i.curbRuns)vt.push(gn(i,ct,{from:tt,to:P,vScale:1/3.6})),vt.push(gn(i,lt,{from:tt,to:P,vScale:1/3.6,flip:!0})),vt.push(gn(i,[{lat:a+it,dy:-.02,u:0,nr:1},{lat:a+it,dy:.082,u:1,nr:1}],{from:tt,to:P})),vt.push(gn(i,[{lat:-a-it,dy:.082,u:1,nr:-1},{lat:-a-it,dy:-.02,u:0,nr:-1}],{from:tt,to:P}));let W=new ot(fe(vt),$);W.receiveShadow=!0,n.add(W)}let _=e,v=i.curbWidth,I=s.runoff+1,S=[{lat:a+v*.5,dy:-.01},{lat:a+1.5,dy:-.06},{lat:a+6,dy:-.2},{lat:a+I,dy:-.29}],b=[{lat:-a-v*.5,dy:-.01},{lat:-a-1.5,dy:-.06},{lat:-a-6,dy:-.2},{lat:-a-I,dy:-.29}];for(let[$,it]of[[S,!1],[b,!0]]){let ct=new ot(gn(i,$,{worldUV:.16666666666666666,flip:it}),_);ct.receiveShadow=!0,n.add(ct)}let A=new Ut({color:2501169,metalness:.86,roughness:.36}),E=new Ut({color:8094092,metalness:.82,roughness:.42}),M=new Ut({color:8027780,roughness:.92,metalness:.02}),T=kx(i);if(r){let $=new Ut({map:Fx(),metalness:.82,roughness:.36,envMapIntensity:1.15,side:Ce}),it=[{lat:l,dy:.44,u:0,nr:-1},{lat:l-.1,dy:.56,u:.25,nr:-1},{lat:l-.1,dy:.74,u:.5,nr:-1},{lat:l,dy:.86,u:.75,nr:-1}],ct=[{lat:-l,dy:.44,u:0,nr:1},{lat:-l+.1,dy:.56,u:.25,nr:1},{lat:-l+.1,dy:.74,u:.5,nr:1},{lat:-l,dy:.86,u:.75,nr:1}],lt=new ot(gn(i,it,{vScale:1/4,flip:!0}),$),vt=new ot(gn(i,ct,{vScale:1/4}),$);lt.castShadow=!0,vt.castShadow=!0,n.add(lt,vt);let W=[{lat:l+.02,dy:-.05,u:0,nr:-1},{lat:l+.02,dy:.42,u:1,nr:-1}],tt=[{lat:-l-.02,dy:.42,u:1,nr:1},{lat:-l-.02,dy:-.05,u:0,nr:1}];n.add(new ot(gn(i,W,{vScale:1/6}),M)),n.add(new ot(gn(i,tt,{vScale:1/6}),M));let P=4,Tt=Math.floor(i.length/P),ht=new Ht(.11,1.25,.14),Et=new We(ht,E,Tt*2),ft=0;for(let bt of[1,-1])for(let at=0;at<Tt;at++)i.worldAt(at*P,bt*(l+.08),y),x.setFromAxisAngle(g,y.yaw),p.compose(new D(y.x,y.y+.22,y.z),x,m),Et.setMatrixAt(ft++,p);Et.castShadow=!0,n.add(Et);let Rt=fe([new Qt(.36,.36,.34,14).translate(0,.17,0),new Qt(.36,.36,.34,14).translate(0,.52,0),new Qt(.35,.35,.32,14).translate(0,.86,0)]),gt=[];for(let bt=0;bt<c;bt+=2){let at=i.ks[bt];if(Math.abs(at)>.0115){let Mt=Math.sign(at);gt.push({s:bt*i.ds,side:Mt,red:Math.floor(bt/4)%2===0})}}if(gt.length>0){let bt=new Ut({color:16777215,roughness:.88,metalness:.02}),at=new We(Rt,bt,gt.length),Mt=new At(13114924),$t=new At(15132386);for(let st=0;st<gt.length;st++){let yt=gt[st];i.worldAt(yt.s,yt.side*(l-.52),y),x.setFromAxisAngle(g,y.yaw),p.compose(new D(y.x,y.y-.28,y.z),x,m),at.setMatrixAt(st,p),at.setColorAt(st,yt.red?Mt:$t)}at.castShadow=!0,at.receiveShadow=!0,n.add(at)}let R=new Ne(1.4,1.4),w={150:new Ut({map:Io(150),roughness:.5,side:Ce}),100:new Ut({map:Io(100),roughness:.5,side:Ce}),50:new Ut({map:Io(50),roughness:.5,side:Ce})},z=new Ut({map:hr(-1),roughness:.45,side:Ce}),Z=new Ut({map:hr(1),roughness:.45,side:Ce}),nt=new Ne(6.8,1.65),J=new Qt(.05,.05,1.6,6);for(let bt of T){let at=Math.sign(bt.k);for(let Pt of[150,100,50]){let Jt=(bt.s-Pt+i.length)%i.length;if(Jt<180||Jt>i.length-120)continue;let Kt=i.worldAt(Jt,at*(l-.8),y),ce=new te;ce.position.set(Kt.x,Kt.y-.25,Kt.z),ce.rotation.y=Kt.yaw+Math.PI;let F=new ot(R,w[Pt]);F.position.y=1.45,F.castShadow=!0,ce.add(F);let ut=new ot(J,A);ut.position.set(0,.8,-.06),ce.add(ut),n.add(ce)}let Mt=i.worldAt(bt.s,at*(l+.55),y),$t=new te;$t.position.set(Mt.x,Mt.y-.15,Mt.z);let st=bt.idx,yt=-at*i.rx[st]-i.tx[st]*.55,Ot=-at*i.rz[st]-i.tz[st]*.55;$t.rotation.y=Math.atan2(yt,Ot);let Vt=new ot(nt,at>0?z:Z);Vt.position.y=1.65,Vt.castShadow=!0,$t.add(Vt);for(let Pt of[-2.4,2.4]){let Jt=new ot(J,A);Jt.position.set(Pt,.85,-.08),$t.add(Jt)}n.add($t)}}else{let it=Math.floor(i.length/5),ct=new Qt(.06,.075,1.25,6),lt=new Ut({color:s.surface==="gravel"?5653040:7031600,roughness:.94}),vt=new We(ct,lt,it*2),W=0;for(let ft of[1,-1])for(let Rt=0;Rt<it;Rt++){i.worldAt(Rt*5,ft*(l+.1),y);let gt=(Rt*37+(ft>0?13:29))%17/17-.5;x.setFromEuler(new Qe(gt*.08,y.yaw+gt*.35,gt*.07)),p.compose(new D(y.x,y.y+.22+gt*.06,y.z),x,m),vt.setMatrixAt(W++,p)}vt.castShadow=!0,n.add(vt);let tt=new Ut({color:3289134,roughness:.65,metalness:.35,side:Ce});for(let ft of[.42,.66,.9])for(let Rt of[1,-1]){let gt=Rt*l;n.add(new ot(gn(i,[{lat:gt,dy:ft-.016,u:0,nr:-Rt},{lat:gt,dy:ft+.016,u:1,nr:-Rt}],{flip:Rt>0}),tt))}let P=new Ut({map:hr(-1),roughness:.55,side:Ce}),Tt=new Ut({map:hr(1),roughness:.55,side:Ce}),ht=new Ne(4.2,1.2),Et=new Qt(.045,.055,1.6,6);for(let ft of T){let Rt=Math.sign(ft.k),gt=i.worldAt(ft.s,Rt*(l+.45),y),R=ft.idx,w=-Rt*i.rx[R]-i.tx[R]*.5,z=-Rt*i.rz[R]-i.tz[R]*.5,Z=new te;Z.position.set(gt.x,gt.y-.1,gt.z),Z.rotation.y=Math.atan2(w,z);let nt=new ot(ht,Rt>0?P:Tt);nt.position.y=1.45,nt.castShadow=!0,Z.add(nt);for(let J of[-1.4,1.4]){let bt=new ot(Et,lt);bt.position.set(J,.75,-.06),Z.add(bt)}n.add(Z)}}let L=new te,N=i.worldAt(0,0,y);L.position.set(N.x,N.y,N.z),L.rotation.y=N.yaw;let U=a+2,k=[];if(r){for(let ct of[-1,1]){let lt=ct*U;for(let W of[-.36,.36])for(let tt of[-.36,.36])k.push(xn([lt+W,0,tt],[lt+W,7.6,tt],.075));for(let W=.6;W<7.2;W+=1.4)k.push(xn([lt-.36,W,-.36],[lt+.36,W+1.4,-.36],.042)),k.push(xn([lt-.36,W,.36],[lt+.36,W+1.4,.36],.042)),k.push(xn([lt-.36,W,-.36],[lt-.36,W+1.4,.36],.042)),k.push(xn([lt+.36,W,-.36],[lt+.36,W+1.4,.36],.042));let vt=new ot(new Ht(1.15,.7,1.15),M);vt.position.set(lt,.35,0),vt.castShadow=!0,L.add(vt)}for(let ct of[6.4,7.6])for(let lt of[-.4,.4])k.push(xn([-U,ct,lt],[U,ct,lt],.07));let $=12;for(let ct=0;ct<$;ct++){let lt=-U+ct/$*U*2,vt=-U+(ct+1)/$*U*2;k.push(xn([lt,6.4,.4],[vt,7.6,.4],.045)),k.push(xn([lt,6.4,-.4],[vt,7.6,-.4],.045)),k.push(xn([lt,7.6,-.4],[vt,7.6,.4],.04))}let it=new ot(fe(k),A);it.castShadow=!0,L.add(it)}else{let $=new Ut({color:13114924,roughness:.45,metalness:.25});for(let tt of[-1,1]){k.push(xn([tt*(U+.4),0,-.32],[tt*U,6.8,-.32],.09)),k.push(xn([tt*(U+.4),0,.32],[tt*U,6.8,.32],.09));for(let Tt=.5;Tt<6.4;Tt+=1.2)k.push(xn([tt*(U+.3),Tt,-.32],[tt*(U+.1),Tt+1.2,.32],.045));let P=new ot(new Ht(.65,5.8,.55),$);P.position.set(tt*(U+.2),2.9,0),P.castShadow=!0,L.add(P)}let it=new ot(fe(k),A);it.castShadow=!0,L.add(it);let ct=new te;ct.position.set(-(U+3.2),0,-1.5);let lt=new ot(new Gn(2.6,1.2,4).rotateY(Math.PI/4),new Ut({color:15131868,roughness:.78}));lt.position.y=3,lt.castShadow=!0,ct.add(lt);let vt=new Qt(.04,.04,2.5,6);for(let tt of[-1.6,1.6])for(let P of[-1.6,1.6]){let Tt=new ot(vt,E);Tt.position.set(tt,1.25,P),ct.add(Tt)}let W=new ot(new Ht(2,.9,.8),new Ut({color:2106412,roughness:.7}));W.position.set(0,.45,0),ct.add(W),L.add(ct)}let O=un(r?"APEX CIRCUIT":s.name,{bg:r?"#0c111a":"#1b120e",fg:"#ffffff",accent:"#e61e32",sub:r?"GRAND PRIX \xB7 START / FINISH":"RALLY STAGE \xB7 START / FINISH"}),Q=new Ut({map:O,emissive:new At(16777215),emissiveMap:O,emissiveIntensity:.28,roughness:.4}),V=new ot(new Ht(U*2+.6,1.25,.86),[A,A,A,A,Q,Q]);V.position.set(0,7.05,0),V.castShadow=!0,L.add(V);let dt=new ot(new Ht(a*1.18,.88,.36),new Ut({color:724240,roughness:.5,metalness:.4}));dt.position.set(0,5.75,0),L.add(dt);let It=[],Nt=new Wn(.24,18,12),Zt=new Qt(.29,.29,.28,14,1,!0,-Math.PI*.55,Math.PI*1.1).rotateX(Math.PI/2),he=new Ut({color:1053206,roughness:.6,side:Ce});for(let $=0;$<5;$++){let it=($-2)*(a*1.12/5.2),ct=new Ut({color:2230282,emissive:16718354,emissiveIntensity:0,roughness:.2}),lt=new ot(Nt,ct);lt.position.set(it,5.75,-.2),L.add(lt);let vt=new ot(Zt,he);vt.position.set(it,5.75,-.3),L.add(vt),It.push(ct)}n.add(L);let j=r?[un("APEX MOTORSPORT",{bg:"#101622",accent:"#e61e32",sub:"OFFICIAL CIRCUIT"}),un("VELOCE TIRES",{bg:"#1a1126",accent:"#ff3898",sub:"RACING COMPOUND"}),un("NITRO 98",{bg:"#081e36",accent:"#2ec4ff",sub:"HIGH OCTANE"}),un("YAMAMOTO GT",{bg:"#260b10",accent:"#ff4238",sub:"PERFORMANCE"}),un("CHRONO LAB",{bg:"#0a2018",accent:"#28d884",sub:"PRECISION TIMING"})]:[un("BAJA RALLY",{bg:"#24140a",accent:"#ff8a24",sub:"CROSS COUNTRY"}),un("TERRA 4\xD74",{bg:"#0e1e15",accent:"#56d884",sub:"ALL TERRAIN"}),un("APEX OFFROAD",{bg:"#181412",accent:"#e61e32",sub:"ENDURANCE STAGE"}),un("GRAVEL PRO",{bg:"#151920",accent:"#d8dee6",sub:"RALLY SUSPENSION"})],rt=new Ht(r?10.5:8.5,r?1.55:1.35,.16),wt=r?145:230;for(let $=0;$*wt+90<i.length;$++){let it=90+$*wt;if(r&&it<175)continue;let ct=Math.floor(it/i.ds)%c,lt=i.ks[ct],vt=Math.abs(lt)>.004?Math.sign(lt):-1,W=i.worldAt(it,vt*(l+1.8),y),tt=new te;tt.position.set(W.x,W.y-.18,W.z),tt.rotation.y=W.yaw+(vt>0?-Math.PI/2:Math.PI/2);let P=new Ut({map:j[$%j.length],roughness:.45}),Tt=new ot(rt,[A,A,A,A,P,P]);Tt.position.y=r?.95:.85,Tt.castShadow=!0,tt.add(Tt),n.add(tt)}if(r){let $=new te,it=i.worldAt(95,-(l+9),y);$.position.set(it.x,it.y-.3,it.z),$.rotation.y=it.yaw;let ct=132,lt=new Ut({color:15001838,metalness:.55,roughness:.32}),vt=new Ut({color:1974826,roughness:.6,metalness:.4}),W=new Je({color:9224424,roughness:.08,metalness:.1,transparent:!0,opacity:.42,envMapIntensity:1.4}),tt=new ot(new Ht(1,2,ct),M);tt.position.set(-1.5,1,0),tt.castShadow=!0,tt.receiveShadow=!0,$.add(tt);let P=un("APEX GRAND PRIX  \xB7  MAIN GRANDSTAND",{w:1024,h:128,bg:"#10141c",accent:"#e61e32",font:800}),Tt=new ot(new Ne(ct,1.15),new Ut({map:P,roughness:.5}));Tt.rotation.y=-Math.PI/2,Tt.position.set(-2.03,1.25,0),$.add(Tt);let ht=new ot(new Ht(.08,.95,ct-2),W);ht.position.set(-1.85,2.45,0),$.add(ht);let Et=Eu();Et.repeat.set(9,1);let ft=new Ut({map:Et,roughness:.92}),Rt=8;for(let ye=0;ye<Rt;ye++){let mt=-.2+ye*1.65,Bt=1.9+ye*.82,kt=new ot(new Ht(1.72,.86,ct),M);kt.position.set(mt,Bt-.43,0),kt.receiveShadow=!0,$.add(kt);let Yt=new ot(new Ne(1.65,ct),ft);Yt.rotation.x=-Math.PI/2,Yt.position.set(mt,Bt+.015,0),$.add(Yt)}let gt=new ot(new Ht(1.2,10.6,ct),vt);gt.position.set(12.8,5.3,0),gt.castShadow=!0,$.add(gt);let R=new ot(new Ht(4.2,2.8,28),[vt,W,vt,vt,vt,vt]);R.position.set(10.6,9.6,0),$.add(R);let w=new te;w.position.set(5.4,11.4,0),w.rotation.z=-.09;let z=new ot(new Ht(18.5,.42,ct+4),lt);z.castShadow=!0,w.add(z);let Z=new ot(new Ht(.32,.56,ct+4.1),new Ut({color:14687794,roughness:.4}));Z.position.set(-9.15,0,0),w.add(Z);let nt=new Ht(17.8,.55,.35),J=[];for(let ye=-60;ye<=60;ye+=15){let mt=new ot(nt,A);mt.position.set(0,-.45,ye),w.add(mt),J.push(xn([12.2,0,ye],[12.2,11.6,ye],.22)),J.push(xn([12.2,8.2,ye],[4.5,11.2,ye],.14))}$.add(w);let bt=new ot(fe(J),A);bt.castShadow=!0,$.add(bt),n.add($);let at=new te,Mt=i.worldAt(75,l+7.8,y);at.position.set(Mt.x,Mt.y-.3,Mt.z),at.rotation.y=Mt.yaw;let $t=114,st=Ox(),yt=new Ut({map:st,emissive:new At(16773328),emissiveMap:st,emissiveIntensity:.22,roughness:.48,metalness:.25}),Ot=new Ut({color:1909032,roughness:.72,metalness:.3}),Vt=new ot(new Ht(11,7.6,$t),[yt,yt,M,M,Ot,Ot]);Vt.position.set(0,3.8,0),Vt.castShadow=!0,Vt.receiveShadow=!0,at.add(Vt);let Pt=new ot(new Ht(13.8,.55,$t+2),lt);Pt.position.set(.8,7.8,0),Pt.castShadow=!0,at.add(Pt);let Jt=un("APEX MOTORSPORT  \xB7  PIT LANE & PADDOCK",{w:1024,h:128,bg:"#10141c",accent:"#e61e32",font:800}),Kt=new Ut({map:Jt,roughness:.45}),ce=new ot(new Ht(.32,1.05,$t),[Kt,Kt,Ot,Ot,Ot,Ot]);ce.position.set(7.65,8.35,0),at.add(ce);let F=new te;F.position.set(1.2,0,-$t*.5-8);let ut=new Ut({color:2896445,roughness:.55,metalness:.35}),K=new ot(new Ht(6.4,15.8,8.2),ut);K.position.y=7.9,K.castShadow=!0,F.add(K);let et=new Je({color:1781832,metalness:.25,roughness:.08,clearcoat:1,envMapIntensity:1.7});for(let ye of[-2.4,0,2.4]){let mt=new ot(new Ht(6.6,10.5,1.25),et);mt.position.set(0,6.2,ye),F.add(mt)}for(let ye of[3.8,7.6,11.4]){let mt=new ot(new Ht(6.8,.22,8.6),lt);mt.position.y=ye,F.add(mt)}let Ct=new ot(new Ht(8.2,3.6,10.2),new Je({color:1583934,metalness:.25,roughness:.08,clearcoat:1,envMapIntensity:1.8}));Ct.position.y=13.8,Ct.castShadow=!0,F.add(Ct);let Lt=new ot(new Ht(9.2,.55,11.2),lt);Lt.position.y=15.9,F.add(Lt);let jt=new ot(new Ht(8.6,.28,10.6),new Ut({color:15081010,emissive:15081010,emissiveIntensity:1.2}));jt.position.y=11.9,F.add(jt);let we=new ot(new Qt(.06,.14,5.5,8),E);we.position.y=18.8,F.add(we),at.add(F),n.add(at);let xe=A,pe=new Ut({color:16777215,emissive:new At(1,.94,.84),emissiveIntensity:3.4,roughness:.2}),an=[[-60,-(l+5.5)],[20,-(l+5.5)],[170,-(l+5.5)],[250,-(l+5.5)],[-55,l+5],[160,l+5]];for(let[ye,mt]of an){let Bt=(ye+i.length)%i.length,kt=i.worldAt(Bt,mt,y),Yt=new te;Yt.position.set(kt.x,kt.y-.25,kt.z),Yt.rotation.y=kt.yaw+(mt>0?Math.PI:0);let oe=new ot(new Qt(.14,.3,17,8),xe);oe.position.y=8.5,oe.castShadow=!0,Yt.add(oe);let ae=new ot(new Ht(2.6,.26,.26),xe);ae.position.set(-1.1,16.9,0),ae.rotation.z=-.22,Yt.add(ae);let me=new ot(new Ht(.55,.9,2.8),[xe,pe,xe,xe,xe,xe]);me.position.set(-2.3,16.4,0),me.rotation.z=.55,Yt.add(me),n.add(Yt)}}return{group:n,startLights:It,materials:{roadMat:u,vergeMat:_},dispose:()=>Co(n)}}var Bx=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,Hx=`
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
`;function _c(i,t,e,n,s){let r=i.attributes.position,o=new Float32Array(r.count*3),a=new At(t),l=new At(e),c=new At;for(let u=0;u<r.count;u++){let h=r.getX(u),d=r.getY(u),f=r.getZ(u),p=_t((d-n)/Math.max(.001,s-n),0,1),x=_t(Math.hypot(h,f)*.55,0,1);c.copy(a).lerp(l,_t(p*.78+x*.25,0,1)),o[u*3]=c.r,o[u*3+1]=c.g,o[u*3+2]=c.b}return i.setAttribute("color",new de(o,3)),i}function zx(){let i=[{y0:0,h:.34,r:1.08,seg:11},{y0:.19,h:.32,r:.92,seg:11},{y0:.38,h:.3,r:.74,seg:10},{y0:.57,h:.28,r:.52,seg:9},{y0:.76,h:.26,r:.3,seg:8}],t=[];for(let e=0;e<i.length;e++){let n=i[e],s=new Gn(n.r,n.h,n.seg*2,3,!1);s.translate(0,n.y0+n.h*.5,0);let r=s.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){let l=r.getX(a),c=r.getY(a),u=r.getZ(a),h=Math.hypot(l,u),d=Math.atan2(u,l);if(h>.03){let g=.62+.5*Math.abs(Math.sin(d*n.seg*.5+e*1.45)),m=.84+.32*vc(a*13+e*97);l*=g*m,u*=g*m,(c-n.y0)/n.h<.45&&(c-=(.06+.04*vc(a+e*31))*g),r.setXYZ(a,l,c,u)}let f=_t(c,0,1),p=_t(h/Math.max(.1,n.r),0,1),x=_t(.32+f*.42+p*.32,.28,1.08);o[a*3]=x*.88,o[a*3+1]=x,o[a*3+2]=x*.86}s.setAttribute("color",new de(o,3)),s.computeVertexNormals(),t.push(s)}return fe(t)}function Vx(){let i=[[0,.38,0,.78,.62,.78],[.54,.14,.28,.56,.46,.56],[-.52,.18,.34,.58,.46,.54],[.24,.1,-.54,.54,.44,.56],[-.36,.24,-.44,.5,.46,.52],[.08,.68,-.06,.54,.42,.54]],t=[];for(let n=0;n<i.length;n++){let[s,r,o,a,l,c]=i[n],u=new bs(1,2),h=u.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d),p=h.getY(d),x=h.getZ(d),g=.8+Xe(f*2.1+n*3.7,p*2.1+x*1.9+n,2)*.38;h.setXYZ(d,f*a*g+s,p*l*g+r,x*c*g+o)}u.computeVertexNormals(),t.push(u)}let e=fe(t);return _c(e,4938818,14411460,-.35,1.05)}function Gx(){let i=[new X(.08,0),new X(.42,.12),new X(.48,.32),new X(.42,.56),new X(.28,.78),new X(.12,.94),new X(0,1)],t=new zn(i,12),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),o=e.getZ(n),a=.82+Xe(s*4+r*5,o*4+r*3,2)*.34;e.setXYZ(n,s*a,r,o*a)}return t.computeVertexNormals(),_c(t,3886392,12111002,0,1)}function Wx(){let i=[[0,.36,0,.62,.42,.62],[.44,.24,.22,.44,.3,.4],[-.42,.26,-.2,.46,.32,.44],[.14,.22,-.42,.4,.26,.42],[-.18,.2,.4,.38,.28,.36]],t=[];for(let e=0;e<i.length;e++){let[n,s,r,o,a,l]=i[e],c=new bs(1,1),u=c.attributes.position;for(let h=0;h<u.count;h++){let d=u.getX(h),f=u.getY(h),p=u.getZ(h),x=.7+vc(h*19+e*131)*.56;u.setXYZ(h,d*o*x+n,Math.max(.02,f*a*x+s),p*l*x+r)}c.computeVertexNormals(),t.push(c)}return _c(fe(t),5391924,14207400,0,.8)}function Xx(){let i=[],t=new Qt(.14,.28,2.3,7);t.translate(0,1.15,0),i.push(t);let e=new Qt(.07,.13,1.15,6);e.rotateZ(.45),e.translate(-.28,1.95,.08),i.push(e);let n=new Qt(.06,.12,1.05,6);return n.rotateZ(-.42),n.rotateY(.9),n.translate(.24,1.88,-.14),i.push(n),fe(i)}function qx(i){let t=new bs(1,2),e=t.attributes.position;for(let c=0;c<e.count;c++){let u=e.getX(c),h=e.getY(c),d=e.getZ(c),f=1+Math.sin(h*7.5+u*2)*.08,p=.74+Ro(u*1.4+3.1,d*1.4+h*1.1+5.7,3)*.44,x=h*p*.78;x<-.45&&(x=-.45+(x+.45)*.25),e.setXYZ(c,u*p*f,x,d*p*f)}t.computeVertexNormals();let n=t.attributes.normal,s=new Float32Array(e.count*3),r=new At(i?5002320:9594954),o=new At(i?3889202:12618844),a=new At(i?3028018:6439470),l=new At;for(let c=0;c<e.count;c++){let u=_t(n.getY(c),0,1),h=Be(-.45,.55,e.getY(c));l.copy(a).lerp(r,h),l.lerp(o,Be(.55,.92,u)*.75),s[c*3]=l.r,s[c*3+1]=l.g,s[c*3+2]=l.b}return t.setAttribute("color",new de(s,3)),t}function Yx(){let i=[];for(let t=0;t<6;t++){let e=t/6*le+t%2*.22,n=.28+t%3*.14,s=.16,r=.42+t%2*.12,o=new Ne(s,r,1,2),a=o.attributes.position,l=new Float32Array(a.count*3);for(let c=0;c<a.count;c++){let u=a.getY(c)+r*.5,h=_t(u/r,0,1);a.setX(c,a.getX(c)*(1-h*.85)),a.setY(c,u),a.setZ(c,h*h*.16);let d=De(.35,1.08,h);l[c*3]=d*.95,l[c*3+1]=d,l[c*3+2]=d*.84}o.setAttribute("color",new de(l,3)),o.rotateX(n),o.rotateY(e),o.translate(Math.cos(e)*.08,0,Math.sin(e)*.08),o.computeVertexNormals(),i.push(o)}return fe(i)}function vc(i){let t=Math.imul(i^73244475,668265261);return t=Math.imul(t^t>>>15,374761393),((t^t>>>16)>>>0)/4294967296}function Au({cx:i,cz:t,rIn:e,rOut:n,segA:s,segR:r,heightScale:o,baseDip:a,freq:l,seed:c,lowCol:u,midCol:h,highCol:d,peakCol:f}){let p=s+1,x=r+1,g=new Float32Array(p*x*3),m=new Float32Array(p*x*2),y=new Float32Array(p*x*3),_=[],v=new At(u),I=new At(h),S=new At(d),b=new At(f),A=new At;for(let T=0;T<x;T++){let L=T/r,N=Math.sin(L*Math.PI),U=De(e,n,L);for(let k=0;k<p;k++){let O=k/s*le,Q=Math.cos(O),V=Math.sin(O),dt=i+Q*U,It=t+V*U,Nt=Q*U/l+c,Zt=V*U/l+c*1.37,he=(Xe(Nt*.55+3.1,Zt*.55+1.4,3)-.5)*.85,j=(Xe(Nt*.55+7.2,Zt*.55+8.9,3)-.5)*.85,rt=Ro(Nt+he,Zt+j,4),wt=Xe(Nt*.42+12,Zt*.42-6,3),$=.45+.85*Be(.22,.82,wt),it=(rt*.78+wt*.22)*$*o*Math.pow(N,.75)-a*(1-N*.6),ct=T*p+k;g[ct*3]=dt,g[ct*3+1]=it,g[ct*3+2]=It,m[ct*2]=k/s*12,m[ct*2+1]=L*3}}for(let T=0;T<r;T++)for(let L=0;L<s;L++){let N=T*p+L,U=N+1,k=N+p,O=k+1;_.push(N,U,O,N,O,k)}let E=new ke;E.setAttribute("position",new de(g,3)),E.setAttribute("uv",new de(m,2)),E.setIndex(_),E.computeVertexNormals();let M=E.attributes.normal;for(let T=0;T<g.length/3;T++){let L=g[T*3+1],N=_t(M.getY(T),0,1),U=_t((L+10)/Math.max(40,o*.92),0,1);A.copy(v).lerp(I,Be(.05,.48,U));let k=Be(.86,.42,N);A.lerp(S,k*.55);let O=Be(.58,.92,U)*Be(.45,.88,N);A.lerp(b,O*.72),y[T*3]=A.r,y[T*3+1]=A.g,y[T*3+2]=A.b}return E.setAttribute("color",new de(y,3)),E}function $x(i,t){return i.onBeforeCompile=e=>{e.uniforms.uRockMap={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`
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
      `)},i.customProgramCacheKey=()=>"apex-terrain-v2",i}function Ru(i,t,e,n){let s=n,r=new te;r.name="env";let o=i.N,a=i.barrierLat,l=rn(2024),c=i.def.surface==="asphalt",u=1/0,h=-1/0,d=1/0,f=-1/0;for(let mt=0;mt<o;mt++)u=Math.min(u,i.px[mt]),h=Math.max(h,i.px[mt]),d=Math.min(d,i.pz[mt]),f=Math.max(f,i.pz[mt]);let p=(u+h)/2,x=(d+f)/2,g=[],m=[];for(let mt=0;mt<o;mt+=4)g.push([i.px[mt],i.pz[mt]]),m.push(i.py[mt]);let y=g.length;function _(mt,Bt){let kt=1/0,Yt=0;for(let oe=0;oe<y;oe++){let ae=mt-g[oe][0],me=Bt-g[oe][1],He=ae*ae+me*me;He<kt&&(kt=He,Yt=oe)}return{d:Math.sqrt(kt),y:m[Yt]}}let v=1e3,I=80,S=2*v/I,b=new Float32Array(I*I);for(let mt=0;mt<I;mt++)for(let Bt=0;Bt<I;Bt++){let kt=p-v+(Bt+.5)*S,Yt=x-v+(mt+.5)*S,oe=_(kt,Yt);b[mt*I+Bt]=oe.y*(1-Be(oe.d,120,650))}for(let mt=0;mt<6;mt++){let Bt=new Float32Array(I*I);for(let kt=0;kt<I;kt++)for(let Yt=0;Yt<I;Yt++){let oe=0,ae=0;for(let me=-1;me<=1;me++)for(let He=-1;He<=1;He++){let Un=kt+me,li=Yt+He;Un<0||Un>=I||li<0||li>=I||(oe+=b[Un*I+li],ae++)}Bt[kt*I+Yt]=oe/ae}b=Bt}function A(mt,Bt){let kt=(mt-(p-v))/S-.5,Yt=(Bt-(x-v))/S-.5;kt=Math.min(I-1.001,Math.max(0,kt)),Yt=Math.min(I-1.001,Math.max(0,Yt));let oe=Math.floor(kt),ae=Math.floor(Yt),me=kt-oe,He=Yt-ae,Un=b[ae*I+oe],li=b[ae*I+oe+1],xr=b[(ae+1)*I+oe],Ko=b[(ae+1)*I+oe+1];return De(De(Un,li,me),De(xr,Ko,me),He)}let E=(mt,Bt)=>(Xe((mt+100)/340,(Bt-50)/340,3)-.5)*s.hills;function M(mt,Bt){let kt=_(mt,Bt),Yt=A(mt,Bt)+E(mt,Bt)*Be(kt.d,30,110),oe=1-Be(kt.d,a+6,a+36),ae=.3*(1-Be(kt.d,a+6,a+12));return De(Yt,kt.y,oe)-ae}let T=200,L=new Ne(2*v,2*v,T,T);L.rotateX(-Math.PI/2);let N=L.attributes.position,U=L.attributes.uv;for(let mt=0;mt<N.count;mt++){let Bt=N.getX(mt)+p,kt=N.getZ(mt)+x;N.setXYZ(mt,Bt,M(Bt,kt),kt),U.setXY(mt,Bt/6,kt/6)}L.computeVertexNormals();let k=xu(e.aniso,s.ground),O=yu(e.aniso,s.ground),Q=ai(256,1.05,16,5);Q.repeat.set(1,1);let V=$x(new Ut({map:k,normalMap:Q,normalScale:new X(.38,.38),roughness:.94,metalness:0,envMapIntensity:.45}),O);V._rockTex=O;let dt=new ot(L,V);dt.receiveShadow=!0,dt.name="terrain",r.add(dt);let It=new ot(new Vn(6500,48),V);It.rotation.x=-Math.PI/2,It.position.set(p,-4,x),r.add(It);let Nt=Au({cx:p,cz:x,rIn:680,rOut:1180,segA:120,segR:10,heightScale:s.hills/24*95+25,baseDip:14,freq:380,seed:3.2,lowCol:s.nearHill,midCol:s.nearHill,highCol:s.farMountain,peakCol:s.farMountain}),Zt=Au({cx:p,cz:x,rIn:1100,rOut:2350,segA:148,segR:12,heightScale:s.ground==="dry"?320:370,baseDip:24,freq:520,seed:11.7,lowCol:s.nearHill,midCol:s.farMountain,highCol:s.ground==="dry"?8801590:5397864,peakCol:s.peakColor}),he=new Ut({vertexColors:!0,roughness:.96,metalness:0,envMapIntensity:.35});r.add(new ot(Nt,he),new ot(Zt,he));let j=Math.round(s.treeCount*e.trees),rt=new ue,wt=new Ge,$=new Qe,it=new At,ct=new D,lt=new D,vt=s.trees==="pine",W=s.trees==="scrub",tt=vt?new Qt(.11,.25,2.5,7).translate(0,1.25,0):Xx(),P=new We(tt,new Ut({color:vt?3811870:4929576,roughness:.95}),Math.max(1,j)),Tt=vt?zx():W?Wx():Vx(),ht=vt?ai(128,1.6,26,44):null;ht&&ht.repeat.set(3,3);let Et=new We(Tt,new Ut({color:16777215,vertexColors:!0,roughness:.94,envMapIntensity:vt?.32:.5,...ht?{normalMap:ht,normalScale:new X(.75,.75)}:{}}),Math.max(1,j)),ft=c?Math.round(240*e.trees):0,Rt=null;ft>0&&(Rt=new We(Gx(),new Ut({color:16777215,vertexColors:!0,roughness:.9,envMapIntensity:.45}),ft));let gt=a+(vt?2.6:W?2.8:9),R={},w=0,z=0;for(;w<j&&z<j*30;){z++;let mt,Bt;if(vt&&l()<.72?(i.worldAt(l()*i.length,(l()<.5?-1:1)*(gt+l()*l()*72),R),mt=R.x,Bt=R.z):W&&l()<.45?(i.worldAt(l()*i.length,(l()<.5?-1:1)*(gt+l()*l()*55),R),mt=R.x,Bt=R.z):(mt=p+(l()*2-1)*960,Bt=x+(l()*2-1)*960),c&&mt>-270&&mt<270&&Bt>-100&&Bt<78||_(mt,Bt).d<gt)continue;let Yt=M(mt,Bt),oe=(l()-.5)*.08,ae=(l()-.5)*.08;if($.set(oe,l()*le,ae),wt.setFromEuler($),vt){let me=7+l()*6.5,He=1.9+l()*1.4;rt.compose(ct.set(mt,Yt-.15,Bt),wt,lt.set(He*.42,me*.14,He*.42)),P.setMatrixAt(w,rt),rt.compose(ct.set(mt,Yt+1.2+me*.05,Bt),wt,lt.set(He,me,He)),Et.setMatrixAt(w,rt),it.setHSL(.35+l()*.06,.3+l()*.14,.16+l()*.1)}else if(W){let me=1.1+l()*1.6,He=.75+l()*.9;rt.compose(ct.set(mt,Yt-.2,Bt),wt,lt.set(.001,.001,.001)),P.setMatrixAt(w,rt),rt.compose(ct.set(mt,Yt-.05,Bt),wt,lt.set(me,He,me)),Et.setMatrixAt(w,rt),it.setHSL(.08+l()*.11,.24+l()*.18,.22+l()*.13)}else{let me=2.6+l()*2.5,He=2.6+l()*2;rt.compose(ct.set(mt,Yt-.1,Bt),wt,lt.set(me*.45,He*.52,me*.45)),P.setMatrixAt(w,rt),rt.compose(ct.set(mt,Yt+He*.95,Bt),wt,lt.set(me,He*.95,me)),Et.setMatrixAt(w,rt),it.setHSL(.21+l()*.11,.32+l()*.18,.22+l()*.12)}Et.setColorAt(w,it),w++}P.count=w,Et.count=w,P.castShadow=!W,Et.castShadow=!0,P.receiveShadow=!0,Et.receiveShadow=!0,r.add(P,Et);let Z=0;if(Rt){let mt=0;for(;Z<ft&&mt<ft*20;){mt++;let Bt=l()*i.length,kt=l()<.5?-1:1;if(i.worldAt(Bt,kt*(a+11+l()*48),R),R.x>-240&&R.x<240&&R.z>-85&&R.z<68||_(R.x,R.z).d<a+10)continue;let Yt=M(R.x,R.z),oe=7.5+l()*5,ae=1.6+l()*.9;$.set((l()-.5)*.04,l()*le,(l()-.5)*.04),wt.setFromEuler($),rt.compose(ct.set(R.x,Yt-.1,R.z),wt,lt.set(ae,oe,ae)),Rt.setMatrixAt(Z,rt),it.setHSL(.28+l()*.06,.28+l()*.12,.17+l()*.08),Rt.setColorAt(Z,it),Z++}Rt.count=Z,Rt.castShadow=!0,Rt.receiveShadow=!0,r.add(Rt)}let nt=Math.round((c?750:1250)*e.trees),J=Yx(),bt=new Ut({color:16777215,vertexColors:!0,roughness:.92,side:Ce,envMapIntensity:.35}),at=new We(J,bt,Math.max(1,nt)),Mt=0;for(let mt=0;mt<nt;mt++){let Bt=l()*i.length,kt=l()<.5?-1:1,Yt=c?a-.8+l()*3.5:i.halfWidth+.65+l()*(i.def.runoff+5);if(i.worldAt(Bt,kt*Yt,R),c&&R.x>-180&&R.x<190&&Math.abs(R.z)<42)continue;let oe=c?R.y-.26:M(R.x,R.z),ae=(vt?1.15:W?1.05:.85)*(.65+l()*.95);$.set(0,l()*le,0),wt.setFromEuler($),rt.compose(ct.set(R.x,oe,R.z),wt,lt.set(ae*(.8+l()*.6),ae,ae*(.8+l()*.6))),at.setMatrixAt(Mt,rt),s.ground==="dry"?it.setHSL(.1+l()*.05,.34+l()*.14,.34+l()*.14):s.ground==="moss"?it.setHSL(.28+l()*.08,.32+l()*.14,.2+l()*.1):it.setHSL(.22+l()*.07,.36+l()*.14,.26+l()*.12),at.setColorAt(Mt,it),Mt++}at.count=Mt,at.receiveShadow=!0,r.add(at);let $t=Math.round(s.rocks*e.trees),st=null;if($t>0){let mt=qx(s.ground==="moss");st=new We(mt,new Ut({vertexColors:!0,roughness:.92,envMapIntensity:.35}),$t);for(let Bt=0;Bt<$t;Bt++){let kt,Yt;if(l()<.65)i.worldAt(l()*i.length,(l()<.5?-1:1)*(a+1.2+l()*3.8),R),kt=R.x,Yt=R.z;else for(let me=0;me<20&&(i.worldAt(l()*i.length,(l()<.5?-1:1)*(a+5+l()*65),R),kt=R.x,Yt=R.z,!(_(kt,Yt).d>a+5));me++);let oe=M(kt,Yt),ae=(s.ground==="moss"?.9:.6)+l()*(s.ground==="moss"?1.6:1.3);$.set((l()-.5)*.45,l()*le,(l()-.5)*.45),wt.setFromEuler($),rt.compose(ct.set(kt,oe+ae*.18,Yt),wt,lt.set(ae*(.85+l()*.65),ae*(.55+l()*.55),ae*(.85+l()*.65))),st.setMatrixAt(Bt,rt)}st.castShadow=!0,st.receiveShadow=!0,r.add(st)}let yt=s.sky,Ot=new D(...s.sunDir).normalize(),Vt={sunDir:{value:Ot.clone()},zenith:{value:new D(...yt.zenith)},midSky:{value:new D(...yt.mid||yt.horizon)},horizon:{value:new D(...yt.horizon).multiplyScalar(yt.horizonGain||1)},sunColor:{value:new D(...yt.sun)},ground:{value:new D(...yt.ground)},cloudWarm:{value:new D(...yt.cloudWarm||[1,.95,.9])},cloudShadow:{value:new D(...yt.cloudShadow||[.35,.42,.52])},uOvercast:{value:yt.overcast},uDisk:{value:yt.disk},uCloudCover:{value:yt.cloudCover??.45},uCloudDensity:{value:yt.cloudDensity??.72},uEnvMode:{value:0}},Pt=new Ke({uniforms:Vt,vertexShader:Bx,fragmentShader:Hx,side:sn,depthWrite:!1,fog:!1}),Jt=new ot(new Wn(7e3,40,20),Pt);Jt.name="sky",Jt.frustumCulled=!1,Jt.renderOrder=-10,r.add(Jt);let Kt=new Si;Vt.uEnvMode.value=1,Kt.add(new ot(new Wn(50,32,16),Pt));let ce=new Ss(t),F=ce.fromScene(Kt,.015,.1,100);ce.dispose(),Vt.uEnvMode.value=0;let ut=new xo(new At(...s.sunColor),s.sunIntensity);ut.castShadow=!0,ut.shadow.mapSize.set(e.shadow,e.shadow),ut.shadow.camera.left=-70,ut.shadow.camera.right=70,ut.shadow.camera.top=70,ut.shadow.camera.bottom=-70,ut.shadow.camera.near=1,ut.shadow.camera.far=700,ut.shadow.bias=-35e-5,ut.shadow.normalBias=.18,ut.shadow.camera.updateProjectionMatrix(),r.add(ut),r.add(ut.target);let K=new mo(s.hemiSky??9156336,s.hemiGround??3814440,s.hemiIntensity??.7);r.add(K);let et=new ar(16770756,0,18,1.4),Ct=new ar(9356031,0,18,1.4);r.add(et,Ct);function Lt(mt,Bt){if(!mt||Bt<=.005){et.intensity=0,Ct.intensity=0;return}let kt=Math.sin(mt.yaw),Yt=Math.cos(mt.yaw),oe=-Yt,ae=kt;et.position.set(mt.x-kt*3.6+oe*3.2,mt.y+3,mt.z-Yt*3.6+ae*3.2),Ct.position.set(mt.x+kt*3.8-oe*3.4,mt.y+2.2,mt.z+Yt*3.8-ae*3.4),et.intensity=16*Bt,Ct.intensity=10*Bt}let jt=new D(Ot.z,0,-Ot.x).normalize(),we=new D().crossVectors(Ot,jt).normalize(),xe=new D;function pe(mt,Bt){let kt=140/e.shadow;xe.copy(mt).add(Bt);let Yt=Math.round(xe.dot(jt)/kt)*kt,oe=Math.round(xe.dot(we)/kt)*kt,ae=xe.dot(Ot);xe.set(0,0,0).addScaledVector(jt,Yt).addScaledVector(we,oe).addScaledVector(Ot,ae),ut.target.position.copy(xe),ut.position.copy(xe).addScaledVector(Ot,320),ut.target.updateMatrixWorld()}function an(mt){ut.shadow.mapSize.x!==mt.shadow&&(ut.shadow.mapSize.set(mt.shadow,mt.shadow),ut.shadow.map&&(ut.shadow.map.dispose(),ut.shadow.map=null));let Bt=Math.round(s.treeCount*mt.trees);P.count=Math.min(w,Bt),Et.count=Math.min(w,Bt),Rt&&(Rt.count=Math.min(Z,Math.round(240*mt.trees))),at.count=Math.min(Mt,Math.round((c?750:1250)*mt.trees))}let ye=s.fogColor||[yt.horizon[0],yt.horizon[1],yt.horizon[2]];return{group:r,sky:Jt,sun:ut,sunDir:Ot,envRT:F,terrainMat:V,heightAt:M,updateShadow:pe,updateShowroomLight:Lt,setQuality:an,theme:s,fogColor:new At(ye[0],ye[1],ye[2]),fogDensity:s.fogDensity,center:[p,x]}}var Zx=9.81,No=class{constructor(t,{isPlayer:e=!1}={}){this.track=t,this.isPlayer=e,this.spec=Fe.sport,this.surface=t.surface||"asphalt",this.onLoose=!1,this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vF=0,this.vL=0,this.steer=0,this.idx=-1,this.s=0,this.lat=0,this.grade=0,this.onRoad=!0,this.onCurb=!1,this.onGrass=!1,this.nitro=Ie.nitro.start,this.boosting=!1,this.gear=1,this.rpm=Ie.rpmIdle,this.wheelAngle=0,this.slip=0,this.wheelspin=0,this.wallHit=0,this.wallScrape=0,this.bump=0,this.accelSmoothed=0,this.yawRateSmoothed=0,this.braking=!1,this.throttle=0,this.brake=0,this.handbrake=!1,this.slipstream=!1,this.input={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1}}get speed(){return Math.hypot(this.vx,this.vz)}place(t,e=0){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.vx=Math.sin(t.yaw)*e,this.vz=Math.cos(t.yaw)*e,this.vF=e,this.vL=0,this.steer=0,this.idx=-1,this.wallHit=0,this.wallScrape=0,this.slip=0,this.updateTrackInfo()}updateTrackInfo(){let t=this.track.nearest(this.x,this.z,this.idx);this.idx=t.idx,this.s=t.s,this.lat=t.lat,this.y=t.y,this.grade=t.grade;let e=Math.abs(t.lat);return this.onRoad=e<=this.track.halfWidth+.25,this.onCurb=this.track.onCurb(t.idx,t.lat),this.onGrass=!this.onRoad&&!this.onCurb,this.surface=this.track.surface||"asphalt",this.onLoose=this.onRoad&&mc[this.surface].dust>0,t}surfaceFactors(){let t=Ie,e=mc[this.surface],n=!!this.spec.offroad,s=this.track.def.offroadPenalty??1,r=(o,a)=>o+(a-o)*s;return{aLat:n?1:e.aLat,grip:n?e.grip+(1-e.grip)*.5:e.grip,drag:e.drag,grassALat:r(1,t.grass.aLat),grassAccel:r(1,t.grass.accel),grassGrip:r(1,t.grass.grip),grassDrag:t.grass.drag*s,grassDragV:t.grass.dragV*s}}step(t,e){let n=Ie,s=this.track,r=this.surfaceFactors(),o=this.throttle=_t(e.throttle,0,1),a=this.brake=_t(e.brake,0,1),l=this.handbrake=!!e.handbrake;this.braking=a>.1&&this.vF>.5,this.wallHit=0,this.wallScrape=0;let c=Math.sin(this.yaw),u=Math.cos(this.yaw),h=this.vx*c+this.vz*u,d=!!e.nitro&&this.nitro>0&&o>.5&&h>2;this.boosting=d,d&&(this.nitro=Math.max(0,this.nitro-n.nitro.drain*t));let f=d?n.nitro.accel:1,p=n.vMax*(d?n.nitro.vMax:1),x=De(n.steerMaxLow,n.steerMaxHigh,_t(Math.abs(h)/n.steerHighSpeed,0,1)),g=_t(e.steer,-1,1)*x,m=Math.abs(g)>Math.abs(this.steer)?n.steerIn:n.steerOut;this.steer+=(g-this.steer)*(1-Math.exp(-m*t));let y=h/n.wheelBase*Math.tan(this.steer),_=this.onGrass?r.grassALat:this.onCurb?.85:r.aLat,v=n.aLatMax*_/Math.max(Math.abs(h),3);y=_t(y,-v,v),l&&Math.abs(h)>4&&(y*=1.35),this.yaw+=y*t,c=Math.sin(this.yaw),u=Math.cos(this.yaw);let I=-u,S=c,b=this.vx*c+this.vz*u,A=this.vx*I+this.vz*S,E=Math.abs(A),M=c*s.tx[this.idx]+u*s.tz[this.idx],T=0;if(o>0&&b>=-.5){let U=_t(1-(Math.max(b,0)/p)**2,0,1);T+=n.accel*(this.onGrass?r.grassAccel:1)*f*U**n.accelFalloff*o}if(a>0&&(b>.5?T-=n.brake*a:b>-n.reverseMax&&o===0&&(T-=n.accel*.75*a)),o===0&&a===0){let U=n.coast+n.coastV*Math.abs(b);T-=Math.sign(b)*Math.min(U,Math.abs(b)/t)}if(this.onGrass){let U=r.grassDrag+r.grassDragV*b*b;T-=Math.sign(b)*Math.min(U,Math.abs(b)/t)}else r.drag&&(T-=Math.sign(b)*Math.min(r.drag,Math.abs(b)/t));this.onCurb&&(T-=Math.sign(b)*Math.min(1.5,Math.abs(b)/t)),l&&Math.abs(b)>1&&(T-=Math.sign(b)*Math.min(5,Math.abs(b)/t)),T-=Zx*this.grade*M*.7,this.slipstream&&o>0&&(T*=1.06),b+=T*t,b>p&&(b=Math.max(p,b-8*t)),b<-n.reverseMax&&(b=-n.reverseMax);let L=l?n.gripHandbrake:n.gripLat;this.onGrass?L*=r.grassGrip:this.onCurb?L*=.8:L*=r.grip,o>.9&&b>3&&b<30&&(L*=.72),A*=Math.exp(-L*t),this.vx=c*b+I*A,this.vz=u*b+S*A,this.x+=this.vx*t,this.z+=this.vz*t,this.yawRateSmoothed+=(y-this.yawRateSmoothed)*(1-Math.exp(-8*t)),this.accelSmoothed+=(T-this.accelSmoothed)*(1-Math.exp(-4*t));let N=this.updateTrackInfo();if(this.collideWalls(N,t),this.vF=this.vx*c+this.vz*u,this.vL=this.vx*I+this.vz*S,this.wheelspin=o>.8&&b<12&&!this.boosting?(1-Math.max(b,0)/12)*4:0,this.slip=E+this.wheelspin+(l&&Math.abs(b)>6?2:0),!d){let U=.012;this.slip>3&&this.onRoad&&(U+=n.nitro.chargeDrift*_t((this.slip-3)/6,0,1)),this.slipstream&&(U+=n.nitro.chargeSlip*1.3),this.nitro=Math.min(1,this.nitro+U*t)}this.wheelAngle+=(b/this.spec.wheelR+this.wheelspin*8)*t,this.updateDrivetrain(t,o)}collideWalls(t,e){let n=this.track,s=Ie,r=n.barrierLat-this.spec.halfWidth,o=Math.abs(t.lat);if(o<=r)return;let a=Math.sign(t.lat),l=n.rx[t.idx]*a,c=n.rz[t.idx]*a,u=o-r;this.x-=l*u,this.z-=c*u,this.lat=a*r;let h=this.vx*l+this.vz*c;if(h>0){this.vx-=l*h*(1+s.wallRestitution),this.vz-=c*h*(1+s.wallRestitution);let p=_t(h/30,0,.4);this.vx*=1-p,this.vz*=1-p,this.wallHit=h}let d=Math.abs(this.vx*n.tx[t.idx]+this.vz*n.tz[t.idx]);h<2&&d>3&&(this.wallScrape=_t(d/25,0,1),this.vx*=1-Math.min(.9,1.6*e),this.vz*=1-Math.min(.9,1.6*e));let f=oi(this.yaw-n.yaw[t.idx]);Math.abs(f)<Math.PI*.6&&(this.yaw-=f*_t(.02+h*.015,0,.25))}updateDrivetrain(t,e){let n=Ie,s=Math.abs(this.vF)/(2*Math.PI*this.spec.wheelR)*60,r=()=>n.gears[this.gear-1]*n.finalDrive,o=s*r();o>n.shiftUp&&this.gear<n.gears.length?(this.gear++,o=s*r()):o<n.shiftDown&&this.gear>1&&(this.gear--,o=s*r());let a=_t(1-Math.abs(this.vF)/12,0,1),l=Math.max(o,n.rpmIdle+(n.rpmMax-600-n.rpmIdle)*e*a);this.rpm=this.rpm+(l-this.rpm)*(1-Math.exp(-(e>0?7:3.5)*t))}};var Kx={},Fo=class{constructor(t,e,n={}){this.car=t,this.track=e,this.pace=n.pace??.95,this.lineOffset=n.lineOffset??0,this.lookBias=n.lookBias??1,this.stuckT=0,this.reverseT=0,this.revSteer=1,this.strikes=0}control(t,e){let n=this.car,s=this.track,r=s.length,o=this.pace;if(e&&e.rubber){let S=e.playerProgress-n.progress;o*=1+_t(S/800,-e.rubber,e.rubber)}let a=Math.max(n.vF,0);if(a>15&&(this.strikes=0),this.reverseT>0)return this.reverseT-=t,n.input={throttle:0,brake:1,steer:this.revSteer,handbrake:!1,nitro:!1},n.input;if(e&&e.racing&&a<1.5?this.stuckT+=t:this.stuckT=0,this.stuckT>mn.stuckTime)if(this.stuckT=0,this.strikes<2)this.reverseT=1.3,this.revSteer=Math.sign(n.steer||1),this.strikes++;else{let S=s.lineAt(n.s,{});n.place(S,6),this.strikes=0}let l=_t(mn.lookNear+a*mn.lookSpeed*this.lookBias,mn.lookNear,mn.lookFar),c=this.lineOffset;if(e)for(let S of e.cars){if(S===n)continue;let b=S.s-n.s;if(b>r/2&&(b-=r),b<-r/2&&(b+=r),b<=0||b>mn.avoidDist)continue;let A=S.lat-n.lat;Math.abs(A)<2.4&&(c+=(A>=0?-1:1)*mn.avoidSide*(1-b/mn.avoidDist))}c=_t(c,-(s.halfWidth-1.7),s.halfWidth-1.7);let u=s.lineAt(n.s+l,Kx),h=u.idx,d=u.x+s.rx[h]*c,f=u.z+s.rz[h]*c,p=Math.atan2(d-n.x,f-n.z),x=oi(p-n.yaw),g=_t(x*mn.steerGain,-1,1),y=s.speedAt(n.s+Math.max(l,12))*o-a,_,v;if(y>1.5?(_=1,v=0):y<-2?(_=0,v=_t(-y/6,.25,1)):(_=_t(.55+y*.4,0,1),v=0),a<4&&(_=1,v=0),e&&_>0)for(let S of e.cars){if(S===n)continue;let b=S.s-n.s;if(b>r/2&&(b-=r),b<-r/2&&(b+=r),b>0&&b<mn.liftDist&&Math.abs(S.lat-n.lat)<2.2&&S.vF<n.vF+2){_=Math.min(_,.45),n.vF-S.vF>6&&(v=Math.max(v,.3));break}}let I=n.nitro>.45&&a>45&&s.speedAt(n.s+100)>Ie.vMax*.97;return n.input={throttle:_,brake:v,steer:g,handbrake:!1,nitro:I},n.input}};var Jx=[[-2.32,.84,.34,.84],[-2.18,.94,.27,.92],[-1.68,.97,.23,.96],[-1.05,.96,.22,.94],[-.35,.9,.21,.89],[.45,.9,.21,.86],[1.25,.95,.22,.85],[1.78,.92,.25,.77],[2.14,.8,.3,.63],[2.34,.54,.34,.49]],Qx=[[-1.6,.56,.89,.94],[-1.18,.64,.91,1.09],[-.68,.68,.91,1.22],[-.08,.67,.89,1.23],[.52,.62,.86,1.09],[1.06,.53,.79,.87]],jx=[[-1.08,.55,1.05,1.12],[-.68,.62,1.17,1.242],[-.08,.61,1.18,1.252],[.5,.54,1.06,1.125]],Cu=1.42,Iu=-1.44,Pu=.86,ko=Ie.wheelR,Lu=.365,ty=.435,Uu=.15;function Mc(i,t,e=.024){let n=new D(...i),s=new D(...t),r=s.clone().sub(n),o=new Qt(e,e,r.length(),8);return o.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),r.normalize())),o.translate((n.x+s.x)/2,(n.y+s.y)/2,(n.z+s.z)/2),o}var Oo=null;function ey(){if(Oo)return Oo;let i=(g,m,y)=>Do(g.map(([_,v,I,S])=>({z:_,pts:Lo(v,I,S,m,y)}))),t=i(Jx,13,{lean:.12,nLow:3.4,nHigh:2.3}),e=i(Qx,10,{lean:.1,nLow:2.6,nHigh:2.1}),n=i(jx,8,{lean:.08,nLow:2.4,nHigh:2}),s=new si;s.absarc(0,0,ty,-.06,Math.PI+.06,!1),s.lineTo(-Lu,-.02),s.absarc(0,0,Lu,Math.PI+.06,-.06,!0),s.closePath();let r=new Ei(s,{depth:Uu,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:2,curveSegments:22});r.rotateY(Math.PI/2);let o=new Qt(.365,.365,.32,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2),a=[];for(let g of[-1,1])a.push(Mc([g*.51,.82,1.01],[g*.53,1.1,.46],.02)),a.push(Mc([g*.61,.89,-.18],[g*.59,1.19,-.22],.019)),a.push(Mc([g*.58,.91,-1.24],[g*.55,1.13,-.82],.028));let l=fe(a),c=[new Ht(1.66,.09,.3).translate(0,.29,-2.24)];for(let g of[-.54,-.2,.2,.54])c.push(new Ht(.032,.17,.34).translate(g,.28,-2.27));let u=fe(c),h=[];for(let g=0;g<5;g++){let m=-.88-g*.14,y=1.11-g*.042,_=.78-g*.04;h.push(new Ht(_,.022,.075).rotateX(.28).translate(0,y,m))}let d=fe(h),f=Ls({radius:ko,width:.27,rimRatio:.69,offroad:!1}),p=(g,m,y)=>new Ht(g,m,y),x=new Ut({map:Po(),metalness:.85,roughness:.38});return Oo={bodyGeo:t,cabinGeo:e,roofGeo:n,archGeo:r,linerGeo:o,pillarsGeo:l,diffuserGeo:u,louversGeo:d,wheel3D:f,tireMat:new Ut({color:2500912,roughness:.78,metalness:.04,envMapIntensity:.45}),rimBarrelMat:new Ut({color:4738650,metalness:.92,roughness:.22,envMapIntensity:1.35}),rimSpokeMat:new Ut({color:15001840,metalness:.96,roughness:.16,envMapIntensity:1.5}),lugMat:new Ut({color:14032430,metalness:.75,roughness:.28}),discMat:x,caliperMat:new Ut({color:15777300,roughness:.3,metalness:.45}),glassMat:new Je({color:594716,metalness:.12,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.78,envMapIntensity:1.9,depthWrite:!1}),carbonMat:new Ut({color:1448224,roughness:.42,metalness:.28,envMapIntensity:.7}),darkInnerMat:new Ut({color:855828,roughness:.92,metalness:.04,envMapIntensity:.25,side:Ce}),chromeMat:new Ut({color:14212324,metalness:1,roughness:.14,envMapIntensity:1.5}),headHousingMat:new Ut({color:724242,roughness:.3,metalness:.6}),headDrlMat:new Ut({color:16777215,emissive:new At(.95,.98,1),emissiveIntensity:3.4,roughness:.1}),headLensMat:new Ut({color:15660799,emissive:new At(1,.96,.88),emissiveIntensity:2.6,roughness:.1}),flameMat:new Ut({color:0,emissive:new At(.32,.72,1),emissiveIntensity:7,transparent:!0,opacity:.88,depthWrite:!1,blending:_i}),splitter:p(1.8,.038,.32),canard:p(.032,.095,.22),skirt:p(.07,.075,2.34),intakeRecess:p(.045,.22,.44),intakeBlade:p(.03,.24,.07),grille:p(1.06,.15,.08),rearMesh:p(1.62,.22,.06),mirror:p(.18,.068,.11),stalk:p(.12,.025,.04),wing:p(1.6,.034,.32),wingEnd:p(.028,.15,.38),strut:p(.034,.22,.14),seatBack:p(.34,.42,.1),dash:p(1.06,.14,.28),exhaustOut:new Qt(.056,.06,.2,14).rotateX(Math.PI/2),exhaustIn:new Qt(.044,.044,.21,12).rotateX(Math.PI/2),flame:new Gn(.1,.78,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.39),tailBar:p(1.56,.034,.05),tailLamp:p(.38,.075,.055),brakeCenter:p(.28,.025,.04),headBucket:p(.42,.075,.18),drlStrip:p(.38,.022,.035),projector:new Qt(.028,.028,.04,12).rotateX(Math.PI/2),hoodVent:p(.56,.018,.26)},Oo}function Nu(i){let t=ey(),e=new te,n=new te;e.add(n),e.add(wi(2.42,5.15,.88));let s=new Je({color:i,metalness:.72,roughness:.22,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.45}),r=(u,h,d,f,p,x=n,g=!0)=>{let m=new ot(u,h);return m.position.set(d,f,p),m.castShadow=g,m.receiveShadow=!1,x.add(m),m};r(t.bodyGeo,s,0,0,0),r(t.roofGeo,s,0,0,0),r(t.pillarsGeo,t.carbonMat,0,0,0),r(t.cabinGeo,t.glassMat,0,0,0,n,!1);for(let u of[-1,1])r(t.seatBack,t.darkInnerMat,u*.28,.92,-.36,n,!1).rotation.x=-.22;r(t.dash,t.darkInnerMat,0,.86,.42,n,!1),r(t.louversGeo,t.carbonMat,0,0,0,n,!1),r(t.hoodVent,t.carbonMat,0,.81,1.46,n,!1).rotation.x=.14;for(let u of[Cu,Iu])for(let h of[-1,1])r(t.archGeo,s,h>0?.82:-(.82+Uu),ko,u),r(t.linerGeo,t.darkInnerMat,h*.82,ko,u,n,!1);r(t.splitter,t.carbonMat,0,.23,2.22),r(t.grille,t.darkInnerMat,0,.37,2.31,n,!1),r(t.diffuserGeo,t.carbonMat,0,0,0),r(t.rearMesh,t.darkInnerMat,0,.67,-2.3,n,!1);for(let u of[-1,1]){r(t.canard,t.carbonMat,u*.9,.275,2.2),r(t.skirt,t.carbonMat,u*.91,.22,.04);let h=r(t.intakeRecess,t.darkInnerMat,u*.88,.56,-.54,n,!1);h.rotation.x=.16;let d=r(t.intakeBlade,s,u*.915,.56,-.35);d.rotation.x=.2,r(t.mirror,s,u*.96,.95,.64),r(t.stalk,t.carbonMat,u*.87,.91,.64);let f=r(t.headBucket,t.headHousingMat,u*.52,.575,2.04,n,!1);f.rotation.x=.3,f.rotation.y=u*.18;let p=r(t.drlStrip,t.headDrlMat,u*.53,.585,2.13,n,!1);p.rotation.y=u*.2,p.rotation.z=-u*.1,r(t.projector,t.headLensMat,u*.47,.605,2.09,n,!1),r(t.projector,t.headLensMat,u*.58,.612,2.06,n,!1),r(t.exhaustOut,t.chromeMat,u*.3,.34,-2.35),r(t.exhaustIn,t.darkInnerMat,u*.3,.34,-2.36,n,!1),r(t.strut,t.carbonMat,u*.52,.94,-2.04),r(t.wingEnd,t.carbonMat,u*.8,1.04,-2.1)}r(t.wing,t.carbonMat,0,1.05,-2.1).rotation.x=.09;let o=new Ut({color:5769228,emissive:new At(1,.06,.04),emissiveIntensity:1.8,roughness:.22});r(t.tailBar,o,0,.77,-2.32,n,!1);for(let u of[-1,1])r(t.tailLamp,o,u*.6,.77,-2.31,n,!1);r(t.brakeCenter,o,0,.86,-2.26,n,!1);let a=[];for(let u of[-1,1]){let h=r(t.flame,t.flameMat,u*.3,.34,-2.42,n,!1);h.scale.setScalar(.001),a.push(h)}let l=[],c=t.wheel3D;for(let[u,h]of[[Cu,!0],[Iu,!1]])for(let d of[-1,1]){let f=new te;f.position.set(d*Pu,ko,u);let p=new te;f.add(p);let x=new te;d<0&&(x.rotation.y=Math.PI),p.add(x);let g=new ot(c.tireGeo,t.tireMat);g.castShadow=!0,x.add(g),x.add(new ot(c.barrelGeo,t.rimBarrelMat)),x.add(new ot(c.spokeGeo,t.rimSpokeMat)),x.add(new ot(c.lugGeo,t.lugMat)),x.add(new ot(c.discGeo,t.discMat));let m=new te;d<0&&(m.rotation.y=Math.PI),m.add(new ot(c.caliperGeo,t.caliperMat)),f.add(m),n.add(f),l.push({pivot:f,spin:p,front:h,x:d*Pu,z:u})}return{root:e,body:n,wheels:l,flames:a,tailMat:o,paint:s,kind:"sport"}}function dr(i,t,e,n){i.root.position.set(t.x,t.y,t.z),i.root.rotation.y=t.yaw;let s=Sc(-t.accelSmoothed*.006,-.05,.06),r=Sc(t.yawRateSmoothed*t.vF*.0038,-.075,.075);i.body.rotation.x=Du(i.body.rotation.x,s,6,e),i.body.rotation.z=Du(i.body.rotation.z,r,6,e);let o=(t.onCurb?.022:t.onRoad?0:.014)*Sc(Math.abs(t.vF)/30,0,1);i.body.position.y=o*Math.sin(n*55+t.x);for(let a of i.wheels)a.front&&(a.pivot.rotation.y=t.steer*.9),a.spin.rotation.x=t.wheelAngle;if(i.tailMat&&(i.tailMat.emissiveIntensity=t.braking?6.5:t.boosting?2.8:1.7),i.flames&&i.flames.length){let a=t.boosting?.8+Math.random()*.55:.001;for(let l of i.flames)l.scale.set(a,a,a*(.85+Math.random()*.65))}}function Sc(i,t,e){return i<t?t:i>e?e:i}function Du(i,t,e,n){return i+(t-i)*(1-Math.exp(-e*n))}var xt=lr,Hu="#9cd6a6",zu="#e48566",ny="#cf7458",Fu="#f28bb2",Vu="#f2cf24",Ec="#f7f7f2",Ou="rgba(26,28,32,0.82)",Gu=xt.clearance+xt.hullH,fr=Gu+xt.deckT,pr=xt.wheelR+xt.bandT,ku=xt.outerR+.004;function Ds(i,t,e,n,s,r,o,a){let l=new Path2D;l.moveTo(0,-s),l.bezierCurveTo(n*1.05,-s*.42,n*.95,s*.48,0,s),l.bezierCurveTo(-n*.95,s*.48,-n*1.05,-s*.42,0,-s),i.save(),i.translate(t,e),i.rotate(r),i.clip(l),i.strokeStyle=Ou,i.lineWidth=a*1.1,i.lineCap="round",i.beginPath(),i.moveTo(0,-s*.85),i.quadraticCurveTo(n*.12,0,0,s*.85),i.stroke(),i.lineWidth=a*.85;let c=11;for(let u=0;u<c;u++){let d=(u/(c-1)*2-1)*s*.82,f=(o()-.5)*s*.08;i.beginPath(),i.moveTo(-n*.88,d-s*.14+f),i.lineTo(n*.88,d+s*.14-f),i.stroke()}i.restore(),i.save(),i.translate(t,e),i.rotate(r),i.strokeStyle=Ou,i.lineWidth=a*1.35,i.stroke(l),i.restore()}function Ho(i,t,e,n){i.beginPath();for(let s=0;s<6;s++){let r=s/6*le+Math.PI/6,o=t+Math.cos(r)*n,a=e+Math.sin(r)*n;s===0?i.moveTo(o,a):i.lineTo(o,a)}i.closePath()}function Wu(i,t,e,n,s,r){i.fillStyle=Hu,i.fillRect(t,e,n,s);for(let o=0;o<3200;o++){let a=t+r()*n,l=e+r()*s;i.fillStyle=r()<.52?"rgba(255,255,255,0.13)":"rgba(58,108,68,0.09)",i.fillRect(a,l,.011,.011)}}function iy(i){let e=1024/xt.deckW,n=Math.round(e*xt.deckL),s=Ee(1024,n),r=s.getContext("2d");r.setTransform(e,0,0,e,1024/2,n/2);let o=xt.deckW/2,a=xt.deckL/2;Wu(r,-o-.05,-a-.05,xt.deckW+.1,xt.deckL+.1,i),r.strokeStyle="rgba(255,255,255,0.38)",r.lineWidth=.025,r.strokeRect(-o+.015,-a+.015,xt.deckW-.03,xt.deckL-.03);let l=(h,d,f)=>{r.strokeStyle=Ec,r.lineWidth=.022,Ho(r,h,d,f),r.stroke(),r.lineWidth=.011,Ho(r,h,d,f-.05),r.stroke()};l(0,-a+.02,.34),l(-o+.06,-a+.16,.24),l(o-.06,-a+.16,.24),l(-o+.04,.22,.22),l(o-.04,.22,.22);let c=(h,d,f)=>{r.beginPath(),r.moveTo(h-f,d-f*.8),r.lineTo(h,d+f*.5),r.lineTo(h+f,d-f*.8),r.lineTo(h+f*.62,d-f*.8),r.lineTo(h,d+f*.02),r.lineTo(h-f*.62,d-f*.8),r.closePath(),r.fillStyle=zu,r.fill(),r.strokeStyle=Ec,r.lineWidth=.016,r.stroke()};c(-.18,.3,.13),c(-.18,.44,.13);let u=(h,d)=>{r.beginPath(),r.arc(h,d,.118,0,le),r.fillStyle="#fdf0f4",r.fill(),r.strokeStyle="rgba(210,120,150,0.35)",r.lineWidth=.008,r.stroke(),r.beginPath(),r.arc(h,d,.094,0,le),r.strokeStyle=Fu,r.lineWidth=.026,r.stroke(),r.strokeStyle=Fu,r.lineWidth=.012;for(let f=0;f<12;f++){let p=f/12*le;r.beginPath(),r.moveTo(h+Math.cos(p)*.038,d+Math.sin(p)*.038),r.lineTo(h+Math.cos(p)*.072,d+Math.sin(p)*.072),r.stroke()}r.beginPath(),r.arc(h,d,.034,0,le),r.fillStyle=Vu,r.fill(),r.strokeStyle="#d49d00",r.lineWidth=.008,r.stroke()};return u(-o+.22,a-.18),u(o-.22,a-.18),r.save(),r.translate(-o+.44,a-.36),r.rotate(Math.PI-.12),r.scale(.001,.001),r.fillStyle="#dd6540",r.font='italic 800 156px "Helvetica Neue", "PingFang SC", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("12",0,0),r.restore(),Ds(r,-.44,.36,.22,.1,.24,i,.005),Ds(r,.48,-.22,.15,.09,-.35,i,.005),Ds(r,-.48,-.26,.15,.09,.45,i,.005),Ds(r,.46,.22,.12,.08,.18,i,.005),s}function sy(i){let e=2048/xt.hullW,n=Math.round(e*xt.hullH),s=Ee(2048,n),r=s.getContext("2d");r.setTransform(e,0,0,-e,2048/2,n/2);let o=xt.hullW/2,a=xt.hullH;Wu(r,-o-.05,-a*.5-.05,xt.hullW+.1,a+.1,i);let l=r.createLinearGradient(0,a*.5,0,a*.22);l.addColorStop(0,"rgba(35,62,42,0.22)"),l.addColorStop(1,"rgba(35,62,42,0.0)"),r.fillStyle=l,r.fillRect(-o,a*.22,xt.hullW,a*.28),r.strokeStyle=Ec,r.lineWidth=.022;for(let c=0;c<3;c++){let u=-o+.1+c*.075;r.beginPath(),r.moveTo(u,-a*.4),r.lineTo(u+.075,a*.4),r.stroke()}for(let c=0;c<3;c++){let u=-.055+c*.055;r.beginPath(),r.moveTo(o-.36,u),r.lineTo(o-.08,u),r.stroke()}r.lineWidth=.014,r.beginPath(),r.arc(0,.01,.085,0,le),r.stroke(),Ho(r,0,.01,.062),r.stroke(),Ho(r,0,.01,.034),r.stroke();for(let c of[-1,1]){for(let u=0;u<4;u++){let h=.3+u*.11,d=.095+u*.017;r.beginPath(),r.moveTo(c*.08,.01+u*.008),r.bezierCurveTo(c*h*.45,d*1.08,c*h*.8,d*.88,c*h,.01+u*.012),r.stroke()}for(let u=0;u<4;u++){let h=c*(.12+u*.1);r.beginPath(),r.arc(h+c*.05,-.068,.048,Math.PI,0,c<0),r.stroke()}}return r.beginPath(),r.moveTo(-.4,-.032),r.lineTo(.4,-.032),r.lineTo(.33,-a*.5),r.lineTo(-.33,-a*.5),r.closePath(),r.fillStyle=ny,r.fill(),s}function ry(i,t,e){let s=Math.round(512*(e/t)),r=Ee(512,s),o=r.getContext("2d"),a=512/t;o.setTransform(a,0,0,-a,512/2,s/2),o.fillStyle="#a87652",o.fillRect(-t,-e,2*t,2*e);for(let l=-t*.5;l<t*.5;l+=.028)o.fillStyle="rgba(72,42,20,0.06)",o.fillRect(l,-e*.5,.012,e);for(let l=0;l<2e3;l++){let c=(i()*2-1)*t*.5,u=(i()*2-1)*e*.5;o.strokeStyle=i()<.5?"rgba(65,36,18,0.16)":"rgba(255,232,202,0.16)",o.lineWidth=.0038,o.beginPath(),o.moveTo(c,u),o.lineTo(c+(i()-.5)*.045,u+(i()-.5)*.012),o.stroke()}return o.strokeStyle="rgba(55,30,12,0.22)",o.lineWidth=.035,o.strokeRect(-t*.5+.01,-e*.5+.01,t-.02,e-.02),Ds(o,(i()-.5)*t*.22,(i()-.5)*e*.14,t*.21,e*.28,(i()-.5)*.65,i,.006),i()<.65&&Ds(o,(i()-.5)*t*.42,(i()-.5)*e*.34,t*.11,e*.13,(i()-.5)*.9,i,.005),r}function oy(){let i=Ee(256,32),t=i.getContext("2d");t.fillStyle="#c8a07c",t.fillRect(0,0,256,32),t.fillStyle="#5a3a22";for(let e=0;e<256;e+=12)t.beginPath(),t.arc(e+6,16,4.2,0,le),t.fill();return t.fillStyle="#b4825c",t.fillRect(0,0,256,5),t.fillRect(0,27,256,5),be(i,{srgb:!0,aniso:4})}function ay(){let i=Ee(256,64),t=i.getContext("2d");t.fillStyle=zu,t.fillRect(0,0,256,64);for(let e=0;e<64;e+=3)t.fillStyle=e%6===0?"rgba(130,52,32,0.12)":"rgba(255,220,196,0.10)",t.fillRect(0,e,256,1.5);return be(i,{srgb:!0,aniso:4})}function Bu(i,t){let e=t*.5,n=[new X(.032,-e*.55),new X(i*.72,-e*.55),new X(i*.8,-e*.96),new X(i,-e*.96),new X(i,-e*.62),new X(i-.012,-e*.45),new X(i-.012,e*.45),new X(i,e*.62),new X(i,e*.96),new X(i*.8,e*.96),new X(i*.72,e*.55),new X(.032,e*.55)],s=[new zn(n,32).rotateZ(-Math.PI/2)];for(let r=0;r<6;r++){let o=r/6*le,a=new Ht(t*.72,i*.68,.018);a.translate(0,i*.42,0),a.rotateX(o),s.push(a)}return fe(s)}function ly(i,t,e){let n=i*.72,s=t*.5,r=[new X(n,-s),new X(i,-s),new X(i,s),new X(n,s),new X(n,-s)];return new zn(r,18).rotateX(Math.PI/2-e)}var Bo=null;function cy(){if(Bo)return Bo;let i=rn(20241129),t=8,e=be(iy(i),{srgb:!0,aniso:t,clampU:!0,clampV:!0}),n=sy(i),s=be(n,{srgb:!0,aniso:t,clampU:!0,clampV:!0}),r=s.clone();r.repeat.x=-1,r.offset.x=1,r.needsUpdate=!0;let o=ai(128,.55,36,12);o.repeat.set(4,4);let a=ai(128,.85,22,19);a.repeat.set(2,2);let l=oy(),c=ay(),u=xt.turretW,h=xt.turretD,d=xt.turretH,f=xt.wall,p=(k,O)=>be(ry(i,k,O),{srgb:!0,aniso:t,clampU:!0,clampV:!0}),x=k=>new Ut(k),g=x({color:10908752,roughness:.92,normalMap:a,normalScale:new X(.35,.35)}),m=x({map:l,roughness:.94}),y=x({color:14453868,roughness:.88}),_=x({color:16053487,roughness:.78,normalMap:o,normalScale:new X(.3,.3)}),v=x({color:new At(Hu),roughness:.76,normalMap:o,normalScale:new X(.28,.28)}),I=(k,O)=>x({map:p(k,O),roughness:.9,normalMap:a,normalScale:new X(.35,.35)}),S=(k,O,Q,V)=>{let dt=[g,g,m,g,g,g];return dt[V]=I(V<2?Q:k,O),dt[V===0?1:V===1?0:V===4?5:4]=y,dt},b=k=>new Qt(.068,.074,k+.02,20).rotateZ(-Math.PI/2),A=new Qt(.024,.024,.28,12).rotateZ(-Math.PI/2),E=k=>{let O=new si,Q=xt.wheelZ,V=k-.008;O.absarc(-Q,0,V+xt.bandT*1.25,Math.PI/2,3*Math.PI/2,!1),O.lineTo(Q,-(V+xt.bandT*1.25)),O.absarc(Q,0,V+xt.bandT*1.25,-Math.PI/2,Math.PI/2,!1),O.lineTo(-Q,V+xt.bandT*1.25);let dt=new Es;return dt.absarc(-Q,0,V-.002,Math.PI/2,3*Math.PI/2,!1),dt.lineTo(Q,-(V-.002)),dt.absarc(Q,0,V-.002,-Math.PI/2,Math.PI/2,!1),dt.lineTo(-Q,V-.002),O.holes.push(dt),O},M=new Ei(E(xt.wheelR),{depth:xt.bandW*1.25,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:28});M.rotateY(Math.PI/2),M.translate(-xt.bandW*.625,0,0);let T=new Qt(xt.swabR,xt.swabR,xt.swabLen,8);T.translate(0,xt.swabLen/2,0);let L=new Wn(xt.headR,14,10);L.scale(1.04,1.38,1.04),L.translate(0,xt.swabLen,0);let N=new Wn(1,10,8),U=un("XJSCF \xB7 3V",{w:256,h:64,bg:"#15171b",fg:"#e0e2e6",accent:"#f0b81a",font:700});return Bo={hull:new Ht(xt.hullW,xt.hullH,xt.hullL),hullMats:[x({map:r,roughness:.76,normalMap:o,normalScale:new X(.24,.24)}),x({map:s,roughness:.76,normalMap:o,normalScale:new X(.24,.24)}),v,_,v,v],deck:new Ht(xt.deckW,xt.deckT,xt.deckL),deckMats:[_,_,x({map:e,roughness:.72,normalMap:o,normalScale:new X(.22,.22)}),v,_,_],turret:{front:new Ht(u,d,f),frontMats:S(u,d,f,4),rear:new Ht(u,d,f),rearMats:S(u,d,f,5),left:new Ht(f,d,h-2*f),leftMats:S(f,d,h-2*f,0),right:new Ht(f,d,h-2*f),rightMats:S(f,d,h-2*f,1),floor:new Ht(u-2*f,.012,h-2*f)},kraft:g,salmon:y,foamWhite:_,foamGreen:v,barrel:ly(xt.barrelR*1.15,xt.barrelLen,xt.barrelPitch),barrelMat:new Je({color:15791864,roughness:.16,metalness:0,clearcoat:.9,clearcoatRoughness:.08,transparent:!0,opacity:.78,envMapIntensity:1.4,depthWrite:!1}),collarGeo:new ws(xt.barrelR*1.35,.016,8,16),wheel:Bu(xt.wheelR,xt.wheelW),outerWheel:Bu(xt.outerR,xt.outerW),hub:b(xt.wheelW),outerHub:b(xt.outerW),hole:A,wheelMat:new Je({color:16251386,roughness:.24,metalness:.02,clearcoat:.85,clearcoatRoughness:.12,transparent:!0,opacity:.92,envMapIntensity:1.25}),hubMat:x({color:16777215,roughness:.35}),holeMat:x({color:8293004,roughness:.45,metalness:.3}),band:M,bandMat:x({color:new At(Vu),roughness:.68,metalness:.02}),axle:new Qt(xt.axleR,xt.axleR,2.66,12).rotateZ(-Math.PI/2),stub:new Qt(.018,.018,.52,8).rotateZ(-Math.PI/2),axleGreen:x({color:5030504,roughness:.32}),axleMetal:x({color:13686492,metalness:.95,roughness:.24}),block:new Ht(xt.blockW,xt.blockH,xt.blockL),blockMat:x({map:c,roughness:.78}),corner:new Ht(.24,.24,.22),cornerMat:x({map:c,color:15780792,roughness:.82}),battery:new Ht(.8,.2,.42),batteryMats:(()=>{let k=x({color:1711136,roughness:.42}),O=x({map:U,roughness:.45});return[k,k,k,k,O,k]})(),yellow:new Ht(.46,.34,.3),yellowMat:x({color:15776804,roughness:.88,normalMap:o,normalScale:new X(.35,.35)}),stick:T,head:L,stickMat:x({color:15920610,roughness:.58}),cottonMat:x({color:16645367,roughness:.98,normalMap:o,normalScale:new X(.4,.4)}),glue:N,glueMat:new Je({color:16250608,roughness:.22,clearcoat:.95,clearcoatRoughness:.08,transparent:!0,opacity:.88,envMapIntensity:1.3})},Bo}function Xu(){let i=cy(),t=new te,e=new te;t.add(e),t.add(wi(2.75,2.3,.8));let n=(S,b,A,E,M,T=e)=>{let L=new ot(S,b);return L.position.set(A,E,M),L.castShadow=!0,L.receiveShadow=!0,T.add(L),L};n(i.hull,i.hullMats,0,xt.clearance+xt.hullH/2,0),n(i.deck,i.deckMats,0,Gu+xt.deckT/2,0),n(i.battery,i.batteryMats,0,xt.clearance-.1,.22),n(i.yellow,i.yellowMat,0,.19,-.22);let s=new We(i.corner,i.cornerMat,4);{let S=new ue,b=0;for(let A of[-1,1])for(let E of[-1,1])S.makeTranslation(A*.96,xt.clearance-.12,E*xt.outerZ),s.setMatrixAt(b++,S)}s.castShadow=!0,e.add(s),n(i.axle,i.axleGreen,0,pr,xt.wheelZ),n(i.axle,i.axleMetal,0,pr,-xt.wheelZ);for(let S of[-1,1])for(let b of[-1,1])n(i.stub,i.axleMetal,S*.95,ku,b*xt.outerZ);let r=new We(i.block,i.blockMat,6);{let S=new ue,b=0;for(let A of[-1,1])for(let E of xt.blockZ)S.makeTranslation(A*xt.blockX,fr+xt.blockH/2,E),r.setMatrixAt(b++,S)}r.castShadow=!0,r.receiveShadow=!0,e.add(r);let o=xt.turretZ,a=xt.turretW,l=xt.turretD,c=xt.turretH,u=xt.wall,h=fr+c/2;n(i.turret.front,i.turret.frontMats,0,h,o+l/2-u/2),n(i.turret.rear,i.turret.rearMats,0,h,o-l/2+u/2),n(i.turret.left,i.turret.leftMats,a/2-u/2,h,o),n(i.turret.right,i.turret.rightMats,-a/2+u/2,h,o),n(i.turret.floor,i.salmon,0,fr+.008,o);let d=34,f=new We(i.glue,i.glueMat,d);{let S=rn(77),b=new ue,A=new Ge,E=new Qe,M=new D,T=0,L=(N,U,k=1)=>{if(T>=d||S()<.14)return;let O=(.011+S()*.014)*k;E.set(S()*1.2,S()*3,S()*1.2),A.setFromEuler(E),M.set(O*(.8+S()*.8),O*.55,O*(.8+S()*.8)),b.compose(new D(N+(S()-.5)*.018,fr+c-.002,U+(S()-.5)*.018),A,M),f.setMatrixAt(T++,b)};for(let N=0;N<8;N++){let U=(N/7-.5)*(a-.06);L(U,o+l/2-.01,1),L(U,o-l/2+.01,1)}for(let N=0;N<8;N++){let U=(N/7-.5)*(l-.06);L(a/2-.01,o+U,1),L(-a/2+.01,o+U,1)}for(let N of[-1,1])for(let U of[-1,1])L(N*(a/2-.015),o+U*(l/2-.015),1.5);f.count=T}f.castShadow=!0,e.add(f);let p=xt.barrelPitch,x=new D(0,Math.sin(p),Math.cos(p)),g=new D(...xt.barrelTip),m=g.clone().addScaledVector(x,-xt.barrelLen/2),y=n(i.barrel,i.barrelMat,m.x,m.y,m.z);y.castShadow=!1;for(let S of[o+l/2,o-l/2]){let b=(S-g.z)/x.z,A=g.y+x.y*b,E=n(i.collarGeo,i.glueMat,0,A,S);E.rotation.x=-p,E.castShadow=!1}let _=new We(i.stick,i.stickMat,6),v=new We(i.head,i.cottonMat,6);{let S=rn(99),b=new ue,A=new Ge,E=new Qe,M=new D(1,1,1);[[a/2-.045,o+l/2-.045,1],[-a/2+.045,o+l/2-.045,1],[a/2-.045,o-l/2+.045,1],[-a/2+.045,o-l/2+.045,1],[a/2-.015,o-l/2+.12,1.15],[a/2-.11,o-l/2+.015,1.1]].forEach(([L,N,U],k)=>{let O=k>=4;E.set((S()-.5)*.14+(O?.3:0),S()*6,(O?.4:0)+(S()-.5)*.14),A.setFromEuler(E),M.set(1,U,1),b.compose(new D(L,fr+c-(O?.2:.15),N),A,M),_.setMatrixAt(k,b),v.setMatrixAt(k,b)})}_.castShadow=!0,v.castShadow=!0,e.add(_,v);let I=[];for(let[S,b,A]of[[1,xt.wheelZ,"in"],[-1,xt.wheelZ,"in"],[1,-xt.wheelZ,"in"],[-1,-xt.wheelZ,"in"],[1,xt.outerZ,"out"],[-1,xt.outerZ,"out"],[1,-xt.outerZ,"out"],[-1,-xt.outerZ,"out"]]){let E=A==="in",M=new te;M.position.set(S*(E?xt.wheelX:xt.outerX),E?pr:ku,b);let T=new te;M.add(T);let L=new ot(E?i.wheel:i.outerWheel,i.wheelMat);L.castShadow=!0,T.add(L),T.add(new ot(E?i.hub:i.outerHub,i.hubMat)),T.add(new ot(i.hole,i.holeMat)),e.add(M),I.push({pivot:M,spin:T,front:!1,x:M.position.x,z:b})}return n(i.band,i.bandMat,xt.wheelX,pr,0),n(i.band,i.bandMat,-xt.wheelX,pr,0),{root:t,body:e,wheels:I,flames:[],tailMat:null,paint:null,kind:"toy"}}function ee(i,t,e,n=8){let s=new D(...i),r=new D(...t),o=r.clone().sub(s),a=new Qt(e,e,o.length(),n);return a.applyQuaternion(new Ge().setFromUnitVectors(new D(0,1,0),o.normalize())),a.translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),a}function hy(i){let e=Ee(256,256),n=e.getContext("2d");return n.clearRect(0,0,256,256),n.beginPath(),n.arc(256/2,256/2,256*.47,0,le),n.fillStyle="#f5f3ec",n.fill(),n.save(),n.beginPath(),n.arc(256/2,256/2,256*.47,0,le),n.clip(),n.fillStyle="#d91e30",n.fillRect(0,256*.77,256,256*.11),n.fillStyle="#181a20",n.fillRect(0,256*.11,256,256*.065),n.restore(),n.lineWidth=7,n.strokeStyle="#14161b",n.beginPath(),n.arc(256/2,256/2,256*.455,0,le),n.stroke(),n.fillStyle="#14161b",n.font='italic 900 138px "Helvetica Neue", "PingFang SC", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),256/2-4,256/2+5),be(e,{srgb:!0,aniso:8,clampU:!0,clampV:!0})}var zo=null;function bc(){if(zo)return zo;let i=t=>new Ut(t);return zo={tireMat:i({color:2500912,roughness:.82,metalness:.03,envMapIntensity:.38}),rimBarrelMat:i({color:3817290,metalness:.88,roughness:.28,envMapIntensity:1.3}),rimSpokeMat:i({color:14081254,metalness:.92,roughness:.2,envMapIntensity:1.45}),lugMat:i({color:14856216,metalness:.78,roughness:.3}),discMat:i({map:Po(),metalness:.82,roughness:.4}),caliperMat:i({color:15082542,roughness:.36,metalness:.4}),glassMat:new Je({color:726560,metalness:.15,roughness:.05,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.82,envMapIntensity:1.85,depthWrite:!1}),darkInnerMat:i({color:987414,roughness:.94,envMapIntensity:.22,side:Ce}),trimMat:i({color:1974568,roughness:.62,metalness:.2,envMapIntensity:.5}),rubberMat:i({color:1447964,roughness:.94,envMapIntensity:.22}),steelMat:i({color:12765135,metalness:.94,roughness:.24}),darkSteelMat:i({color:2500912,metalness:.86,roughness:.38}),skidMat:i({color:11054776,metalness:.88,roughness:.34}),springMat:i({color:16736784,roughness:.34,metalness:.38}),seatMat:i({color:1711138,roughness:.86}),harnessMat:i({color:14032430,roughness:.65}),liveryWhite:i({color:15790574,roughness:.42,metalness:.12}),liveryDark:i({color:1711396,roughness:.48,metalness:.25}),headMat:i({color:15660287,emissive:new At(1,.96,.88),emissiveIntensity:3.4,roughness:.12}),fogMat:i({color:16773320,emissive:new At(1,.86,.48),emissiveIntensity:3,roughness:.15}),lightBarMat:i({color:15791871,emissive:new At(.92,.96,1),emissiveIntensity:4.2,roughness:.12}),amberMat:i({color:16755232,emissive:new At(1,.55,.05),emissiveIntensity:2.2,roughness:.2}),flameMat:i({color:0,emissive:new At(.32,.72,1),emissiveIntensity:6.5,transparent:!0,opacity:.86,depthWrite:!1,blending:_i}),flame:new Gn(.09,.65,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.32),roundel:t=>i({map:hy(t),transparent:!0,roughness:.48,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),suvWheel:Ls({radius:.42,width:.35,rimRatio:.56,offroad:!0}),buggyWheel:Ls({radius:.45,width:.4,rimRatio:.55,offroad:!0}),dakarWheel:Ls({radius:.45,width:.37,rimRatio:.57,offroad:!0})},zo}function wc(i,t,e,n,s,r,o){let a=[];for(let[l,c]of[[r,!0],[o,!1]])for(let u of[-1,1]){let h=new te;h.position.set(u*s,n,l);let d=new te;h.add(d);let f=new te;u<0&&(f.rotation.y=Math.PI),d.add(f);let p=new ot(e.tireGeo,i.tireMat);p.castShadow=!0,f.add(p),f.add(new ot(e.barrelGeo,i.rimBarrelMat)),f.add(new ot(e.spokeGeo,i.rimSpokeMat)),f.add(new ot(e.lugGeo,i.lugMat)),f.add(new ot(e.discGeo,i.discMat));let x=new te;u<0&&(x.rotation.y=Math.PI),x.add(new ot(e.caliperGeo,i.caliperMat)),h.add(x),t.add(h),a.push({pivot:h,spin:d,front:c,x:h.position.x,z:l})}return a}function uy(i,t){let e=new te,n=new ot(t.tireGeo,i.tireMat);return n.castShadow=!0,e.add(n),e.add(new ot(t.barrelGeo,i.rimBarrelMat)),e.add(new ot(t.spokeGeo,i.rimSpokeMat)),e.add(new ot(t.lugGeo,i.lugMat)),e}function qu(i,t,e){let n=new si;n.absarc(0,0,i,-.05,Math.PI+.05,!1),n.lineTo(-t,-.02),n.absarc(0,0,t,Math.PI+.05,-.05,!0),n.closePath();let s=new Ei(n,{depth:e,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2,curveSegments:20});return s.rotateY(Math.PI/2),s}function Us(i,t,e){return Do(i.map(([n,s,r,o])=>({z:n,pts:Lo(s,r,o,t,e)})))}function pt(i,t,e,n,s,r,o=!0){let a=new ot(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!1,i.add(a),a}function zt(i,t,e){return new Ht(i,t,e)}function Tc(i,t,e=6){let n=new te;n.add(new ot(zt(t,.11,.13),i.darkSteelMat));let s=(t-.16)/e;for(let r=0;r<e;r++){let o=-(t-.16)/2+s*(r+.5),a=new ot(zt(s*.72,.062,.03),i.lightBarMat);a.position.set(o,0,.06),n.add(a)}return n}function dy(i,t){let e=bc(),n=new te,s=new te;n.add(s),n.add(wi(2.75,5.45,.84));let r=new Je({color:i,metalness:.58,roughness:.3,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35}),o={lean:.04,nLow:5.2,nHigh:4.2},a=.42,l=.98,c=1.5,u=-1.5;pt(s,Us([[-2.4,.9,.7,1.12],[-2.28,.99,.6,1.2],[-1.5,1.01,.58,1.22],[-.82,.99,.58,1.22],[.65,.99,.58,1.22],[1.5,1.01,.58,1.19],[2.22,.96,.62,1.12],[2.38,.86,.72,1.04]],10,o),r,0,0,0),pt(s,zt(.92,.07,1.05),r,0,1.2,1.56),pt(s,zt(.7,.045,.16),e.trimMat,0,1.23,1.34,!1),pt(s,zt(1.58,.64,1.26),e.darkInnerMat,0,1.52,-.14,!1),pt(s,zt(1.76,.11,1.46),r,0,1.91,-.18),pt(s,zt(1.78,.72,.16),r,0,1.54,-.86);let h=[];for(let T of[-1,1])h.push(ee([T*.87,1.2,.98],[T*.82,1.88,.52],.042)),h.push(ee([T*.88,1.2,-.1],[T*.84,1.88,-.1],.045)),h.push(ee([T*.88,1.2,-.84],[T*.84,1.88,-.84],.055)),h.push(ee([T*.82,1.88,.52],[T*.84,1.88,-.84],.038));h.push(ee([-.82,1.88,.52],[.82,1.88,.52],.038)),pt(s,fe(h),r,0,0,0);let d=pt(s,zt(1.58,.76,.03),e.glassMat,0,1.54,.75,!1);d.rotation.x=-.58;for(let T of[-1,1])pt(s,zt(.03,.62,.68),e.glassMat,T*.86,1.54,.3,!1).rotation.z=-T*.06,pt(s,zt(.03,.62,.62),e.glassMat,T*.86,1.54,-.46,!1).rotation.z=-T*.06;pt(s,zt(1.36,.46,.03),e.glassMat,0,1.56,-.95,!1),pt(s,zt(1.74,.06,1.38),e.trimMat,0,1.2,-1.62,!1);let f=[];for(let T of[-1,1])f.push(ee([T*.76,1.22,-.98],[T*.74,1.86,-1.04],.035)),f.push(ee([T*.74,1.86,-1.04],[T*.76,1.24,-2.26],.034)),f.push(ee([T*.76,1.24,-1.55],[T*.74,1.58,-1.55],.028));f.push(ee([-.74,1.86,-1.04],[.74,1.86,-1.04],.035)),f.push(ee([-.75,1.55,-1.68],[.75,1.55,-1.68],.028)),pt(s,fe(f),e.darkSteelMat,0,0,0);for(let T of[-.4,.4]){let L=uy(e,e.suvWheel);L.position.set(T,1.46,-1.68),L.rotation.set(.46,0,Math.PI/2),L.scale.setScalar(.86),s.add(L)}let p=qu(.62,.5,.17),x=new Qt(.49,.49,.4,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2);for(let T of[c,u])for(let L of[-1,1])pt(s,p,e.trimMat,L>0?.96:-1.13,a,T),pt(s,x,e.darkInnerMat,L*.94,a,T,!1);for(let T of[-1,1])pt(s,zt(.14,.075,2.24),e.darkSteelMat,T*1.05,.6,.02);pt(s,zt(1.36,.3,.08),e.darkInnerMat,0,.96,2.36,!1);for(let T=-2;T<=2;T++)pt(s,zt(1.3,.025,.09),e.darkSteelMat,0,.96+T*.055,2.37,!1);let g=pt(s,zt(1.26,.05,.62),e.skidMat,0,.58,2.24);g.rotation.x=-.45;let m=[];for(let T of[-1,1])m.push(ee([T*.58,.68,2.46],[T*.54,1.18,2.44],.036)),m.push(ee([T*.54,1.02,2.44],[T*.92,.96,2.3],.03)),m.push(ee([T*.58,.72,2.46],[T*.88,.72,2.34],.03));m.push(ee([-.56,1.16,2.44],[.56,1.16,2.44],.036)),m.push(ee([-.62,.84,2.46],[.62,.84,2.46],.032)),pt(s,fe(m),e.darkSteelMat,0,0,0);for(let T of[-.26,.26])pt(s,new Qt(.095,.095,.08,16).rotateX(Math.PI/2),e.darkSteelMat,T,.96,2.46,!1),pt(s,new Vn(.076,16),e.fogMat,T,.96,2.505,!1);let y=[];for(let T of[-1,1])y.push(ee([T*.74,2,-.82],[T*.74,2,.44],.024));for(let T of[-.8,-.38,.04,.42])y.push(ee([-.74,2,T],[.74,2,T],.02));for(let T of[-1,1])for(let L of[-.76,.38])y.push(ee([T*.74,1.93,L],[T*.74,2,L],.02));pt(s,fe(y),e.darkSteelMat,0,0,0);let _=Tc(e,1.38,6);_.position.set(0,2.03,.5),s.add(_),pt(s,fe([ee([.96,1.18,1],[.91,1.88,.52],.04,8),ee([.91,1.88,.52],[.91,1.96,.46],.044,8)]),e.trimMat,0,0,0);let v=[];for(let T of[-1,1])for(let L of[c,u])v.push(ee([T*.68,.88,L],[T*.9,a+.1,L],.045));pt(s,fe(v),e.springMat,0,0,0);let I=new Ut({color:5638156,emissive:new At(1,.06,.04),emissiveIntensity:1.7,roughness:.25});for(let T of[-1,1])pt(s,zt(.2,.13,.1),e.trimMat,T*1.03,1.44,.76),pt(s,zt(.32,.18,.06),e.darkInnerMat,T*.72,.98,2.35,!1),pt(s,zt(.26,.1,.04),e.headMat,T*.72,.98,2.38,!1),pt(s,zt(.16,.36,.06),e.darkInnerMat,T*.82,.96,-2.38,!1),pt(s,zt(.1,.14,.04),I,T*.82,1.04,-2.41,!1),pt(s,zt(.1,.12,.04),I,T*.82,.88,-2.41,!1);pt(s,zt(1.86,.14,.16),e.darkSteelMat,0,.68,-2.42),pt(s,zt(.56,.05,.05),e.amberMat,0,1.88,-1.06,!1),pt(s,new Qt(.052,.056,.55,10).rotateX(Math.PI/2),e.steelMat,.96,.68,-2.02);let S=e.roundel(t);for(let T of[-1,1])pt(s,zt(.012,.13,2.7),e.liveryWhite,T*1.005,.98,-.15,!1),pt(s,zt(.012,.045,2.7),e.liveryDark,T*1.006,.88,-.15,!1),pt(s,new Vn(.28,24),S,T*1.015,.94,.15,!1).rotation.y=T*Math.PI/2;let b=pt(s,new Ne(.54,.54),S,0,1.975,-.18,!1);b.rotation.x=-Math.PI/2,b.rotation.z=Math.PI;let A=wc(e,s,e.suvWheel,a,l,c,u),E=[],M=pt(s,e.flame,e.flameMat,.96,.68,-2.32,!1);return M.scale.setScalar(.001),E.push(M),{root:n,body:s,wheels:A,flames:E,tailMat:I,paint:r,kind:"suv"}}function fy(i,t){let e=bc(),n=new te,s=new te;n.add(s),n.add(wi(2.75,4.85,.78));let r=new Je({color:i,metalness:.56,roughness:.32,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.35}),o=.45,a=1.06,l=1.36,c=-1.36,u=[],h=.6,d=1.62;for(let A of[-1,1])u.push(ee([A*.64,h,-1.92],[A*.64,h,1.88],.038)),u.push(ee([A*.64,h,-.78],[A*.58,d,-.72],.038)),u.push(ee([A*.64,h,.56],[A*.58,d,.46],.038)),u.push(ee([A*.58,d,-.72],[A*.58,d,.46],.038)),u.push(ee([A*.64,h,.56],[A*.34,h+.14,1.88],.032)),u.push(ee([A*.58,d,.46],[A*.62,h+.24,1.22],.028)),u.push(ee([A*.58,d,-.72],[A*.62,h+.16,-1.68],.032)),u.push(ee([A*.64,h+.28,-.72],[A*.64,h+.28,.54],.028));for(let A of[-1.92,-.78,.56,1.88])u.push(ee([-.64,h,A],[.64,h,A],.038));u.push(ee([-.58,d,-.72],[.58,d,-.72],.038)),u.push(ee([-.58,d,.46],[.58,d,.46],.038)),u.push(ee([-.58,d,-.72],[.58,d,.46],.026)),u.push(ee([.58,d,-.72],[-.58,d,.46],.026)),u.push(ee([-.6,h+.18,-.78],[.58,d,-.72],.026)),pt(s,fe(u),r,0,0,0),pt(s,zt(1.16,.035,1.18),e.darkSteelMat,0,d+.035,-.14);let f=Tc(e,.96,4);f.position.set(0,d+.08,.46),s.add(f),pt(s,Us([[.54,.62,.58,.94],[1.22,.56,.58,.87],[1.92,.34,.64,.77]],8,{lean:.1,nLow:3.2,nHigh:2.4}),r,0,0,0),pt(s,Us([[-1.96,.48,.64,.92],[-1.42,.68,.6,1.08],[-.84,.7,.6,1.08]],8,{lean:.1,nLow:3.2,nHigh:2.4}),r,0,0,0),pt(s,zt(1.18,.05,2.7),e.skidMat,0,.57,-.04,!1),pt(s,zt(.52,.12,.5),e.seatMat,0,.72,-.12),pt(s,zt(.48,.62,.11),e.seatMat,0,1.06,-.4).rotation.x=-.18,pt(s,zt(.32,.18,.12),e.seatMat,0,1.42,-.47);for(let A of[-1,1])pt(s,zt(.08,.52,.24),e.seatMat,A*.25,1,-.3),pt(s,zt(.055,.46,.025),e.harnessMat,A*.11,1.08,-.34,!1).rotation.x=-.18;pt(s,zt(1.04,.18,.24),e.trimMat,0,.96,.5),pt(s,new Qt(.025,.025,.34,8).rotateX(1.2),e.darkSteelMat,0,1.02,.36,!1);let p=pt(s,new ws(.14,.018,8,18),e.trimMat,0,1.06,.22,!1);p.rotation.x=-.35;let x=pt(s,zt(1.06,.36,.03),e.glassMat,0,1.24,.62,!1);x.rotation.x=-.44,pt(s,zt(.76,.34,.56),e.darkSteelMat,0,.94,-1.18);for(let A of[-.22,.22])pt(s,new Qt(.14,.14,.06,14).rotateX(Math.PI/2),e.steelMat,A,1.2,-1.04,!1),pt(s,new Qt(.048,.054,.56,10).rotateX(Math.PI/2),e.steelMat,A*1.15,.94,-1.96);let g=[],m=[];for(let A of[-1,1])for(let E of[l,c])g.push(ee([A*.62,h,E+(E>0?-.48:.48)],[A*a,o,E],.032)),g.push(ee([A*.62,h+.06,E],[A*a,o,E],.028)),g.push(ee([A*.62,h+.24,E],[A*(a-.12),o+.16,E],.024)),m.push(ee([A*.62,h+.2,E+(E>0?-.1:.12)],[A*.94,o+.1,E],.044));pt(s,fe(g),e.steelMat,0,0,0),pt(s,fe(m),e.springMat,0,0,0);for(let A of[-1,1])pt(s,new Qt(.13,.12,.1,16).rotateX(Math.PI/2),e.darkSteelMat,A*.28,.84,1.88,!1),pt(s,new Vn(.105,18),e.headMat,A*.28,.84,1.935,!1);let y=new Ut({color:5638156,emissive:new At(1,.06,.04),emissiveIntensity:1.7,roughness:.25});for(let A of[-1,1])pt(s,zt(.18,.09,.05),e.darkInnerMat,A*.38,.88,-1.97,!1),pt(s,zt(.14,.055,.04),y,A*.38,.88,-1.995,!1);pt(s,zt(.46,.05,.05),e.amberMat,0,1.56,-.74,!1);let _=e.roundel(t),v=pt(s,new Ne(.48,.48),_,0,.925,1.24,!1);v.rotation.x=-Math.PI/2;for(let A of[-1,1])pt(s,new Vn(.25,24),_,A*.708,.85,-1.42,!1).rotation.y=A*Math.PI/2;let I=wc(e,s,e.buggyWheel,o,a,l,c),S=[],b=pt(s,e.flame,e.flameMat,.25,.94,-2.26,!1);return b.scale.setScalar(.001),S.push(b),{root:n,body:s,wheels:I,flames:S,tailMat:y,paint:r,kind:"buggy"}}function py(i,t){let e=bc(),n=new te,s=new te;n.add(s),n.add(wi(2.8,5.45,.85));let r=new Je({color:i,metalness:.64,roughness:.26,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.42}),o=.45,a=1,l=1.5,c=-1.5;pt(s,Us([[-2.44,.9,.68,1.12],[-2.28,.99,.6,1.2],[-1.5,1.02,.58,1.24],[-.62,.98,.58,1.28],[.12,.98,.58,1.3],[.85,1,.58,1.24],[1.52,1.02,.58,1.14],[2.18,.94,.62,.98],[2.44,.72,.74,.88]],11,{lean:.1,nLow:3.8,nHigh:2.8}),r,0,0,0),pt(s,zt(1.22,.42,1.36),e.darkInnerMat,0,1.42,-.08,!1),pt(s,Us([[-1.12,.76,1.2,1.32],[-.58,.82,1.24,1.72],[.22,.82,1.24,1.74],[.78,.78,1.22,1.54],[1.14,.68,1.16,1.26]],9,{lean:.1,nLow:2.6,nHigh:2.2}),e.glassMat,0,0,0,!1),pt(s,Us([[-.92,.68,1.54,1.62],[-.58,.77,1.68,1.785],[.22,.77,1.7,1.795],[.58,.71,1.58,1.66]],8,{lean:.08,nLow:2.4,nHigh:2}),r,0,0,0);let h=[];for(let S of[-1,1])h.push(ee([S*.7,1.2,1.06],[S*.68,1.64,.52],.036)),h.push(ee([S*.78,1.24,-.14],[S*.74,1.72,-.18],.034)),h.push(ee([S*.76,1.22,-1.16],[S*.68,1.62,-.78],.046));pt(s,fe(h),e.trimMat,0,0,0),pt(s,zt(.46,.13,.5),e.trimMat,0,1.83,-.14),pt(s,zt(.4,.075,.05),e.darkInnerMat,0,1.84,.12,!1);let d=Tc(e,1.24,6);d.position.set(0,1.74,.56),s.add(d),pt(s,zt(.76,.035,.34),e.trimMat,0,1.15,1.62,!1).rotation.x=.16,pt(s,zt(1.22,.05,.52),e.skidMat,0,.58,2.24).rotation.x=-.38,pt(s,zt(1.18,.18,.08),e.darkInnerMat,0,.8,2.41,!1);let f=qu(.66,.52,.18),p=new Qt(.51,.51,.42,18,1,!0,Math.PI,Math.PI).rotateZ(-Math.PI/2);for(let S of[l,c])for(let b of[-1,1])pt(s,f,e.trimMat,b>0?.96:-1.14,o,S),pt(s,p,e.darkInnerMat,b*.94,o,S,!1);let x=[],g=[];for(let S of[-1,1])for(let b of[l,c])x.push(ee([S*.58,o,b+(b>0?-.45:.45)],[S*a,o,b],.032)),x.push(ee([S*.58,o+.06,b],[S*a,o,b],.028)),g.push(ee([S*.62,o+.38,b+(b>0?.22:-.22)],[S*.92,o+.14,b],.048)),pt(s,zt(.32,.25,.024),e.rubberMat,S*a,o-.12,b-Math.sign(b)*.5);pt(s,fe(x),e.steelMat,0,0,0),pt(s,fe(g),e.springMat,0,0,0),pt(s,zt(1.86,.04,.42),e.trimMat,0,1.5,-2.26).rotation.x=.1;for(let S of[-1,1])pt(s,zt(.045,.34,.18),e.trimMat,S*.58,1.32,-2.24),pt(s,zt(.035,.24,.48),r,S*.93,1.48,-2.26),pt(s,zt(.1,.28,.52),e.trimMat,S*.96,1.04,-1.56,!1);pt(s,zt(.96,.05,.46),e.trimMat,0,1.28,-1.52,!1),pt(s,zt(1.66,.26,.06),e.darkInnerMat,0,.94,-2.43,!1);let m=new Ut({color:5638156,emissive:new At(1,.06,.04),emissiveIntensity:1.8,roughness:.22});pt(s,zt(1.52,.035,.045),m,0,.98,-2.46,!1),pt(s,zt(.24,.055,.05),e.amberMat,0,1.12,-2.38,!1);for(let S of[-1,1]){pt(s,zt(.42,.14,.05),e.darkInnerMat,S*.56,.91,2.38,!1);for(let b=0;b<3;b++)pt(s,zt(.095,.075,.03),e.headMat,S*.56+(b-1)*.12,.91,2.41,!1);pt(s,zt(.32,.075,.05),m,S*.62,.92,-2.46,!1),pt(s,new Qt(.052,.056,.24,12).rotateX(Math.PI/2),e.steelMat,S*.35,.65,-2.5)}let y=e.roundel(t);for(let S of[-1,1])pt(s,zt(.012,.14,2.9),e.liveryWhite,S*.99,.98,-.06,!1),pt(s,zt(.012,.05,2.9),e.liveryDark,S*.992,.88,-.06,!1),pt(s,new Vn(.3,24),y,S*1.005,.96,.16,!1).rotation.y=S*Math.PI/2;let _=pt(s,new Ne(.52,.52),y,0,1.805,-.44,!1);_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI;let v=wc(e,s,e.dakarWheel,o,a,l,c),I=[];for(let S of[-1,1]){let b=pt(s,e.flame,e.flameMat,S*.35,.65,-2.62,!1);b.scale.setScalar(.001),I.push(b)}return{root:n,body:s,wheels:v,flames:I,tailMat:m,paint:r,kind:"dakar"}}function Yu(i,t,e=7){return i==="buggy"?fy(t,e):i==="dakar"?py(t,e):dy(t,e)}var Ns=6;function $u(i,t,e){return i==="toy"?Xu():i==="suv"||i==="buggy"||i==="dakar"?Yu(i,t,e):Nu(t)}var Vo=class{constructor(t){this.game=t,this.track=t.track,this.cars=[],this.drivers=[],this.phase="idle",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.holdT=1,this.rubber=0,this.diff=hn.normal,this.diffKey="normal",this.events=[],this.playerProgress=0,this.wrongWay=!1,this.wwT=0,this.finishOrder=[],this.order=[],this.lastPlayerPos=0,this.gantryLights=null}playerKind(){let t=this.game.settings.car;return Fe[t]?t:"sport"}setPlayerModel(t){let e=this.player;!e||!Fe[t]||e.modelKind===t&&e.model||this.swapModel(e,t,gc)}swapModel(t,e,n){t.model&&(this.game.scene.remove(t.model.root),t.model.paint&&t.model.paint.dispose&&t.model.paint.dispose(),t.model.tailMat&&t.model.tailMat.dispose&&t.model.tailMat.dispose()),t.spec=Fe[e],t.modelKind=e,t.color=e==="toy"?lr.color:n,t.model=$u(e,t.color,t.isPlayer?7:201+t.slot),this.game.scene.add(t.model.root),dr(t.model,t,0,0)}setTrack(t){this.track=t;for(let e of this.cars)e.track=t;for(let e of this.drivers)e.track=t;for(let e=0;e<Ns-1;e++){let n=this.cars[e],s=t.def.aiModels[e]||"sport";n.modelKind!==s&&this.swapModel(n,s,xc[e].color)}}build(){let t=this.track;for(let e=0;e<Ns;e++){let n=e===Ns-1,s=n?{name:mu,color:gc,skill:.975}:xc[e],r=n?this.playerKind():t.def.aiModels[e]||"sport",o=new No(t,{isPlayer:n});o.name=s.name,o.color=r==="toy"?lr.color:s.color,o.slot=e,o.skill=s.skill,o.spec=Fe[r],o.modelKind=r,o.model=$u(r,o.color,n?7:201+e),this.game.scene.add(o.model.root),this.cars.push(o),this.drivers.push(new Fo(o,t,{pace:1,lineOffset:(e%2===0?-1:1)*(1.2+.6*(e*7%3/2)),lookBias:.95+.1*(e*3%3/2)}))}this.player=this.cars[Ns-1]}setup(t){this.cars.length||this.build();let e=this.track;this.diffKey=t,this.diff=hn[t]||hn.normal,this.rubber=this.diff.rubber;let n=rn(Date.now()>>>0||1);this.holdT=.7+n()*.8;for(let s=0;s<Ns;s++){let r=this.cars[s];r.place(e.gridSlot(s),0),r.lap=0,r.cp1=!0,r.cp2=!0,r.sPrev=r.s,r.progress=r.s,r.lapTimes=[],r.lapStart=0,r.bestLap=1/0,r.finished=!1,r.finishTime=0,r.finishPos=0,r.pos=s+1,r.nitro=Ie.nitro.start,r.gear=1,r.rpm=Ie.rpmIdle,r.boosting=!1,r.slipstream=!1,r.bump=0;let o=this.drivers[s];o.pace=this.diff.speed*r.skill,o.stuckT=0,o.reverseT=0,o.strikes=0,dr(r.model,r,0,0)}this.phase="grid",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.finishOrder=[],this.playerProgress=this.player.progress,this.wrongWay=!1,this.wwT=0,this.lastPlayerPos=Ns,this.order=this.cars.slice(),this.setLights(0)}setLights(t){this.lights=t,this.gantryLights&&this.gantryLights.forEach((e,n)=>{e.emissiveIntensity=n<t?7:0})}step(t){if(this.events.length=0,this.phase==="idle")return;let e=this.game,n=this.player;if(this.phase==="grid"){this.countT+=t;let s=this.countT<.6?0:Math.min(5,Math.floor((this.countT-.6)/.7)+1);s!==this.lights&&(this.setLights(s),this.events.push({type:"light",n:s}));for(let r of this.cars){let o=r.isPlayer?e.autopilot?.3:Math.max(0,e.input.drive().throttle):.35+.3*Math.sin(this.countT*9+r.slot*2);r.updateDrivetrain(t,Math.max(0,o))}if(this.countT>=3.4+this.holdT){this.phase="racing",this.racing=!0,this.time=0,this.setLights(0),this.events.push({type:"go"});for(let r of this.cars)r.lapStart=0}return}this.time+=t;for(let s of this.cars){let r=s.isPlayer&&!s.finished&&!e.autopilot?e.testInput||e.input.drive():this.drivers[s.slot].control(t,this);s.step(t,r),s.bump=0}this.slipstreams(),this.collisions();for(let s of this.cars)this.updateProgress(s,t);this.rank(),this.playerProgress=n.progress}slipstreams(){let t=this.track.length;for(let e of this.cars)if(e.slipstream=!1,!(e.vF<25))for(let n of this.cars){if(n===e)continue;let s=n.s-e.s;if(s>t/2&&(s-=t),s<-t/2&&(s+=t),s>4&&s<24&&Math.abs(n.lat-e.lat)<2.6&&n.vF>15){e.slipstream=!0;break}}}collisions(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],o=s.x-r.x,a=s.z-r.z;if(o*o+a*a>49)continue;let l=Math.sin(s.yaw),c=Math.cos(s.yaw),u=Math.sin(r.yaw),h=Math.cos(r.yaw);for(let d of s.spec.circles){let f=s.x+l*d.z,p=s.z+c*d.z;for(let x of r.spec.circles){let g=r.x+u*x.z,m=r.z+h*x.z,y=g-f,_=m-p,v=d.r+x.r,I=y*y+_*_;if(I>=v*v||I<1e-8)continue;let S=Math.sqrt(I);y/=S,_/=S;let b=v-S;s.x-=y*b*.5,s.z-=_*b*.5,r.x+=y*b*.5,r.z+=_*b*.5;let A=(r.vx-s.vx)*y+(r.vz-s.vz)*_;if(A<0){let E=-(1.25*A)/2;s.vx-=y*E,s.vz-=_*E,r.vx+=y*E,r.vz+=_*E;let M=-_,T=y,L=(r.vx-s.vx)*M+(r.vz-s.vz)*T;s.vx+=M*L*.1,s.vz+=T*L*.1,r.vx-=M*L*.1,r.vz-=T*L*.1;let N=-A;s.bump=Math.max(s.bump,N),r.bump=Math.max(r.bump,N),(s.isPlayer||r.isPlayer)&&this.events.push({type:"bump",strength:N,other:s.isPlayer?r:s})}}}}}updateProgress(t,e){let n=this.track.length,s=t.s,r=t.sPrev;if(r>n*.8&&s<n*.2?(!t.finished&&t.cp1&&t.cp2&&this.onLap(t),t.cp1=t.cp2=!1):r<n*.2&&s>n*.8&&(t.lap--,t.cp1=t.cp2=!0),r<n/3&&s>=n/3&&s-r<n/2&&(t.cp1=!0),r<2*n/3&&s>=2*n/3&&s-r<n/2&&(t.cp2=!0),t.sPrev=s,t.progress=t.lap*n+s,t.isPlayer&&this.racing&&!t.finished){let o=s-r;o<-.01&&o>-n/2&&t.vF>3?this.wwT+=e:this.wwT=0,this.wrongWay=this.wwT>1.2}}onLap(t){t.lap++;let e=this.time-t.lapStart;if(t.lapStart=this.time,t.lap>=2){t.lapTimes.push(e);let n=e<t.bestLap;n&&(t.bestLap=e),t.isPlayer&&t.lap<=this.track.laps&&this.events.push({type:"lap",lap:t.lap,time:e,best:n})}t.lap>this.track.laps&&(t.finished=!0,t.finishTime=this.time,t.finishPos=this.finishOrder.length+1,this.finishOrder.push(t),t.isPlayer&&(this.phase="finished",this.events.push({type:"finish",pos:t.finishPos})))}rank(){let t=this.cars.slice().sort((n,s)=>n.finished&&s.finished?n.finishTime-s.finishTime:n.finished?-1:s.finished?1:s.progress-n.progress);t.forEach((n,s)=>{n.pos=s+1}),this.order=t;let e=this.player;this.racing&&!e.finished&&this.lastPlayerPos!==e.pos&&this.events.push({type:"pos",pos:e.pos,up:e.pos<this.lastPlayerPos}),this.lastPlayerPos=e.pos}resetPlayer(){let t=this.track.worldAt(this.player.s,0,{});this.player.place(t,0)}standings(){let t=this.order.find(n=>n.finished)||null,e=this.player;return this.order.map(n=>({name:n.name,color:n.color,isPlayer:n.isPlayer,pos:n.pos,finished:n.finished,finishTime:n.finished?n.finishTime:null,gap:n.finished&&t?n.finishTime-t.finishTime:null,behind:Math.max(0,Math.round(e.progress-n.progress)),bestLap:n.bestLap,laps:n.lapTimes.length}))}};var Go=class{constructor(t){this.camera=t,this.mode="chase",this.pos=new D,this.look=new D,this.shake=0,this.fov=62,this.roll=0,this.ready=!1}addShake(t){this.shake=Math.min(1.6,this.shake+t)}snap(t){this.ready=!1,this.shake=0,this.roll=0,this.update(1/60,t,{})}cycle(){let t=["chase","hood","roof"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.ready=!1,this.mode}update(t,e,{time:n=0,menu:s=!1,orbit:r=!1}={}){let o=this.camera,a=e.spec&&e.spec.cam||Fe.sport.cam,l=Math.sin(e.yaw),c=Math.cos(e.yaw),u=-c,h=l,d=_t(Math.abs(e.vF)/80,0,1),f=62,p=0;if(this.shake=Math.max(0,this.shake-t*2.2),s||r){let m=n*(r?.42:.14)+(s?2.15:.6),y=r?a.orbitR*1.12:a.orbitR,_=e.x+Math.sin(m)*y,v=e.z+Math.cos(m)*y,I=e.y+(r?a.orbitH+.35:a.orbitH*.88+Math.sin(m*1.4)*.14),S=s?a.orbitR*.36:0,b=-Math.cos(m)*S,A=Math.sin(m)*S,E=e.x+b,M=e.y+(s?.62:.55),T=e.z+A;if(!this.ready)this.pos.set(_,I,v),this.look.set(E,M,T);else{let L=1-Math.exp(-4*t);this.pos.x+=(_-this.pos.x)*L,this.pos.y+=(I-this.pos.y)*L,this.pos.z+=(v-this.pos.z)*L,this.look.x+=(E-this.look.x)*L*2,this.look.y+=(M-this.look.y)*L*2,this.look.z+=(T-this.look.z)*L*2}f=44,this.ready=!0}else if(this.mode==="hood"||this.mode==="roof"){let y=this.mode==="hood"?a.hood:a.roof;this.pos.set(e.x+l*y.fwd,e.y+y.up,e.z+c*y.fwd),this.look.set(e.x+l*40,e.y+y.lookY-e.accelSmoothed*.02,e.z+c*40),f=y.fov+12*d+(e.boosting?4:0),this.ready=!0}else{let m=a.back+d*a.backK+(e.boosting?.45:0),y=a.up+d*a.upK,_=_t(-e.yawRateSmoothed*d*.65,-.55,.55),v=e.x-l*m+u*_,I=e.y+y,S=e.z-c*m+h*_;if(!this.ready)this.pos.set(v,I,S);else{let L=1-Math.exp(-6.8*t);this.pos.x+=(v-this.pos.x)*L,this.pos.y+=(I-this.pos.y)*L,this.pos.z+=(S-this.pos.z)*L}let b=a.look+d*a.lookK,A=_t(e.steer*d*1.4,-.9,.9),E=e.x+l*b-u*A,M=e.y+.98,T=e.z+c*b-h*A;if(!this.ready)this.look.set(E,M,T);else{let L=1-Math.exp(-11*t);this.look.x+=(E-this.look.x)*L,this.look.y+=(M-this.look.y)*L,this.look.z+=(T-this.look.z)*L}f=60+17*d*d+(e.boosting?6:0),p=_t(-e.yawRateSmoothed*d*.018,-.022,.022),this.ready=!0}this.fov=Ps(this.fov,f,4.5,t),this.roll=Ps(this.roll,p,6,t),o.fov=this.fov,o.updateProjectionMatrix(),o.position.copy(this.pos),o.up.set(0,1,0);let x=this.shake+(e.onCurb?.05:e.onGrass?.04:0)*_t(Math.abs(e.vF)/40,0,1),g=n*47;x>.001&&(o.position.x+=Math.sin(g*1.3)*x*.24,o.position.y+=Math.sin(g*1.7+1)*x*.18,o.position.z+=Math.cos(g*1.1+2)*x*.24),o.lookAt(this.look),o.rotation.z+=this.roll,x>.001&&(o.rotation.z+=Math.sin(g*2.3)*x*.01)}};var Zu=`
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
`,my=`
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
`,gy=`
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
`,xy=`
  attribute float aBirth;
  uniform float uTime;
  varying float vA;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vA = clamp(1.0 - (uTime - aBirth) / 24.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,yy=`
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
`,Wo=class{constructor(t,{additive:e=!1,soft:n=.2,cloud:s=!1}={}){this.count=t,this.n=0;let r=l=>new Float32Array(t*l);this.x=r(1),this.y=r(1),this.z=r(1),this.vx=r(1),this.vy=r(1),this.vz=r(1),this.life=r(1),this.maxLife=r(1),this.size=r(1),this.grow=r(1),this.alpha=r(1),this.rot=r(1),this.rotV=r(1),this.r=r(1),this.g=r(1),this.b=r(1),this.drag=r(1),this.grav=r(1);let o=new Ne(1,1);this.aSize=new ii(r(1),1),this.aAlpha=new ii(r(1),1),this.aRot=new ii(r(1),1),this.aColor=new ii(r(3),3),o.setAttribute("aSize",this.aSize),o.setAttribute("aAlpha",this.aAlpha),o.setAttribute("aRot",this.aRot),o.setAttribute("aColor",this.aColor);let a=s?new Ke({uniforms:{uMap:{value:bu()}},vertexShader:Zu,fragmentShader:my,transparent:!0,depthWrite:!1,blending:ti}):new Ke({uniforms:{uSoft:{value:n}},vertexShader:Zu,fragmentShader:gy,transparent:!0,depthWrite:!1,blending:e?_i:ti});this.mesh=new We(o,a,t),this.mesh.frustumCulled=!1,this.mesh.count=0,this.m4=new ue,this.mesh.instanceMatrix.setUsage(_o)}spawn(t,e,n,s,r,o,a){if(this.n>=this.count)return;let l=this.n++;this.x[l]=t,this.y[l]=e,this.z[l]=n,this.vx[l]=s,this.vy[l]=r,this.vz[l]=o,this.life[l]=0,this.maxLife[l]=a.life,this.size[l]=a.size,this.grow[l]=a.grow||0,this.alpha[l]=a.alpha,this.rot[l]=Math.random()*le,this.rotV[l]=(Math.random()-.5)*(a.spin??1.8),this.r[l]=a.r,this.g[l]=a.g,this.b[l]=a.b,this.drag[l]=a.drag||0,this.grav[l]=a.grav||0}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){let o=--this.n;if(e!==o)for(let a of["x","y","z","vx","vy","vz","life","maxLife","size","grow","alpha","rot","rotV","r","g","b","drag","grav"])this[a][e]=this[a][o];continue}let r=1-Math.min(1,this.drag[e]*t);this.vx[e]*=r,this.vz[e]*=r,this.vy[e]=this.vy[e]*r+this.grav[e]*t,this.x[e]+=this.vx[e]*t,this.y[e]+=this.vy[e]*t,this.z[e]+=this.vz[e]*t,this.size[e]+=this.grow[e]*t,this.rot[e]+=this.rotV[e]*t,e++}let n=this.life,s=this.maxLife;for(let r=0;r<this.n;r++){let o=n[r]/s[r];this.m4.makeTranslation(this.x[r],this.y[r],this.z[r]),this.mesh.setMatrixAt(r,this.m4),this.aSize.array[r]=this.size[r],this.aAlpha.array[r]=this.alpha[r]*Math.pow(1-o,1.25)*Math.min(1,o*9),this.aRot.array[r]=this.rot[r],this.aColor.array[r*3]=this.r[r],this.aColor.array[r*3+1]=this.g[r],this.aColor.array[r*3+2]=this.b[r]}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.aRot.needsUpdate=!0,this.aColor.needsUpdate=!0}},Ac=class{constructor(t=900){this.max=t,this.next=0,this.used=0;let e=new Float32Array(t*4*3),n=new Float32Array(t*4*2),s=new Float32Array(t*4),r=new Uint32Array(t*6);for(let a=0;a<t;a++){let l=a*4,c=a*6,u=a*8;n[u]=0,n[u+1]=0,n[u+2]=1,n[u+3]=0,n[u+4]=0,n[u+5]=1,n[u+6]=1,n[u+7]=1,r[c]=l,r[c+1]=l+2,r[c+2]=l+1,r[c+3]=l,r[c+4]=l+3,r[c+5]=l+2}let o=new ke;this.posAttr=new de(e,3).setUsage(_o),this.birthAttr=new de(s,1).setUsage(_o),o.setAttribute("position",this.posAttr),o.setAttribute("uv",new de(n,2)),o.setAttribute("aBirth",this.birthAttr),o.setIndex(new de(r,1));for(let a=1;a<e.length;a+=3)e[a]=-1e3;this.mat=new Ke({uniforms:{uTime:{value:0},uColor:{value:new At(.015,.016,.018)}},vertexShader:xy,fragmentShader:yy,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.mesh=new ot(o,this.mat),this.mesh.frustumCulled=!1,s.fill(-1e6)}add(t,e,n,s,r,o,a){let l=n-t,c=s-e,u=Math.hypot(l,c);if(u<.05||u>4)return!1;l/=u,c/=u;let h=-c*o*.5,d=l*o*.5,f=this.next;this.next=(this.next+1)%this.max;let p=this.posAttr.array,x=this.birthAttr.array,g=f*12;p[g]=t+h,p[g+1]=r,p[g+2]=e+d,p[g+3]=t-h,p[g+4]=r,p[g+5]=e-d,p[g+6]=n+h,p[g+7]=r,p[g+8]=s+d,p[g+9]=n-h,p[g+10]=r,p[g+11]=s-d;let m=f*4;return x[m]=x[m+1]=x[m+2]=x[m+3]=a,this.posAttr.needsUpdate=!0,this.birthAttr.needsUpdate=!0,this.used=Math.min(this.max,this.used+1),this.mesh.geometry.setDrawRange(0,this.used*6),!0}},Xo=class{constructor(t){this.smoke=new Wo(780,{cloud:!0}),this.glow=new Wo(460,{additive:!0,soft:.25}),this.skids=new Ac(900),t.add(this.skids.mesh,this.smoke.mesh,this.glow.mesh),this.last=new Map,this.sparkT=new Map}reset(){this.smoke.n=0,this.glow.n=0,this.last.clear(),this.skids.birthAttr.array.fill(-1e6),this.skids.birthAttr.needsUpdate=!0}update(t,e,n){let s=this.smoke,r=this.glow,o=this.skids;for(let a of e.cars){let l=Math.sin(a.yaw),c=Math.cos(a.yaw),u=-c,h=l,d=a.vF,f=a.slip,p=a.spec.rearWheels,x=p.z,g=p.x,m=[[a.x+l*x+u*g,a.z+c*x+h*g],[a.x+l*x-u*g,a.z+c*x-h*g]],y=this.last.get(a);y||(y=[null,null],this.last.set(a,y));let _=e.track.surface!=="asphalt",v=e.track.surface==="gravel"?[.56,.57,.54]:[.76,.52,.3];if(_&&a.onRoad){let I=Math.abs(d),S=_t((I-8)/34,0,1)*.24+_t(I/58,0,1)*.22+_t((f-2)/6,0,1)*.38;if(Math.random()<S){let b=m[Math.random()<.5?0:1],A=.88+Math.random()*.24;s.spawn(b[0],a.y+.22,b[1],a.vx*.55+(Math.random()-.5)*2.4,.9+Math.random()*1.4,a.vz*.55+(Math.random()-.5)*2.4,{life:1.5+Math.random()*.9,size:.85,grow:3.4,alpha:.3,spin:2.2,r:v[0]*A,g:v[1]*A,b:v[2]*A,drag:1.65,grav:.28})}}if(!_&&a.onRoad&&f>2.4){let I=_t((f-2.4)/6,0,1);for(let S=0;S<2;S++){let b=m[S];if(y[S]&&o.add(y[S][0],y[S][1],b[0],b[1],a.y+.015,.31,n),y[S]=b,Math.random()<I*.88){let A=.86+Math.random()*.16;s.spawn(b[0],a.y+.22,b[1],a.vx*.22+(Math.random()-.5)*1.8,.95+Math.random()*1.1,a.vz*.22+(Math.random()-.5)*1.8,{life:1.2+Math.random()*.65,size:.72,grow:2.9,alpha:.34*I+.12,spin:2.4,r:.82*A,g:.84*A,b:.88*A,drag:1.55,grav:.55})}}}else if(y[0]=null,y[1]=null,a.onGrass&&Math.abs(d)>5&&Math.random()<.62){let I=m[Math.random()<.5?0:1];s.spawn(I[0],a.y+.16,I[1],a.vx*.2+(Math.random()-.5)*1.8,.7+Math.random()*.9,a.vz*.2+(Math.random()-.5)*1.8,{life:.95+Math.random()*.55,size:.75,grow:2.4,alpha:.42,spin:2,r:.44,g:.38,b:.22,drag:1.8,grav:.3})}if(a.wallHit>2){let I=Math.sign(a.lat),S=a.x+u*I*1,b=a.z+h*I*1,A=Math.min(44,10+a.wallHit*2);for(let E=0;E<A;E++)r.spawn(S,a.y+.5+Math.random()*.4,b,-u*I*(2+Math.random()*6.5)+(Math.random()-.5)*4+a.vx*.4,1.2+Math.random()*5.2,-h*I*(2+Math.random()*6.5)+(Math.random()-.5)*4+a.vz*.4,{life:.35+Math.random()*.42,size:.12,alpha:1,r:1.4,g:.76,b:.24,drag:1,grav:-12});for(let E=0;E<6;E++)s.spawn(S,a.y+.6,b,(Math.random()-.5)*2.2,1+Math.random(),(Math.random()-.5)*2.2,{life:.85,size:.68,grow:2.2,alpha:.32,r:.65,g:.65,b:.68,drag:2,grav:.5})}if(a.wallScrape>0){let I=Math.sign(a.lat),S=a.x+u*I*1,b=a.z+h*I*1,A=this.sparkT.get(a)||0;A-=t,A<=0&&(A=.025,r.spawn(S,a.y+.55,b,-u*I*(1+Math.random()*3.5)+a.vx*.5,.5+Math.random()*2.2,-h*I*(1+Math.random()*3.5)+a.vz*.5,{life:.26+Math.random()*.32,size:.095,alpha:1,r:1.4,g:.82,b:.28,drag:1,grav:-10})),this.sparkT.set(a,A)}if(a.boosting)for(let I of a.spec.exhaust)r.spawn(a.x+l*I.z+u*I.x,a.y+I.y,a.z+c*I.z+h*I.x,-l*7.5+(Math.random()-.5)*1.1+a.vx,(Math.random()-.5)*1,-c*7.5+(Math.random()-.5)*1.1+a.vz,{life:.26+Math.random()*.22,size:.28,grow:.65,alpha:.92,r:.42,g:.82,b:1.45,drag:3.2,grav:.35})}s.update(t),r.update(t),o.mat.uniforms.uTime.value=n}};var vy=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,_y=`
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
`,My=`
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
`,Sy=`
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
`,Ey=`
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
`,qo=class{constructor(t,e){this.renderer=t,this.enabled=!0,this.samples=0,this.type=ri,this.w=1,this.h=1,t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float")||(this.type=Pn),this.cam=new Ms(-1,1,1,-1,0,1),this.scene=new Si,this.quad=new ot(new Ne(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let s=(r,o)=>new Ke({uniforms:o,vertexShader:vy,fragmentShader:r,depthTest:!1,depthWrite:!1});this.bright=s(_y,{tDiffuse:{value:null},uTexel:{value:new X},uThreshold:{value:this.type===ri?.92:.8},uKnee:{value:.55}}),this.down=s(My,{tDiffuse:{value:null},uTexel:{value:new X}}),this.blur=s(Sy,{tDiffuse:{value:null},uDir:{value:new X}}),this.composite=s(Ey,{tScene:{value:null},tBloom1:{value:null},tBloom2:{value:null},tBloom3:{value:null},uSpeed:{value:0},uNitro:{value:0},uBloom:{value:.42},uTime:{value:0},uExposure:{value:1},uContrast:{value:1.06},uSaturation:{value:1.06},uShadowTint:{value:new D(.95,.98,1.04)},uHighlightTint:{value:new D(1.04,1.01,.95)},uSunColor:{value:new D(1,.88,.65)},uSunScreen:{value:new X(.5,.8)},uSunVis:{value:0},uAspect:{value:new X(1,1)}}),this.rtScene=null,this.mips=[],this.setQuality(e)}_disposeRTs(){this.rtScene&&(this.rtScene.dispose(),this.rtScene=null);for(let[t,e]of this.mips)t.dispose(),e.dispose();this.mips=[]}_makeRTs(){this._disposeRTs();let t=Math.max(1,Math.round(this.w)),e=Math.max(1,Math.round(this.h));this.rtScene=new Sn(t,e,{type:this.type,samples:this.samples,depthBuffer:!0});for(let n of[1,2,3]){let s=Math.max(1,t>>n),r=Math.max(1,e>>n),o=new Sn(s,r,{type:this.type,depthBuffer:!1}),a=new Sn(s,r,{type:this.type,depthBuffer:!1});this.mips.push([o,a])}this.composite.uniforms.uAspect.value.set(t/e,1)}setQuality(t){this.enabled=t.bloom,this.samples=t.samples,this._makeRTs()}setSize(t,e,n){this.w=Math.floor(t*n),this.h=Math.floor(e*n),this._makeRTs()}_pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.cam)}_blurPair(t,e=1){let[n,s]=t,r=this.blur.uniforms;r.tDiffuse.value=n.texture,r.uDir.value.set(e/n.width,0),this._pass(this.blur,s),r.tDiffuse.value=s.texture,r.uDir.value.set(0,e/n.height),this._pass(this.blur,n)}render(t,e,{speed:n=0,nitro:s=0,time:r=0,exposure:o=1,grade:a=null,sunScreen:l=null,sunVis:c=0,sunColor:u=null}={}){let h=this.renderer;if(!this.enabled){h.toneMappingExposure=o,h.setRenderTarget(null),h.render(t,e);return}let d=this.type===ri?.36:.24;h.setRenderTarget(this.rtScene),h.render(t,e),this.info={calls:h.info.render.calls,triangles:h.info.render.triangles};let[f,p,x]=this.mips,g=this.bright.uniforms;g.tDiffuse.value=this.rtScene.texture,g.uTexel.value.set(1/this.rtScene.width,1/this.rtScene.height),this._pass(this.bright,f[0]),this._blurPair(f,1);let m=this.down.uniforms;m.tDiffuse.value=f[0].texture,m.uTexel.value.set(1/f[0].width,1/f[0].height),this._pass(this.down,p[0]),this._blurPair(p,1.4),m.tDiffuse.value=p[0].texture,m.uTexel.value.set(1/p[0].width,1/p[0].height),this._pass(this.down,x[0]),this._blurPair(x,1.8),this._blurPair(x,2.2);let y=this.composite.uniforms;y.tScene.value=this.rtScene.texture,y.tBloom1.value=f[0].texture,y.tBloom2.value=p[0].texture,y.tBloom3.value=x[0].texture,y.uSpeed.value=n,y.uNitro.value=s,y.uTime.value=r,y.uBloom.value=d,y.uExposure.value=o,a&&(y.uContrast.value=a.contrast??1.06,y.uSaturation.value=a.saturation??1.06,a.shadowTint&&y.uShadowTint.value.set(...a.shadowTint),a.highlightTint&&y.uHighlightTint.value.set(...a.highlightTint)),l&&y.uSunScreen.value.set(l[0],l[1]),u&&y.uSunColor.value.set(...u),y.uSunVis.value=c,this._pass(this.composite,null)}};var Yo=class{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.vol={master:.8,sfx:1},this.engF=40}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=5,n.attack.value=.003,n.release.value=.2,this.master=e.createGain(),n.connect(this.master),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(n);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let a=0;a<s;a++)o[a]=Math.random()*2-1;this.noiseBuf=r,this._buildEngine(),this._buildAmbient(),this._buildNitro(),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.ready=!0}_noise(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let a=s.createGain();return a.gain.value=0,r.connect(o),o.connect(a),r.start(),{src:r,f:o,g:a}}_buildEngine(){let t=this.ctx,e=t.createWaveShaper(),n=new Float32Array(1024);for(let r=0;r<1024;r++){let o=r/1023*2-1;n[r]=Math.tanh(2.6*o)}e.curve=n,this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.Q.value=.9,this.engGain=t.createGain(),this.engGain.gain.value=0,e.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfx),this.oscs=[];for(let[r,o,a]of[["sawtooth",1,.5],["sawtooth",2.01,.3],["square",.5,.45],["sawtooth",3.02,.12]]){let l=t.createOscillator();l.type=r;let c=t.createGain();c.gain.value=a,l.connect(c),c.connect(e),l.start(),this.oscs.push({o:l,mult:o,g:c})}this.MIX_ENGINE=[.5,.3,.45,.12],this.MIX_WHIRR=[.2,.45,.05,.55],this.whine=t.createOscillator(),this.whine.type="sine",this.whineGain=t.createGain(),this.whineGain.gain.value=0,this.whine.connect(this.whineGain),this.whineGain.connect(this.sfx),this.whine.start();let s=this._noise("bandpass",900,.8);s.g.connect(this.engGain),this.intake=s}_buildAmbient(){this.tire=this._noise("bandpass",1500,3.5),this.tire.g.connect(this.sfx),this.rumble=this._noise("lowpass",170,.8),this.rumble.g.connect(this.sfx),this.wind=this._noise("lowpass",300,.5),this.wind.g.connect(this.sfx),this.scrape=this._noise("bandpass",3200,1.2),this.scrape.g.connect(this.sfx)}_buildNitro(){let t=this.ctx;this.nitro=this._noise("bandpass",600,1.4),this.nitro.g.connect(this.sfx);let e=t.createOscillator();e.type="sawtooth",e.frequency.value=70;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=400,this.nitroRumbleGain=t.createGain(),this.nitroRumbleGain.gain.value=0,e.connect(n),n.connect(this.nitroRumbleGain),this.nitroRumbleGain.connect(this.sfx),e.start(),this.nitroOsc=e}update(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime,s=!!t.whirr,r=t.rpm/60*3*(s?2.2:1),o=s?this.MIX_WHIRR:this.MIX_ENGINE;this.oscs.forEach(({o:c,g:u,mult:h},d)=>{c.frequency.setTargetAtTime(r*h,n,.02),u.gain.setTargetAtTime(o[d],n,.1)}),this.whine.frequency.setTargetAtTime(r*6,n,.03),this.engFilter.frequency.setTargetAtTime((s?700:220)+t.rpm*(s?.45:.3)+t.throttle*(s?3200:2400),n,.05);let a=(.09+t.throttle*.17+t.rpm/Ie.rpmMax*.05)*(s?.8:1);this.engGain.gain.setTargetAtTime(a*(t.boosting?1.3:1),n,.05),this.whineGain.gain.setTargetAtTime((t.rpm/Ie.rpmMax)**2*(s?.09:.05),n,.05),this.intake.g.gain.setTargetAtTime(t.throttle*.12*(.4+t.rpm/Ie.rpmMax)*(s?.5:1),n,.05),this.tire.g.gain.setTargetAtTime(_t((t.slip-2.2)/7,0,1)*(t.onRoad?.3:0),n,.04);let l=_t(Math.abs(t.speed)/30,0,1);this.rumble.g.gain.setTargetAtTime((t.onGrass?.35:t.onCurb?.5:t.onDirt?.24:0)*l,n,.06),this.rumble.f.frequency.setTargetAtTime(t.onCurb?280:t.onDirt?110:170,n,.1),this.wind.g.gain.setTargetAtTime(_t(Math.abs(t.speed)/80,0,1)**2*.3,n,.1),this.wind.f.frequency.setTargetAtTime(250+Math.abs(t.speed)*12,n,.1),this.scrape.g.gain.setTargetAtTime((t.wallScrape||0)*.3,n,.03),this.nitro.g.gain.setTargetAtTime(t.boosting?.25:0,n,.08),this.nitro.f.frequency.setTargetAtTime(t.boosting?2600:600,n,.15),this.nitroRumbleGain.gain.setTargetAtTime(t.boosting?.18:0,n,.1),t.paused?this._duck(0):this._duck(1)}_duck(t){this._duckV!==t&&(this._duckV=t,this.sfx.gain.setTargetAtTime(t*this.vol.sfx,this.ctx.currentTime,.05))}_burst(t,e,n,s,r,o=0){let a=this.ctx,l=a.currentTime+o,c=a.createBufferSource();c.buffer=this.noiseBuf;let u=a.createBiquadFilter();u.type=t,u.frequency.value=e,u.Q.value=n;let h=a.createGain();h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(s,l+.004),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(u),u.connect(h),h.connect(this.sfx),c.start(l),c.stop(l+r+.05)}_tone(t,e,n,s,r,o=0){let a=this.ctx,l=a.currentTime+o,c=a.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r);let u=a.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(s,l+.006),u.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(u),u.connect(this.sfx),c.start(l),c.stop(l+r+.05)}play(t,e=1){if(this.ready)switch(t){case"bump":this._burst("lowpass",420,.7,.5*e,.22),this._tone("sine",95,38,.5*e,.25);break;case"wall":this._burst("lowpass",600,.7,.45*e,.3),this._burst("bandpass",2600,2.5,.25*e,.35),this._tone("sine",110,40,.5*e,.3);break;case"light":this._tone("square",440,440,.1,.15);break;case"go":this._tone("square",880,880,.12,.8);break;case"lap":this._tone("sine",660,660,.18,.12),this._tone("sine",990,990,.18,.2,.13);break;case"best":this._tone("sine",660,660,.18,.12),this._tone("sine",880,880,.18,.12,.13),this._tone("sine",1320,1320,.2,.3,.26);break;case"finish":this._tone("sine",523,523,.2,.5),this._tone("sine",659,659,.2,.5),this._tone("sine",784,784,.2,.5),this._tone("sine",1046,1046,.22,.9,.3);break;case"click":this._tone("triangle",1200,900,.1,.05);break;case"nitro":this._burst("highpass",900,.8,.3,.5),this._tone("sawtooth",120,260,.08,.5);break;case"pos":this._tone("sine",520,780,.15,.18);break;default:break}}toggleMute(){return this.muted=!this.muted,this.applyVolumes(),this.muted}setVolumes(t){this.vol.master=t.master,this.vol.sfx=t.sfx,this.applyVolumes()}applyVolumes(){this.ctx&&(this.master.gain.setTargetAtTime(this.muted?0:this.vol.master,this.ctx.currentTime,.02),this.sfx.gain.setTargetAtTime(this.vol.sfx*(this._duckV??1),this.ctx.currentTime,.02))}};var Ku=["menu","pause","settings","results"];function Ju(i,t,e){let n=Math.min(window.devicePixelRatio||1,2);i.width=Math.round(t*n),i.height=Math.round(e*n),i.style.width=`${t}px`,i.style.height=`${e}px`;let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),{ctx:s,w:t,h:e,dpr:n}}var $o=class{constructor(t){this.game=t,this.cache=new Map,this.text=new Map,this.announceT=0,this.toastT=0,this.standT=0,this.lightsN=-1,this._bind();let e=Ju(this.$("tach"),250,250);this.tachCtx=e.ctx,this.tachW=e.w,this.initMinimap(t.track),this.syncSettings(),this.updateBest()}syncMenu(){let t=this.game,e=ze[t.settings.event]||ze.circuit,n=Fe[t.settings.car]?t.settings.car:Fe[e.defaultCar]?e.defaultCar:"sport",s=Fe[n];this.setSeg("trackSeg",t.settings.event in ze?t.settings.event:"circuit"),this.$("trackDesc").textContent=e.desc,this.$("trackMeta")&&(this.$("trackMeta").textContent=e.meta||""),this.setSeg("carSeg",n),this.$("carDesc").textContent=s.desc,this.$("carTag")&&(this.$("carTag").textContent=s.tag||""),this.setSeg("diffSeg",hn[t.menuDiff]?t.menuDiff:"normal"),this.$("diffDesc").textContent=hn[t.menuDiff].desc,this.updateBest()}$(t){let e=this.cache.get(t);return e===void 0&&(e=document.getElementById(t),this.cache.set(t,e)),e}on(t,e,n){let s=this.$(t);s&&s.addEventListener(e,n)}setText(t,e){let n=String(e);if(this.text.get(t)===n)return;this.text.set(t,n);let s=this.$(t);s&&(s.textContent=n)}_seg(t,e,n,s){let r=this.$(t);r.innerHTML=e.map(o=>`<button data-k="${o}">${n[o]}</button>`).join(""),r.addEventListener("click",o=>{let a=o.target.closest("button");a&&(this.setSeg(t,a.dataset.k),s(a.dataset.k))})}setSeg(t,e){for(let n of this.$(t).children)n.classList.toggle("active",n.dataset.k===e)}_bind(){let t=this.game;this._seg("trackSeg",Object.keys(ze),Object.fromEntries(Object.entries(ze).map(([o,a])=>[o,a.name])),o=>{this.$("trackDesc").textContent=ze[o].desc,this.$("trackMeta")&&(this.$("trackMeta").textContent=ze[o].meta||""),t.setSetting("event",o),t.audio.play("click")}),this._seg("carSeg",Object.keys(Fe),Object.fromEntries(Object.entries(Fe).map(([o,a])=>[o,a.short||a.name])),o=>{this.$("carDesc").textContent=Fe[o].desc,this.$("carTag")&&(this.$("carTag").textContent=Fe[o].tag||""),t.setSetting("car",o),t.audio.play("click")}),this._seg("diffSeg",Object.keys(hn),Object.fromEntries(Object.entries(hn).map(([o,a])=>[o,a.name])),o=>{t.menuDiff=o,this.$("diffDesc").textContent=hn[o].desc,this.updateBest(),t.audio.play("click")}),this.syncMenu();let e=this.$("controlsDrawer");this.on("btnControls","click",()=>{e&&e.classList.toggle("hidden"),t.audio.play("click")}),this.on("btnControlsClose","click",()=>{e&&e.classList.add("hidden"),t.audio.play("click")}),this.on("btnStart","click",()=>{e&&e.classList.add("hidden"),t.audio.unlock(),t.audio.play("click"),t.startRace(t.menuDiff)}),this.on("btnResume","click",()=>t.resume()),this.on("btnPauseSettings","click",()=>this.showOverlay("settings")),this.on("btnRestart","click",()=>t.restart()),this.on("btnToMenu","click",()=>t.toMenu()),this.on("btnMenuSettings","click",()=>this.showOverlay("settings")),this.on("btnSettingsBack","click",()=>this.showOverlay(this.settingsFrom||"menu")),this.on("btnAgain","click",()=>t.restart()),this.on("btnOverMenu","click",()=>t.toMenu());for(let o of["btnResume","btnPauseSettings","btnRestart","btnToMenu","btnMenuSettings","btnSettingsBack","btnAgain","btnOverMenu"])this.on(o,"click",()=>t.audio.play("click"));let n=this.$("setQuality");n.innerHTML=Object.entries(Xi).map(([o,a])=>`<option value="${o}">${a.name}</option>`).join(""),n.addEventListener("change",()=>{t.setSetting("quality",n.value),this.syncSettings()});let s=this.$("setCamera");s.innerHTML=Object.entries(cr).map(([o,a])=>`<option value="${o}">${a}</option>`).join(""),s.addEventListener("change",()=>{t.setSetting("camera",s.value),this.syncSettings()});let r=(o,a,l)=>{let c=this.$(o);c.addEventListener("input",()=>{t.setSetting(a,parseFloat(c.value)),this.$(l).textContent=`${Math.round(parseFloat(c.value)*100)}%`})};r("setMaster","master","setMasterVal"),r("setSfx","sfx","setSfxVal"),this.$("setAutoQ").addEventListener("change",()=>t.setSetting("autoQuality",this.$("setAutoQ").checked))}syncSettings(){let t=this.game.settings;this.$("setQuality").value=t.quality,this.$("setCamera").value=t.camera,this.$("setMaster").value=t.master,this.$("setSfx").value=t.sfx,this.$("setMasterVal").textContent=`${Math.round(t.master*100)}%`,this.$("setSfxVal").textContent=`${Math.round(t.sfx*100)}%`,this.$("setAutoQ").checked=!!t.autoQuality}updateBest(){let t=this.game,e=t.best[`${t.event||"circuit"}:${t.menuDiff}`],n=this.$("bestRecord");if(!e){n.textContent=`${hn[t.menuDiff].name} \xB7 \u6682\u65E0\u7EAA\u5F55`;return}let s=[];e.lap&&s.push(`\u6700\u5FEB\u5708 ${on(e.lap)}`),e.race&&s.push(`\u5B8C\u8D5B ${on(e.race)}`),e.pos&&s.push(`\u6700\u4F73 P${e.pos}`),n.textContent=`${hn[t.menuDiff].name} \xB7 ${s.join(" \xB7 ")||"\u6682\u65E0\u7EAA\u5F55"}`}showOverlay(t){if(t==="settings"){let e=Ku.find(n=>!this.$(n).classList.contains("hidden"));this.settingsFrom=e==="settings"?this.settingsFrom:e||"menu"}for(let e of Ku)this.$(e).classList.toggle("hidden",e!==t);this.game.audioState&&this.game.audio.update({...this.game.audioState,paused:t==="pause"})}showHud(t){this.$("hud").classList.toggle("hidden",!t)}announce(t,e=""){let n=this.$("announce");n.textContent=t,n.className=`show ${e}`,this.announceT=2.4}toast(t){let e=this.$("toast");e.textContent=t,e.className="show",this.toastT=2.2}renderResults(t,e,n){let s=this.game,r=e.finishPos,o=r===1?"\u51A0\u519B\uFF01":r===2?"\u4E9A\u519B":r===3?"\u5B63\u519B":`\u7B2C ${r} \u540D`;this.setText("resTitle",o),this.$("resTitle").className=r<=3?"podium":"",this.setText("resSub",`${s.race.track.def.name} \xB7 ${s.race.track.laps} \u5708 \xB7 ${hn[s.race.diffKey].name}${n?" \xB7 \u65B0\u7EAA\u5F55\uFF01":""}`);let a=[["\u603B\u65F6\u95F4",on(e.finishTime)],["\u6700\u5FEB\u5708",on(e.bestLap)],["\u5E73\u5747\u5708\u901F",on(e.finishTime/s.race.track.laps)],["\u6700\u9AD8\u540D\u6B21",`P${this.game.raceStats.bestPos||r}`]];this.$("resStats").innerHTML=a.map(([l,c])=>`<div class="stat"><span>${l}</span><b>${c}</b></div>`).join(""),this.$("resLaps").innerHTML=e.lapTimes.map((l,c)=>`<div class="lap-row"><span>\u7B2C ${c+1} \u5708</span><b class="${l===e.bestLap?"best":""}">${on(l)}</b></div>`).join(""),this.$("resStandings").innerHTML=t.map(l=>{let c=l.finished?l.pos===1?on(l.finishTime):`+${l.gap.toFixed(2)} s`:`+${l.behind} m`;return`<div class="s-row ${l.isPlayer?"me":""}"><span class="s-pos">${l.pos}</span><i class="s-color" style="background:#${l.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${l.name}</span><span class="s-gap">${c}</span><span class="s-lap">${l.bestLap<1/0?on(l.bestLap):"--"}</span></div>`}).join("")}initMinimap(t){let e=this.$("minimap"),n=Ju(e,196,196),s=n.w,r=n.dpr;this.mmSize=s,this.mmCtx=n.ctx,this.setText("lapTotal",`/ ${t.laps}`);let o=1/0,a=-1/0,l=1/0,c=-1/0;for(let S=0;S<t.N;S++)o=Math.min(o,t.px[S]),a=Math.max(a,t.px[S]),l=Math.min(l,t.pz[S]),c=Math.max(c,t.pz[S]);let u=24,h=Math.min((s-u*2)/(a-o),(s-u*2)/(c-l)),d=(s-(a-o)*h)/2,f=(s-(c-l)*h)/2;this.mm=(S,b)=>[d+(S-o)*h,f+(b-l)*h];let p=document.createElement("canvas");p.width=Math.round(s*r),p.height=Math.round(s*r);let x=p.getContext("2d");x.setTransform(r,0,0,r,0,0),x.lineJoin="round",x.lineCap="round";let g=()=>{x.beginPath();for(let S=0;S<=t.N;S+=6){let[b,A]=this.mm(t.px[S%t.N],t.pz[S%t.N]);S===0?x.moveTo(b,A):x.lineTo(b,A)}x.closePath()},m=x.createRadialGradient(s/2,s/2,s*.12,s/2,s/2,s*.49);m.addColorStop(0,"rgba(6, 9, 14, 0.46)"),m.addColorStop(.75,"rgba(6, 9, 14, 0.24)"),m.addColorStop(1,"rgba(6, 9, 14, 0.0)"),x.fillStyle=m,x.fillRect(0,0,s,s),g(),x.strokeStyle="rgba(0, 0, 0, 0.72)",x.lineWidth=Math.max(7.5,16*h),x.stroke(),g(),x.strokeStyle="rgba(235, 240, 248, 0.52)",x.lineWidth=Math.max(4,10*h),x.stroke(),g(),x.strokeStyle="rgba(255, 255, 255, 0.25)",x.lineWidth=1,x.stroke();let[y,_]=this.mm(t.px[0],t.pz[0]),v=t.rx[0],I=t.rz[0];x.strokeStyle="#ff364c",x.lineWidth=2.6,x.beginPath(),x.moveTo(y-v*6,_-I*6),x.lineTo(y+v*6,_+I*6),x.stroke(),this.mmBg=p}_drawMinimap(t){let e=this.mmCtx,n=this.mmSize;e.clearRect(0,0,n,n),e.drawImage(this.mmBg,0,0,n,n);for(let l of t.order){if(l.isPlayer)continue;let[c,u]=this.mm(l.x,l.z);e.beginPath(),e.arc(c,u,3.6,0,le),e.fillStyle=`#${l.color.toString(16).padStart(6,"0")}`,e.fill(),e.strokeStyle="rgba(0, 0, 0, 0.78)",e.lineWidth=1.3,e.stroke()}let s=t.player,[r,o]=this.mm(s.x,s.z),a=Math.atan2(Math.cos(s.yaw),Math.sin(s.yaw));e.save(),e.translate(r,o),e.rotate(a),e.beginPath(),e.moveTo(7.5,0),e.lineTo(-5.2,-4.8),e.lineTo(-2.8,0),e.lineTo(-5.2,4.8),e.closePath(),e.fillStyle="#ff283e",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.5,e.stroke(),e.restore()}_drawTach(t){let e=this.tachCtx,n=this.tachW,s=n*.5,r=n*.52,o=n*.395;e.clearRect(0,0,n,n);let a=e.createRadialGradient(s,r,o*.18,s,r,o*1.22);a.addColorStop(0,"rgba(8, 11, 17, 0.72)"),a.addColorStop(.76,"rgba(8, 11, 17, 0.44)"),a.addColorStop(1,"rgba(8, 11, 17, 0.0)"),e.fillStyle=a,e.fillRect(0,0,n,n);let l=Math.PI*.78,c=Math.PI*2.22,u=I=>l+(c-l)*I,h=_t(t.rpm/Ie.rpmMax,0,1);e.beginPath(),e.arc(s,r,o,l,c),e.strokeStyle="rgba(255, 255, 255, 0.12)",e.lineWidth=9,e.lineCap="butt",e.stroke(),e.beginPath(),e.arc(s,r,o,u(6800/Ie.rpmMax),c),e.strokeStyle="rgba(230, 30, 50, 0.38)",e.lineWidth=9,e.stroke();let d=e.createLinearGradient(s-o,r,s+o,r);d.addColorStop(0,"#d8e4f5"),d.addColorStop(.62,"#ffffff"),d.addColorStop(.84,"#f5c451"),d.addColorStop(1,"#ff263c"),e.save(),e.beginPath(),e.arc(s,r,o,l,u(h)),e.strokeStyle=t.boosting?"#38d2ff":d,e.lineWidth=9,e.shadowColor=t.boosting?"rgba(56,210,255,0.85)":h>.86?"rgba(255,38,60,0.85)":"rgba(255,255,255,0.35)",e.shadowBlur=12,e.stroke(),e.restore(),e.textAlign="center",e.textBaseline="middle";for(let I=0;I<=8e3;I+=500){let S=u(I/Ie.rpmMax),b=I%1e3===0,A=o-7,E=o-(b?16:11);e.beginPath(),e.moveTo(s+Math.cos(S)*A,r+Math.sin(S)*A),e.lineTo(s+Math.cos(S)*E,r+Math.sin(S)*E),e.strokeStyle=I>=7e3?"#ff3a4f":b?"rgba(255,255,255,0.82)":"rgba(255,255,255,0.36)",e.lineWidth=b?2:1.1,e.stroke(),b&&(e.fillStyle=I>=7e3?"#ff5568":"rgba(235,240,248,0.75)",e.font='700 11px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(String(I/1e3),s+Math.cos(S)*(o-26),r+Math.sin(S)*(o-26)))}let f=.72;for(let I=0;I<7;I++){let S=I/6,b=Math.PI*(1.36+S*.28),A=s+Math.cos(b)*(o-42),E=r+Math.sin(b)*(o-42),M=h>=f+S*(.96-f),T=I<3?"#2be688":I<5?"#f5c451":"#ff2a40";e.beginPath(),e.arc(A,E,3.2,0,le),e.fillStyle=M?T:"rgba(255,255,255,0.14)",e.fill()}let p=o+9;e.lineWidth=3.2,e.lineCap="round",e.beginPath(),e.arc(s,r,p,Math.PI*.78,Math.PI*.96),e.strokeStyle="rgba(255,255,255,0.10)",e.stroke(),t.brake>.02&&(e.beginPath(),e.arc(s,r,p,Math.PI*.78,Math.PI*(.78+.18*t.brake)),e.strokeStyle="#ff3347",e.stroke()),e.beginPath(),e.arc(s,r,p,Math.PI*2.04,Math.PI*2.22),e.strokeStyle="rgba(255,255,255,0.10)",e.stroke(),t.throttle>.02&&(e.beginPath(),e.arc(s,r,p,Math.PI*(2.22-.18*t.throttle),Math.PI*2.22),e.strokeStyle=t.boosting?"#38d2ff":"#32e685",e.stroke());let x=Math.round(Math.abs(t.vF)*3.6);e.fillStyle="#ffffff",e.font='italic 900 54px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(String(x),s-2,r+4),e.fillStyle="rgba(220, 228, 240, 0.56)",e.font='700 10.5px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText("KM / H",s,r+33);let g=t.vF<-.5?"R":String(t.gear),m=s-26,y=r+49,_=52,v=34;e.fillStyle=t.boosting?"rgba(56, 210, 255, 0.22)":"rgba(230, 30, 50, 0.18)",e.strokeStyle=t.boosting?"#38d2ff":h>.88?"#ff3347":"rgba(255,255,255,0.28)",e.lineWidth=1.5,e.beginPath(),e.roundRect(m,y,_,v,6),e.fill(),e.stroke(),e.fillStyle=t.boosting?"#8be8ff":"#ffffff",e.font='italic 900 22px "SF Pro Display", "Helvetica Neue", sans-serif',e.fillText(g,s-1,y+v*.54)}update(t){let e=this.game,n=e.race,s=n.player;if(!s)return;let r=n.racing;this.setText("posBig",s.finished?s.finishPos:s.pos),this.setText("lapNum",Math.min(Math.max(s.lap,1),e.race.track.laps)),this.setText("lapCur",on(r?n.time-s.lapStart:0)),this.setText("lapLast",on(s.lapTimes.length?s.lapTimes[s.lapTimes.length-1]:NaN)),this.setText("lapBest",on(s.bestLap)),this.$("nitroBar").style.width=`${(s.nitro*100).toFixed(1)}%`,this.$("nitroBar").classList.toggle("boost",s.boosting);let o=this.$("boostState");if(o){let a=s.nitro>=.2?"\u5C31\u7EEA":"\u5145\u80FD\u4E2D",l="boost-state";s.boosting?(a="\u6C2E\u6C14\u63A8\u8FDB",l+=" active"):s.slipstream?(a="\u5C3E\u6D41\u5145\u80FD",l+=" charging"):s.slip>3&&s.onRoad&&(a="\u6F02\u79FB\u5145\u80FD",l+=" charging"),o.textContent!==a&&(o.textContent=a),o.className!==l&&(o.className=l)}if(n.lights!==this.lightsN){this.lightsN=n.lights;let a=this.$("startLights").children;for(let l=0;l<a.length;l++)a[l].classList.toggle("on",l<n.lights);this.$("startLights").classList.toggle("hidden",n.lights===0&&r)}if(this.$("wrongWay").classList.toggle("hidden",!n.wrongWay),this.standT-=t,this.standT<=0){this.standT=.25;let a=Math.max(Math.abs(s.vF),25);this.$("standings").innerHTML=n.order.map(l=>{let c=l.isPlayer,u;if(c)u="";else if(l.finished)u="\u5B8C\u8D5B";else{let h=l.progress-s.progress;u=`${h>0?"+":"\u2212"}${(Math.abs(h)/a).toFixed(1)}`}return`<div class="s-row ${c?"me":""}"><span class="s-pos">${l.pos}</span><i class="s-color" style="background:#${l.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${l.name}</span><span class="s-gap">${u}</span></div>`}).join("")}this._drawMinimap(n),this._drawTach(s),this.announceT>0&&(this.announceT-=t,this.announceT<=0&&(this.$("announce").className="")),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(this.$("toast").className=""))}};var G={state:"boot",time:0,autopilot:!1,autotest:!1,headless:!1,menuDiff:"normal",eventQueue:[],stateLog:[],lastError:null};window.__game=G;var Qu=new D,ju=new D,Rc=new D,td=new D;function ed(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Ic(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function nd(i){let t=document.getElementById("error"),e=document.getElementById("errorText");e&&(e.textContent=i&&i.message?String(i.message):String(i)),t&&t.classList.remove("hidden");let n=document.getElementById("loading");n&&n.classList.add("hidden")}function Ti(i){G.state=i,G.stateLog.push(i),G.stateTrace||(G.stateTrace=[]),G.stateTrace.length<40&&G.stateTrace.push([Math.round(performance.now()),i,new Error().stack.split(`
`).slice(2,5).map(t=>t.trim().replace(/^at /,"").replace(/\(.*[\\/]/,"(")).join(" <- ")])}function by(){let i=document.getElementById("scene"),t;try{t=new oo({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch(r){nd(r);return}if(!t.capabilities.isWebGL2){nd(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2"));return}G.renderer=t,t.shadowMap.enabled=!0,t.shadowMap.type=nc,t.toneMapping=ic,t.toneMappingExposure=1,t.outputColorSpace=en,G.settings={...yc,...ed(Is+":settings",{})},Xi[G.settings.quality]||(G.settings.quality="high"),G.settings.carByEvent={...yc.carByEvent,...G.settings.carByEvent||{}},ze[G.settings.event]||(G.settings.event="circuit");let e=G.settings.carByEvent[G.settings.event];G.settings.car=Fe[e]?e:ze[G.settings.event].defaultCar,G.best=ed(Is+":best",{});for(let r of Object.keys(G.best))r.includes(":")||(G.best["circuit:"+r]=G.best[r],delete G.best[r]);G.q=Xi[G.settings.quality],G.exposure=1;let n=new Si;G.scene=n,G.camera=new nn(62,window.innerWidth/Math.max(1,window.innerHeight),.3,9e3),qi(G.settings.event),G.input=new Uo,G.input.init(),G.audio=new Yo,G.race=new Vo(G),G.race.gantryLights=G.trackMesh.startLights,G.cam=new Go(G.camera),G.fx=new Xo(n),G.post=new qo(t,G.q),G.hud=new $o(G),G.audio.setVolumes(G.settings),G.raceStats=null,Lc(!1),Ty(),Pc(),G.race.setup(G.menuDiff),Ti("menu"),G.hud.showOverlay("menu"),G.hud.showHud(!1);let s=document.getElementById("loading");s&&s.classList.add("hidden"),window.addEventListener("error",r=>{G.lastError=r.message;let o=document.createElement("div");o.id="boot-log",o.className="hidden",o.textContent="ERROR: "+r.message,document.body.appendChild(o)}),Cy(),location.hash.startsWith("#autotest")&&setTimeout(Iy,50),requestAnimationFrame(ld)}function qi(i){let t=G,e=ze[i]||ze.circuit;t.trackMesh&&(t.scene.remove(t.trackMesh.group),t.trackMesh.dispose(),t.trackMesh=null),t.env&&(t.scene.remove(t.env.group),Co(t.env.group),t.env.envRT.dispose(),t.env=null),t.event=i in ze?i:"circuit",t.track=new ur(e),t.env=Ru(t.track,t.renderer,t.q,pu[e.theme]),t.scene.add(t.env.group),t.scene.environment=t.env.envRT.texture,t.scene.environmentIntensity=t.env.theme.envIntensity,t.scene.fog=new ao(t.env.fogColor,t.env.fogDensity),t.exposure=t.env.theme.exposure,t.trackMesh=Tu(t.track,t.q,t.env.terrainMat),t.scene.add(t.trackMesh.group),t.race&&(t.race.gantryLights=t.trackMesh.startLights,t.race.setTrack(t.track)),t.hud&&t.hud.initMinimap(t.track)}function wy(i,t){let e=G;if(e.event===i&&e.track){t&&t();return}let n=document.getElementById("loading");n&&n.classList.remove("hidden"),setTimeout(()=>{try{qi(i)}catch(s){e.lastError=s&&s.stack||String(s),console.error(s)}n&&e.state!=="boot"&&n.classList.add("hidden"),t&&t()},30)}function Ty(){window.addEventListener("resize",Pc),document.addEventListener("visibilitychange",()=>{document.hidden&&(G.state==="grid"||G.state==="racing"||G.state==="finished")&&G.pause()})}function Pc(){let i=window.innerWidth,t=Math.max(1,window.innerHeight);G.camera.aspect=i/t,G.camera.updateProjectionMatrix();let e=Math.min(window.devicePixelRatio||1,G.q.pixelRatio);G.renderer.setPixelRatio(e),G.renderer.setSize(i,t),G.post.setSize(i,t,e)}function Lc(i=!0){G.q=Xi[G.settings.quality],G.post.setQuality(G.q),G.env.setQuality(G.q),Pc(),i&&Ic(Is+":settings",G.settings)}function Dc(i){let t=G;t.menuDiff=hn[i]?i:"normal",t.race.setup(t.menuDiff),t.fx.reset(),t.eventQueue.length=0,t.raceStats={bestPos:6,topSpeed:0,bumps:0,wallHits:0},t.finishT=0,t.finishShown=!1,t.wasBoosting=!1,t.testInput=null,t.cam.mode=cr[t.settings.camera]?t.settings.camera:"chase",t.cam.snap(t.race.player),Ti("grid"),t.hud.showOverlay(null),t.hud.showHud(!0),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}function rd(){let i=G,t=i.race,e=t.player;i.finishShown=!0,Ti("results");let n=`${i.event||"circuit"}:${i.menuDiff}`,s=i.best[n]||(i.best[n]={}),r=!1;(!s.lap||e.bestLap<s.lap)&&(s.lap=e.bestLap,r=!0),(!s.race||e.finishTime<s.race)&&(s.race=e.finishTime,r=!0),(!s.pos||e.finishPos<s.pos)&&(s.pos=e.finishPos,r=!0),Ic(Is+":best",i.best),i.hud.renderResults(t.standings(),e,r),i.hud.showOverlay("results")}G.startRace=i=>Dc(i);G.restart=()=>{G.audio.unlock(),Dc(G.menuDiff)};G.toMenu=()=>{G.autopilot=!1,G.testInput=null,G.race.setup(G.menuDiff),G.fx.reset(),Ti("menu"),G.hud.showHud(!1),G.hud.showOverlay("menu"),G.hud.updateBest()};G.pause=()=>{if(!["grid","racing","finished"].includes(G.state))return;G.pausedFrom=G.state,Ti("paused");let i=G.race,t=i.player,e=document.getElementById("pauseInfo");e&&(e.textContent=i.racing?`\u7B2C ${Math.min(Math.max(t.lap,1),i.track.laps)} \u5708 \xB7 \u540D\u6B21 P${t.pos} \xB7 ${on(i.time)}`:"\u53D1\u8F66\u51C6\u5907\u4E2D"),G.hud.showOverlay("pause")};G.resume=()=>{G.state==="paused"&&(Ti(G.pausedFrom||"menu"),G.hud.showOverlay(null),G.input.clear())};G.setSetting=(i,t)=>{if(G.settings[i]=t,i==="quality")Lc();else if(i==="camera"&&["grid","racing","finished"].includes(G.state)&&!G.autopilot)G.cam.mode=t,G.cam.ready=!1;else if(i==="master"||i==="sfx")G.audio.setVolumes(G.settings);else if(i==="car")G.settings.car=Fe[t]?t:"sport",G.settings.carByEvent[G.event||"circuit"]=G.settings.car,G.race.setPlayerModel(G.settings.car),G.state==="menu"&&G.cam.snap(G.race.player);else if(i==="event"){let e=ze[t]?t:"circuit";G.settings.event=e;let n=Fe[G.settings.carByEvent[e]]?G.settings.carByEvent[e]:ze[e].defaultCar;G.settings.car=n,G.settings.carByEvent[e]=n,wy(e,()=>{G.race.setPlayerModel(n),G.race.setup(G.menuDiff),G.fx.reset(),G.state==="menu"&&(G.cam.snap(G.race.player),G.hud.syncMenu())})}Ic(Is+":settings",G.settings)};function od(i){let t=G,e=t.race,n=t.input;if(t.time+=i,n.hit("Escape")&&(t.state==="paused"?t.resume():(t.state==="grid"||t.state==="racing"||t.state==="finished")&&t.pause()),n.hit("KeyM")&&t.hud.toast(t.audio.toggleMute()?"\u5DF2\u9759\u97F3\uFF08M \u6062\u590D\uFF09":"\u58F0\u97F3\u5DF2\u5F00\u542F"),t.state==="menu"||t.state==="paused"||t.state==="results"){n.endFrame();return}t.autopilot||(n.hit("KeyC")&&t.hud.toast(`\u89C6\u89D2\uFF1A${cr[t.cam.cycle()]}`),n.hit("KeyR")&&t.state==="racing"&&(e.resetPlayer(),t.hud.toast("\u5DF2\u590D\u4F4D\u5230\u8D5B\u9053"))),e.step(i);for(let r of e.events)t.eventQueue.push(r);for(let r of e.cars)dr(r.model,r,i,t.time);t.fx.update(i,e,t.time);let s=e.player;if(t.raceStats){t.raceStats.topSpeed=Math.max(t.raceStats.topSpeed,s.vF),t.raceStats.bestPos=Math.min(t.raceStats.bestPos,s.finished?s.finishPos:s.pos),s.wallHit>2&&(t.frameWall=Math.max(t.frameWall||0,s.wallHit));for(let r of e.cars)r.bump>0&&(r.isPlayer||e.player)&&(t.frameBump=Math.max(t.frameBump||0,r.bump))}t.state==="grid"&&e.racing&&Ti("racing"),e.phase==="finished"&&t.state==="racing"&&(Ti("finished"),t.finishT=0),t.state==="finished"&&(t.finishT+=i,t.finishT>3.6&&!t.finishShown&&rd()),n.endFrame()}function Ay(){let i=G,t=i.race,e=t.player;for(let n of i.eventQueue)switch(n.type){case"light":i.audio.play("light");break;case"go":i.audio.play("go"),i.hud.announce("\u51FA\u53D1\uFF01");break;case"lap":i.hud.announce(n.lap===t.track.laps?`\u6700\u540E\u4E00\u5708 \xB7 ${on(n.time)}`:`\u7B2C ${n.lap} \u5708 \xB7 ${on(n.time)}`,n.best?"gold":""),i.audio.play(n.best?"best":"lap");break;case"pos":n.up&&(i.hud.announce(`\u8D85\u8F66\uFF01 P${n.pos}`),i.audio.play("pos"));break;case"bump":break;case"finish":i.audio.play("finish"),i.hud.announce(n.pos===1?"\u51A0\u519B\uFF01":`\u51B2\u7EBF \xB7 P${n.pos}`,n.pos<=3?"gold":"");break;default:break}i.frameWall>2&&(i.audio.play("wall",_t(i.frameWall/15,.2,1)),i.cam.addShake(_t(i.frameWall/20,0,.8)),i.raceStats&&i.raceStats.wallHits++),i.frameBump>1.5&&(i.audio.play("bump",_t(i.frameBump/10,.2,1)),i.cam.addShake(_t(i.frameBump/25,0,.6)),i.raceStats&&i.raceStats.bumps++),i.frameWall=0,i.frameBump=0,e.boosting&&!i.wasBoosting&&i.audio.play("nitro"),i.wasBoosting=e.boosting,i.eventQueue.length=0}function gr(i){let t=G,e=t.race,n=e.player;if(Ay(),t.headless)return;let s=t.state;s==="menu"||s==="results"||s==="finished"?t.cam.update(i,n,{time:t.time,menu:s==="menu",orbit:s!=="menu"}):s!=="paused"&&t.cam.update(i,n,{time:t.time}),t.showroomW=Ps(t.showroomW||0,s==="menu"||s==="results"||s==="finished"?1:0,5,Math.max(i,.016)),t.env.updateShowroomLight&&t.env.updateShowroomLight(n,t.showroomW),Qu.set(n.x,n.y,n.z),ju.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(18+Math.abs(n.vF)*.45),t.env.updateShadow(Qu,ju);let r=s==="menu";t.audioState={rpm:r?Ie.rpmIdle:n.rpm,throttle:r?0:n.throttle,speed:r?0:n.vF,slip:r?0:n.slip,onRoad:n.onRoad,onGrass:r?!1:n.onGrass,onCurb:r?!1:n.onCurb,onDirt:r?!1:n.onLoose,boosting:r?!1:n.boosting,wallScrape:r?0:n.wallScrape,whirr:n.modelKind==="toy",paused:s==="paused"||s==="results"},t.audio.update(t.audioState),s!=="menu"&&t.hud.update(i),Ry(i),ad(i)}var mr=0;function Ry(i){if(!(!G.settings.autoQuality||i<=0)&&(i>.028?mr+=i:mr=Math.max(0,mr-i*.5),mr>4)){mr=0;let t=["low","medium","high","ultra"],e=t.indexOf(G.settings.quality);e>0&&(G.settings.quality=t[e-1],Lc(),G.hud.toast(`\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u5207\u6362\u5230\u300C${Xi[G.settings.quality].name}\u300D\u753B\u8D28`))}}function ad(i){let t=G,e=t.race.player,n=_t(Math.abs(e.vF)/80,0,1);t.nitroFx=Ps(t.nitroFx||0,e.boosting?1:0,6,i);let s=t.env&&t.env.theme,r=s?s.grade:null,o=0,a=[.5,.8];if(t.env&&t.env.sunDir&&r&&r.sunGlare>0){t.camera.getWorldDirection(td);let l=td.dot(t.env.sunDir);l>.15&&(Rc.copy(t.camera.position).addScaledVector(t.env.sunDir,4e3).project(t.camera),a=[Rc.x*.5+.5,Rc.y*.5+.5],o=Math.pow(_t((l-.15)/.85,0,1),2)*r.sunGlare)}t.post.render(t.scene,t.camera,{speed:n*n,nitro:t.nitroFx,time:t.time,exposure:t.exposure||1,grade:r,sunScreen:a,sunVis:o,sunColor:s?s.sky.sun:[1,.88,.65]})}var id=performance.now(),Zo=0,Cc=1/120;function ld(i){if(requestAnimationFrame(ld),G.freeze){ad(0);return}let t=_t((i-id)/1e3,0,.05);id=i;try{Zo+=t;let e=0;for(;Zo>=Cc&&e<8;)od(Cc),Zo-=Cc,e++;e===8&&(Zo=0),gr(t)}catch(e){G.lastError=e&&e.stack||String(e),console.error(e)}}function Cy(){let i=G;i.debug={start(t="normal",{autopilot:e=!0,headless:n=!0,car:s=null,event:r=null}={}){return i.autopilot=e,i.headless=n,i.autotest=!0,r&&ze[r]&&(r!==i.event&&qi(r),i.settings.event=r,s||(s=ze[r].defaultCar)),s&&Fe[s]&&(i.settings.car=s,i.race.setPlayerModel(s)),Dc(t),!0},skipCountdown(){return i.race.countT=3.4+i.race.holdT,i.debug.simulate(1/120),i.race.racing},autopilot(t){i.autopilot=!!t},teleport(t,e=0,n=0,s=0){let r=i.track.worldAt(t,e,{});r.yaw+=s,i.race.player.place(r,n)},input(t){i.testInput=t?{throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,...t}:null},simulate(t,e){let n=Math.round(t*120);for(let s=0;s<n;s++)e&&e(s),od(1/120)},setQuality(t){i.setSetting("quality",t)},state(){let t=i.race,e=t.player;return{state:i.state,phase:t.phase,lights:t.lights,time:+t.time.toFixed(2),racing:t.racing,player:{lap:e.lap,pos:e.pos,s:+e.s.toFixed(1),lat:+e.lat.toFixed(2),vF:+e.vF.toFixed(2),nitro:+e.nitro.toFixed(2),finished:e.finished,finishPos:e.finishPos,lapTimes:e.lapTimes.map(n=>+n.toFixed(2))},cars:t.cars.map(n=>({name:n.name,lap:n.lap,pos:n.pos,progress:+n.progress.toFixed(1),vF:+n.vF.toFixed(1),lat:+n.lat.toFixed(1),finished:n.finished,finishTime:n.finished?+n.finishTime.toFixed(2):null})),error:i.lastError}}}}function Iy(){let i=G;i.autotest=!0,i.headless=!0;let t=location.hash,e=t.includes("=")?t.slice(t.indexOf("=")+1):"race",n=document.getElementById("autotest-result"),s=r=>{n.textContent=JSON.stringify(r),n.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{if(e==="track"){let r={},o=!0;for(let a of Object.keys(ze)){let l=new ur(ze[a]).check(),c=l.minClearance>=45&&l.minRadius>=18&&l.maxGrade<=.08&&l.gridStraight;o=o&&c,r[a]={...l,pass:c}}s({tracks:r,pass:o})}else e==="physics"?Ly(s):e==="probe"?Py(s):e==="race"?Uy(s):e==="flow"?Ny(s):e==="perf"||e.startsWith("perf:")?Fy(s,e.includes(":")?e.slice(5):null):e.startsWith("shot:")?Oy(e.slice(5)):s({error:"unknown mode "+e})}catch(r){s({error:String(r&&r.stack||r)})}}function Py(i){let t=G,e=t.debug,n=t.race,s={};for(let r of Object.keys(ze)){e.start("normal",{autopilot:!1,event:r}),e.skipCountdown();let o=n.player,a=[];e.input({throttle:1});for(let l=0;l<7;l++)e.simulate(1),a.push({t:l+1,vF:+o.vF.toFixed(1),s:+o.s.toFixed(1),lat:+o.lat.toFixed(2),road:o.onRoad,grass:o.onGrass,yawErr:+oi(o.yaw-t.track.yaw[Math.round(o.s/t.track.ds)%t.track.N]).toFixed(2),steer:+o.steer.toFixed(2),wall:+o.wallHit.toFixed(1),bump:+o.bump.toFixed(1)});e.input(null),s[r]={car:o.modelKind,slot:n.cars.indexOf(o),grid:t.track.gridSlot(5),log:a}}i(s)}function Ly(i){let t=G,e=t.debug,n=t.track,s=t.race,r={checks:[],errors:[]},o=(h,d,f)=>r.checks.push({name:h,pass:!!d,info:typeof f=="number"?+f.toFixed(2):f}),a={throttle:1},l={},c={brake:1},u=(h,d)=>{let f=Math.round(h*120);for(let p=0;p<f;p++)if(e.simulate(1/120),d&&d(p)===!1)return p/120;return h};try{e.start("normal",{autopilot:!1}),e.skipCountdown();let h=s.player;e.teleport(10,0,0),e.input(a);let d=u(12,()=>{if(h.vF>=100/3.6)return!1});o("0-100 km/h 3.0~4.5s",d>=3&&d<=4.5,d),e.teleport(10,0,0),e.input(a);let f=0;u(90,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),f=Math.max(f,h.vF)}),o("\u6781\u901F 280~300 km/h",f*3.6>=280&&f*3.6<=300,f*3.6),e.teleport(10,0,50);let p=0;u(60,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),h.nitro=1,e.input({throttle:1,nitro:!0}),p=Math.max(p,h.vF)}),o("\u6C2E\u6C14\u63D0\u901F >= 8%",p>=f*1.08,(p/f-1)*100),e.teleport(10,0,200/3.6),e.input(c);let x=h.s,g=u(6,()=>{if(h.vF<=.3)return!1}),m=h.s-x;o("200 km/h \u5239\u505C 35~90 m",m>35&&m<90,[m,g]),e.teleport(10,0,40),e.input(a),u(4);let y=h.vF;e.teleport(10,12,40),u(4);let _=h.vF;o("\u8349\u5730\u901F\u5EA6 <= \u94FA\u88C5 60%",_<=y*.6,[y,_]),e.teleport(60,14,30,-.6),e.input(a),u(2);let v=n.barrierLat-h.spec.halfWidth;o("\u649E\u5899\u540E\u4ECD\u5728\u754C\u5185",Math.abs(h.lat)<=v+.05&&h.vF<30,[h.lat,h.vF]),e.teleport(1010,0,26),e.input({throttle:.5,steer:1});let I=0;u(1,()=>{I=Math.max(I,Math.abs(h.vL))}),e.teleport(1010,0,26),e.input({throttle:.5,steer:1,handbrake:!0});let S=0;u(1,()=>{S=Math.max(S,Math.abs(h.vL))}),o("\u624B\u5239\u4FA7\u6ED1 > \u6B63\u5E38\u8FC7\u5F2F \xD72",S>I*2&&S>4,[I,S]),s.setup("normal"),e.skipCountdown(),s.cars.forEach((O,Q)=>{O.isPlayer||O.place(n.worldAt(1e3+Q*10,0,{}),0)}),e.teleport(8,0,0),e.simulate(1/120);let b=h.lap;h.yaw+=Math.PI,e.input(a),u(4);let A=h.lap;e.teleport(8,0,15),e.simulate(1/120),u(3);let E=h.lap;o("\u5012\u8F66\u8FC7\u7EBF\u64A4\u4E00\u5708\u3001\u518D\u6B63\u5411\u8FC7\u7EBF\u8865\u56DE\u6765",A===b-1&&E===b&&h.lapTimes.length===0,[b,A,E]),e.teleport(n.length-6,0,20),e.simulate(1/120),h.cp1=!1,h.cp2=!1;let M=h.lap;u(3),o("\u672A\u8FC7\u68C0\u67E5\u70B9\u4E0D\u8BA1\u5708",h.lap===M&&h.lapTimes.length===0,[M,h.lap]);let T=()=>{let O=h.yaw;return u(1),Math.abs(oi(h.yaw-O))};e.start("normal",{autopilot:!1,car:"sport",event:"wasteland"}),e.skipCountdown(),e.teleport(40,0,26),e.input({throttle:.5,steer:1}),T(),e.teleport(40,0,26);let L=T(),N=h.onLoose;t.settings.car="suv",s.setPlayerModel("suv"),e.teleport(40,0,26),T(),e.teleport(40,0,26);let U=T();o("\u571F\u8DEF\u4E0A\u8D8A\u91CE\u8F66\u8F6C\u5F2F\u6BD4\u8DD1\u8F66\u5229\u843D",N&&U>L*1.1,[L,U]),e.start("normal",{autopilot:!1,car:"sport",event:"circuit"}),e.skipCountdown(),e.teleport(10,0,26),e.input({throttle:.5,steer:1}),T(),e.teleport(10,0,26);let k=T();o("\u8DD1\u8F66\u5728\u571F\u8DEF\u4E0A\u8F6C\u5F2F\u6BD4\u94FA\u88C5\u8DEF\u9762\u6162",k>L*1.1,[L,k]),t.event="circuit"}catch(h){r.errors.push(String(h&&h.stack||h))}r.pass=r.errors.length===0&&r.checks.every(h=>h.pass),r.car=s.player.modelKind,i(r)}function Dy(i,t,e){let n=G,s=n.debug,r=n.race,o={event:i,car:t,errors:[],lapTimes:null,ai:[],maxSpeed:0,bumps:0,wallHits:0,posOk:!0,nanOk:!0,inBounds:!0,stuck:[],lights:[]};s.start("normal",{car:t,event:i});let a=n.track,l=r.player,c=0,u=r.cars.map(()=>[]),h=()=>{try{for(let f=0;f<240&&!l.finished;f++){s.simulate(1/120),c+=1/120,r.lights&&o.lights[o.lights.length-1]!==r.lights&&o.lights.push(r.lights),r.cars.map(p=>p.pos).sort().join()!=="1,2,3,4,5,6"&&(o.posOk=!1);for(let p=0;p<r.cars.length;p++){let x=r.cars[p];isFinite(x.x+x.z+x.yaw+x.vx+x.vz+x.s+x.lat)||(o.nanOk=!1),Math.abs(x.lat)>a.barrierLat-x.spec.halfWidth+.15&&(o.inBounds=!1),l.wallHit>2&&o.wallHits++,x.bump>1.5&&o.bumps++,f%120===0&&u[p].push([+c.toFixed(1),+x.progress.toFixed(1)])}o.maxSpeed=Math.max(o.maxSpeed,l.vF)}}catch(f){o.errors.push(String(f&&f.stack||f))}if(!l.finished&&c<480&&o.errors.length<3)setTimeout(h,0);else{o.playerFinished=l.finished,o.simSeconds=+c.toFixed(1),o.lapTimes=l.lapTimes.map(x=>+x.toFixed(2)),o.finishPos=l.finishPos;let f=c,p=()=>{try{for(let x=0;x<240&&!r.cars.every(g=>g.finished)&&c-f<90;x++)s.simulate(1/120),c+=1/120}catch(x){o.errors.push(String(x&&x.stack||x))}!r.cars.every(x=>x.finished)&&c-f<90&&o.errors.length<3?setTimeout(p,0):d()};setTimeout(p,0)}},d=()=>{o.ai=r.cars.map(f=>({name:f.name,finished:f.finished,finishTime:f.finished?+f.finishTime.toFixed(2):null,progress:+f.progress.toFixed(0),bestLap:f.bestLap<1/0?+f.bestLap.toFixed(2):null,laps:f.lapTimes.length}));for(let f=0;f<u.length;f++){let p=u[f];for(let x=0;x<p.length;x++)for(let g=x+1;g<p.length&&p[g][0]-p[x][0]<=5.5;g++)if(p[g][0]-p[x][0]>=4.5&&p[x][0]>5&&p[g][1]-p[x][1]<5){o.stuck.push(r.cars[f].name+" @"+p[x][0]),x=p.length;break}}o.lapsOk=l.lapTimes.length===3&&l.lapTimes.every(f=>f>=40&&f<=95),o.allFinished=r.cars.every(f=>f.finished),o.pass=o.errors.length===0&&o.playerFinished&&o.lapsOk&&o.posOk&&o.nanOk&&o.inBounds&&o.stuck.length===0&&o.allFinished,e(o)};setTimeout(()=>{s.skipCountdown(),setTimeout(h,0)},0)}function Uy(i){let t=[["circuit","toy"],["circuit","sport"],["wasteland","suv"],["forest","dakar"]],e={},n=s=>{if(s>=t.length){i({...e,pass:t.every(([r,o])=>e[`${r}:${o}`]&&e[`${r}:${o}`].pass)});return}setTimeout(()=>Dy(t[s][0],t[s][1],r=>{e[`${t[s][0]}:${t[s][1]}`]=r,n(s+1)}),0)};n(0)}function Ny(i){let t=G,e=t.debug,n=t.race,s=n.player,r={states:[],lights:[],events:[],errors:[],pass:!1},o=l=>r.states.push(l),a=()=>{for(let l of n.events)r.events.includes(l.type)||r.events.push(l.type)};try{o(t.state),e.start("normal"),o(t.state);for(let u=0;u<1200&&t.state==="grid";u++)e.simulate(1/120),n.lights&&r.lights[r.lights.length-1]!==n.lights&&r.lights.push(n.lights);o(t.state);let l=0;for(;t.state==="racing"&&l<420;)e.simulate(1/120),l+=1/120,a();r.finishPos=s.finishPos,o(t.state),e.simulate(4),o(t.state),r.resultsVisible=!document.getElementById("results").classList.contains("hidden"),r.resultsRows=document.querySelectorAll("#resStandings .s-row").length,e.simulate(30),o(t.state),t.restart(),o(t.state),e.skipCountdown(),o(t.state),e.simulate(1),t.pause(),o(t.state);let c=s.progress;e.simulate(1),r.pausedFrozen=Math.abs(s.progress-c)<1e-6,t.resume(),o(t.state),e.simulate(.5),r.resumedMoved=s.progress>c+1,t.toMenu(),o(t.state),r.menuVisible=!document.getElementById("menu").classList.contains("hidden"),r.hudHiddenOnMenu=document.getElementById("hud").classList.contains("hidden"),t.setSetting("car","sport"),r.switchSport=s.modelKind==="sport"&&s.spec===Fe.sport&&s.model.kind!=="toy",e.start("rookie"),e.skipCountdown(),e.simulate(20),r.rookieRuns=s.progress>100,t.toMenu(),o(t.state),t.setSetting("car","toy"),r.switchToy=s.modelKind==="toy"&&s.spec===Fe.toy&&s.model.kind==="toy",t.toMenu(),o(t.state),r.toyRuns=(e.start("rookie"),e.skipCountdown(),e.simulate(20),s.progress>100),t.toMenu(),qi("wasteland"),t.race.setPlayerModel("suv"),t.race.setup("rookie"),t.hud.initMinimap(t.track),r.eventSwitch=t.event==="wasteland"&&t.track.def.surface==="dirt"&&n.cars.slice(0,5).every(u=>u.spec.offroad),e.skipCountdown(),e.simulate(20),r.wastelandRuns=s.progress>100&&s.onLoose===!1?!1:s.progress>100,t.best={},t.event="wasteland",t.menuDiff="normal",rd(),r.recordsKeyed=!!t.best["wasteland:normal"]&&!t.best.normal,t.toMenu(),qi("forest"),r.forestBuilt=t.track.def.surface==="gravel"&&t.track.def.theme==="forest",qi("circuit"),r.circuitBack=t.track.def.surface==="asphalt"&&n.cars[0].modelKind==="sport",o(t.state)}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{t.setSetting("event","forest"),setTimeout(()=>{try{r.asyncSwitch=t.event==="forest"&&s.modelKind==="dakar"&&t.track.def.surface==="gravel"&&n.cars[0].modelKind==="dakar"&&document.getElementById("loading").classList.contains("hidden"),t.setSetting("event","circuit")}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{r.asyncBack=t.event==="circuit"&&t.track.def.surface==="asphalt"}catch(l){r.errors.push(String(l&&l.stack||l))}sd(r,i)},400)},400)}catch(l){r.errors.push(String(l&&l.stack||l)),sd(r,i)}},0)}function sd(i,t){let e=i.states;i.pass=i.errors.length===0&&e[0]==="menu"&&e[1]==="grid"&&e[2]==="racing"&&e[3]==="finished"&&e[4]==="results"&&e[5]==="results"&&e[6]==="grid"&&e[7]==="racing"&&e[8]==="paused"&&e[9]==="racing"&&e[10]==="menu"&&e[12]==="menu"&&e[13]==="menu"&&e.length===14&&i.lights.join()==="1,2,3,4,5"&&i.resultsVisible&&i.resultsRows===6&&i.pausedFrozen&&i.resumedMoved&&i.menuVisible&&i.rookieRuns&&i.switchSport&&i.switchToy&&i.toyRuns&&i.eventSwitch&&i.wastelandRuns&&i.recordsKeyed&&i.forestBuilt&&i.circuitBack&&i.asyncSwitch&&i.asyncBack,t(i)}function Fy(i,t=null){let e=G,n=e.debug;n.start("normal",{autopilot:!0,headless:!1,event:t}),n.skipCountdown(),n.simulate(8);let s=[],r=performance.now(),o=0,a=()=>{let l=performance.now();if(s.push(l-r),r=l,++o<600)requestAnimationFrame(a);else{let c=s.slice(5).sort((d,f)=>d-f),u=c.reduce((d,f)=>d+f,0)/c.length,h=e.post.info||e.renderer.info.render;i({avgFps:+(1e3/u).toFixed(1),p50:+c[Math.floor(c.length*.5)].toFixed(2),p95:+c[Math.floor(c.length*.95)].toFixed(2),worst:+c[c.length-1].toFixed(2),drawCalls:h.calls,triangles:h.triangles,pixelRatio:e.renderer.getPixelRatio(),size:[e.renderer.domElement.width,e.renderer.domElement.height],quality:e.settings.quality,event:e.event,car:e.race.player.modelKind,error:e.lastError})}};requestAnimationFrame(a)}function Oy(i){let t=G,e=t.debug,n=t.race,s=n.player,r=t.camera;t.headless=!1;let o=h=>e.simulate(h),a=(h=.016)=>{t.cam.snap(s);for(let d=0;d<30;d++)gr(h)};if(i==="overview"){t.freeze=!0;let[h,d]=t.env.center,f=0;for(let p=0;p<t.track.N;p++)f=Math.max(f,Math.abs(t.track.px[p]-h),Math.abs(t.track.pz[p]-d));r.position.set(h,f*1.25+300,d+30),r.up.set(0,0,-1),r.fov=60,r.updateProjectionMatrix(),r.lookAt(h,0,d),t.post.render(t.scene,r,{time:0}),document.title="SHOT_READY";return}if(i==="wasteland"||i==="forest"||i==="menuWasteland"||i==="menuForest"){let h=i.toLowerCase().includes("forest")?"forest":"wasteland",d=ze[h];t.event!==h&&qi(h),t.settings.event=h,t.settings.car=d.defaultCar,t.race.setPlayerModel(d.defaultCar),i.startsWith("menu")?(t.toMenu(),t.hud.showOverlay("menu"),t.hud.syncMenu(),t.headless=!1,t.time=20,a(.05)):(e.start("normal",{headless:!1,event:h,car:d.defaultCar}),e.skipCountdown(),o(i==="forest"?22:26),a())}else if(i==="suv"||i==="buggy"||i==="dakar"){e.start("normal",{autopilot:!1,headless:!1,event:"wasteland",car:i}),o(.3),gr(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=40,r.updateProjectionMatrix(),r.position.set(s.x+f*5.2+h*4.2,s.y+2.6,s.z+p*5.2+d*4.2),r.lookAt(s.x,s.y+.9,s.z)}else if(i==="menu")t.time=20,a(.05);else if(i==="car"){e.start("normal",{autopilot:!1,headless:!1,car:"sport"}),o(.4),gr(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=38,r.updateProjectionMatrix(),r.position.set(s.x+f*4.4+h*3.8,s.y+1.55,s.z+p*4.4+d*3.8),r.lookAt(s.x,s.y+.62,s.z)}else if(i==="grid")e.start("normal",{autopilot:!1,headless:!1}),o(2.2),a();else if(i==="race")e.start("normal",{headless:!1}),e.skipCountdown(),o(20),a();else if(i==="drift")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1e3,1.5,27),e.input({throttle:.7,steer:1,handbrake:!0}),o(.75),e.input({throttle:1,steer:.35}),o(.35),a();else if(i==="nitro")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(120,0,52),s.nitro=1,e.input({throttle:1,nitro:!0}),o(.8),a();else if(i==="hairpin")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1040,-3,30),e.input({throttle:1}),o(.5),a();else if(i==="finish"||i==="results"){e.start("normal",{headless:!1}),e.skipCountdown();let h=0;for(;t.state==="racing"&&h<400;)e.simulate(1/60),h+=1/60;i==="finish"?(e.simulate(1.6),a()):(e.simulate(4),a())}else if(i==="pause"||i==="settings")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.input({throttle:1}),o(5),a(),i==="pause"?t.pause():t.hud.showOverlay("settings");else if(i==="toy"||i==="toyTop"||i==="toyFront"||i==="toyRear"||i==="toyRace"||i==="toyHood"||i==="toyRoof")if(e.start("normal",{autopilot:i!=="toy"&&i!=="toyTop"&&i!=="toyFront"&&i!=="toyRear",headless:!1,car:"toy"}),i==="toyRace"||i==="toyHood"||i==="toyRoof")i==="toyHood"&&(t.cam.mode="hood"),i==="toyRoof"&&(t.cam.mode="roof"),o(14),a();else{o(.3),gr(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,p=h;r.up.set(0,1,0),r.fov=42,r.updateProjectionMatrix();let x=(g,m,y)=>r.position.set(s.x+f*g+h*y,s.y+m,s.z+p*g+d*y);i==="toy"?(x(3.3,2.9,.7),r.lookAt(s.x,s.y+.55,s.z)):i==="toyTop"?(x(.01,4.8,0),r.up.set(h,0,d),r.lookAt(s.x,s.y+.3,s.z)):i==="toyFront"?(x(.4,1.35,3.9),r.lookAt(s.x,s.y+.6,s.z)):i==="toyRear"&&(x(0,1.7,-3.7),r.lookAt(s.x,s.y+.6,s.z))}else a();t.freeze=!0;let l=(s.clone,null),c=new D(s.x,s.y+.6,s.z).project(r),u=document.createElement("div");u.id="shot-info",u.className="hidden",u.textContent=JSON.stringify({name:i,state:t.state,cam:r.position.toArray().map(h=>+h.toFixed(2)),car:[s.x,s.y,s.z].map(h=>+h.toFixed(2)),screen:[Math.round((c.x+1)*800),Math.round((1-c.y)*450)],camMode:t.cam.mode}),document.body.appendChild(u),document.title="SHOT_READY"}setTimeout(by,50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
