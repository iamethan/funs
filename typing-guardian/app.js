(()=>{var nu=0,jl=1,iu=2;var oh=1,su=2,Un=3,ii=0,qe=1,Xe=2,ei=0,Ki=1,je=2,Ql=3,tc=4,ru=5,mi=100,ou=101,au=102,lu=103,cu=104,hu=200,uu=201,du=202,fu=203,ia=204,sa=205,pu=206,mu=207,gu=208,xu=209,_u=210,yu=211,vu=212,Mu=213,bu=214,ra=0,oa=1,aa=2,es=3,la=4,ca=5,ha=6,ua=7,ah=0,Su=1,Eu=2,ni=0,wu=1,Tu=2,Au=3,Il=4,Ru=5,Cu=6,Iu=7;var lh=300,ns=301,is=302,da=303,fa=304,ho=306,pa=1e3,xi=1001,ma=1002,mn=1003,Pu=1004;var tr=1005;var Ke=1006,bo=1007;var _i=1008;var zn=1009,ch=1010,hh=1011,Ns=1012,Pl=1013,yi=1014,Fn=1015,Gs=1016,Ll=1017,Dl=1018,ss=1020,uh=35902,dh=1021,fh=1022,pn=1023,ph=1024,mh=1025,ji=1026,rs=1027,gh=1028,Ul=1029,xh=1030,Nl=1031;var Fl=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,ga=35840,xa=35841,_a=35842,ya=35843,va=36196,Ma=37492,ba=37496,Sa=37808,Ea=37809,wa=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Ua=37819,Na=37820,Fa=37821,Ur=36492,Oa=36494,Ba=36495,_h=36283,ka=36284,za=36285,Ha=36286;var Nr=2300,Va=2301,So=2302,ec=2400,nc=2401,ic=2402;var Lu=3200,Du=3201;var yh=0,Uu=1,Qn="",Ee="srgb",ds="srgb-linear",uo="linear",ue="srgb";var Pi=7680;var sc=519,Nu=512,Fu=513,Ou=514,vh=515,Bu=516,ku=517,zu=518,Hu=519,Ga=35044,Ws=35048;var rc="300 es",On=2e3,Fr=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,Wa=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Vu(i,t){return(i%t+t)%t}function wo(i,t,e){return(1-e)*i+e*t}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],g=n[8],x=s[0],m=s[3],d=s[6],E=s[1],S=s[4],v=s[7],D=s[2],w=s[5],A=s[8];return r[0]=a*x+o*E+l*D,r[3]=a*m+o*S+l*w,r[6]=a*d+o*v+l*A,r[1]=c*x+h*E+f*D,r[4]=c*m+h*S+f*w,r[7]=c*d+h*v+f*A,r[2]=p*x+u*E+g*D,r[5]=p*m+u*S+g*w,r[8]=p*d+u*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=e*f+n*p+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(To.makeScale(t,e)),this}rotate(t){return this.premultiply(To.makeRotation(-t)),this}translate(t,e){return this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},To=new Jt;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=Or("canvas");return i.style.display="block",i}var oc={};function Cs(i){i in oc||(oc[i]=!0,console.warn(i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ac=[.64,.33,.3,.6,.15,.06],lc=[.2126,.7152,.0722],cc=[.3127,.329],hc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[ds]:{primaries:ac,whitePoint:cc,transfer:uo,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:lc,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:ac,whitePoint:cc,transfer:ue,toXYZ:hc,fromXYZ:uc,luminanceCoefficients:lc,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var Li,Xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Or("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$u=0,Br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yu=0,Qe=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Ke,a=_i,o=pn,l=zn,c=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Bn(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=lh;Qe.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,D=(d+1)/2,w=(h+p)/4,A=(f+x)/4,M=(g+m)/4;return S>v&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=A/n):v>D?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=M/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-x)/E,this.z=(p-h)/E,this.w=Math.acos((c+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends si{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Br(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==u||h!==g){let m=1-o,d=l*p+c*u+h*g+f*x,E=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let D=Math.sqrt(S),w=Math.atan2(D,d*E);m=Math.sin(m*w)/D,o=Math.sin(o*w)/D}let v=o*E;if(l=l*m+p*v,c=c*m+u*v,h=h*m+g*v,f=f*m+x*v,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*p,t[e+1]=l*g+h*p+c*f-o*u,t[e+2]=c*g+h*u+o*p-l*f,t[e+3]=h*g-o*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f+p*u*g;break;case"YZX":this._x=p*h*f+c*u*g,this._y=c*u*f+p*h*g,this._z=c*h*g-p*u*f,this._w=c*h*f-p*u*g;break;case"XZY":this._x=p*h*f-c*u*g,this._y=c*u*f-p*h*g,this._z=c*h*g+p*u*f,this._w=c*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new U,dc=new ri,vi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),nr.subVectors(this.max,bs),Di.subVectors(t.a,bs),Ui.subVectors(t.b,bs),Ni.subVectors(t.c,bs),$n.subVectors(Ui,Di),Yn.subVectors(Ni,Ui),li.subVectors(Di,Ni);let e=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-li.z,li.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,li.z,0,-li.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-li.y,li.x,0];return!Co(e,Di,Ui,Ni,nr)||(e=[1,0,0,0,1,0,0,0,1],!Co(e,Di,Ui,Ni,nr))?!1:(ir.crossVectors($n,Yn),e=[ir.x,ir.y,ir.z],Co(e,Di,Ui,Ni,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new U,new U,new U,new U,new U,new U,new U,new U],un=new U,er=new vi,Di=new U,Ui=new U,Ni=new U,$n=new U,Yn=new U,li=new U,bs=new U,nr=new U,ir=new U,ci=new U;function Co(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zu=new vi,Ss=new U,Io=new U,os=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Io)),this.expandByPoint(Ss.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new U,Po=new U,sr=new U,Zn=new U,Lo=new U,rr=new U,Do=new U,zr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Po.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Po);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=Zn.dot(this.direction),l=-Zn.dot(sr),c=Zn.lengthSq(),h=Math.abs(1-a*a),f,p,u,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let x=1/h;f*=x,p*=x,u=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Po).addScaledVector(sr,p),u}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Lo.subVectors(e,t),rr.subVectors(n,t),Do.crossVectors(Lo,rr);let a=this.direction.dot(Do),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);let l=o*this.direction.dot(rr.crossVectors(Zn,rr));if(l<0)return null;let c=o*this.direction.dot(Lo.cross(Zn));if(c<0||l+c>a)return null;let h=-o*Zn.dot(Do);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,p,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,p,u,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,f,p,u,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p+x*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,g=c*h,x=c*f;e[0]=p-x*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-p*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+x,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Ku)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Jn.crossVectors(n,Ze),Jn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Jn.crossVectors(n,Ze)),Jn.normalize(),or.crossVectors(Ze,Jn),s[0]=Jn.x,s[4]=or.x,s[8]=Ze.x,s[1]=Jn.y,s[5]=or.y,s[9]=Ze.y,s[2]=Jn.z,s[6]=or.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],g=n[2],x=n[6],m=n[10],d=n[14],E=n[3],S=n[7],v=n[11],D=n[15],w=s[0],A=s[4],M=s[8],_=s[12],y=s[1],I=s[5],k=s[9],N=s[13],R=s[2],L=s[6],z=s[10],K=s[14],F=s[3],Y=s[7],W=s[11],nt=s[15];return r[0]=a*w+o*y+l*R+c*F,r[4]=a*A+o*I+l*L+c*Y,r[8]=a*M+o*k+l*z+c*W,r[12]=a*_+o*N+l*K+c*nt,r[1]=h*w+f*y+p*R+u*F,r[5]=h*A+f*I+p*L+u*Y,r[9]=h*M+f*k+p*z+u*W,r[13]=h*_+f*N+p*K+u*nt,r[2]=g*w+x*y+m*R+d*F,r[6]=g*A+x*I+m*L+d*Y,r[10]=g*M+x*k+m*z+d*W,r[14]=g*_+x*N+m*K+d*nt,r[3]=E*w+S*y+v*R+D*F,r[7]=E*A+S*I+v*L+D*Y,r[11]=E*M+S*k+v*z+D*W,r[15]=E*_+S*N+v*K+D*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*f-s*c*f-r*o*p+n*c*p+s*o*u-n*l*u)+x*(+e*l*u-e*c*p+r*a*p-s*a*u+s*c*h-r*l*h)+m*(+e*c*f-e*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+d*(-s*o*h-e*l*f+e*o*p+s*a*f-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],g=t[12],x=t[13],m=t[14],d=t[15],E=f*m*c-x*p*c+x*l*u-o*m*u-f*l*d+o*p*d,S=g*p*c-h*m*c-g*l*u+a*m*u+h*l*d-a*p*d,v=h*x*c-g*f*c+g*o*u-a*x*u-h*o*d+a*f*d,D=g*f*l-h*x*l-g*o*p+a*x*p+h*o*m-a*f*m,w=e*E+n*S+s*v+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=E*A,t[1]=(x*p*r-f*m*r-x*s*u+n*m*u+f*s*d-n*p*d)*A,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*d+n*l*d)*A,t[3]=(f*l*r-o*p*r-f*s*c+n*p*c+o*s*u-n*l*u)*A,t[4]=S*A,t[5]=(h*m*r-g*p*r+g*s*u-e*m*u-h*s*d+e*p*d)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*A,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*u+e*l*u)*A,t[8]=v*A,t[9]=(g*f*r-h*x*r-g*n*u+e*x*u+h*n*d-e*f*d)*A,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*d+e*o*d)*A,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*u-e*o*u)*A,t[12]=D*A,t[13]=(h*x*s-g*f*s+g*n*p-e*x*p-h*n*m+e*f*m)*A,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*p+e*o*p)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,u=r*h,g=r*f,x=a*h,m=a*f,d=o*f,E=l*c,S=l*h,v=l*f,D=n.x,w=n.y,A=n.z;return s[0]=(1-(x+d))*D,s[1]=(u+v)*D,s[2]=(g-S)*D,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(p+d))*w,s[6]=(m+E)*w,s[7]=0,s[8]=(g+S)*A,s[9]=(m-E)*A,s[10]=(1-(p+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let c=1/r,h=1/a,f=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=On){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),u,g;if(o===On)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Fr)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),p=(e+t)*c,u=(n+s)*h,g,x;if(o===On)g=(a+r)*f,x=-2*f;else if(o===Fr)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new U,dn=new _e,Ju=new U(0,0,0),Ku=new U(1,1,1),Jn=new U,or=new U,Ze=new U,fc=new _e,pc=new ri,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ju=0,mc=new U,Oi=new ri,Pn=new _e,ar=new U,Es=new U,Qu=new U,td=new ri,gc=new U(1,0,0),xc=new U(0,1,0),_c=new U(0,0,1),yc={type:"added"},ed={type:"removed"},Bi={type:"childadded",child:null},Uo={type:"childremoved",child:null},Ne=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Sn,n=new ri,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Es,ar,this.up):Pn.lookAt(ar,Es,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ed),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new U,Ln=new U,No=new U,Dn=new U,ki=new U,zi=new U,vc=new U,Fo=new U,Oo=new U,Bo=new U,ko=new Se,zo=new Se,Ho=new Se,ti=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Ln.subVectors(n,e),No.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Ln),l=fn.dot(No),c=Ln.dot(Ln),h=Ln.dot(No),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ko.setScalar(0),zo.setScalar(0),Ho.setScalar(0),ko.fromBufferAttribute(t,e),zo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Ln.subVectors(t,e),fn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),fn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),zi.subVectors(r,n),Fo.subVectors(t,n);let l=ki.dot(Fo),c=zi.dot(Fo);if(l<=0&&c<=0)return e.copy(n);Oo.subVectors(t,s);let h=ki.dot(Oo),f=zi.dot(Oo);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);Bo.subVectors(t,r);let u=ki.dot(Bo),g=zi.dot(Bo);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(zi,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return vc.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(vc,o);let d=1/(m+x+p);return a=x*d,o=p*d,e.copy(n).addScaledVector(ki,a).addScaledVector(zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Vu(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vo(a,r,t+1/3),this.g=Vo(a,r,t),this.b=Vo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ne.fromWorkingColorSpace(Be.copy(this),t),Math.round(ke(Be.r*255,0,255))*65536+Math.round(ke(Be.g*255,0,255))*256+Math.round(ke(Be.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ee){ne.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(lr);let n=wo(Kn.h,lr.h,e),s=wo(Kn.s,lr.s,e),r=wo(Kn.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Kt;Kt.NAMES=bh;var nd=0,Vn=class extends si{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Bn(),this.name="",this.blending=Ki,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tn=class extends Vn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new U,cr=new mt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}};var Vr=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},id=0,rn=new _e,Go=new Ne,Hi=new U,Je=new vi,ws=new vi,De=new U,Ue=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Gr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Go.lookAt(t),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Je.min,ws.min),Je.expandByPoint(De),De.addVectors(Je.max,ws.max),Je.expandByPoint(De)):(Je.expandByPoint(ws.min),Je.expandByPoint(ws.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Hi.fromBufferAttribute(t,c),De.add(Hi)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new U,l[M]=new U;let c=new U,h=new U,f=new U,p=new mt,u=new mt,g=new mt,x=new U,m=new U;function d(M,_,y){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,M),u.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),u.sub(p),g.sub(p);let I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(I),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),o[M].add(x),o[_].add(x),o[y].add(x),l[M].add(m),l[_].add(m),l[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let M=0,_=E.length;M<_;++M){let y=E[M],I=y.start,k=y.count;for(let N=I,R=I+k;N<R;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new U,v=new U,D=new U,w=new U;function A(M){D.fromBufferAttribute(s,M),w.copy(D);let _=o[M];S.copy(_),S.sub(D.multiplyScalar(D.dot(_))).normalize(),v.crossVectors(w,_);let I=v.dot(l[M])<0?-1:1;a.setXYZW(M,S.x,S.y,S.z,I)}for(let M=0,_=E.length;M<_;++M){let y=E[M],I=y.start,k=y.count;for(let N=I,R=I+k;N<R;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[u++]}return new Re(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new _e,hi=new zr,hr=new os,bc=new U,ur=new U,dr=new U,fr=new U,Wo=new U,pr=new U,Sc=new U,mr=new U,Qt=class extends Ne{constructor(t=new Ue,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Wo.fromBufferAttribute(f,t),a?pr.addScaledVector(Wo,h):pr.addScaledVector(Wo.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(hr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(hr,bc)===null||hi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],E=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=E,D=S;v<D;v+=3){let w=o.getX(v),A=o.getX(v+1),M=o.getX(v+2);s=gr(this,d,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let E=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=gr(this,a,t,n,c,h,f,E,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=a[m.materialIndex],E=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=E,D=S;v<D;v+=3){let w=v,A=v+1,M=v+2;s=gr(this,d,t,n,c,h,f,w,A,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,d=x;m<d;m+=3){let E=m,S=m+1,v=m+2;s=gr(this,a,t,n,c,h,f,E,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sd(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,dr),i.getVertexPosition(c,fr);let h=sd(i,t,e,n,ur,dr,fr,Sc);if(h){let f=new U;ti.getBarycoord(Sc,ur,dr,fr,f),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,f,new mt)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,l,c,f,new mt)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};ti.getNormal(ur,dr,fr,p.normal),h.face=p,h.barycoord=f}return h}var gn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(f,2));function g(x,m,d,E,S,v,D,w,A,M,_){let y=v/A,I=D/M,k=v/2,N=D/2,R=w/2,L=A+1,z=M+1,K=0,F=0,Y=new U;for(let W=0;W<z;W++){let nt=W*I-N;for(let dt=0;dt<L;dt++){let kt=dt*y-k;Y[x]=kt*E,Y[m]=nt*S,Y[d]=R,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[d]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(dt/A),f.push(1-W/M),K+=1}}for(let W=0;W<M;W++)for(let nt=0;nt<A;nt++){let dt=p+nt+L*W,kt=p+nt+L*(W+1),j=p+(nt+1)+L*(W+1),ht=p+(nt+1)+L*W;l.push(dt,kt,ht),l.push(kt,j,ht),F+=6}o.addGroup(u,F,_),u+=F,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function rd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var od={clone:as,merge:He},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Vn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Wr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new U,Ec=new mt,wc=new mt,Ve=class extends Wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,wc),e.subVectors(wc,Ec)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vi=-90,Gi=1,Ya=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Vi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Vi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Vi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Vi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new Ve(Vi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xr=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ei});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ke),new Ya(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xo=new U,cd=new U,hd=new Jt,Nn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xo.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hd.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new os,xr=new U,Fs=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],u=s[8],g=s[9],x=s[10],m=s[11],d=s[12],E=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,p-c,m-u,v-d).normalize(),n[1].setComponents(l+r,p+c,m+u,v+d).normalize(),n[2].setComponents(l+a,p+h,m+g,v+E).normalize(),n[3].setComponents(l-a,p-h,m-g,v-E).normalize(),n[4].setComponents(l-o,p-f,m-x,v-S).normalize(),e===On)n[5].setComponents(l+o,p+f,m+x,v+S).normalize();else if(e===Fr)n[5].setComponents(o,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Eh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ud(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Mi=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,u=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let E=d*p-a;for(let S=0;S<c;S++){let v=S*f-r;g.push(v,-E,0),x.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let E=0;E<o;E++){let S=E+c*d,v=E+c*(d+1),D=E+1+c*(d+1),w=E+1+c*d;u.push(S,v,w),u.push(v,D,w)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,kp=`#define TOON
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
}`,zp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:yd,batching_pars_vertex:vd,batching_vertex:Md,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:Ed,iridescence_fragment:wd,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:kd,emissivemap_fragment:zd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:$d,envmap_physical_pars_fragment:rf,envmap_vertex:Yd,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Kd,fog_pars_fragment:jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:tf,lights_lambert_fragment:ef,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:of,lights_toon_pars_fragment:af,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:_f,map_fragment:yf,map_pars_fragment:vf,map_particle_fragment:Mf,map_particle_pars_fragment:bf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:wf,morphcolor_vertex:Tf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:If,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:Uf,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:kf,opaque_fragment:zf,packing:Hf,premultiplied_alpha_fragment:Vf,project_vertex:Gf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Zf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Kf,skinbase_vertex:jf,skinning_pars_vertex:Qf,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:op,transmission_pars_fragment:ap,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:xp,depth_vert:_p,depth_frag:yp,distanceRGBA_vert:vp,distanceRGBA_frag:Mp,equirect_vert:bp,equirect_frag:Sp,linedashed_vert:Ep,linedashed_frag:wp,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Ip,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:kp,points_vert:zp,points_frag:Hp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Xp},bt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Mn={basic:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:He([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:He([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:He([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:He([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:He([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:He([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:He([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:He([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:He([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:He([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:He([bt.lights,bt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Mn.physical={uniforms:He([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var _r={r:0,b:0,g:0},di=new Sn,qp=new _e;function $p(i,t,e,n,s,r,a){let o=new Kt(0),l=r===!0?0:1,c,h,f=null,p=0,u=null;function g(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?e:t).get(S)),S}function x(E){let S=!1,v=g(E);v===null?d(o,l):v&&v.isColor&&(d(v,1),S=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===ho)?(h===void 0&&(h=new Qt(new gn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:as(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(S.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(di)),h.material.toneMapped=ne.getTransfer(v.colorSpace)!==ue,(f!==v||p!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,p=v.version,u=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qt(new Mi(2,2),new on({name:"BackgroundMaterial",uniforms:as(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function d(E,S){E.getRGB(_r,Sh(i)),n.buffers.color.setClear(_r.r,_r.g,_r.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,d(o,l)},render:x,addToRenderList:m}}function Yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(y,I,k,N,R){let L=!1,z=f(N,k,I);r!==z&&(r=z,c(r.object)),L=u(y,N,k,R),L&&g(y,N,k,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(y,I,k,N),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,I,k){let N=k.wireframe===!0,R=n[y.id];R===void 0&&(R={},n[y.id]=R);let L=R[I.id];L===void 0&&(L={},R[I.id]=L);let z=L[N];return z===void 0&&(z=p(l()),L[N]=z),z}function p(y){let I=[],k=[],N=[];for(let R=0;R<e;R++)I[R]=0,k[R]=0,N[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:N,object:y,attributes:{},index:null}}function u(y,I,k,N){let R=r.attributes,L=I.attributes,z=0,K=k.getAttributes();for(let F in K)if(K[F].location>=0){let W=R[F],nt=L[F];if(nt===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),W===void 0||W.attribute!==nt||nt&&W.data!==nt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function g(y,I,k,N){let R={},L=I.attributes,z=0,K=k.getAttributes();for(let F in K)if(K[F].location>=0){let W=L[F];W===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let nt={};nt.attribute=W,W&&W.data&&(nt.data=W.data),R[F]=nt,z++}r.attributes=R,r.attributesNum=z,r.index=N}function x(){let y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function m(y){d(y,0)}function d(y,I){let k=r.newAttributes,N=r.enabledAttributes,R=r.attributeDivisors;k[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),R[y]!==I&&(i.vertexAttribDivisor(y,I),R[y]=I)}function E(){let y=r.newAttributes,I=r.enabledAttributes;for(let k=0,N=I.length;k<N;k++)I[k]!==y[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function S(y,I,k,N,R,L,z){z===!0?i.vertexAttribIPointer(y,I,k,R,L):i.vertexAttribPointer(y,I,k,N,R,L)}function v(y,I,k,N){x();let R=N.attributes,L=k.getAttributes(),z=I.defaultAttributeValues;for(let K in L){let F=L[K];if(F.location>=0){let Y=R[K];if(Y===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let W=Y.normalized,nt=Y.itemSize,dt=t.get(Y);if(dt===void 0)continue;let kt=dt.buffer,j=dt.type,ht=dt.bytesPerElement,Ct=j===i.INT||j===i.UNSIGNED_INT||Y.gpuType===Pl;if(Y.isInterleavedBufferAttribute){let H=Y.data,ut=H.stride,gt=Y.offset;if(H.isInstancedInterleavedBuffer){for(let pt=0;pt<F.locationSize;pt++)d(F.location+pt,H.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let pt=0;pt<F.locationSize;pt++)m(F.location+pt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let pt=0;pt<F.locationSize;pt++)S(F.location+pt,nt/F.locationSize,j,W,ut*ht,(gt+nt/F.locationSize*pt)*ht,Ct)}else{if(Y.isInstancedBufferAttribute){for(let H=0;H<F.locationSize;H++)d(F.location+H,Y.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let H=0;H<F.locationSize;H++)m(F.location+H);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let H=0;H<F.locationSize;H++)S(F.location+H,nt/F.locationSize,j,W,nt*ht,nt/F.locationSize*H*ht,Ct)}}else if(z!==void 0){let W=z[K];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(F.location,W);break;case 3:i.vertexAttrib3fv(F.location,W);break;case 4:i.vertexAttrib4fv(F.location,W);break;default:i.vertexAttrib1fv(F.location,W)}}}}E()}function D(){M();for(let y in n){let I=n[y];for(let k in I){let N=I[k];for(let R in N)h(N[R].object),delete N[R];delete I[k]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let k in I){let N=I[k];for(let R in N)h(N[R].object),delete N[R];delete I[k]}delete n[y.id]}function A(y){for(let I in n){let k=n[I];if(k[y.id]===void 0)continue;let N=k[y.id];for(let R in N)h(N[R].object),delete N[R];delete k[y.id]}}function M(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Zp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function l(c,h,f,p){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let M=A===Gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!M)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:D,maxSamples:w}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||s;return s=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,S=E*4,v=d.clippingState||null;l.value=v,v=h(g,p,S,u);for(let D=0;D!==S;++D)v[D]=e[D];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=u+x*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,v=u;S!==x;++S,v+=4)a.copy(f[S]).applyMatrix4(E,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jp(i){let t=new WeakMap;function e(a,o){return o===da?a.mapping=ns:o===fa&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===da||o===fa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Za(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var qr=class extends Wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zi=4,Tc=[.125,.215,.35,.446,.526,.582],gi=20,qo=new qr,Ac=new Kt,$o=null,Yo=0,Zo=0,Jo=!1,pi=(1+Math.sqrt(5))/2,Wi=1/pi,Rc=[new U(-pi,Wi,0),new U(pi,Wi,0),new U(-Wi,0,pi),new U(Wi,0,pi),new U(0,pi,-Wi),new U(0,pi,Wi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],$r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$o=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,Yo,Zo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Gs,format:pn,colorSpace:ds,depthBuffer:!1},s=Cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,qo)}_sceneToCubeUV(t,e,n,s){let o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Ac),h.toneMapping=ni,h.autoClear=!1;let u=new tn({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Qt(new gn,u),x=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(Ac),x=!0);for(let d=0;d<6;d++){let E=d%3;E===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):E===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;yr(s,E*S,d>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ic());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,qo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rc[(s-r-1)%Rc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Qt(this._lodPlanes[s],c),p=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*gi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);let d=[],E=0;for(let A=0;A<gi;++A){let M=A/x,_=Math.exp(-M*M/2);d.push(_),A===0?E+=_:A<m&&(E+=2*_)}for(let A=0;A<d.length;A++)d[A]=d[A]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;let v=this._sizeLods[s],D=3*v*(s>S-Zi?s-S+Zi:0),w=4*(this._cubeSize-v);yr(e,D,w,3*v,2*v),l.setRenderTarget(e),l.render(f,qo)}};function Qp(i){let t=[],e=[],n=[],s=i,r=i-Zi+1+Tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Zi?l=Tc[a-i+Zi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,d=1,E=new Float32Array(x*g*u),S=new Float32Array(m*g*u),v=new Float32Array(d*g*u);for(let w=0;w<u;w++){let A=w%3*2/3-1,M=w>2?0:-1,_=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];E.set(_,x*g*w),S.set(p,m*g*w);let y=[w,w,w,w,w,w];v.set(y,d*g*w)}let D=new Ue;D.setAttribute("position",new Re(E,x)),D.setAttribute("uv",new Re(S,m)),D.setAttribute("faceIndex",new Re(v,d)),t.push(D),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cc(i,t,e){let n=new Hn(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){let n=new Float32Array(gi),s=new U(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ic(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Pc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function em(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===da||l===fa,h=l===ns||l===is;if(c||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new $r(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new $r(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){let s={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let u=r.get(p);u&&(t.remove(u),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let g in u){let x=u[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){let p=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let E=u.array;x=u.version;for(let S=0,v=E.length;S<v;S+=3){let D=E[S+0],w=E[S+1],A=E[S+2];p.push(D,w,w,A,A,D)}}else if(g!==void 0){let E=g.array;x=g.version;for(let S=0,v=E.length/3-1;S<v;S+=3){let D=S+0,w=S+1,A=S+2;p.push(D,w,w,A,A,D)}}else return;let m=new(Mh(p)?Gr:Vr)(p,1);m.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let p=r.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,p*a,g),e.update(u,n,g))}function h(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];e.update(m,n,1)}function f(p,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,u[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,p,0,x,0,g);let d=0;for(let E=0;E<g;E++)d+=u[E]*x[E];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*D*4*f),A=new kr(w,v,D,f);A.type=Fn,A.needsUpdate=!0;let M=S*4;for(let y=0;y<f;y++){let I=m[y],k=d[y],N=E[y],R=v*D*4*y;for(let L=0;L<I.count;L++){let z=L*M;u===!0&&(s.fromBufferAttribute(I,L),w[R+z+0]=s.x,w[R+z+1]=s.y,w[R+z+2]=s.z,w[R+z+3]=0),g===!0&&(s.fromBufferAttribute(k,L),w[R+z+4]=s.x,w[R+z+5]=s.y,w[R+z+6]=s.z,w[R+z+7]=0),x===!0&&(s.fromBufferAttribute(N,L),w[R+z+8]=s.x,w[R+z+9]=s.y,w[R+z+10]=s.z,w[R+z+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:A,size:new mt(v,D)},n.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Yr=class extends Qe{constructor(t,e,n,s,r,a,o,l,c,h=ji){if(h!==ji&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=yi),n===void 0&&h===rs&&(n=ss),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wh=new Qe,Lc=new Yr(1,1),Th=new kr,Ah=new $a,Rh=new Xr,Dc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Le(e,n)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Le(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Le(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lc.compareFunction=vh,r=Lc):r=wh,e.setTexture2D(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ah,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Th,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wh,r[a])}function Wm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ah,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rh,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Th,r[a])}function $m(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return zm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},Ka=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}},ja=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ko=/(\w+)(\])?(\[|\.)?/g;function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function Ym(i,t,e){let n=i.name,s=n.length;for(Ko.lastIndex=0;;){let r=Ko.exec(n),a=Ko.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(e,c===void 0?new Ja(o,i,t):new Ka(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ja(o),Bc(e,f)),e=f}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ym(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zm=37297,Jm=0;function Km(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zc=new Jt;function jm(i){ne._getMatrix(zc,ne.workingColorSpace,i);let t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Km(i.getShaderSource(t),a)}else return s}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case wu:e="Linear";break;case Tu:e="Reinhard";break;case Au:e="Cineon";break;case Il:e="ACESFilmic";break;case Cu:e="AgX";break;case Iu:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vr=new U;function eg(){ne.getLuminanceCoefficients(vr);let i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Is(i){return i!==""}function Vc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(rg,ag)}var og=new Map;function ag(i,t){let e=jt[t];if(e===void 0){let n=og.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function fg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Su:t="ENVMAP_BLENDING_MIX";break;case Eu:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hg(e),c=ug(e),h=dg(e),f=fg(e),p=pg(e),u=ng(e),g=ig(r),x=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),d.length>0&&(d+=`
`)):(m=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),d=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?jt.tonemapping_pars_fragment:"",e.toneMapping!==ni?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),a=Qa(a),a=Vc(a,e),a=Gc(a,e),o=Qa(o),o=Vc(o,e),o=Gc(o,e),a=Wc(a),o=Wc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=E+m+a,v=E+d+o,D=kc(s,s.VERTEX_SHADER,S),w=kc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,D),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(D).trim(),R=s.getShaderInfoLog(w).trim(),L=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,w);else{let K=Hc(s,D,"vertex"),F=Hc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+K+`
`+F)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||R==="")&&(z=!1);z&&(I.diagnostics={runnable:L,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:R,prefix:d}})}s.deleteShader(D),s.deleteShader(w),M=new ts(s,x),_=sg(s,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=w,this}var gg=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function xg(i,t,e,n,s,r,a){let o=new Hr,l=new tl,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,I,k,N){let R=k.fog,L=N.geometry,z=_.isMeshStandardMaterial?k.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||z),F=K&&K.mapping===ho?K.image.height:null,Y=g[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=W!==void 0?W.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let kt,j,ht,Ct;if(Y){let re=Mn[Y];kt=re.vertexShader,j=re.fragmentShader}else kt=_.vertexShader,j=_.fragmentShader,l.update(_),ht=l.getVertexShaderID(_),Ct=l.getFragmentShaderID(_);let H=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),gt=N.isInstancedMesh===!0,pt=N.isBatchedMesh===!0,wt=!!_.map,et=!!_.matcap,rt=!!K,P=!!_.aoMap,Pt=!!_.lightMap,ot=!!_.bumpMap,It=!!_.normalMap,at=!!_.displacementMap,Ht=!!_.emissiveMap,xt=!!_.metalnessMap,C=!!_.roughnessMap,b=_.anisotropy>0,G=_.clearcoat>0,tt=_.dispersion>0,st=_.iridescence>0,Q=_.sheen>0,Nt=_.transmission>0,yt=b&&!!_.anisotropyMap,At=G&&!!_.clearcoatMap,te=G&&!!_.clearcoatNormalMap,lt=G&&!!_.clearcoatRoughnessMap,Lt=st&&!!_.iridescenceMap,_t=st&&!!_.iridescenceThicknessMap,Gt=Q&&!!_.sheenColorMap,Rt=Q&&!!_.sheenRoughnessMap,ee=!!_.specularMap,Yt=!!_.specularColorMap,he=!!_.specularIntensityMap,O=Nt&&!!_.transmissionMap,vt=Nt&&!!_.thicknessMap,J=!!_.gradientMap,it=!!_.alphaMap,Et=_.alphaTest>0,St=!!_.alphaHash,$t=!!_.extensions,ge=ni;_.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(ge=i.toneMapping);let we={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:j,defines:_.defines,customVertexShaderID:ht,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:pt,batchingColor:pt&&N._colorsTexture!==null,instancing:gt,instancingColor:gt&&N.instanceColor!==null,instancingMorph:gt&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ds,alphaToCoverage:!!_.alphaToCoverage,map:wt,matcap:et,envMap:rt,envMapMode:rt&&K.mapping,envMapCubeUVHeight:F,aoMap:P,lightMap:Pt,bumpMap:ot,normalMap:It,displacementMap:p&&at,emissiveMap:Ht,normalMapObjectSpace:It&&_.normalMapType===Uu,normalMapTangentSpace:It&&_.normalMapType===yh,metalnessMap:xt,roughnessMap:C,anisotropy:b,anisotropyMap:yt,clearcoat:G,clearcoatMap:At,clearcoatNormalMap:te,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:st,iridescenceMap:Lt,iridescenceThicknessMap:_t,sheen:Q,sheenColorMap:Gt,sheenRoughnessMap:Rt,specularMap:ee,specularColorMap:Yt,specularIntensityMap:he,transmission:Nt,transmissionMap:O,thicknessMap:vt,gradientMap:J,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:Et,alphaHash:St,combine:_.combine,mapUv:wt&&x(_.map.channel),aoMapUv:P&&x(_.aoMap.channel),lightMapUv:Pt&&x(_.lightMap.channel),bumpMapUv:ot&&x(_.bumpMap.channel),normalMapUv:It&&x(_.normalMap.channel),displacementMapUv:at&&x(_.displacementMap.channel),emissiveMapUv:Ht&&x(_.emissiveMap.channel),metalnessMapUv:xt&&x(_.metalnessMap.channel),roughnessMapUv:C&&x(_.roughnessMap.channel),anisotropyMapUv:yt&&x(_.anisotropyMap.channel),clearcoatMapUv:At&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(_.sheenRoughnessMap.channel),specularMapUv:ee&&x(_.specularMap.channel),specularColorMapUv:Yt&&x(_.specularColorMap.channel),specularIntensityMapUv:he&&x(_.specularIntensityMap.channel),transmissionMapUv:O&&x(_.transmissionMap.channel),thicknessMapUv:vt&&x(_.thicknessMap.channel),alphaMapUv:it&&x(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(wt||it),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:wt&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ue,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xe,flipSided:_.side===qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(E(y,_),S(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function E(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){let y=g[_.type],I;if(y){let k=Mn[y];I=od.clone(k.uniforms)}else I=_.uniforms;return I}function D(_,y){let I;for(let k=0,N=h.length;k<N;k++){let R=h[k];if(R.cacheKey===y){I=R,++I.usedTimes;break}}return I===void 0&&(I=new mg(i,y,_,r),h.push(I)),I}function w(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function M(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:D,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:M}}function _g(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $c(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,p,u,g,x,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),t++,d}function o(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?n.push(d):u.transparent===!0?s.push(d):e.push(d)}function l(f,p,u,g,x,m){let d=a(f,p,u,g,x,m);u.transmission>0?n.unshift(d):u.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,p){e.length>1&&e.sort(f||yg),n.length>1&&n.sort(p||qc),s.length>1&&s.sort(p||qc)}function h(){for(let f=t,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function vg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $c,i.set(n,[a])):s>=r.length?(a=new $c,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Kt};break;case"SpotLight":e={position:new U,direction:new U,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sg=0;function Eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wg(i){let t=new Mg,e=bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new _e,a=new _e;function o(c){let h=0,f=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,g=0,x=0,m=0,d=0,E=0,S=0,v=0,D=0,w=0,A=0;c.sort(Eg);for(let _=0,y=c.length;_<y;_++){let I=c[_],k=I.color,N=I.intensity,R=I.distance,L=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*N,f+=k.g*N,p+=k.b*N;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],N);A++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,F=e.get(I);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.directionalShadow[u]=F,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=I.shadow.matrix,E++}n.directional[u]=z,u++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(k).multiplyScalar(N),z.distance=R,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[x]=z;let K=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,K.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=K.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=L,v++}x++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(k).multiplyScalar(N),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let K=I.shadow,F=e.get(I);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(N),z.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let M=n.hash;(M.directionalLength!==u||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==m||M.hemiLength!==d||M.numDirectionalShadows!==E||M.numPointShadows!==S||M.numSpotShadows!==v||M.numSpotMaps!==D||M.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,M.directionalLength=u,M.pointLength=g,M.spotLength=x,M.rectAreaLength=m,M.hemiLength=d,M.numDirectionalShadows=E,M.numPointShadows=S,M.numSpotShadows=v,M.numSpotMaps=D,M.numLightProbes=A,n.version=Sg++)}function l(c,h){let f=0,p=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,E=c.length;d<E;d++){let S=c[d];if(S.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(S.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Yc(i){let t=new wg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yc(i),t.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nl=class extends Vn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new Fs,s=new mt,r=new mt,a=new Se,o=new nl({depthPacking:Du}),l=new il,c={},h=e.maxTextureSize,f={[ii]:qe,[qe]:ii,[Xe]:Xe},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oh;let d=this.type;this.render=function(w,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ei),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=d!==Un&&this.type===Un,R=d===Un&&this.type!==Un;for(let L=0,z=w.length;L<z;L++){let K=w[L],F=K.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||N===!0||R===!0){let nt=this.type!==Un?{minFilter:mn,magFilter:mn}:{};F.map!==null&&F.map.dispose(),F.map=new Hn(s.x,s.y,nt),F.map.texture.name=K.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let W=F.getViewportCount();for(let nt=0;nt<W;nt++){let dt=F.getViewport(nt);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),k.viewport(a),F.updateMatrices(K,nt),n=F.getFrustum(),v(A,M,F.camera,K,this.type)}F.isPointLightShadow!==!0&&this.type===Un&&E(F,M),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,I)};function E(w,A){let M=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Hn(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,M,p,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,M,u,x,null)}function S(w,A,M,_){let y=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)y=I;else if(y=M.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=y.uuid,N=A.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let L=R[N];L===void 0&&(L=y.clone(),R[N]=L,A.addEventListener("dispose",D)),y=L}if(y.visible=A.visible,y.wireframe=A.wireframe,_===Un?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=i.properties.get(y);k.light=M}return y}function v(w,A,M,_,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let N=t.update(w),R=w.material;if(Array.isArray(R)){let L=N.groups;for(let z=0,K=L.length;z<K;z++){let F=L[z],Y=R[F.materialIndex];if(Y&&Y.visible){let W=S(w,Y,_,y);w.onBeforeShadow(i,w,A,M,N,W,F),i.renderBufferDirect(M,null,N,W,w,F),w.onAfterShadow(i,w,A,M,N,W,F)}}}else if(R.visible){let L=S(w,R,_,y);w.onBeforeShadow(i,w,A,M,N,L,null),i.renderBufferDirect(M,null,N,L,w,null),w.onAfterShadow(i,w,A,M,N,L,null)}}let k=w.children;for(let N=0,R=k.length;N<R;N++)v(k[N],A,M,_,y)}function D(w){w.target.removeEventListener("dispose",D);for(let M in c){let _=c[M],y=w.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Ig={[ra]:oa,[aa]:ha,[la]:ua,[es]:ca,[oa]:ra,[ha]:aa,[ua]:la,[ca]:es};function Pg(i,t){function e(){let O=!1,vt=new Se,J=null,it=new Se(0,0,0,0);return{setMask:function(Et){J!==Et&&!O&&(i.colorMask(Et,Et,Et,Et),J=Et)},setLocked:function(Et){O=Et},setClear:function(Et,St,$t,ge,we){we===!0&&(Et*=ge,St*=ge,$t*=ge),vt.set(Et,St,$t,ge),it.equals(vt)===!1&&(i.clearColor(Et,St,$t,ge),it.copy(vt))},reset:function(){O=!1,J=null,it.set(-1,0,0,0)}}}function n(){let O=!1,vt=!1,J=null,it=null,Et=null;return{setReversed:function(St){if(vt!==St){let $t=t.get("EXT_clip_control");vt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let ge=Et;Et=null,this.setClear(ge)}vt=St},getReversed:function(){return vt},setTest:function(St){St?H(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(St){J!==St&&!O&&(i.depthMask(St),J=St)},setFunc:function(St){if(vt&&(St=Ig[St]),it!==St){switch(St){case ra:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=St}},setLocked:function(St){O=St},setClear:function(St){Et!==St&&(vt&&(St=1-St),i.clearDepth(St),Et=St)},reset:function(){O=!1,J=null,it=null,Et=null,vt=!1}}}function s(){let O=!1,vt=null,J=null,it=null,Et=null,St=null,$t=null,ge=null,we=null;return{setTest:function(re){O||(re?H(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(re){vt!==re&&!O&&(i.stencilMask(re),vt=re)},setFunc:function(re,Ge,cn){(J!==re||it!==Ge||Et!==cn)&&(i.stencilFunc(re,Ge,cn),J=re,it=Ge,Et=cn)},setOp:function(re,Ge,cn){(St!==re||$t!==Ge||ge!==cn)&&(i.stencilOp(re,Ge,cn),St=re,$t=Ge,ge=cn)},setLocked:function(re){O=re},setClear:function(re){we!==re&&(i.clearStencil(re),we=re)},reset:function(){O=!1,vt=null,J=null,it=null,Et=null,St=null,$t=null,ge=null,we=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,E=null,S=null,v=null,D=null,w=null,A=new Kt(0,0,0),M=0,_=!1,y=null,I=null,k=null,N=null,R=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=K>=1):F.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=K>=2);let Y=null,W={},nt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),kt=new Se().fromArray(nt),j=new Se().fromArray(dt);function ht(O,vt,J,it){let Et=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(vt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return St}let Ct={};Ct[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(i.DEPTH_TEST),a.setFunc(es),ot(!1),It(jl),H(i.CULL_FACE),P(ei);function H(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ut(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function gt(O,vt){return f[O]!==vt?(i.bindFramebuffer(O,vt),f[O]=vt,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=vt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function pt(O,vt){let J=u,it=!1;if(O){J=p.get(vt),J===void 0&&(J=[],p.set(vt,J));let Et=O.textures;if(J.length!==Et.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=Et.length;St<$t;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=Et.length,it=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,it=!0);it&&i.drawBuffers(J)}function wt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let et={[mi]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};et[lu]=i.MIN,et[cu]=i.MAX;let rt={[hu]:i.ZERO,[uu]:i.ONE,[du]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[vu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,vt,J,it,Et,St,$t,ge,we,re){if(O===ei){x===!0&&(ut(i.BLEND),x=!1);return}if(x===!1&&(H(i.BLEND),x=!0),O!==ru){if(O!==m||re!==_){if((d!==mi||v!==mi)&&(i.blendEquation(i.FUNC_ADD),d=mi,v=mi),re)switch(O){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,S=null,D=null,w=null,A.set(0,0,0),M=0,m=O,_=re}return}Et=Et||vt,St=St||J,$t=$t||it,(vt!==d||Et!==v)&&(i.blendEquationSeparate(et[vt],et[Et]),d=vt,v=Et),(J!==E||it!==S||St!==D||$t!==w)&&(i.blendFuncSeparate(rt[J],rt[it],rt[St],rt[$t]),E=J,S=it,D=St,w=$t),(ge.equals(A)===!1||we!==M)&&(i.blendColor(ge.r,ge.g,ge.b,we),A.copy(ge),M=we),m=O,_=!1}function Pt(O,vt){O.side===Xe?ut(i.CULL_FACE):H(i.CULL_FACE);let J=O.side===qe;vt&&(J=!J),ot(J),O.blending===Ki&&O.transparent===!1?P(ei):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;o.setTest(it),it&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function It(O){O!==nu?(H(i.CULL_FACE),O!==I&&(O===jl?i.cullFace(i.BACK):O===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),I=O}function at(O){O!==k&&(z&&i.lineWidth(O),k=O)}function Ht(O,vt,J){O?(H(i.POLYGON_OFFSET_FILL),(N!==vt||R!==J)&&(i.polygonOffset(vt,J),N=vt,R=J)):ut(i.POLYGON_OFFSET_FILL)}function xt(O){O?H(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+L-1),Y!==O&&(i.activeTexture(O),Y=O)}function b(O,vt,J){J===void 0&&(Y===null?J=i.TEXTURE0+L-1:J=Y);let it=W[J];it===void 0&&(it={type:void 0,texture:void 0},W[J]=it),(it.type!==O||it.texture!==vt)&&(Y!==J&&(i.activeTexture(J),Y=J),i.bindTexture(O,vt||Ct[O]),it.type=O,it.texture=vt)}function G(){let O=W[Y];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){kt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),kt.copy(O))}function Rt(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function ee(O,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let it=J.get(O);it===void 0&&(it=i.getUniformBlockIndex(vt,O.name),J.set(O,it))}function Yt(O,vt){let it=c.get(vt).get(O);l.get(vt)!==it&&(i.uniformBlockBinding(vt,it,O.__bindingPointIndex),l.set(vt,it))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,W={},f={},p=new WeakMap,u=[],g=null,x=!1,m=null,d=null,E=null,S=null,v=null,D=null,w=null,A=new Kt(0,0,0),M=0,_=!1,y=null,I=null,k=null,N=null,R=null,kt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:ut,bindFramebuffer:gt,drawBuffers:pt,useProgram:wt,setBlending:P,setMaterial:Pt,setFlipSided:ot,setCullFace:It,setLineWidth:at,setPolygonOffset:Ht,setScissorTest:xt,activeTexture:C,bindTexture:b,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:Lt,texImage3D:_t,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:te,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Nt,compressedTexSubImage2D:yt,compressedTexSubImage3D:At,scissor:Gt,viewport:Rt,reset:he}}function Zc(i,t,e,n){let s=Lg(n);switch(e){case dh:return i*t;case ph:return i*t;case mh:return i*t*2;case gh:return i*t/s.components*s.byteLength;case Ul:return i*t/s.components*s.byteLength;case xh:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case fh:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case ya:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case va:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ur:case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _h:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case zn:case ch:return{byteLength:1,components:1};case Ns:case hh:case Gs:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case yi:case Pl:case Fn:return{byteLength:4,components:1};case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return u?new OffscreenCanvas(C,b):Or("canvas")}function x(C,b,G){let tt=1,st=xt(C);if((st.width>G||st.height>G)&&(tt=G/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(tt*st.width),Nt=Math.floor(tt*st.height);f===void 0&&(f=g(Q,Nt));let yt=b?g(Q,Nt):f;return yt.width=Q,yt.height=Nt,yt.getContext("2d").drawImage(C,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Nt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,G,tt,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=b;if(b===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),b===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){let Nt=st?uo:ne.getTransfer(tt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Nt===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(C,b){let G;return C?b===null||b===yi||b===ss?G=i.DEPTH24_STENCIL8:b===Fn?G=i.DEPTH32F_STENCIL8:b===Ns&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===ss?G=i.DEPTH_COMPONENT24:b===Fn?G=i.DEPTH_COMPONENT32F:b===Ns&&(G=i.DEPTH_COMPONENT16),G}function D(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Ke?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){let b=C.target;b.removeEventListener("dispose",w),M(b),b.isVideoTexture&&h.delete(b)}function A(C){let b=C.target;b.removeEventListener("dispose",A),y(b)}function M(C){let b=n.get(C);if(b.__webglInit===void 0)return;let G=C.source,tt=p.get(G);if(tt){let st=tt[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&_(C),Object.keys(tt).length===0&&p.delete(G)}n.remove(C)}function _(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let G=C.source,tt=p.get(G);delete tt[b.__cacheKey],a.memory.textures--}function y(C){let b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let st=0;st<b.__webglFramebuffer[tt].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[tt][st]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=C.textures;for(let tt=0,st=G.length;tt<st;tt++){let Q=n.get(G[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[tt])}n.remove(C)}let I=0;function k(){I=0}function N(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function R(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function L(C,b){let G=n.get(C);if(C.isVideoTexture&&at(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function z(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function K(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function F(C,b){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ht(G,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Y={[pa]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},W={[mn]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},nt={[Nu]:i.NEVER,[Hu]:i.ALWAYS,[Fu]:i.LESS,[vh]:i.LEQUAL,[Ou]:i.EQUAL,[zu]:i.GEQUAL,[Bu]:i.GREATER,[ku]:i.NOTEQUAL};function dt(C,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ke||b.magFilter===bo||b.magFilter===tr||b.magFilter===_i||b.minFilter===Ke||b.minFilter===bo||b.minFilter===tr||b.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,W[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,W[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==tr&&b.minFilter!==_i||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function kt(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));let tt=b.source,st=p.get(tt);st===void 0&&(st={},p.set(tt,st));let Q=R(b);if(Q!==C.__cacheKey){st[Q]===void 0&&(st[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[Q].usedTimes++;let Nt=st[C.__cacheKey];Nt!==void 0&&(st[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&_(b)),C.__cacheKey=Q,C.__webglTexture=st[Q].texture}return G}function j(C,b,G){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let st=kt(C,b),Q=b.source;e.bindTexture(tt,C.__webglTexture,i.TEXTURE0+G);let Nt=n.get(Q);if(Q.version!==Nt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let yt=ne.getPrimaries(ne.workingColorSpace),At=b.colorSpace===Qn?null:ne.getPrimaries(b.colorSpace),te=b.colorSpace===Qn||yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let lt=x(b.image,!1,s.maxTextureSize);lt=Ht(b,lt);let Lt=r.convert(b.format,b.colorSpace),_t=r.convert(b.type),Gt=S(b.internalFormat,Lt,_t,b.colorSpace,b.isVideoTexture);dt(tt,b);let Rt,ee=b.mipmaps,Yt=b.isVideoTexture!==!0,he=Nt.__version===void 0||st===!0,O=Q.dataReady,vt=D(b,lt);if(b.isDepthTexture)Gt=v(b.format===rs,b.type),he&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Gt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Lt,_t,null));else if(b.isDataTexture)if(ee.length>0){Yt&&he&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ee[0].width,ee[0].height);for(let J=0,it=ee.length;J<it;J++)Rt=ee[J],Yt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Lt,_t,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Lt,_t,Rt.data);b.generateMipmaps=!1}else Yt?(he&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,lt.width,lt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Lt,_t,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,lt.width,lt.height,0,Lt,_t,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,ee[0].width,ee[0].height,lt.depth);for(let J=0,it=ee.length;J<it;J++)if(Rt=ee[J],b.format!==pn)if(Lt!==null)if(Yt){if(O)if(b.layerUpdates.size>0){let Et=Zc(Rt.width,Rt.height,b.format,b.type);for(let St of b.layerUpdates){let $t=Rt.data.subarray(St*Et/Rt.data.BYTES_PER_ELEMENT,(St+1)*Et/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,Rt.width,Rt.height,1,Lt,$t)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,lt.depth,Lt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,lt.depth,Lt,_t,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Rt.width,Rt.height,lt.depth,0,Lt,_t,Rt.data)}else{Yt&&he&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ee[0].width,ee[0].height);for(let J=0,it=ee.length;J<it;J++)Rt=ee[J],b.format!==pn?Lt!==null?Yt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Lt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Lt,_t,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Lt,_t,Rt.data)}else if(b.isDataArrayTexture)if(Yt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,lt.width,lt.height,lt.depth),O)if(b.layerUpdates.size>0){let J=Zc(lt.width,lt.height,b.format,b.type);for(let it of b.layerUpdates){let Et=lt.data.subarray(it*J/lt.data.BYTES_PER_ELEMENT,(it+1)*J/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,Lt,_t,Et)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Lt,_t,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,lt.width,lt.height,lt.depth,0,Lt,_t,lt.data);else if(b.isData3DTexture)Yt?(he&&e.texStorage3D(i.TEXTURE_3D,vt,Gt,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Lt,_t,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,lt.width,lt.height,lt.depth,0,Lt,_t,lt.data);else if(b.isFramebufferTexture){if(he)if(Yt)e.texStorage2D(i.TEXTURE_2D,vt,Gt,lt.width,lt.height);else{let J=lt.width,it=lt.height;for(let Et=0;Et<vt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Gt,J,it,0,Lt,_t,null),J>>=1,it>>=1}}else if(ee.length>0){if(Yt&&he){let J=xt(ee[0]);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}for(let J=0,it=ee.length;J<it;J++)Rt=ee[J],Yt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Lt,_t,Rt):e.texImage2D(i.TEXTURE_2D,J,Gt,Lt,_t,Rt);b.generateMipmaps=!1}else if(Yt){if(he){let J=xt(lt);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,_t,lt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Lt,_t,lt);m(b)&&d(tt),Nt.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ht(C,b,G){if(b.image.length!==6)return;let tt=kt(C,b),st=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let Q=n.get(st);if(st.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let Nt=ne.getPrimaries(ne.workingColorSpace),yt=b.colorSpace===Qn?null:ne.getPrimaries(b.colorSpace),At=b.colorSpace===Qn||Nt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let te=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,Lt=[];for(let it=0;it<6;it++)!te&&!lt?Lt[it]=x(b.image[it],!0,s.maxCubemapSize):Lt[it]=lt?b.image[it].image:b.image[it],Lt[it]=Ht(b,Lt[it]);let _t=Lt[0],Gt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),ee=S(b.internalFormat,Gt,Rt,b.colorSpace),Yt=b.isVideoTexture!==!0,he=Q.__version===void 0||tt===!0,O=st.dataReady,vt=D(b,_t);dt(i.TEXTURE_CUBE_MAP,b);let J;if(te){Yt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,_t.width,_t.height);for(let it=0;it<6;it++){J=Lt[it].mipmaps;for(let Et=0;Et<J.length;Et++){let St=J[Et];b.format!==pn?Gt!==null?Yt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,St.width,St.height,Gt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,ee,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,0,0,St.width,St.height,Gt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et,ee,St.width,St.height,0,Gt,Rt,St.data)}}}else{if(J=b.mipmaps,Yt&&he){J.length>0&&vt++;let it=xt(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ee,it.width,it.height)}for(let it=0;it<6;it++)if(lt){Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt[it].width,Lt[it].height,Gt,Rt,Lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ee,Lt[it].width,Lt[it].height,0,Gt,Rt,Lt[it].data);for(let Et=0;Et<J.length;Et++){let $t=J[Et].image[it].image;Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,$t.width,$t.height,Gt,Rt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,ee,$t.width,$t.height,0,Gt,Rt,$t.data)}}else{Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Gt,Rt,Lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ee,Gt,Rt,Lt[it]);for(let Et=0;Et<J.length;Et++){let St=J[Et];Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,0,0,Gt,Rt,St.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Et+1,ee,Gt,Rt,St.image[it])}}}m(b)&&d(i.TEXTURE_CUBE_MAP),Q.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ct(C,b,G,tt,st,Q){let Nt=r.convert(G.format,G.colorSpace),yt=r.convert(G.type),At=S(G.internalFormat,Nt,yt,G.colorSpace),te=n.get(b),lt=n.get(G);if(lt.__renderTarget=b,!te.__hasExternalTextures){let Lt=Math.max(1,b.width>>Q),_t=Math.max(1,b.height>>Q);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,At,Lt,_t,b.depth,0,Nt,yt,null):e.texImage2D(st,Q,At,Lt,_t,0,Nt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),It(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,st,lt.__webglTexture,0,ot(b)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,st,lt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(C,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let tt=b.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,Q=v(b.stencilBuffer,st),Nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=ot(b);It(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Q,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,C)}else{let tt=b.textures;for(let st=0;st<tt.length;st++){let Q=tt[st],Nt=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),At=S(Q.internalFormat,Nt,yt,Q.colorSpace),te=ot(b);G&&It(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,At,b.width,b.height):It(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);let st=tt.__webglTexture,Q=ot(b);if(b.depthTexture.format===ji)It(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(b.depthTexture.format===rs)It(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function gt(C){let b=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=tt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ut(b.__webglFramebuffer,C)}else if(G){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),H(b.__webglDepthbuffer[tt],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),H(b.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,b,G){let tt=n.get(C);b!==void 0&&Ct(tt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&gt(C)}function wt(C){let b=C.texture,G=n.get(C),tt=n.get(b);C.addEventListener("dispose",A);let st=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Nt=st.length>1;if(Nt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[yt]=[];for(let At=0;At<b.mipmaps.length;At++)G.__webglFramebuffer[yt][At]=i.createFramebuffer()}else G.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)G.__webglFramebuffer[yt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let yt=0,At=st.length;yt<At;yt++){let te=n.get(st[yt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&It(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let yt=0;yt<st.length;yt++){let At=st[yt];G.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[yt]);let te=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),Lt=S(At.internalFormat,te,lt,At.colorSpace,C.isXRRenderTarget===!0),_t=ot(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,Lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,G.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),H(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),dt(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Ct(G.__webglFramebuffer[yt][At],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else Ct(G.__webglFramebuffer[yt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(b)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let yt=0,At=st.length;yt<At;yt++){let te=st[yt],lt=n.get(te);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),dt(i.TEXTURE_2D,te),Ct(G.__webglFramebuffer,C,te,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(yt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,tt.__webglTexture),dt(yt,b),b.mipmaps&&b.mipmaps.length>0)for(let At=0;At<b.mipmaps.length;At++)Ct(G.__webglFramebuffer[At],C,b,i.COLOR_ATTACHMENT0,yt,At);else Ct(G.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,yt,0);m(b)&&d(yt),e.unbindTexture()}C.depthBuffer&&gt(C)}function et(C){let b=C.textures;for(let G=0,tt=b.length;G<tt;G++){let st=b[G];if(m(st)){let Q=E(C),Nt=n.get(st).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}let rt=[],P=[];function Pt(C){if(C.samples>0){if(It(C)===!1){let b=C.textures,G=C.width,tt=C.height,st=i.COLOR_BUFFER_BIT,Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(C),yt=b.length>1;if(yt)for(let At=0;At<b.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let At=0;At<b.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let te=n.get(b[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,st,i.NEAREST),l===!0&&(rt.length=0,P.length=0,rt.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let At=0;At<b.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[At]);let te=n.get(b[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ot(C){return Math.min(s.maxSamples,C.samples)}function It(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function at(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ht(C,b){let G=C.colorSpace,tt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ds&&G!==Qn&&(ne.getTransfer(G)===ue?(tt!==pn||st!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=F,this.rebindTextures=pt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=It}function Ug(i,t){function e(n,s=Qn){let r,a=ne.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Gs)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===fh)return i.RGB;if(n===pn)return i.RGBA;if(n===ph)return i.LUMINANCE;if(n===mh)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===xh)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===Ma||n===ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===Ma)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ba)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ur||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ur)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===ka||n===za||n===Ha)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ur)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sl=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ol=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,g=null,x=new rl,m=e.getContextAttributes(),d=null,E=null,S=[],v=[],D=new mt,w=null,A=new Ve;A.viewport=new Se;let M=new Ve;M.viewport=new Se;let _=[A,M],y=new sl,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=S[j];return ht===void 0&&(ht=new Ps,S[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=S[j];return ht===void 0&&(ht=new Ps,S[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=S[j];return ht===void 0&&(ht=new Ps,S[j]=ht),ht.getHandSpace()};function N(j){let ht=v.indexOf(j.inputSource);if(ht===-1)return;let Ct=S[ht];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||a),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function R(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",L);for(let j=0;j<S.length;j++){let ht=v[j];ht!==null&&(v[j]=null,S[j].disconnect(ht))}I=null,k=null,x.reset(),t.setRenderTarget(d),u=null,p=null,f=null,s=null,E=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",R),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Hn(u.framebufferWidth,u.framebufferHeight,{format:pn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,Ct=null,H=null;m.depth&&(H=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?rs:ji,Ct=m.stencil?ss:yi);let ut={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(ut),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new Hn(p.textureWidth,p.textureHeight,{format:pn,type:zn,depthTexture:new Yr(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(j){for(let ht=0;ht<j.removed.length;ht++){let Ct=j.removed[ht],H=v.indexOf(Ct);H>=0&&(v[H]=null,S[H].disconnect(Ct))}for(let ht=0;ht<j.added.length;ht++){let Ct=j.added[ht],H=v.indexOf(Ct);if(H===-1){for(let gt=0;gt<S.length;gt++)if(gt>=v.length){v.push(Ct),H=gt;break}else if(v[gt]===null){v[gt]=Ct,H=gt;break}if(H===-1)break}let ut=S[H];ut&&ut.connect(Ct)}}let z=new U,K=new U;function F(j,ht,Ct){z.setFromMatrixPosition(ht.matrixWorld),K.setFromMatrixPosition(Ct.matrixWorld);let H=z.distanceTo(K),ut=ht.projectionMatrix.elements,gt=Ct.projectionMatrix.elements,pt=ut[14]/(ut[10]-1),wt=ut[14]/(ut[10]+1),et=(ut[9]+1)/ut[5],rt=(ut[9]-1)/ut[5],P=(ut[8]-1)/ut[0],Pt=(gt[8]+1)/gt[0],ot=pt*P,It=pt*Pt,at=H/(-P+Pt),Ht=at*-P;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(at),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ut[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let xt=pt+at,C=wt+at,b=ot-Ht,G=It+(H-Ht),tt=et*wt/C*xt,st=rt*wt/C*xt;j.projectionMatrix.makePerspective(b,G,tt,st,xt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Y(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,Ct=j.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(Ct=x.depthFar)),y.near=M.near=A.near=ht,y.far=M.far=A.far=Ct,(I!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,k=y.far),A.layers.mask=j.layers.mask|2,M.layers.mask=j.layers.mask|4,y.layers.mask=A.layers.mask|M.layers.mask;let H=j.parent,ut=y.cameras;Y(y,H);for(let gt=0;gt<ut.length;gt++)Y(ut[gt],H);ut.length===2?F(y,A,M):y.projectionMatrix.copy(A.projectionMatrix),W(j,y,H)};function W(j,ht,Ct){Ct===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let nt=null;function dt(j,ht){if(h=ht.getViewerPose(c||a),g=ht,h!==null){let Ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let H=!1;Ct.length!==y.cameras.length&&(y.cameras.length=0,H=!0);for(let gt=0;gt<Ct.length;gt++){let pt=Ct[gt],wt=null;if(u!==null)wt=u.getViewport(pt);else{let rt=f.getViewSubImage(p,pt);wt=rt.viewport,gt===0&&(t.setRenderTargetTextures(E,rt.colorTexture,p.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(E))}let et=_[gt];et===void 0&&(et=new Ve,et.layers.enable(gt),et.viewport=new Se,_[gt]=et),et.matrix.fromArray(pt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(pt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(wt.x,wt.y,wt.width,wt.height),gt===0&&(y.matrix.copy(et.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),H===!0&&y.cameras.push(et)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let gt=f.getDepthInformation(Ct[0]);gt&&gt.isValid&&gt.texture&&x.init(t,gt,s.renderState)}}for(let Ct=0;Ct<S.length;Ct++){let H=v[Ct],ut=S[Ct];H!==null&&ut!==void 0&&ut.update(H,ht,c||a)}nt&&nt(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let kt=new Eh;kt.setAnimationLoop(dt),this.setAnimationLoop=function(j){nt=j},this.dispose=function(){}}},fi=new Sn,Bg=new _e;function kg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Sh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,S,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,E,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),S=E.envMap,v=E.envMapRotation;S&&(m.envMap.value=S,fi.copy(v),fi.x*=-1,fi.y*=-1,fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(fi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,E,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=S*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,S){let v=S.program;n.uniformBlockBinding(E,v)}function c(E,S){let v=s[E.id];v===void 0&&(g(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",m));let D=S.program;n.updateUBOMapping(E,D);let w=t.render.frame;r[E.id]!==w&&(p(E),r[E.id]=w)}function h(E){let S=f();E.__bindingPointIndex=S;let v=i.createBuffer(),D=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function f(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let S=s[E.id],v=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,A=v.length;w<A;w++){let M=Array.isArray(v[w])?v[w]:[v[w]];for(let _=0,y=M.length;_<y;_++){let I=M[_];if(u(I,w,_,D)===!0){let k=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],R=0;for(let L=0;L<N.length;L++){let z=N[L],K=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+R,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,R),R+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,S,v,D){let w=E.value,A=S+"_"+v;if(D[A]===void 0)return typeof w=="number"||typeof w=="boolean"?D[A]=w:D[A]=w.clone(),!0;{let M=D[A];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return D[A]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function g(E){let S=E.uniforms,v=0,D=16;for(let A=0,M=S.length;A<M;A++){let _=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,I=_.length;y<I;y++){let k=_[y],N=Array.isArray(k.value)?k.value:[k.value];for(let R=0,L=N.length;R<L;R++){let z=N[R],K=x(z),F=v%D,Y=F%K.boundary,W=F+Y;v+=Y,W!==0&&D-W<K.storage&&(v+=D-W),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=K.storage}}}let w=v%D;return w>0&&(v+=D-w),E.__size=v,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){let S=E.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Zr=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,E=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=ni,this.toneMappingExposure=1;let v=this,D=!1,w=0,A=0,M=null,_=-1,y=null,I=new Se,k=new Se,N=null,R=new Kt(0),L=0,z=e.width,K=e.height,F=1,Y=null,W=null,nt=new Se(0,0,z,K),dt=new Se(0,0,z,K),kt=!1,j=new Fs,ht=!1,Ct=!1,H=new _e,ut=new _e,gt=new U,pt=new Se,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function rt(){return M===null?F:1}let P=n;function Pt(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",St,!1),P===null){let B="webgl2";if(P=Pt(B,T),P===null)throw Pt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,It,at,Ht,xt,C,b,G,tt,st,Q,Nt,yt,At,te,lt,Lt,_t,Gt,Rt,ee,Yt,he,O;function vt(){ot=new nm(P),ot.init(),Yt=new Ug(P,ot),It=new Jp(P,ot,t,Yt),at=new Pg(P,ot),It.reverseDepthBuffer&&p&&at.buffers.depth.setReversed(!0),Ht=new rm(P),xt=new _g,C=new Dg(P,ot,at,xt,It,Yt,Ht),b=new jp(v),G=new em(v),tt=new ud(P),he=new Yp(P,tt),st=new im(P,tt,Ht,he),Q=new am(P,st,tt,Ht),Gt=new om(P,It,C),lt=new Kp(xt),Nt=new xg(v,b,G,ot,It,he,lt),yt=new kg(v,xt),At=new vg,te=new Tg(ot),_t=new $p(v,b,G,at,Q,u,l),Lt=new Cg(v,Q,It),O=new zg(P,Ht,It,at),Rt=new Zp(P,ot,Ht),ee=new sm(P,ot,Ht),Ht.programs=Nt.programs,v.capabilities=It,v.extensions=ot,v.properties=xt,v.renderLists=At,v.shadowMap=Lt,v.state=at,v.info=Ht}vt();let J=new ol(v,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(z,K,!1))},this.getSize=function(T){return T.set(z,K)},this.setSize=function(T,B,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,K=B,e.width=Math.floor(T*F),e.height=Math.floor(B*F),q===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(z*F,K*F).floor()},this.setDrawingBufferSize=function(T,B,q){z=T,K=B,F=q,e.width=Math.floor(T*q),e.height=Math.floor(B*q),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(nt)},this.setViewport=function(T,B,q,$){T.isVector4?nt.set(T.x,T.y,T.z,T.w):nt.set(T,B,q,$),at.viewport(I.copy(nt).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,B,q,$){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,B,q,$),at.scissor(k.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){at.setScissorTest(kt=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){W=T},this.getClearColor=function(T){return T.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(T=!0,B=!0,q=!0){let $=0;if(T){let V=!1;if(M!==null){let ft=M.texture.format;V=ft===Fl||ft===Nl||ft===Ul}if(V){let ft=M.texture.type,Tt=ft===zn||ft===yi||ft===Ns||ft===ss||ft===Ll||ft===Dl,Ft=_t.getClearColor(),Ot=_t.getClearAlpha(),qt=Ft.r,Zt=Ft.g,Bt=Ft.b;Tt?(g[0]=qt,g[1]=Zt,g[2]=Bt,g[3]=Ot,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=qt,x[1]=Zt,x[2]=Bt,x[3]=Ot,P.clearBufferiv(P.COLOR,0,x))}else $|=P.COLOR_BUFFER_BIT}B&&($|=P.DEPTH_BUFFER_BIT),q&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",St,!1),At.dispose(),te.dispose(),xt.dispose(),b.dispose(),G.dispose(),Q.dispose(),he.dispose(),O.dispose(),Nt.dispose(),J.dispose(),J.removeEventListener("sessionstart",js),J.removeEventListener("sessionend",Qs),X.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=Ht.autoReset,B=Lt.enabled,q=Lt.autoUpdate,$=Lt.needsUpdate,V=Lt.type;vt(),Ht.autoReset=T,Lt.enabled=B,Lt.autoUpdate=q,Lt.needsUpdate=$,Lt.type=V}function St(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let B=T.target;B.removeEventListener("dispose",$t),ge(B)}function ge(T){we(T),xt.remove(T)}function we(T){let B=xt.get(T).programs;B!==void 0&&(B.forEach(function(q){Nt.releaseProgram(q)}),T.isShaderMaterial&&Nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,q,$,V,ft){B===null&&(B=wt);let Tt=V.isMesh&&V.matrixWorld.determinant()<0,Ft=ye(T,B,q,$,V);at.setMaterial($,Tt);let Ot=q.index,qt=1;if($.wireframe===!0){if(Ot=st.getWireframeAttribute(q),Ot===void 0)return;qt=2}let Zt=q.drawRange,Bt=q.attributes.position,ie=Zt.start*qt,fe=(Zt.start+Zt.count)*qt;ft!==null&&(ie=Math.max(ie,ft.start*qt),fe=Math.min(fe,(ft.start+ft.count)*qt)),Ot!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Ot.count)):Bt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Bt.count));let pe=fe-ie;if(pe<0||pe===1/0)return;he.setup(V,$,Ft,q,Ot);let We,oe=Rt;if(Ot!==null&&(We=tt.get(Ot),oe=ee,oe.setIndex(We)),V.isMesh)$.wireframe===!0?(at.setLineWidth($.wireframeLinewidth*rt()),oe.setMode(P.LINES)):oe.setMode(P.TRIANGLES);else if(V.isLine){let zt=$.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*rt()),V.isLineSegments?oe.setMode(P.LINES):V.isLineLoop?oe.setMode(P.LINE_LOOP):oe.setMode(P.LINE_STRIP)}else V.isPoints?oe.setMode(P.POINTS):V.isSprite&&oe.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)oe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))oe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let zt=V._multiDrawStarts,Rn=V._multiDrawCounts,ae=V._multiDrawCount,hn=Ot?tt.get(Ot).bytesPerElement:1,Ii=xt.get($).currentProgram.getUniforms();for(let Ye=0;Ye<ae;Ye++)Ii.setValue(P,"_gl_DrawID",Ye),oe.render(zt[Ye]/hn,Rn[Ye])}else if(V.isInstancedMesh)oe.renderInstances(ie,pe,V.count);else if(q.isInstancedBufferGeometry){let zt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rn=Math.min(q.instanceCount,zt);oe.renderInstances(ie,pe,Rn)}else oe.render(ie,pe)};function re(T,B,q){T.transparent===!0&&T.side===Xe&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,ct(T,B,q),T.side=ii,T.needsUpdate=!0,ct(T,B,q),T.side=Xe):ct(T,B,q)}this.compile=function(T,B,q=null){q===null&&(q=T),d=te.get(q),d.init(B),S.push(d),q.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let $=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let Ft=ft[Tt];re(Ft,q,V),$.add(Ft)}else re(ft,q,V),$.add(ft)}),S.pop(),d=null,$},this.compileAsync=function(T,B,q=null){let $=this.compile(T,B,q);return new Promise(V=>{function ft(){if($.forEach(function(Tt){xt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){V(T);return}setTimeout(ft,10)}ot.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ge=null;function cn(T){Ge&&Ge(T)}function js(){X.stop()}function Qs(){X.start()}let X=new Eh;X.setAnimationLoop(cn),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(T){Ge=T,J.setAnimationLoop(T),T===null?X.stop():X.start()},J.addEventListener("sessionstart",js),J.addEventListener("sessionend",Qs),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,B,M),d=te.get(T,S.length),d.init(B),S.push(d),ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(ut),Ct=this.localClippingEnabled,ht=lt.init(this.clippingPlanes,Ct),m=At.get(T,E.length),m.init(),E.push(m),J.enabled===!0&&J.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&Z(ft,B,-1/0,v.sortObjects)}Z(T,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Y,W),et=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,et&&_t.addToRenderList(m,T),this.info.render.frame++,ht===!0&&lt.beginShadows();let q=d.state.shadowsArray;Lt.render(q,T,B),ht===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,V=m.transmissive;if(d.setupLights(),B.isArrayCamera){let ft=B.cameras;if(V.length>0)for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++){let Ot=ft[Tt];Dt($,V,T,Ot)}et&&_t.render(T);for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++){let Ot=ft[Tt];Mt(m,T,Ot,Ot.viewport)}}else V.length>0&&Dt($,V,T,B),et&&_t.render(T),Mt(m,T,B);M!==null&&(C.updateMultisampleRenderTarget(M),C.updateRenderTargetMipmap(M)),T.isScene===!0&&T.onAfterRender(v,T,B),he.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],ht===!0&&lt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Z(T,B,q,$){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){$&&pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ut);let Tt=Q.update(T),Ft=T.material;Ft.visible&&m.push(T,Tt,Ft,q,pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){let Tt=Q.update(T),Ft=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),pt.copy(Tt.boundingSphere.center)),pt.applyMatrix4(T.matrixWorld).applyMatrix4(ut)),Array.isArray(Ft)){let Ot=Tt.groups;for(let qt=0,Zt=Ot.length;qt<Zt;qt++){let Bt=Ot[qt],ie=Ft[Bt.materialIndex];ie&&ie.visible&&m.push(T,Tt,ie,q,pt.z,Bt)}}else Ft.visible&&m.push(T,Tt,Ft,q,pt.z,null)}}let ft=T.children;for(let Tt=0,Ft=ft.length;Tt<Ft;Tt++)Z(ft[Tt],B,q,$)}function Mt(T,B,q,$){let V=T.opaque,ft=T.transmissive,Tt=T.transparent;d.setupLightsView(q),ht===!0&&lt.setGlobalState(v.clippingPlanes,q),$&&at.viewport(I.copy($)),V.length>0&&Wt(V,B,q),ft.length>0&&Wt(ft,B,q),Tt.length>0&&Wt(Tt,B,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Dt(T,B,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Hn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Gs:zn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ft=d.state.transmissionRenderTarget[$.id],Tt=$.viewport||I;ft.setSize(Tt.z,Tt.w);let Ft=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(R),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),et&&_t.render(q);let Ot=v.toneMapping;v.toneMapping=ni;let qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),ht===!0&&lt.setGlobalState(v.clippingPlanes,$),Wt(T,q,$),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Bt=0,ie=B.length;Bt<ie;Bt++){let fe=B[Bt],pe=fe.object,We=fe.geometry,oe=fe.material,zt=fe.group;if(oe.side===Xe&&pe.layers.test($.layers)){let Rn=oe.side;oe.side=qe,oe.needsUpdate=!0,Xt(pe,q,$,We,oe,zt),oe.side=Rn,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}v.setRenderTarget(Ft),v.setClearColor(R,L),qt!==void 0&&($.viewport=qt),v.toneMapping=Ot}function Wt(T,B,q){let $=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ft=T.length;V<ft;V++){let Tt=T[V],Ft=Tt.object,Ot=Tt.geometry,qt=$===null?Tt.material:$,Zt=Tt.group;Ft.layers.test(q.layers)&&Xt(Ft,B,q,Ot,qt,Zt)}}function Xt(T,B,q,$,V,ft){T.onBeforeRender(v,B,q,$,V,ft),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(v,B,q,$,T,ft),V.transparent===!0&&V.side===Xe&&V.forceSinglePass===!1?(V.side=qe,V.needsUpdate=!0,v.renderBufferDirect(q,B,$,V,T,ft),V.side=ii,V.needsUpdate=!0,v.renderBufferDirect(q,B,$,V,T,ft),V.side=Xe):v.renderBufferDirect(q,B,$,V,T,ft),T.onAfterRender(v,B,q,$,V,ft)}function ct(T,B,q){B.isScene!==!0&&(B=wt);let $=xt.get(T),V=d.state.lights,ft=d.state.shadowsArray,Tt=V.state.version,Ft=Nt.getParameters(T,V.state,ft,B,q),Ot=Nt.getProgramCacheKey(Ft),qt=$.programs;$.environment=T.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",$t),qt=new Map,$.programs=qt);let Zt=qt.get(Ot);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===Tt)return ce(T,Ft),Zt}else Ft.uniforms=Nt.getUniforms(T),T.onBeforeCompile(Ft,v),Zt=Nt.acquireProgram(Ft,Ot),qt.set(Ot,Zt),$.uniforms=Ft.uniforms;let Bt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=lt.uniform),ce(T,Ft),$.needsLights=ai(T),$.lightsStateVersion=Tt,$.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.directionalShadowMap.value=V.state.directionalShadowMap,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotShadowMap.value=V.state.spotShadowMap,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMap.value=V.state.pointShadowMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function Vt(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ts.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function ce(T,B){let q=xt.get(T);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function ye(T,B,q,$,V){B.isScene!==!0&&(B=wt),C.resetTextureUnits();let ft=B.fog,Tt=$.isMeshStandardMaterial?B.environment:null,Ft=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ds,Ot=($.isMeshStandardMaterial?G:b).get($.envMap||Tt),qt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color,pe=ni;$.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(pe=v.toneMapping);let We=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,oe=We!==void 0?We.length:0,zt=xt.get($),Rn=d.state.lights;if(ht===!0&&(Ct===!0||T!==y)){let sn=T===y&&$.id===_;lt.setState($,T,sn)}let ae=!1;$.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Rn.state.version||zt.outputColorSpace!==Ft||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==Ot||$.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==lt.numPlanes||zt.numIntersection!==lt.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==Zt||zt.morphTargets!==Bt||zt.morphNormals!==ie||zt.morphColors!==fe||zt.toneMapping!==pe||zt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,zt.__version=$.version);let hn=zt.currentProgram;ae===!0&&(hn=ct($,B,V));let Ii=!1,Ye=!1,vs=!1,me=hn.getUniforms(),vn=zt.uniforms;if(at.useProgram(hn.program)&&(Ii=!0,Ye=!0,vs=!0),$.id!==_&&(_=$.id,Ye=!0),Ii||y!==T){at.buffers.depth.getReversed()?(H.copy(T.projectionMatrix),Xu(H),qu(H),me.setValue(P,"projectionMatrix",H)):me.setValue(P,"projectionMatrix",T.projectionMatrix),me.setValue(P,"viewMatrix",T.matrixWorldInverse);let Xn=me.map.cameraPosition;Xn!==void 0&&Xn.setValue(P,gt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&me.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ye=!0,vs=!0)}if(V.isSkinnedMesh){me.setOptional(P,V,"bindMatrix"),me.setOptional(P,V,"bindMatrixInverse");let sn=V.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),me.setValue(P,"boneTexture",sn.boneTexture,C))}V.isBatchedMesh&&(me.setOptional(P,V,"batchingTexture"),me.setValue(P,"batchingTexture",V._matricesTexture,C),me.setOptional(P,V,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",V._indirectTexture,C),me.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",V._colorsTexture,C));let Ms=q.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Gt.update(V,q,hn),(Ye||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,me.setValue(P,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(vn.envMap.value=Ot,vn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),Ye&&(me.setValue(P,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&An(vn,vs),ft&&$.fog===!0&&yt.refreshFogUniforms(vn,ft),yt.refreshMaterialUniforms(vn,$,F,K,d.state.transmissionRenderTarget[T.id]),ts.upload(P,Vt(zt),vn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ts.upload(P,Vt(zt),vn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&me.setValue(P,"center",V.center),me.setValue(P,"modelViewMatrix",V.modelViewMatrix),me.setValue(P,"normalMatrix",V.normalMatrix),me.setValue(P,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let sn=$.uniformsGroups;for(let Xn=0,qn=sn.length;Xn<qn;Xn++){let Kl=sn[Xn];O.update(Kl,hn),O.bind(Kl,hn)}}return hn}function An(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ai(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(T,B,q){xt.get(T.texture).__webglTexture=B,xt.get(T.depthTexture).__webglTexture=q;let $=xt.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let q=xt.get(T);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,q=0){M=T,w=B,A=q;let $=!0,V=null,ft=!1,Tt=!1;if(T){let Ot=xt.get(T);if(Ot.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Ot.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ot.__hasExternalTextures)C.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Bt=T.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&xt.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);let Zt=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[B])?V=Zt[B][q]:V=Zt[B],ft=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[q]:V=Zt,I.copy(T.viewport),k.copy(T.scissor),N=T.scissorTest}else I.copy(nt).multiplyScalar(F).floor(),k.copy(dt).multiplyScalar(F).floor(),N=kt;if(at.bindFramebuffer(P.FRAMEBUFFER,V)&&$&&at.drawBuffers(T,V),at.viewport(I),at.scissor(k),at.setScissorTest(N),ft){let Ot=xt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ot.__webglTexture,q)}else if(Tt){let Ot=xt.get(T.texture),qt=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,q||0,qt)}_=-1},this.readRenderTargetPixels=function(T,B,q,$,V,ft,Tt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ft=Ft[Tt]),Ft){at.bindFramebuffer(P.FRAMEBUFFER,Ft);try{let Ot=T.texture,qt=Ot.format,Zt=Ot.type;if(!It.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-$&&q>=0&&q<=T.height-V&&P.readPixels(B,q,$,V,Yt.convert(qt),Yt.convert(Zt),ft)}finally{let Ot=M!==null?xt.get(M).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,B,q,$,V,ft,Tt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ft=Ft[Tt]),Ft){let Ot=T.texture,qt=Ot.format,Zt=Ot.type;if(!It.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-$&&q>=0&&q<=T.height-V){at.bindFramebuffer(P.FRAMEBUFFER,Ft);let Bt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Bt),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(B,q,$,V,Yt.convert(qt),Yt.convert(Zt),0);let ie=M!==null?xt.get(M).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,ie);let fe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wu(P,fe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Bt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Bt),P.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,q=0){T.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let $=Math.pow(2,-q),V=Math.floor(T.image.width*$),ft=Math.floor(T.image.height*$),Tt=B!==null?B.x:0,Ft=B!==null?B.y:0;C.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Tt,Ft,V,ft),at.unbindTexture()},this.copyTextureToTexture=function(T,B,q=null,$=null,V=0){T.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],B=arguments[2],V=arguments[3]||0,q=null);let ft,Tt,Ft,Ot,qt,Zt,Bt,ie,fe,pe=T.isCompressedTexture?T.mipmaps[V]:T.image;q!==null?(ft=q.max.x-q.min.x,Tt=q.max.y-q.min.y,Ft=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,qt=q.min.y,Zt=q.isBox3?q.min.z:0):(ft=pe.width,Tt=pe.height,Ft=pe.depth||1,Ot=0,qt=0,Zt=0),$!==null?(Bt=$.x,ie=$.y,fe=$.z):(Bt=0,ie=0,fe=0);let We=Yt.convert(B.format),oe=Yt.convert(B.type),zt;B.isData3DTexture?(C.setTexture3D(B,0),zt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),zt=P.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),zt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=P.getParameter(P.UNPACK_ROW_LENGTH),ae=P.getParameter(P.UNPACK_IMAGE_HEIGHT),hn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ii=P.getParameter(P.UNPACK_SKIP_ROWS),Ye=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zt);let vs=T.isDataArrayTexture||T.isData3DTexture,me=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let vn=xt.get(T),Ms=xt.get(B),sn=xt.get(vn.__renderTarget),Xn=xt.get(Ms.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<Ft;qn++)vs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,V,Zt+qn),T.isDepthTexture?(me&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(B).__webglTexture,V,fe+qn),P.blitFramebuffer(Ot,qt,ft,Tt,Bt,ie,ft,Tt,P.DEPTH_BUFFER_BIT,P.NEAREST)):me?P.copyTexSubImage3D(zt,V,Bt,ie,fe+qn,Ot,qt,ft,Tt):P.copyTexSubImage2D(zt,V,Bt,ie,fe+qn,Ot,qt,ft,Tt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else me?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(zt,V,Bt,ie,fe,ft,Tt,Ft,We,oe,pe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,V,Bt,ie,fe,ft,Tt,Ft,We,pe.data):P.texSubImage3D(zt,V,Bt,ie,fe,ft,Tt,Ft,We,oe,pe):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,V,Bt,ie,ft,Tt,We,oe,pe.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,V,Bt,ie,pe.width,pe.height,We,pe.data):P.texSubImage2D(P.TEXTURE_2D,V,Bt,ie,ft,Tt,We,oe,pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Rn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae),P.pixelStorei(P.UNPACK_SKIP_PIXELS,hn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ii),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ye),V===0&&B.generateMipmaps&&P.generateMipmap(zt),at.unbindTexture()},this.copyTextureToTexture3D=function(T,B,q=null,$=null,V=0){return T.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,T=arguments[2],B=arguments[3],V=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,q,$,V)},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),at.unbindTexture()},this.resetState=function(){w=0,A=0,M=null,at.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Jr=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ze=new U,Kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$e=class extends Vn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xi,Ts=new U,qi=new U,$i=new U,Yi=new mt,As=new mt,Ch=new _e,Mr=new U,Rs=new U,br=new U,Jc=new mt,jo=new mt,Kc=new mt,en=class extends Ne{constructor(t=new $e){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new al(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new Kr(n,3,0,!1)),Xi.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),Ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-$i.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Sr(Mr.set(-.5,-.5,0),$i,a,qi,s,r),Sr(Rs.set(.5,-.5,0),$i,a,qi,s,r),Sr(br.set(.5,.5,0),$i,a,qi,s,r),Jc.set(0,0),jo.set(1,0),Kc.set(1,1);let o=t.ray.intersectTriangle(Mr,Rs,br,!1,Ts);if(o===null&&(Sr(Rs.set(-.5,.5,0),$i,a,qi,s,r),jo.set(0,1),o=t.ray.intersectTriangle(Mr,br,Rs,!1,Ts),o===null))return;let l=t.ray.origin.distanceTo(Ts);l<t.near||l>t.far||e.push({distance:l,point:Ts.clone(),uv:ti.getInterpolation(Ts,Mr,Rs,br,Jc,jo,Kc,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Sr(i,t,e,n,s,r){Yi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(As.x=r*Yi.x-s*Yi.y,As.y=s*Yi.x+r*Yi.y):As.copy(Yi),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Ch)}var Os=class extends Vn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jc=new _e,ll=new zr,Er=new os,wr=new U,ls=class extends Ne{constructor(t=new Ue,e=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;jc.copy(s).invert(),ll.copy(t.ray).applyMatrix4(jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,x=u;g<x;g++){let m=c.getX(g);wr.fromBufferAttribute(f,m),Qc(wr,m,l,s,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=p,x=u;g<x;g++)wr.fromBufferAttribute(f,g),Qc(wr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qc(i,t,e,n,s,r,a){let o=ll.distanceSqToPoint(i);if(o<e){let l=new U;ll.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var En=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,u=(a-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,l=new _e;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ke(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ke(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Bs=class extends an{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cl=class extends Bs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,u*=h,s(a,o,p,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Tr=new U,Qo=new Bl,ta=new Bl,ea=new Bl,hl=class extends an{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),c=Tr);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qo.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,x,m),ta.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,x,m),ea.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),ta.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),ea.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Qo.calc(l),ta.calc(l),ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function th(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Hg(i,t){let e=1-i;return e*e*t}function Vg(i,t){return 2*(1-i)*i*t}function Gg(i,t){return i*i*t}function Ls(i,t,e,n){return Hg(i,t)+Vg(i,e)+Gg(i,n)}function Wg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function qg(i,t){return 3*(1-i)*i*i*t}function $g(i,t){return i*i*i*t}function Ds(i,t,e,n,s){return Wg(i,t)+Xg(i,e)+qg(i,n)+$g(i,s)}var jr=class extends an{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,s.x,r.x,a.x,o.x),Ds(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ul=class extends an{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(t,s.x,r.x,a.x,o.x),Ds(t,s.y,r.y,a.y,o.y),Ds(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends an{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends an{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends an{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(t,s.x,r.x,a.x),Ls(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends an{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(t,s.x,r.x,a.x),Ls(t,s.y,r.y,a.y),Ls(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(th(o,l.x,c.x,h.x,f.x),th(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:hl,CubicBezierCurve:jr,CubicBezierCurve3:ul,EllipseCurve:Bs,LineCurve:Qr,LineCurve3:dl,QuadraticBezierCurve:to,QuadraticBezierCurve3:fl,SplineCurve:eo}),ml=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this}},no=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new jr(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Bs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var xn=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],g=0,x=[],m=n/2,d=0;E(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(u,2));function E(){let v=new U,D=new U,w=0,A=(e-t)/n;for(let M=0;M<=r;M++){let _=[],y=M/r,I=y*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,R=N*l+o,L=Math.sin(R),z=Math.cos(R);D.x=I*L,D.y=-y*n+m,D.z=I*z,f.push(D.x,D.y,D.z),v.set(L,A,z).normalize(),p.push(v.x,v.y,v.z),u.push(N,1-y),_.push(g++)}x.push(_)}for(let M=0;M<s;M++)for(let _=0;_<r;_++){let y=x[_][M],I=x[_+1][M],k=x[_+1][M+1],N=x[_][M+1];(t>0||_!==0)&&(h.push(y,I,N),w+=3),(e>0||_!==r-1)&&(h.push(I,k,N),w+=3)}c.addGroup(d,w,0),d+=w}function S(v){let D=g,w=new mt,A=new U,M=0,_=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*y,0),p.push(0,y,0),u.push(.5,.5),g++;let I=g;for(let k=0;k<=s;k++){let R=k/s*l+o,L=Math.cos(R),z=Math.sin(R);A.x=_*z,A.y=m*y,A.z=_*L,f.push(A.x,A.y,A.z),p.push(0,y,0),w.x=L*.5+.5,w.y=z*.5*y+.5,u.push(w.x,w.y),g++}for(let k=0;k<s;k++){let N=D+k,R=I+k;v===!0?h.push(R,R+1,N):h.push(R+1,R,N),M+=3}c.addGroup(d,M,v===!0?1:2),d+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cs=class i extends xn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let S=new U,v=new U,D=new U;for(let w=0;w<e.length;w+=3)u(e[w+0],S),u(e[w+1],v),u(e[w+2],D),l(S,v,D,E)}function l(E,S,v,D){let w=D+1,A=[];for(let M=0;M<=w;M++){A[M]=[];let _=E.clone().lerp(v,M/w),y=S.clone().lerp(v,M/w),I=w-M;for(let k=0;k<=I;k++)k===0&&M===w?A[M][k]=_:A[M][k]=_.clone().lerp(y,k/I)}for(let M=0;M<w;M++)for(let _=0;_<2*(w-M)-1;_++){let y=Math.floor(_/2);_%2===0?(p(A[M][y+1]),p(A[M+1][y]),p(A[M][y])):(p(A[M][y+1]),p(A[M+1][y+1]),p(A[M+1][y]))}}function c(E){let S=new U;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(E),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let E=new U;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];let v=m(E)/2/Math.PI+.5,D=d(E)/Math.PI+.5;a.push(v,1-D)}g(),f()}function f(){for(let E=0;E<a.length;E+=6){let S=a[E+0],v=a[E+2],D=a[E+4],w=Math.max(S,v,D),A=Math.min(S,v,D);w>.9&&A<.1&&(S<.2&&(a[E+0]+=1),v<.2&&(a[E+2]+=1),D<.2&&(a[E+4]+=1))}}function p(E){r.push(E.x,E.y,E.z)}function u(E,S){let v=E*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){let E=new U,S=new U,v=new U,D=new U,w=new mt,A=new mt,M=new mt;for(let _=0,y=0;_<r.length;_+=9,y+=6){E.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),w.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),M.set(a[y+4],a[y+5]),D.copy(E).add(S).add(v).divideScalar(3);let I=m(D);x(w,y+0,E,I),x(A,y+2,S,I),x(M,y+4,v,I)}}function x(E,S,v,D){D<0&&E.x===1&&(a[S]=E.x-1),v.x===0&&v.z===0&&(a[S]=D/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var bi=class extends no{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new no().fromJSON(s))}return this}},Yg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ih(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,p,u;if(n&&(r=Qg(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],p=i[g+1],f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>h&&(h=p);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return ks(r,a,e,o,l,u,0),a}};function Ih(i,t,e,n,s){let r,a;if(s===h0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=eh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=eh(r,i[r],i[r+1],a);return a&&po(a,a.next)&&(Hs(a),a=a.next),a}function Si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(po(e,e.next)||ve(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&s0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Jg(i,n,s,r):Zg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Hs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Kg(Si(i),t,e),ks(i,t,e,n,s,r,2)):a===2&&jg(i,t,e,n,s,r):ks(Si(i),t,e,n,s,r,1);break}}}function Zg(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,p=s>r?s>a?s:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&Ji(s,o,r,l,a,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,p=a.y,u=o<l?o<c?o:c:l<c?l:c,g=h<f?h<p?h:p:f<p?f:p,x=o>l?o>c?o:c:l>c?l:c,m=h>f?h>p?h:p:f>p?f:p,d=gl(u,g,t,e,n),E=gl(x,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=d&&v&&v.z<=E;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ji(o,h,l,f,c,p,S.x,S.y)&&ve(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ji(o,h,l,f,c,p,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=d;){if(S.x>=u&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ji(o,h,l,f,c,p,S.x,S.y)&&ve(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=E;){if(v.x>=u&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Ji(o,h,l,f,c,p,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Kg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!po(s,r)&&Ph(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hs(n),Hs(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function jg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&a0(a,o)){let l=Lh(a,o);a=Si(a,a.next),l=Si(l,l.next),ks(a,t,e,n,s,r,0),ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Qg(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ih(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(o0(c));for(s.sort(t0),r=0;r<s.length;r++)e=e0(s[r],e);return e}function t0(i,t){return i.x-t.x}function e0(i,t){let e=n0(i,t);if(!e)return t;let n=Lh(e,i);return Si(n,n.next),Si(e,e.next)}function n0(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ji(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),zs(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&i0(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function i0(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function s0(i,t,e,n){let s=i;do s.z===0&&(s.z=gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ji(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function a0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l0(i,t)&&(zs(i,t)&&zs(t,i)&&c0(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||po(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function po(i,t){return i.x===t.x&&i.y===t.y}function Ph(i,t,e,n){let s=Rr(ve(i,t,e)),r=Rr(ve(i,t,n)),a=Rr(ve(e,n,i)),o=Rr(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Ar(i,e,t)||r===0&&Ar(i,n,t)||a===0&&Ar(e,i,n)||o===0&&Ar(e,t,n))}function Ar(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rr(i){return i>0?1:i<0?-1:0}function l0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ph(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function c0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lh(i,t){let e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eh(i,t,e,n){let s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nh(t),ih(n,t);let a=t.length;e.forEach(nh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ih(n,e[l]);let o=Yg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ih(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends Ue{constructor(t=new bi([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:u0,S,v=!1,D,w,A,M;d&&(S=d.getSpacedPoints(h),v=!0,p=!1,D=d.computeFrenetFrames(h,!1),w=new U,A=new U,M=new U),p||(m=0,u=0,g=0,x=0);let _=o.extractPoints(c),y=_.shape,I=_.holes;if(!Us.isClockWise(y)){y=y.reverse();for(let et=0,rt=I.length;et<rt;et++){let P=I[et];Us.isClockWise(P)&&(I[et]=P.reverse())}}let N=Us.triangulateShape(y,I),R=y;for(let et=0,rt=I.length;et<rt;et++){let P=I[et];y=y.concat(P)}function L(et,rt,P){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(rt,P)}let z=y.length,K=N.length;function F(et,rt,P){let Pt,ot,It,at=et.x-rt.x,Ht=et.y-rt.y,xt=P.x-et.x,C=P.y-et.y,b=at*at+Ht*Ht,G=at*C-Ht*xt;if(Math.abs(G)>Number.EPSILON){let tt=Math.sqrt(b),st=Math.sqrt(xt*xt+C*C),Q=rt.x-Ht/tt,Nt=rt.y+at/tt,yt=P.x-C/st,At=P.y+xt/st,te=((yt-Q)*C-(At-Nt)*xt)/(at*C-Ht*xt);Pt=Q+at*te-et.x,ot=Nt+Ht*te-et.y;let lt=Pt*Pt+ot*ot;if(lt<=2)return new mt(Pt,ot);It=Math.sqrt(lt/2)}else{let tt=!1;at>Number.EPSILON?xt>Number.EPSILON&&(tt=!0):at<-Number.EPSILON?xt<-Number.EPSILON&&(tt=!0):Math.sign(Ht)===Math.sign(C)&&(tt=!0),tt?(Pt=-Ht,ot=at,It=Math.sqrt(b)):(Pt=at,ot=Ht,It=Math.sqrt(b/2))}return new mt(Pt/It,ot/It)}let Y=[];for(let et=0,rt=R.length,P=rt-1,Pt=et+1;et<rt;et++,P++,Pt++)P===rt&&(P=0),Pt===rt&&(Pt=0),Y[et]=F(R[et],R[P],R[Pt]);let W=[],nt,dt=Y.concat();for(let et=0,rt=I.length;et<rt;et++){let P=I[et];nt=[];for(let Pt=0,ot=P.length,It=ot-1,at=Pt+1;Pt<ot;Pt++,It++,at++)It===ot&&(It=0),at===ot&&(at=0),nt[Pt]=F(P[Pt],P[It],P[at]);W.push(nt),dt=dt.concat(nt)}for(let et=0;et<m;et++){let rt=et/m,P=u*Math.cos(rt*Math.PI/2),Pt=g*Math.sin(rt*Math.PI/2)+x;for(let ot=0,It=R.length;ot<It;ot++){let at=L(R[ot],Y[ot],Pt);H(at.x,at.y,-P)}for(let ot=0,It=I.length;ot<It;ot++){let at=I[ot];nt=W[ot];for(let Ht=0,xt=at.length;Ht<xt;Ht++){let C=L(at[Ht],nt[Ht],Pt);H(C.x,C.y,-P)}}}let kt=g+x;for(let et=0;et<z;et++){let rt=p?L(y[et],dt[et],kt):y[et];v?(A.copy(D.normals[0]).multiplyScalar(rt.x),w.copy(D.binormals[0]).multiplyScalar(rt.y),M.copy(S[0]).add(A).add(w),H(M.x,M.y,M.z)):H(rt.x,rt.y,0)}for(let et=1;et<=h;et++)for(let rt=0;rt<z;rt++){let P=p?L(y[rt],dt[rt],kt):y[rt];v?(A.copy(D.normals[et]).multiplyScalar(P.x),w.copy(D.binormals[et]).multiplyScalar(P.y),M.copy(S[et]).add(A).add(w),H(M.x,M.y,M.z)):H(P.x,P.y,f/h*et)}for(let et=m-1;et>=0;et--){let rt=et/m,P=u*Math.cos(rt*Math.PI/2),Pt=g*Math.sin(rt*Math.PI/2)+x;for(let ot=0,It=R.length;ot<It;ot++){let at=L(R[ot],Y[ot],Pt);H(at.x,at.y,f+P)}for(let ot=0,It=I.length;ot<It;ot++){let at=I[ot];nt=W[ot];for(let Ht=0,xt=at.length;Ht<xt;Ht++){let C=L(at[Ht],nt[Ht],Pt);v?H(C.x,C.y+S[h-1].y,S[h-1].x+P):H(C.x,C.y,f+P)}}}j(),ht();function j(){let et=s.length/3;if(p){let rt=0,P=z*rt;for(let Pt=0;Pt<K;Pt++){let ot=N[Pt];ut(ot[2]+P,ot[1]+P,ot[0]+P)}rt=h+m*2,P=z*rt;for(let Pt=0;Pt<K;Pt++){let ot=N[Pt];ut(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let rt=0;rt<K;rt++){let P=N[rt];ut(P[2],P[1],P[0])}for(let rt=0;rt<K;rt++){let P=N[rt];ut(P[0]+z*h,P[1]+z*h,P[2]+z*h)}}n.addGroup(et,s.length/3-et,0)}function ht(){let et=s.length/3,rt=0;Ct(R,rt),rt+=R.length;for(let P=0,Pt=I.length;P<Pt;P++){let ot=I[P];Ct(ot,rt),rt+=ot.length}n.addGroup(et,s.length/3-et,1)}function Ct(et,rt){let P=et.length;for(;--P>=0;){let Pt=P,ot=P-1;ot<0&&(ot=et.length-1);for(let It=0,at=h+m*2;It<at;It++){let Ht=z*It,xt=z*(It+1),C=rt+Pt+Ht,b=rt+ot+Ht,G=rt+ot+xt,tt=rt+Pt+xt;gt(C,b,G,tt)}}}function H(et,rt,P){l.push(et),l.push(rt),l.push(P)}function ut(et,rt,P){pt(et),pt(rt),pt(P);let Pt=s.length/3,ot=E.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);wt(ot[0]),wt(ot[1]),wt(ot[2])}function gt(et,rt,P,Pt){pt(et),pt(rt),pt(Pt),pt(rt),pt(P),pt(Pt);let ot=s.length/3,It=E.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);wt(It[0]),wt(It[1]),wt(It[3]),wt(It[1]),wt(It[2]),wt(It[3])}function pt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function wt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return d0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},u0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,a),new mt(o,l),new mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[s*3],u=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new mt(a,1-l),new mt(c,1-f),new mt(p,1-g),new mt(x,1-d)]:[new mt(o,1-l),new mt(h,1-f),new mt(u,1-g),new mt(m,1-d)]}};function d0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ro=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oo=class i extends io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var nn=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,p=new U,u=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let E=[],S=d/n,v=0;d===0&&a===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let w=D/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+S*o),f.y=t*Math.cos(a+S*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+S*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(w+v,1-S),E.push(c++)}h.push(E)}for(let d=0;d<n;d++)for(let E=0;E<e;E++){let S=h[d][E+1],v=h[d][E],D=h[d+1][E],w=h[d+1][E+1];(d!==0||a>0)&&u.push(S,v,w),(d!==n-1||l<Math.PI)&&u.push(v,D,w)}this.setIndex(u),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hs=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new U,f=new U,p=new U;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let x=g/s*r,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let x=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,d=(s+1)*(u-1)+g,E=(s+1)*u+g;a.push(x,m,E),a.push(m,d,E)}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ce=class extends Vn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Cr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function f0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=t,o=2*e-n;break;case ic:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=t,l=2*n-e;break;case ic:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,E=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-u)*m+(1.5+u)*x+.5*g,v=u*m-u*x;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+E*a[c+D]+S*a[l+D]+v*a[f+D];return r}},yl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},vl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return So}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,p=f-n,u=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Va;var Ei=class extends _n{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Nr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends _n{};Ml.prototype.ValueTypeName="color";var bl=class extends _n{};bl.prototype.ValueTypeName="number";var Sl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends _n{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends _n{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Nr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends _n{};El.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},p0=new wl,Tl=class{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},co=class extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},na=new _e,sh=new U,rh=new U,Al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rl=class extends Al{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",m0=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",g0="[^"+kl.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",zl),_0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),M0=new RegExp("^"+x0+_0+y0+v0+"$"),b0=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let e=M0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Cl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qs="typing-guardian-save-v1",Ie=[{id:"letters",name:"\u5B57\u6BCD\u661F\u4E91",short:"\u5B57\u6BCD",kind:"letters",model:"meteor",colors:{a:"#6a3df5",b:"#1b1050",accent:"#c9b6ff",glow:"#ff8a3d",bolt:"#9df2ff"}},{id:"words",name:"\u5355\u8BCD\u661F\u7403",short:"\u5355\u8BCD",kind:"en",model:"saucer",colors:{a:"#0e8a78",b:"#04283a",accent:"#8df5dc",glow:"#ffe066",bolt:"#b6ff8a"}},{id:"hanzi",name:"\u6C49\u5B57\u661F\u57DF",short:"\u5355\u5B57",kind:"hanzi",model:"crystal",colors:{a:"#9a1f7a",b:"#2a0a3a",accent:"#ff9be0",glow:"#7cf5ff",bolt:"#ffc7f5"}},{id:"zh",name:"\u8BCD\u8BED\u94F6\u6CB3",short:"\u8BCD\u8BED",kind:"zh",model:"comet",colors:{a:"#b5461a",b:"#3a1206",accent:"#ffc98a",glow:"#ff6b8a",bolt:"#ffd36b"}}],se=(i,t,e)=>({tier:i,idx:t,n:i*8+t+1,boss:t===7,simultaneous:1,kind:Ie[i].kind,...e}),le=[se(0,0,{name:"\u4E3B\u952E\u4F4D\u533A",teach:"asdfjkl",letters:"asdfjkl",fall:23,count:10,gap:4.6,tip:"\u4E24\u53EA\u624B\u7684\u98DF\u6307\u5206\u522B\u653E\u5728 F \u548C J \u7684\u51F8\u8D77\u4E0A\uFF0C\u5176\u5B83\u624B\u6307\u4F9D\u6B21\u6392\u5F00\u3002"}),se(0,1,{name:"\u4E3B\u952E\u4F4D\u590D\u4E60",teach:"asdfjkl",letters:"asdfjkl",simultaneous:2,fall:19,count:12,gap:4,tip:"\u773C\u775B\u770B\u5C4F\u5E55\uFF0C\u624B\u6307\u8BB0\u4F4F\u6BCF\u4E2A\u952E\u7684\u4F4D\u7F6E\u3002"}),se(0,2,{name:"\u4E0A\u6392\u952E",teach:"qwertyuiop",letters:"qwertyuiop",fall:21,count:12,gap:4.2,tip:"\u624B\u6307\u4ECE\u57FA\u51C6\u952E\u5F80\u5DE6\u4E0A\u3001\u53F3\u4E0A\u4F38\u5C55\uFF0C\u6253\u5B8C\u56DE\u5230 F \u548C J\u3002"}),se(0,3,{name:"\u4E0A\u6392\u590D\u4E60",teach:"qwertyuiopasdfjkl",letters:"qwertyuiopasdfjkl",simultaneous:2,fall:18,count:12,gap:4,tip:"\u5148\u770B\u6E05\u5B57\u6BCD\uFF0C\u518D\u60F3\u7528\u54EA\u6839\u624B\u6307\u3002"}),se(0,4,{name:"\u4E0B\u6392\u952E",teach:"zxcvbnm",letters:"zxcvbnm",fall:21,count:12,gap:4.2,tip:"\u624B\u6307\u4ECE\u57FA\u51C6\u952E\u5F80\u5DE6\u4E0B\u3001\u53F3\u4E0B\u4F38\u3002\u98DF\u6307\u8D1F\u8D23\u7684\u952E\u6700\u591A\uFF0C\u8981\u591A\u7EC3\u3002"}),se(0,5,{name:"\u4E0B\u6392\u590D\u4E60",teach:"abcdefghijklmnopqrstuvwxyz",letters:"abcdefghijklmnopqrstuvwxyz",simultaneous:2,fall:16,count:14,gap:3.8,tip:"\u5168\u90E8\u5B57\u6BCD\u90FD\u51FA\u6765\u4E86\u3002\u6162\u6162\u6253\uFF0C\u6253\u51C6\u6700\u91CD\u8981\u3002"}),se(0,6,{name:"\u5927\u5C0F\u5199\u914D\u5BF9",teach:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",letters:"abcdefghijklmnopqrstuvwxyz",simultaneous:2,fall:14,count:14,gap:3.6,upper:!0,tip:"\u5C4F\u5E55\u4E0A\u662F\u5927\u5199\u5B57\u6BCD\uFF0C\u952E\u76D8\u4E0A\u6253\u5BF9\u5E94\u7684\u5C0F\u5199\u952E\u5C31\u884C\uFF0C\u4E0D\u7528\u6309 Shift\u3002"}),se(0,7,{name:"\u5B57\u6BCD\u6BCD\u8230",teach:"\u5B57\u6BCD\u4E32",letters:"abcdefghijklmnopqrstuvwxyz",fall:26,gap:9,boss:{segments:4,segLen:[5,6]},tip:"\u6BCD\u8230\u4F1A\u4E00\u6BB5\u4E00\u6BB5\u7ED9\u51FA\u5B57\u6BCD\u4E32\uFF0C\u6253\u5B8C\u6240\u6709\u6BB5\u843D\u5C31\u80FD\u51FB\u8D25\u5B83\uFF01\u5C0F\u5FC3\u5B83\u7684\u84C4\u80FD\u70AE\u3002"}),se(1,0,{name:"\u4E09\u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD",teach:"cat \xB7 dog \xB7 sun",kind:"en",len:[3,3],fall:21,count:10,gap:4.6,tip:"\u5148\u770B\u5355\u8BCD\u7684\u7B2C\u4E00\u4E2A\u5B57\u6BCD\uFF0C\u6253\u5B8C\u4E00\u4E2A\u518D\u6253\u4E0B\u4E00\u4E2A\u3002"}),se(1,1,{name:"\u56DB\u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD",teach:"fish \xB7 bird \xB7 tree",kind:"en",len:[4,4],fall:19,count:12,gap:4.2,tip:"\u9047\u5230\u53CC\u5199\u7684\u5B57\u6BCD\uFF08\u6BD4\u5982 ee\u3001oo\uFF09\u8981\u6309\u4E24\u4E0B\u3002"}),se(1,2,{name:"\u4E94\u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD",teach:"apple \xB7 tiger \xB7 water",kind:"en",len:[5,5],fall:17,count:12,gap:4.2,tip:"\u624B\u6307\u4ECE\u57FA\u51C6\u952E\u51FA\u53D1\uFF0C\u6253\u5B8C\u4E00\u4E2A\u5355\u8BCD\u56DE\u5230 F \u548C J\u3002"}),se(1,3,{name:"\u4E24\u4E2A\u4E00\u8D77\u6253",teach:"3 \u2013 5 \u4E2A\u5B57\u6BCD \xB7 \u540C\u65F6\u4E24\u4E2A",kind:"en",len:[3,5],simultaneous:2,fall:16,count:12,gap:4,tip:"\u4E24\u9897\u6D41\u661F\u7684\u5F00\u5934\u5B57\u6BCD\u4E0D\u4E00\u6837\uFF0C\u60F3\u6253\u54EA\u4E2A\u5C31\u5148\u6253\u5B83\u7684\u7B2C\u4E00\u4E2A\u5B57\u6BCD\u3002"}),se(1,4,{name:"\u516D\u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD",teach:"banana \xB7 rocket \xB7 school",kind:"en",len:[6,6],fall:16,count:12,gap:4.2,tip:"\u5355\u8BCD\u53D8\u957F\u4E86\uFF0C\u4E00\u4E2A\u5B57\u6BCD\u4E00\u4E2A\u5B57\u6BCD\u6765\uFF0C\u4E0D\u8981\u6025\u3002"}),se(1,5,{name:"\u5E38\u89C1\u5B57\u6BCD\u7EC4\u5408",teach:"ee \xB7 oo \xB7 th \xB7 sh \xB7 ch",kind:"en",len:[6,7],filter:"combo",simultaneous:2,fall:15,count:14,gap:3.8,tip:"\u6CE8\u610F th\u3001sh\u3001ch \u8FD9\u4E9B\u603B\u662F\u5728\u4E00\u8D77\u51FA\u73B0\u7684\u5B57\u6BCD\u3002"}),se(1,6,{name:"\u957F\u5355\u8BCD\u51B2\u950B",teach:"7 \u2013 9 \u4E2A\u5B57\u6BCD \xB7 \u540C\u65F6\u4E09\u4E2A",kind:"en",len:[7,9],simultaneous:3,fall:13,count:14,gap:3.4,tip:"\u5148\u6253\u79BB\u9632\u7EBF\u6700\u8FD1\u7684\u90A3\u4E00\u9897\u3002"}),se(1,7,{name:"\u5355\u8BCD\u6BCD\u8230",teach:"\u957F\u5355\u8BCD",kind:"en",fall:26,gap:9,boss:{segments:4,segLen:[7,9]},tip:"\u6BCD\u8230\u6302\u7740\u4E00\u4E2A\u4E2A\u957F\u5355\u8BCD\uFF0C\u9010\u6BB5\u6253\u6389\u5B83\uFF01\u5C0F\u5FC3\u5B83\u7684\u84C4\u80FD\u70AE\u3002"}),se(2,0,{name:"\u77ED\u62FC\u97F3",teach:"\u9A6C \xB7 \u7C73 \xB7 \u65E5 \xB7 \u82B1",kind:"hanzi",len:[2,3],fall:21,count:10,gap:4.6,tip:"\u770B\u6C49\u5B57\u4E0B\u9762\u7684\u62FC\u97F3\uFF0C\u4E00\u4E2A\u5B57\u6BCD\u4E00\u4E2A\u5B57\u6BCD\u6253\u3002"}),se(2,1,{name:"\u56DB\u4E2A\u5B57\u6BCD\u7684\u62FC\u97F3",teach:"\u5C71 \xB7 \u6C34 \xB7 \u9E1F \xB7 \u661F",kind:"hanzi",len:[4,4],fall:19,count:12,gap:4.2,tip:"zh\u3001ch\u3001sh \u662F\u4E00\u4E2A\u58F0\u6BCD\uFF0C\u8981\u8FDE\u7740\u6253\u4E09\u4E2A\u5B57\u6BCD\u3002"}),se(2,2,{name:"\u7FD8\u820C\u97F3\u548C\u590D\u97F5\u6BCD",teach:"zh \xB7 ch \xB7 sh \xB7 ang \xB7 ing",kind:"hanzi",len:[4,5],filter:"zhchsh",fall:17,count:12,gap:4.2,tip:"\u7FD8\u820C\u97F3 zh\u3001ch\u3001sh \u5F00\u5934\u7684\u5B57\uFF0C\u5148\u628A\u58F0\u6BCD\u6253\u5B8C\u3002"}),se(2,3,{name:"\u4E24\u4E2A\u4E00\u8D77\u6253",teach:"\u5355\u5B57 \xB7 \u540C\u65F6\u4E24\u4E2A",kind:"hanzi",len:[2,5],simultaneous:2,fall:16,count:12,gap:4,tip:"\u4E24\u9897\u6676\u4F53\u7684\u62FC\u97F3\u5F00\u5934\u4E0D\u4E00\u6837\uFF0C\u5148\u6253\u54EA\u4E2A\u7684\u5F00\u5934\u5C31\u9501\u5B9A\u54EA\u4E2A\u3002"}),se(2,4,{name:"\u957F\u62FC\u97F3",teach:"\u53CC \xB7 \u5E8A \xB7 \u4EAE \xB7 \u4E2D",kind:"hanzi",len:[5,6],fall:15,count:12,gap:4.2,tip:"\u62FC\u97F3\u957F\u4E86\u5BB9\u6613\u6F0F\u5B57\u6BCD\uFF0C\u5634\u91CC\u53EF\u4EE5\u5C0F\u58F0\u5FF5\u7740\u62FC\u3002"}),se(2,5,{name:"\u957F\u62FC\u97F3 \xB7 \u4E24\u4E2A\u4E00\u8D77\u6253",teach:"\u957F\u62FC\u97F3 \xB7 \u540C\u65F6\u4E24\u4E2A",kind:"hanzi",len:[4,6],simultaneous:2,fall:14,count:14,gap:3.8,tip:"\u5148\u6253\u79BB\u9632\u7EBF\u6700\u8FD1\u7684\u90A3\u4E00\u9897\u3002"}),se(2,6,{name:"\u6C49\u5B57\u6D41\u661F\u96E8",teach:"\u5168\u90E8\u5355\u5B57 \xB7 \u540C\u65F6\u4E09\u4E2A",kind:"hanzi",len:[2,6],simultaneous:3,fall:12,count:14,gap:3.4,tip:"\u6700\u591A\u4E09\u9897\u540C\u65F6\u51FA\u73B0\uFF0C\u770B\u6E05\u62FC\u97F3\u518D\u51FA\u624B\u3002"}),se(2,7,{name:"\u6C49\u5B57\u6BCD\u8230",teach:"\u5355\u5B57",kind:"hanzi",fall:26,gap:9,boss:{segments:4,segLen:[4,6]},tip:"\u6BCD\u8230\u6BCF\u6BB5\u6302\u7740\u4E00\u4E2A\u6C49\u5B57\uFF0C\u6253\u51FA\u5B83\u7684\u62FC\u97F3\uFF01\u5C0F\u5FC3\u5B83\u7684\u84C4\u80FD\u70AE\u3002"}),se(3,0,{name:"\u77ED\u77ED\u7684\u8BCD\u8BED",teach:"\u4F60\u597D \xB7 \u5988\u5988 \xB7 \u5154\u5B50",kind:"zh",filter:"two-short",fall:21,count:10,gap:4.8,tip:"\u8BCD\u8BED\u7684\u62FC\u97F3\u662F\u8FDE\u7740\u7684\uFF1A\u6253\u5B8C\u4E00\u4E2A\u5B57\u7684\u62FC\u97F3\uFF0C\u63A5\u7740\u6253\u4E0B\u4E00\u4E2A\u5B57\u3002"}),se(3,1,{name:"\u4E24\u5B57\u8BCD\u8BED",teach:"\u592A\u9633 \xB7 \u82F9\u679C \xB7 \u5B66\u6821",kind:"zh",filter:"two",fall:19,count:12,gap:4.4,tip:"\u770B\u6BCF\u4E2A\u5B57\u4E0B\u9762\u7684\u62FC\u97F3\uFF0C\u5BF9\u9F50\u7740\u6253\u3002"}),se(3,2,{name:"\u957F\u957F\u7684\u4E24\u5B57\u8BCD\u8BED",teach:"\u9999\u8549 \xB7 \u98CE\u7B5D \xB7 \u9633\u5149",kind:"zh",filter:"two-long",fall:17,count:12,gap:4.4,tip:"\u62FC\u97F3\u957F\uFF0C\u8282\u594F\u8981\u7A33\uFF0C\u4E00\u4E2A\u97F3\u8282\u4E00\u4E2A\u97F3\u8282\u6253\u3002"}),se(3,3,{name:"\u4E09\u5B57\u8BCD\u8BED",teach:"\u52A8\u7269\u56ED \xB7 \u5927\u718A\u732B \xB7 \u5DE7\u514B\u529B",kind:"zh",filter:"three",fall:16,count:12,gap:4.6,tip:"\u4E09\u4E2A\u5B57\u7684\u62FC\u97F3\u8FDE\u6210\u4E00\u4E32\uFF0C\u4E2D\u95F4\u4E0D\u7528\u6309\u7A7A\u683C\u3002"}),se(3,4,{name:"\u4E24\u4E2A\u4E00\u8D77\u6253",teach:"\u4E24\u5B57\u3001\u4E09\u5B57\u8BCD\u8BED \xB7 \u540C\u65F6\u4E24\u4E2A",kind:"zh",filter:"two-three",simultaneous:2,fall:15,count:12,gap:4.2,tip:"\u5148\u6253\u79BB\u9632\u7EBF\u6700\u8FD1\u7684\u90A3\u4E00\u9897\u3002"}),se(3,5,{name:"\u56DB\u5B57\u6210\u8BED",teach:"\u4E00\u5FC3\u4E00\u610F \xB7 \u6625\u6696\u82B1\u5F00",kind:"zh",filter:"idiom",fall:15,count:12,gap:5,tip:"\u6210\u8BED\u6709\u56DB\u4E2A\u5B57\uFF0C\u62FC\u97F3\u4E5F\u8DDF\u7740\u957F\uFF0C\u4FDD\u6301\u8282\u594F\u3002"}),se(3,6,{name:"\u6210\u8BED\u6D41\u661F\u96E8",teach:"\u6210\u8BED\u3001\u4E09\u5B57\u8BCD\u8BED \xB7 \u540C\u65F6\u4E24\u4E2A",kind:"zh",filter:"idiom-three",simultaneous:2,fall:13,count:14,gap:4.4,tip:"\u6700\u540E\u4E00\u5173\u666E\u901A\u5173\u5361\uFF0C\u5148\u6253\u6700\u5371\u9669\u7684\u90A3\u4E00\u9897\uFF01"}),se(3,7,{name:"\u8BCD\u8BED\u6BCD\u8230",teach:"\u6210\u8BED",kind:"zh",fall:26,gap:9,boss:{segments:3,segLen:[4,4]},tip:"\u6700\u7EC8 Boss\uFF01\u6BCD\u8230\u6302\u7740\u4E09\u6761\u6210\u8BED\uFF0C\u9010\u6761\u6253\u6389\u5B83\uFF01\u5C0F\u5FC3\u5B83\u7684\u84C4\u80FD\u70AE\u3002"})],oi=Ie.map((i,t)=>({n:0,tier:t,idx:0,practice:!0,kind:i.kind,letters:"abcdefghijklmnopqrstuvwxyz",fall:19,simultaneous:2,gap:4.2,name:`${i.short}\u81EA\u7531\u7EC3\u4E60`,tip:"\u60F3\u505C\u7684\u65F6\u5019\u6309 Esc\u3002",upper:!1}));var ps=[["cat","\u{1F431}","\u732B"],["dog","\u{1F436}","\u72D7"],["sun","\u2600\uFE0F","\u592A\u9633"],["hat","\u{1F3A9}","\u5E3D\u5B50"],["bus","\u{1F68C}","\u516C\u5171\u6C7D\u8F66"],["red","\u{1F534}","\u7EA2\u8272"],["egg","\u{1F95A}","\u9E21\u86CB"],["box","\u{1F4E6}","\u76D2\u5B50"],["cup","\u{1F964}","\u676F\u5B50"],["pig","\u{1F437}","\u732A"],["car","\u{1F697}","\u6C7D\u8F66"],["map","\u{1F5FA}\uFE0F","\u5730\u56FE"],["pen","\u{1F58A}\uFE0F","\u94A2\u7B14"],["bed","\u{1F6CF}\uFE0F","\u5E8A"],["fox","\u{1F98A}","\u72D0\u72F8"],["bee","\u{1F41D}","\u871C\u8702"],["ant","\u{1F41C}","\u8682\u8681"],["cow","\u{1F404}","\u5976\u725B"],["key","\u{1F511}","\u94A5\u5319"],["ice","\u{1F9CA}","\u51B0"],["tea","\u{1F375}","\u8336"],["owl","\u{1F989}","\u732B\u5934\u9E70"],["hen","\u{1F414}","\u6BCD\u9E21"],["gem","\u{1F48E}","\u5B9D\u77F3"],["zoo","\u{1F981}","\u52A8\u7269\u56ED"],["jam","\u{1F353}","\u679C\u9171"],["web","\u{1F578}\uFE0F","\u8718\u86DB\u7F51"],["log","\u{1FAB5}","\u6728\u5934"],["ear","\u{1F442}","\u8033\u6735"],["eye","\u{1F441}\uFE0F","\u773C\u775B"],["arm","\u{1F4AA}","\u624B\u81C2"],["leg","\u{1F9B5}","\u817F"],["sea","\u{1F30A}","\u5927\u6D77"],["toy","\u{1F9F8}","\u73A9\u5177"],["joy","\u{1F604}","\u5FEB\u4E50"],["hug","\u{1F917}","\u62E5\u62B1"],["kid","\u{1F9D2}","\u5C0F\u5B69"],["sky","\u{1F324}\uFE0F","\u5929\u7A7A"],["fish","\u{1F41F}","\u9C7C"],["bird","\u{1F426}","\u9E1F"],["tree","\u{1F333}","\u6811"],["star","\u2B50","\u661F\u661F"],["moon","\u{1F319}","\u6708\u4EAE"],["frog","\u{1F438}","\u9752\u86D9"],["bear","\u{1F43B}","\u718A"],["cake","\u{1F382}","\u86CB\u7CD5"],["milk","\u{1F95B}","\u725B\u5976"],["book","\u{1F4D6}","\u4E66"],["rain","\u{1F327}\uFE0F","\u4E0B\u96E8"],["snow","\u2744\uFE0F","\u96EA"],["ship","\u{1F6A2}","\u8F6E\u8239"],["boat","\u{1F6A4}","\u5C0F\u8239"],["kite","\u{1FA81}","\u98CE\u7B5D"],["lion","\u{1F981}","\u72EE\u5B50"],["wolf","\u{1F43A}","\u72FC"],["duck","\u{1F986}","\u9E2D\u5B50"],["goat","\u{1F410}","\u5C71\u7F8A"],["crab","\u{1F980}","\u8783\u87F9"],["pear","\u{1F350}","\u68A8"],["corn","\u{1F33D}","\u7389\u7C73"],["rice","\u{1F35A}","\u7C73\u996D"],["soup","\u{1F372}","\u6C64"],["gift","\u{1F381}","\u793C\u7269"],["ring","\u{1F48D}","\u6212\u6307"],["sock","\u{1F9E6}","\u889C\u5B50"],["shoe","\u{1F45F}","\u978B\u5B50"],["door","\u{1F6AA}","\u95E8"],["king","\u{1F934}","\u56FD\u738B"],["farm","\u{1F69C}","\u519C\u573A"],["game","\u{1F3AE}","\u6E38\u620F"],["drum","\u{1F941}","\u9F13"],["bell","\u{1F514}","\u94C3\u94DB"],["leaf","\u{1F341}","\u53F6\u5B50"],["rose","\u{1F339}","\u73AB\u7470"],["seed","\u{1F331}","\u79CD\u5B50"],["fire","\u{1F525}","\u706B"],["lake","\u{1F3DE}\uFE0F","\u6E56"],["road","\u{1F6E3}\uFE0F","\u516C\u8DEF"],["home","\u{1F3E0}","\u5BB6"],["walk","\u{1F6B6}","\u8D70\u8DEF"],["swim","\u{1F3CA}","\u6E38\u6CF3"],["sing","\u{1F3A4}","\u5531\u6B4C"],["pink","\u{1F338}","\u7C89\u8272"],["blue","\u{1F535}","\u84DD\u8272"],["gold","\u{1F947}","\u91D1\u8272"],["desk","\u{1FA91}","\u8BFE\u684C"],["lamp","\u{1F4A1}","\u53F0\u706F"],["wall","\u{1F9F1}","\u5899"],["wind","\u{1F4A8}","\u98CE"],["hill","\u26F0\uFE0F","\u5C0F\u5C71"],["jump","\u{1F3C3}","\u8DF3"],["city","\u{1F3D9}\uFE0F","\u57CE\u5E02"],["baby","\u{1F476}","\u5B9D\u5B9D"],["hero","\u{1F9B8}","\u82F1\u96C4"],["worm","\u{1FAB1}","\u6BDB\u6BDB\u866B"],["apple","\u{1F34E}","\u82F9\u679C"],["grape","\u{1F347}","\u8461\u8404"],["lemon","\u{1F34B}","\u67E0\u6AAC"],["peach","\u{1F351}","\u6843\u5B50"],["bread","\u{1F35E}","\u9762\u5305"],["pizza","\u{1F355}","\u62AB\u8428"],["candy","\u{1F36C}","\u7CD6\u679C"],["water","\u{1F4A7}","\u6C34"],["tiger","\u{1F42F}","\u8001\u864E"],["panda","\u{1F43C}","\u718A\u732B"],["horse","\u{1F434}","\u9A6C"],["sheep","\u{1F411}","\u7EF5\u7F8A"],["mouse","\u{1F42D}","\u8001\u9F20"],["snake","\u{1F40D}","\u86C7"],["whale","\u{1F433}","\u9CB8\u9C7C"],["shark","\u{1F988}","\u9CA8\u9C7C"],["robot","\u{1F916}","\u673A\u5668\u4EBA"],["train","\u{1F686}","\u706B\u8F66"],["plane","\u2708\uFE0F","\u98DE\u673A"],["cloud","\u2601\uFE0F","\u4E91"],["storm","\u26C8\uFE0F","\u66B4\u98CE\u96E8"],["beach","\u{1F3D6}\uFE0F","\u6D77\u6EE9"],["ocean","\u{1F30A}","\u6D77\u6D0B"],["house","\u{1F3E1}","\u623F\u5B50"],["chair","\u{1FA91}","\u6905\u5B50"],["clock","\u23F0","\u95F9\u949F"],["smile","\u{1F60A}","\u5FAE\u7B11"],["dream","\u{1F4AD}","\u68A6"],["magic","\u{1FA84}","\u9B54\u6CD5"],["party","\u{1F389}","\u805A\u4F1A"],["queen","\u{1F478}","\u5973\u738B"],["green","\u{1F7E2}","\u7EFF\u8272"],["black","\u2B1B","\u9ED1\u8272"],["white","\u26AA","\u767D\u8272"],["brown","\u{1F7E4}","\u68D5\u8272"],["puppy","\u{1F436}","\u5C0F\u72D7"],["eagle","\u{1F985}","\u8001\u9E70"],["snail","\u{1F40C}","\u8717\u725B"],["zebra","\u{1F993}","\u6591\u9A6C"],["koala","\u{1F428}","\u8003\u62C9"],["camel","\u{1F42B}","\u9A86\u9A7C"],["juice","\u{1F9C3}","\u679C\u6C41"],["salad","\u{1F957}","\u6C99\u62C9"],["honey","\u{1F36F}","\u8702\u871C"],["pilot","\u{1F9D1}\u200D\u2708\uFE0F","\u98DE\u884C\u5458"],["nurse","\u{1F469}\u200D\u2695\uFE0F","\u62A4\u58EB"],["clown","\u{1F921}","\u5C0F\u4E11"],["alien","\u{1F47D}","\u5916\u661F\u4EBA"],["ghost","\u{1F47B}","\u5E7D\u7075"],["angel","\u{1F47C}","\u5929\u4F7F"],["witch","\u{1F9D9}\u200D\u2640\uFE0F","\u5973\u5DEB"],["giant","\u{1F5FF}","\u5DE8\u4EBA"],["crown","\u{1F451}","\u738B\u51A0"],["banana","\u{1F34C}","\u9999\u8549"],["cherry","\u{1F352}","\u6A31\u6843"],["flower","\u{1F338}","\u82B1"],["garden","\u{1F337}","\u82B1\u56ED"],["forest","\u{1F332}","\u68EE\u6797"],["island","\u{1F3DD}\uFE0F","\u5C9B\u5C7F"],["monkey","\u{1F435}","\u7334\u5B50"],["rabbit","\u{1F430}","\u5154\u5B50"],["turtle","\u{1F422}","\u4E4C\u9F9F"],["dragon","\u{1F409}","\u9F99"],["rocket","\u{1F680}","\u706B\u7BAD"],["pencil","\u270F\uFE0F","\u94C5\u7B14"],["orange","\u{1F34A}","\u6A59\u5B50"],["tomato","\u{1F345}","\u897F\u7EA2\u67FF"],["potato","\u{1F954}","\u571F\u8C46"],["carrot","\u{1F955}","\u80E1\u841D\u535C"],["window","\u{1FA9F}","\u7A97\u6237"],["summer","\u2600\uFE0F","\u590F\u5929"],["winter","\u2744\uFE0F","\u51AC\u5929"],["spring","\u{1F331}","\u6625\u5929"],["camera","\u{1F4F7}","\u76F8\u673A"],["guitar","\u{1F3B8}","\u5409\u4ED6"],["soccer","\u26BD","\u8DB3\u7403"],["school","\u{1F3EB}","\u5B66\u6821"],["doctor","\u{1F468}\u200D\u2695\uFE0F","\u533B\u751F"],["police","\u{1F46E}","\u8B66\u5BDF"],["chicken","\u{1F414}","\u5C0F\u9E21"],["cheese","\u{1F9C0}","\u5976\u916A"],["cookie","\u{1F36A}","\u997C\u5E72"],["dinner","\u{1F37D}\uFE0F","\u665A\u996D"],["noodle","\u{1F35C}","\u9762\u6761"],["burger","\u{1F354}","\u6C49\u5821"],["farmer","\u{1F468}\u200D\u{1F33E}","\u519C\u6C11"],["singer","\u{1F9D1}\u200D\u{1F3A4}","\u6B4C\u624B"],["artist","\u{1F9D1}\u200D\u{1F3A8}","\u753B\u5BB6"],["wizard","\u{1F9D9}","\u5DEB\u5E08"],["pirate","\u{1F3F4}\u200D\u2620\uFE0F","\u6D77\u76D7"],["knight","\u{1F6E1}\uFE0F","\u9A91\u58EB"],["spider","\u{1F577}\uFE0F","\u8718\u86DB"],["lizard","\u{1F98E}","\u8725\u8734"],["parrot","\u{1F99C}","\u9E66\u9E49"],["shrimp","\u{1F990}","\u867E"],["shield","\u{1F6E1}\uFE0F","\u76FE\u724C"],["mother","\u{1F469}","\u5988\u5988"],["father","\u{1F468}","\u7238\u7238"],["cheetah","\u{1F406}","\u730E\u8C79"],["dolphin","\u{1F42C}","\u6D77\u8C5A"],["penguin","\u{1F427}","\u4F01\u9E45"],["kitten","\u{1F431}","\u5C0F\u732B"],["giraffe","\u{1F992}","\u957F\u9888\u9E7F"],["rainbow","\u{1F308}","\u5F69\u8679"],["thunder","\u26C8\uFE0F","\u6253\u96F7"],["castle","\u{1F3F0}","\u57CE\u5821"],["kitchen","\u{1F373}","\u53A8\u623F"],["teacher","\u{1F469}\u200D\u{1F3EB}","\u8001\u5E08"],["student","\u{1F9D1}\u200D\u{1F393}","\u5B66\u751F"],["picture","\u{1F5BC}\uFE0F","\u56FE\u7247"],["letter","\u2709\uFE0F","\u4FE1\u4EF6"],["number","\u{1F522}","\u6570\u5B57"],["morning","\u{1F305}","\u65E9\u4E0A"],["evening","\u{1F306}","\u508D\u665A"],["holiday","\u{1F3D6}\uFE0F","\u5047\u671F"],["present","\u{1F381}","\u793C\u7269"],["balloon","\u{1F388}","\u6C14\u7403"],["snowman","\u26C4","\u96EA\u4EBA"],["weather","\u{1F324}\uFE0F","\u5929\u6C14"],["volcano","\u{1F30B}","\u706B\u5C71"],["warrior","\u2694\uFE0F","\u6218\u58EB"],["unicorn","\u{1F984}","\u72EC\u89D2\u517D"],["octopus","\u{1F419}","\u7AE0\u9C7C"],["weekend","\u{1F5D3}\uFE0F","\u5468\u672B"],["brother","\u{1F466}","\u54E5\u54E5"],["sister","\u{1F467}","\u59D0\u59D0"],["feather","\u{1FAB6}","\u7FBD\u6BDB"],["lantern","\u{1F3EE}","\u706F\u7B3C"],["puzzle","\u{1F9E9}","\u62FC\u56FE"],["pancake","\u{1F95E}","\u714E\u997C"],["popcorn","\u{1F37F}","\u7206\u7C73\u82B1"],["cabbage","\u{1F96C}","\u5377\u5FC3\u83DC"],["pepper","\u{1F336}\uFE0F","\u8FA3\u6912"],["elephant","\u{1F418}","\u5927\u8C61"],["dinosaur","\u{1F996}","\u6050\u9F99"],["treasure","\u{1F4B0}","\u5B9D\u85CF"],["birthday","\u{1F382}","\u751F\u65E5"],["sandwich","\u{1F96A}","\u4E09\u660E\u6CBB"],["mountain","\u26F0\uFE0F","\u9AD8\u5C71"],["umbrella","\u2602\uFE0F","\u96E8\u4F1E"],["princess","\u{1F478}","\u516C\u4E3B"],["baseball","\u26BE","\u68D2\u7403"],["kangaroo","\u{1F998}","\u888B\u9F20"],["squirrel","\u{1F43F}\uFE0F","\u677E\u9F20"],["dumpling","\u{1F95F}","\u997A\u5B50"],["reindeer","\u{1F98C}","\u9A6F\u9E7F"],["halloween","\u{1F383}","\u4E07\u5723\u8282"],["crocodile","\u{1F40A}","\u9CC4\u9C7C"],["butterfly","\u{1F98B}","\u8774\u8776"],["beautiful","\u{1F338}","\u7F8E\u4E3D\u7684"],["chocolate","\u{1F36B}","\u5DE7\u514B\u529B"],["adventure","\u{1F5FA}\uFE0F","\u5192\u9669"],["astronaut","\u{1F468}\u200D\u{1F680}","\u5B87\u822A\u5458"],["sunflower","\u{1F33B}","\u5411\u65E5\u8475"],["pineapple","\u{1F34D}","\u83E0\u841D"],["fireworks","\u{1F386}","\u70DF\u82B1"]];var Gn=[["\u9A6C","m\u01CE"],["\u7C73","m\u01D0"],["\u65E5","r\xEC"],["\u82B1","hu\u0101"],["\u706B","hu\u01D2"],["\u4E91","y\xFAn"],["\u96E8","y\u01D4"],["\u9C7C","y\xFA"],["\u7F8A","y\xE1ng"],["\u5929","ti\u0101n"],["\u5C0F","xi\u01CEo"],["\u4E0B","xi\xE0"],["\u77F3","sh\xED"],["\u8F66","ch\u0113"],["\u98DE","f\u0113i"],["\u8D70","z\u01D2u"],["\u770B","k\xE0n"],["\u5199","xi\u011B"],["\u753B","hu\xE0"],["\u5BB6","ji\u0101"],["\u5B66","xu\xE9"],["\u4E66","sh\u016B"],["\u95E8","m\xE9n"],["\u996D","f\xE0n"],["\u679C","gu\u01D2"],["\u74DC","gu\u0101"],["\u8336","ch\xE1"],["\u5976","n\u01CEi"],["\u732B","m\u0101o"],["\u72D7","g\u01D2u"],["\u732A","zh\u016B"],["\u86C7","sh\xE9"],["\u867E","xi\u0101"],["\u7403","qi\xFA"],["\u6C99","sh\u0101"],["\u6D77","h\u01CEi"],["\u96F7","l\xE9i"],["\u767D","b\xE1i"],["\u9ED1","h\u0113i"],["\u84DD","l\xE1n"],["\u79CB","qi\u016B"],["\u9AD8","g\u0101o"],["\u65E9","z\u01CEo"],["\u665A","w\u01CEn"],["\u7F8E","m\u011Bi"],["\u597D","h\u01CEo"],["\u59D0","ji\u011B"],["\u59B9","m\xE8i"],["\u8001","l\u01CEo"],["\u5E08","sh\u012B"],["\u53CB","y\u01D2u"],["\u6708","yu\xE8"],["\u96EA","xu\u011B"],["\u5750","zu\xF2"],["\u7530","ti\xE1n"],["\u5927","d\xE0"],["\u4EBA","r\xE9n"],["\u8033","\u011Br"],["\u54ED","k\u016B"],["\u7231","\xE0i"],["\u7B14","b\u01D0"],["\u6905","y\u01D0"],["\u5154","t\xF9"],["\u9E2D","y\u0101"],["\u9E21","j\u012B"],["\u864E","h\u01D4"],["\u9E7F","l\xF9"],["\u6CB3","h\xE9"],["\u6E56","h\xFA"],["\u529B","l\xEC"],["\u591C","y\xE8"],["\u6211","w\u01D2"],["\u4F60","n\u01D0"],["\u4ED6","t\u0101"],["\u7238","b\xE0"],["\u5988","m\u0101"],["\u54E5","g\u0113"],["\u5F1F","d\xEC"],["\u725B","ni\xFA"],["\u6728","m\xF9"],["\u571F","t\u01D4"],["\u8DB3","z\xFA"],["\u8BFB","d\xFA"],["\u53E3","k\u01D2u"],["\u5934","t\xF3u"],["\u5F00","k\u0101i"],["\u6811","sh\xF9"],["\u8349","c\u01CEo"],["\u5730","d\xEC"],["\u8DEF","l\xF9"],["\u5200","d\u0101o"],["\u7897","w\u01CEn"],["\u676F","b\u0113i"],["\u5305","b\u0101o"],["\u86CB","d\xE0n"],["\u9F20","sh\u01D4"],["\u7334","h\xF3u"],["\u72EE","sh\u012B"],["\u86D9","w\u0101"],["\u8681","y\u01D0"],["\u8776","di\xE9"],["\u6751","c\u016Bn"],["\u73ED","b\u0101n"],["\u672C","b\u011Bn"],["\u5FC3","x\u012Bn"],["\u65B0","x\u012Bn"],["\u5357","n\xE1n"],["\u5317","b\u011Bi"],["\u897F","x\u012B"],["\u91D1","j\u012Bn"],["\u5C71","sh\u0101n"],["\u6C34","shu\u01D0"],["\u624B","sh\u01D2u"],["\u706F","d\u0113ng"],["\u9E1F","ni\u01CEo"],["\u542C","t\u012Bng"],["\u8BF4","shu\u014D"],["\u83DC","c\xE0i"],["\u7CD6","t\xE1ng"],["\u9F99","l\xF3ng"],["\u72FC","l\xE1ng"],["\u8D1D","b\xE8i"],["\u661F","x\u012Bng"],["\u51B0","b\u012Bng"],["\u98CE","f\u0113ng"],["\u7535","di\xE0n"],["\u5F71","y\u01D0ng"],["\u7EA2","h\xF3ng"],["\u6625","ch\u016Bn"],["\u51AC","d\u014Dng"],["\u5E74","ni\xE1n"],["\u8FDC","yu\u01CEn"],["\u5FEB","ku\xE0i"],["\u660E","m\xEDng"],["\u670B","p\xE9ng"],["\u684C","zhu\u014D"],["\u6821","xi\xE0o"],["\u5173","gu\u0101n"],["\u6865","qi\xE1o"],["\u623F","f\xE1ng"],["\u9762","mi\xE0n"],["\u738B","w\xE1ng"],["\u65B9","f\u0101ng"],["\u70B9","di\u01CEn"],["\u56ED","yu\xE1n"],["\u5706","yu\xE1n"],["\u6674","q\xEDng"],["\u6E05","q\u012Bng"],["\u60C5","q\xEDng"],["\u540C","t\xF3ng"],["\u7A7A","k\u014Dng"],["\u52A8","d\xF2ng"],["\u4E1C","d\u014Dng"],["\u7B11","xi\xE0o"],["\u8DF3","ti\xE0o"],["\u7F51","w\u01CEng"],["\u5FD8","w\xE0ng"],["\u671B","w\xE0ng"],["\u5FD9","m\xE1ng"],["\u751C","ti\xE1n"],["\u6DF1","sh\u0113n"],["\u6536","sh\u014Du"],["\u5468","zh\u014Du"],["\u5DDE","zh\u014Du"],["\u7CA5","zh\u014Du"],["\u771F","zh\u0113n"],["\u73CD","zh\u0113n"],["\u6668","ch\xE9n"],["\u8FFD","zhu\u012B"],["\u51C6","zh\u01D4n"],["\u6349","zhu\u014D"],["\u5220","sh\u0101n"],["\u95EA","sh\u01CEn"],["\u5584","sh\xE0n"],["\u6652","sh\xE0i"],["\u8EAB","sh\u0113n"],["\u795E","sh\xE9n"],["\u5BA1","sh\u011Bn"],["\u751A","sh\xE8n"],["\u7A0E","shu\xEC"],["\u7761","shu\xEC"],["\u987A","sh\xF9n"],["\u7855","shu\xF2"],["\u677E","s\u014Dng"],["\u9001","s\xF2ng"],["\u4E2D","zh\u014Dng"],["\u4E0A","sh\xE0ng"],["\u866B","ch\xF3ng"],["\u8239","chu\xE1n"],["\u7A97","chu\u0101ng"],["\u5E8A","chu\xE1ng"],["\u8C61","xi\xE0ng"],["\u718A","xi\xF3ng"],["\u57CE","ch\xE9ng"],["\u4EAE","li\xE0ng"],["\u9EC4","hu\xE1ng"],["\u5149","gu\u0101ng"],["\u53CC","shu\u0101ng"],["\u60F3","xi\u01CEng"],["\u9999","xi\u0101ng"],["\u6C5F","ji\u0101ng"],["\u5899","qi\xE1ng"],["\u8BB2","ji\u01CEng"],["\u5531","ch\xE0ng"],["\u5E38","ch\xE1ng"],["\u971C","shu\u0101ng"],["\u88C5","zhu\u0101ng"],["\u723D","shu\u01CEng"],["\u58EE","zhu\xE0ng"],["\u72B6","zhu\xE0ng"],["\u649E","zhu\xE0ng"],["\u72C2","ku\xE1ng"],["\u7B50","ku\u0101ng"],["\u5E7F","gu\u01CEng"],["\u901B","gu\xE0ng"],["\u5F80","w\u01CEng"],["\u4E61","xi\u0101ng"],["\u54CD","xi\u01CEng"],["\u51C9","li\xE1ng"],["\u5A18","ni\xE1ng"],["\u5F3A","qi\xE1ng"],["\u67AA","qi\u0101ng"],["\u5F20","zh\u0101ng"],["\u4F24","sh\u0101ng"],["\u5546","sh\u0101ng"],["\u8D4F","sh\u01CEng"],["\u5C1A","sh\xE0ng"],["\u751F","sh\u0113ng"],["\u58F0","sh\u0113ng"],["\u5347","sh\u0113ng"],["\u7EF3","sh\xE9ng"],["\u5723","sh\xE8ng"],["\u5269","sh\xE8ng"],["\u4E89","zh\u0113ng"],["\u84B8","zh\u0113ng"],["\u6574","zh\u011Bng"],["\u8BC1","zh\xE8ng"],["\u949F","zh\u014Dng"],["\u6210","ch\xE9ng"],["\u6491","ch\u0113ng"],["\u4E13","zhu\u0101n"],["\u8D5A","zhu\xE0n"],["\u7529","shu\u01CEi"],["\u6454","shu\u0101i"]];var ms=[["\u4F60\u597D","n\u01D0 h\u01CEo","\u{1F44B}"],["\u5988\u5988","m\u0101 ma","\u{1F469}"],["\u7238\u7238","b\xE0 ba","\u{1F468}"],["\u54E5\u54E5","g\u0113 ge","\u{1F466}"],["\u5F1F\u5F1F","d\xEC di","\u{1F9D2}"],["\u59D0\u59D0","ji\u011B jie","\u{1F467}"],["\u59B9\u59B9","m\xE8i mei","\u{1F478}"],["\u7237\u7237","y\xE9 ye","\u{1F9D3}"],["\u5976\u5976","n\u01CEi nai","\u{1F475}"],["\u8001\u5E08","l\u01CEo sh\u012B","\u{1F469}\u200D\u{1F3EB}"],["\u540C\u5B66","t\xF3ng xu\xE9","\u{1F392}"],["\u670B\u53CB","p\xE9ng you","\u{1F9D1}\u200D\u{1F91D}\u200D\u{1F9D1}"],["\u5B66\u6821","xu\xE9 xi\xE0o","\u{1F3EB}"],["\u592A\u9633","t\xE0i y\xE1ng","\u2600\uFE0F"],["\u6708\u4EAE","yu\xE8 liang","\u{1F319}"],["\u661F\u661F","x\u012Bng xing","\u2B50"],["\u5929\u7A7A","ti\u0101n k\u014Dng","\u{1F30C}"],["\u767D\u4E91","b\xE1i y\xFAn","\u2601\uFE0F"],["\u4E0B\u96E8","xi\xE0 y\u01D4","\u{1F327}\uFE0F"],["\u82F9\u679C","p\xEDng gu\u01D2","\u{1F34E}"],["\u9999\u8549","xi\u0101ng ji\u0101o","\u{1F34C}"],["\u897F\u74DC","x\u012B gu\u0101","\u{1F349}"],["\u8461\u8404","p\xFA tao","\u{1F347}"],["\u8349\u8393","c\u01CEo m\xE9i","\u{1F353}"],["\u9762\u5305","mi\xE0n b\u0101o","\u{1F35E}"],["\u725B\u5976","ni\xFA n\u01CEi","\u{1F95B}"],["\u9E21\u86CB","j\u012B d\xE0n","\u{1F95A}"],["\u7C73\u996D","m\u01D0 f\xE0n","\u{1F35A}"],["\u9762\u6761","mi\xE0n ti\xE1o","\u{1F35C}"],["\u718A\u732B","xi\xF3ng m\u0101o","\u{1F43C}"],["\u5154\u5B50","t\xF9 zi","\u{1F430}"],["\u8001\u864E","l\u01CEo h\u01D4","\u{1F42F}"],["\u72EE\u5B50","sh\u012B zi","\u{1F981}"],["\u5927\u8C61","d\xE0 xi\xE0ng","\u{1F418}"],["\u7334\u5B50","h\xF3u zi","\u{1F435}"],["\u5C0F\u9E1F","xi\u01CEo ni\u01CEo","\u{1F426}"],["\u91D1\u9C7C","j\u012Bn y\xFA","\u{1F41F}"],["\u8774\u8776","h\xFA di\xE9","\u{1F98B}"],["\u871C\u8702","m\xEC f\u0113ng","\u{1F41D}"],["\u9752\u86D9","q\u012Bng w\u0101","\u{1F438}"],["\u4E4C\u9F9F","w\u016B gu\u012B","\u{1F422}"],["\u82B1\u6735","hu\u0101 du\u01D2","\u{1F33C}"],["\u5927\u6811","d\xE0 sh\xF9","\u{1F333}"],["\u5C0F\u8349","xi\u01CEo c\u01CEo","\u{1F33F}"],["\u68EE\u6797","s\u0113n l\xEDn","\u{1F332}"],["\u9AD8\u5C71","g\u0101o sh\u0101n","\u{1F3D4}\uFE0F"],["\u6CB3\u6D41","h\xE9 li\xFA","\u{1F3DE}\uFE0F"],["\u5927\u6D77","d\xE0 h\u01CEi","\u{1F30A}"],["\u6E38\u6CF3","y\xF3u y\u01D2ng","\u{1F3CA}"],["\u8DD1\u6B65","p\u01CEo b\xF9","\u{1F3C3}"],["\u8DF3\u821E","ti\xE0o w\u01D4","\u{1F483}"],["\u5531\u6B4C","ch\xE0ng g\u0113","\u{1F3A4}"],["\u753B\u753B","hu\xE0 hu\xE0","\u{1F3A8}"],["\u8BFB\u4E66","d\xFA sh\u016B","\u{1F4D6}"],["\u5199\u5B57","xi\u011B z\xEC","\u270D\uFE0F"],["\u94C5\u7B14","qi\u0101n b\u01D0","\u270F\uFE0F"],["\u6A61\u76AE","xi\xE0ng p\xED","\u{1F9FD}"],["\u4E66\u5305","sh\u016B b\u0101o","\u{1F392}"],["\u684C\u5B50","zhu\u014D zi","\u{1FA91}"],["\u6905\u5B50","y\u01D0 zi","\u{1F4BA}"],["\u7A97\u6237","chu\u0101ng hu","\u{1FA9F}"],["\u623F\u5B50","f\xE1ng zi","\u{1F3E0}"],["\u6C7D\u8F66","q\xEC ch\u0113","\u{1F697}"],["\u706B\u8F66","hu\u01D2 ch\u0113","\u{1F686}"],["\u98DE\u673A","f\u0113i j\u012B","\u2708\uFE0F"],["\u8F6E\u8239","l\xFAn chu\xE1n","\u{1F6A2}"],["\u624B\u673A","sh\u01D2u j\u012B","\u{1F4F1}"],["\u7535\u8111","di\xE0n n\u01CEo","\u{1F4BB}"],["\u7535\u89C6","di\xE0n sh\xEC","\u{1F4FA}"],["\u533B\u751F","y\u012B sh\u0113ng","\u{1F468}\u200D\u2695\uFE0F"],["\u8B66\u5BDF","j\u01D0ng ch\xE1","\u{1F46E}"],["\u53F8\u673A","s\u012B j\u012B","\u{1F9D1}\u200D\u2708\uFE0F"],["\u519C\u6C11","n\xF3ng m\xEDn","\u{1F468}\u200D\u{1F33E}"],["\u5B66\u751F","xu\xE9 sheng","\u{1F9D1}\u200D\u{1F393}"],["\u5FEB\u4E50","ku\xE0i l\xE8","\u{1F603}"],["\u5F00\u5FC3","k\u0101i x\u012Bn","\u{1F604}"],["\u6F02\u4EAE","pi\xE0o liang","\u{1F60D}"],["\u806A\u660E","c\u014Dng ming","\u{1F9E0}"],["\u52C7\u6562","y\u01D2ng g\u01CEn","\u{1F9B8}"],["\u53CB\u597D","y\u01D2u h\u01CEo","\u{1F91D}"],["\u8C22\u8C22","xi\xE8 xie","\u{1F64F}"],["\u518D\u89C1","z\xE0i ji\xE0n","\u{1F44B}"],["\u65E9\u4E0A","z\u01CEo shang","\u{1F305}"],["\u665A\u4E0A","w\u01CEn shang","\u{1F319}"],["\u660E\u5929","m\xEDng ti\u0101n","\u{1F4C6}"],["\u6628\u5929","zu\xF3 ti\u0101n","\u{1F4C5}"],["\u4ECA\u5929","j\u012Bn ti\u0101n","\u{1F4CB}"],["\u65F6\u95F4","sh\xED ji\u0101n","\u23F0"],["\u751F\u65E5","sh\u0113ng r\xEC","\u{1F382}"],["\u793C\u7269","l\u01D0 w\xF9","\u{1F381}"],["\u86CB\u7CD5","d\xE0n g\u0101o","\u{1F370}"],["\u7CD6\u679C","t\xE1ng gu\u01D2","\u{1F36C}"],["\u98CE\u7B5D","f\u0113ng zheng","\u{1FA81}"],["\u76AE\u7403","p\xED qi\xFA","\u26BD"],["\u79EF\u6728","j\u012B m\xF9","\u{1F9F1}"],["\u73A9\u5177","w\xE1n j\xF9","\u{1F9F8}"],["\u56FE\u4E66","t\xFA sh\u016B","\u{1F4DA}"],["\u6545\u4E8B","g\xF9 shi","\u{1F4D6}"],["\u97F3\u4E50","y\u012Bn yu\xE8","\u{1F3B5}"],["\u7535\u5F71","di\xE0n y\u01D0ng","\u{1F3AC}"],["\u6E38\u620F","y\xF3u x\xEC","\u{1F3AE}"],["\u8282\u65E5","ji\xE9 r\xEC","\u{1F38A}"],["\u6625\u8282","ch\u016Bn ji\xE9","\u{1F9E7}"],["\u4E2D\u79CB","zh\u014Dng qi\u016B","\u{1F96E}"],["\u51AC\u5929","d\u014Dng ti\u0101n","\u26C4"],["\u590F\u5929","xi\xE0 ti\u0101n","\u{1F3D6}\uFE0F"],["\u79CB\u5929","qi\u016B ti\u0101n","\u{1F342}"],["\u6625\u5929","ch\u016Bn ti\u0101n","\u{1F338}"],["\u5F69\u8679","c\u01CEi h\xF3ng","\u{1F308}"],["\u96EA\u4EBA","xu\u011B r\xE9n","\u26C4"],["\u6C99\u6F20","sh\u0101 m\xF2","\u{1F3DC}\uFE0F"],["\u6D77\u6D0B","h\u01CEi y\xE1ng","\u{1F433}"],["\u5730\u56FE","d\xEC t\xFA","\u{1F5FA}\uFE0F"],["\u5C3A\u5B50","ch\u01D0 zi","\u{1F4CF}"],["\u9ED1\u677F","h\u0113i b\u01CEn","\u{1F7EB}"],["\u7C89\u7B14","f\u011Bn b\u01D0","\u{1F58D}\uFE0F"],["\u6559\u5BA4","ji\xE0o sh\xEC","\u{1F6AA}"],["\u64CD\u573A","c\u0101o ch\u01CEng","\u{1F3C3}"],["\u56FD\u65D7","gu\xF3 q\xED","\u{1F6A9}"],["\u706F\u7B3C","d\u0113ng long","\u{1F3EE}"],["\u6708\u997C","yu\xE8 bing","\u{1F96E}"],["\u7CBD\u5B50","z\xF2ng zi","\u{1F359}"],["\u6C64\u5706","t\u0101ng yu\xE1n","\u{1F963}"],["\u997A\u5B50","ji\u01CEo zi","\u{1F95F}"],["\u5305\u5B50","b\u0101o zi","\u{1F95F}"],["\u9752\u83DC","q\u012Bng c\xE0i","\u{1F96C}"],["\u841D\u535C","lu\xF3 bo","\u{1F955}"],["\u8611\u83C7","m\xF3 gu","\u{1F344}"],["\u7389\u7C73","y\xF9 m\u01D0","\u{1F33D}"],["\u8C46\u8150","d\xF2u fu","\u{1F9CA}"],["\u679C\u6C41","gu\u01D2 zh\u012B","\u{1F9C3}"],["\u53EF\u4E50","k\u011B l\xE8","\u{1F964}"],["\u6A31\u6843","y\u012Bng tao","\u{1F352}"],["\u6843\u5B50","t\xE1o zi","\u{1F351}"],["\u68A8\u5B50","l\xED zi","\u{1F350}"],["\u6A58\u5B50","j\xFA zi","\u{1F34A}"],["\u873B\u8713","q\u012Bng t\xEDng","\u{1FAB0}"],["\u74E2\u866B","pi\xE1o ch\xF3ng","\u{1F41E}"],["\u87B3\u8782","t\xE1ng l\xE1ng","\u{1F997}"],["\u9A86\u9A7C","lu\xF2 tuo","\u{1F42B}"],["\u4F01\u9E45","q\u01D0 \xE9","\u{1F427}"],["\u6D77\u8C5A","h\u01CEi t\xFAn","\u{1F42C}"],["\u9CB8\u9C7C","j\u012Bng y\xFA","\u{1F40B}"],["\u6C34\u6BCD","shu\u01D0 m\u01D4","\u{1FABC}"],["\u7AE0\u9C7C","zh\u0101ng y\xFA","\u{1F419}"],["\u9F99\u867E","l\xF3ng xi\u0101","\u{1F99E}"],["\u8783\u87F9","p\xE1ng xi\xE8","\u{1F980}"],["\u5B54\u96C0","k\u01D2ng qu\xE8","\u{1F99A}"],["\u5929\u9E45","ti\u0101n \xE9","\u{1F9A2}"],["\u96E8\u4F1E","y\u01D4 s\u01CEn","\u2602\uFE0F"],["\u98CE\u8F66","f\u0113ng ch\u0113","\u{1F32C}\uFE0F"],["\u4E16\u754C","sh\xEC ji\xE8","\u{1F30D}"],["\u5C9B\u5C7F","d\u01CEo y\u01D4","\u{1F3DD}\uFE0F"],["\u6865\u6881","qi\xE1o li\xE1ng","\u{1F309}"],["\u57CE\u5E02","ch\xE9ng sh\xEC","\u{1F3D9}\uFE0F"],["\u4E61\u6751","xi\u0101ng c\u016Bn","\u{1F3E1}"],["\u97AD\u70AE","bi\u0101n p\xE0o","\u{1F9E8}"],["\u51B0\u68CD","b\u012Bng g\xF9n","\u{1F366}"],["\u5149\u660E","gu\u0101ng m\xEDng","\u{1F4A1}"],["\u7687\u51A0","hu\xE1ng gu\u0101n","\u{1F451}"],["\u95EF\u5173","chu\u01CEng gu\u0101n","\u{1F6AA}"],["\u4EAE\u5149","li\xE0ng gu\u0101ng","\u2728"],["\u9633\u5149","y\xE1ng gu\u0101ng","\u{1F31E}"],["\u5E7F\u573A","gu\u01CEng ch\u01CEng","\u{1F3E2}"],["\u5546\u573A","sh\u0101ng ch\u01CEng","\u{1F6D2}"],["\u53CC\u7C27","shu\u0101ng hu\xE1ng","\u{1F3AD}"],["\u65B9\u5411","f\u0101ng xi\xE0ng","\u{1F9ED}"],["\u623F\u95F4","f\xE1ng ji\u0101n","\u{1F6AA}"],["\u8BB2\u53F0","ji\u01CEng t\xE1i","\u{1F5E3}\uFE0F"],["\u6F14\u8BB2","y\u01CEn ji\u01CEng","\u{1F3A4}"],["\u51C9\u723D","li\xE1ng shu\u01CEng","\u{1F343}"],["\u7CAE\u4ED3","li\xE1ng c\u0101ng","\u{1F33E}"],["\u67AA\u54CD","qi\u0101ng xi\u01CEng","\u{1F52B}"],["\u5F20\u671B","zh\u0101ng w\xE0ng","\u{1F440}"],["\u6751\u5E84","c\u016Bn zhu\u0101ng","\u{1F3D8}\uFE0F"],["\u7A97\u5E18","chu\u0101ng li\xE1n","\u{1FA9F}"],["\u5E8A\u5355","chu\xE1ng d\u0101n","\u{1F6CF}\uFE0F"],["\u88C5\u626E","zhu\u0101ng b\xE0n","\u{1F457}"],["\u58EE\u89C2","zhu\xE0ng gu\u0101n","\u{1F3DB}\uFE0F"],["\u72C2\u98CE","ku\xE1ng f\u0113ng","\u{1F32A}\uFE0F"],["\u52A8\u7269\u56ED","d\xF2ng w\xF9 yu\xE1n","\u{1F981}"],["\u5927\u718A\u732B","d\xE0 xi\xF3ng m\u0101o","\u{1F43C}"],["\u5C0F\u670B\u53CB","xi\u01CEo p\xE9ng y\u01D2u","\u{1F9D2}"],["\u81EA\u884C\u8F66","z\xEC x\xEDng ch\u0113","\u{1F6B2}"],["\u6D88\u9632\u8F66","xi\u0101o f\xE1ng ch\u0113","\u{1F692}"],["\u6551\u62A4\u8F66","ji\xF9 h\xF9 ch\u0113","\u{1F691}"],["\u516C\u4EA4\u8F66","g\u014Dng ji\u0101o ch\u0113","\u{1F68C}"],["\u5C0F\u6C7D\u8F66","xi\u01CEo q\xEC ch\u0113","\u{1F697}"],["\u5DE7\u514B\u529B","qi\u01CEo k\xE8 l\xEC","\u{1F36B}"],["\u51B0\u6DC7\u6DCB","b\u012Bng q\xED l\xEDn","\u{1F366}"],["\u6C49\u5821\u5305","h\xE0n b\u01CEo b\u0101o","\u{1F354}"],["\u56FE\u4E66\u9986","t\xFA sh\u016B gu\u01CEn","\u{1F4DA}"],["\u6E38\u4E50\u56ED","y\xF3u l\xE8 yu\xE1n","\u{1F3A1}"],["\u897F\u7EA2\u67FF","x\u012B h\xF3ng sh\xEC","\u{1F345}"],["\u9A6C\u94C3\u85AF","m\u01CE l\xEDng sh\u01D4","\u{1F954}"],["\u5C0F\u767D\u5154","xi\u01CEo b\xE1i t\xF9","\u{1F430}"],["\u5927\u6050\u9F99","d\xE0 k\u01D2ng l\xF3ng","\u{1F996}"],["\u7EA2\u82F9\u679C","h\xF3ng p\xEDng gu\u01D2","\u{1F34E}"],["\u5927\u897F\u74DC","d\xE0 x\u012B gu\u0101","\u{1F349}"],["\u5C0F\u7B3C\u5305","xi\u01CEo l\xF3ng b\u0101o","\u{1F95F}"],["\u68C9\u82B1\u7CD6","mi\xE1n hu\u0101 t\xE1ng","\u{1F36D}"],["\u5F69\u8679\u6865","c\u01CEi h\xF3ng qi\xE1o","\u{1F308}"],["\u6ED1\u6ED1\u68AF","hu\xE1 hu\xE1 t\u012B","\u{1F6DD}"],["\u8361\u79CB\u5343","d\xE0ng qi\u016B qi\u0101n","\u{1F3A0}"],["\u6253\u7BEE\u7403","d\u01CE l\xE1n qi\xFA","\u{1F3C0}"],["\u8E22\u8DB3\u7403","t\u012B z\xFA qi\xFA","\u26BD"],["\u770B\u7535\u89C6","k\xE0n di\xE0n sh\xEC","\u{1F4FA}"],["\u542C\u97F3\u4E50","t\u012Bng y\u012Bn yu\xE8","\u{1F3A7}"],["\u505A\u4F5C\u4E1A","zu\xF2 zu\xF2 y\xE8","\u{1F4DD}"],["\u5C0F\u5B66\u751F","xi\u01CEo xu\xE9 sh\u0113ng","\u{1F392}"],["\u7EA2\u9886\u5DFE","h\xF3ng l\u01D0ng j\u012Bn","\u{1F9E3}"],["\u5347\u56FD\u65D7","sh\u0113ng gu\xF3 q\xED","\u{1F6A9}"],["\u4E2D\u56FD\u7ED3","zh\u014Dng gu\xF3 ji\xE9","\u{1FAA2}"],["\u5C0F\u96E8\u70B9","xi\u01CEo y\u01D4 di\u01CEn","\u{1F4A7}"],["\u5927\u8001\u864E","d\xE0 l\u01CEo h\u01D4","\u{1F42F}"],["\u5C0F\u72EE\u5B50","xi\u01CEo sh\u012B zi","\u{1F981}"],["\u592A\u9633\u955C","t\xE0i y\xE1ng j\xECng","\u{1F576}\uFE0F"],["\u5C0F\u871C\u8702","xi\u01CEo m\xEC f\u0113ng","\u{1F41D}"],["\u5C0F\u96E8\u4F1E","xi\u01CEo y\u01D4 s\u01CEn","\u2602\uFE0F"],["\u70ED\u6C14\u7403","r\xE8 q\xEC qi\xFA","\u{1F388}"],["\u6469\u5929\u8F6E","m\xF3 ti\u0101n l\xFAn","\u{1F3A1}"],["\u8FC7\u5C71\u8F66","gu\xF2 sh\u0101n ch\u0113","\u{1F3A2}"],["\u78B0\u78B0\u8F66","p\xE8ng p\xE8ng ch\u0113","\u{1F697}"],["\u5C0F\u706B\u8F66","xi\u01CEo hu\u01D2 ch\u0113","\u{1F682}"],["\u5927\u98DE\u673A","d\xE0 f\u0113i j\u012B","\u2708\uFE0F"],["\u5C0F\u661F\u661F","xi\u01CEo x\u012Bng xing","\u2B50"],["\u732B\u5934\u9E70","m\u0101o t\xF3u y\u012Bng","\u{1F989}"],["\u5927\u7329\u7329","d\xE0 x\u012Bng xing","\u{1F98D}"],["\u5C0F\u4F01\u9E45","xi\u01CEo q\u01D0 \xE9","\u{1F427}"],["\u5C0F\u6D77\u8C5A","xi\u01CEo h\u01CEi t\xFAn","\u{1F42C}"],["\u5C0F\u9CB8\u9C7C","xi\u01CEo j\u012Bng y\xFA","\u{1F433}"],["\u5C0F\u9F99\u867E","xi\u01CEo l\xF3ng xi\u0101","\u{1F99E}"],["\u5C0F\u5B54\u96C0","xi\u01CEo k\u01D2ng qu\xE8","\u{1F99A}"],["\u5C0F\u5929\u9E45","xi\u01CEo ti\u0101n \xE9","\u{1F9A2}"],["\u5927\u72EE\u5B50","d\xE0 sh\u012B zi","\u{1F981}"],["\u5C0F\u677E\u9F20","xi\u01CEo s\u014Dng sh\u01D4","\u{1F43F}\uFE0F"],["\u5C0F\u523A\u732C","xi\u01CEo c\xEC wei","\u{1F994}"],["\u5C0F\u72D0\u72F8","xi\u01CEo h\xFA li","\u{1F98A}"],["\u5C0F\u4E4C\u9E26","xi\u01CEo w\u016B y\u0101","\u{1F426}\u200D\u2B1B"],["\u5C0F\u8718\u86DB","xi\u01CEo zh\u012B zh\u016B","\u{1F577}\uFE0F"],["\u5C0F\u74E2\u866B","xi\u01CEo pi\xE1o ch\xF3ng","\u{1F41E}"],["\u5C0F\u87B3\u8782","xi\u01CEo t\xE1ng l\xE1ng","\u{1F997}"],["\u5C0F\u873B\u8713","xi\u01CEo q\u012Bng t\xEDng","\u{1FAB0}"],["\u5C0F\u8682\u8681","xi\u01CEo m\u01CE y\u01D0","\u{1F41C}"],["\u5C0F\u8717\u725B","xi\u01CEo w\u014D ni\xFA","\u{1F40C}"],["\u5927\u8783\u87F9","d\xE0 p\xE1ng xi\xE8","\u{1F980}"],["\u5C0F\u4ED3\u9F20","xi\u01CEo c\u0101ng sh\u01D4","\u{1F439}"],["\u5C0F\u82B1\u732B","xi\u01CEo hu\u0101 m\u0101o","\u{1F431}"],["\u5C0F\u9EC4\u9E2D","xi\u01CEo hu\xE1ng y\u0101","\u{1F424}"],["\u5927\u516C\u9E21","d\xE0 g\u014Dng j\u012B","\u{1F413}"],["\u5C0F\u51E4\u51F0","xi\u01CEo f\xE8ng hu\xE1ng","\u{1F525}"],["\u5C0F\u5DEB\u5A46","xi\u01CEo w\u016B p\xF3","\u{1F9D9}\u200D\u2640\uFE0F"],["\u5C0F\u8D85\u4EBA","xi\u01CEo ch\u0101o r\xE9n","\u{1F9B8}"],["\u5C0F\u738B\u5B50","xi\u01CEo w\xE1ng z\u01D0","\u{1F934}"],["\u5C0F\u516C\u4E3B","xi\u01CEo g\u014Dng zh\u01D4","\u{1F478}"],["\u5927\u5DE8\u4EBA","d\xE0 j\xF9 r\xE9n","\u{1F5FF}"],["\u5C0F\u7CBE\u7075","xi\u01CEo j\u012Bng l\xEDng","\u{1F9DA}"],["\u5C0F\u5929\u4F7F","xi\u01CEo ti\u0101n sh\u01D0","\u{1F47C}"],["\u5C0F\u5DEB\u5E08","xi\u01CEo w\u016B sh\u012B","\u{1F9D9}"],["\u9B54\u6CD5\u5E08","m\xF3 f\u01CE sh\u012B","\u{1FA84}"],["\u5C0F\u6D77\u76D7","xi\u01CEo h\u01CEi d\xE0o","\u{1F3F4}\u200D\u2620\uFE0F"],["\u5C0F\u9A91\u58EB","xi\u01CEo q\xED sh\xEC","\u{1F6E1}\uFE0F"],["\u5B87\u822A\u5458","y\u01D4 h\xE1ng yu\xE1n","\u{1F468}\u200D\u{1F680}"],["\u79D1\u5B66\u5BB6","k\u0113 xu\xE9 ji\u0101","\u{1F52C}"],["\u97F3\u4E50\u5BB6","y\u012Bn yu\xE8 ji\u0101","\u{1F3B9}"],["\u5927\u53A8\u5E08","d\xE0 ch\xFA sh\u012B","\u{1F468}\u200D\u{1F373}"],["\u8FD0\u52A8\u5458","y\xF9n d\xF2ng yu\xE1n","\u{1F3C5}"],["\u6D88\u9632\u5458","xi\u0101o f\xE1ng yu\xE1n","\u{1F9D1}\u200D\u{1F692}"],["\u5927\u7070\u72FC","d\xE0 hu\u012B l\xE1ng","\u{1F43A}"],["\u5C0F\u7EA2\u5E3D","xi\u01CEo h\xF3ng m\xE0o","\u{1F452}"],["\u5339\u8BFA\u66F9","p\u01D0 nu\xF2 c\xE1o","\u{1F443}"],["\u7070\u59D1\u5A18","hu\u012B g\u016B ni\xE1ng","\u{1F460}"],["\u963F\u62C9\u4E01","\u0101 l\u0101 d\u012Bng","\u{1F9DE}"],["\u7F8E\u4EBA\u9C7C","m\u011Bi r\xE9n y\xFA","\u{1F9DC}\u200D\u2640\uFE0F"],["\u5C0F\u98DE\u8C61","xi\u01CEo f\u0113i xi\xE0ng","\u{1F418}"],["\u8718\u86DB\u4FA0","zh\u012B zh\u016B xi\xE1","\u{1F577}\uFE0F"],["\u94A2\u94C1\u4FA0","g\u0101ng ti\u011B xi\xE1","\u{1F916}"],["\u5927\u5192\u9669","d\xE0 m\xE0o xi\u01CEn","\u{1F5FA}\uFE0F"],["\u4E00\u5FC3\u4E00\u610F","y\u012B x\u012Bn y\u012B y\xEC"],["\u4E09\u5FC3\u4E8C\u610F","s\u0101n x\u012Bn \xE8r y\xEC"],["\u6625\u6696\u82B1\u5F00","ch\u016Bn nu\u01CEn hu\u0101 k\u0101i"],["\u79CB\u9AD8\u6C14\u723D","qi\u016B g\u0101o q\xEC shu\u01CEng"],["\u5927\u98CE\u5927\u96E8","d\xE0 f\u0113ng d\xE0 y\u01D4"],["\u98CE\u548C\u65E5\u4E3D","f\u0113ng h\xE9 r\xEC l\xEC"],["\u9E1F\u8BED\u82B1\u9999","ni\u01CEo y\u01D4 hu\u0101 xi\u0101ng"],["\u5C71\u6E05\u6C34\u79C0","sh\u0101n q\u012Bng shu\u01D0 xi\xF9"],["\u4E94\u989C\u516D\u8272","w\u01D4 y\xE1n li\xF9 s\xE8"],["\u4E03\u4E0A\u516B\u4E0B","q\u012B sh\xE0ng b\u0101 xi\xE0"],["\u4E5D\u725B\u4E00\u6BDB","ji\u01D4 ni\xFA y\u012B m\xE1o"],["\u5341\u5168\u5341\u7F8E","sh\xED qu\xE1n sh\xED m\u011Bi"],["\u534A\u4FE1\u534A\u7591","b\xE0n x\xECn b\xE0n y\xED"],["\u4E00\u4E94\u4E00\u5341","y\u012B w\u01D4 y\u012B sh\xED"],["\u4E1C\u5F20\u897F\u671B","d\u014Dng zh\u0101ng x\u012B w\xE0ng"],["\u5357\u6765\u5317\u5F80","n\xE1n l\xE1i b\u011Bi w\u01CEng"],["\u5DE6\u987E\u53F3\u76FC","zu\u01D2 g\xF9 y\xF2u p\xE0n"],["\u5927\u540C\u5C0F\u5F02","d\xE0 t\xF3ng xi\u01CEo y\xEC"],["\u5927\u60CA\u5C0F\u602A","d\xE0 j\u012Bng xi\u01CEo gu\xE0i"],["\u5929\u5357\u5730\u5317","ti\u0101n n\xE1n d\xEC b\u011Bi"],["\u98CE\u5439\u96E8\u6253","f\u0113ng chu\u012B y\u01D4 d\u01CE"],["\u6C34\u6EF4\u77F3\u7A7F","shu\u01D0 d\u012B sh\xED chu\u0101n"],["\u611A\u516C\u79FB\u5C71","y\xFA g\u014Dng y\xED sh\u0101n"],["\u753B\u86C7\u6DFB\u8DB3","hu\xE0 sh\xE9 ti\u0101n z\xFA"],["\u5B88\u682A\u5F85\u5154","sh\u01D2u zh\u016B d\xE0i t\xF9"],["\u4EA1\u7F8A\u8865\u7262","w\xE1ng y\xE1ng b\u01D4 l\xE1o"],["\u63A9\u8033\u76D7\u94C3","y\u01CEn \u011Br d\xE0o l\xEDng"],["\u81EA\u76F8\u77DB\u76FE","z\xEC xi\u0101ng m\xE1o d\xF9n"],["\u4E95\u5E95\u4E4B\u86D9","j\u01D0ng d\u01D0 zh\u012B w\u0101"],["\u72D0\u5047\u864E\u5A01","h\xFA ji\u01CE h\u01D4 w\u0113i"],["\u753B\u9F99\u70B9\u775B","hu\xE0 l\xF3ng di\u01CEn j\u012Bng"],["\u4E00\u9E23\u60CA\u4EBA","y\u012B m\xEDng j\u012Bng r\xE9n"],["\u9A6C\u5230\u6210\u529F","m\u01CE d\xE0o ch\xE9ng g\u014Dng"],["\u864E\u5934\u86C7\u5C3E","h\u01D4 t\xF3u sh\xE9 w\u011Bi"],["\u9F99\u98DE\u51E4\u821E","l\xF3ng f\u0113i f\xE8ng w\u01D4"],["\u751F\u9F99\u6D3B\u864E","sh\u0113ng l\xF3ng hu\xF3 h\u01D4"],["\u5929\u5929\u5411\u4E0A","ti\u0101n ti\u0101n xi\xE0ng sh\xE0ng"],["\u597D\u597D\u5B66\u4E60","h\u01CEo h\u01CEo xu\xE9 x\xED"],["\u4E8B\u534A\u529F\u500D","sh\xEC b\xE0n g\u014Dng b\xE8i"],["\u4E00\u4E3E\u4E24\u5F97","y\u012B j\u01D4 li\u01CEng d\xE9"],["\u5FC3\u82B1\u6012\u653E","x\u012Bn hu\u0101 n\xF9 f\xE0ng"],["\u7709\u5F00\u773C\u7B11","m\xE9i k\u0101i y\u01CEn xi\xE0o"],["\u6625\u534E\u79CB\u5B9E","ch\u016Bn hu\xE1 qi\u016B sh\xED"],["\u77E5\u9519\u5C31\u6539","zh\u012B cu\xF2 ji\xF9 g\u01CEi"],["\u4E00\u5E06\u98CE\u987A","y\u012B f\u0101n f\u0113ng sh\xF9n"],["\u4E07\u7D2B\u5343\u7EA2","w\xE0n z\u01D0 qi\u0101n h\xF3ng"],["\u767E\u82B1\u9F50\u653E","b\u01CEi hu\u0101 q\xED f\xE0ng"],["\u91D1\u9E21\u72EC\u7ACB","j\u012Bn j\u012B d\xFA l\xEC"],["\u5BF9\u725B\u5F39\u7434","du\xEC ni\xFA t\xE1n q\xEDn"],["\u523B\u821F\u6C42\u5251","k\xE8 zh\u014Du qi\xFA ji\xE0n"],["\u53F6\u843D\u5F52\u6839","y\xE8 lu\xF2 gu\u012B g\u0113n"],["\u6C34\u5230\u6E20\u6210","shu\u01D0 d\xE0o q\xFA ch\xE9ng"],["\u96EA\u4E2D\u9001\u70AD","xu\u011B zh\u014Dng s\xF2ng t\xE0n"],["\u9526\u4E0A\u6DFB\u82B1","j\u01D0n sh\xE0ng ti\u0101n hu\u0101"],["\u65E5\u65B0\u6708\u5F02","r\xEC x\u012Bn yu\xE8 y\xEC"],["\u6708\u660E\u661F\u7A00","yu\xE8 m\xEDng x\u012Bng x\u012B"],["\u98CE\u5E73\u6D6A\u9759","f\u0113ng p\xEDng l\xE0ng j\xECng"],["\u6C34\u843D\u77F3\u51FA","shu\u01D0 lu\xF2 sh\xED ch\u016B"],["\u706B\u6811\u94F6\u82B1","hu\u01D2 sh\xF9 y\xEDn hu\u0101"],["\u6625\u8272\u6EE1\u56ED","ch\u016Bn s\xE8 m\u01CEn yu\xE1n"],["\u4E07\u91CC\u65E0\u4E91","w\xE0n l\u01D0 w\xFA y\xFAn"],["\u79CB\u98CE\u843D\u53F6","qi\u016B f\u0113ng lu\xF2 y\xE8"],["\u51B0\u5929\u96EA\u5730","b\u012Bng ti\u0101n xu\u011B d\xEC"],["\u7535\u95EA\u96F7\u9E23","di\xE0n sh\u01CEn l\xE9i m\xEDng"],["\u98CE\u96E8\u4EA4\u52A0","f\u0113ng y\u01D4 ji\u0101o ji\u0101"],["\u4E91\u5F00\u96FE\u6563","y\xFAn k\u0101i w\xF9 s\xE0n"]];function Wn(i){return i.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"")}var S0=/(ee|oo|th|sh|ch|tch|ck|wh|ph)/;function Hl(i,t,e){let n=t.length;switch(i){case"two":return n===2;case"two-short":return n===2&&e.length<=8;case"two-long":return n===2&&e.length>=9;case"three":return n===3;case"two-three":return n===2||n===3;case"idiom":return n===4;case"idiom-three":return n===3||n===4;default:return!0}}function Dh(i,t){let e=i.slice();for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function $s(i){let t=[];switch(i.kind){case"letters":t=(i.letters||"abcdefghijklmnopqrstuvwxyz").split("").map(n=>({kind:"letter",text:n,upper:!!i.upper}));break;case"en":t=ps.map(([n,s,r])=>({kind:"en",text:n,hint:`${s} ${r}`})).filter(n=>(!i.len||n.text.length>=i.len[0]&&n.text.length<=i.len[1])&&(i.filter!=="combo"||S0.test(n.text)));break;case"hanzi":t=Gn.map(([n,s])=>{let r=[s.normalize("NFC")];return{kind:"hanzi",text:r.map(Wn).join(""),hanzi:n,py:r,pl:r.map(Wn)}}).filter(n=>(!i.len||n.text.length>=i.len[0]&&n.text.length<=i.len[1])&&(i.filter!=="zhchsh"||/^(zh|ch|sh)/.test(n.text)));break;case"zh":t=ms.map(([n,s,r])=>{let a=s.split(" ").map(o=>o.normalize("NFC"));return{kind:"zh",text:a.map(Wn).join(""),hanzi:n,py:a,pl:a.map(Wn),hint:r||""}}).filter(n=>!i.filter||Hl(i.filter,n.hanzi,n.text));break;default:t=[]}let e=new Set;return t.filter(n=>e.has(n.text)?!1:(e.add(n.text),!0))}function E0(i,t,e){let{segments:n,segLen:s}=i.boss;if(i.kind==="letters"){let o=(i.letters||"abcdefghijklmnopqrstuvwxyz").split(""),l=[];for(let c=0;c<n;c++){let h=s[0]+Math.floor(e()*(s[1]-s[0]+1));l.push({kind:"letters",text:Dh(o,e).slice(0,h).join("")})}return l}let r=t.filter(o=>{let l=i.kind==="zh"?o.hanzi.length:o.text.length;return l>=s[0]&&l<=s[1]}),a=r.length>=n?r:t;return Dh(a,e).slice(0,n).map(o=>({...o}))}function Ys(i,t,e){let n={items:t,last:null,bossSegs:i.boss?E0(i,t,e):null};return n.pick=(s,r)=>{let a=c=>!s.has(c.text[0]),o=t.filter(c=>a(c)&&c!==n.last&&!(r&&r.has(c.text[0])));o.length||(o=t.filter(c=>a(c)&&c!==n.last)),o.length||(o=t.filter(a)),o.length||(o=t);let l=o[Math.floor(e()*o.length)];return n.last=l,l},n}function w0(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var T0=.8,Uh={2:[-5.3,5.3],3:[-6.9,0,6.9]};function wn(){let i=new Map,t=(R,L)=>{i.has(R)||i.set(R,[]),i.get(R).push(L)},e=(R,L)=>{(i.get(R)||[]).forEach(z=>z(L))},n=Math.random,s=null,r=1,a=()=>s.combo>=25?3:s.combo>=10?2:1,o=()=>s.targets.filter(R=>R.kind==="normal").length,l=()=>s.targets.filter(R=>R.kind==="minion").length,c=()=>{let R=s.targets.find(L=>L.kind==="boss");return R?R.text[R.typed]:null};function h(R){s.phase=R,s.phases.push(R),e("phase",{phase:R,summary:R==="won"||R==="lost"||R==="ended"?k():null})}function f(R,L={}){n=w0(L.seed!=null?L.seed:(Date.now()^Math.floor(Math.random()*1e9))>>>0);let z=$s(R),K=Ys(R,z,n);s={level:R,items:z,spawner:K,phase:"intro",introT:2.4,time:0,hearts:R.practice?1/0:3,targets:[],lockedId:null,spawned:0,destroyed:0,missed:0,combo:0,maxCombo:0,score:0,correct:0,wrong:0,sinceSpawn:99,flash:0,winT:0,phases:[],boss:R.boss?{segs:K.bossSegs,idx:0,charge:0,chargeTime:30,minionT:7,minionGap:9,maxMinions:1,active:!1,defeated:!1,nextT:0}:null},r=1,s.boss&&x(),h("intro")}function p(R,L){if(!Uh[R])return(n()*2-1)*5.5;let z=Uh[R],K=W=>L.find(nt=>Math.abs(nt.baseX-W)<.6&&nt.p<.55),F=z.filter(W=>!K(W));if(F.length)return F[Math.floor(n()*F.length)];let Y=z[0];for(let W of z){let nt=K(W);nt&&nt.p>(K(Y)?.p||0)&&(Y=W)}return Y}function u(R,L,z,K,F){return{id:r++,item:R,kind:L,text:R.text,typed:0,x:z,baseX:z,p:K,born:s.time,phase:n()*Math.PI*2,shake:0,hitFlash:0,dead:!1,fall:F}}function g(){let R=s.level.practice&&s.destroyed>=12?3:s.level.simultaneous,L=s.targets.filter(Y=>Y.kind==="normal"),z=new Set(s.targets.map(Y=>Y.text[0])),K=s.spawner.pick(z,null),F=u(K,"normal",p(R,L),0,s.level.practice?Math.max(11,s.level.fall-s.destroyed*.22):s.level.fall);s.targets.push(F),s.spawned++,s.sinceSpawn=0,e("spawn",F)}function x(){let R=s.boss,L=u(R.segs[R.idx],"boss",0,T0,1/0);s.targets.push(L),R.active=!0,e("bossSeg",{index:R.idx,total:R.segs.length,target:L})}function m(){let R=new Set([c()]),L=s.spawner.pick(new Set(s.targets.map(K=>K.text[0])),R),z=u(L,"minion",(n()<.5?-1:1)*7.6,0,22);s.targets.push(z),e("spawn",z)}function d(R){let L=s.targets.indexOf(R);L>=0&&s.targets.splice(L,1),R.dead=!0,s.lockedId===R.id&&(s.lockedId=null)}function E(){s.level.practice||(s.hearts=Math.max(0,s.hearts-1),s.combo=0,e("heart",{hearts:s.hearts}),s.hearts<=0&&h("lost"))}function S(R){s.winT=R,h("clearing")}function v(R){e("reach",R),d(R),s.level.practice?s.missed++:E()}function D(R){if(s.score+=50*R.text.length*a(),e("kill",R),d(R),(R.kind==="normal"||R.kind==="minion")&&s.destroyed++,R.kind==="boss"){let L=s.boss;L.active=!1,L.idx++,L.charge=0,e("bossHit",{index:L.idx,total:L.segs.length}),L.idx>=L.segs.length?(L.defeated=!0,e("bossDown",{}),S(2.6)):L.nextT=1.4}}function w(R,L){R.typed++,s.correct++,s.combo++,s.combo>s.maxCombo&&(s.maxCombo=s.combo),R.hitFlash=.18,s.score+=10*a(),e("hit",{target:R,key:L}),R.typed>=R.text.length&&D(R)}function A(R,L){s.wrong++,s.combo=0,s.flash=.25,R&&(R.shake=.3),e("miss",{target:R,key:L})}function M(R){if(!s||s.phase!=="playing"||!/^[a-z]$/.test(R))return"ignored";let L=s.targets.find(K=>K.id===s.lockedId)||null;if(L)return L.text[L.typed]===R?(w(L,R),"hit"):(A(L,R),"miss");let z=s.targets.filter(K=>K.text[K.typed]===R);return z.length?(z.sort((K,F)=>(F.kind!=="boss"?F.p:-1)-(K.kind!=="boss"?K.p:-1)),L=z[0],s.lockedId=L.id,e("lock",L),w(L,R),"hit"):(A(null,R),"miss")}function _(R){let L=s.boss;if(!L.defeated){if(!L.active){L.nextT-=R,L.nextT<=0&&x();return}L.charge+=R/L.chargeTime,L.charge>=1&&(L.charge=0,e("bossFire",{}),E()),L.minionT-=R,L.minionT<=0&&l()<L.maxMinions&&(m(),L.minionT=L.minionGap)}}function y(R){if(s){if(s.phase==="intro"){s.introT-=R,s.introT<=0&&h("playing");return}if(s.phase==="clearing"){s.winT-=R,s.winT<=0&&h(s.hearts>0?"won":"lost");return}if(s.phase==="playing"){if(s.time+=R,s.sinceSpawn+=R,s.flash=Math.max(0,s.flash-R),s.boss&&_(R),!s.level.boss){let L=s.level.practice&&s.destroyed>=12?3:s.level.simultaneous,z=s.level.practice?Math.max(2.6,s.level.gap-s.destroyed*.05):s.level.gap;(s.level.practice||s.spawned<s.level.count)&&o()<L&&s.sinceSpawn>=z&&g()}for(let L of s.targets.slice())L.dead||(L.shake=Math.max(0,L.shake-R),L.hitFlash=Math.max(0,L.hitFlash-R),L.kind!=="boss"&&(L.p+=R/L.fall,L.x=L.baseX+Math.sin((s.time-L.born)*1.3+L.phase)*.3,L.p>=1&&v(L)));!s.level.boss&&!s.level.practice&&s.hearts>0&&s.spawned>=s.level.count&&o()===0&&S(1.2)}}}function I(){s&&s.phase==="playing"&&h("ended")}function k(){let R=s.correct+s.wrong,L=Math.max(s.time,1e-6)/60;return{stars:s.level.practice?0:s.hearts,hearts:s.level.practice?null:s.hearts,accuracy:R?s.correct/R:1,kpm:s.correct/L,maxCombo:s.maxCombo,score:s.score,destroyed:s.destroyed,missed:s.missed,time:s.time}}function N(){if(!s)return{phase:"none",level:null,phase_:"none",targets:[],candidates:[],hearts:null,boss:null};let R=s.targets.find(L=>L.id===s.lockedId)||null;return{level:{n:s.level.n,tier:s.level.tier,idx:s.level.idx,boss:!!s.level.boss,practice:!!s.level.practice,name:s.level.name},phase:s.phase,phases:s.phases.slice(),introT:s.introT,time:s.time,hearts:s.level.practice?null:s.hearts,targets:s.targets.map(L=>({id:L.id,kind:L.kind,text:L.text,typed:L.typed,x:L.x,p:L.p,next:L.text[L.typed],item:L.item,shake:L.shake})),lockedId:s.lockedId,next:R?R.text[R.typed]:null,candidates:R?[]:s.targets.map(L=>L.text[L.typed]),spawned:s.spawned,count:s.level.count||0,destroyed:s.destroyed,missed:s.missed,combo:s.combo,maxCombo:s.maxCombo,score:s.score,correct:s.correct,wrong:s.wrong,accuracy:s.correct+s.wrong?s.correct/(s.correct+s.wrong):1,boss:s.boss?{idx:s.boss.idx,total:s.boss.segs.length,charge:s.boss.charge,active:s.boss.active,defeated:s.boss.defeated,nextT:s.boss.nextT}:null,winT:s.winT,items:s.items.length}}return{start:f,key:M,update:y,stop:I,state:N,summary:k,on:t}}var Fe=[{id:"starter",name:"\u5C0F\u536B\u58EB\u53F7",how:"\u521D\u59CB\u98DE\u8239",need:{},style:{hull:"#f4f7ff",accent:"#2f7bff",glass:"#8fe6ff",glow:"#6cf0ff",len:2.6,rad:.34,wing:1.5,sweep:.55,fin:.5,shape:"classic"}},{id:"meteor",name:"\u6D41\u661F\u53F7",how:"\u96C6\u6EE1 10 \u9897\u661F",need:{stars:10},style:{hull:"#ff7a3d",accent:"#ffd23f",glass:"#fff2a8",glow:"#ffb347",len:3.1,rad:.3,wing:1.25,sweep:.95,fin:.8,shape:"dart"}},{id:"gale",name:"\u75BE\u98CE\u53F7",how:"\u96C6\u6EE1 28 \u9897\u661F",need:{stars:28},style:{hull:"#37e3b1",accent:"#0b6b5a",glass:"#d0fff4",glow:"#7cffe0",len:2.5,rad:.32,wing:2,sweep:1.35,fin:.4,shape:"delta"}},{id:"galaxy",name:"\u94F6\u6CB3\u53F7",how:"\u96C6\u6EE1 52 \u9897\u661F",need:{stars:52},style:{hull:"#a98bff",accent:"#ffd36b",glass:"#e6dcff",glow:"#c9a8ff",len:2.6,rad:.36,wing:1.3,sweep:.5,fin:.6,shape:"ring"}},{id:"dawn",name:"\u66D9\u5149\u53F7",how:"\u51FB\u8D25\u5B57\u6BCD\u661F\u4E91\u7684 Boss",need:{boss:0},style:{hull:"#fff1c9",accent:"#ff9f1c",glass:"#ffe9a8",glow:"#ffe27a",len:2.8,rad:.3,wing:1.6,sweep:.6,fin:.5,shape:"twin"}},{id:"rainbow",name:"\u5F69\u8679\u53F7",how:"\u51FB\u8D25\u5355\u8BCD\u661F\u7403\u7684 Boss",need:{boss:1},style:{hull:"#ffffff",accent:"#ff6fb5",glass:"#ffd6ee",glow:"#ff9ad5",len:2.5,rad:.34,wing:1.9,sweep:.4,fin:.5,shape:"rainbow"}},{id:"dragon",name:"\u795E\u9F99\u53F7",how:"\u51FB\u8D25\u6C49\u5B57\u661F\u57DF\u7684 Boss",need:{boss:2},style:{hull:"#d7263d",accent:"#ffd23f",glass:"#ffb36b",glow:"#ff8c42",len:3.3,rad:.3,wing:1.4,sweep:.8,fin:.9,shape:"dragon"}},{id:"phoenix",name:"\u51E4\u51F0\u53F7",how:"\u51FB\u8D25\u8BCD\u8BED\u94F6\u6CB3\u7684 Boss",need:{boss:3},style:{hull:"#ffb703",accent:"#fb5607",glass:"#fff0b3",glow:"#ffd166",len:2.7,rad:.32,wing:2.2,sweep:.3,fin:.6,shape:"phoenix"}}];function Zs(i){return Fe.find(t=>t.id===i)||Fe[0]}function gs(i,t){let e=i.need||{};return!(e.stars!=null&&t.stars<e.stars||e.boss!=null&&!t.bossBeaten[e.boss])}function Vl(){return{v:1,levels:{},ship:Fe[0].id,ships:[Fe[0].id],settings:{music:!0,sfx:!0},helpSeen:!1}}function mo(i){let t=i||qs,e=n();function n(){try{let x=localStorage.getItem(t);if(x){let m=JSON.parse(x);if(m&&m.v===1&&m.levels&&m.settings)return{...Vl(),...m}}}catch{}return Vl()}function s(){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function r(){return{stars:a(),bossBeaten:[0,1,2,3].map(x=>(e.levels[String(x*8+8)]?.stars||0)>=1)}}function a(){let x=0;for(let m in e.levels)x+=e.levels[m].stars||0;return x}function o(x){return e.levels[String(x)]?.stars||0}function l(x){return x<=1?!0:o(x-1)>=1}function c(){for(let x of le)if(l(x.n)&&o(x.n)===0)return x.n;return le[le.length-1].n}function h(x,m){let d=String(x),E=e.levels[d],S=!E||m.stars>E.stars||m.stars===E.stars&&m.score>E.score;S&&(e.levels[d]={stars:m.stars,score:m.score,accuracy:m.accuracy,kpm:m.kpm}),s();let v=r(),D=Fe.filter(w=>gs(w,v)&&!e.ships.includes(w.id));return D.length&&(e.ships=Fe.filter(w=>gs(w,v)).map(w=>w.id),s()),{newBest:S,unlocked:D}}function f(x){return e.ships.includes(x)?(e.ship=x,s(),!0):!1}function p(x,m){e.settings[x]=!!m,s()}function u(){e.helpSeen=!0,s()}function g(){let x=e.settings;e=Vl(),e.settings=x,s()}return{levelRec:x=>e.levels[String(x)]||null,stars:o,totalStars:a,isUnlocked:l,currentLevel:c,recordWin:h,selectShip:f,selectedShip:()=>Zs(e.ship),ownedShips:()=>e.ships.slice(),isShipOwned:x=>e.ships.includes(x),settings:()=>({...e.settings}),setSetting:p,helpSeen:()=>!!e.helpSeen,markHelpSeen:u,reset:g,raw:()=>JSON.parse(JSON.stringify(e))}}function Nh(){let i=[],t=[],e=[],n=[],s=new Set,r=!1;function a(o){let l=o.code||"",c=/^Key([A-Z])$/.exec(l);return c?c[1].toLowerCase():o.key&&/^[a-zA-Z]$/.test(o.key)?o.key.toLowerCase():null}return window.addEventListener("keydown",o=>{if(o.metaKey||o.ctrlKey||o.altKey)return;let l=a(o);if(l){o.preventDefault(),o.repeat||(s.has(l)||e.forEach(c=>c(l,!0)),s.add(l),r||i.forEach(c=>c(l)));return}(o.code==="Space"||/^Arrow/.test(o.code||""))&&o.preventDefault(),(o.key==="Escape"||o.code==="Escape"||o.keyCode===27)&&(o.preventDefault(),!o.repeat&&!r&&t.forEach(c=>c()))}),window.addEventListener("keyup",o=>{let l=a(o);l&&s.has(l)&&(s.delete(l),e.forEach(c=>c(l,!1)))}),window.addEventListener("blur",()=>{for(let o of Array.from(s))e.forEach(l=>l(o,!1));s.clear(),n.forEach(o=>o())}),{onKey:o=>i.push(o),onEsc:o=>t.push(o),onPhysical:o=>e.push(o),onBlur:o=>n.push(o),setIgnoreKeys:o=>{r=!!o},inject:(o,l={})=>{let c=!!l.upper;window.dispatchEvent(new KeyboardEvent("keydown",{key:c?o.toUpperCase():o,code:"Key"+o.toUpperCase(),bubbles:!0,cancelable:!0})),window.dispatchEvent(new KeyboardEvent("keyup",{key:o,code:"Key"+o.toUpperCase(),bubbles:!0,cancelable:!0}))},injectEsc:()=>{window.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",keyCode:27,bubbles:!0,cancelable:!0}))}}}function Fh(i){let t=null,e=null,n=null,s=null,r=i?i.sfx!==!1:!0,a=i?i.music!==!1:!0,o=!1,l=null,c=null,h=0,f=0;function p(){if(!o)return null;if(!t){let _=window.AudioContext||window.webkitAudioContext;if(!_)return null;t=new _,e=t.createGain(),e.gain.value=.7,e.connect(t.destination),n=t.createGain(),n.gain.value=r?1:0,n.connect(e),s=t.createGain(),s.gain.value=a?.32:0,s.connect(e)}return t.state==="suspended"&&t.resume(),t}function u(_){let y=p();if(!y||!r)return;let I=y.currentTime+(_.delay||0),k=y.createOscillator(),N=y.createGain();k.type=_.type||"sine",k.frequency.setValueAtTime(_.freq,I),_.slide&&k.frequency.exponentialRampToValueAtTime(Math.max(20,_.freq+_.slide),I+_.dur),N.gain.setValueAtTime(1e-4,I),N.gain.linearRampToValueAtTime(_.vol,I+(_.attack||.005)),N.gain.exponentialRampToValueAtTime(1e-4,I+_.dur),k.connect(N),N.connect(_.out||n),k.start(I),k.stop(I+_.dur+.03)}function g(_){let y=p();if(!y||!_.out&&!r)return;let I=y.currentTime+(_.delay||0),k=Math.max(1,Math.ceil(y.sampleRate*_.dur)),N=y.createBuffer(1,k,y.sampleRate),R=N.getChannelData(0);for(let F=0;F<k;F++)R[F]=Math.random()*2-1;let L=y.createBufferSource();L.buffer=N;let z=y.createBiquadFilter();z.type=_.filter||"lowpass",z.frequency.setValueAtTime(_.freq||1e3,I),_.slide&&z.frequency.exponentialRampToValueAtTime(Math.max(40,(_.freq||1e3)+_.slide),I+_.dur),z.Q.value=_.q||.8;let K=y.createGain();K.gain.setValueAtTime(_.vol,I),K.gain.exponentialRampToValueAtTime(1e-4,I+_.dur),L.connect(z),z.connect(K),K.connect(_.out||n),L.start(I),L.stop(I+_.dur+.03)}let x={key:()=>u({freq:1500+Math.random()*300,type:"triangle",dur:.03,vol:.06}),hit:()=>u({freq:900+Math.random()*120,type:"square",dur:.08,vol:.1,slide:-520}),lock:()=>u({freq:1320,type:"triangle",dur:.05,vol:.06}),miss:()=>{u({freq:170,type:"square",dur:.16,vol:.14,slide:-50}),g({dur:.08,vol:.08,freq:500})},kill:()=>{g({dur:.42,vol:.38,freq:1100,slide:-800}),u({freq:130,type:"sine",dur:.3,vol:.28,slide:-70})},heart:()=>{u({freq:95,type:"sine",dur:.5,vol:.5,slide:-45}),g({dur:.5,vol:.22,freq:600,slide:-450})},combo:()=>[660,880,1100].forEach((_,y)=>u({freq:_,type:"triangle",dur:.12,vol:.14,delay:y*.06})),click:()=>u({freq:620,type:"triangle",dur:.06,vol:.12}),tick:()=>u({freq:660,type:"triangle",dur:.08,vol:.15}),go:()=>u({freq:990,type:"triangle",dur:.22,vol:.2}),star:_=>u({freq:1047+_*220,type:"sine",dur:.3,vol:.2,delay:(_||0)*.25}),win:()=>{[523,659,784,1047].forEach((_,y)=>u({freq:_,type:"triangle",dur:.35,vol:.22,delay:y*.12})),[1047,1319,1568].forEach(_=>u({freq:_,type:"sine",dur:.9,vol:.12,delay:.5}))},lose:()=>[392,330,262].forEach((_,y)=>u({freq:_,type:"triangle",dur:.4,vol:.18,delay:y*.22})),unlock:()=>[523,659,784,1047,1319,1568].forEach((_,y)=>u({freq:_,type:"sine",dur:.2,vol:.16,delay:y*.07})),bossHit:()=>{g({dur:.6,vol:.45,freq:700,slide:-500}),u({freq:90,type:"sine",dur:.5,vol:.4,slide:-40})},bossFire:()=>{g({dur:.7,vol:.4,freq:300,slide:300,filter:"bandpass",q:2}),u({freq:180,type:"sawtooth",dur:.7,vol:.16,slide:200})},bossDown:()=>{[0,.25,.5,.9].forEach(_=>{g({dur:.6,vol:.45,freq:900,slide:-700,delay:_}),u({freq:110,type:"sine",dur:.5,vol:.35,slide:-60,delay:_})}),[523,659,784,1047,1319].forEach((_,y)=>u({freq:_,type:"triangle",dur:.4,vol:.2,delay:1.4+y*.12}))}};function m(_,y){let I=x[_];I&&I(y)}let d={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5},E=[[d.C3,d.E3,d.G3],[d.G3,d.B3,d.D4],[d.A3,d.C4,d.E4],[d.F3,d.A3,d.C4]],S=[d.C5,0,d.E5,d.G5,0,d.A5,d.G5,0,d.E5,0,d.D5,d.E5,0,d.C5,0,0,d.D5,0,d.G5,0,d.E5,0,d.D5,0,d.C5,0,d.A4,0,d.C5,0,0,0,d.E5,0,d.A5,0,d.G5,0,d.E5,0,d.D5,0,d.E5,d.G5,0,d.A5,0,0,d.G5,0,d.E5,0,d.D5,0,d.C5,0,d.D5,0,d.G4,0,d.C5,0,0,0],v=(_,y)=>_*Math.pow(2,y/12);function D(_,y,I){let k=Math.floor(_/16)%4,N=_%16,R=l==="boss",L=R?-3:0,z=E[R?[2,3,0,1][k]:k];(N===0||N===8||N===11&&k%2===1)&&u({freq:v(z[0]/2,L),type:"triangle",dur:.28,vol:.5,out:s,attack:.01}),N===0&&z.forEach(F=>{let Y=t,W=Y.createOscillator(),nt=Y.createGain(),dt=Y.createBiquadFilter();W.type="sawtooth",W.frequency.value=v(F,L),dt.type="lowpass",dt.frequency.value=R?700:1400,nt.gain.setValueAtTime(1e-4,y),nt.gain.linearRampToValueAtTime(.06,y+.25),nt.gain.setValueAtTime(.06,y+1.4),nt.gain.exponentialRampToValueAtTime(1e-4,y+1.85),W.connect(dt),dt.connect(nt),nt.connect(s),W.start(y),W.stop(y+1.9)});let K=S[_%64];K&&!(R&&_%3===1)&&u({freq:v(K,L),type:R?"square":"triangle",dur:.2,vol:R?.1:.16,out:s,attack:.01}),(N===0||N===8||R&&N===10)&&u({freq:140,type:"sine",dur:.16,vol:.5,slide:-70,out:s,attack:.002}),N%2===0&&g({dur:.04,vol:.06,freq:7e3,filter:"highpass",out:s}),(N===4||N===12)&&g({dur:.12,vol:.12,freq:1800,filter:"bandpass",q:.8,out:s})}function w(){if(!t||!l)return;let _=l==="boss"?126:112,y=60/_/4;for(;h<t.currentTime+.12;)D(f,h,_),h+=y,f=(f+1)%64}function A(_){l=_,!(!t||!a||!_)&&(c||(h=t.currentTime+.05,f=0,c=setInterval(w,25)))}function M(){l=null,c&&(clearInterval(c),c=null)}return{unlock(){o=!0,p(),l&&A(l)},sfx:m,music(_){_?A(_):M()},setSfx(_){r=!!_,n&&(n.gain.value=r?1:0)},setMusic(_){a=!!_,s&&(s.gain.value=a?.32:0),a&&l&&A(l)},state(){return{ctx:t?t.state:"none",sfx:r,music:a,mode:l}}}}var A0='ui-rounded, "Arial Rounded MT Bold", "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif',xo=(i,t)=>`${i} ${Math.round(t)}px ${A0}`,Gl=null;function go(i,t){return Gl||(Gl=getComputedStyle(document.documentElement).getPropertyValue("--letters").trim()||"monospace"),`${i} ${Math.round(t)}px ${Gl}`}var R0="#ffd84d",C0="rgba(255,255,255,0.92)";function I0(i){switch(i.kind){case"letter":return[3,3];case"letters":return[.95*i.text.length+1.6,3];case"en":return[Math.min(6.8,Math.max(4,.72*i.text.length+1.6)),3.4];case"hanzi":return[3.4,3.9];case"zh":return[Math.min(9.4,Math.max(5,1.75*i.hanzi.length+1.6)),3.9];default:return[3,3]}}function P0(i,t,e,n,s,r){if(i.beginPath(),r>=n/2||r>=s/2){i.arc(t+n/2,e+s/2,Math.min(n,s)/2,0,Math.PI*2);return}i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function Oh(i,t,e,n,s,r,a,o){let l=Array.from(t),c=n;i.textAlign="left";for(let h=0;h<l.length;h++){let f=l[h],p=i.measureText(f).width;h<e?i.fillStyle=R0:h===e&&a?(i.fillStyle=r?"#ff5a5a":"#ffffff",i.fillRect(c-p*.08,s+o*.9,p*1.16,o)):i.fillStyle=C0,i.fillText(f,c,s),c+=p}return c}function Wl(i,t,e,n,s,r,a=xo){let o=e;for(i.font=a(r,o);i.measureText(t).width>s&&o>n;)o*=.95,i.font=a(r,o);return o}function L0(i,t,e,n,s,r){i.clearRect(0,0,n,s),i.save();let a=t.kind==="letter",o=Math.max(2,Math.round(s*.03)),l=a?s:s*.2;P0(i,o,o,n-o*2,s-o*2,l),i.fillStyle="rgba(8, 12, 34, 0.82)",i.fill(),i.lineWidth=Math.max(3,s*.03),i.strokeStyle=e.urgent?"#ff6b6b":e.locked?"#ffffff":r,i.shadowColor=e.locked?r:"rgba(0,0,0,0)",i.shadowBlur=e.locked?s*.14:0,i.stroke(),i.restore();let c=e.typed,h=e.flash;if(i.textBaseline="middle",i.shadowColor="rgba(0,0,0,0.35)",i.shadowBlur=s*.03,t.kind==="letter"){let w=t.upper?t.text.toUpperCase():t.text;i.font=go(900,s*.64),i.fillStyle=e.flash?"#ff5a5a":"#ffffff",i.textAlign="center",i.fillText(w,n/2,s*.54);return}if(t.kind==="letters"||t.kind==="en"){let w=t.kind==="en",A=Wl(i,t.text,s*(w?.42:.5),s*.14,n*.86,900,go),M=i.measureText(t.text).width,_=(n-M)/2,y=w?s*.38:s*.52;Oh(i,t.text,c,_,y,h,!0,Math.max(3,A*.1)),w&&t.hint&&(i.font=xo(700,s*.19),i.fillStyle="rgba(207, 227, 255, 0.92)",i.textAlign="center",i.fillText(t.hint,n/2,s*.78));return}let f=Array.from(t.hanzi),p=f.length,u=Wl(i,t.hanzi,s*(p===1?.5:.4),s*.12,n*.8,900),g=i.measureText(t.hanzi).width,x=g/p,m=(n-g)/2;i.font=xo(900,u),i.fillStyle="#ffffff",i.textAlign="center";let d=s*.4;for(let w=0;w<p;w++)i.fillText(f[w],m+x*(w+.5),d);let E=t.py.reduce((w,A)=>A.length>w.length?A:w,""),S=Wl(i,E,s*(p===1?.22:.165),s*.085,x*1.02,800,go);i.font=go(800,S);let v=s*(p===1?.79:.77),D=0;for(let w=0;w<p;w++){let A=t.pl[w].length,M=Math.max(0,Math.min(A,c-D)),_=i.measureText(t.py[w]).width;Oh(i,t.py[w],M,m+x*(w+.5)-_/2,v,h,c>=D&&c<D+A,Math.max(2,S*.12)),D+=A}t.hint&&(i.font=xo(900,s*.2),i.textAlign="right",i.fillStyle="#ffffff",i.fillText(t.hint,n-o-s*.1,o+s*.15))}function Xl(i,t,e){let[n,s]=I0(i),r=Math.max(64,Math.round(n*t)),a=Math.max(64,Math.round(s*t)),o=document.createElement("canvas");o.width=r,o.height=a;let l=new En(o);l.colorSpace=Ee,l.minFilter=Ke,l.magFilter=Ke,l.generateMipmaps=!1;let c=new $e({map:l,transparent:!0,depthTest:!1,depthWrite:!1}),h=new en(c);h.scale.set(n,s,1),h.renderOrder=30;let f=o.getContext("2d"),p=null,u={sprite:h,w:n,h:s,item:i,ppu:t,canvas:o,update(g){let x=`${g.typed}|${g.locked?1:0}|${g.flash?1:0}|${g.urgent?1:0}`;x!==p&&(p=x,L0(f,i,g,r,a,e),l.needsUpdate=!0)},dispose(){l.dispose(),c.dispose()}};return u.update({typed:0}),u}var yn=2e3;function D0(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,i),s.addColorStop(.35,i.replace(/,1\)$/,",0.55)")),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new En(e);return r.colorSpace=Ee,r}function U0(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.strokeStyle="rgba(255,255,255,1)",t.lineWidth=18,t.beginPath(),t.arc(128,128,110,0,Math.PI*2),t.stroke(),t.filter="blur(6px)",t.stroke();let e=new En(i);return e.colorSpace=Ee,e}function Bh(i){let t=new Float32Array(yn*3),e=new Float32Array(yn*3),n=new Float32Array(yn),s=new Float32Array(yn),r=new Float32Array(yn*3),a=new Float32Array(yn),o=new Float32Array(yn),l=new Float32Array(yn),c=new Float32Array(yn),h=new Ue;h.setAttribute("position",new Re(t,3).setUsage(Ws)),h.setAttribute("aColor",new Re(e,3).setUsage(Ws)),h.setAttribute("aSize",new Re(n,1).setUsage(Ws)),h.setAttribute("aAlpha",new Re(s,1).setUsage(Ws));let f=new on({uniforms:{uScale:{value:600}},vertexShader:`
      attribute float aSize; attribute vec3 aColor; attribute float aAlpha;
      varying vec3 vColor; varying float vAlpha; uniform float uScale;
      void main() {
        vColor = aColor; vAlpha = aAlpha;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uScale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        float r = length(d) * 2.0;
        float a = smoothstep(1.0, 0.12, r);
        gl_FragColor = vec4(vColor, a * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:je}),p=new ls(h,f);p.frustumCulled=!1,p.renderOrder=25,i.add(p);let u=0,g=new Kt;function x(F){let Y=u;u=(u+1)%yn,t[Y*3]=F.x,t[Y*3+1]=F.y,t[Y*3+2]=F.z,r[Y*3]=F.vx,r[Y*3+1]=F.vy,r[Y*3+2]=F.vz,g.set(F.color),e[Y*3]=g.r,e[Y*3+1]=g.g,e[Y*3+2]=g.b,a[Y]=o[Y]=F.life,l[Y]=n[Y]=F.size,s[Y]=1,c[Y]=F.grav||0}let m=(F,Y)=>F+Math.random()*(Y-F),d=F=>F[Math.floor(Math.random()*F.length)];function E(F,Y,W,nt=1,dt=0){let kt=Math.round(46*nt);for(let j=0;j<kt;j++){let ht=Math.random()*Math.PI*2,Ct=m(2,11)*nt;x({x:F,y:Y,z:dt,vx:Math.cos(ht)*Ct,vy:Math.sin(ht)*Ct,vz:m(-2,2),life:m(.45,.95),size:m(.35,.9)*nt,color:d(W),grav:-2})}_(F,Y,W[0],nt)}function S(F,Y,W,nt=8){for(let dt=0;dt<nt;dt++){let kt=Math.random()*Math.PI*2,j=m(2,6);x({x:F,y:Y,z:.5,vx:Math.cos(kt)*j,vy:Math.sin(kt)*j,vz:1,life:m(.15,.35),size:m(.18,.4),color:W})}}function v(F,Y,W,nt=.5){x({x:F+m(-.3,.3),y:Y,z:-.6,vx:m(-.4,.4),vy:m(1.6,2.8),vz:0,life:m(.35,.6),size:nt,color:W})}function D(F,Y,W,nt=12){for(let dt=0;dt<nt;dt++){let kt=-Math.PI/2+m(-1.1,1.1),j=m(5,11);x({x:F,y:Y,z:1,vx:Math.cos(kt)*j,vy:Math.sin(kt)*j,vz:0,life:m(.6,1),size:m(.25,.5),color:W,grav:9})}}let w=U0(),A=[];for(let F=0;F<10;F++){let Y=new $e({map:w,transparent:!0,depthWrite:!1,depthTest:!1,blending:je,opacity:0}),W=new en(Y);W.visible=!1,W.renderOrder=26,i.add(W),A.push({sprite:W,t:0,dur:.4,max:4})}let M=0;function _(F,Y,W,nt=1){let dt=A[M];M=(M+1)%A.length,dt.sprite.position.set(F,Y,.8),dt.sprite.material.color.set(W),dt.sprite.material.opacity=.9,dt.sprite.scale.set(.2,.2,1),dt.sprite.visible=!0,dt.t=0,dt.dur=.45,dt.max=5*nt}let y=[];for(let F=0;F<8;F++){let Y=document.createElement("canvas");Y.width=256,Y.height=96;let W=new En(Y);W.colorSpace=Ee;let nt=new $e({map:W,transparent:!0,depthWrite:!1,depthTest:!1}),dt=new en(nt);dt.scale.set(3.2,1.2,1),dt.visible=!1,dt.renderOrder=31,i.add(dt),y.push({sprite:dt,canvas:Y,tex:W,t:0,dur:.9})}let I=0;function k(F,Y,W,nt="#ffd84d"){let dt=y[I];I=(I+1)%y.length;let kt=dt.canvas.getContext("2d");kt.clearRect(0,0,256,96),kt.font='900 56px "Arial Rounded MT Bold", "PingFang SC", sans-serif',kt.textAlign="center",kt.textBaseline="middle",kt.lineWidth=10,kt.strokeStyle="rgba(10,14,36,0.9)",kt.strokeText(W,128,48),kt.fillStyle=nt,kt.fillText(W,128,48),dt.tex.needsUpdate=!0,dt.sprite.position.set(F,Y+1.6,1.2),dt.sprite.visible=!0,dt.t=0}let N=0;function R(F){N=Math.max(N,F)}function L(F,Y){f.uniforms.uScale.value=Y;for(let W=0;W<yn;W++){if(a[W]<=0){s[W]!==0&&(s[W]=0);continue}a[W]-=F;let nt=Math.max(0,a[W]/o[W]);r[W*3+1]+=c[W]*F,t[W*3]+=r[W*3]*F,t[W*3+1]+=r[W*3+1]*F,t[W*3+2]+=r[W*3+2]*F,s[W]=nt,n[W]=l[W]*(.4+.6*nt)}h.attributes.position.needsUpdate=!0,h.attributes.aColor.needsUpdate=!0,h.attributes.aSize.needsUpdate=!0,h.attributes.aAlpha.needsUpdate=!0;for(let W of A){if(!W.sprite.visible)continue;W.t+=F;let nt=W.t/W.dur;if(nt>=1){W.sprite.visible=!1;continue}let dt=.3+(W.max-.3)*(1-Math.pow(1-nt,2));W.sprite.scale.set(dt,dt,1),W.sprite.material.opacity=.9*(1-nt)}for(let W of y){if(!W.sprite.visible)continue;W.t+=F;let nt=W.t/W.dur;if(nt>=1){W.sprite.visible=!1;continue}W.sprite.position.y+=F*1.8,W.sprite.material.opacity=1-nt*nt}N=Math.max(0,N-F*2.2)}let z=()=>({x:(Math.random()*2-1)*N*.35,y:(Math.random()*2-1)*N*.35}),K=D0();return{explode:E,spark:S,trail:v,stars:D,ring:_,popup:k,shake:R,shakeOffset:z,update:L,glowTex:K,ringTex:w}}var kh=["#ff5a5a","#ffd84d","#5cc9ff"];function N0(i,t,e){let n=new en(new $e({map:t,color:i.glow,transparent:!0,blending:je,depthWrite:!1}));return n.scale.set(e,e,1),n}function zh(i,t,e,n,s=.5){let r=new bi;return r.moveTo(i,n*.14),r.lineTo(t,-e),r.lineTo(t,-e-s),r.lineTo(i,-n*.42),r.closePath(),r}function _o(i,t,e=.09){let n=new Qt(new so(i,{depth:e,bevelEnabled:!1}),t);return n.position.z=-e/2,n}function ql(i,t){let e=new Ae,n=new Ce({color:i.hull,roughness:.42,metalness:.35,flatShading:!0}),s=new Ce({color:i.accent,roughness:.38,metalness:.3,flatShading:!0,side:Xe}),r=new Ce({color:i.glass,roughness:.12,metalness:.15,emissive:i.glass,emissiveIntensity:.3}),a=new Ce({color:2764629,roughness:.6,metalness:.5}),o=i.len,l=i.rad,c=[],h=i.shape==="dart"||i.shape==="dragon";function f(d,E){let S=new Ae,v=h?o*.58:o*.46,D=new Qt(new cs(l*E,v,12),n);D.position.y=o/2-v/2,D.rotation.y=Math.PI/12;let w=o-v,A=new Qt(new xn(l*E,l*1.3*E,w,12),n);A.position.y=-o/2+w/2,A.rotation.y=Math.PI/12,S.add(D,A);let M=i.shape==="twin"?1:2;for(let _=0;_<M;_++){let y=M===1?0:(_===0?-1:1)*l*.72*E,I=new Qt(new xn(l*.3*E,l*.4*E,l*.7,10),a);I.position.set(y+d,-o/2-l*.15,0),e.add(I);let k=N0(i,t,l*1.5);k.position.set(y+d,-o/2-l*.55,.1),e.add(k),c.push(k)}S.position.x=d,e.add(S)}i.shape==="twin"?(f(-l*1.3,.85),f(l*1.3,.85)):f(0,1);let p=new Qt(new nn(l*.74,14,10),r);p.scale.set(1,1.15,.8),p.position.set(0,o*.04,l*.45),e.add(p);let u=l*.7,g=i.shape==="phoenix"?.5:i.shape==="delta"?.04:.12;function x(d){let E=d;E.rotation.y=-g;let S=d.clone();S.scale.x=-1,S.rotation.y=g,e.add(E,S)}if(i.shape==="rainbow"){let d=i.wing-u;for(let E=0;E<3;E++){let S=u+d*E/3,v=u+d*(E+1)/3,D=M=>o*.14+(-i.sweep-o*.14)*((M-u)/d),w=M=>o*.56+(.5-o*.56)*((M-u)/d),A=new bi;A.moveTo(S,D(S)),A.lineTo(v,D(v)),A.lineTo(v,D(v)-w(v)),A.lineTo(S,D(S)-w(S)),A.closePath(),x(_o(A,new Ce({color:kh[E],roughness:.4,metalness:.25,side:Xe})))}}else x(_o(zh(u,i.wing,i.sweep,o),s));let m=_o(zh(u,u+(i.wing-u)*(.3+i.fin*.25),i.sweep*.4,o,.32),s);if(m.position.y=-o*.36,x(m),i.shape==="ring"){let d=new Qt(new hs(l*2.6,.07,8,40),s);d.rotation.x=Math.PI/2,d.position.y=-o*.04,e.add(d)}if(i.shape==="dragon"){for(let S of[-1,1]){let v=new Qt(new xn(.035,.035,1.4,6),s);v.position.set(S*l*.6,o/2+.45,l*.3),v.rotation.z=-S*.28,e.add(v)}let d=new bi;d.moveTo(-.05,o*.05),d.lineTo(0,o*.34),d.lineTo(.22,o*.05),d.closePath();let E=_o(d,s,.06);E.rotation.y=Math.PI/2,E.position.set(0,0,l*.5),e.add(E)}if(i.shape==="phoenix")for(let d=-1;d<=1;d++){let E=new Qt(new gn(.16,1.1,.05),new Ce({color:kh[d+1],roughness:.4}));E.position.set(d*.32,-o/2-.35,.1),E.rotation.z=-d*.35,e.add(E)}if(i.shape==="dart"){let d=new Qt(new gn(.1,o*.7,.06),s);d.position.set(0,0,l*.95),e.add(d)}return e.userData.glows=c,e.userData.len=o,e}function $l(i,t,e=1){(i.userData.glows||[]).forEach((s,r)=>{let a=1+Math.sin(t*18+r*1.7)*.12,o=s.userData.base||(s.userData.base=s.scale.x);s.scale.set(o*a*e,o*a*e,1)})}var F0=32,vo=10,Ai=1,O0=12,Hh=3.9,B0=3.5,Vh=.5,Yl=18,k0=6,xs=Math.PI*2,Js=(i,t,e)=>Math.max(t,Math.min(e,i));function z0(){let i=document.createElement("canvas");i.width=256,i.height=128;let t=i.getContext("2d");t.fillStyle="#2b6fd6",t.fillRect(0,0,256,128);let e=7,n=()=>(e=e*16807%2147483647,e/2147483647);t.fillStyle="#4caf6a";for(let r=0;r<26;r++){t.beginPath();let a=n()*256,o=20+n()*88,l=6+n()*16;t.ellipse(a,o,l*1.6,l,n()*3,0,xs),t.fill()}t.fillStyle="rgba(255,255,255,0.55)";for(let r=0;r<18;r++)t.beginPath(),t.ellipse(n()*256,10+n()*108,10+n()*18,3+n()*5,0,0,xs),t.fill();let s=new En(i);return s.colorSpace=Ee,s}function Gh({canvas:i,renderer:t}){let e=!!t,n=new Jr,s=new Ve(F0,1,.1,600),r=1600,a=900,o=1,l=12,c=50,h={top:0,bottom:0},f=0,p=2.5,u="home",g=0,x=0,m=0;e&&(t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.outputColorSpace=Ee,t.toneMapping=Il,t.toneMappingExposure=1.15,t.info.autoReset=!1);let d=new co(12900095,1708096,1),E=new Vs(16777215,1.7);E.position.set(6,10,14);let S=new Vs(9419007,.7);S.position.set(-8,-6,6),n.add(d,E,S);let v=Bh(n),D=v.glowTex,w=[];function A(X,Z,Mt,Dt,Wt){let Xt=new Ue,ct=new Float32Array(X*3);for(let ye=0;ye<X;ye++)ct[ye*3]=(Math.random()-.5)*Dt,ct[ye*3+1]=(Math.random()-.5)*Dt,ct[ye*3+2]=Wt-Math.random()*30;Xt.setAttribute("position",new Re(ct,3));let Vt=new Os({color:Mt,size:Z,sizeAttenuation:!1,transparent:!0,opacity:.9,depthWrite:!1}),ce=new ls(Xt,Vt);return n.add(ce),ce}w.push(A(320,1.5,16777215,180,-20),A(180,2.4,12574975,150,-30),A(70,3.4,16773577,130,-40));let M=[];for(let X=0;X<6;X++){let Z=new $e({map:D,transparent:!0,opacity:.3,depthWrite:!1,blending:je}),Mt=new en(Z);Mt.position.set(X*37%100/100*60-30,X*53%100/100*34-17,-50-X*6);let Dt=30+X%3*12;Mt.scale.set(Dt,Dt*.72,1),Mt.userData.ph=X*1.3,Mt.userData.base=Dt,n.add(Mt),M.push(Mt)}let _=new Qt(new nn(26,56,36),new Ce({map:z0(),roughness:.8,metalness:.02,emissive:666214,emissiveIntensity:.55}));n.add(_);let y=new en(new $e({map:D,color:5941759,transparent:!0,opacity:.45,blending:je,depthWrite:!1}));y.scale.set(64,64,1),n.add(y);let I=new Ae,k=new Qt(new Mi(27,.14),new tn({color:8189439,transparent:!0,opacity:.9,depthWrite:!1})),N=new Qt(new Mi(29,1.7),new tn({map:D,color:8189439,transparent:!0,opacity:.55,blending:je,depthWrite:!1}));N.position.y=0,I.add(k,N),I.visible=!1,n.add(I);let R=0,L=()=>c*o,z=()=>f+l/2,K=X=>z()-p-X*(l-p-B0),F=()=>K(1),Y=()=>f-l/2+1.95,W=5,nt=(X,Z)=>X.kind==="boss"||Z-X.born>=Vh?0:W*Math.pow(1-(Z-X.born)/Vh,3),dt=()=>z()-3.82;function kt(X,Z,Mt=.55){let Dt=new en(new $e({map:D,color:X,transparent:!0,opacity:Mt,blending:je,depthWrite:!1}));return Dt.scale.set(Z,Z,1),Dt}function j(){let X=new Ae,Z=new ro(2.6,1),Mt=Z.attributes.position,Dt=new U;for(let ct=0;ct<Mt.count;ct++){Dt.fromBufferAttribute(Mt,ct);let Vt=1+(Math.sin(Dt.x*2.3)*Math.cos(Dt.y*2.1)+Math.sin(Dt.z*3.7))*.1;Dt.multiplyScalar(Vt),Mt.setXYZ(ct,Dt.x,Dt.y,Dt.z)}Z.computeVertexNormals();let Wt=new Qt(Z,new Ce({color:9202264,roughness:.92,metalness:.05,flatShading:!0,emissive:16734746,emissiveIntensity:.25})),Xt=kt(16742954,8.5,.5);return Xt.position.z=-1.5,X.add(Wt,Xt),{group:X,trail:!0,trailY:2.6,spin:.5,fit:ct=>{let Vt=Math.max(1,ct/3);Wt.scale.set(Vt,1,1),Xt.scale.set(8.5*Vt,8.5,1)}}}function ht(){let X=new Ae,Z=new Qt(new nn(1,28,14),new Ce({color:10727632,roughness:.32,metalness:.8}));Z.scale.set(2.5,1.9,1.2);let Mt=new Qt(new nn(1,18,12,0,xs,0,Math.PI/2),new Ce({color:8189439,roughness:.08,metalness:.2,emissive:2865368,emissiveIntensity:.6,transparent:!0,opacity:.88}));Mt.position.y=1.15,Mt.scale.set(1.1,1.25,1.1);let Dt=new Ae,Wt=new tn({color:16769126}),Xt=new tn({color:16739210});for(let Vt=0;Vt<14;Vt++){let ce=Vt/14*xs,ye=new Qt(new nn(.13,8,6),Vt%2?Wt:Xt);ye.position.set(Math.cos(ce)*2.15,Math.sin(ce)*1.6,.75),Dt.add(ye)}let ct=kt(16769126,6,.45);return ct.position.y=-2.2,X.add(Z,Mt,Dt,ct),{group:X,trail:!1,spin:0,bob:!0,fit:Vt=>{let ce=Vt/2+.9;Z.scale.set(ce,1.9,1.2),Dt.scale.x=(ce-.35)/2.15,Dt.scale.y=(1.9-.35)/1.6,Mt.position.y=1.15,ct.scale.set(ce*2.4,6,1)}}}function Ct(){let X=new Ae,Z=new Ce({color:16743129,roughness:.15,metalness:.3,emissive:12592808,emissiveIntensity:.7,flatShading:!0}),Mt=(Vt,ce)=>{let ye=new Qt(new oo(Vt,0),Z);return ye.scale.y=ce,ye},Dt=Mt(1.7,1.7),Wt=Mt(1.7,1.7),Xt=Mt(1.2,1.5),ct=kt(16743129,9,.45);return ct.position.z=-1.5,X.add(ct,Dt,Wt,Xt),{group:X,trail:!0,trailY:0,spin:0,bob:!0,crystals:[Dt,Wt,Xt],fit:Vt=>{Dt.position.set(-Vt/2-.9,-.5,-.6),Wt.position.set(Vt/2+.9,.4,-.6),Xt.position.set(0,2.5,-.8),ct.scale.set(9+Vt,9,1)}}}function H(){let X=new Ae,Z=new Qt(new nn(1.15,18,12),new Ce({color:16774358,roughness:.3,metalness:.1,emissive:16757575,emissiveIntensity:1.3})),Mt=new Qt(new cs(1.35,4.5,14,1,!0),new tn({color:16747069,transparent:!0,opacity:.38,blending:je,depthWrite:!1,side:Xe})),Dt=kt(16757575,5.5,.6);return X.add(Z,Mt,Dt),{group:X,trail:!0,trailY:4.6,spin:0,bob:!0,fit:Wt=>{Z.position.y=2.75,Dt.position.y=2.75,Mt.position.y=2.75+2.2}}}let ut={meteor:j,saucer:ht,crystal:Ct,comet:H},gt={meteor:["#ffb347","#ff7a2a"],saucer:["#ffe066"],crystal:["#ff9be0","#7cf5ff"],comet:["#ffd36b","#ff8a3d"]},pt=new Ae;n.add(pt);let wt=new Map,et=X=>{let Z=wt.get(X.id);return Z?Z.group.position.y:K(X.p)};function rt(X){let Z=new Ae,Mt=Ie[g].colors,Dt=null;X.kind!=="boss"&&(Dt=ut[Ie[g].model]());let Wt=Xl(X.item,L(),Mt.accent);return Wt.sprite.position.set(0,0,Ai),Z.add(Wt.sprite),Dt&&(Dt.fit(Wt.w),Z.add(Dt.group)),pt.add(Z),{t:X,group:Z,model:Dt,label:Wt,lastSync:"",pop:0,trailAcc:Math.random()*.04,phase:Math.random()*xs,alive:!0}}function P(X){let Z=rt(X);return wt.set(X.id,Z),Z}function Pt(X){let Z=wt.get(X);return Z?(pt.remove(Z.group),Z.label.dispose(),wt.delete(X),Z):null}function ot(){for(let X of Array.from(wt.keys()))Pt(X)}function It(){for(let X of wt.values())X.group.remove(X.label.sprite),X.label.dispose(),X.label=Xl(X.t.item,L(),Ie[g].colors.accent),X.label.sprite.position.set(0,0,Ai),X.group.add(X.label.sprite),X.lastSync=""}let at=null,Ht=null,xt=0,C=0,b=null,G=null;function tt(X){at&&n.remove(at),at=new Ae,Ht=ql(Zs(X).style,D),Ht.scale.setScalar(1.15),at.add(Ht),at.position.set(xt,Y(),1.2),n.add(at)}function st(X,Z){(G!==X||!b)&&(b&&n.remove(b),b=ql(Zs(X).style,D),n.add(b),G=X),b.visible=Z!=="play",at.visible=!0}let Q=[],Nt=new gn(.16,1.4,.16),yt=new gn(.55,2.8,.55);for(let X=0;X<28;X++){let Z=new Qt(Nt,new tn({color:16777215}));Z.visible=!1,n.add(Z),Q.push({mesh:Z,t:0,dur:.12,from:new U,to:new U,free:!0,color:16777215})}let At=new U(0,1,0),te=new U;function lt(X,Z,Mt,Dt=.12,Wt=!1){let Xt=Q.find(ct=>ct.free);Xt&&(Xt.free=!1,Xt.t=0,Xt.dur=Dt,Xt.from.copy(X),Xt.to.copy(Z),Xt.color=Mt,Xt.mesh.geometry=Wt?yt:Nt,Xt.mesh.material.color.set(Mt),Xt.mesh.visible=!0,Xt.mesh.position.copy(X),te.subVectors(Z,X).normalize(),Xt.mesh.quaternion.setFromUnitVectors(At,te),Xt.mesh.scale.set(1,Wt?1.4:1,1))}function Lt(X){for(let Z of Q){if(Z.free)continue;Z.t+=X;let Mt=Z.t/Z.dur;if(Mt>=1){Z.free=!0,Z.mesh.visible=!1,v.spark(Z.to.x,Z.to.y,Z.color,6);continue}Z.mesh.position.lerpVectors(Z.from,Z.to,Mt)}}let _t=null;function Gt(X){Rt();let Z=new Ae,Mt=new Ce({color:5922714,roughness:.45,metalness:.65,flatShading:!0}),Dt=new Ce({color:2764376,roughness:.6,metalness:.6}),Wt=new Qt(new xn(4.6,6.2,1.3,12),Mt);Wt.rotation.y=Math.PI/12;let Xt=new Qt(new xn(6.3,6.3,.35,12),Dt);Xt.rotation.y=Math.PI/12,Xt.position.y=-.2;let ct=new Qt(new nn(1.9,18,12,0,xs,0,Math.PI/2),new Ce({color:16743066,roughness:.2,metalness:.3,emissive:16723306,emissiveIntensity:.5}));ct.position.y=.6;let Vt=new Qt(new hs(5.5,.09,8,48),new tn({color:16734842}));Vt.rotation.x=Math.PI/2,Vt.position.y=-.05;let ce=[];for(let ai=0;ai<X;ai++){let T=new Qt(new xn(.6,.8,1.3,8),Dt);T.position.set((ai-(X-1)/2)*2.6,-1.1,1.4);let B=new Qt(new nn(.26,8,6),new tn({color:16769126}));B.position.y=-.65,T.add(B),Z.add(T),ce.push(T)}let ye=new Qt(new nn(.65,12,8),new Ce({color:1711418,roughness:.3,metalness:.8,emissive:16723285,emissiveIntensity:.4}));ye.position.set(0,-1.2,2);let An=kt(16726876,1,0);An.position.copy(ye.position),An.position.set(0,-1.2,4.2),An.renderOrder=32,Z.add(Wt,Xt,ct,Vt,ye,An),Z.position.set(0,f+l/2-2.1,-4),n.add(Z),_t={group:Z,turrets:ce,cannon:ye,chargeGlow:An,n:X,dying:0}}function Rt(){_t&&(n.remove(_t.group),_t=null)}function ee(X){if(!_t)return;let Z=_t.turrets[X];if(Z){let Mt=new U;Z.getWorldPosition(Mt),v.explode(Mt.x,Mt.y,["#ff5a7a","#ffd84d","#ffffff"],1.4,0),Z.visible=!1}v.shake(.6)}function Yt(){if(!_t)return;let X=new U;_t.cannon.getWorldPosition(X),lt(X,new U(xt,Y(),1.2),16726876,.55,!0)}function he(){_t&&(_t.dying=2.4,v.shake(1))}function O(X){g=X;let Z=Ie[X].colors,Mt=new Kt(Z.accent);M.forEach((Dt,Wt)=>{Dt.material.color.set(Wt%2?Z.a:Z.b).lerp(Mt,Wt%3===0?.3:.08)}),k.material.color.set(Z.accent),N.material.color.set(Z.glow),e&&t.setClearColor(new Kt(Z.b).multiplyScalar(.45),1)}function vt(){if(!e)return;r=window.innerWidth,a=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2),t.setSize(r,a,!1);let X=Math.max(200,a-h.top-h.bottom),Z=r/X,Mt=u==="play"?Js(X/34,9.5,O0):9.5;l=Js(Math.max(21/Z,Mt),Mt,16),c=Math.min(r/21,X/l);let Dt=h.top-Yl,Wt=a/2-(a/2-Dt-k0)*(vo-Ai)/vo;p=Hh/2+Math.max(0,Wt-h.top)/c,W=(h.top+10)/c+2+(p-Hh/2);let Xt=a/c;s.aspect=r/a,s.fov=2*Math.atan(Xt/2/vo)*180/Math.PI,s.updateProjectionMatrix();let ct=h.top+X/2;f=0,s.position.set(0,(ct-a/2)/c,vo),s.lookAt(s.position.x,s.position.y,0),_.position.set(0,f-l/2-26+1.3,-16),y.position.copy(_.position),_.rotation.y=x*.02,I.position.set(0,F(),-.5),at&&(at.position.y=Y()),_t&&(_t.group.position.y=f+l/2-2.1),It()}function J(X,Z){h={top:X+Yl,bottom:Z},vt()}function it(X){u=X,pt.visible=X==="play",I.visible=X==="play",b&&(b.visible=X!=="play"),at&&(at.visible=!0),X!=="play"&&(ot(),Rt())}function Et(X){if(!e)return;let Z=Ie[g].colors,Mt=wt.get(X.id);Mt&&(Mt.pop=1),lt(new U(xt,Y()+1.6,1.2),new U(X.x,et(X),Ai+.1),Z.bolt,.1),Mt&&Mt.model&&Mt.model.spin&&(Mt.model.group.rotation.z+=.12)}function St(X,Z){let Mt=wt.get(X.id);if(!Mt)return;let Dt=Mt.group.position.x,Wt=Mt.group.position.y,Xt={meteor:["#ffb347","#ff7a2a","#fff1c9"],saucer:["#ffe066","#7cf5ff","#ffffff"],crystal:["#ff9be0","#7cf5ff","#ffffff"],comet:["#ffd36b","#ff8a3d","#ffffff"]}[Ie[g].model],ct=X.kind==="boss"?1.8:Js(Mt.label.w/4,.9,1.5);v.explode(Dt,Wt,Xt,ct),v.stars(Dt,Wt,"#ffe98a",Math.round(6+ct*6)),Z&&v.popup(Dt,Wt,`+${Z}`),v.shake(.25*ct),Pt(X.id)}function $t(X){let Z=X.x;Pt(X.id),v.explode(Z,F(),["#ff5a3c","#ffd84d","#ffffff"],1.2),v.shake(.9),R=1}function ge(X){if(!e)return;P(X.target).group.position.set(0,dt(),0),v.ring(0,dt(),Ie[g].colors.accent,1.2)}let we=0;function re(X,Z){if(!e)return;x+=X;let Mt=Ie[g].colors;w.forEach((ct,Vt)=>{ct.rotation.z+=X*.004*(Vt+1),ct.position.x=-xt*.012*(Vt+1)}),M.forEach(ct=>{let Vt=1+Math.sin(x*.25+ct.userData.ph)*.05,ce=ct.userData.base;ct.scale.set(ce*Vt,ce*.72*Vt,1),ct.position.x+=Math.sin(x*.1+ct.userData.ph)*X*.4}),_.rotation.y+=X*.03;let Dt=Z?Z.lockedId:null,Wt=Z?Z.time:m;m=Wt;for(let ct of wt.values()){let Vt=ct.t,ce=Vt.kind==="boss",ye=(ce?dt():K(Vt.p))+(Z?nt(Vt,Wt):0),An=Vt.shake>0?Math.sin(Vt.shake*70)*.2:0,ai=ct.model&&ct.model.bob?Math.sin(x*2.2+ct.phase)*.12:0;ct.group.position.set((ce?0:Vt.x)+An,ye+ai,0),ct.model&&(ct.model.group.rotation.z+=ct.model.spin*X,ct.model.group.rotation.x=Math.sin(x*.8+ct.phase)*.08),ct.pop=Math.max(0,ct.pop-X*5);let T=1+ct.pop*.16;ct.label.sprite.scale.set(ct.label.w*T,ct.label.h*T,1);let B=Dt===Vt.id,q=`${Vt.typed}|${B?1:0}|${Vt.shake>0?1:0}|${Vt.p>.78?1:0}`;if(q!==ct.lastSync&&(ct.lastSync=q,ct.label.update({typed:Vt.typed,locked:B,flash:Vt.shake>0,urgent:!ce&&Vt.p>.78})),ct.model&&ct.model.trail){ct.trailAcc+=X;let $=ct.model.trailY;for(;ct.trailAcc>.045;)ct.trailAcc-=.045,v.trail(Vt.x+(Math.random()-.5)*.6*ct.label.w*.5,ye+$,gt[Ie[g].model][Math.random()<.5?0:1],.55)}}if(at){let ct=Dt!=null?Z.targets.find(ye=>ye.id===Dt):null;C=ct?ct.kind==="boss"?0:ct.x:C;let Vt=xt;xt+=(C-xt)*Math.min(1,X*7);let ce=(xt-Vt)/Math.max(X,1e-4);at.position.set(xt,Y()+Math.sin(x*2.3)*.07,1.2),at.rotation.z=Js(-ce*.06,-.45,.45),at.visible=u==="play",$l(Ht,x,ct?1.35:1),ct&&u==="play"&&(we+=X,we>.11&&(we=0,lt(new U(xt+.5,Y()+1.2,1.2),new U(ct.x+(Math.random()-.5)*1.2,et(ct)+(Math.random()-.5)*1.2,Ai),Mt.bolt,.13)))}if(b&&b.visible){let ct=u==="hangar";b.position.set(ct?0:5.2,ct?1.2:.8,2),b.scale.setScalar(ct?1.75:1.45),b.rotation.y+=X*(ct?.55:.3),b.position.y+=Math.sin(x*1.4)*.004,b.rotation.z=Math.sin(x*.7)*.05,$l(b,x,1)}if(R=Math.max(0,R-X*2),k.material.opacity=.75+R*.25+Math.sin(x*3)*.08,N.material.opacity=.55+R*.4,N.scale.set(1,1+R*1.6,1),_t&&(_t.group.position.y+=Math.sin(x*1.3)*.003,_t.group.position.x=Math.sin(x*.5)*.8,_t.group.rotation.z=Math.sin(x*.7)*.015,Z&&Z.boss)){let ct=Z.boss.active?Js(Z.boss.charge,0,1):0;_t.chargeGlow.material.opacity=ct*.9;let Vt=1+ct*5;if(_t.chargeGlow.scale.set(Vt,Vt,1),_t.cannon.material.emissiveIntensity=.4+ct*1.6,_t.dying>0){if(_t.dying-=X,Math.random()<X*9){let ce=_t.group.position;v.explode(ce.x+(Math.random()-.5)*12,ce.y+(Math.random()-.5)*2.5,["#ff5a7a","#ffd84d","#ffffff"],1.3,-1),v.shake(.5)}_t.group.rotation.z+=(Math.random()-.5)*.03,_t.dying<=0&&(v.explode(_t.group.position.x,_t.group.position.y,["#ffffff","#ffd84d","#ff5a7a"],3.2,-1),Rt(),v.shake(1.4))}}Lt(X),v.update(X,a*o/(2*Math.tan(s.fov*Math.PI/360)));let Xt=v.shakeOffset();s.position.x=Xt.x,s.position.y=(h.top+Math.max(200,a-h.top-h.bottom)/2-a/2)/c+Xt.y}function Ge(){e&&(t.info.reset(),t.render(n,s))}function cn(){let X=(Z,Mt,Dt)=>{let Wt=new U(Z,Mt,Dt).project(s);return[Math.round((Wt.x+1)/2*r),Math.round((1-Wt.y)/2*a)]};return{targets:wt.size,bolts:Q.filter(Z=>!Z.free).length,boss:!!_t,fieldH:+l.toFixed(2),scale:+c.toFixed(1),mode:u,labels:Array.from(wt.values()).map(Z=>{let Mt=X(Z.group.position.x,Z.group.position.y,Ai);return{id:Z.t.id,text:Z.t.text,cx:Mt[0],cy:Mt[1],w:Math.round(Z.label.w*c*10/9),h:Math.round(Z.label.h*c*10/9),age:Z.t.kind==="boss"?null:+(m-Z.t.born).toFixed(2),enter:Z.t.kind==="boss"?0:+nt(Z.t,m).toFixed(2)}}),px:{insets:{...h},W:r,H:a,dpr:o,fov:+s.fov.toFixed(1),camZ:s.position.z,bufferSize:e?[t.domElement.width,t.domElement.height]:null,line:X(0,F(),-.5),fieldTop:X(0,l/2,0),fieldBottom:X(0,-l/2,0),unitX:X(1,0,0)[0]-X(0,0,0)[0],spawn:X(0,K(0),Ai),hudBottom:h.top-Yl,spawnDrop:+p.toFixed(2)}}}function js(X){if(!e)return null;Ge();let Z=document.createElement("canvas");Z.width=t.domElement.width,Z.height=t.domElement.height;let Mt=Z.getContext("2d");return Mt.drawImage(t.domElement,0,0),X.map(([Dt,Wt])=>{let Xt=Mt.getImageData(Math.round(Dt*o),Math.round(Wt*o),1,1).data;return[Xt[0],Xt[1],Xt[2]]})}function Qs(){let X=wt.values().next().value;if(!X)return null;let Z=X.label.canvas,Mt=Z.getContext("2d").getImageData(0,0,Z.width,Z.height).data,Dt=(Wt,Xt)=>{let ct=(Xt*Z.width+Wt)*4;return[Mt[ct],Mt[ct+1],Mt[ct+2],Mt[ct+3]]};return{w:Z.width,h:Z.height,corner:Dt(2,2),mid:Dt(Z.width>>1,2),edge:Dt(2,Z.height>>1),center:Dt(Z.width>>1,Z.height>>1)}}return O(0),{samplePixels:js,debugLabelPixels:Qs,scene:n,camera:s,layout:vt,setInsets:J,setMode:it,setTier:O,setShip:tt,setShowcase:st,addTarget:P,removeTarget:Pt,clearTargets:ot,onHit:Et,onKill:St,onReach:$t,onBossSeg:ge,bossShow:Gt,bossHide:Rt,bossHit:ee,bossFire:Yt,bossDown:he,update:re,render:Ge,state:cn,yOf:K,hasGL:e,get scalePx(){return c}}}var Mo=[{off:0,keys:"qwertyuiop"},{off:.5,keys:"asdfghjkl"},{off:1.5,keys:"zxcvbnm"}],Wh=["f","j"],Xh=[{id:"pinky",name:"\u5C0F\u6307",color:"#ff7eb6"},{id:"ring",name:"\u65E0\u540D\u6307",color:"#ffb347"},{id:"middle",name:"\u4E2D\u6307",color:"#ffe14d"},{id:"index",name:"\u98DF\u6307",color:"#5cc9ff"}],_s={q:"l-pinky",a:"l-pinky",z:"l-pinky",w:"l-ring",s:"l-ring",x:"l-ring",e:"l-middle",d:"l-middle",c:"l-middle",r:"l-index",f:"l-index",v:"l-index",t:"l-index",g:"l-index",b:"l-index",y:"r-index",h:"r-index",n:"r-index",u:"r-index",j:"r-index",m:"r-index",i:"r-middle",k:"r-middle",o:"r-ring",l:"r-ring",p:"r-pinky"};var H0='<svg viewBox="0 0 24 24"><path fill="#ff4d6d" d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2.3 4 6.5 4 9 4 11 5.5 12 7c1-1.5 3-3 5.5-3 4.2 0 6.1 4.6 4.5 7.8C19.5 16.4 12 21 12 21z"/></svg>',V0=i=>(Xh.find(t=>t.id===i)||{}).color||"#fff";function qh(i){let t=(e,n,s,r,a)=>`<g class="finger" data-f="${i}-${e}" style="--fc:${V0(e)}"><rect x="${n}" y="${s}" width="${r}" height="${a}" rx="${r/2}"/></g>`;return`<svg class="hand" viewBox="0 0 120 160" aria-hidden="true">${t("pinky",4,46,22,64)}${t("ring",30,22,24,88)}${t("middle",58,10,24,100)}${t("index",86,26,24,84)}<g class="thumb"><rect x="96" y="104" width="40" height="22" rx="11" transform="rotate(-40 96 104)"/></g><rect class="palm" x="4" y="96" width="106" height="58" rx="24"/></svg>`}var Ri=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function $h(i,t){let e=Array.from(i),n="";return e.forEach((s,r)=>{r<t?n+=`<span class="ib-done">${Ri(s)}</span>`:r===t?n+=`<span class="ib-next">${Ri(s)}</span>`:n+=`<span class="ib-rest">${Ri(s)}</span>`}),n}function Yh({input:i}){let t=H=>document.getElementById(H),e=t("hud"),n=t("hearts"),s=t("hudTier"),r=t("hudName"),a=t("progress").firstElementChild,o=t("progressText"),l=t("bossWrap"),c=t("bossHp"),h=t("bossCharge"),f=t("combo"),p=t("score"),u=t("inputbar"),g=t("ibContent"),x=t("kb"),m=t("handL"),d=t("handR"),E=t("announce"),S=t("vignette"),v={};for(let H of Mo){let ut=document.createElement("div");ut.className="kb-row";for(let gt of H.keys){let pt=document.createElement("div");pt.className=`key f-${_s[gt].slice(2)}${Wh.includes(gt)?" home":""}`,pt.dataset.key=gt,pt.textContent=gt,ut.appendChild(pt),v[gt]=pt}x.appendChild(ut)}m.innerHTML=qh("l"),d.innerHTML=qh("r");let D={};e.querySelectorAll(".finger").forEach(H=>{D[H.dataset.f]=H}),i.onPhysical((H,ut)=>{let gt=v[H];gt&&gt.classList.toggle("down",ut)});let w={};function A(H,ut,gt){let pt=v[H];pt&&(pt.classList.remove(ut),pt.offsetWidth,pt.classList.add(ut),clearTimeout(w[H+ut]),w[H+ut]=setTimeout(()=>pt.classList.remove(ut),gt))}let M=t("hint"),_={hearts:-1,score:-1,combo:-1,destroyed:-1,spawned:-1,barKey:"",kbKey:"",bossKey:"",phase:""},y=0;function I(H){_={hearts:-1,score:-1,combo:-1,destroyed:-1,spawned:-1,barKey:"",kbKey:"",bossKey:"",phase:""},s.textContent=H.level.practice?"\u81EA\u7531\u7EC3\u4E60":Ie[H.level.tier].name,r.textContent=H.level.practice?H.level.name:`\u7B2C ${H.level.idx+1} \u5173 \xB7 ${H.level.name}`,s.style.background=k(H.level.tier),y=H.boss?H.boss.total:0,M.classList.add("hidden"),l.classList.toggle("hidden",!H.boss),a.parentElement.classList.toggle("hidden",!!H.boss),o.classList.toggle("hidden",!!H.boss),c.innerHTML=Array.from({length:y},()=>"<i></i>").join(""),n.classList.toggle("hidden",H.hearts===null)}function k(H){return["#6a3df5","#0e8a78","#9a1f7a","#b5461a"][H]||"#333"}function N(H,ut){n.innerHTML=Array.from({length:3},(gt,pt)=>`<div class="heart${pt>=H?" lost":""}${ut!=null&&pt===H?" pop":""}">${H0}</div>`).join("")}function R(H){let ut=H.lockedId!=null?H.targets.find(wt=>wt.id===H.lockedId):null,gt,pt;if(!ut||H.phase!=="playing")gt="hint",pt='<span class="hint">\u6253\u51FA\u6D41\u661F\u5F00\u5934\u7684\u5B57\u6BCD</span>',u.classList.remove("locked");else{let wt=ut.item;if(gt=`${ut.id}|${ut.typed}|${wt.kind}`,u.classList.add("locked"),wt.kind==="letter")pt=`<span class="ib-done">${Ri(wt.upper?wt.text.toUpperCase():wt.text)}</span>`;else if(wt.kind==="hanzi"||wt.kind==="zh"){let et=0;pt=`<span class="ib-hanzi">${Ri(wt.hanzi)}</span><span class="ib-py">${wt.py.map((rt,P)=>{let Pt=$h(rt,Math.max(0,Math.min(wt.pl[P].length,ut.typed-et)));return et+=wt.pl[P].length,Pt}).join(" ")}</span>`,wt.hint&&(pt+=`<span class="ib-hint">${Ri(wt.hint)}</span>`)}else pt=$h(wt.text,ut.typed),wt.hint&&(pt+=`<span class="ib-hint">${Ri(wt.hint)}</span>`)}return gt!==_.barKey&&(_.barKey=gt,g.className=`ib-content${gt==="hint"?" hint":""}`,g.innerHTML=pt),ut}function L(H,ut){let gt=ut?ut.text[ut.typed]:null,pt=ut?[]:H.candidates.filter((rt,P,Pt)=>Pt.indexOf(rt)===P),wt=`${gt}|${pt.join("")}|${H.phase}`;if(wt===_.kbKey)return;_.kbKey=wt;for(let rt in v)v[rt].classList.toggle("next",rt===gt),v[rt].classList.toggle("cand",!gt&&pt.includes(rt));let et=gt?_s[gt]:null;for(let rt in D)D[rt].classList.toggle("active",rt===et)}function z(H){if(!H||!H.level)return;if(H.phase!==_.phase&&(_.phase=H.phase,e.classList.toggle("playing",H.phase==="playing")),H.hearts!==_.hearts&&(H.hearts!==null&&N(H.hearts,_.hearts<0?null:_.hearts),_.hearts=H.hearts),H.score!==_.score&&(p.textContent=H.score,_.score=H.score),H.combo!==_.combo&&(_.combo=H.combo,f.textContent=H.combo>=2?`\u8FDE\u51FB \xD7${H.combo}${H.combo>=25?"  \xD73":H.combo>=10?"  \xD72":""}`:"",f.classList.toggle("hidden",H.combo<2),H.combo>=2&&(f.classList.remove("pop"),f.offsetWidth,f.classList.add("pop"))),(H.destroyed!==_.destroyed||H.spawned!==_.spawned)&&(_.destroyed=H.destroyed,_.spawned=H.spawned,H.boss?(a.style.width=`${H.boss.idx/H.boss.total*100}%`,o.textContent=`\u6BCD\u8230 ${H.boss.idx} / ${H.boss.total} \u6BB5`,Array.from(c.children).forEach((gt,pt)=>gt.classList.toggle("done",pt<H.boss.idx))):H.level.practice?(a.style.width=`${Math.min(100,H.destroyed%10*10)}%`,o.textContent=`\u5DF2\u51FB\u788E ${H.destroyed} \u4E2A`):(a.style.width=`${H.destroyed/H.count*100}%`,o.textContent=`${H.destroyed} / ${H.count}`)),H.boss){let gt=H.boss.active?Math.min(1,H.boss.charge):0;h.style.width=`${gt*100}%`}let ut=R(H);L(H,ut)}function K(H){A(H,"hit",240),M.classList.add("hidden")}function F(H){A(H,"miss",300),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake")}let Y=null;function W(H){let ut=H==="l"?"i":"l",gt=(pt,wt)=>`<span class="keycap f-${_s[pt].slice(2)}${wt}">${pt.toUpperCase()}</span>`;M.innerHTML=`\u8981\u6309 ${gt(H,"")} \u952E\uFF0C\u4E0D\u662F ${gt(ut," wrong")} \u952E`,M.classList.remove("hidden"),clearTimeout(Y),document.body.classList.contains("autotest")||(Y=setTimeout(()=>M.classList.add("hidden"),1800))}let nt=null;function dt(H,ut=700){E.textContent=H,E.classList.remove("hidden"),E.style.animation="none",E.offsetWidth,E.style.animation="",clearTimeout(nt),nt=setTimeout(()=>E.classList.add("hidden"),ut)}function kt(){S.classList.add("on"),setTimeout(()=>S.classList.remove("on"),120)}function j(H){e.classList.toggle("hidden",!H)}function ht(){return t("bottom").getBoundingClientRect().height}function Ct(){return e.querySelector(".hud-top").getBoundingClientRect().height}return{reset:I,update:z,hit:K,miss:F,hint:W,announce:dt,flashRed:kt,show:j,bottomHeight:ht,topHeight:Ct,keyEls:v}}var Ut=i=>document.getElementById(i),G0=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Zh=(i,t=3)=>Array.from({length:t},(e,n)=>`<span class="${n<i?"":"off"}">\u2605</span>`).join(""),Jh=i=>`${Math.round(i*100)}%`,W0=["#6a3df5","#0e8a78","#9a1f7a","#b5461a"];function Kh({store:i,audio:t,app:e}){let n={home:Ut("home"),map:Ut("map"),hangar:Ut("hangar"),practice:Ut("practice"),help:Ut("help"),settings:Ut("settings"),intro:Ut("intro"),pause:Ut("pause"),result:Ut("result"),confirm:Ut("confirm")},s="home",r="home",a=null,o=i.selectedShip().id,l=null,c=null;function h(w){s=w;for(let A in n)n[A].classList.toggle("hidden",A!==w);w==="home"&&x(),w==="map"&&m(),w==="hangar"&&E(),w==="settings"&&S(),e.screenChanged&&e.screenChanged(w)}function f(){for(let w in n)n[w].classList.add("hidden")}function p(w){return!n[w].classList.contains("hidden")}function u(w,A=1800){let M=Ut("toast");M.textContent=w,M.classList.remove("hidden"),clearTimeout(c),c=setTimeout(()=>M.classList.add("hidden"),A)}function g(w,A){l=A,Ut("confirmText").textContent=w,n.confirm.classList.remove("hidden")}function x(){let w=i.currentLevel(),A=le[w-1],M=i.stars(w)>0;Ut("startSub").textContent=M?`\u5168\u90E8\u901A\u5173\u5566\uFF01\u518D\u6253\u4E00\u6B21\u7B2C ${w} \u5173`:`\u7EE7\u7EED\uFF1A\u7B2C ${w} \u5173 \xB7 ${A.name}`,Ut("homeStars").textContent=i.totalStars(),Ut("homeShips").textContent=i.ownedShips().length,Ut("hangarSub").textContent=`${i.ownedShips().length} / 8`}function m(){let w=Ut("mapTiers");w.innerHTML="";let A=i.currentLevel();Ie.forEach((M,_)=>{let y=le.filter(R=>R.tier===_),I=y.reduce((R,L)=>R+i.stars(L.n),0),k=document.createElement("div");k.className="tier-row",k.style.setProperty("--tc",M.colors.a),k.innerHTML=`<div class="tier-head"><h3>${M.name}</h3><span>\u2B50 ${I} / 24</span></div>`;let N=document.createElement("div");N.className="tier-levels",y.forEach(R=>{let L=i.isUnlocked(R.n),z=document.createElement("button");z.className=`lvl${R.boss?" boss":""}${L?"":" locked"}${R.n===A&&i.stars(R.n)===0?" current":""}`,z.id=`lvl-${R.n}`,z.dataset.n=String(R.n),z.title=L?`\u7B2C ${R.idx+1} \u5173 \xB7 ${R.name}`:"\u5148\u901A\u8FC7\u4E0A\u4E00\u5173",z.innerHTML=`<span class="num">${L?R.boss?"\u{1F47E}":R.idx+1:"\u{1F512}"}</span><span class="stars">${Zh(i.stars(R.n))}</span>`,z.addEventListener("click",()=>{if(!L){u("\u5148\u901A\u8FC7\u4E0A\u4E00\u5173\u624D\u80FD\u89E3\u9501\u54E6");return}d(R,"map")}),N.appendChild(z)}),k.appendChild(N),w.appendChild(k)}),Ut("mapStars").textContent=i.totalStars()}function d(w,A){r=A,a=w;let M=i.levelRec(w.n);Ut("introTier").textContent=Ie[w.tier].name,Ut("introTier").style.background=W0[w.tier],Ut("introTitle").textContent=`\u7B2C ${w.idx+1} \u5173 \xB7 ${w.name}`;let _=w.teach||"";Ut("introTeach").innerHTML=/^[a-zA-Z]+$/.test(_)?_.split("").map(y=>`<span class="keycap">${y.toUpperCase()}</span>`).join(""):_.split("\xB7").map(y=>`<span class="word">${G0(y.trim())}</span>`).join(""),Ut("introTip").textContent=w.tip,Ut("introBest").innerHTML=M?`${Zh(M.stars)} <small class="rec">\u6700\u4F73\uFF1A${Math.round(M.kpm)} \u952E/\u5206 \xB7 ${Jh(M.accuracy)}</small>`:'<span class="off">\u7B2C\u4E00\u6B21\u6311\u6218</span>',h("intro")}function E(){let w=Ut("shipList");w.innerHTML="";let A=i.selectedShip().id;Fe.forEach(I=>{let k=i.isShipOwned(I.id),N=document.createElement("button");N.className=`ship-card${I.id===o?" selected":""}${k?"":" locked"}`,N.id=`ship-${I.id}`,N.dataset.ship=I.id,N.style.setProperty("--sc",I.style.hull),N.innerHTML=`<div class="ship-chip">${k?"\u{1F680}":"\u{1F512}"}</div><b>${I.name}</b><small>${k?I.id===A?"\u4F7F\u7528\u4E2D":"\u5DF2\u62E5\u6709":I.how}</small>`,N.addEventListener("click",()=>{o=I.id,E()}),w.appendChild(N)});let M=Fe.find(I=>I.id===o)||Fe[0],_=i.isShipOwned(M.id);Ut("shipName").textContent=M.name,Ut("shipHow").textContent=_?M.id===A?"\u6B63\u5728\u4F7F\u7528\u8FD9\u8258\u98DE\u8239\u3002":"\u5DF2\u62E5\u6709\uFF0C\u70B9\u201C\u9009\u7528\u201D\u6362\u6210\u5B83\u3002":`\u89E3\u9501\u6761\u4EF6\uFF1A${M.how}`;let y=Ut("btnSelectShip");y.disabled=!_||M.id===A,y.textContent=M.id===A?"\u4F7F\u7528\u4E2D":"\u9009\u7528",e.previewShip&&e.previewShip(M.id)}function S(){let w=i.settings();Ut("tglMusic").setAttribute("aria-pressed",String(w.music)),Ut("tglSfx").setAttribute("aria-pressed",String(w.sfx))}function v({won:w,level:A,summary:M,newBest:_,unlocked:y,next:I}){let k=!!A.practice;if(Ut("resultTitle").textContent=k?"\u7EC3\u4E60\u7ED3\u675F\uFF01":w?["\u901A\u5173\u5566\uFF01","\u592A\u68D2\u4E86\uFF01","\u5B8C\u7F8E\u5B88\u536B\uFF01"][M.stars-1]||"\u901A\u5173\uFF01":"\u522B\u7070\u5FC3\uFF0C\u518D\u6765\u4E00\u6B21\uFF01",Ut("resultStars").innerHTML=k?"":Array.from({length:3},(R,L)=>`<span class="${L<M.stars?"":"off"}" style="animation-delay:${.25+L*.3}s">\u2605</span>`).join(""),w&&!k)for(let R=0;R<M.stars;R++)setTimeout(()=>t.sfx("star",R),250+R*300);let N=Ut("resultUnlock");y&&y.length?(N.classList.remove("hidden"),N.innerHTML=`\u{1F680} \u89E3\u9501\u65B0\u98DE\u8239\uFF1A${y.map(R=>R.name).join("\u3001")}\uFF01`,setTimeout(()=>t.sfx("unlock"),1100)):N.classList.add("hidden"),Ut("resultStats").innerHTML=[["\u51C6\u786E\u7387",Jh(M.accuracy)],["\u901F\u5EA6",`${Math.round(M.kpm)}<small> \u952E/\u5206</small>`],["\u6700\u5927\u8FDE\u51FB",String(M.maxCombo)],["\u5F97\u5206",`${M.score}${_?'<span class="newbest">\u65B0\u7EAA\u5F55</span>':""}`]].map(([R,L])=>`<div class="stat"><span>${R}</span><b>${L}</b></div>`).join(""),Ut("btnNext").classList.toggle("hidden",!(w&&I)),Ut("btnRetry").textContent=k?"\u518D\u7EC3\u4E00\u6B21":"\u518D\u6253\u4E00\u6B21",Ut("btnResultBack").textContent=k?"\u56DE\u4E3B\u83DC\u5355":"\u56DE\u661F\u56FE",h("result")}Ut("btnStart").addEventListener("click",()=>d(le[i.currentLevel()-1],"home")),Ut("btnMap").addEventListener("click",()=>h("map")),Ut("btnPractice").addEventListener("click",()=>h("practice")),Ut("btnHangar").addEventListener("click",()=>{o=i.selectedShip().id,h("hangar")}),Ut("btnHelp").addEventListener("click",()=>h("help")),Ut("btnSettings").addEventListener("click",()=>h("settings")),Ut("btnMapBack").addEventListener("click",()=>h("home")),Ut("btnPracticeBack").addEventListener("click",()=>h("home")),Ut("btnHelpBack").addEventListener("click",()=>{i.markHelpSeen(),h("home")}),Ut("btnHelpOk").addEventListener("click",()=>{i.markHelpSeen(),h("home")}),Ut("btnSettingsBack").addEventListener("click",()=>h("home")),Ut("btnHangarBack").addEventListener("click",()=>h("home")),Ut("btnIntroBack").addEventListener("click",()=>h(r)),Ut("btnGo").addEventListener("click",()=>{a&&e.startLevel(a)}),Ut("btnPause").addEventListener("click",()=>e.pause()),Ut("btnResume").addEventListener("click",()=>e.resume()),Ut("btnRestart").addEventListener("click",()=>e.restart()),Ut("btnQuit").addEventListener("click",()=>e.quit()),Ut("btnNext").addEventListener("click",()=>e.nextLevel()),Ut("btnRetry").addEventListener("click",()=>e.restart()),Ut("btnResultBack").addEventListener("click",()=>e.quit()),Ut("btnSelectShip").addEventListener("click",()=>{i.selectShip(o)&&(e.setShip(),E(),u(`\u5DF2\u9009\u7528 ${i.selectedShip().name}`))}),Ut("btnReset").addEventListener("click",()=>g("\u786E\u5B9A\u8981\u91CD\u7F6E\u5168\u90E8\u8FDB\u5EA6\u5417\uFF1F\u6240\u6709\u661F\u661F\u548C\u98DE\u8239\u90FD\u4F1A\u6E05\u96F6\uFF0C\u8FD9\u4E2A\u64CD\u4F5C\u4E0D\u80FD\u64A4\u9500\u3002",()=>{i.reset(),o=i.selectedShip().id,e.setShip(),h("settings"),u("\u8FDB\u5EA6\u5DF2\u91CD\u7F6E")})),Ut("btnConfirmYes").addEventListener("click",()=>{n.confirm.classList.add("hidden"),l&&l(),l=null}),Ut("btnConfirmNo").addEventListener("click",()=>{n.confirm.classList.add("hidden"),l=null}),document.addEventListener("click",w=>{t.unlock(),w.target.closest("button")&&t.sfx("click")}),Ut("tglMusic").addEventListener("click",()=>{let w=!i.settings().music;i.setSetting("music",w),t.setMusic(w),S()}),Ut("tglSfx").addEventListener("click",()=>{let w=!i.settings().sfx;i.setSetting("sfx",w),t.setSfx(w),S()});let D=Ut("practiceList");return Ie.forEach((w,A)=>{let M=document.createElement("button");M.className="btn",M.id=`practice-${A}`,M.style.background=`linear-gradient(180deg, ${w.colors.a}, ${w.colors.b})`,M.innerHTML=`<span class="big">${w.short}\u7EC3\u4E60</span><small>${["asdf jkl","cat \xB7 dog","\u732B m\u0101o","\u4F60\u597D nihao"][A]}</small>`,M.addEventListener("click",()=>e.startPractice(A)),D.appendChild(M)}),{show:h,hideAll:f,overlay:p,openIntro:d,showResult:v,toast:u,confirm:g,refreshHome:x,buildHangar:E,get current(){return s}}}var Tn=.25,X0=.5;function q0(i){let t=[],e=(r,a)=>t.push({name:r,fn:a}),n=(r,a)=>{if(!r)throw new Error(a)};e("\u5173\u5361\u8868\uFF1A4 \u5927\u5173 \xD7 8 \u5173\uFF0C\u6BCF\u533A\u7B2C 8 \u5173\u662F Boss",()=>{n(le.length===32,`\u5173\u5361\u6570 ${le.length}`);for(let r=0;r<4;r++){let a=le.filter(o=>o.tier===r);n(a.length===8,`\u7B2C ${r} \u533A\u6709 ${a.length} \u5173`),a.forEach((o,l)=>{n(o.idx===l&&o.n===r*8+l+1,`\u5173\u5361\u7F16\u53F7\u4E0D\u5BF9\uFF1A${o.n}`),n(!!o.boss==(l===7),`\u7B2C ${o.n} \u5173 boss \u6807\u8BB0\u4E0D\u5BF9`),o.boss||n(o.count>=10&&o.count<=15,`\u7B2C ${o.n} \u5173\u76EE\u6807\u6570 ${o.count}`)})}n(Ie.length===4&&oi.length===4,"\u5927\u5173 / \u81EA\u7531\u7EC3\u4E60\u6570\u91CF\u4E0D\u5BF9")}),e("\u8BCD\u8868\uFF1A\u82F1\u6587\u5355\u8BCD\u53EA\u7528 a\u2013z\uFF0Cemoji \u548C\u4E2D\u6587\u9F50\u5168\uFF0C\u65E0\u91CD\u590D",()=>{let r=new Set;for(let[a,o,l]of ps)n(/^[a-z]+$/.test(a),`\u82F1\u6587\u5355\u8BCD\u542B\u975E\u6CD5\u5B57\u7B26\uFF1A${a}`),n(o&&l,`\u82F1\u6587\u5355\u8BCD\u7F3A emoji \u6216\u4E2D\u6587\uFF1A${a}`),n(!r.has(a),`\u82F1\u6587\u5355\u8BCD\u91CD\u590D\uFF1A${a}`),r.add(a);n(ps.length>=120,`\u82F1\u6587\u5355\u8BCD\u53EA\u6709 ${ps.length} \u4E2A`)}),e("\u8BCD\u8868\uFF1A\u5355\u5B57\u62FC\u97F3\u53BB\u6389\u58F0\u8C03\u540E\u53EA\u542B a\u2013z\uFF0C\u65E0\u91CD\u590D",()=>{let r=new Set;for(let[a,o]of Gn){let l=Wn(o);n(/^[a-z]+$/.test(l),`\u5355\u5B57\u62FC\u97F3\u542B\u975E\u6CD5\u5B57\u7B26\uFF1A${a} ${o}`),n([...a].length===1,`\u5355\u5B57\u6761\u76EE\u4E0D\u662F\u5355\u4E2A\u5B57\uFF1A${a}`),n(!r.has(a),`\u5355\u5B57\u91CD\u590D\uFF1A${a}`),r.add(a)}n(Gn.length>=120,`\u5355\u5B57\u53EA\u6709 ${Gn.length} \u4E2A`)}),e("\u8BCD\u8868\uFF1A\u8BCD\u8BED\u6BCF\u4E2A\u5B57\u7684\u62FC\u97F3\u53EA\u542B a\u2013z\uFF0C\u5B57\u6570\u548C\u62FC\u97F3\u6BB5\u6570\u4E00\u81F4\uFF0C\u65E0\u91CD\u590D",()=>{let r=new Set;for(let[a,o]of ms){let l=o.split(" ");n(l.length===[...a].length,`\u8BCD\u8BED ${a} \u7684\u62FC\u97F3\u6BB5\u6570\u548C\u5B57\u6570\u4E0D\u4E00\u81F4`),l.forEach(c=>n(/^[a-z]+$/u.test(Wn(c)),`\u8BCD\u8BED\u62FC\u97F3\u542B\u975E\u6CD5\u5B57\u7B26\uFF1A${a} ${c}`)),n(!/[üǖǘǚǜ]/.test(o),`\u8BCD\u8BED\u62FC\u97F3\u542B \xFC\uFF1A${a}`),n(!r.has(a),`\u8BCD\u8BED\u91CD\u590D\uFF1A${a}`),r.add(a)}for(let[a,o]of Gn)n(!/[üǖǘǚǜ]/.test(o),`\u5355\u5B57\u62FC\u97F3\u542B \xFC\uFF1A${a}`)}),e("\u6BCF\u4E00\u5173\uFF1A\u7B5B\u51FA\u7684\u6761\u76EE\u5408\u6CD5\u3001\u591F\u6570\u3001\u9996\u5B57\u6BCD\u8DB3\u591F\u540C\u65F6\u4E0A\u573A",()=>{for(let r of le){let a=$s(r);n(a.length>0,`\u7B2C ${r.n} \u5173\u8BCD\u8868\u4E3A\u7A7A`);let o=new Set(a.map(l=>l.text));n(o.size===a.length,`\u7B2C ${r.n} \u5173\u6761\u76EE\u91CD\u590D`);for(let l of a)n(/^[a-z]+$/.test(l.text),`\u7B2C ${r.n} \u5173\u6761\u76EE\u542B\u975E\u6CD5\u5B57\u7B26\uFF1A${l.text}`),r.len&&n(l.text.length>=r.len[0]&&l.text.length<=r.len[1],`\u7B2C ${r.n} \u5173\u6761\u76EE\u957F\u5EA6\u8D8A\u754C\uFF1A${l.text}`),l.kind==="hanzi"&&n(Wn(l.py[0])===l.text,`\u5355\u5B57 ${l.hanzi} \u7684\u62FC\u97F3\u548C\u5B57\u6BCD\u4E32\u4E0D\u4E00\u81F4`),l.kind==="zh"&&(n(Wn(l.py.join(""))===l.text,`\u8BCD\u8BED ${l.hanzi} \u7684\u62FC\u97F3\u548C\u5B57\u6BCD\u4E32\u4E0D\u4E00\u81F4`),r.filter&&n(Hl(r.filter,l.hanzi,l.text),`\u8BCD\u8BED ${l.hanzi} \u4E0D\u8BE5\u51FA\u73B0\u5728\u7B2C ${r.n} \u5173`));if(r.boss){let l=Ys(r,a,()=>.5).bossSegs;n(l.length===r.boss.segments,`\u7B2C ${r.n} \u5173 Boss \u6BB5\u6570\u4E0D\u5BF9`),l.forEach(h=>n(/^[a-z]+$/.test(h.text),`\u7B2C ${r.n} \u5173 Boss \u6BB5\u975E\u6CD5\uFF1A${h.text}`)),l.map(h=>r.kind==="zh"?[...h.hanzi].length:h.text.length).forEach((h,f)=>n(h>=r.boss.segLen[0]&&h<=r.boss.segLen[1],`\u7B2C ${r.n} \u5173 Boss \u6BB5\u957F\u5EA6 ${h} \u8D8A\u754C`))}else{r.kind!=="letters"&&n(a.length>=r.count,`\u7B2C ${r.n} \u5173\u6761\u76EE\u53EA\u6709 ${a.length} \u4E2A\uFF0C\u4E0D\u591F ${r.count}`);let l=new Set(a.map(c=>c.text[0]));n(l.size>=r.simultaneous,`\u7B2C ${r.n} \u5173\u53EA\u6709 ${l.size} \u4E2A\u4E0D\u540C\u9996\u5B57\u6BCD\uFF0C\u4E0D\u591F\u540C\u65F6 ${r.simultaneous} \u4E2A`)}}}),e("\u751F\u6210\u5668\uFF1A\u6BCF\u4E00\u5173\u62BD 200 \u6B21\uFF0C\u4ECE\u4E0D\u7ED9\u51FA\u540C\u5C4F\u5DF2\u5B58\u5728\u7684\u9996\u5B57\u6BCD",()=>{for(let r of le.filter(a=>!a.boss)){let a=$s(r),o=$0(r.n*7919),l=Ys(r,a,o),c=Array.from(new Set(a.map(h=>h.text[0])));for(let h=0;h<200;h++){let f=Math.min(c.length-1,r.simultaneous-1),p=new Set(Y0(c,o).slice(0,f)),u=l.pick(p,null);n(!p.has(u.text[0]),`\u7B2C ${r.n} \u5173\u62BD\u4E2D\u4E86\u540C\u5C4F\u5DF2\u6709\u7684\u9996\u5B57\u6BCD ${u.text[0]}`)}}});function s(r,{seed:a=r.n*31+7,until:o}={}){let l=wn(),c={spawns:0,maxActive:0,dupFirst:0,firstLetterDupAt:null};l.on("spawn",()=>{c.spawns++;let p=l.state(),u=p.targets.map(g=>g.text[0]);c.maxActive=Math.max(c.maxActive,p.targets.length),new Set(u).size!==u.length&&(c.dupFirst++,c.firstLetterDupAt=u.join(""))}),l.start(r,{seed:a});let h=0,f=0;for(;f++<2e4;){let p=l.state();if(p.phase==="won"||p.phase==="lost"||p.phase==="ended"||o&&o(p,l))break;if(p.phase==="playing"&&(h+=Tn,h>=X0)){h=0;let u=p.lockedId!=null?p.next:p.candidates[0];u&&l.key(u)}l.update(Tn)}return{game:l,st:l.state(),log:c}}return e("\u673A\u5668\u4EBA\uFF1A32 \u5173\u9010\u5173\u6253\u901A\uFF0C3 \u661F\u901A\u5173\uFF0C\u540C\u5C4F\u9996\u5B57\u6BCD\u4ECE\u4E0D\u91CD\u590D",()=>{let r=[];for(let a of le){let{st:o,log:l}=s(a);n(o.phase==="won",`\u7B2C ${a.n} \u5173\u6CA1\u6709\u901A\u5173\uFF1A${o.phase}\uFF08\u5269\u4F59\u76EE\u6807 ${o.targets.length}\uFF09`),n(o.hearts===3,`\u7B2C ${a.n} \u5173\u6389\u4E86\u5FC3\uFF1A${o.hearts}`),n(o.accuracy===1,`\u7B2C ${a.n} \u5173\u673A\u5668\u4EBA\u51C6\u786E\u7387 ${o.accuracy}`),n(l.dupFirst===0,`\u7B2C ${a.n} \u5173\u51FA\u73B0\u540C\u5C4F\u9996\u5B57\u6BCD\u91CD\u590D\uFF1A${l.firstLetterDupAt}`),n(o.correct===o.wrong+o.correct,"x"),a.boss?(n(o.boss.defeated&&o.boss.idx===o.boss.total,`\u7B2C ${a.n} \u5173 Boss \u6CA1\u88AB\u6253\u8D25`),n(o.time>=8&&o.time<=150,`\u7B2C ${a.n} \u5173 Boss \u65F6\u957F ${o.time.toFixed(1)} \u79D2`)):(n(o.spawned===a.count,`\u7B2C ${a.n} \u5173\u751F\u6210\u6570 ${o.spawned} \u2260 ${a.count}`),n(o.destroyed===a.count,`\u7B2C ${a.n} \u5173\u51FB\u843D\u6570 ${o.destroyed}`),n(o.time>=40&&o.time<=150,`\u7B2C ${a.n} \u5173\u65F6\u957F ${o.time.toFixed(1)} \u79D2\u8D85\u51FA 40\u2013150`),n(l.maxActive<=a.simultaneous,`\u7B2C ${a.n} \u5173\u540C\u5C4F ${l.maxActive} \u4E2A\uFF0C\u8D85\u8FC7\u4E0A\u9650 ${a.simultaneous}`)),r.push(`${a.n}:${o.time.toFixed(0)}s/${o.correct}\u952E`)}return r.join(" ")}),e("\u5224\u5B9A\uFF1A\u6253\u9519\u4E0D\u6389\u5FC3\u3001\u4E0D\u91CD\u7F6E\u8FDB\u5EA6\u3001\u65AD\u8FDE\u51FB",()=>{let r=wn();for(r.start(le[0],{seed:3});r.state().phase!=="playing";)r.update(Tn);for(;r.state().targets.length===0;)r.update(Tn);let a=r.state(),o=a.targets[0],l="abcdefghijklmnopqrstuvwxyz".split("").find(g=>!a.candidates.includes(g));for(n(r.key(l)==="miss","\u6CA1\u6709\u5339\u914D\u76EE\u6807\u65F6\u5E94\u5224 miss"),a=r.state(),n(a.hearts===3&&a.wrong===1&&a.combo===0,"\u6253\u9519\u4E0D\u5E94\u6389\u5FC3"),r.start(le[9],{seed:5});r.state().phase!=="playing";)r.update(Tn);for(;r.state().targets.length===0;)r.update(Tn);a=r.state();let c=a.targets[0];n(r.key(c.text[0])==="hit","\u9996\u5B57\u6BCD\u5E94\u547D\u4E2D");let h="abcdefghijklmnopqrstuvwxyz".split("").find(g=>g!==c.text[1]);n(r.key(h)==="miss","\u7B2C\u4E8C\u4E2A\u5B57\u6BCD\u6253\u9519\u5E94\u5224 miss"),a=r.state(),n(a.targets[0]&&a.targets[0].typed===1&&a.lockedId!=null,"\u6253\u9519\u540E\u8FDB\u5EA6\u5E94\u4FDD\u7559\u3001\u9501\u5B9A\u5E94\u4FDD\u6301"),n(a.hearts===3,"\u6253\u9519\u4E0D\u5E94\u6389\u5FC3");let f=wn();for(f.start(oi[0],{seed:11});f.state().phase!=="playing";)f.update(Tn);let p=0,u=0;for(let g=0;g<12;g++){for(;f.state().targets.length===0;)f.update(Tn);let x=f.state().targets[0].text[0];n(f.key(x)==="hit","\u673A\u5668\u4EBA\u5E94\u547D\u4E2D"),u++,p+=10*(u>=25?3:u>=10?2:1)+50*(u>=25?3:u>=10?2:1),n(f.state().score===p,`\u5F97\u5206 ${f.state().score} \u2260 \u9884\u671F ${p}\uFF08\u7B2C ${g+1} \u952E\uFF09`)}n(f.state().maxCombo===12,"\u6700\u5927\u8FDE\u51FB\u5E94\u4E3A 12")}),e("\u649E\u7EBF\uFF1A\u4E0D\u6309\u952E\u65F6\u6D41\u661F\u5230\u8FBE\u9632\u7EBF\u4F1A\u6389\u5FC3\uFF0C\u5FC3\u7528\u5B8C\u8FDB\u5165\u5931\u8D25",()=>{let r=wn();r.start(le[0],{seed:1});let a=[];r.on("heart",({hearts:c})=>a.push(c));let o=0;for(;r.state().phase!=="lost"&&o++<4e3;)r.update(Tn);let l=r.state();n(l.phase==="lost",`\u5E94\u8FDB\u5165\u5931\u8D25\u6001\uFF0C\u5B9E\u9645 ${l.phase}`),n(l.hearts===0&&a.join(",")==="2,1,0",`\u6389\u5FC3\u987A\u5E8F\u4E0D\u5BF9\uFF1A${a.join(",")}`),n(r.key("a")==="ignored","\u5931\u8D25\u540E\u6309\u952E\u5E94\u88AB\u5FFD\u7565")}),e("Boss\uFF1A\u4E0D\u64CD\u4F5C\u65F6\u84C4\u80FD\u70AE\u4F1A\u5F00\u706B\u3001\u5C0F\u6D41\u661F\u4F1A\u649E\u7EBF\uFF0C\u6700\u7EC8\u5931\u8D25",()=>{let r=wn();r.start(le[7],{seed:2});let a=[];r.on("bossFire",()=>a.push(+r.state().time.toFixed(1)));let o=0;for(;r.state().phase!=="lost"&&o++<4e3;)r.update(Tn);let l=r.state();n(l.phase==="lost","Boss \u5173\u4E0D\u64CD\u4F5C\u5E94\u5931\u8D25"),n(a.length>=1&&a[0]>=29,`\u84C4\u80FD\u70AE\u5E94\u5728 30 \u79D2\u5DE6\u53F3\u9996\u6B21\u5F00\u706B\uFF0C\u5B9E\u9645 ${a.join(",")}`),n(l.time>=20,`\u4E0D\u64CD\u4F5C\u65F6\u81F3\u5C11\u5E94\u6491 20 \u79D2\uFF0C\u5B9E\u9645 ${l.time.toFixed(1)} \u79D2`),n(l.boss.idx===0&&l.boss.active,"Boss \u4E0D\u5E94\u88AB\u6253\u8D25")}),e("\u81EA\u7531\u7EC3\u4E60\uFF1A\u65E0\u5C3D\u751F\u6210\uFF0CEsc \u7ED3\u675F\uFF0C\u4E0D\u8BA1\u661F",()=>{let{game:r,st:a}=s(oi[3],{until:l=>l.destroyed>=20});n(a.destroyed>=20,"\u81EA\u7531\u7EC3\u4E60\u5E94\u80FD\u4E00\u76F4\u6253"),n(a.hearts===null&&a.phase==="playing","\u81EA\u7531\u7EC3\u4E60\u6CA1\u6709\u5FC3"),r.stop(),n(r.state().phase==="ended","Esc \u540E\u5E94\u7ED3\u675F");let o=r.summary();n(o.stars===0&&o.hearts===null,"\u81EA\u7531\u7EC3\u4E60\u4E0D\u8BA1\u661F")}),e("\u5B58\u6863\uFF1A\u9010\u5173\u89E3\u9501\u3001\u661F\u7EA7\u4FDD\u7559\u6700\u4F73\u3001\u98DE\u8239\u6309\u661F\u661F\u548C Boss \u89E3\u9501",()=>{let r=i();n(r.isUnlocked(1)&&!r.isUnlocked(2),"\u521D\u59CB\u53EA\u80FD\u6253\u7B2C 1 \u5173"),n(r.currentLevel()===1,"\u521D\u59CB\u5F53\u524D\u5173\u5361\u5E94\u4E3A 1");let a=r.recordWin(1,{stars:3,score:100,accuracy:.98,kpm:40});n(a.newBest&&a.unlocked.length===0,"\u7B2C 1 \u5173\u9996\u6B21\u901A\u5173\u5E94\u662F\u65B0\u7EAA\u5F55"),n(r.isUnlocked(2)&&r.currentLevel()===2,"\u901A\u5173\u7B2C 1 \u5173\u540E\u5E94\u89E3\u9501\u7B2C 2 \u5173"),a=r.recordWin(1,{stars:2,score:500,accuracy:.9,kpm:30}),n(!a.newBest&&r.stars(1)===3,"\u66F4\u5C11\u7684\u661F\u4E0D\u5E94\u8986\u76D6\u6700\u4F73");for(let o=2;o<=4;o++)r.recordWin(o,{stars:3,score:100,accuracy:1,kpm:40});n(r.totalStars()===12,`\u603B\u661F\u6570\u5E94\u4E3A 12\uFF0C\u5B9E\u9645 ${r.totalStars()}`),n(r.ownedShips().includes("meteor"),"10 \u661F\u5E94\u89E3\u9501\u6D41\u661F\u53F7"),n(!r.ownedShips().includes("dawn"),"\u6CA1\u6253 Boss \u4E0D\u5E94\u89E3\u9501\u66D9\u5149\u53F7"),r.recordWin(8,{stars:1,score:100,accuracy:1,kpm:40}),n(r.ownedShips().includes("dawn"),"\u51FB\u8D25\u7B2C\u4E00\u5927\u5173 Boss \u5E94\u89E3\u9501\u66D9\u5149\u53F7"),n(r.selectShip("dawn")&&r.selectedShip().id==="dawn","\u5E94\u80FD\u9009\u4E2D\u5DF2\u89E3\u9501\u7684\u98DE\u8239"),n(!r.selectShip("phoenix"),"\u4E0D\u5E94\u80FD\u9009\u4E2D\u672A\u89E3\u9501\u7684\u98DE\u8239"),r.setSetting("music",!1),n(r.settings().music===!1,"\u8BBE\u7F6E\u5E94\u80FD\u4FDD\u5B58"),r.reset(),n(r.totalStars()===0&&!r.isUnlocked(2)&&r.settings().music===!1,"\u91CD\u7F6E\u5E94\u6E05\u7A7A\u8FDB\u5EA6\u4F46\u4FDD\u7559\u8BBE\u7F6E")}),e("\u6307\u6CD5\u8868\u8986\u76D6 26 \u4E2A\u952E\uFF1B\u98DE\u8239 8 \u8258\uFF0C\u661F\u661F\u95E8\u69DB\u9012\u589E",()=>{let r=Mo.flatMap(o=>o.keys.split(""));n(r.length===26&&new Set(r).size===26,"\u952E\u76D8\u5E03\u5C40\u5E94\u6070\u597D 26 \u4E2A\u5B57\u6BCD"),r.forEach(o=>n(/^([lr])-(pinky|ring|middle|index)$/.test(_s[o]),`\u952E ${o} \u6CA1\u6709\u624B\u6307\u5F52\u5C5E`)),n(Fe.length===8,"\u5E94\u6709 8 \u8258\u98DE\u8239");let a=Fe.filter(o=>o.need.stars!=null).map(o=>o.need.stars);n(a.join(",")==="10,28,52",`\u661F\u661F\u98DE\u8239\u95E8\u69DB\u4E0D\u5BF9\uFF1A${a}`);for(let o=0;o<4;o++)n(Fe.some(l=>l.need.boss===o),`\u7F3A\u5C11\u7B2C ${o} \u5927\u5173 Boss \u7684\u4E13\u5C5E\u98DE\u8239`);n(!gs(Fe[1],{stars:9,bossBeaten:[!1,!1,!1,!1]}),"9 \u661F\u4E0D\u5E94\u89E3\u9501\u6D41\u661F\u53F7"),n(gs(Fe[1],{stars:10,bossBeaten:[!1,!1,!1,!1]}),"10 \u661F\u5E94\u89E3\u9501\u6D41\u661F\u53F7")}),t}function $0(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Y0(i,t){let e=i.slice();for(let n=e.length-1;n>0;n--){let s=Math.floor(t()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}function jh(i,t){return q0(i).map(e=>{t&&t(e.name);try{return{name:e.name,ok:!0,detail:e.fn()||""}}catch(n){return{name:e.name,ok:!1,detail:String(n&&n.message||n)}}})}var be=i=>document.getElementById(i);function Qh(i,t){for(let e=1;e<400;e++){let n=wn();n.start(i,{seed:e});for(let r=0;r<400&&n.state().targets.length===0;r++)n.update(.1);let s=n.state().targets[0];if(s&&s.text===t)return e}return 0}function Zl(i,t,e,n){let s=document.createElement("canvas");s.width=160,s.height=200;let r=s.getContext("2d"),a=(h,f)=>{let p=h.indexOf(" ");return r.clearRect(0,0,160,200),r.font=`${h.slice(0,p)} 100px ${h.slice(p+1)}`,r.textBaseline="alphabetic",r.fillStyle="#000",r.fillText(f,20,150),r.getImageData(0,0,160,200).data},o=a(i,t),l=a(e,n),c=0;for(let h=3;h<o.length;h+=4)o[h]!==l[h]&&(c+=1);return c}var Jl=i=>{let t=getComputedStyle(i);return`${t.fontWeight} ${t.fontFamily}`};function Ci(i){let t=be("autotest-result");t.textContent=JSON.stringify(i),t.classList.remove("hidden"),t.style.display="block"}function Ks(i,{until:t,maxSteps:e=3e3,typeLetters:n}={}){let s=[];for(let r=0;r<e;r++){let a=i.state();if(a.phase==="won"||a.phase==="lost"||a.phase==="ended")return{st:a,seen:s};if(t&&t(a))return{st:a,seen:s};let o=a.lockedId!=null?a.next:a.candidates[0]||null;o&&((!n||n.includes(o))&&i.key(o),s.push(o)),i.settle(.5)}return{st:i.state(),seen:s,timeout:!0}}function Z0(i){let t=jh(()=>mo("typing-guardian-logic-test")),e=t.every(n=>n.ok);Ci({ok:e,mode:"logic",tests:t.map(n=>({name:n.name,ok:n.ok,detail:n.detail}))})}function J0(i,t){let e=[],n=[],s=new Set;document.addEventListener("click",u=>{let g=u.target.closest("button");g&&g.id&&s.add(g.id)},!0);let r=(u,g)=>{u||n.push(g)},a=()=>{let u=i.state();return JSON.stringify({screen:u.screen,phase:u.phase,level:u.level&&u.level.n,overlays:u.overlays,destroyed:u.destroyed,hearts:u.hearts,ship:u.ship})},o=(u,g)=>e.push({name:u,ok:(()=>{try{let x=g();return x===!1&&n.push(`${u}: ${a()}`),x!==!1}catch(x){return n.push(`${u}: ${x&&x.message} @ ${a()}`),!1}})()}),l=u=>{let g=be(u);if(!g)throw new Error(`\u627E\u4E0D\u5230\u6309\u94AE #${u}`);g.click()},c=()=>new Promise(u=>setTimeout(u,0)),h=[],f=u=>h.push(u),p=async()=>{for(let x of h)await x(),await c();let g=Array.from(document.querySelectorAll("button[id]")).map(x=>x.id).filter(x=>!s.has(x));r(g.length===0,`\u6709\u6309\u94AE\u4ECE\u6CA1\u88AB\u70B9\u8FC7\uFF1A${g.join(",")}`),r(!i.state().lastError,`lastError: ${i.state().lastError}`),Ci({ok:n.length===0,mode:"flow",steps:e,problems:n,unvisited:g}),t&&t()};f(()=>{o("\u521D\u59CB\u5728\u4E3B\u83DC\u5355",()=>(i.store.reset(),i.screen("home"),i.state().overlays.home&&i.state().screen==="home")),o("\u70B9\u201C\u5F00\u59CB\u95EF\u5173\u201D\u2192 \u5173\u5361\u8BF4\u660E\u5361",()=>(l("btnStart"),i.state().overlays.intro&&be("introTitle").textContent.includes("\u7B2C 1 \u5173"))),o("\u70B9\u201C\u8FD4\u56DE\u201D\u2192 \u56DE\u4E3B\u83DC\u5355",()=>(l("btnIntroBack"),i.state().overlays.home)),o("\u518D\u8FDB\u8BF4\u660E\u5361\uFF0C\u70B9\u201C\u51FA\u53D1\u201D\u2192 \u8FDB\u5165\u6E38\u620F",()=>{l("btnStart"),l("btnGo");let u=i.state();return u.screen==="play"&&u.phase==="intro"&&u.hudVisible&&u.level.n===1}),o("\u6D41\u661F\u4E00\u51FA\u73B0\u5B57\u6BCD\u5C31\u770B\u5F97\u89C1\uFF1A\u521A\u51FA\u73B0\u65F6\u6B63\u4ECE\u4E0A\u65B9\u843D\u8FDB\u6765\uFF0C0.6 \u79D2\u540E\u6587\u5B57\u724C\u5B8C\u6574\u5730\u5728 HUD \u4E0B\u65B9\u3001\u9632\u7EBF\u4E4B\u4E0A",()=>{i.settle(2.5);let u=i.state();for(let E=0;E<200&&u.targets.length===0;E++)i.settle(.05),u=i.state();let g=u.scene.labels[0];i.settle(.6),u=i.state();let x=u.scene.labels[0],m=u.scene.px,d=x.cy-x.h/2;if(!(g.enter>1&&x.enter===0))throw new Error(`\u5165\u573A\u6CA1\u6309\u9884\u671F\u8FDB\u884C\uFF1A\u521A\u51FA\u73B0\u65F6\u504F\u79FB ${g.enter}\uFF0C0.6 \u79D2\u540E ${x.enter}`);if(!(d>=m.hudBottom&&x.cy+x.h/2<=m.line[1]))throw new Error(`0.6 \u79D2\u540E\u6587\u5B57\u724C\u6CA1\u6709\u5B8C\u6574\u9732\u51FA\u6765\uFF1A\u4E0A\u6CBF y=${d}\uFF08HUD \u4E0B\u6CBF ${m.hudBottom}\uFF09\uFF0C\u4E0B\u6CBF y=${x.cy+x.h/2}\uFF08\u9632\u7EBF ${m.line[1]}\uFF09`);return u.targets.length===1&&u.hearts===3}),o("\u8F93\u5165\u5F52\u4E00\u5316\uFF1A\u5927\u5199\u952E\u3001Shift \u90FD\u7B97\u5C0F\u5199",()=>{i.settle(2.5);let u=i.state();for(;u.targets.length===0;)i.settle(.25),u=i.state();let g=u.candidates[0];return i.key(g,{upper:!0}),u=i.state(),u.correct>=1&&u.wrong===0&&u.hearts===3}),o("\u673A\u5668\u4EBA\u6253\u5B8C\u7B2C 1 \u5173 \u2192 \u7ED3\u7B97 3 \u661F\uFF0C\u7B2C 2 \u5173\u89E3\u9501",()=>{let{st:u}=Ks(i);return u.phase==="won"&&u.screen==="result"&&u.result&&u.result.stars===3&&u.unlocked[1]===!0&&u.overlays.result&&!u.hudVisible}),o("\u7ED3\u7B97\u9875\uFF1A\u518D\u6253\u4E00\u6B21 \u2192 \u91CD\u65B0\u5F00\u59CB\u7B2C 1 \u5173",()=>{l("btnRetry");let u=i.state();return u.screen==="play"&&u.level.n===1&&u.phase==="intro"&&u.spawned===0}),o("Esc \u6682\u505C \u2192 \u6682\u505C\u5C42\uFF08\u753B\u9762\u4FDD\u7559\u3001\u65F6\u95F4\u51BB\u7ED3\uFF09\uFF1B\u7EE7\u7EED \u2192 \u56DE\u5230\u6E38\u620F",()=>{i.settle(2.5);let u=i.state();for(;u.targets.length===0;)i.settle(.25),u=i.state();i.esc();let g=i.state(),x=i.settle(1).time;i.esc();let m=i.state();return g.overlays.pause&&g.paused&&g.hudVisible&&g.scene.targets===g.targets.length&&x===g.time&&m.screen==="play"&&!m.overlays.pause&&!m.paused&&m.scene.targets===m.targets.length}),o("\u6682\u505C\u6309\u94AE \u2192 \u7EE7\u7EED \u2192 \u91CD\u65B0\u5F00\u59CB \u2192 \u6682\u505C \u2192 \u56DE\u661F\u56FE",()=>{l("btnPause");let u=i.state();l("btnResume");let g=i.state();l("btnPause"),l("btnRestart");let x=i.state();l("btnPause"),l("btnQuit");let m=i.state();return u.overlays.pause&&g.screen==="play"&&!g.overlays.pause&&x.screen==="play"&&x.spawned===0&&m.screen==="map"&&m.overlays.map}),o("\u628A l \u6309\u6210 i\uFF1A\u7B97\u6253\u9519\u4E0D\u6389\u5FC3\uFF0C\u5E76\u63D0\u793A\u201C\u8981\u6309 L \u952E\uFF0C\u4E0D\u662F I \u952E\u201D\uFF1B\u6309\u5BF9\u540E\u63D0\u793A\u6536\u8D77\u3002\u628A i \u6309\u6210 l \u4E5F\u4E00\u6837",()=>{let u=be("hint");for(let[g,x,m]of[[1,"l","i"],[3,"i","l"]]){let d=Qh(le[g-1],x);if(!d)throw new Error(`\u7B2C ${g} \u5173\u627E\u4E0D\u5230\u7B2C\u4E00\u9897\u662F ${x} \u7684\u79CD\u5B50`);i.startLevel(g,d),i.settle(2.5);let E=i.state();for(let A=0;A<200&&E.targets.length===0;A++)i.settle(.05),E=i.state();if(!(E.targets[0]&&E.targets[0].text===x))throw new Error(`\u7B2C ${g} \u5173\u79CD\u5B50 ${d} \u7684\u7B2C\u4E00\u9897\u4E0D\u662F ${x}`);i.key(m);let S=i.state(),v=`\u8981\u6309 ${x.toUpperCase()} \u952E\uFF0C\u4E0D\u662F ${m.toUpperCase()} \u952E`,D=!u.classList.contains("hidden")&&u.textContent===v;i.key(x);let w=i.state();if(!(S.wrong===1&&S.hearts===3&&D))throw new Error(`\u6309\u9519\u540E wrong=${S.wrong} hearts=${S.hearts} \u63D0\u793A=${u.classList.contains("hidden")?"\u9690\u85CF":u.textContent}`);if(!(w.correct===1&&u.classList.contains("hidden")))throw new Error("\u6309\u5BF9\u540E\u6CA1\u6709\u6536\u8D77\u63D0\u793A")}return l("btnPause"),l("btnQuit"),i.state().overlays.map}),o("\u661F\u56FE\uFF1A\u70B9\u672A\u89E3\u9501\u7684\u5173 \u2192 \u63D0\u793A\uFF1B\u70B9\u7B2C 2 \u5173 \u2192 \u8BF4\u660E\u5361 \u2192 \u8FD4\u56DE \u2192 \u56DE\u4E3B\u83DC\u5355",()=>{l("lvl-5");let u=!be("toast").classList.contains("hidden");l("lvl-2");let g=i.state();return l("btnIntroBack"),l("btnMapBack"),u&&g.overlays.intro&&be("introTitle").textContent.includes("\u7B2C 2 \u5173")&&i.state().overlays.home}),o("\u673A\u5E93\uFF1A\u770B\u672A\u89E3\u9501\u7684\u98DE\u8239 \u2192 \u4E0D\u80FD\u9009\u7528\uFF1B\u770B\u4F7F\u7528\u4E2D\u7684 \u2192 \u6309\u94AE\u7981\u7528\uFF1B\u8FD4\u56DE",()=>{l("btnHangar"),l("ship-meteor");let u=be("shipName").textContent+"|"+be("btnSelectShip").disabled;l("ship-starter");let g=be("btnSelectShip").disabled;return l("btnHangarBack"),u==="\u6D41\u661F\u53F7|true"&&g===!0&&i.state().overlays.home}),o("\u81EA\u7531\u7EC3\u4E60 \u2192 \u8BCD\u8BED\u7EC3\u4E60 \u2192 \u673A\u5668\u4EBA\u6253 3 \u4E2A \u2192 Esc \u7ED3\u675F \u2192 \u7ED3\u7B97 \u2192 \u518D\u7EC3\u4E00\u6B21 \u2192 \u56DE\u4E3B\u83DC\u5355",()=>{l("btnPractice"),l("practice-3"),i.settle(2.5);let u=i.state(),{st:g}=Ks(i,{until:E=>E.destroyed>=3});i.esc();let x=i.state();l("btnRetry");let m=i.state();i.settle(2.5),i.esc();let d=i.state();return l("btnResultBack"),u.screen==="play"&&u.level.practice&&g.destroyed>=3&&x.phase==="ended"&&x.overlays.result&&be("resultTitle").textContent.includes("\u7EC3\u4E60")&&m.screen==="play"&&d.overlays.result&&i.state().overlays.home}),o("\u73A9\u6CD5\u8BF4\u660E \u2192 \u77E5\u9053\u4E86 \u2192 \u4E3B\u83DC\u5355",()=>(l("btnHelp"),l("btnHelpOk"),i.state().overlays.home&&i.store.helpSeen())),o("\u8BBE\u7F6E\uFF1A\u5F00\u5173\u5404\u70B9\u4E24\u6B21\u6062\u590D\u539F\u72B6\uFF1B\u91CD\u7F6E \u2192 \u53D6\u6D88\uFF1B\u91CD\u7F6E \u2192 \u786E\u5B9A \u2192 \u8FDB\u5EA6\u6E05\u96F6",()=>{l("btnSettings");let u=i.store.settings();l("tglMusic"),l("tglMusic"),l("tglSfx"),l("tglSfx");let g=i.store.settings();l("btnReset");let x=i.state().overlays.confirm;l("btnConfirmNo");let m=i.store.stars(1)===3;l("btnReset"),l("btnConfirmYes");let d=i.store.totalStars()===0&&!i.store.isUnlocked(2);return l("btnSettingsBack"),u.music===g.music&&u.sfx===g.sfx&&x&&m&&d&&i.state().overlays.home}),o("\u6DF1\u94FE\u63A5\u8FDB Boss \u5173\uFF1A\u673A\u5668\u4EBA\u51FB\u8D25\u6BCD\u8230 \u2192 \u7ED3\u7B97 \u2192 \u4E0B\u4E00\u5173",()=>{i.startLevel(8,99),i.settle(2.5);let u=i.state(),{st:g}=Ks(i);l("btnNext");let x=i.state();return u.scene.boss&&g.phase==="won"&&g.boss.defeated&&g.result&&g.result.unlocked.includes("dawn")&&x.screen==="play"&&x.level.n===9}),o("\u649E\u7EBF\u5931\u8D25 \u2192 \u9F13\u52B1\u7ED3\u7B97 \u2192 \u518D\u6253\u4E00\u6B21 \u2192 \u6682\u505C\u9000\u51FA",()=>{i.startLevel(1,5);let u=i.settle(2.5);for(let m=0;m<400&&u.phase!=="lost";m++)u=i.settle(.5);let g=i.state();l("btnRetry");let x=i.state();return i.settle(2.5),l("btnPause"),l("btnQuit"),g.overlays.result&&g.result&&g.result.won===!1&&be("resultTitle").textContent.includes("\u522B\u7070\u5FC3")&&x.screen==="play"&&i.state().screen==="map"}),o("\u5168\u89E3\u9501\u540E\uFF1A\u5404\u5927\u5173\u7684\u5173\u5361\u6309\u94AE\u3001Boss \u8BF4\u660E\u5361",()=>{for(let m=1;m<=32;m++)i.store.recordWin(m,{stars:3,score:100,accuracy:1,kpm:50});l("btnMap"),l("lvl-9");let u=be("introTier").textContent+"|"+be("introTitle").textContent;l("btnIntroBack"),l("lvl-16");let g=be("introTitle").textContent;l("btnIntroBack"),l("lvl-32");let x=be("introTitle").textContent+"|"+be("introTeach").textContent;l("btnIntroBack"),l("btnMapBack");for(let m of[1,8,3,4,5,6,7,10,11,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31])l("btnMap"),l(`lvl-${m}`),l("btnIntroBack"),l("btnMapBack");return u==="\u5355\u8BCD\u661F\u7403|\u7B2C 1 \u5173 \xB7 \u4E09\u4E2A\u5B57\u6BCD\u7684\u5355\u8BCD"&&g.includes("\u6BCD\u8230")&&x.startsWith("\u7B2C 8 \u5173 \xB7 \u8BCD\u8BED\u6BCD\u8230|")&&i.state().overlays.home}),o("\u5B57\u4F53\uFF1A\u6D41\u661F\u4E0A\u7684\u5C0F\u5199 l \u548C\u952E\u5E3D\u4E0A\u7684\u5927\u5199 I \u753B\u5F97\u4E0D\u4E00\u6837\uFF1B\u62FC\u97F3\u91CC\u7528\u5230\u7684\u5E26\u8C03\u5B57\u6BCD\u7B49\u5BBD\u5B57\u4F53\u91CC\u90FD\u6709",()=>{let u=getComputedStyle(document.documentElement).getPropertyValue("--letters").trim(),g=`900 ${u}`,x=Jl(i.hud.keyEls.i),m=Jl(be("inputbar"));i.screens.openIntro(le[0],"home");let d=Jl(document.querySelector(".teach .keycap"));l("btnIntroBack");let E=Zl(g,"l",x,"I"),S=Zl(m,"l",x,"I"),v=Zl(d,"l",d,"I"),D=document.createElement("canvas").getContext("2d");D.font=`800 40px ${u}`;let w=D.measureText("a").width,A=new Set;for(let[,_]of Gn)for(let y of _.normalize("NFC"))/[^\x00-\x7f]/.test(y)&&A.add(y);for(let[,_]of ms)for(let y of _.normalize("NFC"))/[^\x00-\x7f\s]/.test(y)&&A.add(y);let M=[...A].filter(_=>Math.abs(D.measureText(_).width-w)>.01);if(!(E>500&&S>500&&v>500))throw new Error(`l \u548C I \u753B\u5F97\u592A\u50CF\uFF1A\u6587\u5B57\u724C ${E}\u3001\u8F93\u5165\u6761 ${S}\u3001\u952E\u5E3D ${v} \u4E2A\u50CF\u7D20\u4E0D\u540C\uFF08\u5B57\u4F53 ${u}\uFF09`);if(M.length)throw new Error(`\u7B49\u5BBD\u5B57\u4F53\u91CC\u6CA1\u6709\u8FD9\u4E9B\u5E26\u8C03\u5B57\u6BCD\uFF0C\u4F1A\u9000\u56DE\u522B\u7684\u5B57\u4F53\uFF1A${M.join("")}`);return i.state().overlays.home}),o("\u673A\u5E93\uFF1A\u6240\u6709\u98DE\u8239\u90FD\u80FD\u770B\uFF0C\u6362\u4E00\u8258\u9009\u7528",()=>{l("btnHangar");for(let x of["meteor","gale","galaxy","dawn","rainbow","dragon","phoenix","starter","gale"])l(`ship-${x}`);let u=be("shipName").textContent+"|"+be("btnSelectShip").disabled;l("btnSelectShip");let g=i.state().ship;return l("btnHangarBack"),u==="\u75BE\u98CE\u53F7|false"&&g==="gale"&&i.state().overlays.home}),o("\u81EA\u7531\u7EC3\u4E60\uFF1A\u5B57\u6BCD\u3001\u5355\u8BCD\u3001\u5355\u5B57\u5404\u8FDB\u4E00\u6B21\u518D\u9000\u51FA\uFF1B\u8FD4\u56DE\u6309\u94AE",()=>{l("btnPractice"),l("btnPracticeBack");let u=i.state().overlays.home,g=[];for(let x of[0,1,2]){l("btnPractice"),l(`practice-${x}`),i.settle(2.5);let m=i.state();i.esc();let d=i.state();l("btnResultBack"),g.push(m.screen==="play"&&m.level.practice&&m.level.tier===x&&d.overlays.result)}return l("btnHelp"),l("btnHelpBack"),u&&g.every(Boolean)&&i.state().overlays.home})}),p()}function K0(i,t){let e=()=>i.state(),n=o=>{let l=e();for(let c=0;c<160&&l.targets.length<o;c++)i.settle(.25),l=e();return l};switch(t){case"home":i.screen("home");break;case"map":{for(let o=1;o<=12;o++)i.store.recordWin(o,{stars:o*7%4,score:100*o,accuracy:.9,kpm:40});for(let o=13;o<=20;o++)i.store.recordWin(o,{stars:1,score:10,accuracy:.8,kpm:30});i.screen("map");break}case"hangar":i.screen("hangar");break;case"hangar-locked":i.screen("hangar"),i.click("ship-dragon");break;case"help":i.screen("help");break;case"settings":i.screen("settings");break;case"practice":i.screen("practice");break;case"intro":i.screen("home"),i.click("btnStart");break;case"intro7":i.screen("home"),i.screens.openIntro(le[6],"home");break;case"intro-boss":i.screens.openIntro(le[31],"home");break;case"pause":i.startLevel(9,7),i.settle(5),i.app.pause();break;case"letters":case"letters-spawn":case"letters2":case"letters-upper":{let o=t==="letters2"?2:t==="letters-upper"?7:1;i.startLevel(o,3),i.settle(2.5),n(o===1?1:2),i.settle(t==="letters"?9:t==="letters-spawn"?.3:3);break}case"hint-l":{i.startLevel(1,Qh(le[0],"l")),i.settle(2.5),n(1),i.settle(1.5),i.key("i");break}case"words":case"words3":{i.startLevel(t==="words"?12:15,4),i.settle(2.5),n(t==="words"?1:3),i.settle(t==="words"?7:2);let o=e(),l=o.targets[o.targets.length-1];for(let c=0;c<2;c++)i.key(l.text[c]);i.settle(2);break}case"zh1":case"zh3":{i.startLevel(t==="zh1"?17:23,8),i.settle(2.5),n(t==="zh1"?1:3),t==="zh1"&&i.settle(8);let o=e(),l=o.targets[o.targets.length-1];for(let c=0;c<2;c++)i.key(l.text[c]);i.settle(2);break}case"zh2":case"idiom":{i.startLevel(t==="idiom"?30:29,9),i.settle(2.5),n(t==="idiom"?1:2),i.settle(t==="idiom"?7:5);let o=e(),l=o.targets[o.targets.length-1];for(let c=0;c<3;c++)i.key(l.text[c]);i.settle(1.5);break}case"boss":case"boss2":{i.startLevel(t==="boss"?8:32,12),i.settle(2.5);let o=e();for(let l=0;l<2;l++)i.key(o.targets[0].text[l]);i.settle(9.5);break}case"result3":{i.startLevel(1,21),i.settle(2.5),Ks(i);break}case"result2":{i.startLevel(1,22),i.settle(2.5+23.5),Ks(i);break}default:break}i.setPaused(!0),i.frame();let s=e();Ci({ok:!0,mode:"shot",shot:t});let r="";try{let o=s.scene.labels&&s.scene.labels[0];if(o&&s.screen==="play"){let l=[[o.cx-o.w/2+6,o.cy-o.h/2+6],[o.cx-o.w/2-8,o.cy],[o.cx+o.w/2+8,o.cy],[o.cx,o.cy-o.h/2-8]];r=" samples(inCorner,outL,outR,outTop-darker)="+JSON.stringify(i.samplePixels(l))+" label="+JSON.stringify(o)}}catch(o){r=" samples-error "+o}r+=" labelCanvas="+JSON.stringify(i.scene.debugLabelPixels&&i.scene.debugLabelPixels());let a=be("shot-info");a.textContent=`screen=${s.screen} level=${s.level&&s.level.n} phase=${s.phase} targets=${s.targets.length} hearts=${s.hearts} fieldH=${s.scene.fieldH} scale=${s.scene.scale} calls=${s.calls} lastError=${s.lastError} px=${JSON.stringify(s.scene.px)}${r}`,a.classList.remove("hidden"),a.style.display="block"}function tu({mode:i,G:t}){if(i==="logic"){try{Z0(t)}catch(e){Ci({ok:!1,mode:"logic",error:String(e&&e.stack||e)})}return}if(i==="flow"){try{J0(t)}catch(e){Ci({ok:!1,mode:"flow",error:String(e&&e.stack||e)})}return}if(i&&i.startsWith("shot:")){try{K0(t,i.slice(5))}catch(e){Ci({ok:!1,mode:"shot",error:String(e&&e.stack||e)}),be("shot-info").textContent="ERROR "+e,be("shot-info").classList.remove("hidden"),be("shot-info").style.display="block"}return}Ci({ok:!1,error:`\u672A\u77E5\u7684 autotest \u6A21\u5F0F\uFF1A${i}`})}var ln=i=>document.getElementById(i),ys={lastError:null},eu=i=>i>=25?3:i>=10?2:1;window.addEventListener("error",i=>{ys.lastError=i.message||String(i.error||"error");let t=document.createElement("div");t.id="boot-log",t.className="hidden",t.textContent="ERROR: "+ys.lastError,document.body.appendChild(t)});window.addEventListener("unhandledrejection",i=>{ys.lastError=String(i.reason&&i.reason.stack||i.reason)});function j0(i){console.error(i),ln("loading").classList.add("hidden"),ln("errorText").textContent=i&&i.message?i.message:String(i),ln("error").classList.remove("hidden")}function Q0(){let i=new URLSearchParams(location.hash.replace(/^#/,"")),t=i.has("autotest");t&&document.body.classList.add("autotest");let e=ln("scene"),n=null;try{n=new Zr({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{n=null}let s=mo(t?qs+"-test":qs),r=Fh(s.settings()),a=Nh(),o=wn(),l=Gh({canvas:e,renderer:n}),c=Yh({input:a}),h={screen:"home",level:null,paused:!1,frozen:!1,seed:null,lastResult:null},f=1;o.on("spawn",M=>l.addTarget(M)),o.on("bossSeg",M=>l.onBossSeg(M)),o.on("hit",({target:M,key:_})=>{l.onHit(M),c.hit(_),r.sfx("hit");let y=eu(o.state().combo);y>f&&r.sfx("combo"),f=y}),o.on("miss",({target:M,key:_})=>{c.miss(_),r.sfx("miss");let y=_==="i"?"l":_==="l"?"i":null,I=M?[M.text[M.typed]]:o.state().candidates;y&&I.includes(y)&&c.hint(y)}),o.on("lock",()=>r.sfx("lock")),o.on("kill",M=>{l.onKill(M,50*M.text.length*eu(o.state().combo)),r.sfx("kill")}),o.on("reach",M=>{l.onReach(M),!h.level||!h.level.practice?(c.flashRed(),r.sfx("heart")):r.sfx("kill")}),o.on("bossHit",({index:M})=>{l.bossHit(M),r.sfx("bossHit")}),o.on("bossFire",()=>{l.bossFire(),r.sfx("bossFire")}),o.on("bossDown",()=>{l.bossDown(),r.sfx("bossDown")}),o.on("phase",({phase:M,summary:_})=>p(M,_));function p(M,_){if(M!=="won"&&M!=="lost"&&M!=="ended")return;let y=h.level;if(M==="won"&&!y.practice){let I=s.recordWin(y.n,_);h.lastResult={won:!0,level:y,summary:_,newBest:I.newBest,unlocked:I.unlocked,next:le[y.n]||null},r.sfx("win")}else M==="ended"?h.lastResult={won:!0,level:y,summary:_,newBest:!1,unlocked:[],next:null}:(h.lastResult={won:!1,level:y,summary:_,newBest:!1,unlocked:[],next:null},r.sfx("lose"));h.screen="result",c.show(!1),l.setMode("idle"),r.music(null),m.showResult(h.lastResult)}let u=-1;function g(M){let _=M.phase==="intro"?Math.ceil(M.introT/.6):-1;_!==u&&(u=_,_===4?c.announce("3",550):_===3?c.announce("2",550):_===2?c.announce("1",550):_===1&&(c.announce("\u51FA\u53D1\uFF01",650),r.sfx("go")))}function x(M,_={}){h.level=M,h.screen="play",h.paused=!1,h.frozen=!1,h.seed=_.seed!=null?_.seed:null,m.hideAll(),c.show(!0),l.setMode("play"),l.setTier(M.tier),M.boss&&l.bossShow(M.boss.segments),l.setInsets(c.topHeight(),c.bottomHeight()),o.start(M,{seed:h.seed}),c.reset(o.state()),c.update(o.state()),r.music(M.boss?"boss":"play"),f=1,u=-1}h.startLevel=(M,_)=>x(M,_),h.startPractice=M=>x(oi[M]),h.pause=()=>{let M=o.state().phase;h.screen!=="play"||M!=="playing"&&M!=="intro"||(h.paused=!0,r.music(null),m.show("pause"))},h.resume=()=>{h.paused=!1,m.hideAll(),r.music(h.level.boss?"boss":"play")},h.restart=()=>x(h.level,{seed:h.seed}),h.nextLevel=()=>x(le[h.level.n]),h.quit=()=>{h.paused=!1,h.screen=h.level&&h.level.practice?"home":"map",c.show(!1),r.music(null),m.show(h.screen)},h.setShip=()=>l.setShip(s.selectedShip().id),h.previewShip=M=>l.setShowcase(M,"hangar"),h.screenChanged=M=>{M!=="pause"&&(c.show(!1),l.setMode(M==="hangar"?"hangar":"idle"),M!=="hangar"&&l.setShowcase(s.selectedShip().id,"idle"),l.setInsets(0,M==="hangar"?170:0))};let m=Kh({store:s,audio:r,app:h});a.onKey(M=>{h.screen!=="play"||h.paused||h.frozen||o.key(M)}),a.onEsc(()=>{if(m.overlay("confirm")){ln("btnConfirmNo").click();return}if(h.screen==="play"){let M=o.state().phase;h.level&&h.level.practice&&M==="playing"?h.paused?h.resume():o.stop():h.paused?h.resume():h.pause();return}if(h.screen==="result"){h.quit();return}if(h.screen==="intro"){m.show("home");return}["map","hangar","practice","help","settings"].includes(h.screen)&&m.show("home")}),a.onBlur(()=>{h.screen==="play"&&!h.paused&&!h.frozen&&h.pause()});let d=performance.now(),E=[];function S(M){try{h.screen==="play"&&!h.paused&&!h.frozen&&o.update(M);let y=o.state();h.screen==="play"&&(g(y),c.update(y)),l.update(M,h.screen==="play"?y:null)}catch(_){ys.lastError=_&&_.stack||String(_)}}function v(){try{l.render()}catch(M){ys.lastError=M&&M.stack||String(M)}}let D=M=>{let _=Math.min((M-d)/1e3,.05);d=M,_>0&&(E.push(1/_),E.length>90&&E.shift()),S(_),v(),requestAnimationFrame(D)};function w(M){let _=Math.max(1,Math.round(M*60));for(let I=0;I<_;I++)!h.paused&&!h.frozen&&o.update(1/60);let y=o.state();return h.screen==="play"&&(g(y),c.update(y)),l.update(Math.min(M,.05),h.screen==="play"?y:null),y}window.addEventListener("resize",()=>l.layout()),l.setShip(s.selectedShip().id),l.setShowcase(s.selectedShip().id,"idle"),l.layout(),m.show("home"),ln("loading").classList.add("hidden"),n||(ln("errorText").textContent="\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8 WebGL 2\uFF0C\u753B\u9762\u663E\u793A\u4E0D\u4E86\u3002\u8BF7\u7528\u65B0\u7248 Chrome \u6253\u5F00\u3002",ln("error").classList.remove("hidden")),requestAnimationFrame(D);let A=()=>Object.fromEntries(["home","map","hangar","practice","help","settings","intro","pause","result","confirm"].map(M=>[M,!ln(M).classList.contains("hidden")]));if(window.__game={state:()=>({...o.state(),screen:h.screen,paused:h.paused,frozen:h.frozen,overlays:A(),hudVisible:!ln("hud").classList.contains("hidden"),lastError:ys.lastError,shaderErrors:n?n.info.programs.filter(M=>M.diagnostics).map(M=>M.diagnostics):[],calls:n?n.info.render.calls:0,audio:r.state(),ships:s.ownedShips(),stars:s.totalStars(),unlocked:[1,2,3,8,9].map(M=>s.isUnlocked(M)),scene:l.state(),webgl2:n?n.capabilities.isWebGL2:!1,fps:E.length?Math.round(E.reduce((M,_)=>M+_,0)/E.length):0,result:h.lastResult&&{won:h.lastResult.won,stars:h.lastResult.summary.stars,unlocked:h.lastResult.unlocked.map(M=>M.id),next:h.lastResult.next&&h.lastResult.next.n},ship:s.selectedShip().id,kb:{next:Object.keys(c.keyEls).filter(M=>c.keyEls[M].classList.contains("next")),cand:Object.keys(c.keyEls).filter(M=>c.keyEls[M].classList.contains("cand"))},ib:ln("ibContent").textContent}),settle:w,frame:()=>{S(1/60),v()},setPaused:M=>{h.frozen=!!M},setIgnoreKeys:M=>a.setIgnoreKeys(M),startLevel:(M,_)=>x(le[M-1],{seed:_}),startPractice:M=>x(oi[M]),key:(M,_)=>a.inject(M,_),esc:()=>a.injectEsc(),stop:()=>o.stop(),screen:M=>m.show(M),click:M=>ln(M).click(),samplePixels:M=>l.samplePixels(M),renderer:n,app:h,store:s,game:o,scene:l,hud:c,input:a,screens:m,audio:r},t)tu({mode:i.get("autotest"),params:i,G:window.__game});else if(s.helpSeen()||m.show("help"),i.has("level")){let M=Math.max(1,Math.min(32,Number(i.get("level"))||1));x(le[M-1],{seed:2024})}else i.has("practice")?x(oi[Math.max(0,Math.min(3,Number(i.get("practice"))||0))]):i.has("screen")&&["map","hangar","home","help","settings","practice"].includes(i.get("screen"))&&m.show(i.get("screen"))}try{Q0()}catch(i){j0(i)}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
