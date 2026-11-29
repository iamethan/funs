(()=>{var Ou=0,fc=1,Bu=2;var yh=1,Pl=2,Nn=3,si=0,He=1,Pe=2,ei=0,ni=1,ri=2,pc=3,mc=4,ku=5,yi=100,zu=101,Hu=102,Vu=103,Gu=104,Wu=200,Xu=201,qu=202,Yu=203,ao=204,oo=205,$u=206,Zu=207,Ku=208,Ju=209,Qu=210,ju=211,td=212,ed=213,nd=214,lo=0,co=1,ho=2,ns=3,uo=4,fo=5,po=6,mo=7,Mh=0,id=1,sd=2,ii=0,rd=1,ad=2,od=3,Ll=4,ld=5,cd=6,hd=7;var Sh=300,is=301,ss=302,go=303,xo=304,Qr=306,Ei=1e3,On=1001,_o=1002,rn=1003,ud=1004;var Qs=1005;var En=1006,Ta=1007;var bi=1008;var _n=1009,bh=1010,Eh=1011,Ls=1012,Dl=1013,wi=1014,wn=1015,Wn=1016,Ul=1017,Nl=1018,rs=1020,wh=35902,Th=1021,Ah=1022,xn=1023,Rh=1024,Ch=1025,ji=1026,as=1027,Fl=1028,Ol=1029,Ih=1030,Bl=1031;var kl=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,vo=35840,yo=35841,Mo=35842,So=35843,bo=36196,Eo=37492,wo=37496,To=37808,Ao=37809,Ro=37810,Co=37811,Io=37812,Po=37813,Lo=37814,Do=37815,Uo=37816,No=37817,Fo=37818,Oo=37819,Bo=37820,ko=37821,Rr=36492,zo=36494,Ho=36495,Ph=36283,Vo=36284,Go=36285,Wo=36286;var Cr=2300,Xo=2301,Aa=2302,gc=2400,xc=2401,_c=2402;var dd=3200,fd=3201;var Lh=0,pd=1,bn="",ze="srgb",ds="srgb-linear",jr="linear",ce="srgb";var Fi=7680;var vc=519,md=512,gd=513,xd=514,Dh=515,_d=516,vd=517,yd=518,Md=519,yc=35044,ta=35048;var Mc="300 es",Bn=2e3,Ir=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ra=Math.PI/180,qo=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Sd(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],E=s[1],v=s[4],_=s[7],A=s[2],b=s[5],M=s[8];return r[0]=a*x+o*E+l*A,r[3]=a*g+o*v+l*b,r[6]=a*p+o*_+l*M,r[1]=c*x+u*E+h*A,r[4]=c*g+u*v+h*b,r[7]=c*p+u*_+h*M,r[2]=d*x+f*E+m*A,r[5]=d*g+f*v+m*b,r[8]=d*p+f*_+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new Kt;function Uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){let i=Pr("canvas");return i.style.display="block",i}var Sc={};function Ts(i){i in Sc||(Sc[i]=!0,console.warn(i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Td(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],Ec=[.2126,.7152,.0722],wc=[.3127,.329],Tc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[ds]:{primaries:bc,whitePoint:wc,transfer:jr,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:Ec,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:bc,whitePoint:wc,transfer:ce,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:Ec,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var Oi,Yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Pr("canvas")),Oi.width=t.width,Oi.height=t.height;let n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ad=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rd=0,Ze=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=En,a=bi,o=xn,l=_n,c=i.DEFAULT_ANISOTROPY,u=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=fs(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Sh;Ze.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(f+1)/2,A=(p+1)/2,b=(u+d)/4,M=(h+x)/4,I=(m+g)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=M/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=M/r,s=I/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-o,p=l*d+c*f+u*m+h*x,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),b=Math.atan2(A,p*E);g=Math.sin(g*b)/A,o=Math.sin(o*b)/A}let _=o*E;if(l=l*g+d*_,c=c*g+f*_,u=u*g+m*_,h=h*g+x*_,g===1-o){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-o*f,t[e+2]=c*m+u*f+o*d-l*h,t[e+3]=u*m-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new D,Rc=new De,zn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),tr.subVectors(this.max,ys),Bi.subVectors(t.a,ys),ki.subVectors(t.b,ys),zi.subVectors(t.c,ys),Zn.subVectors(ki,Bi),Kn.subVectors(zi,ki),fi.subVectors(Bi,zi);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-fi.z,fi.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,fi.z,0,-fi.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-fi.y,fi.x,0];return!Da(e,Bi,ki,zi,tr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Bi,ki,zi,tr))?!1:(er.crossVectors(Zn,Kn),e=[er.x,er.y,er.z],Da(e,Bi,ki,zi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,js=new zn,Bi=new D,ki=new D,zi=new D,Zn=new D,Kn=new D,fi=new D,ys=new D,tr=new D,er=new D,pi=new D;function Da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Cd=new zn,Ms=new D,Ua=new D,Ti=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Ua)),this.expandByPoint(Ms.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new D,Na=new D,nr=new D,Jn=new D,Fa=new D,ir=new D,Oa=new D,Ko=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=Jn.dot(this.direction),l=-Jn.dot(nr),c=Jn.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Na).addScaledVector(nr,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){Fa.subVectors(e,t),ir.subVectors(n,t),Oa.crossVectors(Fa,ir);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);let l=o*this.direction.dot(ir.crossVectors(Jn,ir));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(Jn));if(c<0||l+c>a)return null;let u=-o*Jn.dot(Oa);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+x,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Pd)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Qn.crossVectors(n,nn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Qn.crossVectors(n,nn)),Qn.normalize(),sr.crossVectors(nn,Qn),s[0]=Qn.x,s[4]=sr.x,s[8]=nn.x,s[1]=Qn.y,s[5]=sr.y,s[9]=nn.y,s[2]=Qn.z,s[6]=sr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],v=n[7],_=n[11],A=n[15],b=s[0],M=s[4],I=s[8],S=s[12],y=s[1],C=s[5],U=s[9],N=s[13],F=s[2],Z=s[6],z=s[10],at=s[14],q=s[3],gt=s[7],St=s[11],It=s[15];return r[0]=a*b+o*y+l*F+c*q,r[4]=a*M+o*C+l*Z+c*gt,r[8]=a*I+o*U+l*z+c*St,r[12]=a*S+o*N+l*at+c*It,r[1]=u*b+h*y+d*F+f*q,r[5]=u*M+h*C+d*Z+f*gt,r[9]=u*I+h*U+d*z+f*St,r[13]=u*S+h*N+d*at+f*It,r[2]=m*b+x*y+g*F+p*q,r[6]=m*M+x*C+g*Z+p*gt,r[10]=m*I+x*U+g*z+p*St,r[14]=m*S+x*N+g*at+p*It,r[3]=E*b+v*y+_*F+A*q,r[7]=E*M+v*C+_*Z+A*gt,r[11]=E*I+v*U+_*z+A*St,r[15]=E*S+v*N+_*at+A*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+g*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],E=h*g*c-x*d*c+x*l*f-o*g*f-h*l*p+o*d*p,v=m*d*c-u*g*c-m*l*f+a*g*f+u*l*p-a*d*p,_=u*x*c-m*h*c+m*o*f-a*x*f-u*o*p+a*h*p,A=m*h*l-u*x*l-m*o*d+a*x*d+u*o*g-a*h*g,b=e*E+n*v+s*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return t[0]=E*M,t[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*M,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*M,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*M,t[4]=v*M,t[5]=(u*g*r-m*d*r+m*s*f-e*g*f-u*s*p+e*d*p)*M,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*M,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*f+e*l*f)*M,t[8]=_*M,t[9]=(m*h*r-u*x*r-m*n*f+e*x*f+u*n*p-e*h*p)*M,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*M,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*M,t[12]=A*M,t[13]=(u*x*s-m*h*s+m*n*d-e*x*d-u*n*g+e*h*g)*M,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*M,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,m=r*h,x=a*u,g=a*h,p=o*h,E=l*c,v=l*u,_=l*h,A=n.x,b=n.y,M=n.z;return s[0]=(1-(x+p))*A,s[1]=(f+_)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(d+p))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(m+v)*M,s[9]=(g-E)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let c=1/r,u=1/a,h=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,m;if(o===Bn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ir)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,f=(n+s)*u,m,x;if(o===Bn)m=(a+r)*h,x=-2*h;else if(o===Ir)m=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new D,mn=new jt,Id=new D(0,0,0),Pd=new D(1,1,1),Qn=new D,sr=new D,nn=new D,Cc=new jt,Ic=new De,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ld=0,Pc=new D,Vi=new De,Ln=new jt,rr=new D,Ss=new D,Dd=new D,Ud=new De,Lc=new D(1,0,0),Dc=new D(0,1,0),Uc=new D(0,0,1),Nc={type:"added"},Nd={type:"removed"},Gi={type:"childadded",child:null},Ba={type:"childremoved",child:null},Ke=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Xe,n=new De,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Kt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Pc.copy(t).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ss,rr,this.up):Ln.lookAt(rr,Ss,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nd),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new D(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new D,Dn=new D,ka=new D,Un=new D,Wi=new D,Xi=new D,Fc=new D,za=new D,Ha=new D,Va=new D,Ga=new Se,Wa=new Se,Xa=new Se,Mi=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Dn.subVectors(n,e),ka.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(Dn),l=gn.dot(ka),c=Dn.dot(Dn),u=Dn.dot(ka),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Dn.subVectors(t,e),gn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),gn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),za.subVectors(t,n);let l=Wi.dot(za),c=Xi.dot(za);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);let u=Wi.dot(Ha),h=Xi.dot(Ha);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Wi,a);Va.subVectors(t,r);let f=Wi.dot(Va),m=Xi.dot(Va);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Xi,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Fc.subVectors(r,s),o=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(Fc,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Sd(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.fromWorkingColorSpace(ke.copy(this),t),Math.round(Le(ke.r*255,0,255))*65536+Math.round(Le(ke.g*255,0,255))*256+Math.round(Le(ke.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,s=ke.g,r=ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=ze){ee.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,s=ke.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ar);let n=Ca(jn.h,ar.h,e),s=Ca(jn.s,ar.s,e),r=Ca(jn.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new zt;zt.NAMES=Nh;var Fd=0,Ai=class extends ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=fs(),this.name="",this.blending=ni,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nr=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new D,or=new dt,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var Fr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Od=0,cn=new jt,Ya=new Ke,qi=new D,sn=new zn,bs=new zn,Ie=new D,Ae=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(sn.min,bs.min),sn.expandByPoint(Ie),Ie.addVectors(sn.max,bs.max),sn.expandByPoint(Ie)):(sn.expandByPoint(bs.min),sn.expandByPoint(bs.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ie.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Ie.add(qi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let c=new D,u=new D,h=new D,d=new dt,f=new dt,m=new dt,x=new D,g=new D;function p(I,S,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(C),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(C),o[I].add(x),o[S].add(x),o[y].add(x),l[I].add(g),l[S].add(g),l[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,S=E.length;I<S;++I){let y=E[I],C=y.start,U=y.count;for(let N=C,F=C+U;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,_=new D,A=new D,b=new D;function M(I){A.fromBufferAttribute(s,I),b.copy(A);let S=o[I];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);let C=_.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,C)}for(let I=0,S=E.length;I<S;++I){let y=E[I],C=y.start,U=y.count;for(let N=C,F=C+U;N<F;N+=3)M(t.getX(N+0)),M(t.getX(N+1)),M(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new me(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new jt,mi=new Ko,lr=new Ti,Bc=new D,cr=new D,hr=new D,ur=new D,$a=new D,dr=new D,kc=new D,fr=new D,Ft=class extends Ke{constructor(t=new Ae,e=new Nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&($a.fromBufferAttribute(h,t),a?dr.addScaledVector($a,u):dr.addScaledVector($a.sub(e),u))}e.add(dr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(lr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(lr,Bc)===null||mi.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,A=v;_<A;_+=3){let b=o.getX(_),M=o.getX(_+1),I=o.getX(_+2);s=pr(this,p,t,n,c,u,h,b,M,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=pr(this,a,t,n,c,u,h,E,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=E,A=v;_<A;_+=3){let b=_,M=_+1,I=_+2;s=pr(this,p,t,n,c,u,h,b,M,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,v=g+1,_=g+2;s=pr(this,a,t,n,c,u,h,E,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Bd(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:i}}function pr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,cr),i.getVertexPosition(l,hr),i.getVertexPosition(c,ur);let u=Bd(i,t,e,n,cr,hr,ur,kc);if(u){let h=new D;Mi.getBarycoord(kc,cr,hr,ur,h),s&&(u.uv=Mi.getInterpolatedAttribute(s,o,l,c,h,new dt)),r&&(u.uv1=Mi.getInterpolatedAttribute(r,o,l,c,h,new dt)),a&&(u.normal=Mi.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Mi.getNormal(cr,hr,ur,d.normal),u.face=d,u.barycoord=h}return u}var te=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(h,2));function m(x,g,p,E,v,_,A,b,M,I,S){let y=_/M,C=A/I,U=_/2,N=A/2,F=b/2,Z=M+1,z=I+1,at=0,q=0,gt=new D;for(let St=0;St<z;St++){let It=St*C-N;for(let xt=0;xt<Z;xt++){let bt=xt*y-U;gt[x]=bt*E,gt[g]=It*v,gt[p]=F,c.push(gt.x,gt.y,gt.z),gt[x]=0,gt[g]=0,gt[p]=b>0?1:-1,u.push(gt.x,gt.y,gt.z),h.push(xt/M),h.push(1-St/I),at+=1}}for(let St=0;St<I;St++)for(let It=0;It<M;It++){let xt=d+It+Z*St,bt=d+It+Z*(St+1),W=d+(It+1)+Z*(St+1),j=d+(It+1)+Z*St;l.push(xt,bt,j),l.push(bt,W,j),q+=6}o.addGroup(f,q,S),f+=q,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function kd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var zd={clone:os,merge:Ge},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Br=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new D,zc=new dt,Hc=new dt,We=class extends Br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Hc),e.subVectors(Hc,zc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yi=-90,$i=1,Jo=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Yi,$i,t,e);s.layers=this.layers,this.add(s);let r=new We(Yi,$i,t,e);r.layers=this.layers,this.add(r);let a=new We(Yi,$i,t,e);a.layers=this.layers,this.add(a);let o=new We(Yi,$i,t,e);o.layers=this.layers,this.add(o);let l=new We(Yi,$i,t,e);l.layers=this.layers,this.add(l);let c=new We(Yi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},kr=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:is,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qo=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:ei});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=En),new Jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Za=new D,Gd=new D,Wd=new Kt,Fn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wd.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Ti,mr=new D,Ds=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],E=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,g-f,_-p).normalize(),n[1].setComponents(l+r,d+c,g+f,_+p).normalize(),n[2].setComponents(l+a,d+u,g+m,_+E).normalize(),n[3].setComponents(l-a,d-u,g-m,_-E).normalize(),n[4].setComponents(l-o,d-h,g-x,_-v).normalize(),e===Bn)n[5].setComponents(l+o,d+h,g+x,_+v).normalize();else if(e===Ir)n[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Oh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xd(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ne=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let E=p*d-a;for(let v=0;v<c;v++){let _=v*h-r;m.push(_,-E,0),x.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let v=E+c*p,_=E+c*(p+1),A=E+1+c*(p+1),b=E+1+c*p;f.push(v,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tf=`#ifdef USE_BATCHING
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
#endif`,ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,af=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gf=`#define PI 3.141592653589793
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
} // validated`,xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bf=`uniform bool receiveShadow;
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
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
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
#endif`,Xf=`struct PhysicalMaterial {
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
}`,qf=`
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:qd,alphahash_pars_fragment:Yd,alphamap_fragment:$d,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:Jd,aomap_fragment:Qd,aomap_pars_fragment:jd,batching_pars_vertex:tf,batching_vertex:ef,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,cube_uv_reflection_fragment:xf,defaultnormal_vertex:_f,displacementmap_pars_vertex:vf,displacementmap_vertex:yf,emissivemap_fragment:Mf,emissivemap_pars_fragment:Sf,colorspace_fragment:bf,colorspace_pars_fragment:Ef,envmap_fragment:wf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Af,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:kf,envmap_vertex:Cf,fog_vertex:If,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:Df,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Of,lights_pars_begin:Bf,lights_toon_fragment:zf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Xf,lights_fragment_begin:qf,lights_fragment_maps:Yf,lights_fragment_end:$f,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Kf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Qf,map_fragment:jf,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:yp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:Ep,dithering_pars_fragment:wp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:Up,skinnormal_vertex:Np,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:kp,transmission_fragment:zp,transmission_pars_fragment:Hp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:$p,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:Jp,depth_vert:Qp,depth_frag:jp,distanceRGBA_vert:tm,distanceRGBA_frag:em,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:xm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:ym,points_frag:Mm,shadow_vert:Sm,shadow_frag:bm,sprite_vert:Em,sprite_frag:wm},yt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ge([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ge([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ge([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ge([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ge([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ge([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ge([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ge([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ge([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ge([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ge([yt.lights,yt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Sn.physical={uniforms:Ge([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var gr={r:0,b:0,g:0},xi=new Xe,Tm=new jt;function Am(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function x(E){let v=!1,_=m(E);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Qr)?(u===void 0&&(u=new Ft(new te(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:os(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xi.copy(v.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(xi)),u.material.toneMapped=ee.getTransfer(_.colorSpace)!==ce,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ft(new Ne(2,2),new Ue({name:"BackgroundMaterial",uniforms:os(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ee.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(gr,Fh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(o,l)},render:x,addToRenderList:g}}function Rm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(y,C,U,N,F){let Z=!1,z=h(N,U,C);r!==z&&(r=z,c(r.object)),Z=f(y,N,U,F),Z&&m(y,N,U,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(y,C,U,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,C,U){let N=U.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let Z=F[C.id];Z===void 0&&(Z={},F[C.id]=Z);let z=Z[N];return z===void 0&&(z=d(l()),Z[N]=z),z}function d(y){let C=[],U=[],N=[];for(let F=0;F<e;F++)C[F]=0,U[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,C,U,N){let F=r.attributes,Z=C.attributes,z=0,at=U.getAttributes();for(let q in at)if(at[q].location>=0){let St=F[q],It=Z[q];if(It===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(It=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(It=y.instanceColor)),St===void 0||St.attribute!==It||It&&St.data!==It.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(y,C,U,N){let F={},Z=C.attributes,z=0,at=U.getAttributes();for(let q in at)if(at[q].location>=0){let St=Z[q];St===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(St=y.instanceColor));let It={};It.attribute=St,St&&St.data&&(It.data=St.data),F[q]=It,z++}r.attributes=F,r.attributesNum=z,r.index=N}function x(){let y=r.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function g(y){p(y,0)}function p(y,C){let U=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;U[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),F[y]!==C&&(i.vertexAttribDivisor(y,C),F[y]=C)}function E(){let y=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==y[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function v(y,C,U,N,F,Z,z){z===!0?i.vertexAttribIPointer(y,C,U,F,Z):i.vertexAttribPointer(y,C,U,N,F,Z)}function _(y,C,U,N){x();let F=N.attributes,Z=U.getAttributes(),z=C.defaultAttributeValues;for(let at in Z){let q=Z[at];if(q.location>=0){let gt=F[at];if(gt===void 0&&(at==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),at==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),gt!==void 0){let St=gt.normalized,It=gt.itemSize,xt=t.get(gt);if(xt===void 0)continue;let bt=xt.buffer,W=xt.type,j=xt.bytesPerElement,lt=W===i.INT||W===i.UNSIGNED_INT||gt.gpuType===Dl;if(gt.isInterleavedBufferAttribute){let st=gt.data,_t=st.stride,Tt=gt.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<q.locationSize;At++)p(q.location+At,st.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<q.locationSize;At++)g(q.location+At);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let At=0;At<q.locationSize;At++)v(q.location+At,It/q.locationSize,W,St,_t*j,(Tt+It/q.locationSize*At)*j,lt)}else{if(gt.isInstancedBufferAttribute){for(let st=0;st<q.locationSize;st++)p(q.location+st,gt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let st=0;st<q.locationSize;st++)g(q.location+st);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let st=0;st<q.locationSize;st++)v(q.location+st,It/q.locationSize,W,St,It*j,It/q.locationSize*st*j,lt)}}else if(z!==void 0){let St=z[at];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(q.location,St);break;case 3:i.vertexAttrib3fv(q.location,St);break;case 4:i.vertexAttrib4fv(q.location,St);break;default:i.vertexAttrib1fv(q.location,St)}}}}E()}function A(){I();for(let y in n){let C=n[y];for(let U in C){let N=C[U];for(let F in N)u(N[F].object),delete N[F];delete C[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let U in C){let N=C[U];for(let F in N)u(N[F].object),delete N[F];delete C[U]}delete n[y.id]}function M(y){for(let C in n){let U=n[C];if(U[y.id]===void 0)continue;let N=U[y.id];for(let F in N)u(N[F].object),delete N[F];delete U[y.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Cm(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==xn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let I=M===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==_n&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==wn&&!I)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function Pm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,v=E*4,_=p.clippingState||null;l.value=_,_=u(m,d,v,f);for(let A=0;A!==v;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(h[v]).applyMatrix4(E,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Lm(i){let t=new WeakMap;function e(a,o){return o===go?a.mapping=is:o===xo&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===go||o===xo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Qo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=class extends Br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ji=4,Vc=[.125,.215,.35,.446,.526,.582],Si=20,Ka=new ls,Gc=new zt,Ja=null,Qa=0,ja=0,to=!1,vi=(1+Math.sqrt(5))/2,Zi=1/vi,Wc=[new D(-vi,Zi,0),new D(vi,Zi,0),new D(-Zi,0,vi),new D(Zi,0,vi),new D(0,vi,-Zi),new D(0,vi,Zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,ja),this._renderer.xr.enabled=to,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===is||t.mapping===ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Wn,format:xn,colorSpace:ds,depthBuffer:!1},s=Xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Gc),u.toneMapping=ii,u.autoClear=!1;let f=new Nr({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new Ft(new te,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Gc),x=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):E===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;xr(s,E*v,p>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===is||t.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wc[(s-r-1)%Wc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ft(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Si-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);let p=[],E=0;for(let M=0;M<Si;++M){let I=M/x,S=Math.exp(-I*I/2);p.push(S),M===0?E+=S:M<g&&(E+=2*S)}for(let M=0;M<p.length;M++)p[M]=p[M]/E;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let _=this._sizeLods[s],A=3*_*(s>v-Ji?s-v+Ji:0),b=4*(this._cubeSize-_);xr(e,A,b,3*_,2*_),l.setRenderTarget(e),l.render(h,Ka)}};function Dm(i){let t=[],e=[],n=[],s=i,r=i-Ji+1+Vc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ji?l=Vc[a-i+Ji-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let b=0;b<f;b++){let M=b%3*2/3-1,I=b>2?0:-1,S=[M,I,0,M+2/3,I,0,M+2/3,I+1,0,M,I,0,M+2/3,I+1,0,M,I+1,0];E.set(S,x*m*b),v.set(d,g*m*b);let y=[b,b,b,b,b,b];_.set(y,p*m*b)}let A=new Ae;A.setAttribute("position",new me(E,x)),A.setAttribute("uv",new me(v,g)),A.setAttribute("faceIndex",new me(_,p)),t.push(A),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xc(i,t,e){let n=new an(i,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Um(i,t,e){let n=new Float32Array(Si),s=new D(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function qc(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Yc(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Nm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===go||l===xo,u=l===is||l===ss;if(c||u){let h=t.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new cs(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new cs(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,t,e,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let v=0,_=E.length;v<_;v+=3){let A=E[v+0],b=E[v+1],M=E[v+2];d.push(A,b,b,M,M,A)}}else if(m!==void 0){let E=m.array;x=m.version;for(let v=0,_=E.length/3-1;v<_;v+=3){let A=v+0,b=v+1,M=v+2;d.push(A,b,b,M,M,A)}}else return;let g=new(Uh(d)?Or:Fr)(d,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Bm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let S=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*A*4*h),M=new Dr(b,_,A,h);M.type=wn,M.needsUpdate=!0;let I=v*4;for(let y=0;y<h;y++){let C=g[y],U=p[y],N=E[y],F=_*A*4*y;for(let Z=0;Z<C.count;Z++){let z=Z*I;f===!0&&(s.fromBufferAttribute(C,Z),b[F+z+0]=s.x,b[F+z+1]=s.y,b[F+z+2]=s.z,b[F+z+3]=0),m===!0&&(s.fromBufferAttribute(U,Z),b[F+z+4]=s.x,b[F+z+5]=s.y,b[F+z+6]=s.z,b[F+z+7]=0),x===!0&&(s.fromBufferAttribute(N,Z),b[F+z+8]=s.x,b[F+z+9]=s.y,b[F+z+10]=s.z,b[F+z+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new dt(_,A)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var zr=class extends Ze{constructor(t,e,n,s,r,a,o,l,c,u=ji){if(u!==ji&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ji&&(n=wi),n===void 0&&u===as&&(n=rs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bh=new Ze,$c=new zr(1,1),kh=new Dr,zh=new Zo,Hh=new kr,Zc=[],Kc=[],Jc=new Float32Array(16),Qc=new Float32Array(9),jc=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ea(i,t){let e=Kc[t];e===void 0&&(e=new Int32Array(t),Kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function qm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Ce(e,n)}}function Ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Qc.set(n),i.uniformMatrix3fv(this.addr,!1,Qc),Ce(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Ce(e,n)}}function Zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($c.compareFunction=Dh,r=$c):r=Bh,e.setTexture2D(t||r,s)}function s0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function r0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function a0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function o0(i){switch(i){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return jm;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(i,t){i.uniform1fv(this.addr,t)}function c0(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function h0(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function u0(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function d0(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f0(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p0(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m0(i,t){i.uniform1iv(this.addr,t)}function g0(i,t){i.uniform2iv(this.addr,t)}function x0(i,t){i.uniform3iv(this.addr,t)}function _0(i,t){i.uniform4iv(this.addr,t)}function v0(i,t){i.uniform1uiv(this.addr,t)}function y0(i,t){i.uniform2uiv(this.addr,t)}function M0(i,t){i.uniform3uiv(this.addr,t)}function S0(i,t){i.uniform4uiv(this.addr,t)}function b0(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bh,r[a])}function E0(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zh,r[a])}function w0(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hh,r[a])}function T0(i,t,e){let n=this.cache,s=t.length,r=ea(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kh,r[a])}function A0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return h0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}var jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o0(e.type)}},tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eo=/(\w+)(\])?(\[|\.)?/g;function th(i,t){i.seq.push(t),i.map[t.id]=t}function R0(i,t,e){let n=i.name,s=n.length;for(eo.lastIndex=0;;){let r=eo.exec(n),a=eo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(e,c===void 0?new jo(o,i,t):new tl(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new el(o),th(e,h)),e=h}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);R0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var C0=37297,I0=0;function P0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var nh=new Kt;function L0(i){ee._getMatrix(nh,ee.workingColorSpace,i);let t=`mat3( ${nh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ih(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+P0(i.getShaderSource(t),a)}else return s}function D0(i,t){let e=L0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U0(i,t){let e;switch(t){case rd:e="Linear";break;case ad:e="Reinhard";break;case od:e="Cineon";break;case Ll:e="ACESFilmic";break;case cd:e="AgX";break;case hd:e="Neutral";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _r=new D;function N0(){ee.getLuminanceCoefficients(_r);let i=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function O0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function As(i){return i!==""}function sh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(k0,H0)}var z0=new Map;function H0(i,t){let e=Jt[t];if(e===void 0){let n=z0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(V0,G0)}function G0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function W0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function X0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Y0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:t="ENVMAP_BLENDING_MULTIPLY";break;case id:t="ENVMAP_BLENDING_MIX";break;case sd:t="ENVMAP_BLENDING_ADD";break}return t}function $0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Z0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=W0(e),c=X0(e),u=q0(e),h=Y0(e),d=$0(e),f=F0(e),m=O0(r),x=s.createProgram(),g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(As).join(`
`),p.length>0&&(p+=`
`)):(g=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ii?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,D0("linearToOutputTexel",e.outputColorSpace),N0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=nl(a),a=sh(a,e),a=rh(a,e),o=nl(o),o=sh(o,e),o=rh(o,e),a=ah(a),o=ah(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=E+g+a,_=E+p+o,A=eh(s,s.VERTEX_SHADER,v),b=eh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(A).trim(),F=s.getShaderInfoLog(b).trim(),Z=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,b);else{let at=ih(s,A,"vertex"),q=ih(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+at+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:Z,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(A),s.deleteShader(b),I=new es(s,x),S=B0(s,x)}let I;this.getUniforms=function(){return I===void 0&&M(this),I};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,C0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var K0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sl(t),e.set(t,n)),n}},sl=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function J0(i,t,e,n,s,r,a){let o=new Ur,l=new il,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,C,U,N){let F=U.fog,Z=N.geometry,z=S.isMeshStandardMaterial?U.environment:null,at=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),q=at&&at.mapping===Qr?at.image.height:null,gt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=St!==void 0?St.length:0,xt=0;Z.morphAttributes.position!==void 0&&(xt=1),Z.morphAttributes.normal!==void 0&&(xt=2),Z.morphAttributes.color!==void 0&&(xt=3);let bt,W,j,lt;if(gt){let le=Sn[gt];bt=le.vertexShader,W=le.fragmentShader}else bt=S.vertexShader,W=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),lt=l.getFragmentShaderID(S);let st=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,At=N.isBatchedMesh===!0,Vt=!!S.map,$=!!S.matcap,it=!!at,P=!!S.aoMap,Ut=!!S.lightMap,et=!!S.bumpMap,ft=!!S.normalMap,pt=!!S.displacementMap,Wt=!!S.emissiveMap,Et=!!S.metalnessMap,R=!!S.roughnessMap,w=S.anisotropy>0,k=S.clearcoat>0,J=S.dispersion>0,nt=S.iridescence>0,Q=S.sheen>0,Lt=S.transmission>0,ot=w&&!!S.anisotropyMap,Rt=k&&!!S.clearcoatMap,Qt=k&&!!S.clearcoatNormalMap,rt=k&&!!S.clearcoatRoughnessMap,Dt=nt&&!!S.iridescenceMap,Xt=nt&&!!S.iridescenceThicknessMap,K=Q&&!!S.sheenColorMap,Y=Q&&!!S.sheenRoughnessMap,mt=!!S.specularMap,Mt=!!S.specularColorMap,Pt=!!S.specularIntensityMap,L=Lt&&!!S.transmissionMap,ht=Lt&&!!S.thicknessMap,X=!!S.gradientMap,tt=!!S.alphaMap,vt=S.alphaTest>0,wt=!!S.alphaHash,$t=!!S.extensions,Me=ii;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Oe={shaderID:gt,shaderType:S.type,shaderName:S.name,vertexShader:bt,fragmentShader:W,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:At,batchingColor:At&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:Vt,matcap:$,envMap:it,envMapMode:it&&at.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Ut,bumpMap:et,normalMap:ft,displacementMap:d&&pt,emissiveMap:Wt,normalMapObjectSpace:ft&&S.normalMapType===pd,normalMapTangentSpace:ft&&S.normalMapType===Lh,metalnessMap:Et,roughnessMap:R,anisotropy:w,anisotropyMap:ot,clearcoat:k,clearcoatMap:Rt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:rt,dispersion:J,iridescence:nt,iridescenceMap:Dt,iridescenceThicknessMap:Xt,sheen:Q,sheenColorMap:K,sheenRoughnessMap:Y,specularMap:mt,specularColorMap:Mt,specularIntensityMap:Pt,transmission:Lt,transmissionMap:L,thicknessMap:ht,gradientMap:X,opaque:S.transparent===!1&&S.blending===ni&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:wt,combine:S.combine,mapUv:Vt&&x(S.map.channel),aoMapUv:P&&x(S.aoMap.channel),lightMapUv:Ut&&x(S.lightMap.channel),bumpMapUv:et&&x(S.bumpMap.channel),normalMapUv:ft&&x(S.normalMap.channel),displacementMapUv:pt&&x(S.displacementMap.channel),emissiveMapUv:Wt&&x(S.emissiveMap.channel),metalnessMapUv:Et&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:ot&&x(S.anisotropyMap.channel),clearcoatMapUv:Rt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:K&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Y&&x(S.sheenRoughnessMap.channel),specularMapUv:mt&&x(S.specularMap.channel),specularColorMapUv:Mt&&x(S.specularColorMap.channel),specularIntensityMapUv:Pt&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:ht&&x(S.thicknessMap.channel),alphaMapUv:tt&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ft||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(Vt||tt),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Vt&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===ce,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(E(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let y=m[S.type],C;if(y){let U=Sn[y];C=zd.clone(U.uniforms)}else C=S.uniforms;return C}function A(S,y){let C;for(let U=0,N=u.length;U<N;U++){let F=u[U];if(F.cacheKey===y){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Z0(i,y,S,r),u.push(C)),C}function b(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function M(S){l.remove(S)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:M,programs:u,dispose:I}}function Q0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function o(h,d,f,m,x,g){let p=a(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,m,x,g){let p=a(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||j0),n.length>1&&n.sort(d||lh),s.length>1&&s.sort(d||lh)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ch,i.set(n,[a])):s>=r.length?(a=new ch,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ig=0;function sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rg(i){let t=new eg,e=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new jt,a=new jt;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,v=0,_=0,A=0,b=0,M=0;c.sort(sg);for(let S=0,y=c.length;S<y;S++){let C=c[S],U=C.color,N=C.intensity,F=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*N,h+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],N);M++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=C.shadow.matrix,E++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(U).multiplyScalar(N),z.distance=F,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let at=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,at.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[x]=at.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Z,_++}x++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(U).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=z,g++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let at=C.shadow,q=e.get(C);q.shadowIntensity=at.intensity,q.shadowBias=at.bias,q.shadowNormalBias=at.normalBias,q.shadowRadius=at.radius,q.shadowMapSize=at.mapSize,q.shadowCameraNear=at.camera.near,q.shadowCameraFar=at.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=C.shadow.matrix,v++}n.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==A||I.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=A,I.numLightProbes=M,n.version=ig++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function hh(i){let t=new rg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ag(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hh(i),t.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rl=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function cg(i,t,e){let n=new Ds,s=new dt,r=new dt,a=new Se,o=new rl({depthPacking:fd}),l=new al,c={},u=e.maxTextureSize,h={[si]:He,[He]:si,[Pe]:Pe},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:og,fragmentShader:lg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let p=this.type;this.render=function(b,M,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==Nn&&this.type===Nn,F=p===Nn&&this.type!==Nn;for(let Z=0,z=b.length;Z<z;Z++){let at=b[Z],q=at.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let gt=q.getFrameExtents();if(s.multiply(gt),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/gt.x),s.x=r.x*gt.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/gt.y),s.y=r.y*gt.y,q.mapSize.y=r.y)),q.map===null||N===!0||F===!0){let It=this.type!==Nn?{minFilter:rn,magFilter:rn}:{};q.map!==null&&q.map.dispose(),q.map=new an(s.x,s.y,It),q.map.texture.name=at.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let St=q.getViewportCount();for(let It=0;It<St;It++){let xt=q.getViewport(It);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),U.viewport(a),q.updateMatrices(at,It),n=q.getFrustum(),_(M,I,q.camera,at,this.type)}q.isPointLightShadow!==!0&&this.type===Nn&&E(q,I),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,C)};function E(b,M){let I=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,I,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,I,f,x,null)}function v(b,M,I,S){let y=null,C=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let U=y.uuid,N=M.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let Z=F[N];Z===void 0&&(Z=y.clone(),F[N]=Z,M.addEventListener("dispose",A)),y=Z}if(y.visible=M.visible,y.wireframe=M.wireframe,S===Nn?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:h[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=I}return y}function _(b,M,I,S,y){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Nn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let N=t.update(b),F=b.material;if(Array.isArray(F)){let Z=N.groups;for(let z=0,at=Z.length;z<at;z++){let q=Z[z],gt=F[q.materialIndex];if(gt&&gt.visible){let St=v(b,gt,S,y);b.onBeforeShadow(i,b,M,I,N,St,q),i.renderBufferDirect(I,null,N,St,b,q),b.onAfterShadow(i,b,M,I,N,St,q)}}}else if(F.visible){let Z=v(b,F,S,y);b.onBeforeShadow(i,b,M,I,N,Z,null),i.renderBufferDirect(I,null,N,Z,b,null),b.onAfterShadow(i,b,M,I,N,Z,null)}}let U=b.children;for(let N=0,F=U.length;N<F;N++)_(U[N],M,I,S,y)}function A(b){b.target.removeEventListener("dispose",A);for(let I in c){let S=c[I],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var hg={[lo]:co,[ho]:po,[uo]:mo,[ns]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:ns};function ug(i,t){function e(){let L=!1,ht=new Se,X=null,tt=new Se(0,0,0,0);return{setMask:function(vt){X!==vt&&!L&&(i.colorMask(vt,vt,vt,vt),X=vt)},setLocked:function(vt){L=vt},setClear:function(vt,wt,$t,Me,Oe){Oe===!0&&(vt*=Me,wt*=Me,$t*=Me),ht.set(vt,wt,$t,Me),tt.equals(ht)===!1&&(i.clearColor(vt,wt,$t,Me),tt.copy(ht))},reset:function(){L=!1,X=null,tt.set(-1,0,0,0)}}}function n(){let L=!1,ht=!1,X=null,tt=null,vt=null;return{setReversed:function(wt){if(ht!==wt){let $t=t.get("EXT_clip_control");ht?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Me=vt;vt=null,this.setClear(Me)}ht=wt},getReversed:function(){return ht},setTest:function(wt){wt?st(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(wt){X!==wt&&!L&&(i.depthMask(wt),X=wt)},setFunc:function(wt){if(ht&&(wt=hg[wt]),tt!==wt){switch(wt){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=wt}},setLocked:function(wt){L=wt},setClear:function(wt){vt!==wt&&(ht&&(wt=1-wt),i.clearDepth(wt),vt=wt)},reset:function(){L=!1,X=null,tt=null,vt=null,ht=!1}}}function s(){let L=!1,ht=null,X=null,tt=null,vt=null,wt=null,$t=null,Me=null,Oe=null;return{setTest:function(le){L||(le?st(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(le){ht!==le&&!L&&(i.stencilMask(le),ht=le)},setFunc:function(le,dn,Rn){(X!==le||tt!==dn||vt!==Rn)&&(i.stencilFunc(le,dn,Rn),X=le,tt=dn,vt=Rn)},setOp:function(le,dn,Rn){(wt!==le||$t!==dn||Me!==Rn)&&(i.stencilOp(le,dn,Rn),wt=le,$t=dn,Me=Rn)},setLocked:function(le){L=le},setClear:function(le){Oe!==le&&(i.clearStencil(le),Oe=le)},reset:function(){L=!1,ht=null,X=null,tt=null,vt=null,wt=null,$t=null,Me=null,Oe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,v=null,_=null,A=null,b=null,M=new zt(0,0,0),I=0,S=!1,y=null,C=null,U=null,N=null,F=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,at=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=at>=1):q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=at>=2);let gt=null,St={},It=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),bt=new Se().fromArray(It),W=new Se().fromArray(xt);function j(L,ht,X,tt){let vt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<X;$t++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ht+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return wt}let lt={};lt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(ns),et(!1),ft(fc),st(i.CULL_FACE),P(ei);function st(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function _t(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Tt(L,ht){return h[L]!==ht?(i.bindFramebuffer(L,ht),h[L]=ht,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function At(L,ht){let X=f,tt=!1;if(L){X=d.get(ht),X===void 0&&(X=[],d.set(ht,X));let vt=L.textures;if(X.length!==vt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,$t=vt.length;wt<$t;wt++)X[wt]=i.COLOR_ATTACHMENT0+wt;X.length=vt.length,tt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,tt=!0);tt&&i.drawBuffers(X)}function Vt(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let $={[yi]:i.FUNC_ADD,[zu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};$[Vu]=i.MIN,$[Gu]=i.MAX;let it={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[ao]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[oo]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[nd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(L,ht,X,tt,vt,wt,$t,Me,Oe,le){if(L===ei){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),L!==ku){if(L!==g||le!==S){if((p!==yi||_!==yi)&&(i.blendEquation(i.FUNC_ADD),p=yi,_=yi),le)switch(L){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,v=null,A=null,b=null,M.set(0,0,0),I=0,g=L,S=le}return}vt=vt||ht,wt=wt||X,$t=$t||tt,(ht!==p||vt!==_)&&(i.blendEquationSeparate($[ht],$[vt]),p=ht,_=vt),(X!==E||tt!==v||wt!==A||$t!==b)&&(i.blendFuncSeparate(it[X],it[tt],it[wt],it[$t]),E=X,v=tt,A=wt,b=$t),(Me.equals(M)===!1||Oe!==I)&&(i.blendColor(Me.r,Me.g,Me.b,Oe),M.copy(Me),I=Oe),g=L,S=!1}function Ut(L,ht){L.side===Pe?_t(i.CULL_FACE):st(i.CULL_FACE);let X=L.side===He;ht&&(X=!X),et(X),L.blending===ni&&L.transparent===!1?P(ei):P(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let tt=L.stencilWrite;o.setTest(tt),tt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Wt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function ft(L){L!==Ou?(st(i.CULL_FACE),L!==C&&(L===fc?i.cullFace(i.BACK):L===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),C=L}function pt(L){L!==U&&(z&&i.lineWidth(L),U=L)}function Wt(L,ht,X){L?(st(i.POLYGON_OFFSET_FILL),(N!==ht||F!==X)&&(i.polygonOffset(ht,X),N=ht,F=X)):_t(i.POLYGON_OFFSET_FILL)}function Et(L){L?st(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function R(L){L===void 0&&(L=i.TEXTURE0+Z-1),gt!==L&&(i.activeTexture(L),gt=L)}function w(L,ht,X){X===void 0&&(gt===null?X=i.TEXTURE0+Z-1:X=gt);let tt=St[X];tt===void 0&&(tt={type:void 0,texture:void 0},St[X]=tt),(tt.type!==L||tt.texture!==ht)&&(gt!==X&&(i.activeTexture(X),gt=X),i.bindTexture(L,ht||lt[L]),tt.type=L,tt.texture=ht)}function k(){let L=St[gt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(L){bt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),bt.copy(L))}function Y(L){W.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),W.copy(L))}function mt(L,ht){let X=c.get(ht);X===void 0&&(X=new WeakMap,c.set(ht,X));let tt=X.get(L);tt===void 0&&(tt=i.getUniformBlockIndex(ht,L.name),X.set(L,tt))}function Mt(L,ht){let tt=c.get(ht).get(L);l.get(ht)!==tt&&(i.uniformBlockBinding(ht,tt,L.__bindingPointIndex),l.set(ht,tt))}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},gt=null,St={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,v=null,_=null,A=null,b=null,M=new zt(0,0,0),I=0,S=!1,y=null,C=null,U=null,N=null,F=null,bt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:_t,bindFramebuffer:Tt,drawBuffers:At,useProgram:Vt,setBlending:P,setMaterial:Ut,setFlipSided:et,setCullFace:ft,setLineWidth:pt,setPolygonOffset:Wt,setScissorTest:Et,activeTexture:R,bindTexture:w,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:Dt,texImage3D:Xt,updateUBOMapping:mt,uniformBlockBinding:Mt,texStorage2D:Qt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Lt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Rt,scissor:K,viewport:Y,reset:Pt}}function uh(i,t,e,n){let s=dg(n);switch(e){case Th:return i*t;case Rh:return i*t;case Ch:return i*t*2;case Fl:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case kl:return i*t*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:case So:return Math.max(i,16)*Math.max(t,8)/4;case vo:case Mo:return Math.max(i,8)*Math.max(t,8)/2;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case zo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ph:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(i){switch(i){case _n:case bh:return{byteLength:1,components:1};case Ls:case Eh:case Wn:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case wi:case Dl:case wn:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return f?new OffscreenCanvas(R,w):Pr("canvas")}function x(R,w,k){let J=1,nt=Et(R);if((nt.width>k||nt.height>k)&&(J=k/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(J*nt.width),Lt=Math.floor(J*nt.height);h===void 0&&(h=m(Q,Lt));let ot=w?m(Q,Lt):h;return ot.width=Q,ot.height=Lt,ot.getContext("2d").drawImage(R,0,0,Q,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+Lt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,w,k,J,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){let Lt=nt?jr:ee.getTransfer(J);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=Lt===ce?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(R,w){let k;return R?w===null||w===wi||w===rs?k=i.DEPTH24_STENCIL8:w===wn?k=i.DEPTH32F_STENCIL8:w===Ls&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wi||w===rs?k=i.DEPTH_COMPONENT24:w===wn?k=i.DEPTH_COMPONENT32F:w===Ls&&(k=i.DEPTH_COMPONENT16),k}function A(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==rn&&R.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function b(R){let w=R.target;w.removeEventListener("dispose",b),I(w),w.isVideoTexture&&u.delete(w)}function M(R){let w=R.target;w.removeEventListener("dispose",M),y(w)}function I(R){let w=n.get(R);if(w.__webglInit===void 0)return;let k=R.source,J=d.get(k);if(J){let nt=J[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(R),Object.keys(J).length===0&&d.delete(k)}n.remove(R)}function S(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let k=R.source,J=d.get(k);delete J[w.__cacheKey],a.memory.textures--}function y(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let nt=0;nt<w.__webglFramebuffer[J].length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[J][nt]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=R.textures;for(let J=0,nt=k.length;J<nt;J++){let Q=n.get(k[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(R)}let C=0;function U(){C=0}function N(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function F(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Z(R,w){let k=n.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,R,w);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function z(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){W(k,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function at(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){W(k,R,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function q(R,w){let k=n.get(R);if(R.version>0&&k.__version!==R.version){j(k,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let gt={[Ei]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},St={[rn]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},It={[md]:i.NEVER,[Md]:i.ALWAYS,[gd]:i.LESS,[Dh]:i.LEQUAL,[xd]:i.EQUAL,[yd]:i.GEQUAL,[_d]:i.GREATER,[vd]:i.NOTEQUAL};function xt(R,w){if(w.type===wn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===En||w.magFilter===Ta||w.magFilter===Qs||w.magFilter===bi||w.minFilter===En||w.minFilter===Ta||w.minFilter===Qs||w.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,gt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,gt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,gt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,It[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==Qs&&w.minFilter!==bi||w.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function bt(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",b));let J=w.source,nt=d.get(J);nt===void 0&&(nt={},d.set(J,nt));let Q=F(w);if(Q!==R.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[Q].usedTimes++;let Lt=nt[R.__cacheKey];Lt!==void 0&&(nt[R.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(w)),R.__cacheKey=Q,R.__webglTexture=nt[Q].texture}return k}function W(R,w,k){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let nt=bt(R,w),Q=w.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+k);let Lt=n.get(Q);if(Q.version!==Lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+k);let ot=ee.getPrimaries(ee.workingColorSpace),Rt=w.colorSpace===bn?null:ee.getPrimaries(w.colorSpace),Qt=w.colorSpace===bn||ot===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let rt=x(w.image,!1,s.maxTextureSize);rt=Wt(w,rt);let Dt=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),K=v(w.internalFormat,Dt,Xt,w.colorSpace,w.isVideoTexture);xt(J,w);let Y,mt=w.mipmaps,Mt=w.isVideoTexture!==!0,Pt=Lt.__version===void 0||nt===!0,L=Q.dataReady,ht=A(w,rt);if(w.isDepthTexture)K=_(w.format===as,w.type),Pt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,K,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,K,rt.width,rt.height,0,Dt,Xt,null));else if(w.isDataTexture)if(mt.length>0){Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ht,K,mt[0].width,mt[0].height);for(let X=0,tt=mt.length;X<tt;X++)Y=mt[X],Mt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Y.width,Y.height,Dt,Xt,Y.data):e.texImage2D(i.TEXTURE_2D,X,K,Y.width,Y.height,0,Dt,Xt,Y.data);w.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(i.TEXTURE_2D,ht,K,rt.width,rt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Dt,Xt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,K,rt.width,rt.height,0,Dt,Xt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,K,mt[0].width,mt[0].height,rt.depth);for(let X=0,tt=mt.length;X<tt;X++)if(Y=mt[X],w.format!==xn)if(Dt!==null)if(Mt){if(L)if(w.layerUpdates.size>0){let vt=uh(Y.width,Y.height,w.format,w.type);for(let wt of w.layerUpdates){let $t=Y.data.subarray(wt*vt/Y.data.BYTES_PER_ELEMENT,(wt+1)*vt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,wt,Y.width,Y.height,1,Dt,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Y.width,Y.height,rt.depth,Dt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,K,Y.width,Y.height,rt.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Y.width,Y.height,rt.depth,Dt,Xt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,K,Y.width,Y.height,rt.depth,0,Dt,Xt,Y.data)}else{Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,ht,K,mt[0].width,mt[0].height);for(let X=0,tt=mt.length;X<tt;X++)Y=mt[X],w.format!==xn?Dt!==null?Mt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Y.width,Y.height,Dt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,X,K,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Y.width,Y.height,Dt,Xt,Y.data):e.texImage2D(i.TEXTURE_2D,X,K,Y.width,Y.height,0,Dt,Xt,Y.data)}else if(w.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,K,rt.width,rt.height,rt.depth),L)if(w.layerUpdates.size>0){let X=uh(rt.width,rt.height,w.format,w.type);for(let tt of w.layerUpdates){let vt=rt.data.subarray(tt*X/rt.data.BYTES_PER_ELEMENT,(tt+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Dt,Xt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Dt,Xt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,rt.width,rt.height,rt.depth,0,Dt,Xt,rt.data);else if(w.isData3DTexture)Mt?(Pt&&e.texStorage3D(i.TEXTURE_3D,ht,K,rt.width,rt.height,rt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Dt,Xt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,K,rt.width,rt.height,rt.depth,0,Dt,Xt,rt.data);else if(w.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ht,K,rt.width,rt.height);else{let X=rt.width,tt=rt.height;for(let vt=0;vt<ht;vt++)e.texImage2D(i.TEXTURE_2D,vt,K,X,tt,0,Dt,Xt,null),X>>=1,tt>>=1}}else if(mt.length>0){if(Mt&&Pt){let X=Et(mt[0]);e.texStorage2D(i.TEXTURE_2D,ht,K,X.width,X.height)}for(let X=0,tt=mt.length;X<tt;X++)Y=mt[X],Mt?L&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Dt,Xt,Y):e.texImage2D(i.TEXTURE_2D,X,K,Dt,Xt,Y);w.generateMipmaps=!1}else if(Mt){if(Pt){let X=Et(rt);e.texStorage2D(i.TEXTURE_2D,ht,K,X.width,X.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Xt,rt)}else e.texImage2D(i.TEXTURE_2D,0,K,Dt,Xt,rt);g(w)&&p(J),Lt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function j(R,w,k){if(w.image.length!==6)return;let J=bt(R,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let Q=n.get(nt);if(nt.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let Lt=ee.getPrimaries(ee.workingColorSpace),ot=w.colorSpace===bn?null:ee.getPrimaries(w.colorSpace),Rt=w.colorSpace===bn||Lt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,Dt=[];for(let tt=0;tt<6;tt++)!Qt&&!rt?Dt[tt]=x(w.image[tt],!0,s.maxCubemapSize):Dt[tt]=rt?w.image[tt].image:w.image[tt],Dt[tt]=Wt(w,Dt[tt]);let Xt=Dt[0],K=r.convert(w.format,w.colorSpace),Y=r.convert(w.type),mt=v(w.internalFormat,K,Y,w.colorSpace),Mt=w.isVideoTexture!==!0,Pt=Q.__version===void 0||J===!0,L=nt.dataReady,ht=A(w,Xt);xt(i.TEXTURE_CUBE_MAP,w);let X;if(Qt){Mt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,mt,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){X=Dt[tt].mipmaps;for(let vt=0;vt<X.length;vt++){let wt=X[vt];w.format!==xn?K!==null?Mt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,wt.width,wt.height,K,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,mt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,wt.width,wt.height,K,Y,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,mt,wt.width,wt.height,0,K,Y,wt.data)}}}else{if(X=w.mipmaps,Mt&&Pt){X.length>0&&ht++;let tt=Et(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,mt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){Mt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt[tt].width,Dt[tt].height,K,Y,Dt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,mt,Dt[tt].width,Dt[tt].height,0,K,Y,Dt[tt].data);for(let vt=0;vt<X.length;vt++){let $t=X[vt].image[tt].image;Mt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,$t.width,$t.height,K,Y,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,mt,$t.width,$t.height,0,K,Y,$t.data)}}else{Mt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,K,Y,Dt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,mt,K,Y,Dt[tt]);for(let vt=0;vt<X.length;vt++){let wt=X[vt];Mt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,K,Y,wt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,mt,K,Y,wt.image[tt])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function lt(R,w,k,J,nt,Q){let Lt=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),Rt=v(k.internalFormat,Lt,ot,k.colorSpace),Qt=n.get(w),rt=n.get(k);if(rt.__renderTarget=w,!Qt.__hasExternalTextures){let Dt=Math.max(1,w.width>>Q),Xt=Math.max(1,w.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,Rt,Dt,Xt,w.depth,0,Lt,ot,null):e.texImage2D(nt,Q,Rt,Dt,Xt,0,Lt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,nt,rt.__webglTexture,0,et(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,nt,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,nt=J&&J.isDepthTexture?J.type:null,Q=_(w.stencilBuffer,nt),Lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=et(w);ft(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Q,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,R)}else{let J=w.textures;for(let nt=0;nt<J.length;nt++){let Q=J[nt],Lt=r.convert(Q.format,Q.colorSpace),ot=r.convert(Q.type),Rt=v(Q.internalFormat,Lt,ot,Q.colorSpace),Qt=et(w);k&&ft(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Rt,w.width,w.height):ft(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,Rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let nt=J.__webglTexture,Q=et(w);if(w.depthTexture.format===ji)ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(w.depthTexture.format===as)ft(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let w=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");_t(w.__webglFramebuffer,R)}else if(k){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),st(w.__webglDepthbuffer[J],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(R,w,k){let J=n.get(R);w!==void 0&&lt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Tt(R)}function Vt(R){let w=R.texture,k=n.get(R),J=n.get(w);R.addEventListener("dispose",M);let nt=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),Q){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let Rt=0;Rt<w.mipmaps.length;Rt++)k.__webglFramebuffer[ot][Rt]=i.createFramebuffer()}else k.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)k.__webglFramebuffer[ot]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ot=0,Rt=nt.length;ot<Rt;ot++){let Qt=n.get(nt[ot]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<nt.length;ot++){let Rt=nt[ot];k.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let Qt=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),Dt=v(Rt.internalFormat,Qt,rt,Rt.colorSpace,R.isXRRenderTarget===!0),Xt=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),st(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),xt(i.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)lt(k.__webglFramebuffer[ot][Rt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Rt);else lt(k.__webglFramebuffer[ot],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ot=0,Rt=nt.length;ot<Rt;ot++){let Qt=nt[ot],rt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),xt(i.TEXTURE_2D,Qt),lt(k.__webglFramebuffer,R,Qt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),g(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,J.__webglTexture),xt(ot,w),w.mipmaps&&w.mipmaps.length>0)for(let Rt=0;Rt<w.mipmaps.length;Rt++)lt(k.__webglFramebuffer[Rt],R,w,i.COLOR_ATTACHMENT0,ot,Rt);else lt(k.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ot,0);g(w)&&p(ot),e.unbindTexture()}R.depthBuffer&&Tt(R)}function $(R){let w=R.textures;for(let k=0,J=w.length;k<J;k++){let nt=w[k];if(g(nt)){let Q=E(R),Lt=n.get(nt).__webglTexture;e.bindTexture(Q,Lt),p(Q),e.unbindTexture()}}}let it=[],P=[];function Ut(R){if(R.samples>0){if(ft(R)===!1){let w=R.textures,k=R.width,J=R.height,nt=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(R),ot=w.length>1;if(ot)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let Qt=n.get(w[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,nt,i.NEAREST),l===!0&&(it.length=0,P.length=0,it.push(i.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(it.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let Qt=n.get(w[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Wt(R,w){let k=R.colorSpace,J=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==ds&&k!==bn&&(ee.getTransfer(k)===ce?(J!==xn||nt!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Et(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=z,this.setTexture3D=at,this.setTextureCube=q,this.rebindTextures=At,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ft}function pg(i,t){function e(n,s=bn){let r,a=ee.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===xn)return i.RGBA;if(n===Rh)return i.LUMINANCE;if(n===Ch)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===yo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Eo||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Eo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===To||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===zo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Vo||n===Go||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ol=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xg=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ue({vertexShader:gg,fragmentShader:xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=new ll,g=e.getContextAttributes(),p=null,E=null,v=[],_=[],A=new dt,b=null,M=new We;M.viewport=new Se;let I=new We;I.viewport=new Se;let S=[M,I],y=new ol,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=v[W];return j===void 0&&(j=new Rs,v[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=v[W];return j===void 0&&(j=new Rs,v[W]=j),j.getGripSpace()},this.getHand=function(W){let j=v[W];return j===void 0&&(j=new Rs,v[W]=j),j.getHandSpace()};function N(W){let j=_.indexOf(W.inputSource);if(j===-1)return;let lt=v[j];lt!==void 0&&(lt.update(W.inputSource,W.frame,c||a),lt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let W=0;W<v.length;W++){let j=_[W];j!==null&&(_[W]=null,v[W].disconnect(j))}C=null,U=null,x.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,E=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new an(f.framebufferWidth,f.framebufferHeight,{format:xn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,lt=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?as:ji,lt=g.stencil?rs:wi);let _t={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new an(d.textureWidth,d.textureHeight,{format:xn,type:_n,depthTexture:new zr(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(W){for(let j=0;j<W.removed.length;j++){let lt=W.removed[j],st=_.indexOf(lt);st>=0&&(_[st]=null,v[st].disconnect(lt))}for(let j=0;j<W.added.length;j++){let lt=W.added[j],st=_.indexOf(lt);if(st===-1){for(let Tt=0;Tt<v.length;Tt++)if(Tt>=_.length){_.push(lt),st=Tt;break}else if(_[Tt]===null){_[Tt]=lt,st=Tt;break}if(st===-1)break}let _t=v[st];_t&&_t.connect(lt)}}let z=new D,at=new D;function q(W,j,lt){z.setFromMatrixPosition(j.matrixWorld),at.setFromMatrixPosition(lt.matrixWorld);let st=z.distanceTo(at),_t=j.projectionMatrix.elements,Tt=lt.projectionMatrix.elements,At=_t[14]/(_t[10]-1),Vt=_t[14]/(_t[10]+1),$=(_t[9]+1)/_t[5],it=(_t[9]-1)/_t[5],P=(_t[8]-1)/_t[0],Ut=(Tt[8]+1)/Tt[0],et=At*P,ft=At*Ut,pt=st/(-P+Ut),Wt=pt*-P;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Wt),W.translateZ(pt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),_t[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Et=At+pt,R=Vt+pt,w=et-Wt,k=ft+(st-Wt),J=$*Vt/R*Et,nt=it*Vt/R*Et;W.projectionMatrix.makePerspective(w,k,J,nt,Et,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function gt(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,lt=W.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),y.near=I.near=M.near=j,y.far=I.far=M.far=lt,(C!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,U=y.far),M.layers.mask=W.layers.mask|2,I.layers.mask=W.layers.mask|4,y.layers.mask=M.layers.mask|I.layers.mask;let st=W.parent,_t=y.cameras;gt(y,st);for(let Tt=0;Tt<_t.length;Tt++)gt(_t[Tt],st);_t.length===2?q(y,M,I):y.projectionMatrix.copy(M.projectionMatrix),St(W,y,st)};function St(W,j,lt){lt===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let It=null;function xt(W,j){if(u=j.getViewerPose(c||a),m=j,u!==null){let lt=u.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let st=!1;lt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Tt=0;Tt<lt.length;Tt++){let At=lt[Tt],Vt=null;if(f!==null)Vt=f.getViewport(At);else{let it=h.getViewSubImage(d,At);Vt=it.viewport,Tt===0&&(t.setRenderTargetTextures(E,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(E))}let $=S[Tt];$===void 0&&($=new We,$.layers.enable(Tt),$.viewport=new Se,S[Tt]=$),$.matrix.fromArray(At.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(At.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Tt===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push($)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let Tt=h.getDepthInformation(lt[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(t,Tt,s.renderState)}}for(let lt=0;lt<v.length;lt++){let st=_[lt],_t=v[lt];st!==null&&_t!==void 0&&_t.update(st,j,c||a)}It&&It(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let bt=new Oh;bt.setAnimationLoop(xt),this.setAnimationLoop=function(W){It=W},this.dispose=function(){}}},_i=new Xe,_g=new jt;function vg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Fh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=t.get(p),v=E.envMap,_=E.envMapRotation;v&&(g.envMap.value=v,_i.copy(_),_i.x*=-1,_i.y*=-1,_i.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(_i)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){let _=v.program;n.uniformBlockBinding(E,_)}function c(E,v){let _=s[E.id];_===void 0&&(m(E),_=u(E),s[E.id]=_,E.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(E,A);let b=t.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function u(E){let v=h();E.__bindingPointIndex=v;let _=i.createBuffer(),A=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let v=s[E.id],_=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,M=_.length;b<M;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,y=I.length;S<y;S++){let C=I[S];if(f(C,b,S,A)===!0){let U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],F=0;for(let Z=0;Z<N.length;Z++){let z=N[Z],at=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+F,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,F),F+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,v,_,A){let b=E.value,M=v+"_"+_;if(A[M]===void 0)return typeof b=="number"||typeof b=="boolean"?A[M]=b:A[M]=b.clone(),!0;{let I=A[M];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return A[M]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function m(E){let v=E.uniforms,_=0,A=16;for(let M=0,I=v.length;M<I;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let y=0,C=S.length;y<C;y++){let U=S[y],N=Array.isArray(U.value)?U.value:[U.value];for(let F=0,Z=N.length;F<Z;F++){let z=N[F],at=x(z),q=_%A,gt=q%at.boundary,St=q+gt;_+=gt,St!==0&&A-St<at.storage&&(_+=A-St),U.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=at.storage}}}let b=_%A;return b>0&&(_+=A-b),E.__size=_,E.__cache={},this}function x(E){let v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function g(E){let v=E.target;v.removeEventListener("dispose",g);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Hr=class{constructor(t={}){let{canvas:e=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=ii,this.toneMappingExposure=1;let _=this,A=!1,b=0,M=0,I=null,S=-1,y=null,C=new Se,U=new Se,N=null,F=new zt(0),Z=0,z=e.width,at=e.height,q=1,gt=null,St=null,It=new Se(0,0,z,at),xt=new Se(0,0,z,at),bt=!1,W=new Ds,j=!1,lt=!1,st=new jt,_t=new jt,Tt=new D,At=new Se,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function it(){return I===null?q:1}let P=n;function Ut(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){let O="webgl2";if(P=Ut(O,T),P===null)throw Ut(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,ft,pt,Wt,Et,R,w,k,J,nt,Q,Lt,ot,Rt,Qt,rt,Dt,Xt,K,Y,mt,Mt,Pt,L;function ht(){et=new Fm(P),et.init(),Mt=new pg(P,et),ft=new Im(P,et,t,Mt),pt=new ug(P,et),ft.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Wt=new km(P),Et=new Q0,R=new fg(P,et,pt,Et,ft,Mt,Wt),w=new Lm(_),k=new Nm(_),J=new Xd(P),Pt=new Rm(P,J),nt=new Om(P,J,Wt,Pt),Q=new Hm(P,nt,J,Wt),K=new zm(P,ft,R),rt=new Pm(Et),Lt=new J0(_,w,k,et,ft,Pt,rt),ot=new vg(_,Et),Rt=new tg,Qt=new ag(et),Xt=new Am(_,w,k,pt,Q,f,l),Dt=new cg(_,Q,ft),L=new yg(P,Wt,ft,pt),Y=new Cm(P,et,Wt),mt=new Bm(P,et,Wt),Wt.programs=Lt.programs,_.capabilities=ft,_.extensions=et,_.properties=Et,_.renderLists=Rt,_.shadowMap=Dt,_.state=pt,_.info=Wt}ht();let X=new cl(_,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(z,at,!1))},this.getSize=function(T){return T.set(z,at)},this.setSize=function(T,O,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,at=O,e.width=Math.floor(T*q),e.height=Math.floor(O*q),V===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(z*q,at*q).floor()},this.setDrawingBufferSize=function(T,O,V){z=T,at=O,q=V,e.width=Math.floor(T*V),e.height=Math.floor(O*V),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(It)},this.setViewport=function(T,O,V,G){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,O,V,G),pt.viewport(C.copy(It).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(xt)},this.setScissor=function(T,O,V,G){T.isVector4?xt.set(T.x,T.y,T.z,T.w):xt.set(T,O,V,G),pt.scissor(U.copy(xt).multiplyScalar(q).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(T){pt.setScissorTest(bt=T)},this.setOpaqueSort=function(T){gt=T},this.setTransparentSort=function(T){St=T},this.getClearColor=function(T){return T.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(T=!0,O=!0,V=!0){let G=0;if(T){let B=!1;if(I!==null){let ut=I.texture.format;B=ut===kl||ut===Bl||ut===Ol}if(B){let ut=I.texture.type,Ct=ut===_n||ut===wi||ut===Ls||ut===rs||ut===Ul||ut===Nl,Ot=Xt.getClearColor(),Bt=Xt.getClearAlpha(),Yt=Ot.r,Zt=Ot.g,kt=Ot.b;Ct?(m[0]=Yt,m[1]=Zt,m[2]=kt,m[3]=Bt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Yt,x[1]=Zt,x[2]=kt,x[3]=Bt,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}O&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Rt.dispose(),Qt.dispose(),Et.dispose(),w.dispose(),k.dispose(),Q.dispose(),Pt.dispose(),L.dispose(),Lt.dispose(),X.dispose(),X.removeEventListener("sessionstart",rc),X.removeEventListener("sessionend",ac),di.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Wt.autoReset,O=Dt.enabled,V=Dt.autoUpdate,G=Dt.needsUpdate,B=Dt.type;ht(),Wt.autoReset=T,Dt.enabled=O,Dt.autoUpdate=V,Dt.needsUpdate=G,Dt.type=B}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let O=T.target;O.removeEventListener("dispose",$t),Me(O)}function Me(T){Oe(T),Et.remove(T)}function Oe(T){let O=Et.get(T).programs;O!==void 0&&(O.forEach(function(V){Lt.releaseProgram(V)}),T.isShaderMaterial&&Lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,V,G,B,ut){O===null&&(O=Vt);let Ct=B.isMesh&&B.matrixWorld.determinant()<0,Ot=Uu(T,O,V,G,B);pt.setMaterial(G,Ct);let Bt=V.index,Yt=1;if(G.wireframe===!0){if(Bt=nt.getWireframeAttribute(V),Bt===void 0)return;Yt=2}let Zt=V.drawRange,kt=V.attributes.position,ie=Zt.start*Yt,ue=(Zt.start+Zt.count)*Yt;ut!==null&&(ie=Math.max(ie,ut.start*Yt),ue=Math.min(ue,(ut.start+ut.count)*Yt)),Bt!==null?(ie=Math.max(ie,0),ue=Math.min(ue,Bt.count)):kt!=null&&(ie=Math.max(ie,0),ue=Math.min(ue,kt.count));let fe=ue-ie;if(fe<0||fe===1/0)return;Pt.setup(B,G,Ot,V,Bt);let Ye,se=Y;if(Bt!==null&&(Ye=J.get(Bt),se=mt,se.setIndex(Ye)),B.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*it()),se.setMode(P.LINES)):se.setMode(P.TRIANGLES);else if(B.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),pt.setLineWidth(Gt*it()),B.isLineSegments?se.setMode(P.LINES):B.isLineLoop?se.setMode(P.LINE_LOOP):se.setMode(P.LINE_STRIP)}else B.isPoints?se.setMode(P.POINTS):B.isSprite&&se.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Gt=B._multiDrawStarts,Cn=B._multiDrawCounts,re=B._multiDrawCount,fn=Bt?J.get(Bt).bytesPerElement:1,Ni=Et.get(G).currentProgram.getUniforms();for(let en=0;en<re;en++)Ni.setValue(P,"_gl_DrawID",en),se.render(Gt[en]/fn,Cn[en])}else if(B.isInstancedMesh)se.renderInstances(ie,fe,B.count);else if(V.isInstancedBufferGeometry){let Gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Cn=Math.min(V.instanceCount,Gt);se.renderInstances(ie,fe,Cn)}else se.render(ie,fe)};function le(T,O,V){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,Js(T,O,V),T.side=si,T.needsUpdate=!0,Js(T,O,V),T.side=Pe):Js(T,O,V)}this.compile=function(T,O,V=null){V===null&&(V=T),p=Qt.get(V),p.init(O),v.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let Ct=0;Ct<ut.length;Ct++){let Ot=ut[Ct];le(Ot,V,B),G.add(Ot)}else le(ut,V,B),G.add(ut)}),v.pop(),p=null,G},this.compileAsync=function(T,O,V=null){let G=this.compile(T,O,V);return new Promise(B=>{function ut(){if(G.forEach(function(Ct){Et.get(Ct).currentProgram.isReady()&&G.delete(Ct)}),G.size===0){B(T);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let dn=null;function Rn(T){dn&&dn(T)}function rc(){di.stop()}function ac(){di.start()}let di=new Oh;di.setAnimationLoop(Rn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(T){dn=T,X.setAnimationLoop(T),T===null?di.stop():di.start()},X.addEventListener("sessionstart",rc),X.addEventListener("sessionend",ac),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,O,I),p=Qt.get(T,v.length),p.init(O),v.push(p),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(_t),lt=this.localClippingEnabled,j=rt.init(this.clippingPlanes,lt),g=Rt.get(T,E.length),g.init(),E.push(g),X.enabled===!0&&X.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&wa(ut,O,-1/0,_.sortObjects)}wa(T,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(gt,St),$=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,$&&Xt.addToRenderList(g,T),this.info.render.frame++,j===!0&&rt.beginShadows();let V=p.state.shadowsArray;Dt.render(V,T,O),j===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ut=O.cameras;if(B.length>0)for(let Ct=0,Ot=ut.length;Ct<Ot;Ct++){let Bt=ut[Ct];lc(G,B,T,Bt)}$&&Xt.render(T);for(let Ct=0,Ot=ut.length;Ct<Ot;Ct++){let Bt=ut[Ct];oc(g,T,Bt,Bt.viewport)}}else B.length>0&&lc(G,B,T,O),$&&Xt.render(T),oc(g,T,O);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,O),Pt.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function wa(T,O,V,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){G&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let Ct=Q.update(T),Ot=T.material;Ot.visible&&g.push(T,Ct,Ot,V,At.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Ct=Q.update(T),Ot=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),At.copy(Ct.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Ot)){let Bt=Ct.groups;for(let Yt=0,Zt=Bt.length;Yt<Zt;Yt++){let kt=Bt[Yt],ie=Ot[kt.materialIndex];ie&&ie.visible&&g.push(T,Ct,ie,V,At.z,kt)}}else Ot.visible&&g.push(T,Ct,Ot,V,At.z,null)}}let ut=T.children;for(let Ct=0,Ot=ut.length;Ct<Ot;Ct++)wa(ut[Ct],O,V,G)}function oc(T,O,V,G){let B=T.opaque,ut=T.transmissive,Ct=T.transparent;p.setupLightsView(V),j===!0&&rt.setGlobalState(_.clippingPlanes,V),G&&pt.viewport(C.copy(G)),B.length>0&&Ks(B,O,V),ut.length>0&&Ks(ut,O,V),Ct.length>0&&Ks(Ct,O,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function lc(T,O,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new an(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Wn:_n,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ut=p.state.transmissionRenderTarget[G.id],Ct=G.viewport||C;ut.setSize(Ct.z,Ct.w);let Ot=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(F),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),$&&Xt.render(V);let Bt=_.toneMapping;_.toneMapping=ii;let Yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),j===!0&&rt.setGlobalState(_.clippingPlanes,G),Ks(T,V,G),R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let kt=0,ie=O.length;kt<ie;kt++){let ue=O[kt],fe=ue.object,Ye=ue.geometry,se=ue.material,Gt=ue.group;if(se.side===Pe&&fe.layers.test(G.layers)){let Cn=se.side;se.side=He,se.needsUpdate=!0,cc(fe,V,G,Ye,se,Gt),se.side=Cn,se.needsUpdate=!0,Zt=!0}}Zt===!0&&(R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut))}_.setRenderTarget(Ot),_.setClearColor(F,Z),Yt!==void 0&&(G.viewport=Yt),_.toneMapping=Bt}function Ks(T,O,V){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ut=T.length;B<ut;B++){let Ct=T[B],Ot=Ct.object,Bt=Ct.geometry,Yt=G===null?Ct.material:G,Zt=Ct.group;Ot.layers.test(V.layers)&&cc(Ot,O,V,Bt,Yt,Zt)}}function cc(T,O,V,G,B,ut){T.onBeforeRender(_,O,V,G,B,ut),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,O,V,G,T,ut),B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=He,B.needsUpdate=!0,_.renderBufferDirect(V,O,G,B,T,ut),B.side=si,B.needsUpdate=!0,_.renderBufferDirect(V,O,G,B,T,ut),B.side=Pe):_.renderBufferDirect(V,O,G,B,T,ut),T.onAfterRender(_,O,V,G,B,ut)}function Js(T,O,V){O.isScene!==!0&&(O=Vt);let G=Et.get(T),B=p.state.lights,ut=p.state.shadowsArray,Ct=B.state.version,Ot=Lt.getParameters(T,B.state,ut,O,V),Bt=Lt.getProgramCacheKey(Ot),Yt=G.programs;G.environment=T.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(T.isMeshStandardMaterial?k:w).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",$t),Yt=new Map,G.programs=Yt);let Zt=Yt.get(Bt);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===Ct)return uc(T,Ot),Zt}else Ot.uniforms=Lt.getUniforms(T),T.onBeforeCompile(Ot,_),Zt=Lt.acquireProgram(Ot,Bt),Yt.set(Bt,Zt),G.uniforms=Ot.uniforms;let kt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=rt.uniform),uc(T,Ot),G.needsLights=Fu(T),G.lightsStateVersion=Ct,G.needsLights&&(kt.ambientLightColor.value=B.state.ambient,kt.lightProbe.value=B.state.probe,kt.directionalLights.value=B.state.directional,kt.directionalLightShadows.value=B.state.directionalShadow,kt.spotLights.value=B.state.spot,kt.spotLightShadows.value=B.state.spotShadow,kt.rectAreaLights.value=B.state.rectArea,kt.ltc_1.value=B.state.rectAreaLTC1,kt.ltc_2.value=B.state.rectAreaLTC2,kt.pointLights.value=B.state.point,kt.pointLightShadows.value=B.state.pointShadow,kt.hemisphereLights.value=B.state.hemi,kt.directionalShadowMap.value=B.state.directionalShadowMap,kt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,kt.spotShadowMap.value=B.state.spotShadowMap,kt.spotLightMatrix.value=B.state.spotLightMatrix,kt.spotLightMap.value=B.state.spotLightMap,kt.pointShadowMap.value=B.state.pointShadowMap,kt.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Zt,G.uniformsList=null,Zt}function hc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=es.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function uc(T,O){let V=Et.get(T);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Uu(T,O,V,G,B){O.isScene!==!0&&(O=Vt),R.resetTextureUnits();let ut=O.fog,Ct=G.isMeshStandardMaterial?O.environment:null,Ot=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ds,Bt=(G.isMeshStandardMaterial?k:w).get(G.envMap||Ct),Yt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,fe=ii;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(fe=_.toneMapping);let Ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=Ye!==void 0?Ye.length:0,Gt=Et.get(G),Cn=p.state.lights;if(j===!0&&(lt===!0||T!==y)){let ln=T===y&&G.id===S;rt.setState(G,T,ln)}let re=!1;G.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Cn.state.version||Gt.outputColorSpace!==Ot||B.isBatchedMesh&&Gt.batching===!1||!B.isBatchedMesh&&Gt.batching===!0||B.isBatchedMesh&&Gt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Gt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Gt.instancing===!1||!B.isInstancedMesh&&Gt.instancing===!0||B.isSkinnedMesh&&Gt.skinning===!1||!B.isSkinnedMesh&&Gt.skinning===!0||B.isInstancedMesh&&Gt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Gt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Gt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Gt.instancingMorph===!1&&B.morphTexture!==null||Gt.envMap!==Bt||G.fog===!0&&Gt.fog!==ut||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==Zt||Gt.morphTargets!==kt||Gt.morphNormals!==ie||Gt.morphColors!==ue||Gt.toneMapping!==fe||Gt.morphTargetsCount!==se)&&(re=!0):(re=!0,Gt.__version=G.version);let fn=Gt.currentProgram;re===!0&&(fn=Js(G,O,B));let Ni=!1,en=!1,xs=!1,pe=fn.getUniforms(),Mn=Gt.uniforms;if(pt.useProgram(fn.program)&&(Ni=!0,en=!0,xs=!0),G.id!==S&&(S=G.id,en=!0),Ni||y!==T){pt.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),wd(st),Td(st),pe.setValue(P,"projectionMatrix",st)):pe.setValue(P,"projectionMatrix",T.projectionMatrix),pe.setValue(P,"viewMatrix",T.matrixWorldInverse);let Yn=pe.map.cameraPosition;Yn!==void 0&&Yn.setValue(P,Tt.setFromMatrixPosition(T.matrixWorld)),ft.logarithmicDepthBuffer&&pe.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,en=!0,xs=!0)}if(B.isSkinnedMesh){pe.setOptional(P,B,"bindMatrix"),pe.setOptional(P,B,"bindMatrixInverse");let ln=B.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),pe.setValue(P,"boneTexture",ln.boneTexture,R))}B.isBatchedMesh&&(pe.setOptional(P,B,"batchingTexture"),pe.setValue(P,"batchingTexture",B._matricesTexture,R),pe.setOptional(P,B,"batchingIdTexture"),pe.setValue(P,"batchingIdTexture",B._indirectTexture,R),pe.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&pe.setValue(P,"batchingColorTexture",B._colorsTexture,R));let _s=V.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&K.update(B,V,fn),(en||Gt.receiveShadow!==B.receiveShadow)&&(Gt.receiveShadow=B.receiveShadow,pe.setValue(P,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Mn.envMap.value=Bt,Mn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),en&&(pe.setValue(P,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&Nu(Mn,xs),ut&&G.fog===!0&&ot.refreshFogUniforms(Mn,ut),ot.refreshMaterialUniforms(Mn,G,q,at,p.state.transmissionRenderTarget[T.id]),es.upload(P,hc(Gt),Mn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(es.upload(P,hc(Gt),Mn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(P,"center",B.center),pe.setValue(P,"modelViewMatrix",B.modelViewMatrix),pe.setValue(P,"normalMatrix",B.normalMatrix),pe.setValue(P,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let ln=G.uniformsGroups;for(let Yn=0,$n=ln.length;Yn<$n;Yn++){let dc=ln[Yn];L.update(dc,fn),L.bind(dc,fn)}}return fn}function Nu(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Fu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,O,V){Et.get(T.texture).__webglTexture=O,Et.get(T.depthTexture).__webglTexture=V;let G=Et.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let V=Et.get(T);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,V=0){I=T,b=O,M=V;let G=!0,B=null,ut=!1,Ct=!1;if(T){let Bt=Et.get(T);if(Bt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Bt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Bt.__hasExternalTextures)R.rebindTextures(T,Et.get(T.texture).__webglTexture,Et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let kt=T.depthTexture;if(Bt.__boundDepthTexture!==kt){if(kt!==null&&Et.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Yt=T.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ct=!0);let Zt=Et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?B=Zt[O][V]:B=Zt[O],ut=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=Et.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?B=Zt[V]:B=Zt,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(It).multiplyScalar(q).floor(),U.copy(xt).multiplyScalar(q).floor(),N=bt;if(pt.bindFramebuffer(P.FRAMEBUFFER,B)&&G&&pt.drawBuffers(T,B),pt.viewport(C),pt.scissor(U),pt.setScissorTest(N),ut){let Bt=Et.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Bt.__webglTexture,V)}else if(Ct){let Bt=Et.get(T.texture),Yt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bt.__webglTexture,V||0,Yt)}S=-1},this.readRenderTargetPixels=function(T,O,V,G,B,ut,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){pt.bindFramebuffer(P.FRAMEBUFFER,Ot);try{let Bt=T.texture,Yt=Bt.format,Zt=Bt.type;if(!ft.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&V>=0&&V<=T.height-B&&P.readPixels(O,V,G,B,Mt.convert(Yt),Mt.convert(Zt),ut)}finally{let Bt=I!==null?Et.get(I).__webglFramebuffer:null;pt.bindFramebuffer(P.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,O,V,G,B,ut,Ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){let Bt=T.texture,Yt=Bt.format,Zt=Bt.type;if(!ft.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-G&&V>=0&&V<=T.height-B){pt.bindFramebuffer(P.FRAMEBUFFER,Ot);let kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.bufferData(P.PIXEL_PACK_BUFFER,ut.byteLength,P.STREAM_READ),P.readPixels(O,V,G,B,Mt.convert(Yt),Mt.convert(Zt),0);let ie=I!==null?Et.get(I).__webglFramebuffer:null;pt.bindFramebuffer(P.FRAMEBUFFER,ie);let ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ed(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ut),P.deleteBuffer(kt),P.deleteSync(ue),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,V=0){T.isTexture!==!0&&(Ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-V),B=Math.floor(T.image.width*G),ut=Math.floor(T.image.height*G),Ct=O!==null?O.x:0,Ot=O!==null?O.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Ct,Ot,B,ut),pt.unbindTexture()},this.copyTextureToTexture=function(T,O,V=null,G=null,B=0){T.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,V=null);let ut,Ct,Ot,Bt,Yt,Zt,kt,ie,ue,fe=T.isCompressedTexture?T.mipmaps[B]:T.image;V!==null?(ut=V.max.x-V.min.x,Ct=V.max.y-V.min.y,Ot=V.isBox3?V.max.z-V.min.z:1,Bt=V.min.x,Yt=V.min.y,Zt=V.isBox3?V.min.z:0):(ut=fe.width,Ct=fe.height,Ot=fe.depth||1,Bt=0,Yt=0,Zt=0),G!==null?(kt=G.x,ie=G.y,ue=G.z):(kt=0,ie=0,ue=0);let Ye=Mt.convert(O.format),se=Mt.convert(O.type),Gt;O.isData3DTexture?(R.setTexture3D(O,0),Gt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Gt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Gt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Cn=P.getParameter(P.UNPACK_ROW_LENGTH),re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),fn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ni=P.getParameter(P.UNPACK_SKIP_ROWS),en=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Yt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zt);let xs=T.isDataArrayTexture||T.isData3DTexture,pe=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Mn=Et.get(T),_s=Et.get(O),ln=Et.get(Mn.__renderTarget),Yn=Et.get(_s.__renderTarget);pt.bindFramebuffer(P.READ_FRAMEBUFFER,ln.__webglFramebuffer),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let $n=0;$n<Ot;$n++)xs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(T).__webglTexture,B,Zt+$n),T.isDepthTexture?(pe&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,B,ue+$n),P.blitFramebuffer(Bt,Yt,ut,Ct,kt,ie,ut,Ct,P.DEPTH_BUFFER_BIT,P.NEAREST)):pe?P.copyTexSubImage3D(Gt,B,kt,ie,ue+$n,Bt,Yt,ut,Ct):P.copyTexSubImage2D(Gt,B,kt,ie,ue+$n,Bt,Yt,ut,Ct);pt.bindFramebuffer(P.READ_FRAMEBUFFER,null),pt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else pe?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Gt,B,kt,ie,ue,ut,Ct,Ot,Ye,se,fe.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Gt,B,kt,ie,ue,ut,Ct,Ot,Ye,fe.data):P.texSubImage3D(Gt,B,kt,ie,ue,ut,Ct,Ot,Ye,se,fe):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,kt,ie,ut,Ct,Ye,se,fe.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,kt,ie,fe.width,fe.height,Ye,fe.data):P.texSubImage2D(P.TEXTURE_2D,B,kt,ie,ut,Ct,Ye,se,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Cn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,fn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ni),P.pixelStorei(P.UNPACK_SKIP_IMAGES,en),B===0&&O.generateMipmaps&&P.generateMipmap(Gt),pt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,V=null,G=null,B=0){return T.isTexture!==!0&&(Ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,V,G,B)},this.initRenderTarget=function(T){Et.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),pt.unbindTexture()},this.resetState=function(){b=0,M=0,I=null,pt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},Vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oi=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Us=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,u=rn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new jt,dh=new jt,vr=[],fh=new zn,Mg=new jt,Es=new Ft,ws=new Ti,Fe=class extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),fh.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),ws.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),dh.multiplyMatrices(n,Ki),Es.matrixWorld=dh,Es.raycast(t,vr);for(let a=0,o=vr.length;a<o;a++){let l=vr[a];l.instanceId=r,l.object=this,e.push(l)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Fl,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gr=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,s=[],r=[],a=[],o=new D,l=new jt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ns=class extends hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends Ns{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var yr=new D,no=new Hl,io=new Hl,so=new Hl,Fs=class extends hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),no.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,x,g),io.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,x,g),so.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(no.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),io.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),so.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(no.calc(l),io.calc(l),so.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ph(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sg(i,t){let e=1-i;return e*e*t}function bg(i,t){return 2*(1-i)*i*t}function Eg(i,t){return i*i*t}function Cs(i,t,e,n){return Sg(i,t)+bg(i,e)+Eg(i,n)}function wg(i,t){let e=1-i;return e*e*e*t}function Tg(i,t){let e=1-i;return 3*e*e*i*t}function Ag(i,t){return 3*(1-i)*i*i*t}function Rg(i,t){return i*i*i*t}function Is(i,t,e,n,s){return wg(i,t)+Tg(i,e)+Ag(i,n)+Rg(i,s)}var Wr=class extends hn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(t,s.x,r.x,a.x,o.x),Is(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends hn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(t,s.x,r.x,a.x,o.x),Is(t,s.y,r.y,a.y,o.y),Is(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends hn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends hn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends hn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends hn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(t,s.x,r.x,a.x),Cs(t,s.y,r.y,a.y),Cs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,u.x,h.x),ph(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:Fs,CubicBezierCurve:Wr,CubicBezierCurve3:ul,EllipseCurve:Ns,LineCurve:Xr,LineCurve3:dl,QuadraticBezierCurve:qr,QuadraticBezierCurve3:fl,SplineCurve:Yr}),ml=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},hs=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ns(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Hn=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,u=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ae=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;E(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function E(){let _=new D,A=new D,b=0,M=(e-t)/n;for(let I=0;I<=r;I++){let S=[],y=I/r,C=y*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,F=N*l+o,Z=Math.sin(F),z=Math.cos(F);A.x=C*Z,A.y=-y*n+g,A.z=C*z,h.push(A.x,A.y,A.z),_.set(Z,M,z).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-y),S.push(m++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let y=x[S][I],C=x[S+1][I],U=x[S+1][I+1],N=x[S][I+1];(t>0||S!==0)&&(u.push(y,C,N),b+=3),(e>0||S!==r-1)&&(u.push(C,U,N),b+=3)}c.addGroup(p,b,0),p+=b}function v(_){let A=m,b=new dt,M=new D,I=0,S=_===!0?t:e,y=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let C=m;for(let U=0;U<=s;U++){let F=U/s*l+o,Z=Math.cos(F),z=Math.sin(F);M.x=S*z,M.y=g*y,M.z=S*Z,h.push(M.x,M.y,M.z),d.push(0,y,0),b.x=Z*.5+.5,b.y=z*.5*y+.5,f.push(b.x,b.y),m++}for(let U=0;U<s;U++){let N=A+U,F=C+U;_===!0?u.push(F,F+1,N):u.push(F+1,F,N),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vn=class i extends ae{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let v=new D,_=new D,A=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],_),f(e[b+2],A),l(v,_,A,E)}function l(E,v,_,A){let b=A+1,M=[];for(let I=0;I<=b;I++){M[I]=[];let S=E.clone().lerp(_,I/b),y=v.clone().lerp(_,I/b),C=b-I;for(let U=0;U<=C;U++)U===0&&I===b?M[I][U]=S:M[I][U]=S.clone().lerp(y,U/C)}for(let I=0;I<b;I++)for(let S=0;S<2*(b-I)-1;S++){let y=Math.floor(S/2);S%2===0?(d(M[I][y+1]),d(M[I+1][y]),d(M[I][y])):(d(M[I][y+1]),d(M[I+1][y+1]),d(M[I+1][y]))}}function c(E){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(E),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let E=new D;for(let v=0;v<r.length;v+=3){E.x=r[v+0],E.y=r[v+1],E.z=r[v+2];let _=g(E)/2/Math.PI+.5,A=p(E)/Math.PI+.5;a.push(_,1-A)}m(),h()}function h(){for(let E=0;E<a.length;E+=6){let v=a[E+0],_=a[E+2],A=a[E+4],b=Math.max(v,_,A),M=Math.min(v,_,A);b>.9&&M<.1&&(v<.2&&(a[E+0]+=1),_<.2&&(a[E+2]+=1),A<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,v){let _=E*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){let E=new D,v=new D,_=new D,A=new D,b=new dt,M=new dt,I=new dt;for(let S=0,y=0;S<r.length;S+=9,y+=6){E.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(a[y+0],a[y+1]),M.set(a[y+2],a[y+3]),I.set(a[y+4],a[y+5]),A.copy(E).add(v).add(_).divideScalar(3);let C=g(A);x(b,y+0,E,C),x(M,y+2,v,C),x(I,y+4,_,C)}}function x(E,v,_,A){A<0&&E.x===1&&(a[v]=E.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Zr=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gn=class extends hs{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new hs().fromJSON(s))}return this}},Cg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=Ug(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let m=e;m<s;m+=e)h=i[m],d=i[m+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return Os(r,a,e,o,l,f,0),a}};function Vh(i,t,e,n,s){let r,a;if(s===Xg(i,t,e,n)>0)for(r=t;r<e;r+=n)a=mh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=mh(r,i[r],i[r+1],a);return a&&na(a,a.next)&&(ks(a),a=a.next),a}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(na(e,e.next)||ve(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,a){if(!i)return;!a&&r&&kg(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Pg(i,n,s,r):Ig(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ks(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lg(Ri(i),t,e),Os(i,t,e,n,s,r,2)):a===2&&Dg(i,t,e,n,s,r):Os(Ri(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&Qi(s,o,r,l,a,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=u<h?u<d?u:d:h<d?h:d,x=o>l?o>c?o:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,p=gl(f,m,t,e,n),E=gl(x,g,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=E;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Qi(o,u,l,h,c,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Qi(o,u,l,h,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Qi(o,u,l,h,c,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Qi(o,u,l,h,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Lg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!na(s,r)&&Gh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function Dg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vg(a,o)){let l=Wh(a,o);a=Ri(a,a.next),l=Ri(l,l.next),Os(a,t,e,n,s,r,0),Os(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ug(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Vh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Hg(c));for(s.sort(Ng),r=0;r<s.length;r++)e=Fg(s[r],e);return e}function Ng(i,t){return i.x-t.x}function Fg(i,t){let e=Og(i,t);if(!e)return t;let n=Wh(e,i);return Ri(n,n.next),Ri(e,e.next)}function Og(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Qi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),Bs(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Bg(s,e)))&&(s=e,u=h)),e=e.next;while(e!==o);return s}function Bg(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function kg(i,t,e,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gg(i,t)&&(Bs(i,t)&&Bs(t,i)&&Wg(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||na(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function na(i,t){return i.x===t.x&&i.y===t.y}function Gh(i,t,e,n){let s=Sr(ve(i,t,e)),r=Sr(ve(i,t,n)),a=Sr(ve(e,n,i)),o=Sr(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||a===0&&Mr(e,i,n)||o===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function Gg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wh(i,t){let e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){let s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gh(t),xh(n,t);let a=t.length;e.forEach(gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xh(n,e[l]);let o=Cg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends Ae{constructor(t=new Gn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:qg,v,_=!1,A,b,M,I;p&&(v=p.getSpacedPoints(u),_=!0,d=!1,A=p.computeFrenetFrames(u,!1),b=new D,M=new D,I=new D),d||(g=0,f=0,m=0,x=0);let S=o.extractPoints(c),y=S.shape,C=S.holes;if(!Ps.isClockWise(y)){y=y.reverse();for(let $=0,it=C.length;$<it;$++){let P=C[$];Ps.isClockWise(P)&&(C[$]=P.reverse())}}let N=Ps.triangulateShape(y,C),F=y;for(let $=0,it=C.length;$<it;$++){let P=C[$];y=y.concat(P)}function Z($,it,P){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(it,P)}let z=y.length,at=N.length;function q($,it,P){let Ut,et,ft,pt=$.x-it.x,Wt=$.y-it.y,Et=P.x-$.x,R=P.y-$.y,w=pt*pt+Wt*Wt,k=pt*R-Wt*Et;if(Math.abs(k)>Number.EPSILON){let J=Math.sqrt(w),nt=Math.sqrt(Et*Et+R*R),Q=it.x-Wt/J,Lt=it.y+pt/J,ot=P.x-R/nt,Rt=P.y+Et/nt,Qt=((ot-Q)*R-(Rt-Lt)*Et)/(pt*R-Wt*Et);Ut=Q+pt*Qt-$.x,et=Lt+Wt*Qt-$.y;let rt=Ut*Ut+et*et;if(rt<=2)return new dt(Ut,et);ft=Math.sqrt(rt/2)}else{let J=!1;pt>Number.EPSILON?Et>Number.EPSILON&&(J=!0):pt<-Number.EPSILON?Et<-Number.EPSILON&&(J=!0):Math.sign(Wt)===Math.sign(R)&&(J=!0),J?(Ut=-Wt,et=pt,ft=Math.sqrt(w)):(Ut=pt,et=Wt,ft=Math.sqrt(w/2))}return new dt(Ut/ft,et/ft)}let gt=[];for(let $=0,it=F.length,P=it-1,Ut=$+1;$<it;$++,P++,Ut++)P===it&&(P=0),Ut===it&&(Ut=0),gt[$]=q(F[$],F[P],F[Ut]);let St=[],It,xt=gt.concat();for(let $=0,it=C.length;$<it;$++){let P=C[$];It=[];for(let Ut=0,et=P.length,ft=et-1,pt=Ut+1;Ut<et;Ut++,ft++,pt++)ft===et&&(ft=0),pt===et&&(pt=0),It[Ut]=q(P[Ut],P[ft],P[pt]);St.push(It),xt=xt.concat(It)}for(let $=0;$<g;$++){let it=$/g,P=f*Math.cos(it*Math.PI/2),Ut=m*Math.sin(it*Math.PI/2)+x;for(let et=0,ft=F.length;et<ft;et++){let pt=Z(F[et],gt[et],Ut);st(pt.x,pt.y,-P)}for(let et=0,ft=C.length;et<ft;et++){let pt=C[et];It=St[et];for(let Wt=0,Et=pt.length;Wt<Et;Wt++){let R=Z(pt[Wt],It[Wt],Ut);st(R.x,R.y,-P)}}}let bt=m+x;for(let $=0;$<z;$++){let it=d?Z(y[$],xt[$],bt):y[$];_?(M.copy(A.normals[0]).multiplyScalar(it.x),b.copy(A.binormals[0]).multiplyScalar(it.y),I.copy(v[0]).add(M).add(b),st(I.x,I.y,I.z)):st(it.x,it.y,0)}for(let $=1;$<=u;$++)for(let it=0;it<z;it++){let P=d?Z(y[it],xt[it],bt):y[it];_?(M.copy(A.normals[$]).multiplyScalar(P.x),b.copy(A.binormals[$]).multiplyScalar(P.y),I.copy(v[$]).add(M).add(b),st(I.x,I.y,I.z)):st(P.x,P.y,h/u*$)}for(let $=g-1;$>=0;$--){let it=$/g,P=f*Math.cos(it*Math.PI/2),Ut=m*Math.sin(it*Math.PI/2)+x;for(let et=0,ft=F.length;et<ft;et++){let pt=Z(F[et],gt[et],Ut);st(pt.x,pt.y,h+P)}for(let et=0,ft=C.length;et<ft;et++){let pt=C[et];It=St[et];for(let Wt=0,Et=pt.length;Wt<Et;Wt++){let R=Z(pt[Wt],It[Wt],Ut);_?st(R.x,R.y+v[u-1].y,v[u-1].x+P):st(R.x,R.y,h+P)}}}W(),j();function W(){let $=s.length/3;if(d){let it=0,P=z*it;for(let Ut=0;Ut<at;Ut++){let et=N[Ut];_t(et[2]+P,et[1]+P,et[0]+P)}it=u+g*2,P=z*it;for(let Ut=0;Ut<at;Ut++){let et=N[Ut];_t(et[0]+P,et[1]+P,et[2]+P)}}else{for(let it=0;it<at;it++){let P=N[it];_t(P[2],P[1],P[0])}for(let it=0;it<at;it++){let P=N[it];_t(P[0]+z*u,P[1]+z*u,P[2]+z*u)}}n.addGroup($,s.length/3-$,0)}function j(){let $=s.length/3,it=0;lt(F,it),it+=F.length;for(let P=0,Ut=C.length;P<Ut;P++){let et=C[P];lt(et,it),it+=et.length}n.addGroup($,s.length/3-$,1)}function lt($,it){let P=$.length;for(;--P>=0;){let Ut=P,et=P-1;et<0&&(et=$.length-1);for(let ft=0,pt=u+g*2;ft<pt;ft++){let Wt=z*ft,Et=z*(ft+1),R=it+Ut+Wt,w=it+et+Wt,k=it+et+Et,J=it+Ut+Et;Tt(R,w,k,J)}}}function st($,it,P){l.push($),l.push(it),l.push(P)}function _t($,it,P){At($),At(it),At(P);let Ut=s.length/3,et=E.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Vt(et[0]),Vt(et[1]),Vt(et[2])}function Tt($,it,P,Ut){At($),At(it),At(Ut),At(it),At(P),At(Ut);let et=s.length/3,ft=E.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Vt(ft[0]),Vt(ft[1]),Vt(ft[3]),Vt(ft[1]),Vt(ft[2]),Vt(ft[3])}function At($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Vt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},qg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-h),new dt(d,1-m),new dt(x,1-p)]:[new dt(o,1-l),new dt(u,1-h),new dt(f,1-m),new dt(g,1-p)]}};function Yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zs=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Tn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let E=[],v=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let b=A/e;h.x=-t*Math.cos(s+b*r)*Math.sin(a+v*o),h.y=t*Math.cos(a+v*o),h.z=t*Math.sin(s+b*r)*Math.sin(a+v*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(b+_,1-v),E.push(c++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let v=u[p][E+1],_=u[p][E],A=u[p+1][E],b=u[p+1][E+1];(p!==0||a>0)&&f.push(v,_,b),(p!==n-1||l<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ht=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Je=class extends Ht{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,E=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+E*a[c+A]+v*a[l+A]+_*a[h+A];return r}},vl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},yl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Xo;var Ci=class extends vn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Cr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends vn{};Ml.prototype.ValueTypeName="color";var Sl=class extends vn{};Sl.prototype.ValueTypeName="number";var bl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)De.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends vn{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends vn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Cr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends vn{};El.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Zg=new wl,Tl=class{constructor(t){this.manager=t!==void 0?t:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ro=new jt,_h=new D,vh=new D,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vh),e.updateMatrixWorld(),ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cl=class extends Rl{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Al{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",Kg=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",Jg="[^"+Vl.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Gl),jg=/(WCOD+)?/.source.replace("WCOD",Jg),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),nx=new RegExp("^"+Qg+jg+tx+ex+"$"),ix=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Il;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ms="apex-circuit",be={circuit:{name:"\u94FA\u88C5\u73AF\u9053",desc:"2 km \u6CA5\u9752\u8D5B\u9053\uFF1A\u4E0A\u5761\u5927\u5F2F\u3001\u53D1\u5361\u5F2F\uFF0C\u5F2F\u9053\u6709\u8DEF\u80A9\uFF0C\u5916\u4FA7\u662F\u8349\u5730\u548C\u62A4\u680F\u3002AI \u5F00\u8DD1\u8F66\u3002",points:[[-120,0,0],[200,0,.4],[300,25,1.6],[335,100,3.4],[325,195,5.6],[265,260,7],[180,282,7.6],[100,282,7.4],[80,282,7.2],[44.6,267.4,6.4],[30,232,5.4],[30,150,3.6],[21.8,130.2,3],[2,122,2.8],[-17.8,130.2,2.8],[-26,150,3],[-26,200,4.2],[-43.6,242.4,5.6],[-86,260,6.8],[-200,268,7.4],[-320,268,7.4],[-385,240,6.4],[-405,170,4.6],[-405,90,2.4],[-390,30,1],[-340,0,.2],[-200,0,0]],halfWidth:7,curbWidth:1.2,runoff:12,samples:2048,laps:3,tileLength:8,surface:"asphalt",theme:"meadow",offroadPenalty:1,aiModels:["sport","sport","sport","sport","sport"],defaultCar:"toy"},wasteland:{name:"\u8352\u91CE\u8D8A\u91CE",desc:"1.9 km \u571F\u8DEF\uFF1A\u5927\u5E45\u8D77\u4F0F\u3001\u5C71\u810A\u4E0A\u7684 S \u5F2F\uFF0C\u6CA1\u6709\u62A4\u680F\uFF0C\u53EA\u6709\u6728\u6869\u94C1\u4E1D\u7F51\u3002\u9EC4\u660F\u3001\u5E72\u8349\u3001\u626C\u5C18\u3002AI \u5F00\u8D8A\u91CE\u8F66\u3002",points:[[-200,0,0],[120,0,4],[260,20,8],[340,90,13],[350,180,18],[300,250,22],[230,255,24],[170,215,24],[95,225,25],[40,280,26],[-30,310,26],[-150,300,24],[-220,250,22],[-310,230,20],[-380,170,16],[-390,80,11],[-340,10,6],[-270,0,2]],halfWidth:8,curbWidth:0,runoff:10,samples:2048,laps:3,tileLength:8,surface:"dirt",theme:"wasteland",offroadPenalty:.5,aiModels:["suv","buggy","dakar","suv","buggy"],defaultCar:"suv"},forest:{name:"\u68EE\u6797\u788E\u77F3",desc:"1.7 km \u788E\u77F3\u8DEF\uFF1A\u8FDE\u7EED\u6280\u672F\u5F2F\u548C\u53D1\u5361\u5F2F\uFF0C\u8DEF\u8FB9\u5C31\u662F\u5927\u77F3\u5934\u548C\u9488\u53F6\u6797\u3002\u9634\u5929\u3001\u96FE\u6D53\u3002AI \u5F00\u8D8A\u91CE\u8F66\u3002",points:[[110,0,.4],[200,0,.3],[230,8,.5],[252,30,1.1],[260,60,2],[260,130,4.1],[256.2,149.1,4.7],[245.4,165.4,5.3],[202.9,207.8,6.8],[191.3,228,7.4],[191.3,251.2,8.1],[202.9,271.4,8.7],[238.3,306.8,9.7],[249.9,326.9,10.3],[249.9,350.2,11],[238.3,370.4,11.7],[188.8,419.9,13.4],[169.3,432.9,13.8],[146.4,437.5,14],[45,437.5,13.8],[10,428.1,13.3],[-15.7,402.5,12.4],[-25,367.5,11.3],[-25,297.5,9.1],[-31.7,272.5,8.3],[-50,254.2,7.7],[-75,247.5,7.4],[-225,247.5,7.4],[-250,240.8,7.3],[-268.3,222.5,6.8],[-275,197.5,6.1],[-275,45,1.4],[-269,22.5,.6],[-252.5,6,.1],[-230,0,0]],halfWidth:5.5,curbWidth:0,runoff:5,samples:2048,laps:3,tileLength:8,surface:"gravel",theme:"forest",offroadPenalty:.5,aiModels:["dakar","suv","buggy","dakar","suv"],defaultCar:"dakar"}},Wl={asphalt:{name:"\u6CA5\u9752",aLat:1,grip:1,drag:0,dust:0},dirt:{name:"\u571F\u8DEF",aLat:.85,grip:.8,drag:.6,dust:1},gravel:{name:"\u788E\u77F3",aLat:.8,grip:.75,drag:.5,dust:.7}},Xh={meadow:{ground:"grass",hills:24,trees:"broadleaf",treeCount:1500,scrub:0,rocks:0,sky:{zenith:[.15,.34,.88],horizon:[.72,.82,.98],horizonGain:1.12,sun:[1,.86,.68],ground:[.16,.17,.12],overcast:0,disk:20},sunDir:[-.509,.53,.678],sunColor:[1,.93,.82],sunIntensity:3.4,envIntensity:.6,fogDensity:8e-4,exposure:1,nearHill:4151858,farMountain:5925500,skirt:null},wasteland:{ground:"dry",hills:40,trees:"scrub",treeCount:650,scrub:1,rocks:220,sky:{zenith:[.2,.27,.6],horizon:[1.15,.6,.3],horizonGain:1.25,sun:[1,.7,.42],ground:[.3,.22,.12],overcast:0,disk:16},sunDir:[-.62,.27,.74],sunColor:[1,.74,.5],sunIntensity:2.7,envIntensity:.7,fogDensity:95e-5,exposure:1,nearHill:9404242,farMountain:8219228,skirt:null},forest:{ground:"moss",hills:30,trees:"pine",treeCount:3400,scrub:0,rocks:240,sky:{zenith:[.5,.56,.64],horizon:[.82,.86,.9],horizonGain:1.1,sun:[.95,.95,.92],ground:[.1,.13,.08],overcast:.85,disk:4},sunDir:[-.35,.78,.52],sunColor:[.92,.94,.96],sunIntensity:1.7,envIntensity:.95,fogDensity:.0016,exposure:1,nearHill:3099180,farMountain:3951189,skirt:null}},de={wheelBase:2.84,halfWidth:.98,halfLength:2.3,vMax:80,accel:8.6,accelFalloff:.9,brake:26,reverseMax:12,coast:1,coastV:.012,steerMaxLow:.55,steerMaxHigh:.1,steerHighSpeed:70,steerIn:9,steerOut:13,aLatMax:14.5,gripLat:9.5,gripHandbrake:1.7,wallRestitution:.35,grass:{grip:.42,aLat:.5,accel:.45,drag:1.2,dragV:.008},nitro:{accel:1.4,vMax:1.13,drain:.28,chargeDrift:.22,chargeSlip:.1,start:.35},gears:[3.2,2.2,1.65,1.3,1.08,.9],finalDrive:3.9,wheelR:.33,rpmIdle:950,rpmMax:7800,shiftUp:7400,shiftDown:3100},Qe={aLat:12.5,brake:20,lookNear:7,lookSpeed:.32,lookFar:42,steerGain:2.6,avoidDist:18,avoidSide:3.6,liftDist:12,stuckTime:2.5},qe={rookie:{name:"\u65B0\u624B",desc:"AI \u8F83\u6162\u3001\u8FC7\u5F2F\u4FDD\u5B88\uFF0C\u9002\u5408\u5148\u719F\u6089\u8D5B\u9053",speed:.84,aLat:.8,rubber:.06},normal:{name:"\u666E\u901A",desc:"\u5BF9\u624B\u6709\u7ADE\u4E89\u529B\uFF0C\u9700\u8981\u5E72\u51C0\u7684\u8D70\u7EBF\u548C\u6070\u5230\u597D\u5904\u7684\u6C2E\u6C14",speed:.92,aLat:.9,rubber:.035},pro:{name:"\u804C\u4E1A",desc:"AI \u8D34\u8FD1\u6781\u9650\uFF0C\u4E00\u4E2A\u5931\u8BEF\u5C31\u4F1A\u88AB\u7529\u5F00",speed:.985,aLat:.98,rubber:.02}},qh="\u4F60",Xl=13635626,ql=[{name:"K. \u5C71\u672C",color:1396936,skill:.99},{name:"L. \u83AB\u7F57",color:15906565,skill:.97},{name:"A. \u8BFA\u74E6\u514B",color:16053492,skill:.955},{name:"J. \u5361\u74E6\u7565",color:1018442,skill:.94},{name:"M. \u675C\u5170",color:16738835,skill:.925}],ye={toy:{name:"\u73A9\u5177\u5766\u514B",short:"\u73A9\u5177\u5766\u514B",desc:"\u624B\u5DE5\u62FC\u88C5\u7684\u6A61\u76AE\u7B4B\u52A8\u529B\u5C0F\u5766\u514B\uFF1A\u6CE1\u6CAB\u677F\u8F66\u8EAB\u3001\u7EB8\u76D2\u70AE\u5854\u3001\u68C9\u7B7E\u4E0E\u5851\u6599\u70AE\u7BA1\u3002\u53C8\u5BBD\u53C8\u77ED\uFF0C\u8F6C\u5F2F\u534A\u5F84\u5C0F\u3002",wheelR:.25,halfWidth:1.3,circles:[{z:-.5,r:1.15},{z:.5,r:1.15}],rearWheels:{z:-.44,x:1.21},exhaust:[{x:0,y:.32,z:-.9}],cam:{back:4.4,backK:1,up:1.6,upK:.25,look:5.5,lookK:8,orbitR:5.6,orbitH:1.8,hood:{fwd:.3,up:1.3,lookY:.45,fov:68},roof:{fwd:-.06,up:1.68,lookY:.25,fov:64}}},sport:{name:"\u8DD1\u8F66",short:"\u8DD1\u8F66",desc:"\u6E05\u6F06\u6D82\u88C5\u7684\u4E2D\u7F6E\u5F15\u64CE\u8DD1\u8F66\uFF1A\u4F4E\u77EE\u3001\u4FEE\u957F\uFF0C\u9AD8\u901F\u7A33\u5B9A\u3002",wheelR:.33,halfWidth:.98,circles:[{z:-1.15,r:1.02},{z:1.15,r:1.02}],rearWheels:{z:-1.45,x:.86},exhaust:[{x:-.3,y:.37,z:-2.45},{x:.3,y:.37,z:-2.45}],cam:{back:5.6,backK:1.3,up:1.85,upK:.3,look:7,lookK:10,orbitR:8.2,orbitH:2.3,hood:{fwd:.55,up:1.02,lookY:.55,fov:70},roof:{fwd:-.2,up:1.46,lookY:.25,fov:66}}},suv:{name:"\u62C9\u529B\u76AE\u5361",short:"\u62C9\u529B\u76AE\u5361",desc:"\u65B9\u76D2\u5B50 4\xD74\uFF1A\u8F66\u9876\u884C\u674E\u67B6\u3001\u706F\u6392\u3001\u5907\u80CE\uFF0C\u9632\u649E\u6760\u548C\u6D89\u6C34\u5589\u3002\u79BB\u5730\u9AD8\u3001\u8F6E\u5B50\u5927\uFF0C\u571F\u8DEF\u4E0A\u6700\u7A33\u3002",offroad:!0,wheelR:.42,halfWidth:1.18,circles:[{z:-1.35,r:1.1},{z:1.35,r:1.1}],rearWheels:{z:-1.5,x:.95},exhaust:[{x:.5,y:.5,z:-2.2}],cam:{back:6.4,backK:1.4,up:2.3,upK:.3,look:7.5,lookK:10,orbitR:8.8,orbitH:2.8,hood:{fwd:1,up:1.5,lookY:.6,fov:70},roof:{fwd:-.3,up:2.1,lookY:.3,fov:66}}},buggy:{name:"\u8D8A\u91CE Buggy",short:"Buggy",desc:"\u94A2\u7BA1\u8F66\u67B6\u52A0\u9632\u6EDA\u67B6\u7684\u9732\u5929\u6C99\u6EE9\u8F66\uFF0C\u56DB\u4E2A\u5927\u8F6E\u5B50\u5916\u9732\u3002\u8F7B\u5FEB\u3001\u7075\u6D3B\u3002",offroad:!0,wheelR:.45,halfWidth:1.22,circles:[{z:-1.3,r:1.1},{z:1.3,r:1.1}],rearWheels:{z:-1.35,x:1},exhaust:[{x:.2,y:.75,z:-2}],cam:{back:6.2,backK:1.4,up:2.3,upK:.3,look:7.5,lookK:10,orbitR:8.6,orbitH:2.8,hood:{fwd:.5,up:1.35,lookY:.6,fov:70},roof:{fwd:-.3,up:2,lookY:.3,fov:66}}},dakar:{name:"\u8FBE\u5580\u5C14\u8D5B\u8F66",short:"\u8FBE\u5580\u5C14",desc:"\u4F4E\u77EE\u6D41\u7EBF\u7684\u957F\u8DDD\u79BB\u62C9\u529B\u8D5B\u8F66\uFF1A\u8F66\u9876\u8FDB\u6C14\u6597\u548C\u706F\u6392\u3001\u957F\u884C\u7A0B\u60AC\u6302\u3001\u5C3E\u7FFC\u3002",offroad:!0,wheelR:.45,halfWidth:1.18,circles:[{z:-1.4,r:1.08},{z:1.4,r:1.08}],rearWheels:{z:-1.5,x:.98},exhaust:[{x:-.35,y:.62,z:-2.45},{x:.35,y:.62,z:-2.45}],cam:{back:6.2,backK:1.3,up:2.1,upK:.3,look:7.2,lookK:10,orbitR:8.6,orbitH:2.6,hood:{fwd:.8,up:1.35,lookY:.6,fov:70},roof:{fwd:-.4,up:1.9,lookY:.3,fov:66}}}},Hs={color:10410148,deckW:2.3,deckL:1.65,deckT:.06,hullW:2.24,hullL:1.58,hullH:.3,clearance:.33,wheelR:.25,wheelW:.13,wheelX:1.21,wheelZ:.44,outerR:.21,outerW:.12,outerX:1.13,outerZ:.7,bandW:.03,bandT:.01,axleR:.025,blockW:.1,blockH:.06,blockL:.36,blockX:.92,blockZ:[-.58,-.18,.22],turretW:.78,turretD:.6,turretH:.62,turretZ:-.06,wall:.03,barrelR:.03,barrelLen:1.81,barrelTip:[0,.78,1.12],barrelPitch:-.28,swabR:.011,swabLen:.28,headR:.038},Pi={low:{name:"\u4F4E",pixelRatio:1,shadow:1024,samples:0,bloom:!1,trees:.35,aniso:2},medium:{name:"\u4E2D",pixelRatio:1.25,shadow:2048,samples:2,bloom:!0,trees:.6,aniso:4},high:{name:"\u9AD8",pixelRatio:1.5,shadow:2048,samples:4,bloom:!0,trees:1,aniso:8},ultra:{name:"\u6781\u81F4",pixelRatio:2,shadow:4096,samples:4,bloom:!0,trees:1,aniso:16}},Vs={chase:"\u8FFD\u5C3E",hood:"\u5F15\u64CE\u76D6",roof:"\u8F66\u9876"},Yl={quality:"high",camera:"chase",car:"toy",event:"circuit",carByEvent:{circuit:"toy",wasteland:"suv",forest:"dakar"},master:.8,sfx:1,autoQuality:!0};var _e=Math.PI*2,qt=(i,t,e)=>i<t?t:i>e?e:i,je=(i,t,e)=>i+(t-i)*e,hi=(i,t,e)=>{let n=qt((e-i)/(t-i),0,1);return n*n*(3-2*n)},sa=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n));function qn(i){return i=(i+Math.PI)%_e,i<0&&(i+=_e),i-Math.PI}function un(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ve(i,t=2){if(!(i>=0)||!isFinite(i))return"--:--.--";let e=Math.floor(i/60),n=i-e*60;return`${e}:${n.toFixed(t).padStart(t+3,"0")}`}function ia(i,t){let e=Math.imul(i,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Gs(i,t,e=0,n=0){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=s,h=s+1,d=r,f=r+1;e&&(u=(u%e+e)%e,h=(h%e+e)%e),n&&(d=(d%n+n)%n,f=(f%n+n)%n);let m=ia(u,d),x=ia(h,d),g=ia(u,f),p=ia(h,f);return je(je(m,x,l),je(g,p,l),c)}function Xn(i,t,e=4,n=0,s=0){let r=0,a=.5,o=1,l=0;for(let c=0;c<e;c++)r+=Gs(i*o,t*o,n?n*o:0,s?s*o:0)*a,l+=a,a*=.5,o*=2;return r/l}function we(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Te(i,{srgb:t=!1,aniso:e=4,clampU:n=!1}={}){let s=new Gr(i);return s.wrapS=n?On:Ei,s.wrapT=Ei,s.colorSpace=t?ze:bn,s.anisotropy=e,s.needsUpdate=!0,s}function Yh(i=4){let e=we(512,512),n=e.getContext("2d"),s=we(512,512),r=s.getContext("2d"),a=n.createImageData(512,512),o=a.data,l=r.createImageData(512,512),c=l.data,u=un(7);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let m=f/512,x=Xn(m*8,d*8,4,8,8),g=Gs(m*96,d*96,96,96),p=u(),E=86+(x-.5)*30+(g-.5)*20+(p-.5)*24,v=Math.exp(-((m-.44)**2)/(2*.011**2)),_=Math.exp(-((m-.56)**2)/(2*.011**2)),A=Math.exp(-((m-.5)**2)/(2*.085**2)),b=Math.min(1,(v+_)*.95+A*.35)*(.75+.25*x);E*=1-b*.26;let M=E,I=E,S=E+2,y=.9-b*.36+(g-.5)*.08;if(Math.min(m,1-m)<.021){let F=.78+.22*g;M=228*F,I=228*F,S=224*F,y=.62}let U=(h*512+f)*4;o[U]=M,o[U+1]=I,o[U+2]=S,o[U+3]=255;let N=qt(y,0,1)*255;c[U]=N,c[U+1]=N,c[U+2]=N,c[U+3]=255}}return n.putImageData(a,0,0),r.putImageData(l,0,0),{map:Te(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:Te(s,{aniso:i,clampU:!0})}}function $l(i=256,t=1.5,e=20,n=0){let s=new Uint8Array(i*i*4),r=new Float32Array(i*i);for(let o=0;o<i;o++)for(let l=0;l<i;l++)r[o*i+l]=Xn(l/i*e+n,o/i*e+n*.37,3,e,e);for(let o=0;o<i;o++){let l=(o-1+i)%i,c=(o+1)%i;for(let u=0;u<i;u++){let h=(u-1+i)%i,d=(u+1)%i,f=(r[o*i+d]-r[o*i+h])*t,m=(r[c*i+u]-r[l*i+u])*t,x=Math.hypot(f,m,1),g=(o*i+u)*4;s[g]=(-f/x*.5+.5)*255,s[g+1]=(-m/x*.5+.5)*255,s[g+2]=(1/x*.5+.5)*255,s[g+3]=255}}let a=new Us(s,i,i);return a.wrapS=a.wrapT=Ei,a.needsUpdate=!0,a}function $h(i=4,t="grass"){let n=we(512,512),s=n.getContext("2d"),r=s.createImageData(512,512),a=r.data,l={grass:{base:[58,104,36],varn:[34,50,18],speck:[26,40,14],dry:[128,116,62]},dry:{base:[138,118,62],varn:[48,40,20],speck:[34,28,14],dry:[172,146,84]},moss:{base:[56,74,40],varn:[26,32,16],speck:[18,22,12],dry:[92,76,46]}}[t]||null||{base:[58,104,36],varn:[34,50,18],speck:[26,40,14],dry:[128,116,62]};for(let c=0;c<512;c++){let u=c/512;for(let h=0;h<512;h++){let d=h/512,f=Xn(d*6,u*6,4,6,6),m=Gs(d*128,u*128,128,128),x=hi(.6,.74,Xn(d*3+7,u*3+3,3,3,3)),g=(c*512+h)*4;for(let p=0;p<3;p++)a[g+p]=je(l.base[p]+(f-.5)*l.varn[p]+(m-.5)*l.speck[p],l.dry[p],x);a[g+3]=255}}return s.putImageData(r,0,0),Te(n,{srgb:!0,aniso:i})}function Zh(i=4){let e=we(512,512),n=e.getContext("2d"),s=we(512,512),r=s.getContext("2d"),a=n.createImageData(512,512),o=a.data,l=r.createImageData(512,512),c=l.data,u=un(11);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let m=f/512,x=Xn(m*6,d*6,4,6,6),g=Gs(m*72,d*72,72,72),p=u(),E=134+(x-.5)*40+(g-.5)*22+(p-.5)*26,v=108+(x-.5)*32+(g-.5)*18+(p-.5)*22,_=76+(x-.5)*22+(g-.5)*12+(p-.5)*16,A=Math.exp(-((m-.38)**2)/(2*.05**2))+Math.exp(-((m-.62)**2)/(2*.05**2)),b=Math.min(1,A)*(.7+.3*x);E*=1-b*.16,v*=1-b*.19,_*=1-b*.2;let M=hi(.36,.5,Math.abs(m-.5));E+=M*20,v+=M*18,_+=M*14;let I=.97-b*.07+(g-.5)*.05,S=(h*512+f)*4;o[S]=E,o[S+1]=v,o[S+2]=_,o[S+3]=255;let y=qt(I,0,1)*255;c[S]=y,c[S+1]=y,c[S+2]=y,c[S+3]=255}}return n.putImageData(a,0,0),r.putImageData(l,0,0),{map:Te(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:Te(s,{aniso:i,clampU:!0})}}function Kh(i=4){let e=we(512,512),n=e.getContext("2d"),s=we(512,512),r=s.getContext("2d"),a=n.createImageData(512,512),o=a.data,l=r.createImageData(512,512),c=l.data,u=un(23);for(let h=0;h<512;h++){let d=h/512;for(let f=0;f<512;f++){let m=f/512,x=Xn(m*5,d*5,3,5,5),g=u(),p=136+(x-.5)*26+(g-.5)*50,E=134+(x-.5)*24+(g-.5)*48,v=128+(x-.5)*20+(g-.5)*44;g>.9?(p+=34,E+=34,v+=32):g<.08&&(p-=36,E-=36,v-=34);let _=Math.exp(-((m-.4)**2)/(2*.06**2))+Math.exp(-((m-.6)**2)/(2*.06**2)),A=Math.min(1,_)*.8;p*=1-A*.12,E*=1-A*.12,v*=1-A*.12;let b=hi(.34,.5,Math.abs(m-.5));p=je(p,104,b*.75),E=je(E,92,b*.75),v=je(v,72,b*.75);let M=.92-A*.08,I=(h*512+f)*4;o[I]=p,o[I+1]=E,o[I+2]=v,o[I+3]=255;let S=M*255;c[I]=S,c[I+1]=S,c[I+2]=S,c[I+3]=255}}return n.putImageData(a,0,0),r.putImageData(l,0,0),{map:Te(e,{srgb:!0,aniso:i,clampU:!0}),roughnessMap:Te(s,{aniso:i,clampU:!0})}}function ra(i){let t=new Set,e=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose&&s.dispose(),s.geometry&&t.add(s.geometry);let r=s.material;if(r)for(let a of Array.isArray(r)?r:[r]){e.add(a);for(let o in a){let l=a[o];l&&l.isTexture&&n.add(l)}}});for(let s of n)s.dispose();for(let s of e)s.dispose();for(let s of t)s.dispose()}function Jh(i=4){let n=we(32,256),s=n.getContext("2d"),r=s.createImageData(32,256),a=r.data;for(let o=0;o<256;o++){let l=o<128;for(let c=0;c<32;c++){let u=Gs(c*.3,o*.3)-.5,h=(o*32+c)*4;l?(a[h]=196+u*30,a[h+1]=30+u*10,a[h+2]=38+u*10):(a[h]=232+u*30,a[h+1]=232+u*30,a[h+2]=228+u*30),a[h+3]=255}}return s.putImageData(r,0,0),Te(n,{srgb:!0,aniso:i})}function tn(i,{w:t=1024,h:e=256,bg:n="#0d1b3d",fg:s="#ffffff",accent:r="#ff2d47",sub:a="",font:o=900}={}){let l=we(t,e),c=l.getContext("2d"),u=c.createLinearGradient(0,0,0,e);return u.addColorStop(0,n),u.addColorStop(1,"#000000"),c.fillStyle=u,c.fillRect(0,0,t,e),c.fillStyle=r,c.fillRect(0,e-18,t,18),c.fillRect(0,0,14,e),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle",c.font=`${o} ${Math.round(e*.42)}px "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,c.fillText(i,t/2,a?e*.42:e*.5),a&&(c.font=`600 ${Math.round(e*.15)}px "Helvetica Neue", "PingFang SC", sans-serif`,c.fillStyle="rgba(255,255,255,0.72)",c.fillText(a,t/2,e*.78)),Te(l,{srgb:!0,aniso:8,clampU:!0})}function Qh(){let e=we(512,256),n=e.getContext("2d");n.fillStyle="#1a1a20",n.fillRect(0,0,512,256);let s=un(99),r=["#e8e8e8","#d93a3a","#3a6fd9","#f0c030","#3fbf5a","#f07a2a","#b45ad9","#222","#f2f2f2","#9ad0ff"];for(let a=0;a<14;a++){let o=10+a*17;for(let l=6;l<512;l+=9)s()<.12||(n.fillStyle=r[Math.floor(s()*r.length)],n.beginPath(),n.arc(l+s()*3,o+s()*4,3.2,0,_e),n.fill())}return Te(e,{srgb:!0,aniso:4})}function aa(){let t=we(256,256),e=t.getContext("2d");e.clearRect(0,0,256,256);let n=256/2,s=256/2;e.strokeStyle="#d8d8dc",e.fillStyle="#d8d8dc",e.lineWidth=16,e.beginPath(),e.arc(n,s,256*.46,0,_e),e.stroke();for(let r=0;r<5;r++){let a=r/5*_e;e.save(),e.translate(n,s),e.rotate(a),e.beginPath(),e.moveTo(-9,0),e.lineTo(9,0),e.lineTo(14,-256*.44),e.lineTo(-14,-256*.44),e.closePath(),e.fill(),e.restore()}return e.beginPath(),e.arc(n,s,30,0,_e),e.fill(),Te(t,{srgb:!0,aniso:8})}function oa(i,t,e,n=10,{lean:s=.14,nLow:r=3.2,nHigh:a=2.3}={}){let o=[],l=(t+e)/2,c=(e-t)/2;for(let u=0;u<n;u++){let h=u/(n-1),d=(h-.5)*Math.PI,f=h<.5?r:a,m=Math.cos(d),x=Math.sin(d),g=i*Math.sign(m)*Math.abs(m)**(2/f)*(1-s*h),p=l+c*Math.sign(x)*Math.abs(x)**(2/f);o.push([Math.max(0,g),p])}return o}function la(i){let t=i[0].pts.length,e=2*t-2,n=[],s=[];for(let h of i){for(let d=0;d<t;d++)n.push(h.pts[d][0],h.pts[d][1],h.z);for(let d=t-2;d>=1;d--)n.push(-h.pts[d][0],h.pts[d][1],h.z)}for(let h=0;h<i.length-1;h++){let d=h*e,f=(h+1)*e;for(let m=0;m<e;m++){let x=(m+1)%e;s.push(d+m,f+x,f+m,d+m,d+x,f+x)}}let r=i.length-1,a=n.length/3,o=i[0],l=i[r];n.push(0,(o.pts[0][1]+o.pts[t-1][1])/2,o.z);let c=n.length/3;n.push(0,(l.pts[0][1]+l.pts[t-1][1])/2,l.z);for(let h=0;h<e;h++){let d=(h+1)%e;s.push(a,d,h),s.push(c,r*e+h,r*e+d)}let u=new Ae;return u.setAttribute("position",new ge(n,3)),u.setIndex(s),u.computeVertexNormals(),u}var ca=class{constructor(){this.keys=new Set,this.pressed=new Set}init(){window.addEventListener("keydown",t=>{let e=t.target&&t.target.tagName;e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||(this.keys.has(t.code)||this.pressed.add(t.code),this.keys.add(t.code),(t.code==="Space"||t.code==="Tab"||t.code.startsWith("Arrow"))&&t.preventDefault())}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.clear())}drive(){let t=this.keys,e=t.has("KeyW")||t.has("ArrowUp"),n=t.has("KeyS")||t.has("ArrowDown"),s=t.has("KeyA")||t.has("ArrowLeft"),r=t.has("KeyD")||t.has("ArrowRight");return{throttle:e?1:0,brake:n?1:0,steer:(s?1:0)-(r?1:0),handbrake:t.has("Space"),nitro:t.has("ShiftLeft")||t.has("ShiftRight")}}endFrame(){this.pressed.clear()}hit(t){return this.pressed.has(t)}down(t){return this.keys.has(t)}clear(){this.keys.clear(),this.pressed.clear()}setKey(t,e){e?(this.keys.has(t)||this.pressed.add(t),this.keys.add(t)):this.keys.delete(t)}};var Ws=class{constructor(t){let e=t.samples,n=t.points.map(([a,o,l])=>new D(a,l,o)),s=new Fs(n,!0,"centripetal");s.arcLengthDivisions=4e3,this.curve=s,this.def=t,this.N=e,this.length=s.getLength(),this.ds=this.length/e,this.halfWidth=t.halfWidth,this.curbWidth=t.curbWidth,this.barrierLat=t.halfWidth+t.runoff,this.laps=t.laps,this.surface=t.surface,this.px=new Float32Array(e),this.py=new Float32Array(e),this.pz=new Float32Array(e);let r=new D;for(let a=0;a<e;a++)s.getPointAt(a/e,r),this.px[a]=r.x,this.py[a]=r.y,this.pz[a]=r.z;this._derive(),this._markCurbs(),this._racingLine(),this._speedProfile()}_derive(){let t=this.N,e=this.ds;this.tx=new Float32Array(t),this.tz=new Float32Array(t),this.rx=new Float32Array(t),this.rz=new Float32Array(t),this.yaw=new Float32Array(t),this.kappa=new Float32Array(t),this.grade=new Float32Array(t);for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t,a=this.px[r]-this.px[s],o=this.pz[r]-this.pz[s],l=Math.hypot(a,o)||1;this.tx[n]=a/l,this.tz[n]=o/l,this.rx[n]=-this.tz[n],this.rz[n]=this.tx[n],this.yaw[n]=Math.atan2(this.tx[n],this.tz[n]),this.grade[n]=(this.py[r]-this.py[s])/(2*e)}for(let n=0;n<t;n++){let s=(n-1+t)%t,r=(n+1)%t;this.kappa[n]=qn(this.yaw[r]-this.yaw[s])/(2*e)}this.ks=jh(this.kappa,4),this.kd=sx(this.ks,10)}_markCurbs(){let t=this.N;if(this.curb=new Uint8Array(t),this.curbRuns=[],!this.curbWidth)return;let e=new Uint8Array(t);for(let r=0;r<t;r++)e[r]=Math.abs(this.ks[r])>1/120?1:0;let n=new Uint8Array(t);for(let r=0;r<t;r++)if(e[r])for(let a=-18;a<=18;a++)n[(r+a+t)%t]=1;this.curb=n,this.curbRuns=[];let s=-1;for(let r=0;r<t;r++)n[r]&&s<0&&(s=r),!n[r]&&s>=0&&(this.curbRuns.push([s,r]),s=-1);s>=0&&(this.curbRuns.length&&this.curbRuns[0][0]===0?this.curbRuns[0][0]=s-t:this.curbRuns.push([s,t]))}_racingLine(){let t=this.N,e=jh(this.kappa,10),n=this.halfWidth-2;this.lineLat=new Float32Array(t);for(let s=0;s<t;s++)this.lineLat[s]=-qt(e[s]*55,-1,1)*n}_speedProfile(){let t=this.N,e=new Float32Array(t);for(let n=0;n<t;n++)e[n]=Math.min(de.vMax,Math.sqrt(Qe.aLat/Math.max(Math.abs(this.kd[n]),1e-4)));for(let n=2*t;n>=0;n--){let s=n%t,r=(s+1)%t;e[s]=Math.min(e[s],Math.sqrt(e[r]*e[r]+2*Qe.brake*this.ds))}this.vProf=e}nearest(t,e,n=-1){let s=this.N,r=-1,a=1/0;if(n>=0){for(let f=-50;f<=50;f++){let m=(n+f+s)%s,x=t-this.px[m],g=e-this.pz[m],p=x*x+g*g;p<a&&(a=p,r=m)}a>3600&&(r=-1)}if(r<0){a=1/0;for(let f=0;f<s;f++){let m=t-this.px[f],x=e-this.pz[f],g=m*m+x*x;g<a&&(a=g,r=f)}}let o=r,l=(o+1)%s,c=t-this.px[o],u=e-this.pz[o],h=qt((c*this.tx[o]+u*this.tz[o])/this.ds,-1,1),d=(o+h)*this.ds;return d<0&&(d+=this.length),d>=this.length&&(d-=this.length),{idx:o,t:h,s:d,lat:c*this.rx[o]+u*this.rz[o],y:this.py[o]+h*(this.py[l]-this.py[o]),yaw:this.yaw[o],grade:this.grade[o],dist:Math.sqrt(a)}}worldAt(t,e=0,n={}){let s=this.N,r=t/this.ds%s;r<0&&(r+=s);let a=Math.floor(r)%s,o=(a+1)%s,l=r-Math.floor(r);return n.x=this.px[a]+(this.px[o]-this.px[a])*l+this.rx[a]*e,n.y=this.py[a]+(this.py[o]-this.py[a])*l,n.z=this.pz[a]+(this.pz[o]-this.pz[a])*l+this.rz[a]*e,n.yaw=this.yaw[a],n.idx=a,n}lineAt(t,e={}){let n=this.N,s=t/this.ds%n;s<0&&(s+=n);let r=Math.floor(s)%n;return this.worldAt(t,this.lineLat[r],e)}speedAt(t){let e=this.N,n=Math.floor(t/this.ds)%e;return n<0&&(n+=e),this.vProf[n]}onCurb(t,e){let n=Math.abs(e);return this.curb[t]===1&&n>this.halfWidth-.15&&n<this.halfWidth+this.curbWidth}gridSlot(t){let e=Math.floor(t/2),n=this.length-14-e*9,s=t%2===0?-2.8:2.8;return this.worldAt(n,s,{})}check(){let t=this.N,e=0,n=0,s=0;for(let d=0;d<t;d++)Math.abs(this.kappa[d])>e&&(e=Math.abs(this.kappa[d]),s=d),n=Math.max(n,Math.abs(this.grade[d]));let r=[];{let d=Array.from({length:t},(f,m)=>m).sort((f,m)=>Math.abs(this.kappa[m])-Math.abs(this.kappa[f]));for(let f of d)if(r.every(m=>Math.min(Math.abs(f-m),t-Math.abs(f-m))>40)&&r.push(f),r.length>=6)break}let a=1/0,o=null;for(let d=0;d<t;d+=2)for(let f=d+60;f<t;f+=2){if(t-(f-d)<60)continue;let m=this.px[d]-this.px[f],x=this.pz[d]-this.pz[f],g=m*m+x*x;g<a&&(a=g,o=[d,f])}let l=0;for(let d=0;d<t;d++)l=Math.max(l,this.py[d]);let c=0;for(let d=0;d<6;d++){let m=this.gridSlot(d).idx;for(let x=-6;x<=6;x++)c=Math.max(c,Math.abs(this.ks[((m+x)%t+t)%t]))}let u=c<1/300;return{length:Math.round(this.length),minRadius:1/e,minRadiusAt:[s,Math.round(this.px[s]),Math.round(this.pz[s])],tight:r.map(d=>[d,+(1/Math.abs(this.kappa[d])).toFixed(1),Math.round(this.px[d]),Math.round(this.pz[d])]),maxGrade:n,minClearance:Math.sqrt(a),clearanceAt:o,maxElevation:l,curbRuns:this.curbRuns.length,gridStraight:u,gridMinRadius:+(1/Math.max(c,1e-9)).toFixed(0),gridBehindLine:14}}};function jh(i,t){let e=i.length,n=new Float32Array(e),s=0;for(let r=-t;r<=t;r++)s+=i[(r+e)%e];for(let r=0;r<e;r++)n[r]=s/(2*t+1),s+=i[(r+t+1)%e]-i[(r-t+e)%e];return n}function sx(i,t){let e=i.length,n=new Float32Array(e);for(let s=0;s<e;s++){let r=0;for(let a=-t;a<=t;a++)r=Math.max(r,Math.abs(i[(s+a+e)%e]));n[s]=r}return n}function An(i,t,{from:e=0,to:n=i.N,vScale:s=0,worldUV:r=0,flip:a=!1}={}){let o=i.N,l=t.length,c=n-e+1,u=new Float32Array(c*l*3),h=new Float32Array(c*l*2),d=new Float32Array(c*l*3);for(let x=0;x<c;x++){let g=e+x,p=(g%o+o)%o,E=g*i.ds;for(let v=0;v<l;v++){let _=t[v],A=(x*l+v)*3,b=i.px[p]+i.rx[p]*_.lat,M=i.py[p]+_.dy,I=i.pz[p]+i.rz[p]*_.lat;u[A]=b,u[A+1]=M,u[A+2]=I;let S=(x*l+v)*2;r?(h[S]=b*r,h[S+1]=I*r):(h[S]=_.u,h[S+1]=E*s%64),_.nr?(d[A]=i.rx[p]*_.nr,d[A+1]=0,d[A+2]=i.rz[p]*_.nr):(d[A]=0,d[A+1]=1,d[A+2]=0)}}let f=[];for(let x=0;x<c-1;x++)for(let g=0;g<l-1;g++){let p=x*l+g,E=p+1,v=p+l,_=v+1;a?f.push(p,v,_,p,_,E):f.push(p,_,v,p,E,_)}let m=new Ae;return m.setAttribute("position",new me(u,3)),m.setAttribute("uv",new me(h,2)),m.setAttribute("normal",new me(d,3)),m.setIndex(f),m}function rx(){let i=we(256,64),t=i.getContext("2d");for(let e=0;e<4;e++)for(let n=0;n<16;n++)t.fillStyle=(n+e)%2?"#111":"#f4f4f4",t.fillRect(n*16,e*16,16,16);return Te(i,{srgb:!0,aniso:8,clampU:!0})}function ax(){let i=we(8,64),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"#c9ccd2"),e.addColorStop(.18,"#8d9199"),e.addColorStop(.32,"#e4e7ec"),e.addColorStop(.5,"#7c8088"),e.addColorStop(.68,"#e4e7ec"),e.addColorStop(.82,"#8d9199"),e.addColorStop(1,"#c9ccd2"),t.fillStyle=e,t.fillRect(0,0,8,64),Te(i,{srgb:!0,aniso:8})}function tu(i,t,e){let n=new ne;n.name="track";let s=i.def,r=s.surface==="asphalt",a=t.aniso,o=i.halfWidth,l=i.barrierLat,c=i.N,u;if(r){let xt=Yh(a),bt=$l(256,1.2,24,3);bt.repeat.set(2,3),u=new Ht({map:xt.map,roughnessMap:xt.roughnessMap,normalMap:bt,normalScale:new dt(.3,.3),roughness:1,metalness:0,envMapIntensity:.7})}else{let xt=s.surface==="dirt"?Zh(a):Kh(a),bt=$l(256,s.surface==="dirt"?2.4:1.6,24,3);bt.repeat.set(2,3),u=new Ht({map:xt.map,roughnessMap:xt.roughnessMap,normalMap:bt,normalScale:new dt(.6,.6),roughness:1,metalness:0,envMapIntensity:.3})}let h=new Ft(An(i,[{lat:-o,dy:0,u:0},{lat:o,dy:0,u:1}],{vScale:1/s.tileLength}),u);h.receiveShadow=!0,h.name="road",n.add(h);let d=new Ft(An(i,[{lat:-o+.3,dy:.012,u:0},{lat:o-.3,dy:.012,u:1}],{from:0,to:3,vScale:1/3.2}),new Ht({map:rx(),roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));d.receiveShadow=!0,n.add(d);let f=new jt,m=new De,x=new D(0,1,0),g=new D(1,1,1),p={};if(r){let xt=new Ht({map:Jh(a),roughness:.55,envMapIntensity:.8}),bt=i.curbWidth,W=[{lat:o-.04,dy:.012,u:0},{lat:o+bt*.5,dy:.06,u:.5},{lat:o+bt,dy:.075,u:1}],j=[{lat:-o+.04,dy:.012,u:0},{lat:-o-bt*.5,dy:.06,u:.5},{lat:-o-bt,dy:.075,u:1}],lt=[];for(let[_t,Tt]of i.curbRuns)lt.push(An(i,W,{from:_t,to:Tt,vScale:1/4})),lt.push(An(i,j,{from:_t,to:Tt,vScale:1/4,flip:!0}));for(let[_t,Tt]of i.curbRuns)lt.push(An(i,[{lat:o+bt,dy:-.02,u:0,nr:1},{lat:o+bt,dy:.075,u:1,nr:1}],{from:_t,to:Tt})),lt.push(An(i,[{lat:-o-bt,dy:.075,u:1,nr:-1},{lat:-o-bt,dy:-.02,u:0,nr:-1}],{from:_t,to:Tt}));let st=new Ft(on(lt),xt);st.receiveShadow=!0,n.add(st)}let E=e,v=i.curbWidth,_=s.runoff+1,A=[{lat:o+v*.5,dy:-.01},{lat:o+1.5,dy:-.06},{lat:o+6,dy:-.2},{lat:o+_,dy:-.29}],b=[{lat:-o-v*.5,dy:-.01},{lat:-o-1.5,dy:-.06},{lat:-o-6,dy:-.2},{lat:-o-_,dy:-.29}],M=1/6;for(let[xt,bt]of[[A,!1],[b,!0]]){let W=new Ft(An(i,xt,{worldUV:M,flip:bt}),E);W.receiveShadow=!0,n.add(W)}if(r){let xt=new Ht({map:ax(),metalness:.85,roughness:.38,envMapIntensity:1.2,side:Pe}),bt=[{lat:l,dy:.46,u:0,nr:-1},{lat:l-.09,dy:.56,u:.25,nr:-1},{lat:l-.09,dy:.72,u:.5,nr:-1},{lat:l,dy:.82,u:.75,nr:-1}],W=[{lat:-l,dy:.46,u:0,nr:1},{lat:-l+.09,dy:.56,u:.25,nr:1},{lat:-l+.09,dy:.72,u:.5,nr:1},{lat:-l,dy:.82,u:.75,nr:1}];n.add(new Ft(An(i,bt,{vScale:1/4,flip:!0}),xt)),n.add(new Ft(An(i,W,{vScale:1/4}),xt));let j=4,lt=Math.floor(i.length/j),st=new te(.12,1.3,.16),_t=new Ht({color:5922406,metalness:.8,roughness:.5}),Tt=new Fe(st,_t,lt*2),At=0;for(let Vt of[1,-1])for(let $=0;$<lt;$++)i.worldAt($*j,Vt*(l+.07),p),m.setFromAxisAngle(x,p.yaw),f.compose(new D(p.x,p.y+.2,p.z),m,g),Tt.setMatrixAt(At++,f);Tt.castShadow=!0,n.add(Tt)}else{let bt=Math.floor(i.length/5),W=new te(.13,1.15,.13),j=new Ht({color:7031342,roughness:.9}),lt=new Fe(W,j,bt*2),st=0;for(let Tt of[1,-1])for(let At=0;At<bt;At++)i.worldAt(At*5,Tt*(l+.1),p),m.setFromAxisAngle(x,p.yaw+(Math.random()-.5)*.2),f.compose(new D(p.x,p.y+.22,p.z),m,g),lt.setMatrixAt(st++,f);lt.castShadow=!0,n.add(lt);let _t=new Ht({color:3026480,roughness:.6,metalness:.4,side:Pe});for(let Tt of[.45,.65,.85])for(let At of[1,-1]){let Vt=At*l;n.add(new Ft(An(i,[{lat:Vt,dy:Tt-.015,u:0,nr:-At},{lat:Vt,dy:Tt+.015,u:1,nr:-At}],{flip:At>0}),_t))}}let I=new Ht({color:2829875,metalness:.9,roughness:.4}),S=new ne,y=i.worldAt(0,0,p);S.position.set(y.x,y.y,y.z),S.rotation.y=y.yaw;let C=new te(.7,7.4,.7);for(let xt of[-1,1]){let bt=new Ft(C,I);bt.position.set(xt*(o+1.6),3.7,0),bt.castShadow=!0,S.add(bt)}let U=tn(r?"APEX CIRCUIT":s.name,{bg:"#101318",fg:"#ffffff",accent:"#e0202f",sub:"START / FINISH"}),N=[I,I,I,I,new Ht({map:U,roughness:.6}),new Ht({map:U,roughness:.6})],F=new Ft(new te(2*(o+2),1.1,.7),N);F.position.set(0,7,0),F.castShadow=!0,S.add(F);let Z=new Ft(new te(o*1.3,.9,.35),new Ht({color:657930,roughness:.6}));Z.position.set(0,5.9,0),S.add(Z);let z=[],at=new Tn(.27,16,12);for(let xt=0;xt<5;xt++){let bt=new Ht({color:1837578,emissive:16718860,emissiveIntensity:0,roughness:.3}),W=new Ft(at,bt);W.position.set((xt-2)*(o*1.3/5.4),5.9,-.25),S.add(W),z.push(bt)}n.add(S);let q=r?[tn("VELOCE",{bg:"#1a0a2e",accent:"#ff3bd4"}),tn("NITRO 98",{bg:"#072a4a",accent:"#36c6ff"}),tn("\u5C71\u672C\u8D5B\u8F66",{bg:"#3a0a0a",accent:"#ff4a3a"}),tn("PIT STOP",{bg:"#0a2a14",accent:"#4dff7a"}),tn("APEX",{bg:"#2a1a00",accent:"#ffb01e"})]:[tn("DUST RALLY",{bg:"#2a1a08",accent:"#ffb01e"}),tn("4\xD74",{bg:"#0c2216",accent:"#7dff9a"}),tn("OFFROAD",{bg:"#1c1208",accent:"#ff8a2a"}),tn("GRAVEL CO",{bg:"#15181c",accent:"#c9ced2"})],gt=new Ne(12,3),St=new ae(.12,.12,3.2,8),It=r?150:220;for(let xt=0;xt*It+60<i.length;xt++){let bt=60+xt*It,W=Math.floor(bt/i.ds)%c,j=i.ks[W],lt=Math.abs(j)>.004?Math.sign(j):-1,st=i.worldAt(bt,lt*(l+2.6),p),_t=new ne;_t.position.set(st.x,st.y,st.z);let Tt=-lt*i.rx[W]-i.tx[W]*.45,At=-lt*i.rz[W]-i.tz[W]*.45;_t.rotation.y=Math.atan2(Tt,At);let Vt=new Ft(gt,new Ht({map:q[xt%q.length],roughness:.5,side:Pe}));Vt.position.y=3.1,Vt.castShadow=!0,_t.add(Vt);for(let $ of[-4.6,4.6]){let it=new Ft(St,I);it.position.set($,1.6,-.1),_t.add(it)}n.add(_t)}if(r){let xt=new ne,bt=i.worldAt(95,-(l+10),p);xt.position.set(bt.x,bt.y-.3,bt.z),xt.rotation.y=bt.yaw;let W=new Ht({color:9079952,roughness:.9}),j=new Ft(new te(18,1.2,130),W);j.position.set(5,.6,0),j.castShadow=!0,j.receiveShadow=!0,xt.add(j);let lt=Qh();lt.repeat.set(8,1);let st=new Ft(new Ne(15,130),new Ht({map:lt,roughness:.95,side:Pe}));st.geometry.rotateX(-Math.PI/2),st.rotation.z=.52,st.position.set(4.2,4.6,0),xt.add(st);let _t=new Ft(new te(1.2,8,130),new Ht({color:3948615,roughness:.9}));_t.position.set(12.4,4,0),xt.add(_t);let Tt=new Ft(new te(14,.35,132),new Ht({color:14672614,metalness:.6,roughness:.4}));Tt.position.set(6.5,9.6,0),Tt.castShadow=!0,xt.add(Tt);let At=new ae(.22,.22,9.4,10);for(let et=-60;et<=60;et+=20){let ft=new Ft(At,I);ft.position.set(0,4.7,et),ft.castShadow=!0,xt.add(ft)}n.add(xt);let Vt=new ne,$=i.worldAt(80,l+7,p);Vt.position.set($.x,$.y-.3,$.z),Vt.rotation.y=$.yaw;let it=tn("APEX  PIT  LANE",{w:1024,h:128,bg:"#15181d",accent:"#e0202f",font:800}),P=new Ft(new te(9,5.2,110),[new Ht({color:2895669,roughness:.8}),new Ht({color:2895669,roughness:.8}),W,W,new Ht({map:it,roughness:.6}),new Ht({map:it,roughness:.6})]);P.position.set(0,2.6,0),P.castShadow=!0,P.receiveShadow=!0,Vt.add(P);let Ut=new Ft(new te(.4,.9,110),new Ht({map:it,roughness:.6}));Ut.position.set(4.65,4.4,0),Vt.add(Ut),n.add(Vt)}return{group:n,startLights:z,materials:{roadMat:u,vergeMat:E},dispose:()=>ra(n)}}function on(i){let t=0,e=0;for(let u of i)t+=u.attributes.position.count,e+=u.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*2),r=new Float32Array(t*3),a=t>65535?new Uint32Array(e):new Uint16Array(e),o=0,l=0;for(let u of i){let h=u.attributes.position.count;n.set(u.attributes.position.array,o*3),s.set(u.attributes.uv.array,o*2),r.set(u.attributes.normal.array,o*3);let d=u.index.array;for(let f=0;f<d.length;f++)a[l+f]=d[f]+o;o+=h,l+=d.length}let c=new Ae;return c.setAttribute("position",new me(n,3)),c.setAttribute("uv",new me(s,2)),c.setAttribute("normal",new me(r,3)),c.setIndex(new me(a,1)),c}var ox=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,lx=`
  uniform vec3 sunDir, zenith, horizon, sunColor, ground;
  uniform float uOvercast, uDisk;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 sky = mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.5));
    float cosA = dot(d, sunDir);
    float mie = (pow(max(cosA, 0.0), 10.0) * 0.28 + pow(max(cosA, 0.0), 160.0) * 1.4) * (1.0 - uOvercast * 0.9);
    vec3 col = sky + sunColor * mie;
    // \u5730\u5E73\u7EBF\u9644\u8FD1\u7684\u96FE\u972D
    float haze = exp(-abs(h) * 14.0);
    col = mix(col, horizon * 1.08, haze * 0.45);
    // \u592A\u9633\u76D8\uFF08HDR\uFF0C\u4EA4\u7ED9\u6CDB\u5149\uFF09
    float disk = smoothstep(0.99935, 0.99965, cosA);
    col += sunColor * disk * uDisk;
    // \u9634\u5929\uFF1A\u6574\u4F53\u53BB\u8272
    float lum = dot(col, vec3(0.3, 0.59, 0.11));
    col = mix(col, vec3(lum) * 1.05, uOvercast);
    // \u5730\u5E73\u7EBF\u4EE5\u4E0B\uFF1A\u6697\u8272\u5730\u9762\uFF0C\u4F9B\u73AF\u5883\u8D34\u56FE\u4F7F\u7528
    if (h < 0.0) col = mix(ground, horizon * 0.8, exp(h * 10.0));
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function eu(i,t,e,n){let s=n,r=new ne;r.name="env";let a=i.N,o=i.barrierLat,l=un(2024),c=i.def.surface==="asphalt",u=1/0,h=-1/0,d=1/0,f=-1/0;for(let K=0;K<a;K++)u=Math.min(u,i.px[K]),h=Math.max(h,i.px[K]),d=Math.min(d,i.pz[K]),f=Math.max(f,i.pz[K]);let m=(u+h)/2,x=(d+f)/2,g=[],p=[];for(let K=0;K<a;K+=4)g.push([i.px[K],i.pz[K]]),p.push(i.py[K]);let E=g.length;function v(K,Y){let mt=1/0,Mt=0;for(let Pt=0;Pt<E;Pt++){let L=K-g[Pt][0],ht=Y-g[Pt][1],X=L*L+ht*ht;X<mt&&(mt=X,Mt=Pt)}return{d:Math.sqrt(mt),y:p[Mt]}}let _=1e3,A=80,b=2*_/A,M=new Float32Array(A*A);for(let K=0;K<A;K++)for(let Y=0;Y<A;Y++){let mt=m-_+(Y+.5)*b,Mt=x-_+(K+.5)*b,Pt=v(mt,Mt);M[K*A+Y]=Pt.y*(1-hi(Pt.d,120,650))}for(let K=0;K<6;K++){let Y=new Float32Array(A*A);for(let mt=0;mt<A;mt++)for(let Mt=0;Mt<A;Mt++){let Pt=0,L=0;for(let ht=-1;ht<=1;ht++)for(let X=-1;X<=1;X++){let tt=mt+ht,vt=Mt+X;tt<0||tt>=A||vt<0||vt>=A||(Pt+=M[tt*A+vt],L++)}Y[mt*A+Mt]=Pt/L}M=Y}function I(K,Y){let mt=(K-(m-_))/b-.5,Mt=(Y-(x-_))/b-.5;mt=Math.min(A-1.001,Math.max(0,mt)),Mt=Math.min(A-1.001,Math.max(0,Mt));let Pt=Math.floor(mt),L=Math.floor(Mt),ht=mt-Pt,X=Mt-L,tt=M[L*A+Pt],vt=M[L*A+Pt+1],wt=M[(L+1)*A+Pt],$t=M[(L+1)*A+Pt+1];return je(je(tt,vt,ht),je(wt,$t,ht),X)}let S=(K,Y)=>(Xn((K+100)/350,(Y-50)/350,3)-.5)*s.hills;function y(K,Y){let mt=v(K,Y),Mt=I(K,Y)+S(K,Y)*hi(mt.d,30,110),Pt=1-hi(mt.d,o+6,o+36),L=.3*(1-hi(mt.d,o+6,o+12));return je(Mt,mt.y,Pt)-L}let C=200,U=new Ne(2*_,2*_,C,C);U.rotateX(-Math.PI/2);let N=U.attributes.position,F=U.attributes.uv;for(let K=0;K<N.count;K++){let Y=N.getX(K)+m,mt=N.getZ(K)+x;N.setXYZ(K,Y,y(Y,mt),mt),F.setXY(K,Y/6,mt/6)}U.computeVertexNormals();let Z=$h(e.aniso,s.ground),z=new Ht({map:Z,roughness:1,metalness:0,envMapIntensity:.4}),at=new Ft(U,z);at.receiveShadow=!0,at.name="terrain",r.add(at);let q=new Ft(new Hn(6500,48),z);q.rotation.x=-Math.PI/2,q.position.set(m,-4,x),r.add(q);let gt=new Ht({color:s.nearHill,roughness:1,flatShading:!0}),St=new Ht({color:s.farMountain,roughness:1,flatShading:!0}),It=[],xt=[],bt=(K,Y,mt,Mt,Pt)=>{let L=new Vn(Mt,Pt,7,1);L.scale(1+l()*1.2,1,.55+l()*.7),L.rotateY(l()*Math.PI),L.translate(Y,Pt*.5-14,mt),K.push(L)};for(let K=0;K<40;K++){let Y=K/40*Math.PI*2+l()*.12,mt=820+l()*160,Mt=(30+l()*50)*(s.hills/24),Pt=140+l()*160;bt(It,m+Math.cos(Y)*mt,x+Math.sin(Y)*mt,Pt,Mt),l()<.6&&bt(It,m+Math.cos(Y+.06)*mt,x+Math.sin(Y+.06)*mt,Pt*.7,Mt*.75);let L=1250+l()*350,ht=120+l()*220,X=260+l()*260;bt(xt,m+Math.cos(Y)*L,x+Math.sin(Y)*L,X,ht),bt(xt,m+Math.cos(Y+.05)*L,x+Math.sin(Y+.05)*L,X*.65,ht*.7)}r.add(new Ft(on(It),gt),new Ft(on(xt),St));let W=Math.round(s.treeCount*e.trees),j=new jt,lt=new De,st=new D(0,1,0),_t=new Xe,Tt=new zt,At=new D,Vt=new D,$=new Fe(s.trees==="pine"?new ae(.12,.22,2,6):new ae(.16,.3,2.4,6),new Ht({color:s.trees==="pine"?3811870:4863268,roughness:.95}),Math.max(1,W)),it;if(s.trees==="pine")it=new Vn(1,1,7,2);else if(s.trees==="scrub")it=new zs(1,1);else{it=new zs(1,2);let K=it.attributes.position;for(let Y=0;Y<K.count;Y++){let mt=.78+Xn(K.getX(Y)*1.7+9,K.getY(Y)*1.7+K.getZ(Y)*1.3,2)*.45;K.setXYZ(Y,K.getX(Y)*mt,K.getY(Y)*mt,K.getZ(Y)*mt)}it.computeVertexNormals()}s.trees==="pine"&&it.translate(0,.5,0),$.geometry.translate(0,s.trees==="pine"?1:1.2,0);let P=new Fe(it,new Ht({color:16777215,roughness:.9,flatShading:!0}),Math.max(1,W)),Ut=o+(s.trees==="pine"?2.5:s.trees==="scrub"?3:9),et={},ft=0,pt=0;for(;ft<W&&pt<W*30;){pt++;let K,Y;if(s.trees==="pine"&&l()<.7?(i.worldAt(l()*i.length,(l()<.5?-1:1)*(Ut+l()*l()*70),et),K=et.x,Y=et.z):(K=m+(l()*2-1)*980,Y=x+(l()*2-1)*980),c&&K>-260&&K<260&&Y>-90&&Y<70||v(K,Y).d<Ut)continue;let Mt=y(K,Y);if(_t.set(0,l()*Math.PI*2,0),lt.setFromEuler(_t),s.trees==="pine"){let Pt=6+l()*5,L=1.8+l()*1.2;j.compose(At.set(K,Mt,Y),lt,Vt.set(1,1,1)),$.setMatrixAt(ft,j),j.compose(At.set(K,Mt+1.4,Y),lt,Vt.set(L,Pt,L)),P.setMatrixAt(ft,j),Tt.setHSL(.34+l()*.05,.35+l()*.15,.16+l()*.1)}else if(s.trees==="scrub"){let Pt=1.2+l()*1.3,L=.7+l()*.6;j.compose(At.set(K,Mt-.1,Y),lt,Vt.set(.01,.01,.01)),$.setMatrixAt(ft,j),j.compose(At.set(K,Mt+L*.5,Y),lt,Vt.set(Pt,L,Pt)),P.setMatrixAt(ft,j),Tt.setHSL(.12+l()*.14,.3+l()*.2,.22+l()*.12)}else{let Pt=2.4+l()*2.4,L=2.2+l()*1.6;j.compose(At.set(K,Mt,Y),lt,Vt.set(Pt*.5,L*.55,Pt*.5)),$.setMatrixAt(ft,j),j.compose(At.set(K,Mt+L*1.3,Y),lt,Vt.set(Pt,L,Pt)),P.setMatrixAt(ft,j),Tt.setHSL(.24+l()*.08,.45+l()*.2,.24+l()*.12)}P.setColorAt(ft,Tt),ft++}$.count=ft,P.count=ft,$.castShadow=!0,P.castShadow=!0,$.receiveShadow=!0,P.receiveShadow=!0,r.add($,P);let Wt=Math.round(s.rocks*e.trees),Et=null;if(Wt>0){Et=new Fe(new Zr(1,0),new Ht({color:s.ground==="moss"?6252131:10259314,roughness:.95,flatShading:!0}),Wt);for(let K=0;K<Wt;K++){let Y,mt;if(l()<.65)i.worldAt(l()*i.length,(l()<.5?-1:1)*(o+1+l()*3.5),et),Y=et.x,mt=et.z;else for(let L=0;L<20&&(i.worldAt(l()*i.length,(l()<.5?-1:1)*(o+5+l()*60),et),Y=et.x,mt=et.z,!(v(Y,mt).d>o+5));L++);let Mt=y(Y,mt),Pt=(s.ground==="moss"?.8:.5)+l()*(s.ground==="moss"?1.4:1);_t.set(l()*3,l()*3,l()*3),lt.setFromEuler(_t),j.compose(At.set(Y,Mt+Pt*.25,mt),lt,Vt.set(Pt*(.8+l()*.6),Pt*(.6+l()*.5),Pt*(.8+l()*.6))),Et.setMatrixAt(K,j)}Et.castShadow=!0,Et.receiveShadow=!0,r.add(Et)}let R=s.sky,w=new Ue({uniforms:{sunDir:{value:new D(...s.sunDir).normalize()},zenith:{value:new D(...R.zenith)},horizon:{value:new D(...R.horizon).multiplyScalar(R.horizonGain)},sunColor:{value:new D(...R.sun)},ground:{value:new D(...R.ground)},uOvercast:{value:R.overcast},uDisk:{value:R.disk}},vertexShader:ox,fragmentShader:lx,side:He,depthWrite:!1,fog:!1}),k=new Ft(new Tn(7e3,32,16),w);k.name="sky",k.frustumCulled=!1,k.renderOrder=-10,r.add(k);let J=new oi;J.add(new Ft(new Tn(50,24,12),w));let nt=new cs(t),Q=nt.fromScene(J,.02,.1,100);nt.dispose();let Lt=new D(...s.sunDir).normalize(),ot=new Jr(new zt(...s.sunColor),s.sunIntensity);ot.castShadow=!0,ot.shadow.mapSize.set(e.shadow,e.shadow),ot.shadow.camera.left=-75,ot.shadow.camera.right=75,ot.shadow.camera.top=75,ot.shadow.camera.bottom=-75,ot.shadow.camera.near=1,ot.shadow.camera.far=700,ot.shadow.bias=-4e-4,ot.shadow.normalBias=.35,ot.shadow.camera.updateProjectionMatrix(),r.add(ot),r.add(ot.target);let Rt=new D(Lt.z,0,-Lt.x).normalize(),Qt=new D().crossVectors(Lt,Rt).normalize(),rt=new D;function Dt(K,Y){let mt=150/e.shadow;rt.copy(K).add(Y);let Mt=Math.round(rt.dot(Rt)/mt)*mt,Pt=Math.round(rt.dot(Qt)/mt)*mt,L=rt.dot(Lt);rt.set(0,0,0).addScaledVector(Rt,Mt).addScaledVector(Qt,Pt).addScaledVector(Lt,L),ot.target.position.copy(rt),ot.position.copy(rt).addScaledVector(Lt,320),ot.target.updateMatrixWorld()}function Xt(K){ot.shadow.mapSize.x!==K.shadow&&(ot.shadow.mapSize.set(K.shadow,K.shadow),ot.shadow.map&&(ot.shadow.map.dispose(),ot.shadow.map=null));let Y=Math.round(s.treeCount*K.trees);$.count=Math.min(ft,Y),P.count=Math.min(ft,Y)}return{group:r,sky:k,sun:ot,envRT:Q,terrainMat:z,heightAt:y,updateShadow:Dt,setQuality:Xt,theme:s,fogColor:new zt(R.horizon[0]*R.horizonGain,R.horizon[1]*R.horizonGain,R.horizon[2]*R.horizonGain),fogDensity:s.fogDensity,center:[m,x]}}var cx=9.81,ha=class{constructor(t,{isPlayer:e=!1}={}){this.track=t,this.isPlayer=e,this.spec=ye.sport,this.surface=t.surface||"asphalt",this.onLoose=!1,this.x=0,this.y=0,this.z=0,this.yaw=0,this.vx=0,this.vz=0,this.vF=0,this.vL=0,this.steer=0,this.idx=-1,this.s=0,this.lat=0,this.grade=0,this.onRoad=!0,this.onCurb=!1,this.onGrass=!1,this.nitro=de.nitro.start,this.boosting=!1,this.gear=1,this.rpm=de.rpmIdle,this.wheelAngle=0,this.slip=0,this.wheelspin=0,this.wallHit=0,this.wallScrape=0,this.bump=0,this.accelSmoothed=0,this.yawRateSmoothed=0,this.braking=!1,this.throttle=0,this.brake=0,this.handbrake=!1,this.slipstream=!1,this.input={throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1}}get speed(){return Math.hypot(this.vx,this.vz)}place(t,e=0){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.vx=Math.sin(t.yaw)*e,this.vz=Math.cos(t.yaw)*e,this.vF=e,this.vL=0,this.steer=0,this.idx=-1,this.wallHit=0,this.wallScrape=0,this.slip=0,this.updateTrackInfo()}updateTrackInfo(){let t=this.track.nearest(this.x,this.z,this.idx);this.idx=t.idx,this.s=t.s,this.lat=t.lat,this.y=t.y,this.grade=t.grade;let e=Math.abs(t.lat);return this.onRoad=e<=this.track.halfWidth+.25,this.onCurb=this.track.onCurb(t.idx,t.lat),this.onGrass=!this.onRoad&&!this.onCurb,this.surface=this.track.surface||"asphalt",this.onLoose=this.onRoad&&Wl[this.surface].dust>0,t}surfaceFactors(){let t=de,e=Wl[this.surface],n=!!this.spec.offroad,s=this.track.def.offroadPenalty??1,r=(a,o)=>a+(o-a)*s;return{aLat:n?1:e.aLat,grip:n?e.grip+(1-e.grip)*.5:e.grip,drag:e.drag,grassALat:r(1,t.grass.aLat),grassAccel:r(1,t.grass.accel),grassGrip:r(1,t.grass.grip),grassDrag:t.grass.drag*s,grassDragV:t.grass.dragV*s}}step(t,e){let n=de,s=this.track,r=this.surfaceFactors(),a=this.throttle=qt(e.throttle,0,1),o=this.brake=qt(e.brake,0,1),l=this.handbrake=!!e.handbrake;this.braking=o>.1&&this.vF>.5,this.wallHit=0,this.wallScrape=0;let c=Math.sin(this.yaw),u=Math.cos(this.yaw),h=this.vx*c+this.vz*u,d=!!e.nitro&&this.nitro>0&&a>.5&&h>2;this.boosting=d,d&&(this.nitro=Math.max(0,this.nitro-n.nitro.drain*t));let f=d?n.nitro.accel:1,m=n.vMax*(d?n.nitro.vMax:1),x=je(n.steerMaxLow,n.steerMaxHigh,qt(Math.abs(h)/n.steerHighSpeed,0,1)),g=qt(e.steer,-1,1)*x,p=Math.abs(g)>Math.abs(this.steer)?n.steerIn:n.steerOut;this.steer+=(g-this.steer)*(1-Math.exp(-p*t));let E=h/n.wheelBase*Math.tan(this.steer),v=this.onGrass?r.grassALat:this.onCurb?.85:r.aLat,_=n.aLatMax*v/Math.max(Math.abs(h),3);E=qt(E,-_,_),l&&Math.abs(h)>4&&(E*=1.35),this.yaw+=E*t,c=Math.sin(this.yaw),u=Math.cos(this.yaw);let A=-u,b=c,M=this.vx*c+this.vz*u,I=this.vx*A+this.vz*b,S=Math.abs(I),y=c*s.tx[this.idx]+u*s.tz[this.idx],C=0;if(a>0&&M>=-.5){let F=qt(1-(Math.max(M,0)/m)**2,0,1);C+=n.accel*(this.onGrass?r.grassAccel:1)*f*F**n.accelFalloff*a}if(o>0&&(M>.5?C-=n.brake*o:M>-n.reverseMax&&a===0&&(C-=n.accel*.75*o)),a===0&&o===0){let F=n.coast+n.coastV*Math.abs(M);C-=Math.sign(M)*Math.min(F,Math.abs(M)/t)}if(this.onGrass){let F=r.grassDrag+r.grassDragV*M*M;C-=Math.sign(M)*Math.min(F,Math.abs(M)/t)}else r.drag&&(C-=Math.sign(M)*Math.min(r.drag,Math.abs(M)/t));this.onCurb&&(C-=Math.sign(M)*Math.min(1.5,Math.abs(M)/t)),l&&Math.abs(M)>1&&(C-=Math.sign(M)*Math.min(5,Math.abs(M)/t)),C-=cx*this.grade*y*.7,this.slipstream&&a>0&&(C*=1.06),M+=C*t,M>m&&(M=Math.max(m,M-8*t)),M<-n.reverseMax&&(M=-n.reverseMax);let U=l?n.gripHandbrake:n.gripLat;this.onGrass?U*=r.grassGrip:this.onCurb?U*=.8:U*=r.grip,a>.9&&M>3&&M<30&&(U*=.72),I*=Math.exp(-U*t),this.vx=c*M+A*I,this.vz=u*M+b*I,this.x+=this.vx*t,this.z+=this.vz*t,this.yawRateSmoothed+=(E-this.yawRateSmoothed)*(1-Math.exp(-8*t)),this.accelSmoothed+=(C-this.accelSmoothed)*(1-Math.exp(-4*t));let N=this.updateTrackInfo();if(this.collideWalls(N,t),this.vF=this.vx*c+this.vz*u,this.vL=this.vx*A+this.vz*b,this.wheelspin=a>.8&&M<12&&!this.boosting?(1-Math.max(M,0)/12)*4:0,this.slip=S+this.wheelspin+(l&&Math.abs(M)>6?2:0),!d){let F=.012;this.slip>3&&this.onRoad&&(F+=n.nitro.chargeDrift*qt((this.slip-3)/6,0,1)),this.slipstream&&(F+=n.nitro.chargeSlip*1.3),this.nitro=Math.min(1,this.nitro+F*t)}this.wheelAngle+=(M/this.spec.wheelR+this.wheelspin*8)*t,this.updateDrivetrain(t,a)}collideWalls(t,e){let n=this.track,s=de,r=n.barrierLat-this.spec.halfWidth,a=Math.abs(t.lat);if(a<=r)return;let o=Math.sign(t.lat),l=n.rx[t.idx]*o,c=n.rz[t.idx]*o,u=a-r;this.x-=l*u,this.z-=c*u,this.lat=o*r;let h=this.vx*l+this.vz*c;if(h>0){this.vx-=l*h*(1+s.wallRestitution),this.vz-=c*h*(1+s.wallRestitution);let m=qt(h/30,0,.4);this.vx*=1-m,this.vz*=1-m,this.wallHit=h}let d=Math.abs(this.vx*n.tx[t.idx]+this.vz*n.tz[t.idx]);h<2&&d>3&&(this.wallScrape=qt(d/25,0,1),this.vx*=1-Math.min(.9,1.6*e),this.vz*=1-Math.min(.9,1.6*e));let f=qn(this.yaw-n.yaw[t.idx]);Math.abs(f)<Math.PI*.6&&(this.yaw-=f*qt(.02+h*.015,0,.25))}updateDrivetrain(t,e){let n=de,s=Math.abs(this.vF)/(2*Math.PI*this.spec.wheelR)*60,r=()=>n.gears[this.gear-1]*n.finalDrive,a=s*r();a>n.shiftUp&&this.gear<n.gears.length?(this.gear++,a=s*r()):a<n.shiftDown&&this.gear>1&&(this.gear--,a=s*r());let o=qt(1-Math.abs(this.vF)/12,0,1),l=Math.max(a,n.rpmIdle+(n.rpmMax-600-n.rpmIdle)*e*o);this.rpm=this.rpm+(l-this.rpm)*(1-Math.exp(-(e>0?7:3.5)*t))}};var hx={},ua=class{constructor(t,e,n={}){this.car=t,this.track=e,this.pace=n.pace??.95,this.lineOffset=n.lineOffset??0,this.lookBias=n.lookBias??1,this.stuckT=0,this.reverseT=0,this.revSteer=1,this.strikes=0}control(t,e){let n=this.car,s=this.track,r=s.length,a=this.pace;if(e&&e.rubber){let b=e.playerProgress-n.progress;a*=1+qt(b/800,-e.rubber,e.rubber)}let o=Math.max(n.vF,0);if(o>15&&(this.strikes=0),this.reverseT>0)return this.reverseT-=t,n.input={throttle:0,brake:1,steer:this.revSteer,handbrake:!1,nitro:!1},n.input;if(e&&e.racing&&o<1.5?this.stuckT+=t:this.stuckT=0,this.stuckT>Qe.stuckTime)if(this.stuckT=0,this.strikes<2)this.reverseT=1.3,this.revSteer=Math.sign(n.steer||1),this.strikes++;else{let b=s.lineAt(n.s,{});n.place(b,6),this.strikes=0}let l=qt(Qe.lookNear+o*Qe.lookSpeed*this.lookBias,Qe.lookNear,Qe.lookFar),c=this.lineOffset;if(e)for(let b of e.cars){if(b===n)continue;let M=b.s-n.s;if(M>r/2&&(M-=r),M<-r/2&&(M+=r),M<=0||M>Qe.avoidDist)continue;let I=b.lat-n.lat;Math.abs(I)<2.4&&(c+=(I>=0?-1:1)*Qe.avoidSide*(1-M/Qe.avoidDist))}c=qt(c,-(s.halfWidth-1.7),s.halfWidth-1.7);let u=s.lineAt(n.s+l,hx),h=u.idx,d=u.x+s.rx[h]*c,f=u.z+s.rz[h]*c,m=Math.atan2(d-n.x,f-n.z),x=qn(m-n.yaw),g=qt(x*Qe.steerGain,-1,1),E=s.speedAt(n.s+Math.max(l,12))*a-o,v,_;if(E>1.5?(v=1,_=0):E<-2?(v=0,_=qt(-E/6,.25,1)):(v=qt(.55+E*.4,0,1),_=0),o<4&&(v=1,_=0),e&&v>0)for(let b of e.cars){if(b===n)continue;let M=b.s-n.s;if(M>r/2&&(M-=r),M<-r/2&&(M+=r),M>0&&M<Qe.liftDist&&Math.abs(b.lat-n.lat)<2.2&&b.vF<n.vF+2){v=Math.min(v,.45),n.vF-b.vF>6&&(_=Math.max(_,.3));break}}let A=n.nitro>.45&&o>45&&s.speedAt(n.s+100)>de.vMax*.97;return n.input={throttle:v,brake:_,steer:g,handbrake:!1,nitro:A},n.input}};var ux=[[-2.3,.86,.36,.86],[-2.18,.94,.3,.94],[-1.75,.96,.26,1],[-.9,.9,.25,.97],[.2,.9,.24,.92],[1.1,.94,.25,.9],[1.8,.92,.3,.84],[2.15,.8,.36,.7],[2.32,.5,.42,.58]],dx=[[-1.7,.58,.93,.96],[-1.3,.64,.94,1.1],[-.75,.67,.95,1.25],[-.1,.66,.93,1.27],[.55,.62,.9,1.13],[1.05,.54,.84,.92]],fx=[[-1.15,.61,1.02,1.11],[-.75,.655,1.16,1.262],[-.1,.645,1.18,1.282],[.45,.6,1.05,1.15]],nu=1.42,iu=-1.45,su=.87,fa=de.wheelR,ru=.395,au=.5,ou=.76,cu=.24,da=null;function px(){if(da)return da;let i=(u,h)=>la(u.map(([d,f,m,x])=>({z:d,pts:oa(f,m,x,h)}))),t=i(ux,11),e=i(dx,9),n=i(fx,7),s=new Gn;s.absarc(0,0,au,0,Math.PI,!1),s.lineTo(-ru,0),s.absarc(0,0,ru,Math.PI,0,!0),s.lineTo(au,0);let r=new ci(s,{depth:cu,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2,curveSegments:20});r.rotateY(Math.PI/2);let a=new ae(fa,fa,.25,32);a.rotateZ(-Math.PI/2);let o=new ae(.215,.215,.262,24);o.rotateZ(-Math.PI/2);let l=new ae(.185,.185,.06,20);l.rotateZ(-Math.PI/2);let c=(u,h,d)=>new te(u,h,d);return da={bodyGeo:t,cabinGeo:e,roofGeo:n,archGeo:r,tireGeo:a,rimGeo:o,discGeo:l,tireMat:new Ht({color:723724,roughness:.92,metalness:0}),rimSide:new Ht({color:13224913,metalness:1,roughness:.22}),rimFace:new Ht({map:aa(),alphaTest:.5,metalness:.9,roughness:.3,side:Pe}),discMat:new Ht({color:3815998,metalness:.8,roughness:.45}),glassMat:new Je({color:793122,metalness:.2,roughness:.05,transparent:!0,opacity:.72,envMapIntensity:1.6,depthWrite:!1}),trimMat:new Ht({color:855568,roughness:.55,metalness:.3}),chromeMat:new Ht({color:14935530,metalness:1,roughness:.18}),headMat:new Ht({color:14278115,emissive:new zt(1,.95,.85),emissiveIntensity:2.4,roughness:.15}),caliperMat:new Ht({color:14266906,roughness:.4,metalness:.4}),flameMat:new Ht({color:0,emissive:new zt(.35,.72,1),emissiveIntensity:6,transparent:!0,opacity:.85,depthWrite:!1,blending:ri}),splitter:c(1.74,.05,.34),diffuser:c(1.62,.14,.3),skirt:c(.08,.1,2.6),mirror:c(.2,.09,.11),stalk:c(.12,.03,.04),wing:c(1.5,.035,.36),strut:c(.05,.24,.16),headlight:c(.46,.075,.1),grille:c(.92,.15,.06),exhaust:new ae(.05,.055,.2,12).rotateX(Math.PI/2),flame:new Vn(.1,.7,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.35),tail:c(1.56,.07,.06),disc:l,tire:a,rim:o,arch:r},da}function hu(i){let t=px(),e=new ne,n=new ne;e.add(n);let s=new Je({color:i,metalness:.65,roughness:.32,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.25}),r=(u,h,d,f,m,x=n)=>{let g=new Ft(u,h);return g.position.set(d,f,m),g.castShadow=!0,g.receiveShadow=!1,x.add(g),g};r(t.bodyGeo,s,0,0,0);let a=r(t.cabinGeo,t.glassMat,0,0,0);a.castShadow=!1,r(t.roofGeo,s,0,0,0);for(let u of[nu,iu])for(let h of[-1,1])r(t.archGeo,s,h>0?ou:-(ou+cu),fa,u);r(t.splitter,t.trimMat,0,.255,2.22),r(t.diffuser,t.trimMat,0,.33,-2.24),r(t.grille,t.trimMat,0,.45,2.33);for(let u of[-1,1])r(t.skirt,t.trimMat,u*.9,.25,.1),r(t.mirror,t.trimMat,u*.98,.99,.72),r(t.stalk,t.trimMat,u*.9,.95,.72),r(t.headlight,t.headMat,u*.47,.6,2.14).rotation.x=-.35,r(t.exhaust,t.chromeMat,u*.3,.37,-2.34),r(t.strut,t.trimMat,u*.55,.95,-2.05);r(t.wing,t.trimMat,0,1.08,-2.08).rotation.x=.12;let o=new Ht({color:5900814,emissive:new zt(1,.05,.03),emissiveIntensity:1.3,roughness:.3});r(t.tail,o,0,.8,-2.32);let l=[];for(let u of[-1,1]){let h=r(t.flame,t.flameMat,u*.3,.37,-2.4);h.castShadow=!1,h.scale.setScalar(.001),l.push(h)}let c=[];for(let[u,h]of[[nu,!0],[iu,!1]])for(let d of[-1,1]){let f=new ne;f.position.set(d*su,fa,u);let m=new ne;f.add(m);let x=new Ft(t.tire,t.tireMat);x.castShadow=!0,m.add(x);let g=new Ft(t.rim,[t.rimSide,t.rimFace,t.rimFace]);m.add(g);let p=new Ft(t.disc,t.discMat);p.position.x=-d*.02,m.add(p);let E=new Ft(new te(.05,.14,.1),t.caliperMat);E.position.set(-d*.03,.1,-.1),f.add(E),n.add(f),c.push({pivot:f,spin:m,front:h,x:d*su,z:u})}return{root:e,body:n,wheels:c,flames:l,tailMat:o,paint:s}}function Xs(i,t,e,n){i.root.position.set(t.x,t.y,t.z),i.root.rotation.y=t.yaw;let s=Zl(-t.accelSmoothed*.006,-.05,.06),r=Zl(t.yawRateSmoothed*t.vF*.0035,-.07,.07);i.body.rotation.x=lu(i.body.rotation.x,s,6,e),i.body.rotation.z=lu(i.body.rotation.z,r,6,e);let a=(t.onCurb?.02:t.onRoad?0:.012)*Zl(Math.abs(t.vF)/30,0,1);i.body.position.y=a*Math.sin(n*55+t.x);for(let o of i.wheels)o.front&&(o.pivot.rotation.y=t.steer*.9),o.spin.rotation.x=t.wheelAngle;if(i.tailMat&&(i.tailMat.emissiveIntensity=t.braking?5.5:t.boosting?2.4:1.3),i.flames&&i.flames.length){let o=t.boosting?.75+Math.random()*.5:.001;for(let l of i.flames)l.scale.set(o,o,o*(.8+Math.random()*.6))}}function Zl(i,t,e){return i<t?t:i>e?e:i}function lu(i,t,e,n){return i+(t-i)*(1-Math.exp(-e*n))}var ct=Hs,pu="#9ed8a4";var mu="#e3866a",mx="#d0785e",uu="#f08fb4",gu="#f2d21a",Kl="#f6f6f2",du="rgba(24,24,26,0.78)",xu=ct.clearance+ct.hullH,qs=xu+ct.deckT,Ys=ct.wheelR+ct.bandT,fu=ct.outerR+.004;function Li(i,t,e,n,s,r,a,o){let l=new Path2D;l.moveTo(0,-s),l.bezierCurveTo(n,-s*.45,n,s*.45,0,s),l.bezierCurveTo(-n,s*.45,-n,-s*.45,0,-s),i.save(),i.translate(t,e),i.rotate(r),i.clip(l),i.strokeStyle=du,i.lineWidth=o,i.lineCap="round";let c=Math.round(18+n*s*400);for(let u=0;u<c;u++){i.beginPath();let h=(a()*2-1)*n,d=(a()*2-1)*s;i.moveTo(h,d);for(let f=0;f<5;f++)h+=(a()*2-1)*n*.7,d+=(a()*2-1)*s*.7,i.lineTo(h,d);i.stroke()}i.restore(),i.save(),i.translate(t,e),i.rotate(r),i.strokeStyle=du,i.lineWidth=o*1.2,i.stroke(l),i.restore()}function ma(i,t,e,n){i.beginPath();for(let s=0;s<6;s++){let r=s/6*_e+Math.PI/6,a=t+Math.cos(r)*n,o=e+Math.sin(r)*n;s===0?i.moveTo(a,o):i.lineTo(a,o)}i.closePath()}function _u(i,t,e,n){i.fillStyle=pu,i.fillRect(-t,-e,2*t,2*e);for(let s=0;s<2600;s++){let r=(n()*2-1)*t,a=(n()*2-1)*e;i.fillStyle=n()<.5?"rgba(255,255,255,0.10)":"rgba(70,120,80,0.08)",i.fillRect(r,a,.012,.012)}}function gx(i){let e=1024/ct.deckW,n=Math.round(e*ct.deckL),s=we(1024,n),r=s.getContext("2d");r.setTransform(e,0,0,e,1024/2,n/2);let a=ct.deckW/2,o=ct.deckL/2;_u(r,a,o,i);let l=(h,d,f)=>{r.strokeStyle=Kl,r.lineWidth=.022,ma(r,h,d,f),r.stroke(),r.lineWidth=.012,ma(r,h,d,f-.05),r.stroke()};l(0,-o+.02,.34),l(-a+.06,-o+.16,.24),l(a-.06,-o+.16,.24),l(-a+.04,.22,.22),l(a-.04,.22,.22);let c=(h,d,f)=>{r.beginPath(),r.moveTo(h-f,d-f*.8),r.lineTo(h,d+f*.5),r.lineTo(h+f,d-f*.8),r.lineTo(h+f*.62,d-f*.8),r.lineTo(h,d+f*.02),r.lineTo(h-f*.62,d-f*.8),r.closePath(),r.fillStyle=mu,r.fill(),r.strokeStyle=Kl,r.lineWidth=.016,r.stroke()};c(-.18,.3,.13),c(-.18,.44,.13);let u=(h,d)=>{r.beginPath(),r.arc(h,d,.115,0,_e),r.fillStyle="#fbe9ef",r.fill(),r.beginPath(),r.arc(h,d,.095,0,_e),r.strokeStyle=uu,r.lineWidth=.028,r.stroke(),r.strokeStyle=uu,r.lineWidth=.012;for(let f=0;f<12;f++){let m=f/12*_e;r.beginPath(),r.moveTo(h+Math.cos(m)*.04,d+Math.sin(m)*.04),r.lineTo(h+Math.cos(m)*.072,d+Math.sin(m)*.072),r.stroke()}r.beginPath(),r.arc(h,d,.032,0,_e),r.fillStyle=gu,r.fill(),r.strokeStyle="#d9a400",r.lineWidth=.008,r.stroke()};return u(-a+.2,o-.16),u(a-.2,o-.16),r.save(),r.translate(-a+.17,o-.5),r.rotate(Math.PI-.15),r.scale(.001,.001),r.fillStyle="#e0704a",r.font='italic 700 170px "Helvetica Neue", "PingFang SC", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("12",0,0),r.restore(),Li(r,-.42,.36,.26,.11,.25,i,.004),Li(r,-.22,.2,.14,.09,-.3,i,.004),Li(r,.5,-.22,.16,.1,-.4,i,.004),Li(r,-.5,-.24,.15,.1,.5,i,.004),Li(r,.46,.2,.12,.08,.2,i,.004),s}function xx(i){let e=2048/ct.hullW,n=Math.round(e*ct.hullH),s=we(2048,n),r=s.getContext("2d");r.setTransform(e,0,0,-e,2048/2,n);let a=ct.hullW/2,o=ct.hullH;_u(r,a,o*.5+.02,i),r.translate(0,o*.5),r.strokeStyle=Kl,r.lineWidth=.022;for(let l=0;l<3;l++){let c=-a+.1+l*.075;r.beginPath(),r.moveTo(c,-o*.42),r.lineTo(c+.075,o*.42),r.stroke()}for(let l=0;l<3;l++){let c=-.055+l*.055;r.beginPath(),r.moveTo(a-.36,c),r.lineTo(a-.08,c),r.stroke()}r.lineWidth=.014,r.beginPath(),r.arc(0,.01,.085,0,_e),r.stroke(),ma(r,0,.01,.062),r.stroke(),ma(r,0,.01,.034),r.stroke();for(let l of[-1,1]){for(let c=0;c<4;c++){let u=.3+c*.11,h=.1+c*.018;r.beginPath(),r.moveTo(l*.08,.01+c*.008),r.bezierCurveTo(l*u*.45,h*1.1,l*u*.8,h*.9,l*u,.01+c*.012),r.stroke()}for(let c=0;c<4;c++){let u=l*(.12+c*.1);r.beginPath(),r.arc(u+l*.05,-.07,.05,Math.PI,0,l<0),r.stroke()}}return r.beginPath(),r.moveTo(-.4,-.03),r.lineTo(.4,-.03),r.lineTo(.33,-o*.5),r.lineTo(-.33,-o*.5),r.closePath(),r.fillStyle=mx,r.fill(),s}function _x(i,t,e){let s=Math.round(512*(e/t)),r=we(512,s),a=r.getContext("2d"),o=512/t;a.setTransform(o,0,0,-o,512/2,s/2),a.fillStyle="#9c6b4a",a.fillRect(-t,-e,2*t,2*e);for(let l=0;l<1800;l++){let c=(i()*2-1)*t*.5,u=(i()*2-1)*e*.5;a.strokeStyle=i()<.5?"rgba(60,35,20,0.18)":"rgba(255,230,200,0.14)",a.lineWidth=.004,a.beginPath(),a.moveTo(c,u),a.lineTo(c+(i()-.5)*.05,u+(i()-.5)*.012),a.stroke()}return Li(a,(i()-.5)*t*.3,(i()-.5)*e*.2,t*.22,e*.3,(i()-.5)*.8,i,.005),i()<.7&&Li(a,(i()-.5)*t*.5,(i()-.5)*e*.4,t*.12,e*.14,(i()-.5)*1.2,i,.004),r}var pa=null;function vx(){if(pa)return pa;let i=un(20241129),t=8,e=Te(gx(i),{srgb:!0,aniso:t,clampU:!0}),n=xx(i),s=Te(n,{srgb:!0,aniso:t,clampU:!0}),r=s.clone();r.repeat.x=-1,r.offset.x=1,r.needsUpdate=!0;let a=ct.turretW,o=ct.turretD,l=ct.turretH,c=ct.wall,u=(C,U)=>Te(_x(i,C,U),{srgb:!0,aniso:t,clampU:!0}),h=C=>new Ht(C),d=h({color:10251082,roughness:.95}),f=h({color:14256746,roughness:.9}),m=h({color:16053487,roughness:.72}),x=h({color:new zt(pu),roughness:.75}),g=(C,U)=>h({map:u(C,U),roughness:.95}),p=(C,U,N,F)=>{let Z=[d,d,m,d,d,d];return Z[F]=g(F<2?N:C,U),Z[F===0?1:F===1?0:F===4?5:4]=f,Z},E=(C,U)=>new ae(C,C,U,32).rotateZ(-Math.PI/2),v=C=>new ae(.075,.075,C+.014,20).rotateZ(-Math.PI/2),_=new ae(.022,.022,.3,10).rotateZ(-Math.PI/2),A=C=>{let U=new Gn,N=ct.wheelZ;U.absarc(-N,0,C+ct.bandT,Math.PI/2,3*Math.PI/2,!1),U.lineTo(N,-(C+ct.bandT)),U.absarc(N,0,C+ct.bandT,-Math.PI/2,Math.PI/2,!1),U.lineTo(-N,C+ct.bandT);let F=new hs;return F.absarc(-N,0,C+.004,Math.PI/2,3*Math.PI/2,!1),F.lineTo(N,-(C+.004)),F.absarc(N,0,C+.004,-Math.PI/2,Math.PI/2,!1),F.lineTo(-N,C+.004),U.holes.push(F),U},b=new ci(A(ct.wheelR),{depth:ct.bandW,bevelEnabled:!1,curveSegments:24});b.rotateY(Math.PI/2);let M=new ae(ct.swabR,ct.swabR,ct.swabLen,8);M.translate(0,ct.swabLen/2,0);let I=new Tn(ct.headR,12,10);I.scale(1,1.35,1),I.translate(0,ct.swabLen,0);let S=new Tn(1,8,6),y=tn("XJSCF",{w:256,h:64,bg:"#151517",fg:"#d8d8d8",accent:"#151517",font:700});return pa={hull:new te(ct.hullW,ct.hullH,ct.hullL),hullMats:[h({map:r,roughness:.75}),h({map:s,roughness:.75}),x,m,x,x],deck:new te(ct.deckW,ct.deckT,ct.deckL),deckMats:[m,m,h({map:e,roughness:.72}),x,m,m],turret:{front:new te(a,l,c),frontMats:p(a,l,c,4),rear:new te(a,l,c),rearMats:p(a,l,c,5),left:new te(c,l,o-2*c),leftMats:p(c,l,o-2*c,0),right:new te(c,l,o-2*c),rightMats:p(c,l,o-2*c,1),floor:new te(a-2*c,.012,o-2*c)},kraft:d,salmon:f,foamWhite:m,foamGreen:x,barrel:new ae(ct.barrelR,ct.barrelR,ct.barrelLen,14).rotateX(Math.PI/2-ct.barrelPitch),barrelMat:new Je({color:15331312,roughness:.22,transparent:!0,opacity:.74,clearcoat:.6,depthWrite:!1}),wheel:E(ct.wheelR,ct.wheelW),outerWheel:E(ct.outerR,ct.outerW),hub:v(ct.wheelW),outerHub:v(ct.outerW),hole:_,wheelMat:new Je({color:16185592,roughness:.28,transparent:!0,opacity:.86,clearcoat:.8}),hubMat:h({color:16777215,roughness:.4}),holeMat:h({color:10134435,roughness:.5}),band:b,bandMat:h({color:new zt(gu),roughness:.55}),axle:new ae(ct.axleR,ct.axleR,2.62,10).rotateZ(-Math.PI/2),stub:new ae(.018,.018,.5,8).rotateZ(-Math.PI/2),axleGreen:h({color:5816426,roughness:.35}),axleMetal:h({color:13225682,metalness:1,roughness:.3}),block:new te(ct.blockW,ct.blockH,ct.blockL),blockMat:h({color:new zt(mu),roughness:.8}),corner:new te(.24,.24,.22),cornerMat:h({color:14188639,roughness:.85}),battery:new te(.8,.2,.42),batteryMats:(()=>{let C=h({color:1776414,roughness:.45}),U=h({map:y,roughness:.5});return[C,C,C,C,U,C]})(),yellow:new te(.46,.34,.3),yellowMat:h({color:15775770,roughness:.9}),stick:M,head:I,stickMat:h({color:15789024,roughness:.6}),cottonMat:h({color:16513781,roughness:1}),glue:S,glueMat:new Je({color:16184816,roughness:.32,clearcoat:.6})},pa}function vu(){let i=vx(),t=new ne,e=new ne;t.add(e);let n=(b,M,I,S,y,C=e)=>{let U=new Ft(b,M);return U.position.set(I,S,y),U.castShadow=!0,U.receiveShadow=!0,C.add(U),U};n(i.hull,i.hullMats,0,ct.clearance+ct.hullH/2,0),n(i.deck,i.deckMats,0,xu+ct.deckT/2,0),n(i.battery,i.batteryMats,0,ct.clearance-.1,.22),n(i.yellow,i.yellowMat,0,.19,-.22);let s=new Fe(i.corner,i.cornerMat,4);{let b=new jt,M=0;for(let I of[-1,1])for(let S of[-1,1])b.makeTranslation(I*.96,ct.clearance-.12,S*ct.outerZ),s.setMatrixAt(M++,b)}s.castShadow=!0,e.add(s),n(i.axle,i.axleGreen,0,Ys,ct.wheelZ),n(i.axle,i.axleMetal,0,Ys,-ct.wheelZ);for(let b of[-1,1])for(let M of[-1,1])n(i.stub,i.axleMetal,b*.95,fu,M*ct.outerZ);let r=new Fe(i.block,i.blockMat,6);{let b=new jt,M=0;for(let I of[-1,1])for(let S of ct.blockZ)b.makeTranslation(I*ct.blockX,qs+ct.blockH/2,S),r.setMatrixAt(M++,b)}r.castShadow=!0,r.receiveShadow=!0,e.add(r);let a=ct.turretZ,o=ct.turretW,l=ct.turretD,c=ct.turretH,u=ct.wall,h=qs+c/2;n(i.turret.front,i.turret.frontMats,0,h,a+l/2-u/2),n(i.turret.rear,i.turret.rearMats,0,h,a-l/2+u/2),n(i.turret.left,i.turret.leftMats,o/2-u/2,h,a),n(i.turret.right,i.turret.rightMats,-o/2+u/2,h,a),n(i.turret.floor,i.salmon,0,qs+.008,a);let d=34,f=new Fe(i.glue,i.glueMat,d);{let b=un(77),M=new jt,I=new De,S=new Xe,y=new D,C=0,U=(N,F,Z=1)=>{if(C>=d||b()<.12)return;let z=(.012+b()*.016)*Z;S.set(b()*1.2,b()*3,b()*1.2),I.setFromEuler(S),y.set(z*(.8+b()*.8),z*.55,z*(.8+b()*.8)),M.compose(new D(N+(b()-.5)*.02,qs+c-.004,F+(b()-.5)*.02),I,y),f.setMatrixAt(C++,M)};for(let N=0;N<8;N++){let F=(N/7-.5)*(o-.06);U(F,a+l/2-.01,1),U(F,a-l/2+.01,1)}for(let N=0;N<8;N++){let F=(N/7-.5)*(l-.06);U(o/2-.01,a+F,1),U(-o/2+.01,a+F,1)}for(let N of[-1,1])for(let F of[-1,1])U(N*(o/2-.015),a+F*(l/2-.015),1.6);f.count=C}f.castShadow=!0,e.add(f);let m=ct.barrelPitch,x=new D(0,Math.sin(m),Math.cos(m)),p=new D(...ct.barrelTip).clone().addScaledVector(x,-ct.barrelLen/2),E=n(i.barrel,i.barrelMat,p.x,p.y,p.z);E.castShadow=!1;let v=new Fe(i.stick,i.stickMat,6),_=new Fe(i.head,i.cottonMat,6);{let b=un(99),M=new jt,I=new De,S=new Xe,y=new D(1,1,1);[[o/2-.045,a+l/2-.045,1],[-o/2+.045,a+l/2-.045,1],[o/2-.045,a-l/2+.045,1],[-o/2+.045,a-l/2+.045,1],[o/2-.015,a-l/2+.12,1.15],[o/2-.11,a-l/2+.015,1.1]].forEach(([U,N,F],Z)=>{let z=Z>=4;S.set((b()-.5)*.14+(z?.3:0),b()*6,(z?.4:0)+(b()-.5)*.14),I.setFromEuler(S),y.set(1,F,1),M.compose(new D(U,qs+c-(z?.2:.15),N),I,y),v.setMatrixAt(Z,M),_.setMatrixAt(Z,M)})}v.castShadow=!0,_.castShadow=!0,e.add(v,_);let A=[];for(let[b,M,I]of[[1,ct.wheelZ,"in"],[-1,ct.wheelZ,"in"],[1,-ct.wheelZ,"in"],[-1,-ct.wheelZ,"in"],[1,ct.outerZ,"out"],[-1,ct.outerZ,"out"],[1,-ct.outerZ,"out"],[-1,-ct.outerZ,"out"]]){let S=I==="in",y=new ne;y.position.set(b*(S?ct.wheelX:ct.outerX),S?Ys:fu,M);let C=new ne;y.add(C);let U=new Ft(S?i.wheel:i.outerWheel,i.wheelMat);U.castShadow=!0,C.add(U);let N=new Ft(S?i.hub:i.outerHub,i.hubMat);C.add(N);let F=new Ft(i.hole,i.holeMat);C.add(F),e.add(y),A.push({pivot:y,spin:C,front:!1,x:y.position.x,z:M})}return n(i.band,i.bandMat,ct.wheelX+ct.wheelW/2-ct.bandW/2,Ys,0),n(i.band,i.bandMat,-(ct.wheelX+ct.wheelW/2+ct.bandW/2),Ys,0),{root:t,body:e,wheels:A,flames:[],tailMat:null,paint:null,kind:"toy"}}function he(i,t,e,n=8){let s=new D(...i),r=new D(...t),a=r.clone().sub(s),o=a.length(),l=new ae(e,e,o,n);return l.applyQuaternion(new De().setFromUnitVectors(new D(0,1,0),a.normalize())),l.translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),l}function yx(i,t,e=16){let n=[new ae(i-.035,i-.035,t,28).rotateZ(-Math.PI/2)];for(let s=0;s<e;s++){let r=new te(t*.96,.08,.11);r.translate(0,i-.02,0),r.rotateX(s/e*_e),n.push(r)}return on(n)}function Mx(i){let e=we(256,256),n=e.getContext("2d");return n.clearRect(0,0,256,256),n.beginPath(),n.arc(256/2,256/2,256*.48,0,_e),n.fillStyle="#f6f4ee",n.fill(),n.save(),n.beginPath(),n.arc(256/2,256/2,256*.48,0,_e),n.clip(),n.fillStyle="#e0202f",n.fillRect(0,256*.78,256,256*.1),n.fillRect(0,256*.12,256,256*.05),n.restore(),n.lineWidth=6,n.strokeStyle="#15151a",n.beginPath(),n.arc(256/2,256/2,256*.46,0,_e),n.stroke(),n.fillStyle="#15151a",n.font='italic 900 150px "Helvetica Neue", "PingFang SC", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),256/2,256/2+6),Te(e,{srgb:!0,aniso:8,clampU:!0})}var ga=null;function Jl(){if(ga)return ga;let i=r=>new Ht(r),t=(r,a)=>({tire:yx(r,a),rim:new ae(r*.56,r*.56,a+.02,20).rotateZ(-Math.PI/2),disc:new ae(r*.36,r*.36,.05,16).rotateZ(-Math.PI/2)}),e=aa(),n=i({color:2763824,metalness:.9,roughness:.35}),s=i({map:e,alphaTest:.5,metalness:.8,roughness:.35,side:Pe,color:13224913});return ga={tireMat:i({color:789517,roughness:.95}),rimMats:[n,s,s],discMat:i({color:4868686,metalness:.8,roughness:.45}),glassMat:new Je({color:924192,metalness:.2,roughness:.06,transparent:!0,opacity:.7,envMapIntensity:1.5,depthWrite:!1}),trimMat:i({color:1184534,roughness:.7,metalness:.1}),rubberMat:i({color:657931,roughness:.95}),steelMat:i({color:12172739,metalness:1,roughness:.3}),darkSteelMat:i({color:3816770,metalness:.9,roughness:.4}),springMat:i({color:16742938,roughness:.4,metalness:.3}),seatMat:i({color:1776414,roughness:.9}),headMat:new Ht({color:14738664,emissive:new zt(1,.97,.9),emissiveIntensity:3.2,roughness:.15}),lightBarMat:new Ht({color:14672872,emissive:new zt(.9,.95,1),emissiveIntensity:4.5,roughness:.15}),flameMat:new Ht({color:0,emissive:new zt(.35,.72,1),emissiveIntensity:6,transparent:!0,opacity:.85,depthWrite:!1,blending:ri}),flame:new Vn(.09,.6,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.3),roundel:r=>i({map:Mx(r),transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),wheel:t,suv:{wheel:t(.42,.34)},buggy:{wheel:t(.45,.4)},dakar:{wheel:t(.45,.36)}},ga}function Ql(i,t,e,n,s,r,a,o){let l=[];for(let[c,u]of[[r,!0],[a,!1]])for(let h of[-1,1]){let d=new ne;d.position.set(h*s,n,c);let f=new ne;d.add(f);let m=new Ft(e.tire,i.tireMat);m.castShadow=!0,f.add(m),f.add(new Ft(e.rim,i.rimMats)),f.add(new Ft(e.disc,i.discMat)),t.add(d),l.push({pivot:d,spin:f,front:u,x:d.position.x,z:c})}return l}function yu(i,t,e){let n=new Gn;n.absarc(0,0,i,0,Math.PI,!1),n.lineTo(-t,0),n.absarc(0,0,t,Math.PI,0,!0),n.lineTo(i,0);let s=new ci(n,{depth:e,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:20});return s.rotateY(Math.PI/2),s}function Di(i,t,e){return la(i.map(([n,s,r,a])=>({z:n,pts:oa(s,r,a,t,e)})))}function Nt(i,t,e,n,s,r,a=!0){let o=new Ft(t,e);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=!0,i.add(o),o}function oe(i,t,e){return new te(i,t,e)}function Sx(i,t){let e=Jl(),n=new ne,s=new ne;n.add(s);let r=new Je({color:i,metalness:.55,roughness:.36,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.2}),a={lean:.05,nLow:5,nHigh:4},o=.42,l=.98,c=1.5,u=-1.5;Nt(s,Di([[-2.4,.9,.72,1.08],[-2.3,.99,.62,1.18],[-1.5,1,.6,1.2],[-.8,.98,.6,1.22],[.6,.98,.6,1.22],[1.5,1,.6,1.18],[2.25,.96,.64,1.1],[2.4,.86,.76,1.02]],9,a),r,0,0,0),Nt(s,Di([[-.92,.9,1.18,1.94],[-.8,.94,1.18,1.97],[.3,.94,1.18,1.97],[.7,.92,1.18,1.9],[1.1,.9,1.18,1.3]],8,{...a,lean:.08}),r,0,0,0),Nt(s,oe(1.72,.05,1.32),e.trimMat,0,1.2,-1.62,!1);let h=Nt(s,oe(1.66,.04,.74),e.glassMat,0,1.62,.91,!1);h.rotation.x=-(Math.PI/2-.72);for(let M of[-1,1])Nt(s,oe(.03,.5,.78),e.glassMat,M*.95,1.6,.42,!1).rotation.z=-M*.08,Nt(s,oe(.03,.5,.6),e.glassMat,M*.95,1.6,-.5,!1).rotation.z=-M*.08,Nt(s,oe(.03,.6,.03),e.trimMat,M*.95,1.6,-.14,!1);Nt(s,oe(1.5,.5,.03),e.glassMat,0,1.62,-.925,!1);let d=yu(.64,.53,.14);for(let M of[c,u])for(let I of[-1,1])Nt(s,d,r,I>0?1:-1.14,o,M);for(let M of[-1,1])Nt(s,oe(.14,.07,2.3),e.trimMat,M*1.06,.64,.05);let f=[];for(let M of[-1,1])f.push(he([M*.62,.72,2.44],[M*.62,1.32,2.44],.035)),f.push(he([M*.62,1.1,2.44],[M*.9,1.1,2.32],.03));f.push(he([-.66,1.3,2.44],[.66,1.3,2.44],.035)),f.push(he([-.66,.95,2.44],[.66,.95,2.44],.03)),Nt(s,on(f),e.darkSteelMat,0,0,0);let m=[];for(let M of[-1,1])m.push(he([M*.78,2.03,-.8],[M*.78,2.03,.72],.025));for(let M of[-.78,-.3,.2,.7])m.push(he([-.78,2.03,M],[.78,2.03,M],.022));for(let M of[-1,1])for(let I of[-.75,.68])m.push(he([M*.78,1.95,I],[M*.78,2.03,I],.02));Nt(s,on(m),e.darkSteelMat,0,0,0);let x=Nt(s,oe(1.42,.1,.14),[e.trimMat,e.trimMat,e.trimMat,e.trimMat,e.lightBarMat,e.trimMat],0,2.1,.72,!1);x.castShadow=!1;let g=Nt(s,e.suv.wheel.tire,e.tireMat,-.3,2.2,-.3);g.rotation.x=Math.PI/2,g.scale.setScalar(.92);let p=Nt(s,e.suv.wheel.rim,e.rimMats,-.3,2.2,-.3);p.rotation.x=Math.PI/2,p.scale.setScalar(.92),Nt(s,he([.98,1.25,1.02],[.98,2,.78],.04,8),e.trimMat,0,0,0);for(let M of[-1,1])Nt(s,oe(.2,.12,.1),e.trimMat,M*1.08,1.56,.86),Nt(s,oe(.42,.14,.06),e.headMat,M*.52,1,2.41,!1);let E=new Ht({color:5900814,emissive:new zt(1,.05,.03),emissiveIntensity:1.3,roughness:.3});for(let M of[-1,1])Nt(s,oe(.14,.42,.05),E,M*.84,1,-2.41,!1);Nt(s,new ae(.05,.05,.6,10).rotateX(Math.PI/2),e.steelMat,1,.74,-2);let v=e.roundel(t);for(let M of[-1,1])Nt(s,oe(.012,.14,2.5),new Ht({color:15921902,roughness:.5}),M*.995,1.08,-.2,!1),Nt(s,new Hn(.3,24),v,M*1.005,.98,.1,!1).rotation.y=M*Math.PI/2;let _=Nt(s,new Ne(.6,.6),v,.25,1.975,-.25,!1);_.rotation.x=-Math.PI/2,_.rotation.z=Math.PI;let A=Ql(e,s,e.suv.wheel,o,l,c,u),b=[];for(let M of[1]){let I=Nt(s,e.flame,e.flameMat,M*1,.74,-2.32,!1);I.scale.setScalar(.001),b.push(I)}return{root:n,body:s,wheels:A,flames:b,tailMat:E,paint:r,kind:"suv"}}function bx(i,t){let e=Jl(),n=new ne,s=new ne;n.add(s);let r=new Je({color:i,metalness:.5,roughness:.4,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.2}),a=.45,o=1.06,l=1.35,c=-1.35,u=[],h=.62,d=1.62;for(let b of[-1,1])u.push(he([b*.62,h,-1.9],[b*.62,h,1.9],.035)),u.push(he([b*.62,h,-.75],[b*.58,d,-.75],.035)),u.push(he([b*.62,h,.55],[b*.58,d,.55],.035)),u.push(he([b*.58,d,-.75],[b*.58,d,.55],.035)),u.push(he([b*.62,h,.55],[b*.3,h+.1,1.9],.03)),u.push(he([b*.62,h,-.75],[b*.62,h,-1.9],.035)),u.push(he([b*.58,d,.55],[b*.62,h,1.2],.025)),u.push(he([b*.58,d,-.75],[b*.62,h,-1.5],.025));for(let b of[-1.9,-.75,.55,1.9])u.push(he([-.62,h,b],[.62,h,b],.035));u.push(he([-.58,d,-.75],[.58,d,-.75],.035)),u.push(he([-.58,d,.55],[.58,d,.55],.035)),u.push(he([-.58,d,-.75],[.58,d,.55],.025)),u.push(he([.58,d,-.75],[-.58,d,.55],.025)),Nt(s,on(u),r,0,0,0),Nt(s,Di([[.55,.6,.62,.92],[1.2,.56,.62,.86],[1.9,.34,.66,.78]],7,{lean:.1,nLow:3,nHigh:2.4}),r,0,0,0),Nt(s,Di([[-2,.5,.66,.9],[-1.5,.68,.62,1.05],[-.85,.7,.62,1.08]],7,{lean:.1,nLow:3,nHigh:2.4}),r,0,0,0),Nt(s,oe(.5,.14,.5),e.seatMat,0,.78,-.2),Nt(s,oe(.5,.6,.14),e.seatMat,0,1.08,-.48),Nt(s,oe(1,.16,.22),e.trimMat,0,.95,.5);let f=Nt(s,oe(1.05,.38,.03),e.glassMat,0,1.3,.66,!1);f.rotation.x=-.4,Nt(s,oe(.8,.3,.3),e.trimMat,0,.9,-.85);let m=[],x=[];for(let b of[-1,1])for(let M of[l,c])m.push(he([b*.62,h,M+(M>0?-.5:.5)],[b*o,a,M],.03)),m.push(he([b*.62,h,M],[b*o,a,M],.028)),x.push(he([b*.6,h+.05,M+(M>0?.35:-.35)],[b*.98,a+.3,M],.045));Nt(s,on(m),e.steelMat,0,0,0),Nt(s,on(x),e.springMat,0,0,0);for(let b of[-1,1]){let M=Nt(s,new Hn(.12,18),e.headMat,b*.3,.86,1.91,!1);M.rotation.x=-.25}let g=new Ht({color:5900814,emissive:new zt(1,.05,.03),emissiveIntensity:1.3,roughness:.3});for(let b of[-1,1])Nt(s,oe(.12,.1,.04),g,b*.4,.9,-2.01,!1);Nt(s,new ae(.05,.055,.5,10).rotateX(Math.PI/2),e.steelMat,.3,1,-2.1);let p=e.roundel(t),E=Nt(s,new Ne(.5,.5),p,0,.93,1.25,!1);E.rotation.x=-Math.PI/2;for(let b of[-1,1])Nt(s,new Hn(.26,24),p,b*.705,.85,-1.45,!1).rotation.y=b*Math.PI/2;let v=Ql(e,s,e.buggy.wheel,a,o,l,c),_=[],A=Nt(s,e.flame,e.flameMat,.3,1,-2.4,!1);return A.scale.setScalar(.001),_.push(A),{root:n,body:s,wheels:v,flames:_,tailMat:g,paint:r,kind:"buggy"}}function Ex(i,t){let e=Jl(),n=new ne,s=new ne;n.add(s);let r=new Je({color:i,metalness:.6,roughness:.34,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.25}),a=.45,o=1,l=1.5,c=-1.5;Nt(s,Di([[-2.45,.9,.72,1.12],[-2.3,.98,.62,1.2],[-1.5,1,.6,1.24],[-.6,.96,.6,1.3],[.1,.96,.6,1.34],[.8,.98,.6,1.28],[1.5,1,.6,1.14],[2.2,.92,.66,.98],[2.45,.7,.82,.88]],10,{lean:.12,nLow:3.6,nHigh:2.8}),r,0,0,0),Nt(s,Di([[-.95,.78,1.22,1.32],[-.45,.82,1.26,1.7],[.25,.82,1.28,1.74],[.8,.78,1.26,1.55],[1.05,.7,1.22,1.32]],8,{lean:.1,nLow:2.6,nHigh:2.3}),e.glassMat,0,0,0).castShadow=!1,Nt(s,Di([[-.7,.76,1.62,1.72],[-.45,.8,1.76,1.86],[.25,.8,1.8,1.9],[.6,.76,1.66,1.76]],7,{lean:.08,nLow:2.2,nHigh:2}),r,0,0,0),Nt(s,oe(.5,.14,.42),e.trimMat,0,1.95,-.2),Nt(s,oe(.46,.09,.05),e.darkSteelMat,0,1.97,.02),Nt(s,oe(1.3,.09,.12),[e.trimMat,e.trimMat,e.trimMat,e.trimMat,e.lightBarMat,e.trimMat],0,1.86,.68,!1);let h=yu(.7,.56,.16);for(let _ of[l,c])for(let A of[-1,1])Nt(s,h,r,A>0?1.02:-1.18,a,_);let d=[],f=[];for(let _ of[-1,1])for(let A of[l,c])d.push(he([_*.6,a,A+(A>0?-.45:.45)],[_*o,a,A],.032)),d.push(he([_*.6,a+.05,A],[_*o,a,A],.028)),f.push(he([_*.62,a+.02,A+(A>0?.32:-.32)],[_*.95,a+.32,A],.045)),Nt(s,oe(.38,.34,.025),e.rubberMat,_*o,a-.1,A-Math.sign(A)*.52);Nt(s,on(d),e.steelMat,0,0,0),Nt(s,on(f),e.springMat,0,0,0),Nt(s,oe(1.9,.04,.46),e.trimMat,0,1.52,-2.28).rotation.x=.1;for(let _ of[-1,1])Nt(s,oe(.05,.3,.16),e.trimMat,_*.6,1.36,-2.28);Nt(s,oe(1,.06,.3),e.trimMat,0,1.37,-.5);let m=new Ht({color:5900814,emissive:new zt(1,.05,.03),emissiveIntensity:1.3,roughness:.3});for(let _ of[-1,1]){Nt(s,oe(.4,.16,.04),e.trimMat,_*.55,.98,2.45,!1);for(let A=0;A<3;A++)Nt(s,oe(.09,.09,.02),e.headMat,_*.55+(A-1)*.12,.98,2.465,!1);Nt(s,oe(.14,.4,.05),m,_*.82,1,-2.46,!1),Nt(s,oe(.3,.3,.06),e.trimMat,_*.9,1.08,-1.6)}for(let _ of[-1,1])Nt(s,new ae(.05,.05,.22,10).rotateX(Math.PI/2),e.steelMat,_*.35,.66,-2.5);let x=new Ht({color:15921902,roughness:.5}),g=e.roundel(t);for(let _ of[-1,1])Nt(s,oe(.012,.16,2.9),x,_*.985,1,-.1,!1),Nt(s,new Hn(.32,24),g,_*.995,.98,.15,!1).rotation.y=_*Math.PI/2;let p=Nt(s,new Ne(.55,.55),g,.15,1.905,-.1,!1);p.rotation.x=-Math.PI/2,p.rotation.z=Math.PI;let E=Ql(e,s,e.dakar.wheel,a,o,l,c),v=[];for(let _ of[-1,1]){let A=Nt(s,e.flame,e.flameMat,_*.35,.66,-2.62,!1);A.scale.setScalar(.001),v.push(A)}return{root:n,body:s,wheels:E,flames:v,tailMat:m,paint:r,kind:"dakar"}}function Mu(i,t,e=7){return i==="buggy"?bx(t,e):i==="dakar"?Ex(t,e):Sx(t,e)}var gs=6;function Su(i,t,e){return i==="toy"?vu():i==="suv"||i==="buggy"||i==="dakar"?Mu(i,t,e):hu(t)}var xa=class{constructor(t){this.game=t,this.track=t.track,this.cars=[],this.drivers=[],this.phase="idle",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.holdT=1,this.rubber=0,this.diff=qe.normal,this.diffKey="normal",this.events=[],this.playerProgress=0,this.wrongWay=!1,this.wwT=0,this.finishOrder=[],this.order=[],this.lastPlayerPos=0,this.gantryLights=null}playerKind(){let t=this.game.settings.car;return ye[t]?t:"sport"}setPlayerModel(t){let e=this.player;!e||!ye[t]||e.modelKind===t&&e.model||this.swapModel(e,t,Xl)}swapModel(t,e,n){t.model&&(this.game.scene.remove(t.model.root),t.model.paint&&t.model.paint.dispose&&t.model.paint.dispose(),t.model.tailMat&&t.model.tailMat.dispose&&t.model.tailMat.dispose()),t.spec=ye[e],t.modelKind=e,t.color=e==="toy"?Hs.color:n,t.model=Su(e,t.color,t.isPlayer?7:201+t.slot),this.game.scene.add(t.model.root),Xs(t.model,t,0,0)}setTrack(t){this.track=t;for(let e of this.cars)e.track=t;for(let e of this.drivers)e.track=t;for(let e=0;e<gs-1;e++){let n=this.cars[e],s=t.def.aiModels[e]||"sport";n.modelKind!==s&&this.swapModel(n,s,ql[e].color)}}build(){let t=this.track;for(let e=0;e<gs;e++){let n=e===gs-1,s=n?{name:qh,color:Xl,skill:.975}:ql[e],r=n?this.playerKind():t.def.aiModels[e]||"sport",a=new ha(t,{isPlayer:n});a.name=s.name,a.color=r==="toy"?Hs.color:s.color,a.slot=e,a.skill=s.skill,a.spec=ye[r],a.modelKind=r,a.model=Su(r,a.color,n?7:201+e),this.game.scene.add(a.model.root),this.cars.push(a),this.drivers.push(new ua(a,t,{pace:1,lineOffset:(e%2===0?-1:1)*(1.2+.6*(e*7%3/2)),lookBias:.95+.1*(e*3%3/2)}))}this.player=this.cars[gs-1]}setup(t){this.cars.length||this.build();let e=this.track;this.diffKey=t,this.diff=qe[t]||qe.normal,this.rubber=this.diff.rubber;let n=un(Date.now()>>>0||1);this.holdT=.7+n()*.8;for(let s=0;s<gs;s++){let r=this.cars[s];r.place(e.gridSlot(s),0),r.lap=0,r.cp1=!0,r.cp2=!0,r.sPrev=r.s,r.progress=r.s,r.lapTimes=[],r.lapStart=0,r.bestLap=1/0,r.finished=!1,r.finishTime=0,r.finishPos=0,r.pos=s+1,r.nitro=de.nitro.start,r.gear=1,r.rpm=de.rpmIdle,r.boosting=!1,r.slipstream=!1,r.bump=0;let a=this.drivers[s];a.pace=this.diff.speed*r.skill,a.stuckT=0,a.reverseT=0,a.strikes=0,Xs(r.model,r,0,0)}this.phase="grid",this.racing=!1,this.time=0,this.countT=0,this.lights=0,this.finishOrder=[],this.playerProgress=this.player.progress,this.wrongWay=!1,this.wwT=0,this.lastPlayerPos=gs,this.order=this.cars.slice(),this.setLights(0)}setLights(t){this.lights=t,this.gantryLights&&this.gantryLights.forEach((e,n)=>{e.emissiveIntensity=n<t?7:0})}step(t){if(this.events.length=0,this.phase==="idle")return;let e=this.game,n=this.player;if(this.phase==="grid"){this.countT+=t;let s=this.countT<.6?0:Math.min(5,Math.floor((this.countT-.6)/.7)+1);s!==this.lights&&(this.setLights(s),this.events.push({type:"light",n:s}));for(let r of this.cars){let a=r.isPlayer?e.autopilot?.3:Math.max(0,e.input.drive().throttle):.35+.3*Math.sin(this.countT*9+r.slot*2);r.updateDrivetrain(t,Math.max(0,a))}if(this.countT>=3.4+this.holdT){this.phase="racing",this.racing=!0,this.time=0,this.setLights(0),this.events.push({type:"go"});for(let r of this.cars)r.lapStart=0}return}this.time+=t;for(let s of this.cars){let r=s.isPlayer&&!s.finished&&!e.autopilot?e.testInput||e.input.drive():this.drivers[s.slot].control(t,this);s.step(t,r),s.bump=0}this.slipstreams(),this.collisions();for(let s of this.cars)this.updateProgress(s,t);this.rank(),this.playerProgress=n.progress}slipstreams(){let t=this.track.length;for(let e of this.cars)if(e.slipstream=!1,!(e.vF<25))for(let n of this.cars){if(n===e)continue;let s=n.s-e.s;if(s>t/2&&(s-=t),s<-t/2&&(s+=t),s>4&&s<24&&Math.abs(n.lat-e.lat)<2.6&&n.vF>15){e.slipstream=!0;break}}}collisions(){let t=this.cars;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let s=t[e],r=t[n],a=s.x-r.x,o=s.z-r.z;if(a*a+o*o>49)continue;let l=Math.sin(s.yaw),c=Math.cos(s.yaw),u=Math.sin(r.yaw),h=Math.cos(r.yaw);for(let d of s.spec.circles){let f=s.x+l*d.z,m=s.z+c*d.z;for(let x of r.spec.circles){let g=r.x+u*x.z,p=r.z+h*x.z,E=g-f,v=p-m,_=d.r+x.r,A=E*E+v*v;if(A>=_*_||A<1e-8)continue;let b=Math.sqrt(A);E/=b,v/=b;let M=_-b;s.x-=E*M*.5,s.z-=v*M*.5,r.x+=E*M*.5,r.z+=v*M*.5;let I=(r.vx-s.vx)*E+(r.vz-s.vz)*v;if(I<0){let S=-(1.25*I)/2;s.vx-=E*S,s.vz-=v*S,r.vx+=E*S,r.vz+=v*S;let y=-v,C=E,U=(r.vx-s.vx)*y+(r.vz-s.vz)*C;s.vx+=y*U*.1,s.vz+=C*U*.1,r.vx-=y*U*.1,r.vz-=C*U*.1;let N=-I;s.bump=Math.max(s.bump,N),r.bump=Math.max(r.bump,N),(s.isPlayer||r.isPlayer)&&this.events.push({type:"bump",strength:N,other:s.isPlayer?r:s})}}}}}updateProgress(t,e){let n=this.track.length,s=t.s,r=t.sPrev;if(r>n*.8&&s<n*.2?(!t.finished&&t.cp1&&t.cp2&&this.onLap(t),t.cp1=t.cp2=!1):r<n*.2&&s>n*.8&&(t.lap--,t.cp1=t.cp2=!0),r<n/3&&s>=n/3&&s-r<n/2&&(t.cp1=!0),r<2*n/3&&s>=2*n/3&&s-r<n/2&&(t.cp2=!0),t.sPrev=s,t.progress=t.lap*n+s,t.isPlayer&&this.racing&&!t.finished){let a=s-r;a<-.01&&a>-n/2&&t.vF>3?this.wwT+=e:this.wwT=0,this.wrongWay=this.wwT>1.2}}onLap(t){t.lap++;let e=this.time-t.lapStart;if(t.lapStart=this.time,t.lap>=2){t.lapTimes.push(e);let n=e<t.bestLap;n&&(t.bestLap=e),t.isPlayer&&t.lap<=this.track.laps&&this.events.push({type:"lap",lap:t.lap,time:e,best:n})}t.lap>this.track.laps&&(t.finished=!0,t.finishTime=this.time,t.finishPos=this.finishOrder.length+1,this.finishOrder.push(t),t.isPlayer&&(this.phase="finished",this.events.push({type:"finish",pos:t.finishPos})))}rank(){let t=this.cars.slice().sort((n,s)=>n.finished&&s.finished?n.finishTime-s.finishTime:n.finished?-1:s.finished?1:s.progress-n.progress);t.forEach((n,s)=>{n.pos=s+1}),this.order=t;let e=this.player;this.racing&&!e.finished&&this.lastPlayerPos!==e.pos&&this.events.push({type:"pos",pos:e.pos,up:e.pos<this.lastPlayerPos}),this.lastPlayerPos=e.pos}resetPlayer(){let t=this.track.worldAt(this.player.s,0,{});this.player.place(t,0)}standings(){let t=this.order.find(n=>n.finished)||null,e=this.player;return this.order.map(n=>({name:n.name,color:n.color,isPlayer:n.isPlayer,pos:n.pos,finished:n.finished,finishTime:n.finished?n.finishTime:null,gap:n.finished&&t?n.finishTime-t.finishTime:null,behind:Math.max(0,Math.round(e.progress-n.progress)),bestLap:n.bestLap,laps:n.lapTimes.length}))}};var _a=class{constructor(t){this.camera=t,this.mode="chase",this.pos=new D,this.look=new D,this.shake=0,this.fov=62,this.ready=!1}addShake(t){this.shake=Math.min(1.6,this.shake+t)}snap(t){this.ready=!1,this.shake=0,this.update(1/60,t,{})}cycle(){let t=["chase","hood","roof"];return this.mode=t[(t.indexOf(this.mode)+1)%t.length],this.ready=!1,this.mode}update(t,e,{time:n=0,menu:s=!1,orbit:r=!1}={}){let a=this.camera,o=e.spec&&e.spec.cam||ye.sport.cam,l=Math.sin(e.yaw),c=Math.cos(e.yaw),u=qt(Math.abs(e.vF)/80,0,1),h=62;if(this.shake=Math.max(0,this.shake-t*2.2),s||r){let m=n*(r?.45:.22)+.6,x=r?o.orbitR*1.15:o.orbitR,g=e.x+Math.sin(m)*x,p=e.z+Math.cos(m)*x,E=e.y+(r?o.orbitH+.3:o.orbitH),v=s?o.orbitR*.41:0,_=-Math.cos(m)*v,A=Math.sin(m)*v,b=e.x+_,M=e.y+.5,I=e.z+A;if(!this.ready)this.pos.set(g,E,p),this.look.set(b,M,I);else{let S=1-Math.exp(-4*t);this.pos.x+=(g-this.pos.x)*S,this.pos.y+=(E-this.pos.y)*S,this.pos.z+=(p-this.pos.z)*S,this.look.x+=(b-this.look.x)*S*2,this.look.y+=(M-this.look.y)*S*2,this.look.z+=(I-this.look.z)*S*2}h=48,this.ready=!0}else if(this.mode==="hood"||this.mode==="roof"){let x=this.mode==="hood"?o.hood:o.roof;this.pos.set(e.x+l*x.fwd,e.y+x.up,e.z+c*x.fwd),this.look.set(e.x+l*40,e.y+x.lookY-e.accelSmoothed*.02,e.z+c*40),h=x.fov+12*u,this.ready=!0}else{let m=o.back+u*o.backK,x=o.up+u*o.upK,g=e.x-l*m,p=e.y+x,E=e.z-c*m;if(!this.ready)this.pos.set(g,p,E);else{let M=1-Math.exp(-6.5*t);this.pos.x+=(g-this.pos.x)*M,this.pos.y+=(p-this.pos.y)*M,this.pos.z+=(E-this.pos.z)*M}let v=o.look+u*o.lookK,_=e.x+l*v,A=e.y+1,b=e.z+c*v;if(!this.ready)this.look.set(_,A,b);else{let M=1-Math.exp(-11*t);this.look.x+=(_-this.look.x)*M,this.look.y+=(A-this.look.y)*M,this.look.z+=(b-this.look.z)*M}h=62+16*u*u+(e.boosting?5:0),this.ready=!0}this.fov=sa(this.fov,h,4,t),a.fov=this.fov,a.updateProjectionMatrix(),a.position.copy(this.pos),a.up.set(0,1,0);let d=this.shake+(e.onCurb?.05:e.onGrass?.04:0)*qt(Math.abs(e.vF)/40,0,1),f=n*47;d>.001&&(a.position.x+=Math.sin(f*1.3)*d*.25,a.position.y+=Math.sin(f*1.7+1)*d*.2,a.position.z+=Math.cos(f*1.1+2)*d*.25),a.lookAt(this.look),d>.001&&(a.rotation.z+=Math.sin(f*2.3)*d*.01)}};var wx=`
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
`,Tx=`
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
`,Ax=`
  attribute float aBirth;
  uniform float uTime;
  varying float vA;
  void main() {
    vA = clamp(1.0 - (uTime - aBirth) / 22.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Rx=`
  varying float vA;
  uniform vec3 uColor;
  void main() {
    gl_FragColor = vec4(uColor, vA * 0.72);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,va=class{constructor(t,{additive:e=!1,soft:n=.1}={}){this.count=t,this.n=0;let s=o=>new Float32Array(t*o);this.x=s(1),this.y=s(1),this.z=s(1),this.vx=s(1),this.vy=s(1),this.vz=s(1),this.life=s(1),this.maxLife=s(1),this.size=s(1),this.grow=s(1),this.alpha=s(1),this.r=s(1),this.g=s(1),this.b=s(1),this.drag=s(1),this.grav=s(1);let r=new Ne(1,1);this.aSize=new li(s(1),1),this.aAlpha=new li(s(1),1),this.aColor=new li(s(3),3),r.setAttribute("aSize",this.aSize),r.setAttribute("aAlpha",this.aAlpha),r.setAttribute("aColor",this.aColor);let a=new Ue({uniforms:{uSoft:{value:n}},vertexShader:wx,fragmentShader:Tx,transparent:!0,depthWrite:!1,blending:e?ri:ni});this.mesh=new Fe(r,a,t),this.mesh.frustumCulled=!1,this.mesh.count=0,this.m4=new jt,this.mesh.instanceMatrix.setUsage(ta)}spawn(t,e,n,s,r,a,o){if(this.n>=this.count)return;let l=this.n++;this.x[l]=t,this.y[l]=e,this.z[l]=n,this.vx[l]=s,this.vy[l]=r,this.vz[l]=a,this.life[l]=0,this.maxLife[l]=o.life,this.size[l]=o.size,this.grow[l]=o.grow||0,this.alpha[l]=o.alpha,this.r[l]=o.r,this.g[l]=o.g,this.b[l]=o.b,this.drag[l]=o.drag||0,this.grav[l]=o.grav||0}update(t){let e=0;for(;e<this.n;){if(this.life[e]+=t,this.life[e]>=this.maxLife[e]){let a=--this.n;if(e!==a)for(let o of["x","y","z","vx","vy","vz","life","maxLife","size","grow","alpha","r","g","b","drag","grav"])this[o][e]=this[o][a];continue}let r=1-Math.min(1,this.drag[e]*t);this.vx[e]*=r,this.vz[e]*=r,this.vy[e]=this.vy[e]*r+this.grav[e]*t,this.x[e]+=this.vx[e]*t,this.y[e]+=this.vy[e]*t,this.z[e]+=this.vz[e]*t,this.size[e]+=this.grow[e]*t,e++}let n=this.life,s=this.maxLife;for(let r=0;r<this.n;r++){let a=n[r]/s[r];this.m4.makeTranslation(this.x[r],this.y[r],this.z[r]),this.mesh.setMatrixAt(r,this.m4),this.aSize.array[r]=this.size[r],this.aAlpha.array[r]=this.alpha[r]*(1-a)*Math.min(1,a*8),this.aColor.array[r*3]=this.r[r],this.aColor.array[r*3+1]=this.g[r],this.aColor.array[r*3+2]=this.b[r]}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.aSize.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.aColor.needsUpdate=!0}},jl=class{constructor(t=900){this.max=t,this.next=0,this.used=0;let e=new Float32Array(t*4*3),n=new Float32Array(t*4),s=new Uint32Array(t*6);for(let a=0;a<t;a++){let o=a*4,l=a*6;s[l]=o,s[l+1]=o+2,s[l+2]=o+1,s[l+3]=o,s[l+4]=o+3,s[l+5]=o+2}let r=new Ae;this.posAttr=new me(e,3).setUsage(ta),this.birthAttr=new me(n,1).setUsage(ta),r.setAttribute("position",this.posAttr),r.setAttribute("aBirth",this.birthAttr),r.setIndex(new me(s,1));for(let a=1;a<e.length;a+=3)e[a]=-1e3;this.mat=new Ue({uniforms:{uTime:{value:0},uColor:{value:new zt(.02,.02,.022)}},vertexShader:Ax,fragmentShader:Rx,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.mesh=new Ft(r,this.mat),this.mesh.frustumCulled=!1,n.fill(-1e6)}add(t,e,n,s,r,a,o){let l=n-t,c=s-e,u=Math.hypot(l,c);if(u<.05||u>4)return!1;l/=u,c/=u;let h=-c*a*.5,d=l*a*.5,f=this.next;this.next=(this.next+1)%this.max;let m=this.posAttr.array,x=this.birthAttr.array,g=f*12;m[g]=t+h,m[g+1]=r,m[g+2]=e+d,m[g+3]=t-h,m[g+4]=r,m[g+5]=e-d,m[g+6]=n+h,m[g+7]=r,m[g+8]=s+d,m[g+9]=n-h,m[g+10]=r,m[g+11]=s-d;let p=f*4;return x[p]=x[p+1]=x[p+2]=x[p+3]=o,this.posAttr.needsUpdate=!0,this.birthAttr.needsUpdate=!0,this.used=Math.min(this.max,this.used+1),this.mesh.geometry.setDrawRange(0,this.used*6),!0}},ya=class{constructor(t){this.smoke=new va(700,{soft:.05}),this.glow=new va(400,{additive:!0,soft:.35}),this.skids=new jl(900),t.add(this.skids.mesh,this.smoke.mesh,this.glow.mesh),this.last=new Map,this.sparkT=new Map}reset(){this.smoke.n=0,this.glow.n=0,this.last.clear(),this.skids.birthAttr.array.fill(-1e6),this.skids.birthAttr.needsUpdate=!0}update(t,e,n){let s=this.smoke,r=this.glow,a=this.skids;for(let o of e.cars){let l=Math.sin(o.yaw),c=Math.cos(o.yaw),u=-c,h=l,d=o.vF,f=o.slip,m=o.spec.rearWheels,x=m.z,g=m.x,p=[[o.x+l*x+u*g,o.z+c*x+h*g],[o.x+l*x-u*g,o.z+c*x-h*g]],E=this.last.get(o);E||(E=[null,null],this.last.set(o,E));let v=e.track.surface!=="asphalt",_=e.track.surface==="gravel"?[.56,.56,.54]:[.68,.54,.34];if(v&&o.onRoad){let A=Math.abs(d),b=qt((A-8)/35,0,1)*.22+qt(A/60,0,1)*.2+qt((f-2)/6,0,1)*.35;if(Math.random()<b){let M=p[Math.random()<.5?0:1];s.spawn(M[0],o.y+.15,M[1],o.vx*.6+(Math.random()-.5)*2,.7+Math.random()*1.2,o.vz*.6+(Math.random()-.5)*2,{life:1.4+Math.random()*.8,size:.6,grow:3,alpha:.24,r:_[0],g:_[1],b:_[2],drag:1.6,grav:.3})}}if(!v&&o.onRoad&&f>2.4){let A=qt((f-2.4)/6,0,1);for(let b=0;b<2;b++){let M=p[b];E[b]&&a.add(E[b][0],E[b][1],M[0],M[1],o.y+.015,.3,n),E[b]=M,Math.random()<A*.85&&s.spawn(M[0],o.y+.15,M[1],o.vx*.25+(Math.random()-.5)*1.5,.8+Math.random(),o.vz*.25+(Math.random()-.5)*1.5,{life:1.1+Math.random()*.6,size:.5,grow:2.6,alpha:.32*A+.1,r:.72,g:.72,b:.75,drag:1.5,grav:.6})}}else if(E[0]=null,E[1]=null,o.onGrass&&Math.abs(d)>5&&Math.random()<.6){let A=p[Math.random()<.5?0:1];s.spawn(A[0],o.y+.1,A[1],o.vx*.2+(Math.random()-.5)*1.5,.6+Math.random()*.8,o.vz*.2+(Math.random()-.5)*1.5,{life:.9+Math.random()*.5,size:.6,grow:2.2,alpha:.4,r:.42,g:.36,b:.22,drag:1.8,grav:.3})}if(o.wallHit>2){let A=Math.sign(o.lat),b=o.x+u*A*1,M=o.z+h*A*1,I=Math.min(40,8+o.wallHit*2);for(let S=0;S<I;S++)r.spawn(b,o.y+.5+Math.random()*.4,M,-u*A*(2+Math.random()*6)+(Math.random()-.5)*4+o.vx*.4,1+Math.random()*5,-h*A*(2+Math.random()*6)+(Math.random()-.5)*4+o.vz*.4,{life:.35+Math.random()*.4,size:.09,alpha:1,r:1,g:.62,b:.2,drag:1,grav:-12});for(let S=0;S<6;S++)s.spawn(b,o.y+.6,M,(Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2,{life:.8,size:.5,grow:2,alpha:.3,r:.6,g:.6,b:.62,drag:2,grav:.5})}if(o.wallScrape>0){let A=Math.sign(o.lat),b=o.x+u*A*1,M=o.z+h*A*1,I=this.sparkT.get(o)||0;I-=t,I<=0&&(I=.03,r.spawn(b,o.y+.55,M,-u*A*(1+Math.random()*3)+o.vx*.5,.5+Math.random()*2,-h*A*(1+Math.random()*3)+o.vz*.5,{life:.25+Math.random()*.3,size:.07,alpha:1,r:1,g:.7,b:.25,drag:1,grav:-10})),this.sparkT.set(o,I)}if(o.boosting)for(let A of o.spec.exhaust)r.spawn(o.x+l*A.z+u*A.x,o.y+A.y,o.z+c*A.z+h*A.x,-l*6+(Math.random()-.5)*1.2+o.vx,(Math.random()-.5)*1.2,-c*6+(Math.random()-.5)*1.2+o.vz,{life:.3+Math.random()*.25,size:.22,grow:.6,alpha:.9,r:.35,g:.65,b:1,drag:3,grav:.4})}s.update(t),r.update(t),a.mat.uniforms.uTime.value=n}};var Cx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Ix=`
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
    gl_FragColor = vec4(c * w, 1.0);
  }
`,Px=`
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
`,Lx=`
  uniform sampler2D tScene, tBloom;
  uniform float uSpeed, uNitro, uBloom, uTime, uExposure;
  uniform vec2 uAspect;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    vec2 d = uv - 0.5;
    vec2 da = vec2(d.x * uAspect.x, d.y);
    float r2 = dot(da, da);
    // \u5F84\u5411\u901F\u5EA6\u6A21\u7CCA\uFF1A\u8D8A\u9760\u8FB9\u8D8A\u660E\u663E
    float rad = (uSpeed * 0.012 + uNitro * 0.012) * r2;
    vec3 col = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 6; i++) {
      float t = float(i) / 5.0;
      float w = 1.0 - t * 0.55;
      col += texture2D(tScene, uv - d * rad * t).rgb * w;
      wsum += w;
    }
    col /= wsum;
    // \u8272\u5DEE
    float ca = (0.0008 + uNitro * 0.0022 + uSpeed * 0.0008) * r2;
    if (ca > 1e-6) {
      col.r = mix(col.r, texture2D(tScene, uv + d * ca).r, 0.6);
      col.b = mix(col.b, texture2D(tScene, uv - d * ca).b, 0.6);
    }
    // \u6CDB\u5149
    col += texture2D(tBloom, uv).rgb * uBloom;
    col *= uExposure;
    // \u6697\u89D2
    col *= 1.0 - 0.42 * smoothstep(0.18, 0.75, r2);
    // \u8F7B\u5FAE\u9897\u7C92
    col += (hash(uv * 1024.0 + fract(uTime) * 7.0) - 0.5) * 0.014;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Ma=class{constructor(t,e){this.renderer=t,this.enabled=!0,this.samples=0,this.type=Wn,this.w=1,this.h=1,t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float")||(this.type=_n),this.cam=new ls(-1,1,1,-1,0,1),this.scene=new oi,this.quad=new Ft(new Ne(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let s=(r,a)=>new Ue({uniforms:a,vertexShader:Cx,fragmentShader:r,depthTest:!1,depthWrite:!1});this.bright=s(Ix,{tDiffuse:{value:null},uTexel:{value:new dt},uThreshold:{value:this.type===Wn?1:.85},uKnee:{value:.5}}),this.blur=s(Px,{tDiffuse:{value:null},uDir:{value:new dt}}),this.composite=s(Lx,{tScene:{value:null},tBloom:{value:null},uSpeed:{value:0},uNitro:{value:0},uBloom:{value:.45},uTime:{value:0},uExposure:{value:1},uAspect:{value:new dt(1,1)}}),this.rtScene=null,this.setQuality(e)}_makeRTs(){this.rtScene&&(this.rtScene.dispose(),this.rtA.dispose(),this.rtB.dispose());let t=Math.max(1,Math.round(this.w)),e=Math.max(1,Math.round(this.h));this.rtScene=new an(t,e,{type:this.type,samples:this.samples,depthBuffer:!0}),this.rtA=new an(Math.max(1,t>>2),Math.max(1,e>>2),{type:this.type,depthBuffer:!1}),this.rtB=new an(Math.max(1,t>>2),Math.max(1,e>>2),{type:this.type,depthBuffer:!1}),this.composite.uniforms.uAspect.value.set(t/e,1)}setQuality(t){this.enabled=t.bloom,this.samples=t.samples,this._makeRTs()}setSize(t,e,n){this.w=Math.floor(t*n),this.h=Math.floor(e*n),this._makeRTs()}_pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.cam)}render(t,e,{speed:n=0,nitro:s=0,time:r=0,exposure:a=1}={}){let o=this.renderer;if(!this.enabled){o.setRenderTarget(null),o.render(t,e);return}let l=this.type===Wn?.4:.28;o.setRenderTarget(this.rtScene),o.render(t,e),this.info={calls:o.info.render.calls,triangles:o.info.render.triangles};let c=this.bright.uniforms;c.tDiffuse.value=this.rtScene.texture,c.uTexel.value.set(1/this.rtScene.width,1/this.rtScene.height),this._pass(this.bright,this.rtA);let u=this.blur.uniforms,h=this.rtA.width,d=this.rtA.height;for(let m=0;m<2;m++){let x=m===0?1:2;u.tDiffuse.value=this.rtA.texture,u.uDir.value.set(x/h,0),this._pass(this.blur,this.rtB),u.tDiffuse.value=this.rtB.texture,u.uDir.value.set(0,x/d),this._pass(this.blur,this.rtA)}let f=this.composite.uniforms;f.tScene.value=this.rtScene.texture,f.tBloom.value=this.rtA.texture,f.uSpeed.value=n,f.uNitro.value=s,f.uTime.value=r,f.uBloom.value=l,f.uExposure.value=a,this._pass(this.composite,null)}};var Sa=class{constructor(){this.ctx=null,this.ready=!1,this.muted=!1,this.vol={master:.8,sfx:1},this.engF=40}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=new t;this.ctx=e;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=5,n.attack.value=.003,n.release.value=.2,this.master=e.createGain(),n.connect(this.master),this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(n);let s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let o=0;o<s;o++)a[o]=Math.random()*2-1;this.noiseBuf=r,this._buildEngine(),this._buildAmbient(),this._buildNitro(),this.applyVolumes()}this.ctx.state==="suspended"&&this.ctx.resume(),this.ready=!0}_noise(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;let a=s.createBiquadFilter();a.type=t,a.frequency.value=e,a.Q.value=n;let o=s.createGain();return o.gain.value=0,r.connect(a),a.connect(o),r.start(),{src:r,f:a,g:o}}_buildEngine(){let t=this.ctx,e=t.createWaveShaper(),n=new Float32Array(1024);for(let r=0;r<1024;r++){let a=r/1023*2-1;n[r]=Math.tanh(2.6*a)}e.curve=n,this.engFilter=t.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.Q.value=.9,this.engGain=t.createGain(),this.engGain.gain.value=0,e.connect(this.engFilter),this.engFilter.connect(this.engGain),this.engGain.connect(this.sfx),this.oscs=[];for(let[r,a,o]of[["sawtooth",1,.5],["sawtooth",2.01,.3],["square",.5,.45],["sawtooth",3.02,.12]]){let l=t.createOscillator();l.type=r;let c=t.createGain();c.gain.value=o,l.connect(c),c.connect(e),l.start(),this.oscs.push({o:l,mult:a,g:c})}this.MIX_ENGINE=[.5,.3,.45,.12],this.MIX_WHIRR=[.2,.45,.05,.55],this.whine=t.createOscillator(),this.whine.type="sine",this.whineGain=t.createGain(),this.whineGain.gain.value=0,this.whine.connect(this.whineGain),this.whineGain.connect(this.sfx),this.whine.start();let s=this._noise("bandpass",900,.8);s.g.connect(this.engGain),this.intake=s}_buildAmbient(){this.tire=this._noise("bandpass",1500,3.5),this.tire.g.connect(this.sfx),this.rumble=this._noise("lowpass",170,.8),this.rumble.g.connect(this.sfx),this.wind=this._noise("lowpass",300,.5),this.wind.g.connect(this.sfx),this.scrape=this._noise("bandpass",3200,1.2),this.scrape.g.connect(this.sfx)}_buildNitro(){let t=this.ctx;this.nitro=this._noise("bandpass",600,1.4),this.nitro.g.connect(this.sfx);let e=t.createOscillator();e.type="sawtooth",e.frequency.value=70;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=400,this.nitroRumbleGain=t.createGain(),this.nitroRumbleGain.gain.value=0,e.connect(n),n.connect(this.nitroRumbleGain),this.nitroRumbleGain.connect(this.sfx),e.start(),this.nitroOsc=e}update(t){if(!this.ready)return;let e=this.ctx,n=e.currentTime,s=!!t.whirr,r=t.rpm/60*3*(s?2.2:1),a=s?this.MIX_WHIRR:this.MIX_ENGINE;this.oscs.forEach(({o:c,g:u,mult:h},d)=>{c.frequency.setTargetAtTime(r*h,n,.02),u.gain.setTargetAtTime(a[d],n,.1)}),this.whine.frequency.setTargetAtTime(r*6,n,.03),this.engFilter.frequency.setTargetAtTime((s?700:220)+t.rpm*(s?.45:.3)+t.throttle*(s?3200:2400),n,.05);let o=(.09+t.throttle*.17+t.rpm/de.rpmMax*.05)*(s?.8:1);this.engGain.gain.setTargetAtTime(o*(t.boosting?1.3:1),n,.05),this.whineGain.gain.setTargetAtTime((t.rpm/de.rpmMax)**2*(s?.09:.05),n,.05),this.intake.g.gain.setTargetAtTime(t.throttle*.12*(.4+t.rpm/de.rpmMax)*(s?.5:1),n,.05),this.tire.g.gain.setTargetAtTime(qt((t.slip-2.2)/7,0,1)*(t.onRoad?.3:0),n,.04);let l=qt(Math.abs(t.speed)/30,0,1);this.rumble.g.gain.setTargetAtTime((t.onGrass?.35:t.onCurb?.5:t.onDirt?.24:0)*l,n,.06),this.rumble.f.frequency.setTargetAtTime(t.onCurb?280:t.onDirt?110:170,n,.1),this.wind.g.gain.setTargetAtTime(qt(Math.abs(t.speed)/80,0,1)**2*.3,n,.1),this.wind.f.frequency.setTargetAtTime(250+Math.abs(t.speed)*12,n,.1),this.scrape.g.gain.setTargetAtTime((t.wallScrape||0)*.3,n,.03),this.nitro.g.gain.setTargetAtTime(t.boosting?.25:0,n,.08),this.nitro.f.frequency.setTargetAtTime(t.boosting?2600:600,n,.15),this.nitroRumbleGain.gain.setTargetAtTime(t.boosting?.18:0,n,.1),t.paused?this._duck(0):this._duck(1)}_duck(t){this._duckV!==t&&(this._duckV=t,this.sfx.gain.setTargetAtTime(t*this.vol.sfx,this.ctx.currentTime,.05))}_burst(t,e,n,s,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createBufferSource();c.buffer=this.noiseBuf;let u=o.createBiquadFilter();u.type=t,u.frequency.value=e,u.Q.value=n;let h=o.createGain();h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(s,l+.004),h.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(u),u.connect(h),h.connect(this.sfx),c.start(l),c.stop(l+r+.05)}_tone(t,e,n,s,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+r);let u=o.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(s,l+.006),u.gain.exponentialRampToValueAtTime(.001,l+r),c.connect(u),u.connect(this.sfx),c.start(l),c.stop(l+r+.05)}play(t,e=1){if(this.ready)switch(t){case"bump":this._burst("lowpass",420,.7,.5*e,.22),this._tone("sine",95,38,.5*e,.25);break;case"wall":this._burst("lowpass",600,.7,.45*e,.3),this._burst("bandpass",2600,2.5,.25*e,.35),this._tone("sine",110,40,.5*e,.3);break;case"light":this._tone("square",440,440,.1,.15);break;case"go":this._tone("square",880,880,.12,.8);break;case"lap":this._tone("sine",660,660,.18,.12),this._tone("sine",990,990,.18,.2,.13);break;case"best":this._tone("sine",660,660,.18,.12),this._tone("sine",880,880,.18,.12,.13),this._tone("sine",1320,1320,.2,.3,.26);break;case"finish":this._tone("sine",523,523,.2,.5),this._tone("sine",659,659,.2,.5),this._tone("sine",784,784,.2,.5),this._tone("sine",1046,1046,.22,.9,.3);break;case"click":this._tone("triangle",1200,900,.1,.05);break;case"nitro":this._burst("highpass",900,.8,.3,.5),this._tone("sawtooth",120,260,.08,.5);break;case"pos":this._tone("sine",520,780,.15,.18);break;default:break}}toggleMute(){return this.muted=!this.muted,this.applyVolumes(),this.muted}setVolumes(t){this.vol.master=t.master,this.vol.sfx=t.sfx,this.applyVolumes()}applyVolumes(){this.ctx&&(this.master.gain.setTargetAtTime(this.muted?0:this.vol.master,this.ctx.currentTime,.02),this.sfx.gain.setTargetAtTime(this.vol.sfx*(this._duckV??1),this.ctx.currentTime,.02))}};var bu=["menu","pause","settings","results"],ba=class{constructor(t){this.game=t,this.cache=new Map,this.text=new Map,this.announceT=0,this.toastT=0,this.standT=0,this.lightsN=-1,this._bind(),this.initMinimap(t.track),this.tach=this.$("tach"),this.tachCtx=this.tach.getContext("2d"),this.syncSettings(),this.updateBest()}syncMenu(){let t=this.game,e=be[t.settings.event]||be.circuit,n=ye[t.settings.car]?t.settings.car:ye[e.defaultCar]?e.defaultCar:"toy";this.setSeg("trackSeg",t.settings.event in be?t.settings.event:"circuit"),this.$("trackDesc").textContent=e.desc,this.setSeg("carSeg",n),this.$("carDesc").textContent=ye[n].desc,this.setSeg("diffSeg",qe[t.menuDiff]?t.menuDiff:"normal"),this.$("diffDesc").textContent=qe[t.menuDiff].desc,this.updateBest()}$(t){let e=this.cache.get(t);return e===void 0&&(e=document.getElementById(t),this.cache.set(t,e)),e}on(t,e,n){let s=this.$(t);s&&s.addEventListener(e,n)}setText(t,e){let n=String(e);if(this.text.get(t)===n)return;this.text.set(t,n);let s=this.$(t);s&&(s.textContent=n)}_seg(t,e,n,s){let r=this.$(t);r.innerHTML=e.map(a=>`<button data-k="${a}">${n[a]}</button>`).join(""),r.addEventListener("click",a=>{let o=a.target.closest("button");o&&(this.setSeg(t,o.dataset.k),s(o.dataset.k))})}setSeg(t,e){for(let n of this.$(t).children)n.classList.toggle("active",n.dataset.k===e)}_bind(){let t=this.game;this._seg("trackSeg",Object.keys(be),Object.fromEntries(Object.entries(be).map(([r,a])=>[r,a.name])),r=>{this.$("trackDesc").textContent=be[r].desc,t.setSetting("event",r),t.audio.play("click")}),this._seg("carSeg",Object.keys(ye),Object.fromEntries(Object.entries(ye).map(([r,a])=>[r,a.short||a.name])),r=>{this.$("carDesc").textContent=ye[r].desc,t.setSetting("car",r),t.audio.play("click")}),this._seg("diffSeg",Object.keys(qe),Object.fromEntries(Object.entries(qe).map(([r,a])=>[r,a.name])),r=>{t.menuDiff=r,this.$("diffDesc").textContent=qe[r].desc,this.updateBest(),t.audio.play("click")}),this.syncMenu(),this.on("btnStart","click",()=>{t.audio.unlock(),t.audio.play("click"),t.startRace(t.menuDiff)}),this.on("btnResume","click",()=>t.resume()),this.on("btnPauseSettings","click",()=>this.showOverlay("settings")),this.on("btnRestart","click",()=>t.restart()),this.on("btnToMenu","click",()=>t.toMenu()),this.on("btnMenuSettings","click",()=>this.showOverlay("settings")),this.on("btnSettingsBack","click",()=>this.showOverlay(this.settingsFrom||"menu")),this.on("btnAgain","click",()=>t.restart()),this.on("btnOverMenu","click",()=>t.toMenu());for(let r of["btnResume","btnPauseSettings","btnRestart","btnToMenu","btnMenuSettings","btnSettingsBack","btnAgain","btnOverMenu"])this.on(r,"click",()=>t.audio.play("click"));let e=this.$("setQuality");e.innerHTML=Object.entries(Pi).map(([r,a])=>`<option value="${r}">${a.name}</option>`).join(""),e.addEventListener("change",()=>{t.setSetting("quality",e.value),this.syncSettings()});let n=this.$("setCamera");n.innerHTML=Object.entries(Vs).map(([r,a])=>`<option value="${r}">${a}</option>`).join(""),n.addEventListener("change",()=>{t.setSetting("camera",n.value),this.syncSettings()});let s=(r,a,o)=>{let l=this.$(r);l.addEventListener("input",()=>{t.setSetting(a,parseFloat(l.value)),this.$(o).textContent=`${Math.round(parseFloat(l.value)*100)}%`})};s("setMaster","master","setMasterVal"),s("setSfx","sfx","setSfxVal"),this.$("setAutoQ").addEventListener("change",()=>t.setSetting("autoQuality",this.$("setAutoQ").checked))}syncSettings(){let t=this.game.settings;this.$("setQuality").value=t.quality,this.$("setCamera").value=t.camera,this.$("setMaster").value=t.master,this.$("setSfx").value=t.sfx,this.$("setMasterVal").textContent=`${Math.round(t.master*100)}%`,this.$("setSfxVal").textContent=`${Math.round(t.sfx*100)}%`,this.$("setAutoQ").checked=!!t.autoQuality}updateBest(){let t=this.game,e=t.best[`${t.event||"circuit"}:${t.menuDiff}`],n=this.$("bestRecord");if(!e){n.textContent=`${qe[t.menuDiff].name} \xB7 \u6682\u65E0\u7EAA\u5F55`;return}let s=[];e.lap&&s.push(`\u6700\u5FEB\u5708 ${Ve(e.lap)}`),e.race&&s.push(`\u6700\u4F73\u5B8C\u8D5B ${Ve(e.race)}`),e.pos&&s.push(`\u6700\u4F73\u540D\u6B21 P${e.pos}`),n.textContent=`${qe[t.menuDiff].name} \xB7 ${s.join(" \xB7 ")||"\u6682\u65E0\u7EAA\u5F55"}`}showOverlay(t){if(t==="settings"){let e=bu.find(n=>!this.$(n).classList.contains("hidden"));this.settingsFrom=e==="settings"?this.settingsFrom:e||"menu"}for(let e of bu)this.$(e).classList.toggle("hidden",e!==t);this.game.audioState&&this.game.audio.update({...this.game.audioState,paused:t==="pause"})}showHud(t){this.$("hud").classList.toggle("hidden",!t)}announce(t,e=""){let n=this.$("announce");n.textContent=t,n.className=`show ${e}`,this.announceT=2.4}toast(t){let e=this.$("toast");e.textContent=t,e.className="show",this.toastT=2.2}renderResults(t,e,n){let s=this.game,r=e.finishPos,a=r===1?"\u51A0\u519B\uFF01":r===2?"\u4E9A\u519B":r===3?"\u5B63\u519B":`\u7B2C ${r} \u540D`;this.setText("resTitle",a),this.$("resTitle").className=r<=3?"podium":"",this.setText("resSub",`${s.race.track.laps} \u5708 \xB7 ${qe[s.race.diffKey].name} \xB7 ${n?"\u65B0\u7EAA\u5F55\uFF01":""}`);let o=[["\u603B\u65F6\u95F4",Ve(e.finishTime)],["\u6700\u5FEB\u5708",Ve(e.bestLap)],["\u5E73\u5747\u5708\u901F",Ve(e.finishTime/s.race.track.laps)],["\u6700\u9AD8\u540D\u6B21",`P${this.game.raceStats.bestPos||r}`]];this.$("resStats").innerHTML=o.map(([l,c])=>`<div class="stat"><span>${l}</span><b>${c}</b></div>`).join(""),this.$("resLaps").innerHTML=e.lapTimes.map((l,c)=>`<div class="lap-row"><span>\u7B2C ${c+1} \u5708</span><b class="${l===e.bestLap?"best":""}">${Ve(l)}</b></div>`).join(""),this.$("resStandings").innerHTML=t.map(l=>{let c=l.finished?l.pos===1?Ve(l.finishTime):`+${l.gap.toFixed(2)} s`:`+${l.behind} m`;return`<div class="s-row ${l.isPlayer?"me":""}"><span class="s-pos">${l.pos}</span><i class="s-color" style="background:#${l.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${l.name}</span><span class="s-gap">${c}</span><span class="s-lap">${l.bestLap<1/0?Ve(l.bestLap):"--"}</span></div>`}).join("")}initMinimap(t){let e=this.$("minimap"),n=e.width;this.setText("lapTotal",`/ ${t.laps}`);let s=1/0,r=-1/0,a=1/0,o=-1/0;for(let v=0;v<t.N;v++)s=Math.min(s,t.px[v]),r=Math.max(r,t.px[v]),a=Math.min(a,t.pz[v]),o=Math.max(o,t.pz[v]);let l=16,c=Math.min((n-l*2)/(r-s),(n-l*2)/(o-a)),u=(n-(r-s)*c)/2,h=(n-(o-a)*c)/2;this.mm=(v,_)=>[u+(v-s)*c,h+(_-a)*c],this.mmScale=c;let d=document.createElement("canvas");d.width=n,d.height=n;let f=d.getContext("2d");f.lineJoin="round",f.lineCap="round";let m=()=>{f.beginPath();for(let v=0;v<=t.N;v+=8){let[_,A]=this.mm(t.px[v%t.N],t.pz[v%t.N]);v===0?f.moveTo(_,A):f.lineTo(_,A)}f.closePath()};f.beginPath(),f.arc(n/2,n/2,n/2-2,0,_e),f.fillStyle="rgba(8,10,14,0.55)",f.fill(),f.strokeStyle="rgba(255,255,255,0.10)",f.lineWidth=1.5,f.stroke(),m(),f.strokeStyle="rgba(255,255,255,0.22)",f.lineWidth=Math.max(4,14*c),f.stroke(),m(),f.strokeStyle="rgba(255,255,255,0.08)",f.lineWidth=1,f.stroke();let[x,g]=this.mm(t.px[0],t.pz[0]),[p,E]=this.mm(t.px[3],t.pz[3]);f.strokeStyle="#fff",f.lineWidth=2,f.beginPath(),f.moveTo(x,g),f.lineTo(p,E),f.stroke(),this.mmBg=d,this.mmCtx=e.getContext("2d")}_drawMinimap(t){let e=this.mmCtx,n=this.mmBg.width;e.clearRect(0,0,n,n),e.drawImage(this.mmBg,0,0);for(let o of t.order){if(o.isPlayer)continue;let[l,c]=this.mm(o.x,o.z);e.beginPath(),e.arc(l,c,3.4,0,_e),e.fillStyle=`#${o.color.toString(16).padStart(6,"0")}`,e.fill(),e.strokeStyle="rgba(0,0,0,0.6)",e.lineWidth=1,e.stroke()}let s=t.player,[r,a]=this.mm(s.x,s.z);e.beginPath(),e.arc(r,a,4.6,0,_e),e.fillStyle="#ff2d3f",e.fill(),e.strokeStyle="#fff",e.lineWidth=1.6,e.stroke()}_drawTach(t,e){let n=this.tachCtx,s=this.tach.width,r=s/2,a=s/2+6,o=s*.4;n.clearRect(0,0,s,s);let l=Math.PI*.75,c=Math.PI*2.25,u=m=>l+(c-l)*m;n.beginPath(),n.arc(r,a,s/2-4,0,_e),n.fillStyle="rgba(8,10,14,0.6)",n.fill(),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=1.5,n.stroke(),n.beginPath(),n.arc(r,a,o,u(7e3/de.rpmMax),c),n.strokeStyle="rgba(224,32,47,0.9)",n.lineWidth=7,n.stroke(),n.textAlign="center",n.textBaseline="middle";for(let m=0;m<=8e3;m+=500){let x=u(m/de.rpmMax),g=m%1e3===0,p=o-4,E=o-(g?16:9);n.beginPath(),n.moveTo(r+Math.cos(x)*p,a+Math.sin(x)*p),n.lineTo(r+Math.cos(x)*E,a+Math.sin(x)*E),n.strokeStyle=m>=7e3?"#e0202f":"rgba(255,255,255,0.75)",n.lineWidth=g?2.5:1.2,n.stroke(),g&&(n.fillStyle=m>=7e3?"#ff5566":"rgba(255,255,255,0.8)",n.font='600 13px "Helvetica Neue", sans-serif',n.fillText(String(m/1e3),r+Math.cos(x)*(o-28),a+Math.sin(x)*(o-28)))}let h=qt(t.rpm/de.rpmMax,0,1),d=n.createLinearGradient(r-o,a,r+o,a);d.addColorStop(0,"#f4f6f8"),d.addColorStop(.8,"#f4f6f8"),d.addColorStop(1,"#ff3347"),n.beginPath(),n.arc(r,a,o-40,l,u(h)),n.strokeStyle=d,n.lineWidth=5,n.lineCap="round",n.stroke();let f=u(h);n.beginPath(),n.moveTo(r+Math.cos(f)*18,a+Math.sin(f)*18),n.lineTo(r+Math.cos(f)*(o-34),a+Math.sin(f)*(o-34)),n.strokeStyle="#ff3347",n.lineWidth=3,n.stroke(),n.beginPath(),n.arc(r,a,6,0,_e),n.fillStyle="#ff3347",n.fill(),n.fillStyle="#fff",n.font='italic 700 52px "Helvetica Neue", sans-serif',n.fillText(String(Math.round(Math.abs(t.vF)*3.6)),r,a+50),n.fillStyle="rgba(255,255,255,0.55)",n.font='500 12px "Helvetica Neue", sans-serif',n.fillText("km/h",r,a+80),n.fillStyle=t.boosting?"#6cc8ff":"#e6e8ec",n.font='italic 800 28px "Helvetica Neue", sans-serif',n.fillText(t.vF<-.5?"R":String(t.gear),r,a+104),n.fillStyle="rgba(255,255,255,0.45)",n.font='600 10px "Helvetica Neue", sans-serif',n.fillText("GEAR",r,a+120)}update(t){let e=this.game,n=e.race,s=n.player;if(!s)return;let r=n.racing;if(this.setText("posBig",s.finished?s.finishPos:s.pos),this.setText("lapNum",Math.min(Math.max(s.lap,1),e.race.track.laps)),this.setText("lapCur",Ve(r?n.time-s.lapStart:0)),this.setText("lapLast",Ve(s.lapTimes.length?s.lapTimes[s.lapTimes.length-1]:NaN)),this.setText("lapBest",Ve(s.bestLap)),this.$("nitroBar").style.width=`${(s.nitro*100).toFixed(1)}%`,this.$("nitroBar").classList.toggle("boost",s.boosting),n.lights!==this.lightsN){this.lightsN=n.lights;let a=this.$("startLights").children;for(let o=0;o<a.length;o++)a[o].classList.toggle("on",o<n.lights);this.$("startLights").classList.toggle("hidden",n.lights===0&&r)}if(this.$("wrongWay").classList.toggle("hidden",!n.wrongWay),this.standT-=t,this.standT<=0){this.standT=.25;let a=Math.max(Math.abs(s.vF),25);this.$("standings").innerHTML=n.order.map(o=>{let l=o.isPlayer,c;if(l)c="";else if(o.finished)c="\u5B8C\u8D5B";else{let u=o.progress-s.progress;c=`${u>0?"+":"\u2212"}${(Math.abs(u)/a).toFixed(1)}`}return`<div class="s-row ${l?"me":""}"><span class="s-pos">${o.pos}</span><i class="s-color" style="background:#${o.color.toString(16).padStart(6,"0")}"></i><span class="s-name">${o.name}</span><span class="s-gap">${c}</span></div>`}).join("")}this._drawMinimap(n),this._drawTach(s,n),this.announceT>0&&(this.announceT-=t,this.announceT<=0&&(this.$("announce").className="")),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&(this.$("toast").className=""))}};var H={state:"boot",time:0,autopilot:!1,autotest:!1,headless:!1,menuDiff:"normal",eventQueue:[],stateLog:[],lastError:null};window.__game=H;var Eu=new D,wu=new D;function Tu(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function ec(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Au(i){let t=document.getElementById("error"),e=document.getElementById("errorText");e&&(e.textContent=i&&i.message?String(i.message):String(i)),t&&t.classList.remove("hidden");let n=document.getElementById("loading");n&&n.classList.add("hidden")}function ui(i){H.state=i,H.stateLog.push(i),H.stateTrace||(H.stateTrace=[]),H.stateTrace.length<40&&H.stateTrace.push([Math.round(performance.now()),i,new Error().stack.split(`
`).slice(2,5).map(t=>t.trim().replace(/^at /,"").replace(/\(.*[\\/]/,"(")).join(" <- ")])}function Dx(){let i=document.getElementById("scene"),t;try{t=new Hr({canvas:i,antialias:!0,powerPreference:"high-performance"})}catch(r){Au(r);return}if(!t.capabilities.isWebGL2){Au(new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2"));return}H.renderer=t,t.shadowMap.enabled=!0,t.shadowMap.type=Pl,t.toneMapping=Ll,t.toneMappingExposure=1,t.outputColorSpace=ze,H.settings={...Yl,...Tu(ms+":settings",{})},Pi[H.settings.quality]||(H.settings.quality="high"),H.settings.carByEvent={...Yl.carByEvent,...H.settings.carByEvent||{}},be[H.settings.event]||(H.settings.event="circuit");let e=H.settings.carByEvent[H.settings.event];H.settings.car=ye[e]?e:be[H.settings.event].defaultCar,H.best=Tu(ms+":best",{});for(let r of Object.keys(H.best))r.includes(":")||(H.best["circuit:"+r]=H.best[r],delete H.best[r]);H.q=Pi[H.settings.quality],H.exposure=1;let n=new oi;H.scene=n,H.camera=new We(62,window.innerWidth/Math.max(1,window.innerHeight),.3,9e3),Ui(H.settings.event),H.input=new ca,H.input.init(),H.audio=new Sa,H.race=new xa(H),H.race.gantryLights=H.trackMesh.startLights,H.cam=new _a(H.camera),H.fx=new ya(n),H.post=new Ma(t,H.q),H.hud=new ba(H),H.audio.setVolumes(H.settings),H.raceStats=null,ic(!1),Nx(),nc(),H.race.setup(H.menuDiff),ui("menu"),H.hud.showOverlay("menu"),H.hud.showHud(!1);let s=document.getElementById("loading");s&&s.classList.add("hidden"),window.addEventListener("error",r=>{H.lastError=r.message;let a=document.createElement("div");a.id="boot-log",a.className="hidden",a.textContent="ERROR: "+r.message,document.body.appendChild(a)}),Bx(),location.hash.startsWith("#autotest")&&setTimeout(kx,50),requestAnimationFrame(Du)}function Ui(i){let t=H,e=be[i]||be.circuit;t.trackMesh&&(t.scene.remove(t.trackMesh.group),t.trackMesh.dispose(),t.trackMesh=null),t.env&&(t.scene.remove(t.env.group),ra(t.env.group),t.env.envRT.dispose(),t.env=null),t.event=i in be?i:"circuit",t.track=new Ws(e),t.env=eu(t.track,t.renderer,t.q,Xh[e.theme]),t.scene.add(t.env.group),t.scene.environment=t.env.envRT.texture,t.scene.environmentIntensity=t.env.theme.envIntensity,t.scene.fog=new Vr(t.env.fogColor,t.env.fogDensity),t.exposure=t.env.theme.exposure,t.trackMesh=tu(t.track,t.q,t.env.terrainMat),t.scene.add(t.trackMesh.group),t.race&&(t.race.gantryLights=t.trackMesh.startLights,t.race.setTrack(t.track)),t.hud&&t.hud.initMinimap(t.track)}function Ux(i,t){let e=H;if(e.event===i&&e.track){t&&t();return}let n=document.getElementById("loading");n&&n.classList.remove("hidden"),setTimeout(()=>{try{Ui(i)}catch(s){e.lastError=s&&s.stack||String(s),console.error(s)}n&&e.state!=="boot"&&n.classList.add("hidden"),t&&t()},30)}function Nx(){window.addEventListener("resize",nc),document.addEventListener("visibilitychange",()=>{document.hidden&&(H.state==="grid"||H.state==="racing"||H.state==="finished")&&H.pause()})}function nc(){let i=window.innerWidth,t=Math.max(1,window.innerHeight);H.camera.aspect=i/t,H.camera.updateProjectionMatrix();let e=Math.min(window.devicePixelRatio||1,H.q.pixelRatio);H.renderer.setPixelRatio(e),H.renderer.setSize(i,t),H.post.setSize(i,t,e)}function ic(i=!0){H.q=Pi[H.settings.quality],H.post.setQuality(H.q),H.env.setQuality(H.q),nc(),i&&ec(ms+":settings",H.settings)}function sc(i){let t=H;t.menuDiff=qe[i]?i:"normal",t.race.setup(t.menuDiff),t.fx.reset(),t.eventQueue.length=0,t.raceStats={bestPos:6,topSpeed:0,bumps:0,wallHits:0},t.finishT=0,t.finishShown=!1,t.wasBoosting=!1,t.testInput=null,t.cam.mode=Vs[t.settings.camera]?t.settings.camera:"chase",t.cam.snap(t.race.player),ui("grid"),t.hud.showOverlay(null),t.hud.showHud(!0),document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}function Iu(){let i=H,t=i.race,e=t.player;i.finishShown=!0,ui("results");let n=`${i.event||"circuit"}:${i.menuDiff}`,s=i.best[n]||(i.best[n]={}),r=!1;(!s.lap||e.bestLap<s.lap)&&(s.lap=e.bestLap,r=!0),(!s.race||e.finishTime<s.race)&&(s.race=e.finishTime,r=!0),(!s.pos||e.finishPos<s.pos)&&(s.pos=e.finishPos,r=!0),ec(ms+":best",i.best),i.hud.renderResults(t.standings(),e,r),i.hud.showOverlay("results")}H.startRace=i=>sc(i);H.restart=()=>{H.audio.unlock(),sc(H.menuDiff)};H.toMenu=()=>{H.autopilot=!1,H.testInput=null,H.race.setup(H.menuDiff),H.fx.reset(),ui("menu"),H.hud.showHud(!1),H.hud.showOverlay("menu"),H.hud.updateBest()};H.pause=()=>{if(!["grid","racing","finished"].includes(H.state))return;H.pausedFrom=H.state,ui("paused");let i=H.race,t=i.player,e=document.getElementById("pauseInfo");e&&(e.textContent=i.racing?`\u7B2C ${Math.min(Math.max(t.lap,1),i.track.laps)} \u5708 \xB7 \u540D\u6B21 P${t.pos} \xB7 ${Ve(i.time)}`:"\u53D1\u8F66\u51C6\u5907\u4E2D"),H.hud.showOverlay("pause")};H.resume=()=>{H.state==="paused"&&(ui(H.pausedFrom||"menu"),H.hud.showOverlay(null),H.input.clear())};H.setSetting=(i,t)=>{if(H.settings[i]=t,i==="quality")ic();else if(i==="camera"&&["grid","racing","finished"].includes(H.state)&&!H.autopilot)H.cam.mode=t,H.cam.ready=!1;else if(i==="master"||i==="sfx")H.audio.setVolumes(H.settings);else if(i==="car")H.settings.car=ye[t]?t:"sport",H.settings.carByEvent[H.event||"circuit"]=H.settings.car,H.race.setPlayerModel(H.settings.car),H.state==="menu"&&H.cam.snap(H.race.player);else if(i==="event"){let e=be[t]?t:"circuit";H.settings.event=e;let n=ye[H.settings.carByEvent[e]]?H.settings.carByEvent[e]:be[e].defaultCar;H.settings.car=n,H.settings.carByEvent[e]=n,Ux(e,()=>{H.race.setPlayerModel(n),H.race.setup(H.menuDiff),H.fx.reset(),H.state==="menu"&&(H.cam.snap(H.race.player),H.hud.syncMenu())})}ec(ms+":settings",H.settings)};function Pu(i){let t=H,e=t.race,n=t.input;if(t.time+=i,n.hit("Escape")&&(t.state==="paused"?t.resume():(t.state==="grid"||t.state==="racing"||t.state==="finished")&&t.pause()),n.hit("KeyM")&&t.hud.toast(t.audio.toggleMute()?"\u5DF2\u9759\u97F3\uFF08M \u6062\u590D\uFF09":"\u58F0\u97F3\u5DF2\u5F00\u542F"),t.state==="menu"||t.state==="paused"||t.state==="results"){n.endFrame();return}t.autopilot||(n.hit("KeyC")&&t.hud.toast(`\u89C6\u89D2\uFF1A${Vs[t.cam.cycle()]}`),n.hit("KeyR")&&t.state==="racing"&&(e.resetPlayer(),t.hud.toast("\u5DF2\u590D\u4F4D\u5230\u8D5B\u9053"))),e.step(i);for(let r of e.events)t.eventQueue.push(r);for(let r of e.cars)Xs(r.model,r,i,t.time);t.fx.update(i,e,t.time);let s=e.player;if(t.raceStats){t.raceStats.topSpeed=Math.max(t.raceStats.topSpeed,s.vF),t.raceStats.bestPos=Math.min(t.raceStats.bestPos,s.finished?s.finishPos:s.pos),s.wallHit>2&&(t.frameWall=Math.max(t.frameWall||0,s.wallHit));for(let r of e.cars)r.bump>0&&(r.isPlayer||e.player)&&(t.frameBump=Math.max(t.frameBump||0,r.bump))}t.state==="grid"&&e.racing&&ui("racing"),e.phase==="finished"&&t.state==="racing"&&(ui("finished"),t.finishT=0),t.state==="finished"&&(t.finishT+=i,t.finishT>3.6&&!t.finishShown&&Iu()),n.endFrame()}function Fx(){let i=H,t=i.race,e=t.player;for(let n of i.eventQueue)switch(n.type){case"light":i.audio.play("light");break;case"go":i.audio.play("go"),i.hud.announce("\u51FA\u53D1\uFF01");break;case"lap":i.hud.announce(n.lap===t.track.laps?`\u6700\u540E\u4E00\u5708 \xB7 ${Ve(n.time)}`:`\u7B2C ${n.lap} \u5708 \xB7 ${Ve(n.time)}`,n.best?"gold":""),i.audio.play(n.best?"best":"lap");break;case"pos":n.up&&(i.hud.announce(`\u8D85\u8F66\uFF01 P${n.pos}`),i.audio.play("pos"));break;case"bump":break;case"finish":i.audio.play("finish"),i.hud.announce(n.pos===1?"\u51A0\u519B\uFF01":`\u51B2\u7EBF \xB7 P${n.pos}`,n.pos<=3?"gold":"");break;default:break}i.frameWall>2&&(i.audio.play("wall",qt(i.frameWall/15,.2,1)),i.cam.addShake(qt(i.frameWall/20,0,.8)),i.raceStats&&i.raceStats.wallHits++),i.frameBump>1.5&&(i.audio.play("bump",qt(i.frameBump/10,.2,1)),i.cam.addShake(qt(i.frameBump/25,0,.6)),i.raceStats&&i.raceStats.bumps++),i.frameWall=0,i.frameBump=0,e.boosting&&!i.wasBoosting&&i.audio.play("nitro"),i.wasBoosting=e.boosting,i.eventQueue.length=0}function Zs(i){let t=H,e=t.race,n=e.player;if(Fx(),t.headless)return;let s=t.state;s==="menu"||s==="results"||s==="finished"?t.cam.update(i,n,{time:t.time,menu:s==="menu",orbit:s!=="menu"}):s!=="paused"&&t.cam.update(i,n,{time:t.time}),Eu.set(n.x,n.y,n.z),wu.set(Math.sin(n.yaw),0,Math.cos(n.yaw)).multiplyScalar(18+Math.abs(n.vF)*.45),t.env.updateShadow(Eu,wu);let r=s==="menu";t.audioState={rpm:r?de.rpmIdle:n.rpm,throttle:r?0:n.throttle,speed:r?0:n.vF,slip:r?0:n.slip,onRoad:n.onRoad,onGrass:r?!1:n.onGrass,onCurb:r?!1:n.onCurb,onDirt:r?!1:n.onLoose,boosting:r?!1:n.boosting,wallScrape:r?0:n.wallScrape,whirr:n.modelKind==="toy",paused:s==="paused"||s==="results"},t.audio.update(t.audioState),s!=="menu"&&t.hud.update(i),Ox(i),Lu(i)}var $s=0;function Ox(i){if(!(!H.settings.autoQuality||i<=0)&&(i>.028?$s+=i:$s=Math.max(0,$s-i*.5),$s>4)){$s=0;let t=["low","medium","high","ultra"],e=t.indexOf(H.settings.quality);e>0&&(H.settings.quality=t[e-1],ic(),H.hud.toast(`\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u5207\u6362\u5230\u300C${Pi[H.settings.quality].name}\u300D\u753B\u8D28`))}}function Lu(i){let t=H,e=t.race.player,n=qt(Math.abs(e.vF)/80,0,1);t.nitroFx=sa(t.nitroFx||0,e.boosting?1:0,6,i),t.post.render(t.scene,t.camera,{speed:n*n,nitro:t.nitroFx,time:t.time,exposure:t.exposure||1})}var Ru=performance.now(),Ea=0,tc=1/120;function Du(i){if(requestAnimationFrame(Du),H.freeze){Lu(0);return}let t=qt((i-Ru)/1e3,0,.05);Ru=i;try{Ea+=t;let e=0;for(;Ea>=tc&&e<8;)Pu(tc),Ea-=tc,e++;e===8&&(Ea=0),Zs(t)}catch(e){H.lastError=e&&e.stack||String(e),console.error(e)}}function Bx(){let i=H;i.debug={start(t="normal",{autopilot:e=!0,headless:n=!0,car:s=null,event:r=null}={}){return i.autopilot=e,i.headless=n,i.autotest=!0,r&&be[r]&&(r!==i.event&&Ui(r),i.settings.event=r,s||(s=be[r].defaultCar)),s&&ye[s]&&(i.settings.car=s,i.race.setPlayerModel(s)),sc(t),!0},skipCountdown(){return i.race.countT=3.4+i.race.holdT,i.debug.simulate(1/120),i.race.racing},autopilot(t){i.autopilot=!!t},teleport(t,e=0,n=0,s=0){let r=i.track.worldAt(t,e,{});r.yaw+=s,i.race.player.place(r,n)},input(t){i.testInput=t?{throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1,...t}:null},simulate(t,e){let n=Math.round(t*120);for(let s=0;s<n;s++)e&&e(s),Pu(1/120)},setQuality(t){i.setSetting("quality",t)},state(){let t=i.race,e=t.player;return{state:i.state,phase:t.phase,lights:t.lights,time:+t.time.toFixed(2),racing:t.racing,player:{lap:e.lap,pos:e.pos,s:+e.s.toFixed(1),lat:+e.lat.toFixed(2),vF:+e.vF.toFixed(2),nitro:+e.nitro.toFixed(2),finished:e.finished,finishPos:e.finishPos,lapTimes:e.lapTimes.map(n=>+n.toFixed(2))},cars:t.cars.map(n=>({name:n.name,lap:n.lap,pos:n.pos,progress:+n.progress.toFixed(1),vF:+n.vF.toFixed(1),lat:+n.lat.toFixed(1),finished:n.finished,finishTime:n.finished?+n.finishTime.toFixed(2):null})),error:i.lastError}}}}function kx(){let i=H;i.autotest=!0,i.headless=!0;let t=location.hash,e=t.includes("=")?t.slice(t.indexOf("=")+1):"race",n=document.getElementById("autotest-result"),s=r=>{n.textContent=JSON.stringify(r),n.classList.remove("hidden"),document.title="AUTOTEST_DONE"};try{if(e==="track"){let r={},a=!0;for(let o of Object.keys(be)){let l=new Ws(be[o]).check(),c=l.minClearance>=45&&l.minRadius>=18&&l.maxGrade<=.08&&l.gridStraight;a=a&&c,r[o]={...l,pass:c}}s({tracks:r,pass:a})}else e==="physics"?Hx(s):e==="probe"?zx(s):e==="race"?Gx(s):e==="flow"?Wx(s):e==="perf"||e.startsWith("perf:")?Xx(s,e.includes(":")?e.slice(5):null):e.startsWith("shot:")?qx(e.slice(5)):s({error:"unknown mode "+e})}catch(r){s({error:String(r&&r.stack||r)})}}function zx(i){let t=H,e=t.debug,n=t.race,s={};for(let r of Object.keys(be)){e.start("normal",{autopilot:!1,event:r}),e.skipCountdown();let a=n.player,o=[];e.input({throttle:1});for(let l=0;l<7;l++)e.simulate(1),o.push({t:l+1,vF:+a.vF.toFixed(1),s:+a.s.toFixed(1),lat:+a.lat.toFixed(2),road:a.onRoad,grass:a.onGrass,yawErr:+qn(a.yaw-t.track.yaw[Math.round(a.s/t.track.ds)%t.track.N]).toFixed(2),steer:+a.steer.toFixed(2),wall:+a.wallHit.toFixed(1),bump:+a.bump.toFixed(1)});e.input(null),s[r]={car:a.modelKind,slot:n.cars.indexOf(a),grid:t.track.gridSlot(5),log:o}}i(s)}function Hx(i){let t=H,e=t.debug,n=t.track,s=t.race,r={checks:[],errors:[]},a=(h,d,f)=>r.checks.push({name:h,pass:!!d,info:typeof f=="number"?+f.toFixed(2):f}),o={throttle:1},l={},c={brake:1},u=(h,d)=>{let f=Math.round(h*120);for(let m=0;m<f;m++)if(e.simulate(1/120),d&&d(m)===!1)return m/120;return h};try{e.start("normal",{autopilot:!1}),e.skipCountdown();let h=s.player;e.teleport(10,0,0),e.input(o);let d=u(12,()=>{if(h.vF>=100/3.6)return!1});a("0-100 km/h 3.0~4.5s",d>=3&&d<=4.5,d),e.teleport(10,0,0),e.input(o);let f=0;u(90,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),f=Math.max(f,h.vF)}),a("\u6781\u901F 280~300 km/h",f*3.6>=280&&f*3.6<=300,f*3.6),e.teleport(10,0,50);let m=0;u(60,()=>{(h.s>330||h.s<5)&&e.teleport(10,0,h.vF),h.nitro=1,e.input({throttle:1,nitro:!0}),m=Math.max(m,h.vF)}),a("\u6C2E\u6C14\u63D0\u901F >= 8%",m>=f*1.08,(m/f-1)*100),e.teleport(10,0,200/3.6),e.input(c);let x=h.s,g=u(6,()=>{if(h.vF<=.3)return!1}),p=h.s-x;a("200 km/h \u5239\u505C 35~90 m",p>35&&p<90,[p,g]),e.teleport(10,0,40),e.input(o),u(4);let E=h.vF;e.teleport(10,12,40),u(4);let v=h.vF;a("\u8349\u5730\u901F\u5EA6 <= \u94FA\u88C5 60%",v<=E*.6,[E,v]),e.teleport(60,14,30,-.6),e.input(o),u(2);let _=n.barrierLat-h.spec.halfWidth;a("\u649E\u5899\u540E\u4ECD\u5728\u754C\u5185",Math.abs(h.lat)<=_+.05&&h.vF<30,[h.lat,h.vF]),e.teleport(1010,0,26),e.input({throttle:.5,steer:1});let A=0;u(1,()=>{A=Math.max(A,Math.abs(h.vL))}),e.teleport(1010,0,26),e.input({throttle:.5,steer:1,handbrake:!0});let b=0;u(1,()=>{b=Math.max(b,Math.abs(h.vL))}),a("\u624B\u5239\u4FA7\u6ED1 > \u6B63\u5E38\u8FC7\u5F2F \xD72",b>A*2&&b>4,[A,b]),s.setup("normal"),e.skipCountdown(),s.cars.forEach((z,at)=>{z.isPlayer||z.place(n.worldAt(1e3+at*10,0,{}),0)}),e.teleport(8,0,0),e.simulate(1/120);let M=h.lap;h.yaw+=Math.PI,e.input(o),u(4);let I=h.lap;e.teleport(8,0,15),e.simulate(1/120),u(3);let S=h.lap;a("\u5012\u8F66\u8FC7\u7EBF\u64A4\u4E00\u5708\u3001\u518D\u6B63\u5411\u8FC7\u7EBF\u8865\u56DE\u6765",I===M-1&&S===M&&h.lapTimes.length===0,[M,I,S]),e.teleport(n.length-6,0,20),e.simulate(1/120),h.cp1=!1,h.cp2=!1;let y=h.lap;u(3),a("\u672A\u8FC7\u68C0\u67E5\u70B9\u4E0D\u8BA1\u5708",h.lap===y&&h.lapTimes.length===0,[y,h.lap]);let C=()=>{let z=h.yaw;return u(1),Math.abs(qn(h.yaw-z))};e.start("normal",{autopilot:!1,car:"sport",event:"wasteland"}),e.skipCountdown(),e.teleport(40,0,26),e.input({throttle:.5,steer:1}),C(),e.teleport(40,0,26);let U=C(),N=h.onLoose;t.settings.car="suv",s.setPlayerModel("suv"),e.teleport(40,0,26),C(),e.teleport(40,0,26);let F=C();a("\u571F\u8DEF\u4E0A\u8D8A\u91CE\u8F66\u8F6C\u5F2F\u6BD4\u8DD1\u8F66\u5229\u843D",N&&F>U*1.1,[U,F]),e.start("normal",{autopilot:!1,car:"sport",event:"circuit"}),e.skipCountdown(),e.teleport(10,0,26),e.input({throttle:.5,steer:1}),C(),e.teleport(10,0,26);let Z=C();a("\u8DD1\u8F66\u5728\u571F\u8DEF\u4E0A\u8F6C\u5F2F\u6BD4\u94FA\u88C5\u8DEF\u9762\u6162",Z>U*1.1,[U,Z]),t.event="circuit"}catch(h){r.errors.push(String(h&&h.stack||h))}r.pass=r.errors.length===0&&r.checks.every(h=>h.pass),r.car=s.player.modelKind,i(r)}function Vx(i,t,e){let n=H,s=n.debug,r=n.race,a={event:i,car:t,errors:[],lapTimes:null,ai:[],maxSpeed:0,bumps:0,wallHits:0,posOk:!0,nanOk:!0,inBounds:!0,stuck:[],lights:[]};s.start("normal",{car:t,event:i});let o=n.track,l=r.player,c=0,u=r.cars.map(()=>[]),h=()=>{try{for(let f=0;f<240&&!l.finished;f++){s.simulate(1/120),c+=1/120,r.lights&&a.lights[a.lights.length-1]!==r.lights&&a.lights.push(r.lights),r.cars.map(m=>m.pos).sort().join()!=="1,2,3,4,5,6"&&(a.posOk=!1);for(let m=0;m<r.cars.length;m++){let x=r.cars[m];isFinite(x.x+x.z+x.yaw+x.vx+x.vz+x.s+x.lat)||(a.nanOk=!1),Math.abs(x.lat)>o.barrierLat-x.spec.halfWidth+.15&&(a.inBounds=!1),l.wallHit>2&&a.wallHits++,x.bump>1.5&&a.bumps++,f%120===0&&u[m].push([+c.toFixed(1),+x.progress.toFixed(1)])}a.maxSpeed=Math.max(a.maxSpeed,l.vF)}}catch(f){a.errors.push(String(f&&f.stack||f))}if(!l.finished&&c<480&&a.errors.length<3)setTimeout(h,0);else{a.playerFinished=l.finished,a.simSeconds=+c.toFixed(1),a.lapTimes=l.lapTimes.map(x=>+x.toFixed(2)),a.finishPos=l.finishPos;let f=c,m=()=>{try{for(let x=0;x<240&&!r.cars.every(g=>g.finished)&&c-f<90;x++)s.simulate(1/120),c+=1/120}catch(x){a.errors.push(String(x&&x.stack||x))}!r.cars.every(x=>x.finished)&&c-f<90&&a.errors.length<3?setTimeout(m,0):d()};setTimeout(m,0)}},d=()=>{a.ai=r.cars.map(f=>({name:f.name,finished:f.finished,finishTime:f.finished?+f.finishTime.toFixed(2):null,progress:+f.progress.toFixed(0),bestLap:f.bestLap<1/0?+f.bestLap.toFixed(2):null,laps:f.lapTimes.length}));for(let f=0;f<u.length;f++){let m=u[f];for(let x=0;x<m.length;x++)for(let g=x+1;g<m.length&&m[g][0]-m[x][0]<=5.5;g++)if(m[g][0]-m[x][0]>=4.5&&m[x][0]>5&&m[g][1]-m[x][1]<5){a.stuck.push(r.cars[f].name+" @"+m[x][0]),x=m.length;break}}a.lapsOk=l.lapTimes.length===3&&l.lapTimes.every(f=>f>=40&&f<=95),a.allFinished=r.cars.every(f=>f.finished),a.pass=a.errors.length===0&&a.playerFinished&&a.lapsOk&&a.posOk&&a.nanOk&&a.inBounds&&a.stuck.length===0&&a.allFinished,e(a)};setTimeout(()=>{s.skipCountdown(),setTimeout(h,0)},0)}function Gx(i){let t=[["circuit","toy"],["circuit","sport"],["wasteland","suv"],["forest","dakar"]],e={},n=s=>{if(s>=t.length){i({...e,pass:t.every(([r,a])=>e[`${r}:${a}`]&&e[`${r}:${a}`].pass)});return}setTimeout(()=>Vx(t[s][0],t[s][1],r=>{e[`${t[s][0]}:${t[s][1]}`]=r,n(s+1)}),0)};n(0)}function Wx(i){let t=H,e=t.debug,n=t.race,s=n.player,r={states:[],lights:[],events:[],errors:[],pass:!1},a=l=>r.states.push(l),o=()=>{for(let l of n.events)r.events.includes(l.type)||r.events.push(l.type)};try{a(t.state),e.start("normal"),a(t.state);for(let u=0;u<1200&&t.state==="grid";u++)e.simulate(1/120),n.lights&&r.lights[r.lights.length-1]!==n.lights&&r.lights.push(n.lights);a(t.state);let l=0;for(;t.state==="racing"&&l<420;)e.simulate(1/120),l+=1/120,o();r.finishPos=s.finishPos,a(t.state),e.simulate(4),a(t.state),r.resultsVisible=!document.getElementById("results").classList.contains("hidden"),r.resultsRows=document.querySelectorAll("#resStandings .s-row").length,e.simulate(30),a(t.state),t.restart(),a(t.state),e.skipCountdown(),a(t.state),e.simulate(1),t.pause(),a(t.state);let c=s.progress;e.simulate(1),r.pausedFrozen=Math.abs(s.progress-c)<1e-6,t.resume(),a(t.state),e.simulate(.5),r.resumedMoved=s.progress>c+1,t.toMenu(),a(t.state),r.menuVisible=!document.getElementById("menu").classList.contains("hidden"),r.hudHiddenOnMenu=document.getElementById("hud").classList.contains("hidden"),t.setSetting("car","sport"),r.switchSport=s.modelKind==="sport"&&s.spec===ye.sport&&s.model.kind!=="toy",e.start("rookie"),e.skipCountdown(),e.simulate(20),r.rookieRuns=s.progress>100,t.toMenu(),a(t.state),t.setSetting("car","toy"),r.switchToy=s.modelKind==="toy"&&s.spec===ye.toy&&s.model.kind==="toy",t.toMenu(),a(t.state),r.toyRuns=(e.start("rookie"),e.skipCountdown(),e.simulate(20),s.progress>100),t.toMenu(),Ui("wasteland"),t.race.setPlayerModel("suv"),t.race.setup("rookie"),t.hud.initMinimap(t.track),r.eventSwitch=t.event==="wasteland"&&t.track.def.surface==="dirt"&&n.cars.slice(0,5).every(u=>u.spec.offroad),e.skipCountdown(),e.simulate(20),r.wastelandRuns=s.progress>100&&s.onLoose===!1?!1:s.progress>100,t.best={},t.event="wasteland",t.menuDiff="normal",Iu(),r.recordsKeyed=!!t.best["wasteland:normal"]&&!t.best.normal,t.toMenu(),Ui("forest"),r.forestBuilt=t.track.def.surface==="gravel"&&t.track.def.theme==="forest",Ui("circuit"),r.circuitBack=t.track.def.surface==="asphalt"&&n.cars[0].modelKind==="sport",a(t.state)}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{t.setSetting("event","forest"),setTimeout(()=>{try{r.asyncSwitch=t.event==="forest"&&s.modelKind==="dakar"&&t.track.def.surface==="gravel"&&n.cars[0].modelKind==="dakar"&&document.getElementById("loading").classList.contains("hidden"),t.setSetting("event","circuit")}catch(l){r.errors.push(String(l&&l.stack||l))}setTimeout(()=>{try{r.asyncBack=t.event==="circuit"&&t.track.def.surface==="asphalt"}catch(l){r.errors.push(String(l&&l.stack||l))}Cu(r,i)},400)},400)}catch(l){r.errors.push(String(l&&l.stack||l)),Cu(r,i)}},0)}function Cu(i,t){let e=i.states;i.pass=i.errors.length===0&&e[0]==="menu"&&e[1]==="grid"&&e[2]==="racing"&&e[3]==="finished"&&e[4]==="results"&&e[5]==="results"&&e[6]==="grid"&&e[7]==="racing"&&e[8]==="paused"&&e[9]==="racing"&&e[10]==="menu"&&e[12]==="menu"&&e[13]==="menu"&&e.length===14&&i.lights.join()==="1,2,3,4,5"&&i.resultsVisible&&i.resultsRows===6&&i.pausedFrozen&&i.resumedMoved&&i.menuVisible&&i.rookieRuns&&i.switchSport&&i.switchToy&&i.toyRuns&&i.eventSwitch&&i.wastelandRuns&&i.recordsKeyed&&i.forestBuilt&&i.circuitBack&&i.asyncSwitch&&i.asyncBack,t(i)}function Xx(i,t=null){let e=H,n=e.debug;n.start("normal",{autopilot:!0,headless:!1,event:t}),n.skipCountdown(),n.simulate(8);let s=[],r=performance.now(),a=0,o=()=>{let l=performance.now();if(s.push(l-r),r=l,++a<600)requestAnimationFrame(o);else{let c=s.slice(5).sort((d,f)=>d-f),u=c.reduce((d,f)=>d+f,0)/c.length,h=e.post.info||e.renderer.info.render;i({avgFps:+(1e3/u).toFixed(1),p50:+c[Math.floor(c.length*.5)].toFixed(2),p95:+c[Math.floor(c.length*.95)].toFixed(2),worst:+c[c.length-1].toFixed(2),drawCalls:h.calls,triangles:h.triangles,pixelRatio:e.renderer.getPixelRatio(),size:[e.renderer.domElement.width,e.renderer.domElement.height],quality:e.settings.quality,event:e.event,car:e.race.player.modelKind,error:e.lastError})}};requestAnimationFrame(o)}function qx(i){let t=H,e=t.debug,n=t.race,s=n.player,r=t.camera;t.headless=!1;let a=h=>e.simulate(h),o=(h=.016)=>{t.cam.snap(s);for(let d=0;d<30;d++)Zs(h)};if(i==="overview"){t.freeze=!0;let[h,d]=t.env.center,f=0;for(let m=0;m<t.track.N;m++)f=Math.max(f,Math.abs(t.track.px[m]-h),Math.abs(t.track.pz[m]-d));r.position.set(h,f*1.25+300,d+30),r.up.set(0,0,-1),r.fov=60,r.updateProjectionMatrix(),r.lookAt(h,0,d),t.post.render(t.scene,r,{time:0}),document.title="SHOT_READY";return}if(i==="wasteland"||i==="forest"||i==="menuWasteland"||i==="menuForest"){let h=i.toLowerCase().includes("forest")?"forest":"wasteland",d=be[h];t.event!==h&&Ui(h),t.settings.event=h,t.settings.car=d.defaultCar,t.race.setPlayerModel(d.defaultCar),i.startsWith("menu")?(t.toMenu(),t.hud.showOverlay("menu"),t.hud.syncMenu(),t.headless=!1,t.time=20,o(.05)):(e.start("normal",{headless:!1,event:h,car:d.defaultCar}),e.skipCountdown(),a(i==="forest"?22:26),o())}else if(i==="suv"||i==="buggy"||i==="dakar"){e.start("normal",{autopilot:!1,headless:!1,event:"wasteland",car:i}),a(.3),Zs(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,m=h;r.up.set(0,1,0),r.fov=40,r.updateProjectionMatrix(),r.position.set(s.x+f*5.2+h*4.2,s.y+2.6,s.z+m*5.2+d*4.2),r.lookAt(s.x,s.y+.9,s.z)}else if(i==="menu")t.time=20,o(.05);else if(i==="car")e.start("normal",{autopilot:!1,headless:!1}),a(1.2),Zs(.016),r.position.set(s.x+Math.sin(s.yaw+2.2)*6.5,s.y+1.9,s.z+Math.cos(s.yaw+2.2)*6.5),r.lookAt(s.x,s.y+.5,s.z);else if(i==="grid")e.start("normal",{autopilot:!1,headless:!1}),a(2.2),o();else if(i==="race")e.start("normal",{headless:!1}),e.skipCountdown(),a(20),o();else if(i==="drift")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1e3,1.5,27),e.input({throttle:.7,steer:1,handbrake:!0}),a(.75),e.input({throttle:1,steer:.35}),a(.35),o();else if(i==="nitro")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(120,0,52),s.nitro=1,e.input({throttle:1,nitro:!0}),a(.8),o();else if(i==="hairpin")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.teleport(1040,-3,30),e.input({throttle:1}),a(.5),o();else if(i==="finish"||i==="results"){e.start("normal",{headless:!1}),e.skipCountdown();let h=0;for(;t.state==="racing"&&h<400;)e.simulate(1/60),h+=1/60;i==="finish"?(e.simulate(1.6),o()):(e.simulate(4),o())}else if(i==="pause"||i==="settings")e.start("normal",{autopilot:!1,headless:!1}),e.skipCountdown(),e.input({throttle:1}),a(5),o(),i==="pause"?t.pause():t.hud.showOverlay("settings");else if(i==="toy"||i==="toyTop"||i==="toyFront"||i==="toyRear"||i==="toyRace"||i==="toyHood"||i==="toyRoof")if(e.start("normal",{autopilot:i!=="toy"&&i!=="toyTop"&&i!=="toyFront"&&i!=="toyRear",headless:!1,car:"toy"}),i==="toyRace"||i==="toyHood"||i==="toyRoof")i==="toyHood"&&(t.cam.mode="hood"),i==="toyRoof"&&(t.cam.mode="roof"),a(14),o();else{a(.3),Zs(.016),t.hud.showHud(!1);let h=Math.sin(s.yaw),d=Math.cos(s.yaw),f=-d,m=h;r.up.set(0,1,0),r.fov=42,r.updateProjectionMatrix();let x=(g,p,E)=>r.position.set(s.x+f*g+h*E,s.y+p,s.z+m*g+d*E);i==="toy"?(x(3.3,2.9,.7),r.lookAt(s.x,s.y+.55,s.z)):i==="toyTop"?(x(.01,4.8,0),r.up.set(h,0,d),r.lookAt(s.x,s.y+.3,s.z)):i==="toyFront"?(x(.4,1.35,3.9),r.lookAt(s.x,s.y+.6,s.z)):i==="toyRear"&&(x(0,1.7,-3.7),r.lookAt(s.x,s.y+.6,s.z))}else o();t.freeze=!0;let l=(s.clone,null),c=new D(s.x,s.y+.6,s.z).project(r),u=document.createElement("div");u.id="shot-info",u.className="hidden",u.textContent=JSON.stringify({name:i,state:t.state,cam:r.position.toArray().map(h=>+h.toFixed(2)),car:[s.x,s.y,s.z].map(h=>+h.toFixed(2)),screen:[Math.round((c.x+1)*800),Math.round((1-c.y)*450)],camMode:t.cam.mode}),document.body.appendChild(u),document.title="SHOT_READY"}setTimeout(Dx,50);})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
