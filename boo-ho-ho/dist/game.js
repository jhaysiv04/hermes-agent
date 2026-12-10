var nd=0,qh=1,id=2;var rf=1,eh=2,ui=3,Zn=0,Fe=1,Ne=2,Yn=0,Vs=1,Ee=2,Yh=3,Zh=4,nh=5,di=100,sd=101,rd=102,od=103,ad=104,ld=200,ih=201,cd=202,hd=203,Il=204,Rr=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,xd=212,yd=213,vd=214,Ll=0,Dl=1,Ul=2,qs=3,Nl=4,Fl=5,Cr=6,Bl=7,sh=0,_d=1,Md=2,Bi=0,rh=1,oh=2,ah=3,lh=4,bd=5,ch=6,Gr=7;var of=300,Ys=301,Zs=302,Ol=303,Hl=304,pa=306,kl=1e3,as=1001,zl=1002,vn=1003,Sd=1004;var Kr=1005;var Xn=1006,$a=1007;var ls=1008;var xi=1009,af=1010,lf=1011,Pr=1012,hh=1013,cs=1014,qn=1015,_n=1016,uh=1017,fh=1018,$s=1020,cf=35902,hf=1021,uf=1022,Bn=1023,ff=1024,df=1025,Gs=1026,Js=1027,dh=1028,ph=1029,pf=1030,mh=1031;var gh=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Vl=35840,Gl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,$l=37808,Jl=37809,Kl=37810,Ql=37811,jl=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,Do=36492,cc=36494,hc=36495,mf=36283,uc=36284,fc=36285,dc=36286;var Uo=2300,pc=2301,Ja=2302,$h=2400,Jh=2401,Kh=2402;var wd=3200,Ed=3201;var xh=0,Td=1,Ni="",fn="srgb",er="srgb-linear",ma="linear",fe="srgb";var Ms=7680;var Qh=519,Ad=512,Rd=513,Cd=514,gf=515,Pd=516,Id=517,Ld=518,Dd=519,mc=35044,xf=35048;var jh="300 es",pi=2e3,No=2001,Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,gc=180/Math.PI;function mi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Ye(s,t,e){return Math.max(t,Math.min(e,s))}function Ud(s,t){return(s%t+t)%t}function Qa(s,t,e){return(1-e)*s+e*t}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var st=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],_=i[1],v=i[4],y=i[7],C=i[2],T=i[5],I=i[8];return r[0]=o*x+a*_+l*C,r[3]=o*m+a*v+l*T,r[6]=o*p+a*y+l*I,r[1]=c*x+h*_+u*C,r[4]=c*m+h*v+u*T,r[7]=c*p+h*y+u*I,r[2]=f*x+d*_+g*C,r[5]=f*m+d*v+g*T,r[8]=f*p+d*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ja.makeScale(t,e)),this}rotate(t){return this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ja=new Zt;function yf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){let s=Fo("canvas");return s.style.display="block",s}var tu={};function Sr(s){s in tu||(tu[s]=!0,console.warn(s))}function Fd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bd(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Od(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?ma:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],iu=[.3127,.329],su=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[er]:{primaries:eu,whitePoint:iu,transfer:ma,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:eu,whitePoint:iu,transfer:fe,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var bs,xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=Fo("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hd=0,Bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(tl(i[o].image)):r.push(tl(i[o]))}else r=tl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function tl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,dn=class s extends Hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=as,i=as,r=Xn,o=ls,a=Bn,l=xi,c=s.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=mi(),this.name="",this.source=new Bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kl:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kl:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=of;dn.DEFAULT_ANISOTROPY=1;var xe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,C=(p+1)/2,T=(h+f)/4,I=(u+x)/4,P=(g+m)/4;return v>y&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=I/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=P/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=I/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Bo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oo=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,p*_);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}let y=a*_;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new R,ou=new Re,yi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),Ss.subVectors(t.a,dr),ws.subVectors(t.b,dr),Es.subVectors(t.c,dr),Ci.subVectors(ws,Ss),Pi.subVectors(Es,ws),ji.subVectors(Ss,Es);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-ji.z,ji.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,ji.z,0,-ji.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-ji.y,ji.x,0];return!nl(e,Ss,ws,Es,jr)||(e=[1,0,0,0,1,0,0,0,1],!nl(e,Ss,ws,Es,jr))?!1:(to.crossVectors(Ci,Pi),e=[to.x,to.y,to.z],nl(e,Ss,ws,Es,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new R,new R,new R,new R,new R,new R,new R,new R],Un=new R,Qr=new yi,Ss=new R,ws=new R,Es=new R,Ci=new R,Pi=new R,ji=new R,dr=new R,jr=new R,to=new R,ts=new R;function nl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zd=new yi,pr=new R,il=new R,ki=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(il)),this.expandByPoint(pr.copy(t.center).sub(il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new R,sl=new R,eo=new R,Ii=new R,rl=new R,no=new R,ol=new R,Ho=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sl.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=Ii.dot(this.direction),l=-Ii.dot(eo),c=Ii.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sl).addScaledVector(eo,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){rl.subVectors(e,t),no.subVectors(n,t),ol.crossVectors(rl,no);let o=this.direction.dot(ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let l=a*this.direction.dot(no.crossVectors(Ii,no));if(l<0)return null;let c=a*this.direction.dot(rl.cross(Ii));if(c<0||l+c>o)return null;let h=-a*Ii.dot(ol);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Gd)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),io.crossVectors(xn,Li),i[0]=Li.x,i[4]=io.x,i[8]=xn.x,i[1]=Li.y,i[5]=io.y,i[9]=xn.y,i[2]=Li.z,i[6]=io.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],v=n[7],y=n[11],C=n[15],T=i[0],I=i[4],P=i[8],S=i[12],M=i[1],L=i[5],z=i[9],D=i[13],O=i[2],Z=i[6],U=i[10],j=i[14],q=i[3],ct=i[7],gt=i[11],Et=i[15];return r[0]=o*T+a*M+l*O+c*q,r[4]=o*I+a*L+l*Z+c*ct,r[8]=o*P+a*z+l*U+c*gt,r[12]=o*S+a*D+l*j+c*Et,r[1]=h*T+u*M+f*O+d*q,r[5]=h*I+u*L+f*Z+d*ct,r[9]=h*P+u*z+f*U+d*gt,r[13]=h*S+u*D+f*j+d*Et,r[2]=g*T+x*M+m*O+p*q,r[6]=g*I+x*L+m*Z+p*ct,r[10]=g*P+x*z+m*U+p*gt,r[14]=g*S+x*D+m*j+p*Et,r[3]=_*T+v*M+y*O+C*q,r[7]=_*I+v*L+y*Z+C*ct,r[11]=_*P+v*z+y*U+C*gt,r[15]=_*S+v*D+y*j+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=e*_+n*v+i*y+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=_*I,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*I,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*I,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*I,t[4]=v*I,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*I,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*I,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*I,t[8]=y*I,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*I,t[12]=C*I,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*I,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*I,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,_=l*c,v=l*h,y=l*u,C=n.x,T=n.y,I=n.z;return i[0]=(1-(x+p))*C,i[1]=(d+y)*C,i[2]=(g-v)*C,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+p))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+v)*I,i[9]=(m-_)*I,i[10]=(1-(f+x))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ts.set(i[0],i[1],i[2]).length(),o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);let c=1/r,h=1/o,u=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=pi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===pi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===No)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=pi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h,g,x;if(a===pi)g=(o+r)*u,x=-2*u;else if(a===No)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new R,Nn=new ie,Vd=new R(0,0,0),Gd=new R(1,1,1),Li=new R,io=new R,xn=new R,au=new ie,lu=new Re,On=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,cu=new R,As=new Re,li=new ie,so=new R,mr=new R,Xd=new R,qd=new Re,hu=new R(1,0,0),uu=new R(0,1,0),fu=new R(0,0,1),du={type:"added"},Yd={type:"removed"},Rs={type:"childadded",child:null},al={type:"childremoved",child:null},Be=class s extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new On,n=new Re,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(mr,so,this.up):li.lookAt(so,mr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),As.setFromRotationMatrix(li),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),al.child=t,this.dispatchEvent(al),al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Be.DEFAULT_UP=new R(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new R,ci=new R,ll=new R,hi=new R,Cs=new R,Ps=new R,pu=new R,cl=new R,hl=new R,ul=new R,fl=new xe,dl=new xe,pl=new xe,Fi=class s{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fn.subVectors(t,e),i.cross(Fn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Fn.subVectors(i,e),ci.subVectors(n,e),ll.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ci),l=Fn.dot(ll),c=ci.dot(ci),h=ci.dot(ll),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return fl.setScalar(0),dl.setScalar(0),pl.setScalar(0),fl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(fl,r.x),o.addScaledVector(dl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(t,e,n,i){return Fn.subVectors(n,e),ci.subVectors(t,e),Fn.cross(ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Fn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Cs.subVectors(i,n),Ps.subVectors(r,n),cl.subVectors(t,n);let l=Cs.dot(cl),c=Ps.dot(cl);if(l<=0&&c<=0)return e.copy(n);hl.subVectors(t,i);let h=Cs.dot(hl),u=Ps.dot(hl);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);ul.subVectors(t,r);let d=Cs.dot(ul),g=Ps.dot(ul);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ps,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(pu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},ro={h:0,s:0,l:0};function ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Q=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Ud(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ml(o,r,t+1/3),this.g=ml(o,r,t),this.b=ml(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return te.fromWorkingColorSpace(je.copy(this),t),Math.round(Ye(je.r*255,0,255))*65536+Math.round(Ye(je.g*255,0,255))*256+Math.round(Ye(je.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(je.copy(this),e);let n=je.r,i=je.g,r=je.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=fn){te.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,i=je.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(ro);let n=Qa(Di.h,ro.h,e),i=Qa(Di.s,ro.s,e),r=Qa(Di.l,ro.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Q;Q.NAMES=vf;var Zd=0,$n=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=mi(),this.name="",this.blending=Vs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Rr,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},jt=class extends $n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new R,oo=new st,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}};var zo=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vo=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},$d=0,En=new ie,gl=new Be,Is=new R,yn=new yi,gr=new yi,Ge=new R,de=class s extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?Vo:zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,gr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,gr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(gr.min),yn.expandByPoint(gr.max))}yn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(t,c),Ge.add(Is)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;let c=new R,h=new R,u=new R,f=new st,d=new st,g=new st,x=new R,m=new R;function p(P,S,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(x),a[S].add(x),a[M].add(x),l[P].add(m),l[S].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,S=_.length;P<S;++P){let M=_[P],L=M.start,z=M.count;for(let D=L,O=L+z;D<O;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new R,y=new R,C=new R,T=new R;function I(P){C.fromBufferAttribute(i,P),T.copy(C);let S=a[P];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),y.crossVectors(T,S);let L=y.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,S=_.length;P<S;++P){let M=_[P],L=M.start,z=M.count;for(let D=L,O=L+z;D<O;D+=3)I(t.getX(D+0)),I(t.getX(D+1)),I(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new ie,es=new Ho,ao=new ki,gu=new R,lo=new R,co=new R,ho=new R,xl=new R,uo=new R,xu=new R,fo=new R,wt=class extends Be{constructor(t=new de,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xl.fromBufferAttribute(u,t),o?uo.addScaledVector(xl,h):uo.addScaledVector(xl.sub(e),h))}e.add(uo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ao.containsPoint(es.origin)===!1&&(es.intersectSphere(ao,gu)===null||es.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),es.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,C=v;y<C;y+=3){let T=a.getX(y),I=a.getX(y+1),P=a.getX(y+2);i=po(this,p,t,n,c,h,u,T,I,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);i=po(this,o,t,n,c,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,C=v;y<C;y+=3){let T=y,I=y+1,P=y+2;i=po(this,p,t,n,c,h,u,T,I,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let _=m,v=m+1,y=m+2;i=po(this,o,t,n,c,h,u,_,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Jd(s,t,e,n,i,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Zn,a),l===null)return null;fo.copy(a),fo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:s}}function po(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,lo),s.getVertexPosition(l,co),s.getVertexPosition(c,ho);let h=Jd(s,t,e,n,lo,co,ho,xu);if(h){let u=new R;Fi.getBarycoord(xu,lo,co,ho,u),i&&(h.uv=Fi.getInterpolatedAttribute(i,a,l,c,u,new st)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,a,l,c,u,new st)),o&&(h.normal=Fi.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Fi.getNormal(lo,co,ho,f.normal),h.face=f,h.barycoord=u}return h}var Ft=class s extends de{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function g(x,m,p,_,v,y,C,T,I,P,S){let M=y/I,L=C/P,z=y/2,D=C/2,O=T/2,Z=I+1,U=P+1,j=0,q=0,ct=new R;for(let gt=0;gt<U;gt++){let Et=gt*L-D;for(let Vt=0;Vt<Z;Vt++){let re=Vt*M-z;ct[x]=re*_,ct[m]=Et*v,ct[p]=O,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=T>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Vt/I),u.push(1-gt/P),j+=1}}for(let gt=0;gt<P;gt++)for(let Et=0;Et<I;Et++){let Vt=f+Et+Z*gt,re=f+Et+Z*(gt+1),nt=f+(Et+1)+Z*(gt+1),ht=f+(Et+1)+Z*gt;l.push(Vt,re,ht),l.push(re,nt,ht),q+=6}a.addGroup(d,q,S),d+=q,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function sn(s){let t={};for(let e=0;e<s.length;e++){let n=Ks(s[e]);for(let i in n)t[i]=n[i]}return t}function Kd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _f(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Vi={clone:Ks,merge:sn},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends $n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Go=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new R,yu=new st,vu=new st,tn=class extends Go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,yu,vu),e.subVectors(vu,yu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ds=1,_c=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(Ls,Ds,t,e);i.layers=this.layers,this.add(i);let r=new tn(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let o=new tn(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let a=new tn(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let l=new tn(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new tn(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wo=class extends dn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mc=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Wo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ft(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Yn});r.uniforms.tEquirect.value=e;let o=new wt(i,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=Xn),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},yl=new R,tp=new R,ep=new Zt,fi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yl.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ep.getNormalMatrix(t),i=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new ki,mo=new R,Ir=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,o=new fi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+o,f+h,m+g,y+_).normalize(),n[3].setComponents(l-o,f-h,m-g,y-_).normalize(),n[4].setComponents(l-a,f-u,m-x,y-v).normalize(),e===pi)n[5].setComponents(l+a,f+u,m+x,y+v).normalize();else if(e===No)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mo.x=i.normal.x>0?t.max.x:t.min.x,mo.y=i.normal.y>0?t.max.y:t.min.y,mo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function np(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var en=class s extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<c;v++){let y=v*u-r;g.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),C=_+1+c*(p+1),T=_+1+c*p;d.push(v,y,T),d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`struct PhysicalMaterial {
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:bp,color_pars_fragment:Sp,color_pars_vertex:wp,color_vertex:Ep,common:Tp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Bp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Hp,fog_vertex:kp,fog_pars_vertex:zp,fog_fragment:Vp,fog_pars_fragment:Gp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Qp,lights_phong_pars_fragment:jp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:_m,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Pm,packing:Im,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Hm,shadowmap_vertex:km,shadowmask_pars_fragment:zm,skinbase_vertex:Vm,skinning_pars_vertex:Gm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:$m,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:Qm,uv_pars_vertex:jm,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:x0,meshlambert_vert:y0,meshlambert_frag:v0,meshmatcap_vert:_0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:I0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},xt={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gn={basic:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:sn([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:sn([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:sn([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:sn([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:sn([xt.lights,xt.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Gn.physical={uniforms:sn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var go={r:0,b:0,g:0},is=new On,F0=new ie;function B0(s,t,e,n,i,r,o){let a=new Q(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,y=g(_);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===pa)?(h===void 0&&(h=new wt(new Ft(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Ks(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(is)),h.material.toneMapped=te.getTransfer(y.colorSpace)!==fe,(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new wt(new en(2,2),new pe({name:"BackgroundMaterial",uniforms:Ks(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(y.colorSpace)!==fe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(go,_f(s)),n.buffers.color.setClear(go.r,go.g,go.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m}}function O0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,L,z,D,O){let Z=!1,U=u(D,z,L);r!==U&&(r=U,c(r.object)),Z=d(M,D,z,O),Z&&g(M,D,z,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(M,L,z,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,L,z){let D=z.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let Z=O[L.id];Z===void 0&&(Z={},O[L.id]=Z);let U=Z[D];return U===void 0&&(U=f(l()),Z[D]=U),U}function f(M){let L=[],z=[],D=[];for(let O=0;O<e;O++)L[O]=0,z[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,L,z,D){let O=r.attributes,Z=L.attributes,U=0,j=z.getAttributes();for(let q in j)if(j[q].location>=0){let gt=O[q],Et=Z[q];if(Et===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),gt===void 0||gt.attribute!==Et||Et&&gt.data!==Et.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(M,L,z,D){let O={},Z=L.attributes,U=0,j=z.getAttributes();for(let q in j)if(j[q].location>=0){let gt=Z[q];gt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor));let Et={};Et.attribute=gt,gt&&gt.data&&(Et.data=gt.data),O[q]=Et,U++}r.attributes=O,r.attributesNum=U,r.index=D}function x(){let M=r.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let z=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;z[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),O[M]!==L&&(s.vertexAttribDivisor(M,L),O[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let z=0,D=L.length;z<D;z++)L[z]!==M[z]&&(s.disableVertexAttribArray(z),L[z]=0)}function v(M,L,z,D,O,Z,U){U===!0?s.vertexAttribIPointer(M,L,z,O,Z):s.vertexAttribPointer(M,L,z,D,O,Z)}function y(M,L,z,D){x();let O=D.attributes,Z=z.getAttributes(),U=L.defaultAttributeValues;for(let j in Z){let q=Z[j];if(q.location>=0){let ct=O[j];if(ct===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let gt=ct.normalized,Et=ct.itemSize,Vt=t.get(ct);if(Vt===void 0)continue;let re=Vt.buffer,nt=Vt.type,ht=Vt.bytesPerElement,_t=nt===s.INT||nt===s.UNSIGNED_INT||ct.gpuType===hh;if(ct.isInterleavedBufferAttribute){let ut=ct.data,Ct=ut.stride,Ot=ct.offset;if(ut.isInstancedInterleavedBuffer){for(let V=0;V<q.locationSize;V++)p(q.location+V,ut.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let V=0;V<q.locationSize;V++)m(q.location+V);s.bindBuffer(s.ARRAY_BUFFER,re);for(let V=0;V<q.locationSize;V++)v(q.location+V,Et/q.locationSize,nt,gt,Ct*ht,(Ot+Et/q.locationSize*V)*ht,_t)}else{if(ct.isInstancedBufferAttribute){for(let ut=0;ut<q.locationSize;ut++)p(q.location+ut,ct.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<q.locationSize;ut++)m(q.location+ut);s.bindBuffer(s.ARRAY_BUFFER,re);for(let ut=0;ut<q.locationSize;ut++)v(q.location+ut,Et/q.locationSize,nt,gt,Et*ht,Et/q.locationSize*ut*ht,_t)}}else if(U!==void 0){let gt=U[j];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(q.location,gt);break;case 3:s.vertexAttrib3fv(q.location,gt);break;case 4:s.vertexAttrib4fv(q.location,gt);break;default:s.vertexAttrib1fv(q.location,gt)}}}}_()}function C(){P();for(let M in n){let L=n[M];for(let z in L){let D=L[z];for(let O in D)h(D[O].object),delete D[O];delete L[z]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let z in L){let D=L[z];for(let O in D)h(D[O].object),delete D[O];delete L[z]}delete n[M.id]}function I(M){for(let L in n){let z=n[L];if(z[M.id]===void 0)continue;let D=z[M.id];for(let O in D)h(D[O].object),delete D[O];delete z[M.id]}}function P(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function H0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function k0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Bn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==xi&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==qn&&!P)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:T}}function z0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new fi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,v=_*4,y=p.clippingState||null;l.value=y,y=h(g,f,v,d);for(let C=0;C!==v;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function V0(s){let t=new WeakMap;function e(o,a){return a===Ol?o.mapping=Ys:a===Hl&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ol||a===Hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qs=class extends Go{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,_u=[.125,.215,.35,.446,.526,.582],os=20,vl=new Qs,Mu=new Q,_l=null,Ml=0,bl=0,Sl=!1,rs=(1+Math.sqrt(5))/2,Us=1/rs,bu=[new R(-rs,Us,0),new R(rs,Us,0),new R(-Us,0,rs),new R(Us,0,rs),new R(0,rs,-Us),new R(0,rs,Us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,Ml,bl),this._renderer.xr.enabled=Sl,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),Sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:_n,format:Bn,colorSpace:er,depthBuffer:!1},i=Su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=W0(r,t,e)}return i}_compileMaterial(t){let e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,vl)}_sceneToCubeUV(t,e,n,i){let a=new tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Mu),h.toneMapping=Bi,h.autoClear=!1;let d=new jt({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new wt(new Ft,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Mu),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;xo(i,_*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ys||t.mapping===Zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(i-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new wt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],_=0;for(let I=0;I<os;++I){let P=I/x,S=Math.exp(-P*P/2);p.push(S),I===0?_+=S:I<m&&(_+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[i],C=3*y*(i>v-ks?i-v+ks:0),T=4*(this._cubeSize-y);xo(e,C,T,3*y,2*y),l.setRenderTarget(e),l.render(u,vl)}};function G0(s){let t=[],e=[],n=[],i=s,r=s-ks+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ks?l=_u[o-s+ks-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,P=T>2?0:-1,S=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];_.set(S,x*g*T),v.set(f,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let C=new de;C.setAttribute("position",new ye(_,x)),C.setAttribute("uv",new ye(v,m)),C.setAttribute("faceIndex",new ye(y,p)),t.push(C),i>ks&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Su(s,t,e){let n=new Ze(s,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function W0(s,t,e){let n=new Float32Array(os),i=new R(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function wu(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Eu(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function X0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ol||l===Hl,h=l===Ys||l===Zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xo(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Xo(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Y0(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let C=_[v+0],T=_[v+1],I=_[v+2];f.push(C,T,T,I,I,C)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let C=v+0,T=v+1,I=v+2;f.push(C,T,T,I,I,C)}}else return;let m=new(yf(f)?Vo:zo)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Z0(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function J0(s,t,e){let n=new WeakMap,i=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*C*4*u),I=new Oo(T,y,C,u);I.type=qn,I.needsUpdate=!0;let P=v*4;for(let M=0;M<u;M++){let L=m[M],z=p[M],D=_[M],O=y*C*4*M;for(let Z=0;Z<L.count;Z++){let U=Z*P;d===!0&&(i.fromBufferAttribute(L,Z),T[O+U+0]=i.x,T[O+U+1]=i.y,T[O+U+2]=i.z,T[O+U+3]=0),g===!0&&(i.fromBufferAttribute(z,Z),T[O+U+4]=i.x,T[O+U+5]=i.y,T[O+U+6]=i.z,T[O+U+7]=0),x===!0&&(i.fromBufferAttribute(D,Z),T[O+U+8]=i.x,T[O+U+9]=i.y,T[O+U+10]=i.z,T[O+U+11]=D.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new st(y,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function K0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qo=class extends dn{constructor(t,e,n,i,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=cs),n===void 0&&h===Js&&(n=$s),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bf=new dn,Tu=new qo(1,1),Sf=new Oo,wf=new vc,Ef=new Wo,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function nr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Au[i];if(r===void 0&&(r=new Float32Array(i),Au[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ga(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Iu.set(n),s.uniformMatrix2fv(this.addr,!1,Iu),He(e,n)}}function ig(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Pu.set(n),s.uniformMatrix3fv(this.addr,!1,Pu),He(e,n)}}function sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),He(e,n)}}function rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function cg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tu.compareFunction=gf,r=Tu):r=bf,e.setTexture2D(t||r,i)}function pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wf,i)}function mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ef,i)}function gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sf,i)}function xg(s){switch(s){case 5126:return Q0;case 35664:return j0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function yg(s,t){s.uniform1fv(this.addr,t)}function vg(s,t){let e=nr(t,this.size,2);s.uniform2fv(this.addr,e)}function _g(s,t){let e=nr(t,this.size,3);s.uniform3fv(this.addr,e)}function Mg(s,t){let e=nr(t,this.size,4);s.uniform4fv(this.addr,e)}function bg(s,t){let e=nr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sg(s,t){let e=nr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wg(s,t){let e=nr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Eg(s,t){s.uniform1iv(this.addr,t)}function Tg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function Rg(s,t){s.uniform4iv(this.addr,t)}function Cg(s,t){s.uniform1uiv(this.addr,t)}function Pg(s,t){s.uniform2uiv(this.addr,t)}function Ig(s,t){s.uniform3uiv(this.addr,t)}function Lg(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||bf,r[o])}function Ug(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||wf,r[o])}function Ng(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ef,r[o])}function Fg(s,t,e){let n=this.cache,i=t.length,r=ga(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Sf,r[o])}function Bg(s){switch(s){case 5126:return yg;case 35664:return vg;case 35665:return _g;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Ig;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function Og(s,t,e){let n=s.name,i=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),o=wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Lu(e,c===void 0?new bc(a,s,t):new Sc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new wc(a),Lu(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Og(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Du(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Hg=37297,kg=0;function zg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uu=new Zt;function Vg(s){te._getMatrix(Uu,te.workingColorSpace,s);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case ma:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+zg(s.getShaderSource(t),o)}else return i}function Gg(s,t){let e=Vg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wg(s,t){let e;switch(t){case rh:e="Linear";break;case oh:e="Reinhard";break;case ah:e="Cineon";break;case lh:e="ACESFilmic";break;case ch:e="AgX";break;case Gr:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yo=new R;function Xg(){te.getLuminanceCoefficients(yo);let s=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Yg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function wr(s){return s!==""}function Fu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(s){return s.replace($g,Kg)}var Jg=new Map;function Kg(s,t){let e=Kt[t];if(e===void 0){let n=Jg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(s){return s.replace(Qg,jg)}function jg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function tx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function ex(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function ix(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function sx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tx(e),c=ex(e),h=nx(e),u=ix(e),f=sx(e),d=qg(e),g=Yg(r),x=i.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),o=Ec(o),o=Fu(o,e),o=Bu(o,e),a=Ec(a),a=Fu(a,e),a=Bu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+m+o,y=_+p+a,C=Du(i,i.VERTEX_SHADER,v),T=Du(i,i.FRAGMENT_SHADER,y);i.attachShader(x,C),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(L){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(C).trim(),O=i.getShaderInfoLog(T).trim(),Z=!0,U=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,T);else{let j=Nu(i,C,"vertex"),q=Nu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+j+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(D===""||O==="")&&(U=!1);U&&(L.diagnostics={runnable:Z,programLog:z,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(C),i.deleteShader(T),P=new Xs(i,x),S=Zg(i,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Hg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var ox=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=ox++,this.code=t,this.usedTimes=0}};function ax(s,t,e,n,i,r,o){let a=new ko,l=new Tc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,L,z,D){let O=z.fog,Z=D.geometry,U=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),q=j&&j.mapping===pa?j.image.height:null,ct=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=gt!==void 0?gt.length:0,Vt=0;Z.morphAttributes.position!==void 0&&(Vt=1),Z.morphAttributes.normal!==void 0&&(Vt=2),Z.morphAttributes.color!==void 0&&(Vt=3);let re,nt,ht,_t;if(ct){let me=Gn[ct];re=me.vertexShader,nt=me.fragmentShader}else re=S.vertexShader,nt=S.fragmentShader,l.update(S),ht=l.getVertexShaderID(S),_t=l.getFragmentShaderID(S);let ut=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,V=D.isBatchedMesh===!0,ot=!!S.map,H=!!S.matcap,Y=!!j,A=!!S.aoMap,it=!!S.lightMap,$=!!S.bumpMap,at=!!S.normalMap,lt=!!S.displacementMap,Pt=!!S.emissiveMap,pt=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,k=S.clearcoat>0,G=S.dispersion>0,tt=S.iridescence>0,J=S.sheen>0,Tt=S.transmission>0,mt=b&&!!S.anisotropyMap,yt=k&&!!S.clearcoatMap,Qt=k&&!!S.clearcoatNormalMap,ft=k&&!!S.clearcoatRoughnessMap,At=tt&&!!S.iridescenceMap,zt=tt&&!!S.iridescenceThicknessMap,Wt=J&&!!S.sheenColorMap,Rt=J&&!!S.sheenRoughnessMap,ee=!!S.specularMap,Jt=!!S.specularColorMap,ve=!!S.specularIntensityMap,N=Tt&&!!S.transmissionMap,vt=Tt&&!!S.thicknessMap,K=!!S.gradientMap,rt=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,qt=!!S.extensions,Ie=Bi;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ie=s.toneMapping);let Ke={shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:re,fragmentShader:nt,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:V,batchingColor:V&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:er,alphaToCoverage:!!S.alphaToCoverage,map:ot,matcap:H,envMap:Y,envMapMode:Y&&j.mapping,envMapCubeUVHeight:q,aoMap:A,lightMap:it,bumpMap:$,normalMap:at,displacementMap:f&&lt,emissiveMap:Pt,normalMapObjectSpace:at&&S.normalMapType===Td,normalMapTangentSpace:at&&S.normalMapType===xh,metalnessMap:pt,roughnessMap:E,anisotropy:b,anisotropyMap:mt,clearcoat:k,clearcoatMap:yt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ft,dispersion:G,iridescence:tt,iridescenceMap:At,iridescenceThicknessMap:zt,sheen:J,sheenColorMap:Wt,sheenRoughnessMap:Rt,specularMap:ee,specularColorMap:Jt,specularIntensityMap:ve,transmission:Tt,transmissionMap:N,thicknessMap:vt,gradientMap:K,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:ot&&x(S.map.channel),aoMapUv:A&&x(S.aoMap.channel),lightMapUv:it&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:at&&x(S.normalMap.channel),displacementMapUv:lt&&x(S.displacementMap.channel),emissiveMapUv:Pt&&x(S.emissiveMap.channel),metalnessMapUv:pt&&x(S.metalnessMap.channel),roughnessMapUv:E&&x(S.roughnessMap.channel),anisotropyMapUv:mt&&x(S.anisotropyMap.channel),clearcoatMapUv:yt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(S.sheenRoughnessMap.channel),specularMapUv:ee&&x(S.specularMap.channel),specularColorMapUv:Jt&&x(S.specularColorMap.channel),specularIntensityMapUv:ve&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Z.attributes.uv&&(ot||rt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:D.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ot&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:Pt&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],L;if(M){let z=Gn[M];L=Vi.clone(z.uniforms)}else L=S.uniforms;return L}function C(S,M){let L;for(let z=0,D=h.length;z<D;z++){let O=h[z];if(O.cacheKey===M){L=O,++L.usedTimes;break}}return L===void 0&&(L=new rx(s,M,S,r),h.push(L)),L}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:P}}function lx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||cx),n.length>1&&n.sort(f||ku),i.length>1&&i.sort(f||ku)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function hx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new zu,s.set(n,[o])):i>=r.length?(o=new zu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Q};break;case"SpotLight":e={position:new R,direction:new R,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dx=0;function px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mx(s){let t=new ux,e=fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,r=new ie,o=new ie;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,_=0,v=0,y=0,C=0,T=0,I=0;c.sort(px);for(let S=0,M=c.length;S<M;S++){let L=c[S],z=L.color,D=L.intensity,O=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*D,u+=z.g*D,f+=z.b*D;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],D);I++}else if(L.isDirectionalLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=U,d++}else if(L.isSpotLight){let U=t.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(z).multiplyScalar(D),U.distance=O,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[x]=U;let j=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,j.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=j.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Z,y++}x++}else if(L.isRectAreaLight){let U=t.get(L);U.color.copy(z).multiplyScalar(D),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=U,m++}else if(L.isPointLight){let U=t.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){let j=L.shadow,q=e.get(L);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=U,g++}else if(L.isHemisphereLight){let U=t.get(L);U.skyColor.copy(L.color).multiplyScalar(D),U.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=I,n.version=dx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Vu(s){let t=new mx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Vu(s),t.set(i,[a])):r>=o.length?(a=new Vu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rc=class extends $n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends $n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function vx(s,t,e){let n=new Ir,i=new st,r=new st,o=new xe,a=new Rc({depthPacking:Ed}),l=new Cc,c={},h=e.maxTextureSize,u={[Zn]:Fe,[Fe]:Zn,[Ne]:Ne},f=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:xx,fragmentShader:yx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let p=this.type;this.render=function(T,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Yn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=p!==ui&&this.type===ui,O=p===ui&&this.type!==ui;for(let Z=0,U=T.length;Z<U;Z++){let j=T[Z],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ct=q.getFrameExtents();if(i.multiply(ct),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ct.x),i.x=r.x*ct.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ct.y),i.y=r.y*ct.y,q.mapSize.y=r.y)),q.map===null||D===!0||O===!0){let Et=this.type!==ui?{minFilter:vn,magFilter:vn}:{};q.map!==null&&q.map.dispose(),q.map=new Ze(i.x,i.y,Et),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let gt=q.getViewportCount();for(let Et=0;Et<gt;Et++){let Vt=q.getViewport(Et);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),z.viewport(o),q.updateMatrices(j,Et),n=q.getFrustum(),y(I,P,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===ui&&_(q,P),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,L)};function _(T,I){let P=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ze(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(I,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(I,null,P,d,x,null)}function v(T,I,P,S){let M=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?l:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let z=M.uuid,D=I.uuid,O=c[z];O===void 0&&(O={},c[z]=O);let Z=O[D];Z===void 0&&(Z=M.clone(),O[D]=Z,I.addEventListener("dispose",C)),M=Z}if(M.visible=I.visible,M.wireframe=I.wireframe,S===ui?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=s.properties.get(M);z.light=P}return M}function y(T,I,P,S,M){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let D=t.update(T),O=T.material;if(Array.isArray(O)){let Z=D.groups;for(let U=0,j=Z.length;U<j;U++){let q=Z[U],ct=O[q.materialIndex];if(ct&&ct.visible){let gt=v(T,ct,S,M);T.onBeforeShadow(s,T,I,P,D,gt,q),s.renderBufferDirect(P,null,D,gt,T,q),T.onAfterShadow(s,T,I,P,D,gt,q)}}}else if(O.visible){let Z=v(T,O,S,M);T.onBeforeShadow(s,T,I,P,D,Z,null),s.renderBufferDirect(P,null,D,Z,T,null),T.onAfterShadow(s,T,I,P,D,Z,null)}}let z=T.children;for(let D=0,O=z.length;D<O;D++)y(z[D],I,P,S,M)}function C(T){T.target.removeEventListener("dispose",C);for(let P in c){let S=c[P],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var _x={[Ll]:Dl,[Ul]:Cr,[Nl]:Bl,[qs]:Fl,[Dl]:Ll,[Cr]:Ul,[Bl]:Nl,[Fl]:qs};function Mx(s,t){function e(){let N=!1,vt=new xe,K=null,rt=new xe(0,0,0,0);return{setMask:function(St){K!==St&&!N&&(s.colorMask(St,St,St,St),K=St)},setLocked:function(St){N=St},setClear:function(St,Mt,qt,Ie,Ke){Ke===!0&&(St*=Ie,Mt*=Ie,qt*=Ie),vt.set(St,Mt,qt,Ie),rt.equals(vt)===!1&&(s.clearColor(St,Mt,qt,Ie),rt.copy(vt))},reset:function(){N=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,K=null,rt=null,St=null;return{setReversed:function(Mt){if(vt!==Mt){let qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=St;St=null,this.setClear(Ie)}vt=Mt},getReversed:function(){return vt},setTest:function(Mt){Mt?ut(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(Mt){K!==Mt&&!N&&(s.depthMask(Mt),K=Mt)},setFunc:function(Mt){if(vt&&(Mt=_x[Mt]),rt!==Mt){switch(Mt){case Ll:s.depthFunc(s.NEVER);break;case Dl:s.depthFunc(s.ALWAYS);break;case Ul:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case Nl:s.depthFunc(s.EQUAL);break;case Fl:s.depthFunc(s.GEQUAL);break;case Cr:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){St!==Mt&&(vt&&(Mt=1-Mt),s.clearDepth(Mt),St=Mt)},reset:function(){N=!1,K=null,rt=null,St=null,vt=!1}}}function i(){let N=!1,vt=null,K=null,rt=null,St=null,Mt=null,qt=null,Ie=null,Ke=null;return{setTest:function(me){N||(me?ut(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(me){vt!==me&&!N&&(s.stencilMask(me),vt=me)},setFunc:function(me,Ln,si){(K!==me||rt!==Ln||St!==si)&&(s.stencilFunc(me,Ln,si),K=me,rt=Ln,St=si)},setOp:function(me,Ln,si){(Mt!==me||qt!==Ln||Ie!==si)&&(s.stencilOp(me,Ln,si),Mt=me,qt=Ln,Ie=si)},setLocked:function(me){N=me},setClear:function(me){Ke!==me&&(s.clearStencil(me),Ke=me)},reset:function(){N=!1,vt=null,K=null,rt=null,St=null,Mt=null,qt=null,Ie=null,Ke=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,C=null,T=null,I=new Q(0,0,0),P=0,S=!1,M=null,L=null,z=null,D=null,O=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=j>=2);let ct=null,gt={},Et=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),re=new xe().fromArray(Et),nt=new xe().fromArray(Vt);function ht(N,vt,K,rt){let St=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(N,Mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<K;qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(vt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Mt}let _t={};_t[s.TEXTURE_2D]=ht(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=ht(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=ht(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=ht(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(qs),$(!1),at(qh),ut(s.CULL_FACE),A(Yn);function ut(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ct(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ot(N,vt){return u[N]!==vt?(s.bindFramebuffer(N,vt),u[N]=vt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=vt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function V(N,vt){let K=d,rt=!1;if(N){K=f.get(vt),K===void 0&&(K=[],f.set(vt,K));let St=N.textures;if(K.length!==St.length||K[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,qt=St.length;Mt<qt;Mt++)K[Mt]=s.COLOR_ATTACHMENT0+Mt;K.length=St.length,rt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,rt=!0);rt&&s.drawBuffers(K)}function ot(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let H={[di]:s.FUNC_ADD,[sd]:s.FUNC_SUBTRACT,[rd]:s.FUNC_REVERSE_SUBTRACT};H[od]=s.MIN,H[ad]=s.MAX;let Y={[ld]:s.ZERO,[ih]:s.ONE,[cd]:s.SRC_COLOR,[Il]:s.SRC_ALPHA,[md]:s.SRC_ALPHA_SATURATE,[dd]:s.DST_COLOR,[ud]:s.DST_ALPHA,[hd]:s.ONE_MINUS_SRC_COLOR,[Rr]:s.ONE_MINUS_SRC_ALPHA,[pd]:s.ONE_MINUS_DST_COLOR,[fd]:s.ONE_MINUS_DST_ALPHA,[gd]:s.CONSTANT_COLOR,[xd]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[vd]:s.ONE_MINUS_CONSTANT_ALPHA};function A(N,vt,K,rt,St,Mt,qt,Ie,Ke,me){if(N===Yn){x===!0&&(Ct(s.BLEND),x=!1);return}if(x===!1&&(ut(s.BLEND),x=!0),N!==nh){if(N!==m||me!==S){if((p!==di||y!==di)&&(s.blendEquation(s.FUNC_ADD),p=di,y=di),me)switch(N){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ee:s.blendFunc(s.ONE,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ee:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,v=null,C=null,T=null,I.set(0,0,0),P=0,m=N,S=me}return}St=St||vt,Mt=Mt||K,qt=qt||rt,(vt!==p||St!==y)&&(s.blendEquationSeparate(H[vt],H[St]),p=vt,y=St),(K!==_||rt!==v||Mt!==C||qt!==T)&&(s.blendFuncSeparate(Y[K],Y[rt],Y[Mt],Y[qt]),_=K,v=rt,C=Mt,T=qt),(Ie.equals(I)===!1||Ke!==P)&&(s.blendColor(Ie.r,Ie.g,Ie.b,Ke),I.copy(Ie),P=Ke),m=N,S=!1}function it(N,vt){N.side===Ne?Ct(s.CULL_FACE):ut(s.CULL_FACE);let K=N.side===Fe;vt&&(K=!K),$(K),N.blending===Vs&&N.transparent===!1?A(Yn):A(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;a.setTest(rt),rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function at(N){N!==nd?(ut(s.CULL_FACE),N!==L&&(N===qh?s.cullFace(s.BACK):N===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),L=N}function lt(N){N!==z&&(U&&s.lineWidth(N),z=N)}function Pt(N,vt,K){N?(ut(s.POLYGON_OFFSET_FILL),(D!==vt||O!==K)&&(s.polygonOffset(vt,K),D=vt,O=K)):Ct(s.POLYGON_OFFSET_FILL)}function pt(N){N?ut(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function E(N){N===void 0&&(N=s.TEXTURE0+Z-1),ct!==N&&(s.activeTexture(N),ct=N)}function b(N,vt,K){K===void 0&&(ct===null?K=s.TEXTURE0+Z-1:K=ct);let rt=gt[K];rt===void 0&&(rt={type:void 0,texture:void 0},gt[K]=rt),(rt.type!==N||rt.texture!==vt)&&(ct!==K&&(s.activeTexture(K),ct=K),s.bindTexture(N,vt||_t[N]),rt.type=N,rt.texture=vt)}function k(){let N=gt[ct];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function G(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){re.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),re.copy(N))}function Rt(N){nt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function ee(N,vt){let K=c.get(vt);K===void 0&&(K=new WeakMap,c.set(vt,K));let rt=K.get(N);rt===void 0&&(rt=s.getUniformBlockIndex(vt,N.name),K.set(N,rt))}function Jt(N,vt){let rt=c.get(vt).get(N);l.get(vt)!==rt&&(s.uniformBlockBinding(vt,rt,N.__bindingPointIndex),l.set(vt,rt))}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,gt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,_=null,v=null,y=null,C=null,T=null,I=new Q(0,0,0),P=0,S=!1,M=null,L=null,z=null,D=null,O=null,re.set(0,0,s.canvas.width,s.canvas.height),nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ct,bindFramebuffer:Ot,drawBuffers:V,useProgram:ot,setBlending:A,setMaterial:it,setFlipSided:$,setCullFace:at,setLineWidth:lt,setPolygonOffset:Pt,setScissorTest:pt,activeTexture:E,bindTexture:b,unbindTexture:k,compressedTexImage2D:G,compressedTexImage3D:tt,texImage2D:At,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:Jt,texStorage2D:Qt,texStorage3D:ft,texSubImage2D:J,texSubImage3D:Tt,compressedTexSubImage2D:mt,compressedTexSubImage3D:yt,scissor:Wt,viewport:Rt,reset:ve}}function Gu(s,t,e,n){let i=bx(n);switch(e){case hf:return s*t;case ff:return s*t;case df:return s*t*2;case dh:return s*t/i.components*i.byteLength;case ph:return s*t/i.components*i.byteLength;case pf:return s*t*2/i.components*i.byteLength;case mh:return s*t*2/i.components*i.byteLength;case uf:return s*t*3/i.components*i.byteLength;case Bn:return s*t*4/i.components*i.byteLength;case gh:return s*t*4/i.components*i.byteLength;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Xl:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case Wl:return Math.max(s,8)*Math.max(t,8)/2;case ql:case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Do:case cc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case mf:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fc:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(s){switch(s){case xi:case af:return{byteLength:1,components:1};case Pr:case lf:case _n:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case cs:case hh:case qn:return{byteLength:4,components:1};case cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Sx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return d?new OffscreenCanvas(E,b):Fo("canvas")}function x(E,b,k){let G=1,tt=pt(E);if((tt.width>k||tt.height>k)&&(G=k/Math.max(tt.width,tt.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor(G*tt.width),Tt=Math.floor(G*tt.height);u===void 0&&(u=g(J,Tt));let mt=b?g(J,Tt):u;return mt.width=J,mt.height=Tt,mt.getContext("2d").drawImage(E,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Tt+")."),mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(E,b,k,G,tt=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=b;if(b===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),b===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),b===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),b===s.RGBA){let Tt=tt?ma:te.getTransfer(G);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=Tt===fe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(E,b){let k;return E?b===null||b===cs||b===$s?k=s.DEPTH24_STENCIL8:b===qn?k=s.DEPTH32F_STENCIL8:b===Pr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cs||b===$s?k=s.DEPTH_COMPONENT24:b===qn?k=s.DEPTH_COMPONENT32F:b===Pr&&(k=s.DEPTH_COMPONENT16),k}function C(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==vn&&E.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function T(E){let b=E.target;b.removeEventListener("dispose",T),P(b),b.isVideoTexture&&h.delete(b)}function I(E){let b=E.target;b.removeEventListener("dispose",I),M(b)}function P(E){let b=n.get(E);if(b.__webglInit===void 0)return;let k=E.source,G=f.get(k);if(G){let tt=G[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(E),Object.keys(G).length===0&&f.delete(k)}n.remove(E)}function S(E){let b=n.get(E);s.deleteTexture(b.__webglTexture);let k=E.source,G=f.get(k);delete G[b.__cacheKey],o.memory.textures--}function M(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let tt=0;tt<b.__webglFramebuffer[G].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[G][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)s.deleteFramebuffer(b.__webglFramebuffer[G]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=E.textures;for(let G=0,tt=k.length;G<tt;G++){let J=n.get(k[G]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[G])}n.remove(E)}let L=0;function z(){L=0}function D(){let E=L;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),L+=1,E}function O(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Z(E,b){let k=n.get(E);if(E.isVideoTexture&&lt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(k,E,b);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function U(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){nt(k,E,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function j(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){nt(k,E,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function q(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){ht(k,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let ct={[kl]:s.REPEAT,[as]:s.CLAMP_TO_EDGE,[zl]:s.MIRRORED_REPEAT},gt={[vn]:s.NEAREST,[Sd]:s.NEAREST_MIPMAP_NEAREST,[Kr]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[ls]:s.LINEAR_MIPMAP_LINEAR},Et={[Ad]:s.NEVER,[Dd]:s.ALWAYS,[Rd]:s.LESS,[gf]:s.LEQUAL,[Cd]:s.EQUAL,[Ld]:s.GEQUAL,[Pd]:s.GREATER,[Id]:s.NOTEQUAL};function Vt(E,b){if(b.type===qn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===$a||b.magFilter===Kr||b.magFilter===ls||b.minFilter===Xn||b.minFilter===$a||b.minFilter===Kr||b.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ct[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ct[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ct[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,gt[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,gt[b.minFilter]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==Kr&&b.minFilter!==ls||b.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",T));let G=b.source,tt=f.get(G);tt===void 0&&(tt={},f.set(G,tt));let J=O(b);if(J!==E.__cacheKey){tt[J]===void 0&&(tt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[J].usedTimes++;let Tt=tt[E.__cacheKey];Tt!==void 0&&(tt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(b)),E.__cacheKey=J,E.__webglTexture=tt[J].texture}return k}function nt(E,b,k){let G=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=s.TEXTURE_3D);let tt=re(E,b),J=b.source;e.bindTexture(G,E.__webglTexture,s.TEXTURE0+k);let Tt=n.get(J);if(J.version!==Tt.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);let mt=te.getPrimaries(te.workingColorSpace),yt=b.colorSpace===Ni?null:te.getPrimaries(b.colorSpace),Qt=b.colorSpace===Ni||mt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ft=x(b.image,!1,i.maxTextureSize);ft=Pt(b,ft);let At=r.convert(b.format,b.colorSpace),zt=r.convert(b.type),Wt=v(b.internalFormat,At,zt,b.colorSpace,b.isVideoTexture);Vt(G,b);let Rt,ee=b.mipmaps,Jt=b.isVideoTexture!==!0,ve=Tt.__version===void 0||tt===!0,N=J.dataReady,vt=C(b,ft);if(b.isDepthTexture)Wt=y(b.format===Js,b.type),ve&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Wt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Wt,ft.width,ft.height,0,At,zt,null));else if(b.isDataTexture)if(ee.length>0){Jt&&ve&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ee[0].width,ee[0].height);for(let K=0,rt=ee.length;K<rt;K++)Rt=ee[K],Jt?N&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(s.TEXTURE_2D,K,Wt,Rt.width,Rt.height,0,At,zt,Rt.data);b.generateMipmaps=!1}else Jt?(ve&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ft.width,ft.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,At,zt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,ft.width,ft.height,0,At,zt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Jt&&ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Wt,ee[0].width,ee[0].height,ft.depth);for(let K=0,rt=ee.length;K<rt;K++)if(Rt=ee[K],b.format!==Bn)if(At!==null)if(Jt){if(N)if(b.layerUpdates.size>0){let St=Gu(Rt.width,Rt.height,b.format,b.type);for(let Mt of b.layerUpdates){let qt=Rt.data.subarray(Mt*St/Rt.data.BYTES_PER_ELEMENT,(Mt+1)*St/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,Mt,Rt.width,Rt.height,1,At,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,ft.depth,At,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Wt,Rt.width,Rt.height,ft.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,ft.depth,At,zt,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Wt,Rt.width,Rt.height,ft.depth,0,At,zt,Rt.data)}else{Jt&&ve&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ee[0].width,ee[0].height);for(let K=0,rt=ee.length;K<rt;K++)Rt=ee[K],b.format!==Bn?At!==null?Jt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?N&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(s.TEXTURE_2D,K,Wt,Rt.width,Rt.height,0,At,zt,Rt.data)}else if(b.isDataArrayTexture)if(Jt){if(ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Wt,ft.width,ft.height,ft.depth),N)if(b.layerUpdates.size>0){let K=Gu(ft.width,ft.height,b.format,b.type);for(let rt of b.layerUpdates){let St=ft.data.subarray(rt*K/ft.data.BYTES_PER_ELEMENT,(rt+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,ft.width,ft.height,1,At,zt,St)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,zt,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,ft.width,ft.height,ft.depth,0,At,zt,ft.data);else if(b.isData3DTexture)Jt?(ve&&e.texStorage3D(s.TEXTURE_3D,vt,Wt,ft.width,ft.height,ft.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,zt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,ft.width,ft.height,ft.depth,0,At,zt,ft.data);else if(b.isFramebufferTexture){if(ve)if(Jt)e.texStorage2D(s.TEXTURE_2D,vt,Wt,ft.width,ft.height);else{let K=ft.width,rt=ft.height;for(let St=0;St<vt;St++)e.texImage2D(s.TEXTURE_2D,St,Wt,K,rt,0,At,zt,null),K>>=1,rt>>=1}}else if(ee.length>0){if(Jt&&ve){let K=pt(ee[0]);e.texStorage2D(s.TEXTURE_2D,vt,Wt,K.width,K.height)}for(let K=0,rt=ee.length;K<rt;K++)Rt=ee[K],Jt?N&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,At,zt,Rt):e.texImage2D(s.TEXTURE_2D,K,Wt,At,zt,Rt);b.generateMipmaps=!1}else if(Jt){if(ve){let K=pt(ft);e.texStorage2D(s.TEXTURE_2D,vt,Wt,K.width,K.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,zt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Wt,At,zt,ft);m(b)&&p(G),Tt.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ht(E,b,k){if(b.image.length!==6)return;let G=re(E,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let J=n.get(tt);if(tt.version!==J.__version||G===!0){e.activeTexture(s.TEXTURE0+k);let Tt=te.getPrimaries(te.workingColorSpace),mt=b.colorSpace===Ni?null:te.getPrimaries(b.colorSpace),yt=b.colorSpace===Ni||Tt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Qt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,At=[];for(let rt=0;rt<6;rt++)!Qt&&!ft?At[rt]=x(b.image[rt],!0,i.maxCubemapSize):At[rt]=ft?b.image[rt].image:b.image[rt],At[rt]=Pt(b,At[rt]);let zt=At[0],Wt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),ee=v(b.internalFormat,Wt,Rt,b.colorSpace),Jt=b.isVideoTexture!==!0,ve=J.__version===void 0||G===!0,N=tt.dataReady,vt=C(b,zt);Vt(s.TEXTURE_CUBE_MAP,b);let K;if(Qt){Jt&&ve&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ee,zt.width,zt.height);for(let rt=0;rt<6;rt++){K=At[rt].mipmaps;for(let St=0;St<K.length;St++){let Mt=K[St];b.format!==Bn?Wt!==null?Jt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ee,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,0,0,Mt.width,Mt.height,Wt,Rt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St,ee,Mt.width,Mt.height,0,Wt,Rt,Mt.data)}}}else{if(K=b.mipmaps,Jt&&ve){K.length>0&&vt++;let rt=pt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ee,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ft){Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,At[rt].width,At[rt].height,Wt,Rt,At[rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,At[rt].width,At[rt].height,0,Wt,Rt,At[rt].data);for(let St=0;St<K.length;St++){let qt=K[St].image[rt].image;Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,qt.width,qt.height,Wt,Rt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ee,qt.width,qt.height,0,Wt,Rt,qt.data)}}else{Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Wt,Rt,At[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ee,Wt,Rt,At[rt]);for(let St=0;St<K.length;St++){let Mt=K[St];Jt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,0,0,Wt,Rt,Mt.image[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St+1,ee,Wt,Rt,Mt.image[rt])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),J.__version=tt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function _t(E,b,k,G,tt,J){let Tt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),yt=v(k.internalFormat,Tt,mt,k.colorSpace),Qt=n.get(b),ft=n.get(k);if(ft.__renderTarget=b,!Qt.__hasExternalTextures){let At=Math.max(1,b.width>>J),zt=Math.max(1,b.height>>J);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,yt,At,zt,b.depth,0,Tt,mt,null):e.texImage2D(tt,J,yt,At,zt,0,Tt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,tt,ft.__webglTexture,0,$(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,tt,ft.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(E,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){let G=b.depthTexture,tt=G&&G.isDepthTexture?G.type:null,J=y(b.stencilBuffer,tt),Tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=$(b);at(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,J,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,E)}else{let G=b.textures;for(let tt=0;tt<G.length;tt++){let J=G[tt],Tt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),yt=v(J.internalFormat,Tt,mt,J.colorSpace),Qt=$(b);k&&at(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,yt,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,yt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,yt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let tt=G.__webglTexture,J=$(b);if(b.depthTexture.format===Gs)at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Js)at(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(E){let b=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",tt)};G.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=G}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ct(b.__webglFramebuffer,E)}else if(k){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=s.createRenderbuffer(),ut(b.__webglDepthbuffer[G],E,!1);else{let tt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ut(b.__webglDepthbuffer,E,!1);else{let G=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function V(E,b,k){let G=n.get(E);b!==void 0&&_t(G.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ot(E)}function ot(E){let b=E.texture,k=n.get(E),G=n.get(b);E.addEventListener("dispose",I);let tt=E.textures,J=E.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=b.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)k.__webglFramebuffer[mt][yt]=s.createFramebuffer()}else k.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)k.__webglFramebuffer[mt]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let mt=0,yt=tt.length;mt<yt;mt++){let Qt=n.get(tt[mt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&at(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){let yt=tt[mt];k.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);let Qt=r.convert(yt.format,yt.colorSpace),ft=r.convert(yt.type),At=v(yt.internalFormat,Qt,ft,yt.colorSpace,E.isXRRenderTarget===!0),zt=$(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,At,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)_t(k.__webglFramebuffer[mt][yt],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,yt);else _t(k.__webglFramebuffer[mt],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let mt=0,yt=tt.length;mt<yt;mt++){let Qt=tt[mt],ft=n.get(Qt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),Vt(s.TEXTURE_2D,Qt),_t(k.__webglFramebuffer,E,Qt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(Qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(mt=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,G.__webglTexture),Vt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)_t(k.__webglFramebuffer[yt],E,b,s.COLOR_ATTACHMENT0,mt,yt);else _t(k.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,mt,0);m(b)&&p(mt),e.unbindTexture()}E.depthBuffer&&Ot(E)}function H(E){let b=E.textures;for(let k=0,G=b.length;k<G;k++){let tt=b[k];if(m(tt)){let J=_(E),Tt=n.get(tt).__webglTexture;e.bindTexture(J,Tt),p(J),e.unbindTexture()}}}let Y=[],A=[];function it(E){if(E.samples>0){if(at(E)===!1){let b=E.textures,k=E.width,G=E.height,tt=s.COLOR_BUFFER_BIT,J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(E),mt=b.length>1;if(mt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Qt=n.get(b[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,k,G,0,0,k,G,tt,s.NEAREST),l===!0&&(Y.length=0,A.length=0,Y.push(s.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Y.push(J),A.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,A)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let Qt=n.get(b[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function $(E){return Math.min(i.maxSamples,E.samples)}function at(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Pt(E,b){let k=E.colorSpace,G=E.format,tt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==er&&k!==Ni&&(te.getTransfer(k)===fe?(G!==Bn||tt!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=U,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=V,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=at}function wx(s,t){function e(n,i=Ni){let r,o=te.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===uh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return s.BYTE;if(n===lf)return s.SHORT;if(n===Pr)return s.UNSIGNED_SHORT;if(n===hh)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===hf)return s.ALPHA;if(n===uf)return s.RGB;if(n===Bn)return s.RGBA;if(n===ff)return s.LUMINANCE;if(n===df)return s.LUMINANCE_ALPHA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===Js)return s.DEPTH_STENCIL;if(n===dh)return s.RED;if(n===ph)return s.RED_INTEGER;if(n===pf)return s.RG;if(n===mh)return s.RG_INTEGER;if(n===gh)return s.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===cc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mf||n===uc||n===fc||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Pc=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new dn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends Hi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new Ic,m=e.getContextAttributes(),p=null,_=null,v=[],y=[],C=new st,T=null,I=new tn;I.viewport=new xe;let P=new tn;P.viewport=new xe;let S=[I,P],M=new Pc,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ht=v[nt];return ht===void 0&&(ht=new Er,v[nt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(nt){let ht=v[nt];return ht===void 0&&(ht=new Er,v[nt]=ht),ht.getGripSpace()},this.getHand=function(nt){let ht=v[nt];return ht===void 0&&(ht=new Er,v[nt]=ht),ht.getHandSpace()};function D(nt){let ht=y.indexOf(nt.inputSource);if(ht===-1)return;let _t=v[ht];_t!==void 0&&(_t.update(nt.inputSource,nt.frame,c||o),_t.dispatchEvent({type:nt.type,data:nt.inputSource}))}function O(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Z);for(let nt=0;nt<v.length;nt++){let ht=y[nt];ht!==null&&(y[nt]=null,v[nt].disconnect(ht))}L=null,z=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ze(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,_t=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Js:Gs,_t=m.stencil?$s:cs);let Ct={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ze(f.textureWidth,f.textureHeight,{format:Bn,type:xi,depthTexture:new qo(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(nt){for(let ht=0;ht<nt.removed.length;ht++){let _t=nt.removed[ht],ut=y.indexOf(_t);ut>=0&&(y[ut]=null,v[ut].disconnect(_t))}for(let ht=0;ht<nt.added.length;ht++){let _t=nt.added[ht],ut=y.indexOf(_t);if(ut===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=y.length){y.push(_t),ut=Ot;break}else if(y[Ot]===null){y[Ot]=_t,ut=Ot;break}if(ut===-1)break}let Ct=v[ut];Ct&&Ct.connect(_t)}}let U=new R,j=new R;function q(nt,ht,_t){U.setFromMatrixPosition(ht.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);let ut=U.distanceTo(j),Ct=ht.projectionMatrix.elements,Ot=_t.projectionMatrix.elements,V=Ct[14]/(Ct[10]-1),ot=Ct[14]/(Ct[10]+1),H=(Ct[9]+1)/Ct[5],Y=(Ct[9]-1)/Ct[5],A=(Ct[8]-1)/Ct[0],it=(Ot[8]+1)/Ot[0],$=V*A,at=V*it,lt=ut/(-A+it),Pt=lt*-A;if(ht.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Pt),nt.translateZ(lt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ct[10]===-1)nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let pt=V+lt,E=ot+lt,b=$-Pt,k=at+(ut-Pt),G=H*ot/E*pt,tt=Y*ot/E*pt;nt.projectionMatrix.makePerspective(b,k,G,tt,pt,E),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ct(nt,ht){ht===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ht.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let ht=nt.near,_t=nt.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(_t=x.depthFar)),M.near=P.near=I.near=ht,M.far=P.far=I.far=_t,(L!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,z=M.far),I.layers.mask=nt.layers.mask|2,P.layers.mask=nt.layers.mask|4,M.layers.mask=I.layers.mask|P.layers.mask;let ut=nt.parent,Ct=M.cameras;ct(M,ut);for(let Ot=0;Ot<Ct.length;Ot++)ct(Ct[Ot],ut);Ct.length===2?q(M,I,P):M.projectionMatrix.copy(I.projectionMatrix),gt(nt,M,ut)};function gt(nt,ht,_t){_t===null?nt.matrix.copy(ht.matrixWorld):(nt.matrix.copy(_t.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ht.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ht.projectionMatrix),nt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=gc*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Et=null;function Vt(nt,ht){if(h=ht.getViewerPose(c||o),g=ht,h!==null){let _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ut=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Ot=0;Ot<_t.length;Ot++){let V=_t[Ot],ot=null;if(d!==null)ot=d.getViewport(V);else{let Y=u.getViewSubImage(f,V);ot=Y.viewport,Ot===0&&(t.setRenderTargetTextures(_,Y.colorTexture,f.ignoreDepthValues?void 0:Y.depthStencilTexture),t.setRenderTarget(_))}let H=S[Ot];H===void 0&&(H=new tn,H.layers.enable(Ot),H.viewport=new xe,S[Ot]=H),H.matrix.fromArray(V.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(V.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ot.x,ot.y,ot.width,ot.height),Ot===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(H)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Ot=u.getDepthInformation(_t[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,i.renderState)}}for(let _t=0;_t<v.length;_t++){let ut=y[_t],Ct=v[_t];ut!==null&&Ct!==void 0&&Ct.update(ut,ht,c||o)}Et&&Et(nt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let re=new Mf;re.setAnimationLoop(Vt),this.setAnimationLoop=function(nt){Et=nt},this.dispose=function(){}}},ss=new On,Rx=new ie;function Cx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_f(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,ss.copy(y),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Px(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function c(_,v){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(_,C);let T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let y=s.createBuffer(),C=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=i[_.id],y=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,I=y.length;T<I;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,M=P.length;S<M;S++){let L=P[S];if(d(L,T,S,C)===!0){let z=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],O=0;for(let Z=0;Z<D.length;Z++){let U=D[Z],j=x(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,z+O,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,O),O+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,v,y,C){let T=_.value,I=v+"_"+y;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{let P=C[I];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[I]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(_){let v=_.uniforms,y=0,C=16;for(let I=0,P=v.length;I<P;I++){let S=Array.isArray(v[I])?v[I]:[v[I]];for(let M=0,L=S.length;M<L;M++){let z=S[M],D=Array.isArray(z.value)?z.value:[z.value];for(let O=0,Z=D.length;O<Z;O++){let U=D[O],j=x(U),q=y%C,ct=q%j.boundary,gt=q+ct;y+=ct,gt!==0&&C-gt<j.storage&&(y+=C-gt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=j.storage}}}let T=y%C;return T>0&&(y+=C-T),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Yo=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Bi,this.toneMappingExposure=1;let y=this,C=!1,T=0,I=0,P=null,S=-1,M=null,L=new xe,z=new xe,D=null,O=new Q(0),Z=0,U=e.width,j=e.height,q=1,ct=null,gt=null,Et=new xe(0,0,U,j),Vt=new xe(0,0,U,j),re=!1,nt=new Ir,ht=!1,_t=!1,ut=new ie,Ct=new ie,Ot=new R,V=new xe,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function Y(){return P===null?q:1}let A=n;function it(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),A===null){let F="webgl2";if(A=it(F,w),A===null)throw it(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,at,lt,Pt,pt,E,b,k,G,tt,J,Tt,mt,yt,Qt,ft,At,zt,Wt,Rt,ee,Jt,ve,N;function vt(){$=new q0(A),$.init(),Jt=new wx(A,$),at=new k0(A,$,t,Jt),lt=new Mx(A,$),at.reverseDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),Pt=new $0(A),pt=new lx,E=new Sx(A,$,lt,pt,at,Jt,Pt),b=new V0(y),k=new X0(y),G=new np(A),ve=new O0(A,G),tt=new Y0(A,G,Pt,ve),J=new K0(A,tt,G,Pt),Wt=new J0(A,at,E),ft=new z0(pt),Tt=new ax(y,b,k,$,at,ve,ft),mt=new Cx(y,pt),yt=new hx,Qt=new gx($),zt=new B0(y,b,k,lt,J,d,l),At=new vx(y,J,at),N=new Px(A,Pt,at,lt),Rt=new H0(A,$,Pt),ee=new Z0(A,$,Pt),Pt.programs=Tt.programs,y.capabilities=at,y.extensions=$,y.properties=pt,y.renderLists=yt,y.shadowMap=At,y.state=lt,y.info=Pt}vt();let K=new Lc(y,A);this.xr=K,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(U,j,!1))},this.getSize=function(w){return w.set(U,j)},this.setSize=function(w,F,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,j=F,e.width=Math.floor(w*q),e.height=Math.floor(F*q),W===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(U*q,j*q).floor()},this.setDrawingBufferSize=function(w,F,W){U=w,j=F,q=W,e.width=Math.floor(w*W),e.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,F,W,X){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,F,W,X),lt.viewport(L.copy(Et).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,F,W,X){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,F,W,X),lt.scissor(z.copy(Vt).multiplyScalar(q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){lt.setScissorTest(re=w)},this.setOpaqueSort=function(w){ct=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(w=!0,F=!0,W=!0){let X=0;if(w){let B=!1;if(P!==null){let dt=P.texture.format;B=dt===gh||dt===mh||dt===ph}if(B){let dt=P.texture.type,bt=dt===xi||dt===cs||dt===Pr||dt===$s||dt===uh||dt===fh,It=zt.getClearColor(),Lt=zt.getClearAlpha(),Xt=It.r,Yt=It.g,Dt=It.b;bt?(g[0]=Xt,g[1]=Yt,g[2]=Dt,g[3]=Lt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Xt,x[1]=Yt,x[2]=Dt,x[3]=Lt,A.clearBufferiv(A.COLOR,0,x))}else X|=A.COLOR_BUFFER_BIT}F&&(X|=A.DEPTH_BUFFER_BIT),W&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),yt.dispose(),Qt.dispose(),pt.dispose(),b.dispose(),k.dispose(),J.dispose(),ve.dispose(),N.dispose(),Tt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Oh),K.removeEventListener("sessionend",Hh),Qi.stop()};function rt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=Pt.autoReset,F=At.enabled,W=At.autoUpdate,X=At.needsUpdate,B=At.type;vt(),Pt.autoReset=w,At.enabled=F,At.autoUpdate=W,At.needsUpdate=X,At.type=B}function Mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let F=w.target;F.removeEventListener("dispose",qt),Ie(F)}function Ie(w){Ke(w),pt.remove(w)}function Ke(w){let F=pt.get(w).programs;F!==void 0&&(F.forEach(function(W){Tt.releaseProgram(W)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,X,B,dt){F===null&&(F=ot);let bt=B.isMesh&&B.matrixWorld.determinant()<0,It=jf(w,F,W,X,B);lt.setMaterial(X,bt);let Lt=W.index,Xt=1;if(X.wireframe===!0){if(Lt=tt.getWireframeAttribute(W),Lt===void 0)return;Xt=2}let Yt=W.drawRange,Dt=W.attributes.position,oe=Yt.start*Xt,_e=(Yt.start+Yt.count)*Xt;dt!==null&&(oe=Math.max(oe,dt.start*Xt),_e=Math.min(_e,(dt.start+dt.count)*Xt)),Lt!==null?(oe=Math.max(oe,0),_e=Math.min(_e,Lt.count)):Dt!=null&&(oe=Math.max(oe,0),_e=Math.min(_e,Dt.count));let Se=_e-oe;if(Se<0||Se===1/0)return;ve.setup(B,X,It,W,Lt);let un,he=Rt;if(Lt!==null&&(un=G.get(Lt),he=ee,he.setIndex(un)),B.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*Y()),he.setMode(A.LINES)):he.setMode(A.TRIANGLES);else if(B.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),lt.setLineWidth(Nt*Y()),B.isLineSegments?he.setMode(A.LINES):B.isLineLoop?he.setMode(A.LINE_LOOP):he.setMode(A.LINE_STRIP)}else B.isPoints?he.setMode(A.POINTS):B.isSprite&&he.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)he.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($.get("WEBGL_multi_draw"))he.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Nt=B._multiDrawStarts,ri=B._multiDrawCounts,ue=B._multiDrawCount,Dn=Lt?G.get(Lt).bytesPerElement:1,_s=pt.get(X).currentProgram.getUniforms();for(let gn=0;gn<ue;gn++)_s.setValue(A,"_gl_DrawID",gn),he.render(Nt[gn]/Dn,ri[gn])}else if(B.isInstancedMesh)he.renderInstances(oe,Se,B.count);else if(W.isInstancedBufferGeometry){let Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ri=Math.min(W.instanceCount,Nt);he.renderInstances(oe,Se,ri)}else he.render(oe,Se)};function me(w,F,W){w.transparent===!0&&w.side===Ne&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,Jr(w,F,W),w.side=Zn,w.needsUpdate=!0,Jr(w,F,W),w.side=Ne):Jr(w,F,W)}this.compile=function(w,F,W=null){W===null&&(W=w),p=Qt.get(W),p.init(F),v.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==W&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let It=dt[bt];me(It,W,B),X.add(It)}else me(dt,W,B),X.add(dt)}),v.pop(),p=null,X},this.compileAsync=function(w,F,W=null){let X=this.compile(w,F,W);return new Promise(B=>{function dt(){if(X.forEach(function(bt){pt.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){B(w);return}setTimeout(dt,10)}$.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Ln=null;function si(w){Ln&&Ln(w)}function Oh(){Qi.stop()}function Hh(){Qi.start()}let Qi=new Mf;Qi.setAnimationLoop(si),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(w){Ln=w,K.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},K.addEventListener("sessionstart",Oh),K.addEventListener("sessionend",Hh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,F,P),p=Qt.get(w,v.length),p.init(F),v.push(p),Ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),nt.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,ht=ft.init(this.clippingPlanes,_t),m=yt.get(w,_.length),m.init(),_.push(m),K.enabled===!0&&K.isPresenting===!0){let dt=y.xr.getDepthSensingMesh();dt!==null&&Za(dt,F,-1/0,y.sortObjects)}Za(w,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,gt),H=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,H&&zt.addToRenderList(m,w),this.info.render.frame++,ht===!0&&ft.beginShadows();let W=p.state.shadowsArray;At.render(W,w,F),ht===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let dt=F.cameras;if(B.length>0)for(let bt=0,It=dt.length;bt<It;bt++){let Lt=dt[bt];zh(X,B,w,Lt)}H&&zt.render(w);for(let bt=0,It=dt.length;bt<It;bt++){let Lt=dt[bt];kh(m,w,Lt,Lt.viewport)}}else B.length>0&&zh(X,B,w,F),H&&zt.render(w),kh(m,w,F);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(y,w,F),ve.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ht===!0&&ft.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Za(w,F,W,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||nt.intersectsSprite(w)){X&&V.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let bt=J.update(w),It=w.material;It.visible&&m.push(w,bt,It,W,V.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||nt.intersectsObject(w))){let bt=J.update(w),It=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),V.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),V.copy(bt.boundingSphere.center)),V.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(It)){let Lt=bt.groups;for(let Xt=0,Yt=Lt.length;Xt<Yt;Xt++){let Dt=Lt[Xt],oe=It[Dt.materialIndex];oe&&oe.visible&&m.push(w,bt,oe,W,V.z,Dt)}}else It.visible&&m.push(w,bt,It,W,V.z,null)}}let dt=w.children;for(let bt=0,It=dt.length;bt<It;bt++)Za(dt[bt],F,W,X)}function kh(w,F,W,X){let B=w.opaque,dt=w.transmissive,bt=w.transparent;p.setupLightsView(W),ht===!0&&ft.setGlobalState(y.clippingPlanes,W),X&&lt.viewport(L.copy(X)),B.length>0&&$r(B,F,W),dt.length>0&&$r(dt,F,W),bt.length>0&&$r(bt,F,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function zh(w,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ze(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?_n:xi,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let dt=p.state.transmissionRenderTarget[X.id],bt=X.viewport||L;dt.setSize(bt.z,bt.w);let It=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(O),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),H&&zt.render(W);let Lt=y.toneMapping;y.toneMapping=Bi;let Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ht===!0&&ft.setGlobalState(y.clippingPlanes,X),$r(w,W,X),E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt),$.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Dt=0,oe=F.length;Dt<oe;Dt++){let _e=F[Dt],Se=_e.object,un=_e.geometry,he=_e.material,Nt=_e.group;if(he.side===Ne&&Se.layers.test(X.layers)){let ri=he.side;he.side=Fe,he.needsUpdate=!0,Vh(Se,W,X,un,he,Nt),he.side=ri,he.needsUpdate=!0,Yt=!0}}Yt===!0&&(E.updateMultisampleRenderTarget(dt),E.updateRenderTargetMipmap(dt))}y.setRenderTarget(It),y.setClearColor(O,Z),Xt!==void 0&&(X.viewport=Xt),y.toneMapping=Lt}function $r(w,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,dt=w.length;B<dt;B++){let bt=w[B],It=bt.object,Lt=bt.geometry,Xt=X===null?bt.material:X,Yt=bt.group;It.layers.test(W.layers)&&Vh(It,F,W,Lt,Xt,Yt)}}function Vh(w,F,W,X,B,dt){w.onBeforeRender(y,F,W,X,B,dt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,F,W,X,w,dt),B.transparent===!0&&B.side===Ne&&B.forceSinglePass===!1?(B.side=Fe,B.needsUpdate=!0,y.renderBufferDirect(W,F,X,B,w,dt),B.side=Zn,B.needsUpdate=!0,y.renderBufferDirect(W,F,X,B,w,dt),B.side=Ne):y.renderBufferDirect(W,F,X,B,w,dt),w.onAfterRender(y,F,W,X,B,dt)}function Jr(w,F,W){F.isScene!==!0&&(F=ot);let X=pt.get(w),B=p.state.lights,dt=p.state.shadowsArray,bt=B.state.version,It=Tt.getParameters(w,B.state,dt,F,W),Lt=Tt.getProgramCacheKey(It),Xt=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?k:b).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",qt),Xt=new Map,X.programs=Xt);let Yt=Xt.get(Lt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===bt)return Wh(w,It),Yt}else It.uniforms=Tt.getUniforms(w),w.onBeforeCompile(It,y),Yt=Tt.acquireProgram(It,Lt),Xt.set(Lt,Yt),X.uniforms=It.uniforms;let Dt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=ft.uniform),Wh(w,It),X.needsLights=ed(w),X.lightsStateVersion=bt,X.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function Gh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Wh(w,F){let W=pt.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function jf(w,F,W,X,B){F.isScene!==!0&&(F=ot),E.resetTextureUnits();let dt=F.fog,bt=X.isMeshStandardMaterial?F.environment:null,It=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:er,Lt=(X.isMeshStandardMaterial?k:b).get(X.envMap||bt),Xt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,oe=!!W.morphAttributes.normal,_e=!!W.morphAttributes.color,Se=Bi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=y.toneMapping);let un=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=un!==void 0?un.length:0,Nt=pt.get(X),ri=p.state.lights;if(ht===!0&&(_t===!0||w!==M)){let wn=w===M&&X.id===S;ft.setState(X,w,wn)}let ue=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ri.state.version||Nt.outputColorSpace!==It||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==Lt||X.fog===!0&&Nt.fog!==dt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ft.numPlanes||Nt.numIntersection!==ft.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==Yt||Nt.morphTargets!==Dt||Nt.morphNormals!==oe||Nt.morphColors!==_e||Nt.toneMapping!==Se||Nt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,Nt.__version=X.version);let Dn=Nt.currentProgram;ue===!0&&(Dn=Jr(X,F,B));let _s=!1,gn=!1,ur=!1,we=Dn.getUniforms(),Vn=Nt.uniforms;if(lt.useProgram(Dn.program)&&(_s=!0,gn=!0,ur=!0),X.id!==S&&(S=X.id,gn=!0),_s||M!==w){lt.buffers.depth.getReversed()?(ut.copy(w.projectionMatrix),Bd(ut),Od(ut),we.setValue(A,"projectionMatrix",ut)):we.setValue(A,"projectionMatrix",w.projectionMatrix),we.setValue(A,"viewMatrix",w.matrixWorldInverse);let Ai=we.map.cameraPosition;Ai!==void 0&&Ai.setValue(A,Ot.setFromMatrixPosition(w.matrixWorld)),at.logarithmicDepthBuffer&&we.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&we.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,gn=!0,ur=!0)}if(B.isSkinnedMesh){we.setOptional(A,B,"bindMatrix"),we.setOptional(A,B,"bindMatrixInverse");let wn=B.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),we.setValue(A,"boneTexture",wn.boneTexture,E))}B.isBatchedMesh&&(we.setOptional(A,B,"batchingTexture"),we.setValue(A,"batchingTexture",B._matricesTexture,E),we.setOptional(A,B,"batchingIdTexture"),we.setValue(A,"batchingIdTexture",B._indirectTexture,E),we.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&we.setValue(A,"batchingColorTexture",B._colorsTexture,E));let fr=W.morphAttributes;if((fr.position!==void 0||fr.normal!==void 0||fr.color!==void 0)&&Wt.update(B,W,Dn),(gn||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,we.setValue(A,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Vn.envMap.value=Lt,Vn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Vn.envMapIntensity.value=F.environmentIntensity),gn&&(we.setValue(A,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&td(Vn,ur),dt&&X.fog===!0&&mt.refreshFogUniforms(Vn,dt),mt.refreshMaterialUniforms(Vn,X,q,j,p.state.transmissionRenderTarget[w.id]),Xs.upload(A,Gh(Nt),Vn,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xs.upload(A,Gh(Nt),Vn,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&we.setValue(A,"center",B.center),we.setValue(A,"modelViewMatrix",B.modelViewMatrix),we.setValue(A,"normalMatrix",B.normalMatrix),we.setValue(A,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let wn=X.uniformsGroups;for(let Ai=0,Ri=wn.length;Ai<Ri;Ai++){let Xh=wn[Ai];N.update(Xh,Dn),N.bind(Xh,Dn)}}return Dn}function td(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function ed(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,W){pt.get(w.texture).__webglTexture=F,pt.get(w.depthTexture).__webglTexture=W;let X=pt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let W=pt.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,W=0){P=w,T=F,I=W;let X=!0,B=null,dt=!1,bt=!1;if(w){let Lt=pt.get(w);if(Lt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Lt.__hasExternalTextures)E.rebindTextures(w,pt.get(w.texture).__webglTexture,pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Dt=w.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&pt.has(Dt)&&(w.width!==Dt.image.width||w.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);let Yt=pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?B=Yt[F][W]:B=Yt[F],dt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?B=pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?B=Yt[W]:B=Yt,L.copy(w.viewport),z.copy(w.scissor),D=w.scissorTest}else L.copy(Et).multiplyScalar(q).floor(),z.copy(Vt).multiplyScalar(q).floor(),D=re;if(lt.bindFramebuffer(A.FRAMEBUFFER,B)&&X&&lt.drawBuffers(w,B),lt.viewport(L),lt.scissor(z),lt.setScissorTest(D),dt){let Lt=pt.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,W)}else if(bt){let Lt=pt.get(w.texture),Xt=F||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,Xt)}S=-1},this.readRenderTargetPixels=function(w,F,W,X,B,dt,bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){lt.bindFramebuffer(A.FRAMEBUFFER,It);try{let Lt=w.texture,Xt=Lt.format,Yt=Lt.type;if(!at.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&W>=0&&W<=w.height-B&&A.readPixels(F,W,X,B,Jt.convert(Xt),Jt.convert(Yt),dt)}finally{let Lt=P!==null?pt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,X,B,dt,bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){let Lt=w.texture,Xt=Lt.format,Yt=Lt.type;if(!at.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&W>=0&&W<=w.height-B){lt.bindFramebuffer(A.FRAMEBUFFER,It);let Dt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Dt),A.bufferData(A.PIXEL_PACK_BUFFER,dt.byteLength,A.STREAM_READ),A.readPixels(F,W,X,B,Jt.convert(Xt),Jt.convert(Yt),0);let oe=P!==null?pt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,oe);let _e=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Fd(A,_e,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Dt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,dt),A.deleteBuffer(Dt),A.deleteSync(_e),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,W=0){w.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(w.image.width*X),dt=Math.floor(w.image.height*X),bt=F!==null?F.x:0,It=F!==null?F.y:0;E.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,bt,It,B,dt),lt.unbindTexture()},this.copyTextureToTexture=function(w,F,W=null,X=null,B=0){w.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],B=arguments[3]||0,W=null);let dt,bt,It,Lt,Xt,Yt,Dt,oe,_e,Se=w.isCompressedTexture?w.mipmaps[B]:w.image;W!==null?(dt=W.max.x-W.min.x,bt=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Xt=W.min.y,Yt=W.isBox3?W.min.z:0):(dt=Se.width,bt=Se.height,It=Se.depth||1,Lt=0,Xt=0,Yt=0),X!==null?(Dt=X.x,oe=X.y,_e=X.z):(Dt=0,oe=0,_e=0);let un=Jt.convert(F.format),he=Jt.convert(F.type),Nt;F.isData3DTexture?(E.setTexture3D(F,0),Nt=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Nt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Nt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let ri=A.getParameter(A.UNPACK_ROW_LENGTH),ue=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Dn=A.getParameter(A.UNPACK_SKIP_PIXELS),_s=A.getParameter(A.UNPACK_SKIP_ROWS),gn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Se.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Se.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Lt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Yt);let ur=w.isDataArrayTexture||w.isData3DTexture,we=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Vn=pt.get(w),fr=pt.get(F),wn=pt.get(Vn.__renderTarget),Ai=pt.get(fr.__renderTarget);lt.bindFramebuffer(A.READ_FRAMEBUFFER,wn.__webglFramebuffer),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let Ri=0;Ri<It;Ri++)ur&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(w).__webglTexture,B,Yt+Ri),w.isDepthTexture?(we&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(F).__webglTexture,B,_e+Ri),A.blitFramebuffer(Lt,Xt,dt,bt,Dt,oe,dt,bt,A.DEPTH_BUFFER_BIT,A.NEAREST)):we?A.copyTexSubImage3D(Nt,B,Dt,oe,_e+Ri,Lt,Xt,dt,bt):A.copyTexSubImage2D(Nt,B,Dt,oe,_e+Ri,Lt,Xt,dt,bt);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(Nt,B,Dt,oe,_e,dt,bt,It,un,he,Se.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Nt,B,Dt,oe,_e,dt,bt,It,un,Se.data):A.texSubImage3D(Nt,B,Dt,oe,_e,dt,bt,It,un,he,Se):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,B,Dt,oe,dt,bt,un,he,Se.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,B,Dt,oe,Se.width,Se.height,un,Se.data):A.texSubImage2D(A.TEXTURE_2D,B,Dt,oe,dt,bt,un,he,Se);A.pixelStorei(A.UNPACK_ROW_LENGTH,ri),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ue),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Dn),A.pixelStorei(A.UNPACK_SKIP_ROWS,_s),A.pixelStorei(A.UNPACK_SKIP_IMAGES,gn),B===0&&F.generateMipmaps&&A.generateMipmap(Nt),lt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,W=null,X=null,B=0){return w.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],B=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,W,X,B)},this.initRenderTarget=function(w){pt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){T=0,I=0,P=null,lt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Zo=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Q(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$o=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new R,Lr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends $n{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,xr=new R,Fs=new R,Bs=new R,Os=new st,yr=new st,Tf=new ie,vo=new R,vr=new R,_o=new R,Wu=new st,El=new st,Xu=new st,vi=class extends Be{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jo(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Lr(n,3,0,!1)),Ns.setAttribute("uv",new Lr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Bs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Mo(vo.set(-.5,-.5,0),Bs,o,Fs,i,r),Mo(vr.set(.5,-.5,0),Bs,o,Fs,i,r),Mo(_o.set(.5,.5,0),Bs,o,Fs,i,r),Wu.set(0,0),El.set(1,0),Xu.set(1,1);let a=t.ray.intersectTriangle(vo,vr,_o,!1,xr);if(a===null&&(Mo(vr.set(-.5,.5,0),Bs,o,Fs,i,r),El.set(0,1),a=t.ray.intersectTriangle(vo,_o,vr,!1,xr),a===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:Fi.getInterpolation(xr,vo,vr,_o,Wu,El,Xu,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mo(s,t,e,n,i,r){Os.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(yr.x=r*Os.x-i*Os.y,yr.y=i*Os.x+r*Os.y):yr.copy(Os),s.copy(t),s.x+=yr.x,s.y+=yr.y,s.applyMatrix4(Tf)}var Dc=class extends dn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=vn,h=vn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new ie,qu=new ie,bo=[],Yu=new yi,Ix=new ie,_r=new wt,Mr=new ki,Dr=class extends wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Yu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Mr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),qu.multiplyMatrices(n,Hs),_r.matrixWorld=qu,_r.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){let l=bo[o];l.instanceId=r,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(i*this.count),i,this.count,dh,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Uc=class extends $n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new ie,Nc=new Ho,So=new ki,wo=new R,us=class extends Be{constructor(t=new de,e=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;Zu.copy(i).invert(),Nc.copy(t.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);wo.fromBufferAttribute(u,m),$u(wo,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)wo.fromBufferAttribute(u,g),$u(wo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(s,t,e,n,i,r,o){let a=Nc.distanceSqToPoint(s);if(a<e){let l=new R;Nc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ko=class extends dn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new st:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,i=[],r=[],o=[],a=new R,l=new ie;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ye(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends Tn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends Ur{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Eo=new R,Tl=new vh,Al=new vh,Rl=new vh,Nr=class extends Tn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Eo.subVectors(i[0],i[1]).add(i[0]),c=Eo);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Eo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Tl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Al.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Rl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Al.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Rl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tl.calc(l),Al.calc(l),Rl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ju(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Lx(s,t){let e=1-s;return e*e*t}function Dx(s,t){return 2*(1-s)*s*t}function Ux(s,t){return s*s*t}function Tr(s,t,e,n){return Lx(s,t)+Dx(s,e)+Ux(s,n)}function Nx(s,t){let e=1-s;return e*e*e*t}function Fx(s,t){let e=1-s;return 3*e*e*s*t}function Bx(s,t){return 3*(1-s)*s*s*t}function Ox(s,t){return s*s*s*t}function Ar(s,t,e,n,i){return Nx(s,t)+Fx(s,e)+Bx(s,n)+Ox(s,i)}var Qo=class extends Tn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends Tn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y),Ar(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Tn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Tn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Tn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,i.x,r.x,o.x),Tr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Tn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,i.x,r.x,o.x),Tr(t,i.y,r.y,o.y),Tr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ju(a,l.x,c.x,h.x,u.x),Ju(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},ia=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Nr,CubicBezierCurve:Qo,CubicBezierCurve3:Bc,EllipseCurve:Ur,LineCurve:jo,LineCurve3:Oc,QuadraticBezierCurve:ta,QuadraticBezierCurve3:ea,SplineCurve:na}),Hc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ia[i.type]().fromJSON(i))}return this}},sa=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ta(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Qo(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new na(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Ur(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ra=class s extends de{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ye(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,f=new st,d=new R,g=new R,x=new R,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let v=n+_*h*i,y=Math.sin(v),C=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*C,o.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);let I=l[3*T+0]*y,P=l[3*T+1],S=l[3*T+0]*C;c.push(I,P,S)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,C=y,T=y+t.length,I=y+t.length+1,P=y+1;r.push(C,T,P),r.push(I,P,T)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var _i=class s extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},le=class s extends de{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function _(){let y=new R,C=new R,T=0,I=(e-t)/n;for(let P=0;P<=r;P++){let S=[],M=P/r,L=M*(e-t)+t;for(let z=0;z<=i;z++){let D=z/i,O=D*l+a,Z=Math.sin(O),U=Math.cos(O);C.x=L*Z,C.y=-M*n+m,C.z=L*U,u.push(C.x,C.y,C.z),y.set(Z,I,U).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),S.push(g++)}x.push(S)}for(let P=0;P<i;P++)for(let S=0;S<r;S++){let M=x[S][P],L=x[S+1][P],z=x[S+1][P+1],D=x[S][P+1];(t>0||S!==0)&&(h.push(M,L,D),T+=3),(e>0||S!==r-1)&&(h.push(L,z,D),T+=3)}c.addGroup(p,T,0),p+=T}function v(y){let C=g,T=new st,I=new R,P=0,S=y===!0?t:e,M=y===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let L=g;for(let z=0;z<=i;z++){let O=z/i*l+a,Z=Math.cos(O),U=Math.sin(O);I.x=S*U,I.y=m*M,I.z=S*Z,u.push(I.x,I.y,I.z),f.push(0,M,0),T.x=Z*.5+.5,T.y=U*.5*M+.5,d.push(T.x,T.y),g++}for(let z=0;z<i;z++){let D=C+z,O=L+z;y===!0?h.push(O,O+1,D):h.push(O+1,O,D),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class s extends le{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kc=class s extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new R,y=new R,C=new R;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],y),d(e[T+2],C),l(v,y,C,_)}function l(_,v,y,C){let T=C+1,I=[];for(let P=0;P<=T;P++){I[P]=[];let S=_.clone().lerp(y,P/T),M=v.clone().lerp(y,P/T),L=T-P;for(let z=0;z<=L;z++)z===0&&P===T?I[P][z]=S:I[P][z]=S.clone().lerp(M,z/L)}for(let P=0;P<T;P++)for(let S=0;S<2*(T-P)-1;S++){let M=Math.floor(S/2);S%2===0?(f(I[P][M+1]),f(I[P+1][M]),f(I[P][M])):(f(I[P][M+1]),f(I[P+1][M+1]),f(I[P+1][M]))}}function c(_){let v=new R;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let _=new R;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,C=p(_)/Math.PI+.5;o.push(y,1-C)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],C=o[_+4],T=Math.max(v,y,C),I=Math.min(v,y,C);T>.9&&I<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),C<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let _=new R,v=new R,y=new R,C=new R,T=new st,I=new st,P=new st;for(let S=0,M=0;S<r.length;S+=9,M+=6){_.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),C.copy(_).add(v).add(y).divideScalar(3);let L=m(C);x(T,M+0,_,L),x(I,M+2,v,L),x(P,M+4,y,L)}}function x(_,v,y,C){C<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=C/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var zi=class extends sa{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new sa().fromJSON(i))}return this}},Hx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Af(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=Wx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],f=s[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Fr(r,o,e,a,l,d,0),o}};function Af(s,t,e,n,i){let r,o;if(i===ey(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Ku(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ku(r,s[r],s[r+1],o);return o&&xa(o,o.next)&&(Or(o),o=o.next),o}function fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(xa(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&$x(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?zx(s,n,i,r):kx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Or(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Vx(fs(s),t,e),Fr(s,t,e,n,i,r,2)):o===2&&Gx(s,t,e,n,i,r):Fr(fs(s),t,e,n,i,r,1);break}}}function kx(s){let t=s.prev,e=s,n=s.next;if(Pe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=i>r?i>o?i:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&zs(i,a,r,l,o,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Pe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=zc(d,g,t,e,n),_=zc(x,m,t,e,n),v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&zs(a,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&zs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&zs(a,h,l,u,c,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&zs(a,h,l,u,c,f,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!xa(i,r)&&Rf(i,n,n.next,r)&&Br(i,r)&&Br(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Or(n),Or(n.next),n=s=r),n=n.next}while(n!==s);return fs(n)}function Gx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qx(o,a)){let l=Cf(o,a);o=fs(o,o.next),l=fs(l,l.next),Fr(o,t,e,n,i,r,0),Fr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Wx(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Af(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Kx(c));for(i.sort(Xx),r=0;r<i.length;r++)e=qx(i[r],e);return e}function Xx(s,t){return s.x-t.x}function qx(s,t){let e=Yx(s,t);if(!e)return t;let n=Cf(e,s);return fs(n,n.next),fs(e,e.next)}function Yx(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&zs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Br(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Zx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Zx(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function $x(s,t,e,n){let i=s;do i.z===0&&(i.z=zc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jx(i)}function Jx(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function zc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Kx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function zs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Qx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!jx(s,t)&&(Br(s,t)&&Br(t,s)&&ty(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||xa(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function xa(s,t){return s.x===t.x&&s.y===t.y}function Rf(s,t,e,n){let i=Ao(Pe(s,t,e)),r=Ao(Pe(s,t,n)),o=Ao(Pe(e,n,s)),a=Ao(Pe(e,n,t));return!!(i!==r&&o!==a||i===0&&To(s,e,t)||r===0&&To(s,n,t)||o===0&&To(e,s,n)||a===0&&To(e,t,n))}function To(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ao(s){return s>0?1:s<0?-1:0}function jx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Br(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function ty(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Cf(s,t){let e=new Vc(s.i,s.x,s.y),n=new Vc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(s,t,e,n){let i=new Vc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Or(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ey(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Oi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Qu(t),ju(n,t);let o=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ju(n,e[l]);let a=Hx.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ju(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var oa=class s extends de{constructor(t=new zi([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new kt(i,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ny,v,y=!1,C,T,I,P;p&&(v=p.getSpacedPoints(h),y=!0,f=!1,C=p.computeFrenetFrames(h,!1),T=new R,I=new R,P=new R),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(c),M=S.shape,L=S.holes;if(!Oi.isClockWise(M)){M=M.reverse();for(let H=0,Y=L.length;H<Y;H++){let A=L[H];Oi.isClockWise(A)&&(L[H]=A.reverse())}}let D=Oi.triangulateShape(M,L),O=M;for(let H=0,Y=L.length;H<Y;H++){let A=L[H];M=M.concat(A)}function Z(H,Y,A){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(Y,A)}let U=M.length,j=D.length;function q(H,Y,A){let it,$,at,lt=H.x-Y.x,Pt=H.y-Y.y,pt=A.x-H.x,E=A.y-H.y,b=lt*lt+Pt*Pt,k=lt*E-Pt*pt;if(Math.abs(k)>Number.EPSILON){let G=Math.sqrt(b),tt=Math.sqrt(pt*pt+E*E),J=Y.x-Pt/G,Tt=Y.y+lt/G,mt=A.x-E/tt,yt=A.y+pt/tt,Qt=((mt-J)*E-(yt-Tt)*pt)/(lt*E-Pt*pt);it=J+lt*Qt-H.x,$=Tt+Pt*Qt-H.y;let ft=it*it+$*$;if(ft<=2)return new st(it,$);at=Math.sqrt(ft/2)}else{let G=!1;lt>Number.EPSILON?pt>Number.EPSILON&&(G=!0):lt<-Number.EPSILON?pt<-Number.EPSILON&&(G=!0):Math.sign(Pt)===Math.sign(E)&&(G=!0),G?(it=-Pt,$=lt,at=Math.sqrt(b)):(it=lt,$=Pt,at=Math.sqrt(b/2))}return new st(it/at,$/at)}let ct=[];for(let H=0,Y=O.length,A=Y-1,it=H+1;H<Y;H++,A++,it++)A===Y&&(A=0),it===Y&&(it=0),ct[H]=q(O[H],O[A],O[it]);let gt=[],Et,Vt=ct.concat();for(let H=0,Y=L.length;H<Y;H++){let A=L[H];Et=[];for(let it=0,$=A.length,at=$-1,lt=it+1;it<$;it++,at++,lt++)at===$&&(at=0),lt===$&&(lt=0),Et[it]=q(A[it],A[at],A[lt]);gt.push(Et),Vt=Vt.concat(Et)}for(let H=0;H<m;H++){let Y=H/m,A=d*Math.cos(Y*Math.PI/2),it=g*Math.sin(Y*Math.PI/2)+x;for(let $=0,at=O.length;$<at;$++){let lt=Z(O[$],ct[$],it);ut(lt.x,lt.y,-A)}for(let $=0,at=L.length;$<at;$++){let lt=L[$];Et=gt[$];for(let Pt=0,pt=lt.length;Pt<pt;Pt++){let E=Z(lt[Pt],Et[Pt],it);ut(E.x,E.y,-A)}}}let re=g+x;for(let H=0;H<U;H++){let Y=f?Z(M[H],Vt[H],re):M[H];y?(I.copy(C.normals[0]).multiplyScalar(Y.x),T.copy(C.binormals[0]).multiplyScalar(Y.y),P.copy(v[0]).add(I).add(T),ut(P.x,P.y,P.z)):ut(Y.x,Y.y,0)}for(let H=1;H<=h;H++)for(let Y=0;Y<U;Y++){let A=f?Z(M[Y],Vt[Y],re):M[Y];y?(I.copy(C.normals[H]).multiplyScalar(A.x),T.copy(C.binormals[H]).multiplyScalar(A.y),P.copy(v[H]).add(I).add(T),ut(P.x,P.y,P.z)):ut(A.x,A.y,u/h*H)}for(let H=m-1;H>=0;H--){let Y=H/m,A=d*Math.cos(Y*Math.PI/2),it=g*Math.sin(Y*Math.PI/2)+x;for(let $=0,at=O.length;$<at;$++){let lt=Z(O[$],ct[$],it);ut(lt.x,lt.y,u+A)}for(let $=0,at=L.length;$<at;$++){let lt=L[$];Et=gt[$];for(let Pt=0,pt=lt.length;Pt<pt;Pt++){let E=Z(lt[Pt],Et[Pt],it);y?ut(E.x,E.y+v[h-1].y,v[h-1].x+A):ut(E.x,E.y,u+A)}}}nt(),ht();function nt(){let H=i.length/3;if(f){let Y=0,A=U*Y;for(let it=0;it<j;it++){let $=D[it];Ct($[2]+A,$[1]+A,$[0]+A)}Y=h+m*2,A=U*Y;for(let it=0;it<j;it++){let $=D[it];Ct($[0]+A,$[1]+A,$[2]+A)}}else{for(let Y=0;Y<j;Y++){let A=D[Y];Ct(A[2],A[1],A[0])}for(let Y=0;Y<j;Y++){let A=D[Y];Ct(A[0]+U*h,A[1]+U*h,A[2]+U*h)}}n.addGroup(H,i.length/3-H,0)}function ht(){let H=i.length/3,Y=0;_t(O,Y),Y+=O.length;for(let A=0,it=L.length;A<it;A++){let $=L[A];_t($,Y),Y+=$.length}n.addGroup(H,i.length/3-H,1)}function _t(H,Y){let A=H.length;for(;--A>=0;){let it=A,$=A-1;$<0&&($=H.length-1);for(let at=0,lt=h+m*2;at<lt;at++){let Pt=U*at,pt=U*(at+1),E=Y+it+Pt,b=Y+$+Pt,k=Y+$+pt,G=Y+it+pt;Ot(E,b,k,G)}}}function ut(H,Y,A){l.push(H),l.push(Y),l.push(A)}function Ct(H,Y,A){V(H),V(Y),V(A);let it=i.length/3,$=_.generateTopUV(n,i,it-3,it-2,it-1);ot($[0]),ot($[1]),ot($[2])}function Ot(H,Y,A,it){V(H),V(Y),V(it),V(Y),V(A),V(it);let $=i.length/3,at=_.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);ot(at[0]),ot(at[1]),ot(at[3]),ot(at[1]),ot(at[2]),ot(at[3])}function V(H){i.push(l[H*3+0]),i.push(l[H*3+1]),i.push(l[H*3+2])}function ot(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iy(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ia[i.type]().fromJSON(i)),new s(n,t.options)}},ny={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(f,1-g),new st(x,1-p)]:[new st(a,1-l),new st(h,1-u),new st(d,1-g),new st(m,1-p)]}};function iy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ds=class s extends kc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var aa=class s extends de{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new R,g=new st;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,v=_,y=_+n+1,C=_+n+2,T=_+1;a.push(v,y,T),a.push(y,C,T)}}this.setIndex(a),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hr=class s extends de{constructor(t=new zi([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new kt(i,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Oi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Oi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Oi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],v=_[0]+u,y=_[1]+u,C=_[2]+u;n.push(v,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sy(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function sy(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ht=class s extends de{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-v),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],C=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(v,y,T),(p!==n-1||l<Math.PI)&&d.push(y,C,T)}this.setIndex(d),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Je=class s extends de{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,_=(i+1)*d+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var la=class s extends de{constructor(t=new ea(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new st,h=new R,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),p()}function m(v){h=t.getPointAt(v/e,h);let y=o.normals[v],C=o.binormals[v];for(let T=0;T<=i;T++){let I=T/i*Math.PI*2,P=Math.sin(I),S=-Math.cos(I);l.x=S*y.x+P*C.x,l.y=S*y.y+P*C.y,l.z=S*y.z+P*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=i;y++){let C=(i+1)*(v-1)+(y-1),T=(i+1)*v+(y-1),I=(i+1)*v+y,P=(i+1)*(v-1)+y;g.push(C,T,P),g.push(T,I,P)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=i;y++)c.x=v/e,c.y=y/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ca=class extends pe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},kr=class extends $n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var De=class extends $n{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ry(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var js=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gc=class extends js{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-n;break;case Kh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,l=2*n-e;break;case Kh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+_*o[c+C]+v*o[l+C]+y*o[u+C];return r}},Wc=class extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xc=class extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case pc:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ry(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=pc;var ps=class extends Hn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Uo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Hn{};qc.prototype.ValueTypeName="color";var Yc=class extends Hn{};Yc.prototype.ValueTypeName="number";var Zc=class extends js{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Re.slerpFlat(r,0,o,c-a,o,c,l);return r}},ha=class extends Hn{InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Uo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Hn{};$c.prototype.ValueTypeName="vector";var Jc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},oy=new Jc,Kc=class{constructor(t){this.manager=t!==void 0?t:oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ua=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cl=new ie,tf=new R,ef=new R,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nf=new ie,br=new R,Pl=new R,Qc=class extends fa{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),n.position.copy(br),Pl.copy(n.position),Pl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pl),n.updateMatrixWorld(),i.makeTranslation(-br.x,-br.y,-br.z),nf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf)}},tr=class extends zr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jc=class extends fa{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var da=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=sf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function sf(){return performance.now()}var _h="\\[\\]\\.:\\/",ay=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",ly="[^"+_h.replace("\\.","")+"]",cy=/((?:WC+[\/:])*)/.source.replace("WC",Mh),hy=/(WCOD+)?/.source.replace("WCOD",ly),uy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),dy=new RegExp("^"+cy+hy+uy+fy+"$"),py=["material","materials","bones","map"],th=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ay,"")}static parseTrackName(t){let e=dy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);py.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=th;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},my=new Qs(-1,1,1,-1,0,1),bh=class extends de{constructor(){super(),this.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new kt([0,2,0,0,2,0],2))}},gy=new bh,Wi=class{constructor(t){this._mesh=new wt(gy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,my)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var va=class extends Mn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vi.clone(t.uniforms),this.material=new pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Wr=class extends Mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},_a=class extends Mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ma=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new va(ya),this.copyPass.material.blending=Yn,this.clock=new da}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wr!==void 0&&(o instanceof Wr?n=!0:o instanceof _a&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ba=class extends Mn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Pf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ir=class s extends Mn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Ze(r,o,{type:_n});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ze(r,o,{type:_n});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pf;this.highPassUniforms=Vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ya;this.copyUniforms=Vi.clone(h.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ee,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new jt,this.fsQuad=new Wi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ir.BlurDirectionX=new st(1,0);ir.BlurDirectionY=new st(0,1);var If={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sa=class extends Mn{constructor(){super();let t=If;this.uniforms=Vi.clone(t.uniforms),this.material=new ca({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Gr&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Mi=[{id:"red",name:"red",hex:15742543,css:"#ff5066",symbol:"heart"},{id:"green",name:"green",hex:3130478,css:"#3ddc84",symbol:"tree"},{id:"blue",name:"blue",hex:4033535,css:"#5aa2ff",symbol:"flake"},{id:"gold",name:"yellow",hex:16760366,css:"#ffcf4a",symbol:"star"}],bi=4,kn=[{lat:40,lon:10,color:0,yaw:.4},{lat:35,lon:130,color:1,yaw:2.2},{lat:42,lon:250,color:2,yaw:4.1},{lat:-5,lon:70,color:3,yaw:1.2},{lat:-10,lon:190,color:0,yaw:5.3},{lat:0,lon:310,color:1,yaw:3},{lat:-48,lon:20,color:2,yaw:.9},{lat:-48,lon:150,color:3,yaw:2.9}],Sh={lat:-50,lon:265},Lf=[{lat:-86,lon:0},{lat:-78,lon:120},{lat:14,lon:30},{lat:10,lon:245},{lat:-22,lon:120}],rn={speed:9.2,boostSpeed:13.5,accel:9,pickupRadius:1.45,houseRadius:1.75,carry:4,booRadius:4.4,booCooldown:2.4,streakWindow:5.5},We={pickup:10,airCatch:40,deliver:100,streakStep:50,house:500,scare:75,rescue:150,candy:25,magic:150,timeBonus:20},sr=[{date:"December 22",blurb:"The Humbugs pulled every plug in town, and Santa\u2019s sleigh sprang a leak!",need:2,duration:165,spawnEvery:1.8,maxField:7,humbug:{first:4,every:17,max:2,speed:2.2,chew:7.5},snatch:0,blizzard:!1},{date:"December 23",blurb:"More wishes tonight. And watch out for sneaky blue Snatchers!",need:3,duration:165,spawnEvery:1.6,maxField:8,humbug:{first:4,every:10,max:4,speed:2.8,chew:6},snatch:.3,blizzard:!1},{date:"Christmas Eve",blurb:"The big night. A blizzard is rolling in and the Humbugs are grumpier than ever.",need:3,duration:180,spawnEvery:1.5,maxField:8,humbug:{first:3,every:7.5,max:6,speed:3.2,chew:5.2},snatch:.33,blizzard:!0}];function Df(s){if(s<=sr.length)return{...sr[s-1],n:s,finale:s===sr.length};let t=s-sr.length;return{...sr[sr.length-1],n:s,finale:!1,date:`Bonus night ${t}`,blurb:"The Humbugs never learn. How long can you keep the lights on?",need:Math.min(5,3+Math.floor((t+1)/2)),duration:Math.max(150,185-t*5),humbug:{first:2,every:Math.max(3.8,7-t*.55),max:Math.min(10,6+t),speed:Math.min(4.6,3.3+t*.2),chew:Math.max(3.4,5-t*.25)},snatch:Math.min(.45,.35+t*.02)}}var Uf=[{id:"ribbon",name:"Extra-Long Ribbon",text:"Carry 2 more presents at once.",icon:"\u{1F380}",max:2},{id:"cocoa",name:"Hot Cocoa",text:"Float 14% faster.",icon:"\u2615",max:3},{id:"lungs",name:"Big Boo",text:"Your BOO reaches 30% farther.",icon:"\u{1F47B}",max:2},{id:"breath",name:"Quick Breath",text:"BOO recharges 30% faster.",icon:"\u{1F4A8}",max:2},{id:"magnet",name:"Jingle Magnet",text:"Presents zip to you from much farther away.",icon:"\u{1F514}",max:2},{id:"globe",name:"Shaky Hands",text:"The snow globe SHAKE charges 45% faster.",icon:"\u{1F52E}",max:2},{id:"owl",name:"Night Owl",text:"25 more seconds before sunrise, every night.",icon:"\u{1F989}",max:3},{id:"lucky",name:"Lucky Wrapping",text:"Lots more magic presents that fit any house.",icon:"\u2728",max:2},{id:"streak",name:"Ho-Ho-Hold It",text:"Your HO HO HO streak lasts 60% longer.",icon:"\u{1F385}",max:2},{id:"snowmen",name:"Brave Snowmen",text:"Snowmen shout BOO at Humbugs that wander close.",icon:"\u26C4",max:1}],wh="boo-ho-ho.v1";var ke=s=>440*Math.pow(2,(s-69)/12),xy={G:{bass:43,pad:[59,62,67]},Em:{bass:40,pad:[59,64,67]},C:{bass:48,pad:[60,64,67]},D:{bass:50,pad:[62,66,69]},Am:{bass:45,pad:[60,64,69]},B7:{bass:47,pad:[59,63,66,69]},GB:{bass:47,pad:[59,62,67]}},yy=[["G"],["Em"],["C"],["D"],["G"],["B7","Em"],["C","D"],["G"],["C"],["GB"],["Am"],["D"],["Em"],["C"],["Am","D"],["G"]],vy=[[[0,74,2],[2,71,1],[3,74,1],[4,79,4]],[[0,76,3],[3,74,1],[4,71,4]],[[0,72,2],[2,76,1],[3,79,1],[4,76,2],[6,72,2]],[[0,74,2],[2,78,1],[3,81,1],[4,78,2],[6,74,2]],[[0,79,2],[2,83,1],[3,81,1],[4,79,2],[6,74,2]],[[0,75,2],[2,78,2],[4,76,4]],[[0,72,1],[1,74,1],[2,76,2],[4,74,1],[5,76,1],[6,78,2]],[[0,79,6]],[[0,76,2],[2,76,1],[3,74,1],[4,72,2],[6,76,2]],[[0,74,2],[2,74,1],[3,72,1],[4,71,2],[6,74,2]],[[0,72,2],[2,72,1],[3,71,1],[4,69,2],[6,72,2]],[[0,71,2],[2,69,2],[4,74,4]],[[0,79,2],[2,76,1],[3,79,1],[4,83,4]],[[0,81,2],[2,79,1],[3,76,1],[4,72,4]],[[0,69,1],[1,71,1],[2,72,2],[4,74,1],[5,76,1],[6,78,2]],[[0,79,2],[2,74,2],[4,79,4]]],Eh=[0,2,4,7,9,12,14,16,19,21,24],wa=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.mode="off",this.intensity=0,this.tension=!1,this.step=0,this.nextTime=0,this.timer=null,this.layer={}}unlock(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;try{let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.ctx=new t,n=this.master=e.createGain();n.gain.value=.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=5,i.attack.value=.004,i.release.value=.22,n.connect(i).connect(e.destination),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicOn?1.15:0,this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxOn?.95:0,this.musicBus.connect(n),this.sfxBus.connect(n);let r=Math.floor(e.sampleRate*1.9),o=e.createBuffer(2,r,e.sampleRate);for(let u=0;u<2;u++){let f=o.getChannelData(u);for(let d=0;d<r;d++){let g=d/r;f[d]=(Math.random()*2-1)*Math.pow(1-g,2.6)*(g<.012?g/.012:1)}}let a=e.createConvolver();a.buffer=o;let l=e.createGain();l.gain.value=.34,this.reverb=e.createGain(),this.reverb.connect(a).connect(l).connect(n);let c=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,c,e.sampleRate);let h=this.noiseBuf.getChannelData(0);for(let u=0;u<c;u++)h[u]=Math.random()*2-1;for(let u of["pad","bass","bells","lead","perc","sleigh"]){let f=e.createGain();f.gain.value=0,f.connect(this.musicBus),this.layer[u]=f}return this.timer=setInterval(()=>this.schedule(),25),this.applyLayers(.05),e.state==="suspended"&&e.resume().catch(()=>{}),!0}catch{return this.ctx=null,!1}}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setMusic(t){this.musicOn=t,this.ctx&&this.musicBus.gain.setTargetAtTime(t?1.15:0,this.ctx.currentTime,.08)}setSfx(t){this.sfxOn=t,this.ctx&&this.sfxBus.gain.setTargetAtTime(t?.95:0,this.ctx.currentTime,.05)}setMode(t){t!==this.mode&&(this.mode=t,this.step=0,this.ctx&&(this.nextTime=this.ctx.currentTime+.12),this.applyLayers(.4))}setIntensity(t){t=Math.max(0,Math.min(3,t)),t!==this.intensity&&(this.intensity=t,this.applyLayers(1.2))}setTension(t){this.tension=t}applyLayers(t){if(!this.ctx)return;let e=this.ctx.currentTime,n=this.intensity,i;this.mode==="title"?i={pad:.5,bass:0,bells:0,lead:.55,perc:0,sleigh:.25}:this.mode==="game"?i={pad:.42,bass:.6,bells:n>=1?.4:0,lead:n>=2?.55:0,perc:n>=1?.55:.25,sleigh:.3+.12*n}:i={pad:0,bass:0,bells:0,lead:0,perc:0,sleigh:0};for(let r in i)this.layer[r].gain.setTargetAtTime(i[r],e,t)}schedule(){let t=this.ctx;if(!t||t.state!=="running"||this.mode==="off")return;this.nextTime<t.currentTime-.3&&(this.nextTime=t.currentTime+.05);let n=60/(this.mode==="title"?84:this.tension?124:110),i=this.mode==="title"?.54:.6;for(;this.nextTime<t.currentTime+.14;){let r=this.step%128,o=(r%2===0?i:1-i)*n;this.playStep(r,this.nextTime,n),this.nextTime+=o,this.step++}}playStep(t,e,n){let i=(t>>3)%16,r=t%8,o=yy[i],a=xy[o.length===2&&r>=4?o[1]:o[0]],l=n/2,c=this.layer;if(r===0||o.length===2&&r===4){let u=(o.length===2?2:4)*n;for(let f of a.pad)this.padNote(ke(f),e,u,c.pad)}(r===0||r===4)&&this.pluck(ke(a.bass),e,.34,.5,c.bass),(r===3||r===7)&&this.pluck(ke(a.bass+7),e,.18,.22,c.bass);let h=a.pad;(r%2===1||r===0)&&this.bell(ke(h[(r+i)%h.length]+12),e,.085,.5,c.bells);for(let[u,f,d]of vy[i])u===r&&(this.bell(ke(f),e,.17,.35+d*l*1.1,c.lead,!0),this.intensity>=3&&this.mode==="game"&&this.bell(ke(f+12),e+.01,.05,.4,c.lead));(r===0||r===4)&&this.kick(e,c.perc),(r===2||r===6)&&this.brush(e,.16,c.perc),this.tension&&r%2===1&&this.brush(e,.05,c.perc),this.jingle(e,r%2===0?.11:.05,c.sleigh)}bell(t,e,n,i,r,o=!1){let a=this.ctx,l=a.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(n,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+i),l.connect(r);let c=a.createGain();c.gain.value=.5,l.connect(c).connect(this.reverb);let h=a.createOscillator();h.type="sine",h.frequency.value=t,h.connect(l),h.start(e),h.stop(e+i+.05);let u=a.createOscillator(),f=a.createGain();if(u.type="sine",u.frequency.value=t*2.005,f.gain.setValueAtTime(o?.42:.28,e),f.gain.exponentialRampToValueAtTime(.001,e+i*.55),u.connect(f).connect(l),u.start(e),u.stop(e+i+.05),o){let d=a.createOscillator(),g=a.createGain();d.type="triangle",d.frequency.value=t*4.02,g.gain.setValueAtTime(.16,e),g.gain.exponentialRampToValueAtTime(.001,e+.09),d.connect(g).connect(l),d.start(e),d.stop(e+.12)}}pluck(t,e,n,i,r){let o=this.ctx,a=o.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(n,e+.012),a.gain.exponentialRampToValueAtTime(1e-4,e+i);let l=o.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(1400,e),l.frequency.exponentialRampToValueAtTime(320,e+i);let c=o.createOscillator();c.type="triangle",c.frequency.value=t;let h=o.createOscillator();h.type="sine",h.frequency.value=t*2;let u=o.createGain();u.gain.value=.5,c.connect(l),h.connect(u).connect(l),l.connect(a).connect(r),c.start(e),h.start(e),c.stop(e+i+.05),h.stop(e+i+.05)}padNote(t,e,n,i){let r=this.ctx,o=r.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.05,e+.35),o.gain.setValueAtTime(.05,e+n-.1),o.gain.linearRampToValueAtTime(1e-4,e+n+.5);let a=r.createBiquadFilter();a.type="lowpass",a.frequency.value=1100,a.Q.value=.4;for(let c of[-6,5]){let h=r.createOscillator();h.type="sawtooth",h.frequency.value=t,h.detune.value=c,h.connect(a),h.start(e),h.stop(e+n+.6)}a.connect(o).connect(i);let l=r.createGain();l.gain.value=.6,o.connect(l).connect(this.reverb)}noise(t,e,n,{type:i="bandpass",f0:r=2e3,f1:o=r,q:a=1,dest:l=this.sfxBus,attack:c=.004,verb:h=0}={}){let u=this.ctx,f=u.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0;let d=u.createBiquadFilter();d.type=i,d.Q.value=a,d.frequency.setValueAtTime(r,t),o!==r&&d.frequency.exponentialRampToValueAtTime(o,t+e);let g=u.createGain();if(g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(n,t+c),g.gain.exponentialRampToValueAtTime(1e-4,t+e),f.connect(d).connect(g).connect(l),h){let x=u.createGain();x.gain.value=h,g.connect(x).connect(this.reverb)}f.start(t,Math.random()*1.5),f.stop(t+e+.05)}tone(t,e,n,{type:i="sine",f0:r=440,f1:o=r,dest:a=this.sfxBus,attack:l=.005,verb:c=0,vib:h=0,vibRate:u=7}={}){let f=this.ctx,d=f.createOscillator();if(d.type=i,d.frequency.setValueAtTime(r,t),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(1,o),t+e),h){let x=f.createOscillator(),m=f.createGain();x.frequency.value=u,m.gain.value=h,x.connect(m).connect(d.frequency),x.start(t),x.stop(t+e+.05)}let g=f.createGain();if(g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(n,t+l),g.gain.exponentialRampToValueAtTime(1e-4,t+e),d.connect(g).connect(a),c){let x=f.createGain();x.gain.value=c,g.connect(x).connect(this.reverb)}return d.start(t),d.stop(t+e+.05),d}kick(t,e){this.tone(t,.16,.5,{f0:130,f1:48,dest:e})}brush(t,e,n){this.noise(t,.09,e,{type:"highpass",f0:3200,dest:n})}jingle(t,e,n=this.sfxBus){this.noise(t,.07,e,{type:"bandpass",f0:7400+Math.random()*900,q:7,dest:n}),this.noise(t+.012,.05,e*.6,{type:"bandpass",f0:9800,q:9,dest:n})}play(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.sfxOn)return;let n=this.ctx.currentTime+.005,i=this.sfxBus,r=783.99;switch(t){case"click":this.tone(n,.06,.4,{type:"triangle",f0:900,f1:600});break;case"pickup":{let o=Eh[Math.min(e,Eh.length-1)];this.bell(ke(72+o),n,.2,.3,i),this.noise(n,.03,.05,{type:"highpass",f0:5e3});break}case"full":this.tone(n,.09,.12,{type:"square",f0:240,f1:180});break;case"deliver":{let o=Eh[Math.min(e,7)],a=ke(67+o);this.bell(a,n,.2,.5,i,!0),this.bell(a*1.5,n+.07,.16,.6,i,!0),this.jingle(n,.12),this.jingle(n+.09,.09),this.noise(n,.22,.07,{f0:600,f1:2600,q:1.2});break}case"house":{[0,4,7,12,16,19,24].forEach((o,a)=>this.bell(ke(67+o),n+a*.07,.2,.9,i,!0)),this.noise(n+.1,.9,.06,{type:"highpass",f0:6e3,verb:.6});for(let o=0;o<6;o++)this.jingle(n+o*.085,.1);break}case"whoosh":this.noise(n,.3,.38,{f0:500,f1:3200,q:.9});break;case"boo":{let o=this.ctx,a=o.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(250,n),a.frequency.exponentialRampToValueAtTime(410,n+.07),a.frequency.exponentialRampToValueAtTime(205,n+.5);let l=o.createOscillator(),c=o.createGain();l.frequency.value=9,c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(14,n+.4),l.connect(c).connect(a.frequency);let h=o.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.exponentialRampToValueAtTime(.9,n+.03),h.gain.setValueAtTime(.9,n+.25),h.gain.exponentialRampToValueAtTime(1e-4,n+.58);for(let[f,d,g]of[[340,5,1],[760,7,.45]]){let x=o.createBiquadFilter();x.type="bandpass",x.frequency.value=f,x.Q.value=d;let m=o.createGain();m.gain.value=g,a.connect(x).connect(m).connect(h)}h.connect(i);let u=o.createGain();u.gain.value=.5,h.connect(u).connect(this.reverb),a.start(n),l.start(n),a.stop(n+.65),l.stop(n+.65),this.tone(n,.3,.55,{f0:120,f1:42}),this.noise(n,.4,.16,{f0:300,f1:2400,q:.7,verb:.4});break}case"bah":this.tone(n,.2,.2,{type:"square",f0:190,f1:105,vib:12,vibRate:30}),this.tone(n+.02,.16,.1,{type:"sawtooth",f0:380,f1:200});break;case"eek":this.tone(n,.16,.16,{type:"triangle",f0:700,f1:1700}),this.tone(n+.14,.2,.12,{type:"triangle",f0:1700,f1:900,vib:60,vibRate:22});break;case"poof":this.noise(n,.3,.2,{type:"lowpass",f0:2600,f1:240,q:.6}),this.tone(n,.14,.1,{f0:520,f1:160});break;case"chew":this.noise(n,.05,.3,{f0:1500+Math.random()*900,q:3});break;case"unplug":this.tone(n,.5,.22,{type:"sawtooth",f0:420,f1:55}),this.noise(n,.08,.18,{type:"highpass",f0:3e3});break;case"relight":this.tone(n,.22,.14,{type:"triangle",f0:240,f1:980}),[0,7,12].forEach((o,a)=>this.bell(ke(74+o),n+.12+a*.06,.14,.6,i));break;case"steal":this.tone(n,.1,.14,{type:"square",f0:520,f1:500}),this.tone(n+.1,.16,.14,{type:"square",f0:392,f1:370});break;case"candy":this.bell(ke(88+e%5*2),n,.1,.18,i);break;case"magic":[0,4,7,11,14,19].forEach((o,a)=>this.bell(ke(79+o),n+a*.045,.13,.7,i,!0));break;case"land":this.noise(n,.12,.3,{type:"lowpass",f0:900,f1:200}),this.tone(n,.1,.16,{f0:190,f1:90});break;case"drop":this.tone(n,.3,.07,{type:"sine",f0:1500,f1:700,verb:.5});break;case"shakeReady":[0,4,7,12].forEach((o,a)=>this.bell(ke(79+o),n+a*.05,.15,.5,i,!0));break;case"shake":{this.noise(n,1.6,.4,{type:"lowpass",f0:180,f1:90,q:.8}),this.noise(n,1.9,.22,{f0:400,f1:3600,q:.6,verb:.6}),this.tone(n,.7,.4,{f0:90,f1:36});for(let o=0;o<16;o++)this.jingle(n+o*.08,.13-o*.005);[0,7,12,19,24].forEach((o,a)=>this.bell(ke(67+o),n+.3+a*.09,.16,1.2,i,!0));break}case"tick":this.tone(n,.05,.16,{type:"square",f0:e?1500:1100,f1:900});break;case"card":this.noise(n,.2,.08,{f0:900,f1:3e3,q:1}),this.bell(r,n+.06,.16,.8,i,!0);break;case"go":this.bell(r,n,.2,.5,i,!0),this.bell(r*1.5,n+.1,.2,.5,i,!0),this.bell(r*2,n+.2,.24,1,i,!0);break;case"lightsOut":this.tone(n,1.1,.26,{type:"sawtooth",f0:330,f1:40}),this.tone(n,1.1,.14,{type:"square",f0:660,f1:60});break;case"star":this.tone(n,.07,.3,{f0:300,f1:80}),this.bell(ke(79+e*4),n,.24,.9,i,!0),this.noise(n,.12,.12,{type:"highpass",f0:4e3});break;case"count":this.tone(n,.04,.08,{type:"triangle",f0:1200+e*40,f1:1e3});break;case"unwrap":this.noise(n,.25,.14,{f0:1200,f1:5e3,q:.8}),[0,4,7,12].forEach((o,a)=>this.bell(ke(72+o),n+.12+a*.06,.16,.7,i,!0));break;case"firework":this.noise(n,.5,.16,{type:"lowpass",f0:3e3,f1:300,verb:.7}),this.tone(n,.25,.2,{f0:160,f1:50});break;case"win":{[67,71,74,79,74,79,83,86].forEach((a,l)=>this.bell(ke(a),n+l*.11,.22,1.1,i,!0)),[55,59,62,67,71].forEach(a=>this.bell(ke(a+12),n+.95,.14,2.2,i,!0));for(let a=0;a<12;a++)this.jingle(n+a*.11,.1);break}case"fail":[74,71,67,64].forEach((o,a)=>this.bell(ke(o),n+a*.22,.18,1,i,!0)),this.tone(n+.9,.9,.12,{type:"triangle",f0:196,f1:147});break;case"hoho":for(let o=0;o<3;o++)this.tone(n+o*.22,.18,.26,{type:"sawtooth",f0:150-o*12,f1:110-o*10,vib:5,vibRate:12}),this.noise(n+o*.22,.12,.05,{f0:700,q:2});break;default:break}}};var Ea=class{constructor(t,e){this.x=0,this.y=0,this.enabled=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.keys=new Set,this.queue={},this.px=0,this.py=0,this.pointer=null,this.stickEl=e,this.nub=e.firstElementChild,this.padHeld={},this.onAny=null,addEventListener("keydown",i=>{if(i.repeat){(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault();return}switch(this.keys.add(i.code),this.touch=!1,i.code){case"Space":case"KeyJ":this.queue.boo=!0;break;case"ShiftLeft":case"ShiftRight":case"KeyE":case"KeyK":this.queue.shake=!0;break;case"KeyP":case"Escape":this.queue.pause=!0;break;case"KeyM":this.queue.mute=!0;break;case"Enter":this.queue.confirm=!0;break}i.code==="Space"&&(this.queue.confirm=!0),(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault(),this.onAny&&this.onAny()}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>{this.keys.clear(),this.release()}),t.addEventListener("pointerdown",i=>{if(this.onAny&&this.onAny(),!(!this.enabled||this.pointer!==null)){this.pointer=i.pointerId,this.touch=i.pointerType!=="mouse",this.ox=i.clientX,this.oy=i.clientY,this.px=this.py=0;try{t.setPointerCapture(i.pointerId)}catch{}this.stickEl.style.transform=`translate(${this.ox}px, ${this.oy}px)`,this.nub.style.transform="translate(0px, 0px)",this.stickEl.classList.add("on"),i.preventDefault()}}),t.addEventListener("pointermove",i=>{if(i.pointerId!==this.pointer)return;let r=i.clientX-this.ox,o=i.clientY-this.oy,a=Math.hypot(r,o);if(a>58){let u=a-58;this.ox+=r/a*u,this.oy+=o/a*u,r=r/a*58,o=o/a*58,this.stickEl.style.transform=`translate(${this.ox}px, ${this.oy}px)`}this.nub.style.transform=`translate(${r}px, ${o}px)`;let l=.12,c=Math.min(1,a/58),h=c<l?0:(c-l)/(1-l)/(c||1);this.px=r/58*h,this.py=-o/58*h});let n=i=>{i.pointerId===this.pointer&&this.release()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",i=>i.preventDefault())}release(){this.pointer=null,this.px=this.py=0,this.stickEl.classList.remove("on")}take(t){let e=this.queue[t];return this.queue[t]=!1,!!e}clear(){this.queue={}}update(){let t=this.keys,e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0);e+=this.px,n+=this.py;let i=null;try{i=navigator.getGamepads?navigator.getGamepads():null}catch{i=null}if(i)for(let o of i){if(!o||!o.connected)continue;let a=Math.abs(o.axes[0])>.18?o.axes[0]:0,l=Math.abs(o.axes[1])>.18?o.axes[1]:0;e+=a+((o.buttons[15]?.pressed?1:0)-(o.buttons[14]?.pressed?1:0)),n+=-l+((o.buttons[12]?.pressed?1:0)-(o.buttons[13]?.pressed?1:0));let c=(h,u,f)=>{let d=!!o.buttons[h]?.pressed;d&&!this.padHeld[h]&&(this.queue[u]=!0,f&&(this.queue[f]=!0),this.touch=!1,this.onAny&&this.onAny()),this.padHeld[h]=d};c(0,"boo","confirm"),c(2,"shake"),c(1,"shake"),c(9,"pause");break}let r=Math.hypot(e,n);r>1&&(e/=r,n/=r),this.x=this.enabled?e:0,this.y=this.enabled?n:0}};function Ff(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Nf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Nf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Nf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ye(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Bf(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,v=a.length;_<v;_++){let y=a[_],C=s.attributes[y];l[y]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=s.morphAttributes[y];T&&(c[y]||(c[y]=[]),T.forEach((I,P)=>{let S=new I.array.constructor(I.count*I.itemSize);c[y][P]=new I.constructor(S,I.itemSize,I.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let _=0;_<r;_++){let v=n?n.getX(_):_,y="";for(let C=0,T=a.length;C<T;C++){let I=a[C],P=s.getAttribute(I),S=P.itemSize;for(let M=0;M<S;M++)y+=`${~~(P[u[M]](v)*x+m)},`}if(y in e)h.push(e[y]);else{for(let C=0,T=a.length;C<T;C++){let I=a[C],P=s.getAttribute(I),S=s.morphAttributes[I],M=P.itemSize,L=l[I],z=c[I];for(let D=0;D<M;D++){let O=u[D],Z=f[D];if(L[Z](o,P[O](v)),S)for(let U=0,j=S.length;U<j;U++)z[U][Z](o,S[U][O](v))}}e[y]=o,h.push(o),o++}}let p=s.clone();for(let _ in s.attributes){let v=l[_];if(p.setAttribute(_,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),_ in c)for(let y=0;y<c[_].length;y++){let C=c[_][y];p.morphAttributes[_][y]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return p.setIndex(h),p}var Gt=Math.PI*2,$t=(s,t=0,e=1)=>s<t?t:s>e?e:s,Me=(s,t,e)=>s+(t-s)*e,Xi=(s,t,e)=>{let n=$t((e-s)/(t-s));return n*n*(3-2*n)},pn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Te=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s);function Hf(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Kn={inQuad:s=>s*s,outQuad:s=>1-(1-s)*(1-s),inOutQuad:s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,inCubic:s=>s*s*s,outCubic:s=>1-Math.pow(1-s,3),inOutCubic:s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,outBack:s=>1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2),outElastic:s=>s===0?0:s===1?1:Math.pow(2,-10*s)*Math.sin((s*10-.75)*(Gt/3))+1},ze=class{constructor(t=0,e=160,n=14){this.x=t,this.v=0,this.target=t,this.k=e,this.c=n}update(t){let e=t*.5;for(let n=0;n<2;n++)this.v+=(-this.k*(this.x-this.target)-this.c*this.v)*e,this.x+=this.v*e;return this.x}kick(t){this.v+=t}snap(t){this.x=this.target=t,this.v=0}},Ta=new R,rr=new R,Si=new R,Of=new ie;function Aa(s,t,e=new R){let n=s*Math.PI/180,i=t*Math.PI/180;return e.set(Math.cos(n)*Math.cos(i),Math.sin(n),Math.cos(n)*Math.sin(i))}function Xe(s,t=new R){return Math.abs(s.y)<.9?t.set(0,1,0):t.set(1,0,0),t.addScaledVector(s,-t.dot(s)).normalize()}function on(s,t,e=new R){e.copy(t).addScaledVector(s,-t.dot(s));let n=e.length();return n<1e-6?Xe(s,e):e.multiplyScalar(1/n)}function ce(s,t){return Math.acos($t(s.dot(t),-1,1))}function gs(s,t,e){let n=Math.cos(e),i=Math.sin(e);return s.multiplyScalar(n).addScaledVector(t,i).normalize()}function an(s,t,e=new Re){return rr.copy(s).normalize(),Si.copy(t).addScaledVector(rr,-t.dot(rr)),Si.lengthSq()<1e-8?Xe(rr,Si):Si.normalize(),Ta.crossVectors(rr,Si),Of.makeBasis(Ta,rr,Si),e.setFromRotationMatrix(Of)}function bn(s,t,e=new R){return Xe(s,Si),Ta.crossVectors(s,Si),e.copy(Si).multiplyScalar(Math.cos(t)).addScaledVector(Ta,Math.sin(t)).normalize()}function qi(s=Math.random,t=new R){let e=s()*2-1,n=s()*Gt,i=Math.sqrt(1-e*e);return t.set(i*Math.cos(n),e,i*Math.sin(n))}var Xr=new Q;function An(s,t){let e=s.index?s.toNonIndexed():s;e.attributes.uv&&e.deleteAttribute("uv");let n=e.attributes.position,i=e.attributes.normal,r=new Float32Array(n.count*3),o=typeof t=="function";o||Xr.set(t);for(let a=0;a<n.count;a++)o&&t(Xr,n.getX(a),n.getY(a),n.getZ(a),i.getX(a),i.getY(a),i.getZ(a)),r[a*3]=Xr.r,r[a*3+1]=Xr.g,r[a*3+2]=Xr.b;return e.setAttribute("color",new ye(r,3)),e}function _y(s,{p:t=[0,0,0],r:e=[0,0,0],s:n=[1,1,1]}={}){return(n[0]!==1||n[1]!==1||n[2]!==1)&&s.scale(n[0],n[1],n[2]),e[0]&&s.rotateX(e[0]),e[1]&&s.rotateY(e[1]),e[2]&&s.rotateZ(e[2]),(t[0]||t[1]||t[2])&&s.translate(t[0],t[1],t[2]),s}function et(s,t,e){return _y(An(s,t),e)}function be(s){let t=Ff(s,!1);for(let e of s)e.dispose();return t}function Rn(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Ko(n);return i.colorSpace=fn,i.anisotropy=4,i}function Yi(s,t){return Rn(s,s,e=>{let n=e.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);for(let[i,r]of t)n.addColorStop(i,r);e.fillStyle=n,e.fillRect(0,0,s,s)})}var kf={heart:{d:"M12 20.5C6.5 16.6 3.5 13.4 3.5 9.6 3.5 6.9 5.6 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.4 0 4.5 1.9 4.5 4.6 0 3.8-3 7-8.5 10.9z"},tree:{d:"M12 2.5l4.6 6.2h-2.3l4.2 5.6h-2.6l3.6 4.7h-5.3V22h-4.4v-3H4.5l3.6-4.7H5.5l4.2-5.6H7.4z"},flake:{d:"M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M12 6l-2.2-2.2M12 6l2.2-2.2M12 18l-2.2 2.2M12 18l2.2 2.2",stroke:2.6},star:{d:"M12 2.6l2.8 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.8 3.2 1.3-6.5L2.6 9.4l6.6-.8z"},magic:{d:"M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4zM18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"}};function Ra(s,t,e,n,i,r="#fff"){let o=kf[t];s.save(),s.translate(e-i/2,n-i/2),s.scale(i/24,i/24);let a=new Path2D(o.d);o.stroke?(s.strokeStyle=r,s.lineWidth=o.stroke,s.lineCap="round",s.stroke(a)):(s.fillStyle=r,s.fill(a)),s.restore()}function Ca(s,t="currentColor"){let e=kf[s],n=e.stroke?`fill="none" stroke="${t}" stroke-width="${e.stroke}" stroke-linecap="round"`:`fill="${t}"`;return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e.d}" ${n}/></svg>`}var Bt=s=>document.getElementById(s),Pa=s=>Math.round(s).toLocaleString("en-US"),La=s=>{let t=Math.max(0,Math.ceil(s));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function xs(s,t){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}var Ia=class{constructor(t){this.h=t,this.app=Bt("app"),this.labels=Bt("labels"),this.el={hud:Bt("hud"),title:Bt("title"),card:Bt("card"),results:Bt("results"),perks:Bt("perks"),pause:Bt("pause"),time:Bt("time"),timer:Bt("timer"),fill:Bt("time-fill"),score:Bt("score"),garland:Bt("garland"),combo:Bt("combo"),comboText:Bt("combo-text"),comboMult:Bt("combo-mult"),comboBar:Bt("combo-bar"),toast:Bt("toast"),hint:Bt("hint"),hintText:Bt("hint-text"),carry:Bt("carry"),boo:Bt("btn-boo"),shake:Bt("btn-shake"),tint:Bt("tint"),flash:Bt("flash"),best:Bt("best"),sound:Bt("btn-sound")},this.scoreShown=0,this.scoreTarget=0,this.cache={},this.timers=[],this.bulbs=kn.map((r,o)=>{let a=Mi[r.color],l=(o+.5)/kn.length,c=document.createElement("div");return c.className="bulb",c.style.setProperty("--c",a.css),c.style.setProperty("--sag",(68*l*(1-l)).toFixed(1)),c.innerHTML=`<span class="cap"></span><span class="glass">${Ca(a.symbol,"#fff")}</span><span class="pips"></span>`,this.el.garland.appendChild(c),{el:c,pips:c.querySelector(".pips"),key:""}});let e=(r,o)=>Array.from({length:o},()=>{let a=document.createElement("div");return a.className=r,a.style.display="none",this.labels.appendChild(a),a});this.pops=e("pop",18),this.popI=0,this.bubbles=e("bubble",8),this.bubI=0,this.hlabels=kn.map(r=>{let o=Mi[r.color],a=document.createElement("div");return a.className="hlabel",a.style.setProperty("--c",o.css),a.innerHTML=`${Ca(o.symbol,"#fff")}<span style="display:flex;gap:3px"></span>`,this.labels.appendChild(a),{el:a,pips:a.lastElementChild,key:"",on:!1}}),this.arrowEls=Array.from({length:10},()=>{let r=document.createElement("div");return r.className="arrow",r.innerHTML='<i class="ptr"></i><span class="ico"></span>',this.labels.appendChild(r),{el:r,ptr:r.firstElementChild,ico:r.lastElementChild,key:"",on:!1}});let n=(r,o)=>Bt(r).addEventListener("click",a=>{a.preventDefault(),this.h.click&&this.h.click(),o(a)});n("btn-play",()=>this.h.play()),n("btn-pause",()=>this.h.pause()),n("btn-resume",()=>this.h.resume()),n("btn-restart",()=>this.h.restart()),n("btn-quit",()=>this.h.quit()),n("btn-go",()=>this.h.go()),n("btn-next",()=>this.h.next()),n("btn-retry",()=>this.h.retry()),n("btn-sound",()=>this.h.mute()),n("tog-music",()=>this.h.music()),n("tog-sfx",()=>this.h.sfx()),n("tog-quality",()=>this.h.quality());let i=(r,o)=>{r.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),r.classList.add("down"),o()});let a=()=>r.classList.remove("down");r.addEventListener("pointerup",a),r.addEventListener("pointerleave",a),r.addEventListener("pointercancel",a),r.tabIndex=-1};i(this.el.boo,()=>this.h.boo()),i(this.el.shake,()=>this.h.shake())}later(t,e){let n=setTimeout(()=>{this.timers=this.timers.filter(i=>i!==n),t()},e);this.timers.push(n)}clearTimers(){for(let t of this.timers)clearTimeout(t);this.timers=[]}loaded(){Bt("loading").classList.add("gone"),setTimeout(()=>Bt("loading").hidden=!0,700)}confirm(){let t=this.el;return t.title.hidden?t.card.hidden?t.results.hidden?t.pause.hidden?!1:(this.h.resume(),!0):(Bt("btn-next").hidden?this.h.retry():this.h.next(),!0):(this.h.go(),!0):(this.h.play(),!0)}showTitle(t,e){this.el.title.hidden=!t,t&&(this.el.best.textContent=e&&e.score>0?`Best score ${Pa(e.score)}  \xB7  reached night ${e.night}`:"")}showHud(t){if(this.el.hud.hidden=!t,!t){for(let e of this.hlabels)this.setOn(e,!1);for(let e of this.arrowEls)this.setOn(e,!1);this.hint(null),this.combo(0,0)}}setSound(t){this.el.sound.setAttribute("aria-pressed",t?"true":"false")}card(t,e){Bt("card-night").textContent=t.n<=3?`Night ${t.n} of 3`:`Bonus night ${t.n-3}`,Bt("card-date").textContent=t.n<=3?t.date:"Boxing Night",Bt("card-blurb").textContent=t.blurb,Bt("card-houses").textContent=kn.length,Bt("card-need").textContent=t.need,Bt("card-time").textContent=e,this.el.card.hidden=!1}hideCard(){this.el.card.hidden=!0}results(t){this.clearTimers();let e=this.el.results;Bt("res-ribbon").textContent=t.ribbon,Bt("res-title").textContent=t.title,e.querySelector(".paper").classList.toggle("sad",!t.win),Bt("res-rows").innerHTML=t.rows.map(([a,l],c)=>`<div style="--i:${c}"><dt>${a}</dt><i></i><dd>${l}</dd></div>`).join(""),Bt("res-note").textContent=t.note||"",Bt("btn-next").hidden=!t.win,Bt("btn-next").textContent=t.nextLabel||"UNWRAP A GIFT",Bt("btn-retry").hidden=t.win;let n=[...Bt("res-stars").children];Bt("res-stars").hidden=!t.win,n.forEach(a=>a.classList.remove("on"));let i=Bt("res-total");if(i.textContent="0",e.hidden=!1,t.win)for(let a=0;a<t.stars;a++)this.later(()=>{n[a].classList.add("on"),this.h.star&&this.h.star(a)},500+t.rows.length*110+a*330);let r=performance.now()+350+t.rows.length*110,o=()=>{if(e.hidden)return;let a=$t((performance.now()-r)/900);i.textContent=Pa(t.total*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(o)};requestAnimationFrame(o)}hideResults(){this.clearTimers(),this.el.results.hidden=!0}perks(t){let e=Bt("gifts"),n=["#ff5066","#3ddc84","#5aa2ff","#ffcf4a","#c58bff"];e.innerHTML="";let i=!1;t.forEach(({perk:r,have:o},a)=>{let l=document.createElement("button");l.className="gift",l.style.setProperty("--i",a),l.style.setProperty("--c",n[(a*2+r.name.length)%n.length]),l.innerHTML=`<span class="box"><span class="ico">${r.icon}</span></span><h3>${r.name}</h3><p>${r.text}</p>${o?`<span class="have">You already have ${o}</span>`:""}`,l.addEventListener("click",()=>{if(!i){i=!0;for(let c of e.children)c.classList.add(c===l?"picked":"dim");this.h.perkPicked&&this.h.perkPicked(),this.later(()=>{this.el.perks.hidden=!0,this.h.perk(r.id)},1050)}}),e.appendChild(l)}),this.el.perks.hidden=!1}pause(t,e){this.el.pause.hidden=!t,t&&e&&this.settings(e)}settings(t){Bt("tog-music").setAttribute("aria-pressed",t.music?"true":"false"),Bt("tog-sfx").setAttribute("aria-pressed",t.sfx?"true":"false"),Bt("tog-quality").textContent=`Graphics: ${t.qualityLabel}`,this.setSound(t.music||t.sfx)}timer(t,e){let n=La(t);n!==this.cache.time&&(this.cache.time=n,this.el.time.textContent=n);let i=e.toFixed(3);i!==this.cache.frac&&(this.cache.frac=i,this.el.fill.style.setProperty("--p",i));let r=t<=20;r!==this.cache.low&&(this.cache.low=r,this.el.timer.classList.toggle("low",r))}score(t,e){t!==this.scoreTarget&&(this.scoreTarget=t,e||xs(this.el.score,"bump")),e&&(this.scoreShown=t,this.el.score.textContent=Pa(t))}houses(t){t.forEach((e,n)=>{let i=this.bulbs[n],r=`${e.have}/${e.need}${e.lit?"L":""}${e.warn?"W":""}${e.out?"O":""}`;if(r===i.key)return;let o=i.el.classList.contains("lit");i.key=r;let a=e.lit&&!e.out;i.el.classList.toggle("lit",a),i.el.classList.toggle("warn",e.warn&&!e.out),i.el.classList.toggle("out",e.out),a&&!o&&xs(i.el,"flare");let l="";for(let c=0;c<e.need;c++)l+=`<i class="${c<e.have?"on":""}"></i>`;i.pips.innerHTML=l})}carry(t,e){let n=t.join()+"|"+e;if(n===this.cache.carry)return;this.cache.carry=n;let i="",r=Math.max(e,t.length);for(let o=0;o<r;o++)i+=o<t.length?`<i class="full" style="--c:${t[o]}"></i>`:"<i></i>";this.el.carry.innerHTML=i}carryNope(){xs(this.el.carry,"nope")}boo(t){let e=t<=0?"0":t.toFixed(2);e!==this.cache.cd&&(e==="0"&&this.cache.cd!==void 0&&xs(this.el.boo,"ready"),this.cache.cd=e,this.el.boo.style.setProperty("--cd",e))}shake(t,e){let n=t.toFixed(2);n!==this.cache.sp&&(this.cache.sp=n,this.el.shake.style.setProperty("--p",n)),e!==this.cache.sr&&(this.cache.sr=e,this.el.shake.classList.toggle("ready",e))}combo(t,e){let n=this.el,i=t>=2;if(i!==this.cache.comboOn&&(this.cache.comboOn=i,n.combo.classList.toggle("on",i)),!i){this.cache.streak=0;return}t!==this.cache.streak&&(this.cache.streak=t,n.comboText.textContent=t>=5?"HO HO HO!":t>=3?"HO HO!":"HO!",n.comboMult.textContent=`x${t}`,xs(n.combo,"hit")),n.comboBar.style.setProperty("--p",e.toFixed(2))}toast(t,e="",n=""){let i=this.el.toast;i.className="toast "+e,i.innerHTML=n?`${t}<small>${n}</small>`:t,xs(i,"on")}hint(t){t!==this.cache.hint&&(this.cache.hint=t,t&&(this.el.hintText.innerHTML=t),this.el.hint.classList.toggle("on",!!t))}pop(t,e,n,i="",r=0){let o=performance.now();for(let l=0;l<5;l++){let c=this.pops.find(h=>o-h.popAt<480&&Math.abs(h.popX-t)<86&&Math.abs(h.popY-e)<24);if(!c||c.popY-27<r)break;e=c.popY-27}let a=this.pops[this.popI++%this.pops.length];a.popAt=o,a.popX=t,a.popY=e,a.className="pop "+i,a.textContent=n,a.style.left=`${t}px`,a.style.top=`${e}px`,a.style.display="block",a.style.animation="none",a.offsetWidth,a.style.animation=""}bubble(t,e,n,i=""){let r=this.bubbles[this.bubI++%this.bubbles.length];r.className="bubble "+i,r.textContent=n,r.style.left=`${t}px`,r.style.top=`${e}px`,r.style.display="block",r.style.animation="none",r.offsetWidth,r.style.animation=""}setOn(t,e){t.on!==e&&(t.on=e,t.el.classList.toggle("on",e))}houseLabel(t,e,n,i,r,o,a){let l=this.hlabels[t];if(this.setOn(l,e),!e)return;l.el.style.transform=`translate(${n.toFixed(1)}px, ${i.toFixed(1)}px) translate(-50%, -50%)`;let c=`${r}/${o}${a?"w":""}`;if(c!==l.key){l.key=c;let h="";for(let u=0;u<o;u++)h+=`<i class="${u<r?"on":""}"></i>`;l.pips.innerHTML=h,l.el.classList.toggle("want",a)}}arrows(t){for(let e=0;e<this.arrowEls.length;e++){let n=this.arrowEls[e],i=t[e];if(this.setOn(n,!!i),!i)continue;n.el.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`,n.ptr.style.setProperty("--a",`${i.angle.toFixed(1)}deg`);let r=`${i.css}|${i.symbol}|${i.cls}`;r!==n.key&&(n.key=r,n.el.className=`arrow on ${i.cls||""}`,n.el.style.setProperty("--c",i.css),n.ico.innerHTML=i.symbol?Ca(i.symbol,"#fff"):"")}}flash(t=.5,e="#fff"){let n=this.el.flash;n.style.background=e,n.style.setProperty("--f",t),xs(n,"go")}dawn(t){let e=t.toFixed(2);e!==this.cache.dawn&&(this.cache.dawn=e,this.el.tint.style.setProperty("--dawn",e))}danger(t){let e=t.toFixed(2);e!==this.cache.danger&&(this.cache.danger=e,this.el.tint.style.setProperty("--danger",e))}update(t){if(this.scoreShown!==this.scoreTarget){let e=this.scoreTarget-this.scoreShown,n=Math.sign(e)*Math.max(1,Math.abs(e)*Math.min(1,t*9));this.scoreShown=Math.abs(n)>=Math.abs(e)?this.scoreTarget:this.scoreShown+n,this.el.score.textContent=Pa(this.scoreShown)}}};var ln=2.5,Qn=2.2,qe=1.35,ys=1.3,jn=.3,mn=.12,qr=.14,or=Math.hypot(ln/2+jn,ys+qr),My=Math.atan2(ys+qr,ln/2+jn),zf=[16181199,15721174,15134199,16245715],Da=5521759,by=15980462,Sy=new Q(16770736),Th=new R,Ah={};function wy(s){return Ah[s]||(Ah[s]=Rn(128,128,t=>{t.shadowColor="rgba(20,10,40,0.55)",t.shadowBlur=8,Ra(t,s,64,64,104,"#ffffff")})),Ah[s]}function Ua(s,t,e,n){return s.translate(e*t,n,0),s.rotateZ(-My*t),s.translate((ln/2+jn)/2*t,qe-qr+(ys+qr)/2,0),s}var Na=class{constructor(t,e,n,i,r){this.index=e,this.n=n.clone(),this.colorIdx=r,this.color=Mi[r],this.need=2,this.have=0,this.lit=!1,this.unplugged=!1,this.chewing=0,this.glow=0,this.win=0,this.flash=0,this.roofFade=0,this.xray=!1,this.squash=new ze(1,300,11),this.kit=t;let o=this.color.hex,a=zf[e%zf.length],l=new Q(o),c=l.clone().multiplyScalar(.62),h=l.clone().lerp(new Q(16777215),.35);this.group=new ne,this.body=new ne,this.group.add(this.body);let u=(D,O,Z)=>et(D,(U,j,q,ct,gt,Et,Vt)=>U.set(O(gt,Vt)?by:a),{p:Z}),f=Qn/2,d=[et(new Ht(1,16,8),16054527,{s:[2.45,.2,2.3]}),et(new Ft(ln-.1,.06,Qn-.1),9264963,{p:[0,.06,0]}),et(new le(.52,.52,.03,18),o,{p:[.05,.105,.1]}),et(new le(.34,.34,.035,18),16774364,{p:[.05,.11,.1]}),u(new Ft(ln,qe,mn),(D,O)=>O<-.5,[0,qe/2,f-mn/2]),u(new Ft(ln,qe,mn),(D,O)=>O>.5,[0,qe/2,-f+mn/2]),u(new Ft(mn,qe,Qn-2*mn),D=>D>.5,[-ln/2+mn/2,qe/2,0]),u(new Ft(mn,qe,Qn-2*mn),D=>D<-.5,[ln/2-mn/2,qe/2,0]),et(new Ft(.66,1,.05),16774364,{p:[0,.5,f+.02]}),et(new Ft(.52,.9,.07),7224363,{p:[0,.46,f+.04]}),et(new Ht(.045,8,6),16762938,{p:[.17,.42,f+.09]}),et(new Je(.16,.06,6,14),2067034,{p:[0,.68,f+.09]}),et(new Ht(.055,8,6),15742543,{p:[0,.53,f+.12]}),et(new Ft(.8,.12,.34),16054527,{p:[0,.05,f+.2]}),...[-.82,.82].flatMap(D=>[et(new Ft(.54,.54,.05),16774364,{p:[D,.8,f+.02]}),et(new Ft(.045,.46,.035),Da,{p:[D,.8,f+.062]}),et(new Ft(.46,.045,.035),Da,{p:[D,.8,f+.062]}),et(new Ft(.62,.07,.14),16054527,{p:[D,.52,f+.06]})]),...[-1,1].flatMap(D=>[et(new Ft(.05,.54,.66),16774364,{p:[D*(ln/2+.02),.8,0]}),et(new Ft(.035,.46,.045),Da,{p:[D*(ln/2+.062),.8,0]})]),et(new Ft(.76,.54,.05),16774364,{p:[0,.8,-f-.02]}),et(new Ft(.045,.46,.035),Da,{p:[0,.8,-f-.062]}),et(new Ft(1,.2,.52),8016184,{p:[.6,.19,.66]}),et(new Ft(.74,.14,.54),D=>D.copy(h),{p:[.5,.34,.66]}),et(new Ft(.24,.1,.42),16777215,{p:[.96,.33,.66]}),et(new Ht(.115,10,8),15911332,{p:[.93,.43,.66]}),et(new le(.04,.05,.14,5),5979438,{p:[-.78,.16,-.62]}),et(new $e(.32,.44,8),2067034,{p:[-.78,.44,-.62]}),et(new $e(.25,.38,8),2334825,{p:[-.78,.7,-.62]}),et(new $e(.16,.32,8),2799735,{p:[-.78,.94,-.62]}),et(new Ft(.62,.62,.24),10111546,{p:[.68,.4,-f+mn+.12]}),et(new Ft(.72,.07,.3),16774364,{p:[.68,.74,-f+mn+.14]}),et(new Ft(.36,.32,.03),2758166,{p:[.68,.3,-f+mn+.245]})],g=new De({vertexColors:!0});this.solid=new wt(be(d),g),this.solid.castShadow=!0,this.solid.receiveShadow=!0,this.body.add(this.solid);let x=D=>(O,Z)=>O.copy(l).lerp(c,Math.max(0,Z*D/(or/2))*.45),m=[];for(let D of[-1,1]){m.push(Ua(An(new Ft(or,.13,Qn+2*jn),x(D)),D,0,.065)),m.push(Ua(An(new Ft(or*.4,.1,Qn+2*jn+.05),16185855),D,-or*.3,.15));for(let O=0;O<5;O++){let Z=-Qn/2-jn+.3+O/4*(Qn+2*jn-.6),U=An(new Ht(.2,8,6),16185855);U.scale(1.25,.42,1.1),U.translate(0,0,Z),m.push(Ua(U,D,-or*.1+O*37%5*.012,.15))}}m.push(et(new le(.16,.16,Qn+2*jn+.08,8),16185855,{p:[0,qe+ys+.11,0],r:[Math.PI/2,0,0]}));let p=new zi;p.moveTo(-ln/2,qe),p.lineTo(ln/2,qe),p.lineTo(0,qe+ys),p.closePath(),m.push(et(new Hr(p),a,{p:[0,0,f]})),m.push(et(new Hr(p),a,{p:[0,0,-f],r:[0,Math.PI,0]})),m.push(et(new _i(.3,18),o,{p:[0,qe+.46,f+.02]})),m.push(et(new Ft(.42,1.05,.42),9324086,{p:[.64,2.42,-.5]})),m.push(et(new Ft(.54,.12,.54),16185855,{p:[.64,2.98,-.5]})),this.roofMat=new De({vertexColors:!0,transparent:!0,side:Ne}),this.roof=new wt(be(m),this.roofMat),this.roof.castShadow=!0,this.body.add(this.roof);let _=[];for(let D of[-1,1]){let O=new en(1,1);O.rotateX(-Math.PI/2),O.rotateY(Math.PI/2*D),_.push(Ua(O,D,or*.19,.14))}let v=new en(.44,.44);v.translate(0,qe+.46,f+.035),_.push(v),this.decalMat=new jt({map:wy(this.color.symbol),transparent:!0,depthWrite:!1}),this.decal=new wt(be(_),this.decalMat),this.decal.renderOrder=3,this.body.add(this.decal);let y=new Q(1,.74,.36),C=new Q(1,.42,.1),T=[...[-.82,.82].map(D=>et(new en(.44,.44),O=>O.copy(y),{p:[D,.8,f+.048]})),et(new en(.56,.44),D=>D.copy(y),{p:[ln/2+.048,.8,0],r:[0,Math.PI/2,0]}),et(new en(.56,.44),D=>D.copy(y),{p:[-ln/2-.048,.8,0],r:[0,-Math.PI/2,0]}),et(new en(.66,.44),D=>D.copy(y),{p:[0,.8,-f-.048],r:[0,Math.PI,0]}),et(new en(.32,.26),D=>D.copy(C),{p:[.68,.3,-f+mn+.265]}),et(new Ht(.07,8,6),D=>D.setRGB(1,.85,.3),{p:[-.78,1.14,-.62]})];this.glowMat=new jt({vertexColors:!0}),this.glowMesh=new wt(be(T),this.glowMat),this.body.add(this.glowMesh),this.facing=bn(n,i,new R),this.group.position.copy(n).multiplyScalar(t.surfaceR(n)-.02),an(n,this.facing,this.group.quaternion),this.group.updateMatrixWorld(!0),t.root.add(this.group),this.top=this.group.position.clone().addScaledVector(n,3.7),this.center=this.group.position.clone().addScaledVector(n,.9);let I=this.facing.clone().multiplyScalar(-1);this.plugN=n.clone().multiplyScalar(Math.cos(1.75/16)).addScaledVector(I,Math.sin(1.75/16)).normalize(),this.poolMat=new jt({map:t.glowTex,color:new Q(o).lerp(new Q(16760944),.55),transparent:!0,blending:Ee,depthWrite:!1,fog:!1,opacity:0}),this.pool=new wt(Yr(t.surfaceR,n,5.6,5,22,.1),this.poolMat),this.pool.renderOrder=2,t.root.add(this.pool),this.bulbs=[];let P=(D,O,Z)=>{let U=new R(D,O,Z),j=this.bulbs.length,q=j%2===0?new Q(o):Sy.clone(),ct=t.bulbs.add(Th.copy(U).applyMatrix4(this.group.matrixWorld));this.bulbs.push({i:ct,local:U,base:q,ph:j*2.399%Gt})},S=ln/2+jn+.03,M=Qn/2+jn,L=qe-qr-.08,z=(D,O,Z)=>{for(let U=0;U<Z;U++){let j=(U+.5)/Z;P(Me(D[0],O[0],j),Me(D[1],O[1],j)-Math.sin(j*Math.PI)*.05,Me(D[2],O[2],j))}};z([-S,L,-M],[-S,L,M],8),z([S,L,M],[S,L,-M],8);for(let D of[M+.04,-M-.04])z([-S,L+.05,D],[0,qe+ys+.1,D],6),z([0,qe+ys+.1,D],[S,L+.05,D],6);this.giftSlots=[[-.3,-.55],[-.62,-.18],[-.98,-.3],[-.15,-.18],[-.9,.08]].map(([D,O])=>new R(D,.09,O).applyMatrix4(this.group.matrixWorld)),this.gifts=[]}reset(t){this.need=t,this.have=0,this.lit=!1,this.unplugged=!1,this.chewing=0;for(let e of this.gifts)this.kit.root.remove(e);this.gifts.length=0}addGift(t){let e=this.giftSlots[this.gifts.length%this.giftSlots.length];t.position.copy(e),t.quaternion.copy(this.group.quaternion),t.rotateY(this.gifts.length*1.3),t.scale.setScalar(.4),this.kit.root.add(t),this.gifts.push(t)}showcase(t){this.lit=t,this.unplugged=!1,this.chewing=0,this.have=t?this.need:0}get wants(){return this.need-this.have}bump(t=1){this.squash.kick(-5.5*t)}update(t,e){let n=this.lit&&!this.unplugged;this.glow=pn(this.glow,n?1:0,n?2.2:7,t);let i=this.lit?1:this.have/Math.max(1,this.need)*.42;this.win=pn(this.win,this.unplugged?0:i,5,t),this.flash=Math.max(0,this.flash-t*2.6);let r=this.chewing>0&&!this.unplugged?Math.sin(e*41)+Math.sin(e*27.3)>.1?1:.18:1;this.glowMat.color.setScalar(.07+this.win*2.3*r+this.flash*1.6),this.poolMat.opacity=this.glow*.62*r+this.flash*.3;let o=this.bulbs.length,a=this.glow*(o+4);for(let h=0;h<o;h++){let u=this.bulbs[h],d=h<a?(1.25+1.5*Math.max(0,Math.sin(e*3.1+u.ph)))*r:.045,g=this.flash*2.2;this.kit.bulbs.setRGB(u.i,u.base.r*d+g,u.base.g*d+g,u.base.b*d+g)}let l=Math.abs(this.squash.x-1)>.002||Math.abs(this.squash.v)>.02;if(l||this._wasMoving){let h=this.squash.update(t),u=1/Math.sqrt(Math.max(.3,h));this.body.scale.set(u,h,u);for(let f of this.bulbs)Th.set(f.local.x*u,f.local.y*h,f.local.z*u).applyMatrix4(this.group.matrixWorld),this.kit.bulbs.setPos(f.i,Th)}this._wasMoving=l,this.roofFade=pn(this.roofFade,this.xray?1:0,this.xray?14:5,t);let c=this.roofFade;this.roofMat.opacity=1-.9*c,this.roofMat.depthWrite=c<.4,this.roof.castShadow=c<.5,this.decalMat.opacity=1-c}};var ae=()=>new R,Ve=ae(),Zi=ae(),Fa=new Re,Vf=new Re,wi=new ie,Zr=ae(),qv=new Be,Ch=new Q(16185855);function Ey(s){let t=e=>.36*Math.sin(e.x*4.1+1.3)*Math.sin(e.y*3.7+.4)+.24*Math.sin(e.z*5.3+e.x*2.1)+.12*Math.sin(e.y*9+e.z*7+2)*Math.sin(e.x*8);return e=>{let n=1;for(let i of s){let r=Math.acos($t(e.dot(i.n),-1,1))*16;r<i.r1&&(n=Math.min(n,Xi(i.r0,i.r1,r)))}return 16+t(e)*n}}function Yr(s,t,e,n=5,i=20,r=.07,o=0){let a=Xe(t,ae()),l=ae().crossVectors(t,a),c=[],h=[],u=[],f=[],d=ae(),g=ae();for(let m=0;m<=n;m++){let p=o+(1-o)*(m/n),_=p*e/16;for(let v=0;v<=i;v++){let y=v/i*Gt;d.copy(a).multiplyScalar(Math.cos(y)).addScaledVector(l,Math.sin(y)),g.copy(t).multiplyScalar(Math.cos(_)).addScaledVector(d,Math.sin(_)).normalize();let C=s(g)+r;c.push(g.x*C,g.y*C,g.z*C),h.push(g.x,g.y,g.z),u.push(.5+.5*Math.cos(y)*p,.5+.5*Math.sin(y)*p)}}for(let m=0;m<n;m++)for(let p=0;p<i;p++){let _=m*(i+1)+p,v=_+i+1;f.push(_,v,_+1,v,v+1,_+1)}let x=new de;return x.setAttribute("position",new kt(c,3)),x.setAttribute("normal",new kt(h,3)),x.setAttribute("uv",new kt(u,2)),x.setIndex(f),x}var Rh=class{constructor(t){this.mesh=new Dr(new Ht(.085,8,6),new jt({color:16777215}),t),this.mesh.instanceColor=new hs(new Float32Array(t*3),3),this.mesh.frustumCulled=!1,this.mesh.count=0,this.count=0}add(t,e=1){let n=this.count++;return this.mesh.count=this.count,this.setPos(n,t,e),n}setPos(t,e,n=1){wi.makeScale(n,n,n).setPosition(e),this.mesh.setMatrixAt(t,wi),this.mesh.instanceMatrix.needsUpdate=!0}setRGB(t,e,n,i){let r=this.mesh.instanceColor.array;r[t*3]=e,r[t*3+1]=n,r[t*3+2]=i}flush(){this.mesh.instanceColor.needsUpdate=!0}};function Ty(s){let t=new pe({uniforms:s,side:Fe,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vDir = w.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform vec3 uUp, uZen, uHor, uGlow;
      uniform float uTime, uAurora;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      vec3 aurora(vec3 d, vec3 axis, float base, vec3 c1, vec3 c2, float seed) {
        vec3 r1 = normalize(cross(axis, vec3(0.31, 0.17, 0.93)));
        vec3 r2 = cross(axis, r1);
        vec2 cs = vec2(dot(d, r1), dot(d, r2));
        float lon = atan(cs.y, cs.x);
        cs = normalize(cs + 1e-5);
        float wav = base + 0.10 * sin(lon * 3.0 + uTime * 0.16 + seed) + 0.05 * sin(lon * 7.0 - uTime * 0.23 + seed * 2.0);
        float h = dot(d, axis) - wav;
        float curtain = smoothstep(0.0, 0.035, h) * exp(-h * 5.0);
        float rays = 0.5 + 0.5 * noise(cs * 7.0 + vec2(seed * 3.0, uTime * 0.25));
        rays *= 0.55 + 0.45 * noise(cs * 21.0 + vec2(uTime * 0.4, seed));
        return mix(c1, c2, smoothstep(0.0, 0.32, h)) * curtain * rays;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = dot(d, normalize(uUp));
        vec3 col = mix(uHor, uZen, smoothstep(-0.3, 0.7, h));
        col += uGlow * exp(-pow((h + 0.2) * 3.0, 2.0));
        col += aurora(d, vec3(0.0, 1.0, 0.0), 0.22, vec3(0.08, 0.95, 0.5), vec3(0.42, 0.22, 1.0), 1.0) * uAurora;
        col += aurora(d, normalize(vec3(0.7, -0.62, 0.3)), 0.3, vec3(0.08, 0.75, 1.0), vec3(1.0, 0.28, 0.68), 4.0) * uAurora * 0.75;
        gl_FragColor = vec4(col, 1.0);
      }`}),e=new wt(new Ht(900,48,24),t);return e.renderOrder=-1e3,e.frustumCulled=!1,e}function Ay(s,t){let n=new Float32Array(3300),i=new Float32Array(1100*3);for(let l=0;l<1100;l++)qi(t,Ve).multiplyScalar(820),n.set([Ve.x,Ve.y,Ve.z],l*3),i.set([.8+Math.pow(t(),3)*2.6,t()*Gt,.6+t()*2.4],l*3);let r=new de;r.setAttribute("position",new ye(n,3)),r.setAttribute("aDat",new ye(i,3));let o=new pe({uniforms:s,transparent:!0,depthWrite:!1,blending:Ee,fog:!1,vertexShader:`
      attribute vec3 aDat;
      uniform float uTime, uPx;
      varying float vA;
      void main() {
        float tw = 0.65 + 0.35 * sin(uTime * aDat.z + aDat.y);
        vA = tw;
        gl_PointSize = aDat.x * uPx * (0.8 + 0.4 * tw);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d);
        gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * a * a * vA * 1.4, 1.0);
      }`}),a=new us(r,o);return a.frustumCulled=!1,a}function Ry(s){let t=Rn(128,128,(g,x)=>{let m=g.createRadialGradient(x/2,x/2,0,x/2,x/2,x/2);m.addColorStop(0,"rgba(255,255,255,0.55)"),m.addColorStop(.72,"rgba(255,255,255,0.62)"),m.addColorStop(.86,"rgba(255,255,255,0.9)"),m.addColorStop(.93,"rgba(255,255,255,0.25)"),m.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=m,g.fillRect(0,0,x,x)}),e=[16757575,16734830,5824650,16767083,7059199,16748488],n=[ae().set(-.72,.12,-.68).normalize(),ae().set(.82,-.08,-.5).normalize(),ae().set(.1,.3,.95).normalize()],i=[],r=[],o=[],a=[],l=new Q,c=ae(),h=ae(),u=ae();for(let g=0;g<64;g++){g<40?c.copy(n[g%n.length]).addScaledVector(qi(s,Ve),.42).normalize():qi(s,c);let x=34+s()*62;Xe(c,h),u.crossVectors(c,h);let m=i.length/3;for(let[p,_]of[[-1,-1],[1,-1],[1,1],[-1,1]])Ve.copy(c).multiplyScalar(760).addScaledVector(h,p*x).addScaledVector(u,_*x),i.push(Ve.x,Ve.y,Ve.z),r.push(p*.5+.5,_*.5+.5);l.set(e[s()*e.length|0]).multiplyScalar(.1+s()*.2);for(let p=0;p<4;p++)o.push(l.r,l.g,l.b);a.push(m,m+1,m+2,m,m+2,m+3)}let f=new de;f.setAttribute("position",new kt(i,3)),f.setAttribute("uv",new kt(r,2)),f.setAttribute("color",new kt(o,3)),f.setIndex(a);let d=new wt(f,new jt({map:t,vertexColors:!0,transparent:!0,blending:Ee,depthWrite:!1,fog:!1,side:Ne}));return d.frustumCulled=!1,d}function Cy(){let s=Rn(256,256,(e,n)=>{let i=n/2,r=e.createRadialGradient(i,i,n*.2,i,i,i);r.addColorStop(0,"rgba(190,215,255,0.55)"),r.addColorStop(1,"rgba(190,215,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,n),e.fillStyle="#fff6dc",e.beginPath(),e.arc(i,i,n*.23,0,Gt),e.fill(),e.fillStyle="rgba(214,200,170,0.55)";for(let[o,a,l]of[[.44,.42,.05],[.58,.55,.07],[.47,.6,.03],[.6,.4,.028]])e.beginPath(),e.arc(n*o,n*a,n*l,0,Gt),e.fill()}),t=new vi(new Jn({map:s,color:new Q(1.5,1.5,1.5),depthWrite:!1,fog:!1,transparent:!0}));return t.position.set(-.42,.66,-.62).normalize().multiplyScalar(740),t.scale.setScalar(170),t}function Py(s){let t=new pe({uniforms:s,side:Fe,transparent:!0,depthWrite:!1,blending:Ee,fog:!1,vertexShader:`
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uAtmo;
      varying vec3 vN, vV;
      void main() {
        float f = clamp(-dot(normalize(vN), normalize(vV)) * 2.1, 0.0, 1.0);
        gl_FragColor = vec4(uAtmo * pow(f, 2.4), 1.0);
      }`});return new wt(new Ht(16+2.6,48,32),t)}function Iy(s,t,e){let n=new Float32Array(e*3),i=new Float32Array(e*4);for(let l=0;l<e;l++)qi(t,Ve),n.set([Ve.x,Ve.y,Ve.z],l*3),i.set([t(),t(),t(),t()],l*4);let r=new de;r.setAttribute("position",new ye(n,3)),r.setAttribute("aDat",new ye(i,4));let o=new pe({uniforms:s,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`
      attribute vec4 aDat;
      uniform float uFall, uSwirl, uTime, uRmin, uRmax, uPxH;
      varying float vA;
      vec3 rot(vec3 v, vec3 k, float a) {
        float c = cos(a), s = sin(a);
        return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
      }
      void main() {
        float t = fract(aDat.x + uFall * (0.6 + 0.8 * aDat.y));
        float r = mix(uRmax, uRmin, t);
        vec3 axis = normalize(vec3(aDat.z - 0.5, 0.4, aDat.w - 0.5));
        float ang = uTime * 0.045 * (aDat.w - 0.35) + sin(uTime * 0.6 + aDat.x * 40.0) * 0.015 + uSwirl * (0.5 + aDat.y);
        vec3 p = rot(position, axis, ang) * r;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float size = 0.07 + aDat.z * 0.13;
        gl_PointSize = clamp(size * uPxH / -mv.z, 1.0, 64.0);
        vA = smoothstep(0.0, 0.06, t) * smoothstep(1.0, 0.93, t) * smoothstep(1.2, 5.0, -mv.z) * (0.55 + 0.45 * aDat.w);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.25, d) * vA;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(0.94, 0.97, 1.0), a);
      }`}),a=new us(r,o);return a.frustumCulled=!1,a}function Ly(s,t){let e=new ds(1,40);e.deleteAttribute("uv"),e.deleteAttribute("normal"),e=Bf(e,1e-5);let n=e.attributes.position,i=new Float32Array(n.count*3),r=new Q(11124978),o=new Q(16777215),a=new Q,l=ae();for(let u=0;u<n.count;u++){l.fromBufferAttribute(n,u).normalize();let f=s(l);n.setXYZ(u,l.x*f,l.y*f,l.z*f);let d=Math.sin(l.x*91.7+l.y*47.3)*Math.sin(l.z*71.1+l.x*13.7)*.04;a.copy(r).lerp(o,$t(Xi(-.5,.42,f-16)+d)),i[u*3]=a.r,i[u*3+1]=a.g,i[u*3+2]=a.b}e.setAttribute("color",new ye(i,3)),e.computeVertexNormals();let c=new kr({vertexColors:!0,roughness:.86,metalness:0});c.onBeforeCompile=u=>{u.uniforms.uTime=t.uTime,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSnowPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vSnowPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vSnowPos;
        uniform float uTime;
        float snowHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          vec3 cell = floor(vSnowPos * 10.0);
          float h = snowHash(cell);
          vec3 vd = normalize(cameraPosition - vSnowPos);
          float tw = pow(max(0.0, sin(h * 60.0 + dot(vd, vec3(9.0, 13.0, 7.0)) * 5.0 + uTime * 1.3)), 22.0);
          totalEmissiveRadiance += vec3(0.75, 0.88, 1.0) * step(0.9, h) * tw * 1.9;
        }`)};let h=new wt(e,c);return h.receiveShadow=!0,h}function Dy(){let s=new Q(1866846),t=(e,n,i)=>et(new $e(e,n,9,3),(r,o,a)=>r.copy(s).lerp(Ch,Xi(.2,.72,(a+n/2)/n)),{p:[0,i,0]});return be([et(new le(.11,.15,.5,6),5979438,{p:[0,.25,0]}),t(.98,1.25,1.02),t(.78,1.1,1.68),t(.54,1,2.3)])}function Gf(){let s=new Nr([ae().set(0,0,0),ae().set(0,.7,0),ae().set(0,1.25,0),ae().set(.1,1.52,0),ae().set(.32,1.64,0),ae().set(.54,1.52,0),ae().set(.6,1.28,0)]),t=new Q(15217226);return An(new la(s,26,.095,7,!1),(e,n,i,r)=>{let o=i*4.2+Math.atan2(r,n-(i>1.25?.3:0))*.7;e.copy(Math.floor(o)%2===0?t:Ch)})}function Uy(s,t,e){return be([et(new Ft(s,s*.8,s),t,{p:[0,s*.4,0]}),et(new Ft(s*1.03,s*.82,s*.2),e,{p:[0,s*.4,0]}),et(new Ft(s*.2,s*.82,s*1.03),e,{p:[0,s*.4,0]}),et(new Ht(s*.16,8,6),e,{p:[0,s*.86,0],s:[1.6,.7,1]})])}function Ny(s){let t=new ne,e=new ne;t.add(e);let n=new De({vertexColors:!0}),i=be([et(new Ht(.62,16,12),15922943,{p:[0,.5,0],s:[1,.9,1]}),et(new Ht(.46,16,12),16185855,{p:[0,1.25,0]}),et(new Je(.33,.1,8,16),s,{p:[0,1.62,0],r:[Math.PI/2,0,0]}),et(new Ft(.16,.42,.07),s,{p:[.2,1.42,.36],r:[.2,0,-.2]}),et(new le(.02,.03,.75,5),5979438,{p:[.72,1.4,0],r:[0,0,-1]}),et(new le(.02,.03,.75,5),5979438,{p:[-.72,1.4,0],r:[0,0,1]}),...[.95,1.2,1.42].map(h=>et(new Ht(.05,6,5),2105902,{p:[0,h,.44-(1.42-h)*-.02]}))]),r=new wt(i,n);r.castShadow=!0,e.add(r);let o=new ne;o.position.y=1.95;let a=be([et(new Ht(.34,16,12),16448767,{}),et(new $e(.07,.36,6),16747050,{p:[0,-.02,.48],r:[Math.PI/2,0,0]}),et(new Ht(.05,6,5),2105902,{p:[.13,.1,.3]}),et(new Ht(.05,6,5),2105902,{p:[-.13,.1,.3]}),...[-2,-1,0,1,2].map(h=>et(new Ht(.028,5,4),2105902,{p:[h*.065,-.14+Math.abs(h)*.025,.31]}))]),l=new wt(a,n);l.castShadow=!0,o.add(l);let c=new wt(be([et(new le(.36,.36,.05,14),2237487,{p:[0,.27,0]}),et(new le(.23,.25,.36,14),2237487,{p:[0,.46,0]}),et(new le(.255,.255,.08,14),s,{p:[0,.33,0]})]),n);return c.castShadow=!0,o.add(c),e.add(o),{group:t,body:e,head:o,hat:c,hop:new ze(0,220,9),hatHop:new ze(0,120,6),cool:0}}function Fy(){let s=new ne,t=25,e=new pe({uniforms:{uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:Ee,fog:!1,vertexShader:`
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uOpacity;
      varying vec3 vN, vV;
      float box(vec2 p, vec2 c, vec2 hs, float soft) {
        vec2 d = abs(p - c) - hs;
        return 1.0 - smoothstep(0.0, soft, max(d.x, d.y));
      }
      void main() {
        vec3 n = normalize(vN);
        float f = 1.0 - max(dot(n, normalize(vV)), 0.0);
        float rim = pow(f, 3.2);
        float hl = box(n.xy, vec2(-0.5, 0.42), vec2(0.1, 0.2), 0.05) * 0.4
                 + box(n.xy, vec2(-0.3, 0.46), vec2(0.035, 0.18), 0.04) * 0.28
                 + box(n.xy, vec2(0.56, -0.4), vec2(0.05, 0.14), 0.06) * 0.16;
        vec3 col = vec3(0.72, 0.88, 1.0) * (rim * 1.0 + hl) + vec3(0.2, 0.32, 0.7) * pow(f, 1.4) * 0.22;
        gl_FragColor = vec4(col * uOpacity, 1.0);
      }`}),n=new wt(new Ht(t,64,40),e);n.renderOrder=50,s.add(n);let i=new Q(5911328),r=new Q(2889229),o=be([et(new le(19.6,22.5,8,56,4),(d,g,x)=>d.copy(r).lerp(i,Xi(-4,4,x)),{p:[0,-22,0]}),et(new le(19,19.6,.8,56),8014380,{p:[0,-17.7,0]}),et(new Je(19.7,.45,10,72),15317066,{p:[0,-18.1,0],r:[Math.PI/2,0,0]}),et(new Je(22.4,.55,10,72),15317066,{p:[0,-25.6,0],r:[Math.PI/2,0,0]})]),a=new wt(o,new De({vertexColors:!0}));s.add(a);let l=Rn(512,128,(d,g,x)=>{let m=d.createLinearGradient(0,0,0,x);m.addColorStop(0,"#f6d77a"),m.addColorStop(.5,"#e2ab3c"),m.addColorStop(1,"#b97f22"),d.fillStyle=m,d.beginPath(),d.roundRect(4,4,g-8,x-8,26),d.fill(),d.strokeStyle="rgba(90,50,10,0.55)",d.lineWidth=4,d.beginPath(),d.roundRect(14,14,g-28,x-28,18),d.stroke(),d.fillStyle="#5a3210",d.font='400 54px "Titan One", "Arial Black", sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("MERRY & FRIGHT",g/2,x/2+4)}),c=new wt(new le(21.25,21.25,3.1,24,1,!0,-.31,.62),new jt({map:l,transparent:!0}));c.position.y=-22,s.add(c);let h=Rn(256,256,(d,g)=>{let x=d.createRadialGradient(g/2,g/2,0,g/2,g/2,g/2);x.addColorStop(0,"rgba(120,78,52,1)"),x.addColorStop(.32,"rgba(70,40,30,0.95)"),x.addColorStop(.7,"rgba(26,16,30,0.6)"),x.addColorStop(1,"rgba(10,8,24,0)"),d.fillStyle=x,d.fillRect(0,0,g,g)}),u=new wt(new _i(150,48),new jt({map:h,transparent:!0,depthWrite:!1,fog:!1}));u.rotation.x=-Math.PI/2,u.position.y=-26.05,u.renderOrder=-5,s.add(u);let f=new wt(new _i(60,40),new jt({map:Yi(128,[[0,"rgba(150,200,255,0.5)"],[.5,"rgba(120,150,255,0.16)"],[1,"rgba(120,150,255,0)"]]),transparent:!0,depthWrite:!1,blending:Ee,fog:!1}));return f.rotation.x=-Math.PI/2,f.position.y=-26,f.renderOrder=-4,s.add(f),{group:s,glass:n,glassMat:e,base:a,plaque:c,table:u,pool:f,radius:t}}function Wf({scene:s,snowCount:t=7e3}){let e=Hf(20261224),n=new ne;s.add(n);let i=ae().set(0,1,0),r=Aa(Sh.lat,Sh.lon),o=kn.map(V=>Aa(V.lat,V.lon)),a=[{n:i,r0:5.2,r1:7.6},{n:r,r0:4.1,r1:5.8},...o.map(V=>({n:V,r0:2.7,r1:4.5}))],l=Ey(a),c={uTime:{value:0},uPx:{value:1},uPxH:{value:800},uUp:{value:ae().set(0,1,0)},uZen:{value:new Q},uHor:{value:new Q},uGlow:{value:new Q},uAtmo:{value:new Q},uAurora:{value:1},uFall:{value:0},uSwirl:{value:0},uRmin:{value:16+.3},uRmax:{value:24}};n.add(Ty(c)),n.add(Ay(c,e)),n.add(Ry(e)),n.add(Cy()),n.add(Py(c));let h=Iy(c,e,t);n.add(h);let u=new ua(8363007,2765424,.95);n.add(u);let f=new Vr(12570879,1.2);f.castShadow=!0,f.shadow.mapSize.set(2048,2048);let d=f.shadow.camera;d.left=d.bottom=-24,d.right=d.top=24,d.near=5,d.far=100,f.shadow.bias=-6e-4,f.shadow.normalBias=.05,n.add(f,f.target);let g=new Vr(7329535,.6);n.add(g,g.target);let x=Ly(l,c);n.add(x);let m=(V,ot=0,H=1,Y=0)=>(an(V,bn(V,ot,Zi),Fa),Ve.copy(V).multiplyScalar(l(V)+Y),wi.compose(Ve,Fa,Zr.setScalar(H)).clone()),p=[],_=[],v=[],y=(V,ot,H)=>V.push(ot.applyMatrix4(H)),C=new Rh(900);n.add(C.mesh);let T=Yi(128,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.45)"],[1,"rgba(255,255,255,0)"]]),I=(V,ot,H,Y)=>{let A=Yr(l,V,ot,4,18,.09).toNonIndexed(),it=new Q(H).multiplyScalar(Y),$=new Float32Array(A.attributes.position.count*3);for(let at=0;at<$.length;at+=3)$.set([it.r,it.g,it.b],at);A.setAttribute("color",new ye($,3)),A.deleteAttribute("normal"),v.push(A)},P={surfaceR:l,bulbs:C,glowTex:T,root:n},S=kn.map((V,ot)=>new Na(P,ot,o[ot],V.yaw,V.color));{let V=Yr(l,r,3.7,5,36,.05),ot=new wt(V,new kr({color:8833279,roughness:.12,metalness:.1,emissive:666197,emissiveIntensity:.6}));ot.receiveShadow=!0,n.add(ot);for(let H=0;H<14;H++){let Y=H/14*Gt,A=ae().copy(r),it=bn(r,Y,ae());A.multiplyScalar(Math.cos(3.75/16)).addScaledVector(it,Math.sin(3.75/16)).normalize();let $=.5+e()*.45;y(p,et(new Ht(1,10,8),16054527,{s:[1.1*$,.5*$,.9*$]}),m(A,Y,1,-.02))}}let M={rings:[],lit:0,star:null,starGlow:null,starK:0,burst:0};{let V=new Q(1403730),ot=m(i,0,1,0),H=[[3,2.7,.9],[2.5,2.5,2.15],[2,2.3,3.4],[1.5,2.1,4.65],[1,2,5.9]],Y=[et(new le(.4,.55,1.3,8),5979438,{p:[0,.6,0]})];for(let[G,tt,J]of H)Y.push(et(new $e(G,tt,14,3),(Tt,mt,yt)=>Tt.copy(V).lerp(Ch,Xi(.3,.8,(yt+tt/2)/tt)*.85),{p:[0,J+tt/2,0]}));let A=G=>3.1*(1-(G-.9)/7.1)+.1,it=[15742543,16760366,4033535,16185855,16743121];for(let G=0;G<26;G++){let tt=1.5+e()*5.2,J=e()*Gt,Tt=A(tt)*.9;Y.push(et(new Ht(.17,10,8),it[G%it.length],{p:[Math.cos(J)*Tt,tt,Math.sin(J)*Tt]}))}y(p,be(Y),ot);let $=[...Mi.map(G=>new Q(G.hex)),new Q(16773314)];for(let G=0;G<8;G++){let tt=[];for(let J=0;J<14;J++){let mt=1.25+(G+J/14)*(5.9/8),yt=J/14*Gt+G*.9,Qt=A(mt);Ve.set(Math.cos(yt)*Qt,mt,Math.sin(yt)*Qt).applyMatrix4(ot),tt.push({i:C.add(Ve,1.25),c:$[(J+G)%$.length],ph:e()*Gt})}M.rings.push(tt)}let at=new zi;for(let G=0;G<10;G++){let tt=G/10*Gt+Math.PI/2,J=G%2===0?.62:.26;at[G===0?"moveTo":"lineTo"](Math.cos(tt)*J,Math.sin(tt)*J)}at.closePath();let lt=new oa(at,{depth:.14,bevelEnabled:!1});lt.translate(0,0,-.07);let Pt=lt.clone().rotateY(Math.PI/2),pt=new jt({color:new Q(1,.78,.25)}),E=new wt(be([An(lt,16777215),An(Pt,16777215)]),pt);E.position.copy(i).multiplyScalar(l(i)+8.35),n.add(E);let b=new vi(new Jn({map:T,color:new Q(1,.8,.35),transparent:!0,depthWrite:!1,blending:Ee,opacity:0,fog:!1}));b.scale.setScalar(6),b.position.copy(E.position),n.add(b),M.star=E,M.starMat=pt,M.starGlow=b,I(i,6.5,16762996,.42);let k=[[15742543,16777215],[3130478,16765514],[4033535,16777215],[16760366,15742543],[11561983,16777215]];for(let G=0;G<9;G++){let tt=e()*Gt,J=2.3+e()*1.3,Tt=ae().copy(i).multiplyScalar(Math.cos(J/16)).addScaledVector(bn(i,tt,Zi),Math.sin(J/16)).normalize(),[mt,yt]=k[G%k.length];y(p,Uy(.5+e()*.45,mt,yt),m(Tt,e()*Gt))}for(let G=0;G<8;G++){let tt=G/8*Gt+.2,J=ae().copy(i).multiplyScalar(Math.cos(5.4/16)).addScaledVector(bn(i,tt,Zi),Math.sin(5.4/16)).normalize();y(p,Gf(),m(J,tt+Math.PI/2,1.25,-.05))}}let L=[],z=()=>be([et(new le(.05,.075,2.3,6),2435901,{p:[0,1.15,0]}),et(new le(.15,.2,.16,8),2435901,{p:[0,.08,0]}),et(new le(.2,.2,.05,6),2435901,{p:[0,2.3,0]}),et(new $e(.26,.2,6),2435901,{p:[0,2.78,0]}),et(new Ht(.2,8,6),16185855,{p:[0,2.86,0],s:[1,.5,1]})]),D=()=>et(new le(.15,.15,.36,6),16777215,{p:[0,2.5,0]}),O=(V,ot,H,Y=ae())=>Y.copy(V).multiplyScalar(Math.cos(H/16)).addScaledVector(bn(V,ot,Zi),Math.sin(H/16)).normalize();S.forEach((V,ot)=>{let H=O(V.n,kn[ot].yaw+.85,3.1);L.push(H);for(let Y of[-1,1]){let A=O(V.n,kn[ot].yaw+Y*.42,2.25);y(p,Gf(),m(A,kn[ot].yaw+(Y>0?0:Math.PI),.72,-.04))}});for(let V=0;V<4;V++)L.push(O(i,V/4*Gt+.6,6.6));for(let V of L){let ot=m(V,e()*Gt);y(p,z(),ot),y(_,D(),ot),I(V,2.9,16758876,.5)}let Z=[],U=(V,ot)=>{if(ce(V,i)*16<6.2+ot||ce(V,r)*16<4.6+ot)return!0;for(let H of o)if(ce(V,H)*16<3.3+ot)return!0;for(let H of L)if(ce(V,H)*16<.9+ot)return!0;return!1};{let V=ae(),ot=0;for(;Z.length<76&&ot++<6e3;)qi(e,V),!(Math.sin(V.x*3.1+1)*Math.sin(V.y*2.7+V.z*2.2)+.25*Math.sin(V.z*6)<.05&&e()<.9)&&(U(V,0)||Z.some(Y=>ce(V,Y.n)*16<1.45)||Z.push({n:V.clone(),scale:.62+e()*.6,yaw:e()*Gt,w:0,t:0,cool:0,axis:0}))}let j=new Dr(Dy(),new De({vertexColors:!0}),Z.length);j.castShadow=!0,j.frustumCulled=!1;let q=new Q;Z.forEach((V,ot)=>{V.pos=ae().copy(V.n).multiplyScalar(l(V.n)-.05),V.quat=an(V.n,bn(V.n,V.yaw,Zi),new Re),wi.compose(V.pos,V.quat,Zr.setScalar(V.scale)),j.setMatrixAt(ot,wi);let H=.82+e()*.3;j.setColorAt(ot,q.setRGB(H,H*(.96+e()*.08),H))}),n.add(j);{let V=ae(),ot=0,H=0;for(;ot<22&&H++<2e3;){if(qi(e,V),U(V,.3))continue;let Y=new ds(.55,0);Y.scale(.8+e()*.8,.5+e()*.45,.8+e()*.7),Y.computeVertexNormals();let A=An(Y,(it,$,at,lt,Pt,pt)=>it.set(pt>.3?15922943:7108758));y(p,A,m(V,e()*Gt,.7+e()*.8,-.08)),ot++}}let ct=[15742543,3130478,4033535,16760366,11561983],gt=Lf.map((V,ot)=>{let H=Aa(V.lat,V.lon),Y=Ny(ct[ot%ct.length]);return Y.n=H,Y.group.position.copy(H).multiplyScalar(l(H)-.05),an(H,bn(H,e()*Gt,Zi),Y.group.quaternion),n.add(Y.group),Y}),Et=new wt(be(p),new De({vertexColors:!0}));Et.castShadow=!0,Et.receiveShadow=!0,n.add(Et);let Vt=new wt(be(_),new jt({color:new Q(2.6,1.7,.75)}));n.add(Vt);let re=be(v),nt=new wt(re,new jt({map:T,vertexColors:!0,transparent:!0,blending:Ee,depthWrite:!1,fog:!1}));nt.renderOrder=2,n.add(nt);let ht=Fy();n.add(ht.group);let _t={zen:new Q(329770),hor:new Q(1780344),glow:new Q(2904008).multiplyScalar(.55),atmo:new Q(5211903).multiplyScalar(.85),fog:new Q(1451110),hemiSky:new Q(8363007),hemiGround:new Q(2765424),key:new Q(12570879)},ut={zen:new Q(2768796),hor:new Q(16748398),glow:new Q(16761994).multiplyScalar(.7),atmo:new Q(16752762).multiplyScalar(.9),fog:new Q(12087178),hemiSky:new Q(16765120),hemiGround:new Q(6970010),key:new Q(16769732)},Ct=new Zo(_t.fog.getHex(),400,900);s.fog=Ct;let Ot={root:n,surfaceR:l,houses:S,bulbs:C,treeItems:Z,snowmen:gt,bigTree:M,exterior:ht,pole:i,pondN:r,houseN:o,lampSpots:L,uniforms:c,hemi:u,key:f,rim:g,fog:Ct,snow:h,dawn:0,storm:0,stormTarget:0,time:0,setDawn(V){this.dawn=V;let ot=Xi(0,1,V);c.uZen.value.copy(_t.zen).lerp(ut.zen,ot),c.uHor.value.copy(_t.hor).lerp(ut.hor,ot),c.uGlow.value.copy(_t.glow).lerp(ut.glow,ot),c.uAtmo.value.copy(_t.atmo).lerp(ut.atmo,ot),Ct.color.copy(_t.fog).lerp(ut.fog,ot),u.color.copy(_t.hemiSky).lerp(ut.hemiSky,ot),u.groundColor.copy(_t.hemiGround).lerp(ut.hemiGround,ot),f.color.copy(_t.key).lerp(ut.key,ot),c.uAurora.value=1-ot*.85},setInside(V){ht.group.visible=V<.999,ht.glassMat.uniforms.uOpacity.value=1-Xi(.15,.6,V),c.uRmax.value=Me(24,34,V);let ot=this.storm*.45;Ct.near=Me(400,26-ot*14,V),Ct.far=Me(900,64-ot*26,V),this.inside=V},aimLights(V,ot,H){u.position.copy(H);let Y=V.matrixWorld.elements,A=Ve.set(Y[0],Y[1],Y[2]),it=Zi.set(Y[4],Y[5],Y[6]),$=Zr.set(Y[8],Y[9],Y[10]);f.position.copy(ot).addScaledVector(it,18).addScaledVector($,34).addScaledVector(A,-20),f.target.position.copy(ot),f.target.updateMatrixWorld(),g.position.copy(ot).addScaledVector(it,14).addScaledVector($,-30).addScaledVector(A,16),g.target.position.copy(ot),g.target.updateMatrixWorld()},wobbleNear(V,ot,H=1){for(let Y of Z){let A=ce(V,Y.n)*16;A<ot&&(Y.w=Math.max(Y.w,H*(1-A/ot*.6)),Y.t=0,Y.axis=Math.random()*Gt)}for(let Y of gt)ce(V,Y.n)*16<ot&&(Y.hop.kick(7*H),Y.hatHop.kick(9*H))},freeSpot({near:V=null,minArc:ot=0,maxArc:H=Math.PI,clear:Y=1,avoid:A=[],avoidDist:it=1.6,tries:$=60}={}){let at=ae();for(let lt=0;lt<$;lt++){if(V){let pt=Me(ot,H,Math.sqrt(Math.random())),E=bn(V,Math.random()*Gt,Zi);at.copy(V).multiplyScalar(Math.cos(pt)).addScaledVector(E,Math.sin(pt)).normalize()}else qi(Math.random,at);if(ce(at,i)*16<4.2)continue;let Pt=!1;for(let pt of o)if(ce(at,pt)*16<2.9){Pt=!0;break}if(!Pt){for(let pt of Z)if(ce(at,pt.n)*16<Y){Pt=!0;break}if(!Pt){for(let pt of A)if(ce(at,pt)*16<it){Pt=!0;break}if(!Pt)return at}}}return at},setTreeProgress(V){M.lit=V},setStar(V){M.starOn=V},update(V,ot){this.time+=V;let H=this.time;c.uTime.value=H,this.storm=Me(this.storm,this.stormTarget,1-Math.exp(-2.5*V)),c.uFall.value+=V*.05*(1+this.storm*4),c.uSwirl.value+=V*this.storm*1.4;for(let it=0;it<Z.length;it++){let $=Z[it];if($.cool>0&&($.cool-=V),$.w<=.002)continue;$.t+=V,$.w*=Math.exp(-3.2*V);let at=Math.sin($.t*17)*$.w*.2;Vf.setFromAxisAngle(Ve.set(Math.cos($.axis),0,Math.sin($.axis)),at),Fa.copy($.quat).multiply(Vf);let lt=1+Math.sin($.t*21)*$.w*.07;wi.compose($.pos,Fa,Zr.set($.scale/Math.sqrt(lt),$.scale*lt,$.scale/Math.sqrt(lt))),j.setMatrixAt(it,wi),j.instanceMatrix.needsUpdate=!0,$.w<=.002&&(wi.compose($.pos,$.quat,Zr.setScalar($.scale)),j.setMatrixAt(it,wi))}if(ot)for(let it of Z)it.cool<=0&&ce(ot,it.n)*16<.85*it.scale&&(it.w=Math.max(it.w,.55),it.t=0,it.axis=Math.random()*Gt,it.cool=.9,this.onBrush&&this.onBrush(it));for(let it of gt){it.hop.update(V),it.hatHop.update(V),it.cool>0&&(it.cool-=V);let $=Math.max(0,it.hop.x);it.body.position.y=$;let at=1-$t(-it.hop.x,0,.25);it.body.scale.set(1/Math.sqrt(at),at,1/Math.sqrt(at)),it.hat.position.y=Math.max(0,it.hatHop.x)*.6,it.hat.rotation.z=Math.sin(H*9)*Math.min(.5,Math.abs(it.hatHop.v)*.03),it.head.rotation.y=Math.sin(H*.7+it.n.x*9)*.25}let Y=M.burst>0?6:1;M.burst>0&&(M.burst-=V);for(let it=0;it<8;it++){let $=it<M.lit;for(let at of M.rings[it]){let lt=$?1.5+1.3*Math.max(0,Math.sin(H*2.6*Y+at.ph)):.05;C.setRGB(at.i,at.c.r*lt,at.c.g*lt,at.c.b*lt)}}M.starK=Me(M.starK,M.starOn?1:0,1-Math.exp(-3*V));let A=M.starK;M.starMat.color.setRGB(1,.78,.25).multiplyScalar(.35+A*(3.2+Math.sin(H*5)*.6)),M.starGlow.material.opacity=A*(.5+.12*Math.sin(H*5)),M.starGlow.scale.setScalar(4+A*1.6+Math.sin(H*5)*.3*A),M.star.rotation.y=H*.6;for(let it of S)it.update(V,H);C.flush()}};return Ot.setDawn(0),Ot.setInside(0),Ot.conformDisc=(V,ot,H,Y,A,it)=>Yr(l,V,ot,H,Y,A,it),Ot.glowTex=T,Ot}var Xf=new R,qf=new R,Ph=new R,Ih=new R,$i=new R,Lh=new R,ar=new Re;function By(){let s=[];for(let e=0;e<=28;e++){let n=e/28,i,r;if(n<.5){let o=n/.5;r=Me(-.62,.38,o),i=Me(.76,.62,Math.pow(o,.7))}else{let o=(n-.5)/.5*(Math.PI/2);r=.38+Math.sin(o)*.62,i=Math.cos(o)*.62}s.push(new st(Math.max(i,5e-4),r))}return new ra(s,44)}var Yf=new Q(2366046);function Dh(s=0){return new pe({uniforms:{uTime:{value:0},uLean:{value:new st},uOpacity:{value:1},uGlow:{value:1},uSkirt:{value:1},uHull:{value:s},uInk:{value:Yf},uColor:{value:new Q(1,1,1)},uShade:{value:new Q(.6,.74,1)},uRim:{value:new Q(.5,.9,1)}},transparent:!0,fog:!1,side:s?Fe:Zn,vertexShader:`
      uniform float uTime, uSkirt, uHull;
      uniform vec2 uLean;
      varying vec3 vN, vV;
      varying float vY, vAng;
      void main() {
        vec3 p = position;
        float skirt = smoothstep(0.15, -0.62, p.y) * uSkirt;
        float ang = atan(p.z, p.x);
        p.xz *= 1.0 + skirt * (0.09 * sin(ang * 5.0 + uTime * 3.2) + 0.05);
        p.y += skirt * 0.06 * sin(ang * 5.0 + uTime * 3.2 + 1.6);
        p.xz -= uLean * skirt * skirt * 0.4;
        p.x += sin(uTime * 2.1 + p.y * 3.0) * 0.014;
        p += normal * uHull;
        vY = position.y;
        vAng = ang;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor, uShade, uRim, uInk;
      uniform float uOpacity, uGlow, uTime, uSkirt, uHull;
      varying vec3 vN, vV;
      varying float vY, vAng;
      void main() {
        float hem = -0.5 + 0.075 * sin(vAng * 5.0 + uTime * 3.2) - uHull * 1.1;
        float a = mix(1.0, smoothstep(hem - 0.012, hem + 0.03, vY), uSkirt);
        a *= uOpacity;
        if (a < 0.02) discard;
        if (uHull > 0.0) {
          gl_FragColor = vec4(uInk, a);
          return;
        }
        vec3 N = normalize(vN);
        float ndl = dot(N, normalize(vec3(-0.35, 0.75, 0.55))) * 0.5 + 0.5;
        vec3 col = mix(uShade, uColor, smoothstep(0.16, 0.66, ndl));
        col = mix(vec3(0.62, 0.9, 1.0), col, smoothstep(-0.62, -0.05, vY) * 0.45 + 0.55);
        float fres = pow(1.0 - max(dot(N, normalize(vV)), 0.0), 3.0);
        col += uRim * fres * 0.3;
        col *= uGlow;
        // an ink line along the wavy hem, to match the outline round the rest
        col = mix(uInk, col, mix(1.0, smoothstep(hem + 0.035, hem + 0.07, vY), uSkirt));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var Ba=class{constructor(t){this.world=t,this.n=new R(.3,.82,.48).normalize(),this.fwd=Xe(this.n,new R),this.face=this.fwd.clone().negate(),this.vel=new R,this.watch=null,this.pos=new R,this.h=t.surfaceR(this.n)+1.15,this.speed=0,this.speedMul=1,this.boost=0,this.idle=0,this.turn=0,this.time=Math.random()*10,this.expr="idle",this.exprT=0,this.blink=2,this.spinT=1,this.opacity=1,this.opacityTarget=1,this.glow=.84,this.lift=0,this.size=1.25,this.squash=new ze(1,170,11),this.puff=new ze(1,210,10),this.hatX=new ze(0,70,5.5),this.hatZ=new ze(0,70,5.5),this.armUp=new ze(0,160,12),this.build(),this.sync(0)}build(){let t=this.root=new ne,e=this.tilt=new ne,n=this.spin=new ne,i=this.sq=new ne;t.add(e),e.add(n),n.add(i);let r=By();this.bodyMat=Dh();let o=new wt(r,this.bodyMat);o.renderOrder=10,o.castShadow=!1,i.add(o),this.hullMat=Dh(.05);let a=new wt(r,this.hullMat);a.renderOrder=9,i.add(a),this.inkMat=new jt({color:Yf,side:Fe,transparent:!0,fog:!1});let l=(P,S)=>{let M=new wt(P.geometry,this.inkMat);return M.scale.setScalar(S),M.renderOrder=9,P.add(M),P},c=new wt(r,new jt({color:10479871,transparent:!0,opacity:.3,depthFunc:Cr,depthWrite:!1,fog:!1}));c.renderOrder=8.5,i.add(c);let h=(P,S,M=11)=>{let L=new wt(P,S);return L.renderOrder=M,L},u=new jt({color:1774646,transparent:!0,fog:!1}),f=new jt({color:16777215,transparent:!0,fog:!1});this.faceMats=[u,f];let d=this.faceGroup=new ne;i.add(d);let g=new Ht(1,18,14),x=new Je(.1,.03,6,14,Math.PI);this.eyes=[],this.arcs=[],this.glints=[];for(let P of[-1,1]){let S=h(g,u);S.position.set(.215*P,.5,.56),S.rotation.set(-.2,.34*P,0),S.scale.set(.12,.172,.06),d.add(S),this.eyes.push(S);let M=h(new Ht(.034,8,6),f,12);M.position.set(.215*P+.03,.56,.615),d.add(M),this.glints.push(M);let L=h(x,u);L.position.set(.215*P,.47,.585),L.rotation.set(-.2,.34*P,0),L.visible=!1,d.add(L),this.arcs.push(L);let z=h(new _i(.09,18),new jt({color:16744358,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),12);z.position.set(.37*P,.36,.515),z.rotation.set(-.05,.62*P,0),d.add(z),P<0?this.cheekMat=z.material:z.material=this.cheekMat}this.smile=h(new Je(.075,.024,6,14,Math.PI),u),this.smile.position.set(0,.36,.615),this.smile.rotation.z=Math.PI,d.add(this.smile),this.mouthO=h(g,u),this.mouthO.position.set(0,.27,.635),this.mouthO.scale.set(.08,.1,.04),this.mouthO.visible=!1,d.add(this.mouthO),this.armMat=Dh(),this.armMat.uniforms.uSkirt.value=0,this.arms=[];for(let P of[-1,1]){let S=new ne;S.position.set(.6*P,0,.1);let M=l(h(new Ht(.15,14,10),this.armMat,10),1.26);M.scale.set(.9,1.5,.9),M.position.y=-.16,S.add(M),i.add(S),this.arms.push({pivot:S,s:P})}let m=new De({color:15346240,emissive:6949912,emissiveIntensity:.55,transparent:!0,fog:!1}),p=new De({color:16777215,emissive:8161976,emissiveIntensity:.4,transparent:!0,fog:!1});this.hatMats=[m,p];let _=this.hat=new ne;_.position.set(0,.9,-.03),_.rotation.set(-.16,0,-.2),i.add(_);let v=l(h(new Je(.33,.12,10,24),p),1.1);v.rotation.x=Math.PI/2,v.scale.set(1,1,.82),_.add(v);let y=[.31,.25,.19,.14,.09,.05],C=[.2,.2,.2,.19,.18];this.hatJoints=[];let T=_;for(let P=0;P<5;P++){let S=new ne;S.position.y=P===0?.03:C[P-1];let M=h(new le(y[P+1],y[P],C[P],16,1,!0),m);M.position.y=C[P]/2;let L=l(h(new Ht(y[P]*.99,14,10),m),1+.04/y[P]);S.add(M,L),T.add(S),this.hatJoints.push(S),T=S}let I=this.pom=l(h(new ds(.13,1),p),1.3);I.position.y=C[4]+.07,T.add(I),this.aura=new vi(new Jn({map:Yi(128,[[0,"rgba(255,255,255,0.9)"],[.3,"rgba(210,240,255,0.32)"],[1,"rgba(180,225,255,0)"]]),color:12577535,transparent:!0,opacity:.16,depthWrite:!1,blending:Ee,fog:!1})),this.aura.scale.setScalar(3.6),this.aura.position.y=.2,this.aura.renderOrder=8,i.add(this.aura),this.shadow=new wt(new en(1.9,1.9),new jt({map:Yi(64,[[0,"rgba(0,0,0,1)"],[.5,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]]),color:659520,transparent:!0,opacity:.55,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.shadow.renderOrder=1,this.light=new tr(10476799,2.4,11,2),this.world.root.add(t,this.shadow,this.light)}maxSpeed(){return Me(rn.speed,rn.boostSpeed,$t(this.boost*2))*this.speedMul}teleport(t,e){this.n.copy(t).normalize(),e&&this.fwd.copy(e),this.fwd.addScaledVector(this.n,-this.fwd.dot(this.n)).normalize(),this.face.copy(this.fwd).negate(),this.vel.set(0,0,0),this.h=this.world.surfaceR(this.n)+1.15,this.sync(0)}setExpr(t,e=.8){this.expr=t,this.exprT=e,t==="happy"&&(this.spinT=0)}boo(){this.setExpr("boo",.55),this.puff.kick(7.5),this.armUp.kick(22),this.glowKick=1}hop(t=3){this.squash.kick(t)}update(t,e){this.time+=t;let n=this.time,i=this.n;Xf.crossVectors(this.fwd,i).normalize();let r=e.x,o=e.y,a=Math.hypot(r,o);a>1&&(r/=a,o/=a);let l=this.maxSpeed();qf.copy(Xf).multiplyScalar(r).addScaledVector(this.fwd,o).multiplyScalar(l),Ph.copy(this.vel),this.vel.lerp(qf,1-Math.exp(-(a>.05?rn.accel:rn.accel*.55)*t)),this.boost=Math.max(0,this.boost-t);let c=this.vel.length();c>1e-4&&(Ih.crossVectors(i,this.vel).normalize(),ar.setFromAxisAngle(Ih,c*t/16),i.applyQuaternion(ar).normalize(),this.fwd.applyQuaternion(ar),this.vel.applyQuaternion(ar),this.face.applyQuaternion(ar),Ph.applyQuaternion(ar)),this.fwd.addScaledVector(i,-this.fwd.dot(i)).normalize(),this.vel.addScaledVector(i,-this.vel.dot(i)),this.face.addScaledVector(i,-this.face.dot(i)).normalize(),this.speed=c,this.idle=c<.8?this.idle+t:0;let h=0;c>.8?($i.copy(this.vel).multiplyScalar(1/c),h=13):this.idle>.45&&(this.watch?on(i,this.watch,$i):$i.copy(this.fwd).negate(),h=6);let u=0;if(h>0){let m=Math.atan2(Ih.crossVectors(this.face,$i).dot(i),this.face.dot($i));u=$t(m,-h*t,h*t),this.face.applyAxisAngle(i,u)}this.turn=pn(this.turn,t>0?u/t:0,9,t),Lh.copy(this.vel).sub(Ph).multiplyScalar(t>0?1/t:0);let f=$i.crossVectors(i,this.face),d=Lh.dot(f),g=Lh.dot(this.face);this.squash.target=1+$t(g*.006,-.1,.14),this.squash.update(t),this.puff.update(t),this.armUp.update(t);let x=$t(c/rn.speed,0,1.6);this.hatX.target=$t(-g*.018,-.5,.5)-x*.2,this.hatZ.target=$t(d*.018,-.5,.5)+$t(this.turn*.03,-.3,.3),this.hatX.update(t),this.hatZ.update(t),this.sync(t)}sync(t){let e=this.time,n=this.n,i=this.world;this.h=pn(this.h,i.surfaceR(n)+1.15,9,t);let r=Math.sin(e*2.3)*.1;this.pos.copy(n).multiplyScalar(this.h+r+this.lift),this.root.position.copy(this.pos),this.root.scale.setScalar(this.size),an(n,this.face,this.root.quaternion);let o=$t(this.speed/rn.speed,0,1.5);if(this.tilt.rotation.x=o*.3+Math.sin(e*1.7)*.03,this.tilt.rotation.z=$t(-this.turn*.045,-.4,.4)+Math.sin(e*1.3)*.04,this.spinT<1){this.spinT=Math.min(1,this.spinT+t/.5);let v=1-Math.pow(1-this.spinT,3);this.spin.rotation.y=v*Gt}else this.spin.rotation.y=0;let a=this.squash.x*this.puff.x,l=this.puff.x/Math.sqrt(Math.max(.4,this.squash.x));this.sq.scale.set(l,a,l),this.exprT>0&&(this.exprT-=t,this.exprT<=0&&(this.expr="idle"));let c=this.expr;this.blink-=t,this.blink<-.11&&(this.blink=1.6+Math.random()*3.4);let h=this.blink<0&&c==="idle",u=c==="happy",f=c==="boo"||c==="wow"?1.32:c==="sad"?.82:1;for(let v=0;v<2;v++){let y=this.eyes[v];y.visible=!u,y.scale.set(.12*f,.172*f*(h?.12:1),.06),y.rotation.z=c==="sad"?v===0?-.35:.35:0,this.arcs[v].visible=u,this.glints[v].visible=!u&&!h}let d=c==="boo"||c==="wow";if(this.mouthO.visible=d,this.smile.visible=!d,d){let v=c==="boo"?1.75:1;this.mouthO.scale.set(.085*v,.11*v,.04)}this.smile.rotation.z=c==="sad"?0:Math.PI,this.smile.position.y=c==="sad"?.3:.36,this.smile.scale.setScalar(u?1.35:1);for(let v of this.arms){let y=Math.sin(e*6+v.s)*.12*(.4+o);v.pivot.rotation.z=v.s*(.55+o*.35+y+$t(this.armUp.x,-.2,1.2)*1.9),v.pivot.rotation.x=-o*.5}let g=[.15,.55,.85,1.1,1.3],x=Math.sin(e*2.3+1)*.03;for(let v=0;v<5;v++){let y=this.hatJoints[v];y.rotation.z=(v===0?-.1:-.44)+this.hatZ.x*g[v]+x,y.rotation.x=this.hatX.x*g[v]}let m=1+$t(Math.abs(this.hatX.v)+Math.abs(this.hatZ.v),0,6)*.02;this.pom.scale.set(m,2-m,m),this.opacity=pn(this.opacity,this.opacityTarget,12,t),this.glowKick=Math.max(0,(this.glowKick||0)-t*2.4);let p=this.glow+this.glowKick*.03;for(let v of[this.bodyMat,this.armMat,this.hullMat])v.uniforms.uTime.value=e,v.uniforms.uOpacity.value=this.opacity,v.uniforms.uGlow.value=p;$i.crossVectors(n,this.face),this.bodyMat.uniforms.uLean.value.set($t(this.vel.dot($i)/12,-1,1),$t(this.vel.dot(this.face)/12,-1,1)),this.inkMat.opacity=this.opacity;for(let v of this.faceMats)v.opacity=this.opacity;for(let v of this.hatMats)v.opacity=this.opacity;this.cheekMat.opacity=.55*this.opacity,this.aura.material.opacity=(.16+this.glowKick*.3)*(.5+.5*this.opacity),this.aura.scale.setScalar(3.6+this.glowKick*2.2);let _=i.surfaceR(n);this.shadow.position.copy(n).multiplyScalar(_+.1),an(n,this.face,this.shadow.quaternion),this.shadow.rotateX(-Math.PI/2),this.light.position.copy(n).multiplyScalar(this.h+1.3),this.light.intensity=2.4+this.glowKick*7+Math.sin(e*3.1)*.25,this.shadow.scale.setScalar(this.size)}};var Ti=2200,cn=new R,Cn=new R,Ji=new R,Oy=new R(0,0,1),ti={glow:0,spark:1,puff:2,bit:3},Oa=class{constructor(t){this.world=t,this.time=0,this.cursor=0,this.pos=new Float32Array(Ti*3),this.col=new Float32Array(Ti*4),this.dat=new Float32Array(Ti*3),this.vel=new Float32Array(Ti*3),this.life=new Float32Array(Ti),this.span=new Float32Array(Ti),this.par=new Float32Array(Ti*5);let e=new de,n=(o,a)=>new ye(o,a).setUsage(xf);e.setAttribute("position",n(this.pos,3)),e.setAttribute("aCol",n(this.col,4)),e.setAttribute("aDat",n(this.dat,3)),this.points=new us(e,new pe({uniforms:{uPxH:t.uniforms.uPxH},transparent:!0,depthWrite:!1,fog:!1,blending:nh,blendEquation:di,blendSrc:ih,blendDst:Rr,vertexShader:`
          attribute vec4 aCol;
          attribute vec3 aDat;
          uniform float uPxH;
          varying vec4 vCol;
          varying vec2 vDat;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = clamp(aDat.x * uPxH / max(0.1, -mv.z), 0.0, 220.0);
            vCol = aCol;
            vDat = aDat.yz;
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          varying vec4 vCol;
          varying vec2 vDat;
          void main() {
            vec2 p = gl_PointCoord * 2.0 - 1.0;
            float d = length(p);
            float a;
            if (vDat.x < 0.5) { a = smoothstep(1.0, 0.0, d); a *= a; }
            else if (vDat.x < 1.5) {
              float star = sqrt(abs(p.x)) + sqrt(abs(p.y));
              a = smoothstep(1.0, 0.55, star) + smoothstep(0.45, 0.0, d) * 0.6;
            }
            else if (vDat.x < 2.5) a = smoothstep(1.0, 0.55, d);
            else a = step(max(abs(p.x), abs(p.y)), 0.72);
            a = clamp(a, 0.0, 1.0) * vCol.a;
            if (a < 0.004) discard;
            gl_FragColor = vec4(vCol.rgb * a, a * (1.0 - vDat.y));
          }`})),this.points.frustumCulled=!1,this.points.renderOrder=20,t.root.add(this.points),this.rings=[];let i=new aa(.88,1,64);for(let o=0;o<10;o++){let a=new wt(i,new jt({color:16777215,transparent:!0,opacity:0,blending:Ee,depthWrite:!1,side:Ne,fog:!1}));a.visible=!1,a.renderOrder=19,t.root.add(a),this.rings.push({mesh:a,t:1,life:1,r0:0,r1:1,a:1})}this.bubbles=[];let r=new Ht(1,36,18);for(let o=0;o<3;o++){let a=new pe({uniforms:{uColor:{value:new Q(.6,.95,1)},uOpacity:{value:0}},transparent:!0,depthWrite:!1,blending:Ee,fog:!1,vertexShader:`
          varying vec3 vN, vV;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,fragmentShader:`
          uniform vec3 uColor;
          uniform float uOpacity;
          varying vec3 vN, vV;
          void main() {
            float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            gl_FragColor = vec4(uColor * (pow(f, 2.6) * 1.6 + 0.04) * uOpacity, 1.0);
          }`}),l=new wt(r,a);l.visible=!1,l.renderOrder=18,t.root.add(l),this.bubbles.push({mesh:l,t:1,life:1,r:1})}this.flash=new tr(16777215,0,26,2),t.root.add(this.flash),this.rockets=[],this.onBoom=null}emit(t,e,n,i,r,o,a,l,c,h,u,f,d,g=0,x=1,m=0,p=0){let _=this.cursor;this.cursor=(_+1)%Ti;let v=_*3;this.pos[v]=t,this.pos[v+1]=e,this.pos[v+2]=n,this.vel[v]=i,this.vel[v+1]=r,this.vel[v+2]=o,this.life[_]=this.span[_]=a;let y=_*4;this.col[y]=h,this.col[y+1]=u,this.col[y+2]=f,this.col[y+3]=0,this.dat[v]=l,this.dat[v+1]=g,this.dat[v+2]=x;let C=_*5;this.par[C]=l,this.par[C+1]=c,this.par[C+2]=d,this.par[C+3]=m,this.par[C+4]=p}puff(t,e,n=10,i=2.2,r=.5){Xe(e,cn),Cn.crossVectors(e,cn);for(let o=0;o<n;o++){let a=Math.random()*Gt,l=i*(.35+Math.random()*.8),c=i*(.25+Math.random()*.75),h=Math.cos(a)*l,u=Math.sin(a)*l;this.emit(t.x,t.y,t.z,cn.x*h+Cn.x*u+e.x*c,cn.y*h+Cn.y*u+e.y*c,cn.z*h+Cn.z*u+e.z*c,.45+Math.random()*.5,r*(.45+Math.random()*.5),r*1.7,.9,.95,1,.7,ti.puff,0,3.4,5)}}sparkle(t,e,n,{speed:i=3,life:r=.7,size:o=.3,grav:a=2,hdr:l=2.2,drag:c=2,shape:h=ti.spark,spread:u=0}={}){for(let f=0;f<e;f++){let d=Math.random()*2-1,g=Math.random()*Gt,x=Math.sqrt(1-d*d),m=i*(.3+Math.random()*.9);this.emit(t.x+Te(-u,u),t.y+Te(-u,u),t.z+Te(-u,u),x*Math.cos(g)*m,d*m,x*Math.sin(g)*m,r*(.6+Math.random()*.7),o*(.6+Math.random()*.8),.02,n.r*l,n.g*l,n.b*l,1,h,1,c,a)}}confetti(t,e,n,i,r=6){Xe(e,cn),Cn.crossVectors(e,cn);for(let o=0;o<n;o++){let a=Math.random()*Gt,l=r*(.15+Math.random()*.5),c=r*(.55+Math.random()*.7),h=Math.cos(a)*l,u=Math.sin(a)*l,f=i[Math.random()*i.length|0];this.emit(t.x,t.y,t.z,cn.x*h+Cn.x*u+e.x*c,cn.y*h+Cn.y*u+e.y*c,cn.z*h+Cn.z*u+e.z*c,1.1+Math.random()*.9,.13+Math.random()*.1,.1,f.r*1.25,f.g*1.25,f.b*1.25,1,ti.bit,0,1.5,9)}}shock(t,e,n,i,r=9,o=2){Xe(e,cn),Cn.crossVectors(e,cn);for(let a=0;a<n;a++){let l=a/n*Gt+Math.random()*.2,c=r*(.85+Math.random()*.3),h=Math.cos(l)*c,u=Math.sin(l)*c;this.emit(t.x,t.y,t.z,cn.x*h+Cn.x*u,cn.y*h+Cn.y*u,cn.z*h+Cn.z*u,.4+Math.random()*.2,.34,.04,i.r*o,i.g*o,i.b*o,1,ti.glow,1,3.2,0)}}mote(t,e,n=.22,i=.5,r=1.6,o=ti.glow){this.emit(t.x+Te(-.15,.15),t.y+Te(-.15,.15),t.z+Te(-.15,.15),Te(-.3,.3),Te(-.3,.3),Te(-.3,.3),i,n,.02,e.r*r,e.g*r,e.b*r,1,o,1,1,0)}ring(t,e,n,i,r,o,a=1){let l=this.rings[0];for(let c of this.rings)if(c.t>=1){l=c;break}l.t=0,l.life=r,l.r0=n,l.r1=i,l.a=a,l.mesh.position.copy(t),l.mesh.quaternion.setFromUnitVectors(Oy,e),l.mesh.material.color.copy(o),l.mesh.visible=!0}bubble(t,e,n,i){let r=this.bubbles[0];for(let o of this.bubbles)if(o.t>=1){r=o;break}r.t=0,r.life=n,r.r=e,r.mesh.position.copy(t),r.mesh.material.uniforms.uColor.value.copy(i),r.mesh.visible=!0}flashAt(t,e,n=60){this.flash.position.copy(t),this.flash.color.copy(e),this.flash.intensity=n}firework(t,e,n=Te(8,12)){this.rockets.push({n:t.clone(),h:this.world.surfaceR(t)+.5,top:this.world.surfaceR(t)+n,color:e.clone()})}burst(t,e,n=70,i=7){this.sparkle(t,n,e,{speed:i,life:1.25,size:.36,grav:3.2,hdr:3,drag:1.7}),this.sparkle(t,16,new Q(1,1,1),{speed:i*.5,life:.7,size:.3,grav:1,hdr:3,drag:2.4,shape:ti.glow}),this.emit(t.x,t.y,t.z,0,0,0,.3,7,2,e.r*2,e.g*2,e.b*2,.8,ti.glow,1,0,0)}update(t){this.time+=t;let{pos:e,vel:n,life:i,span:r,par:o,col:a,dat:l}=this,c=this.world.surfaceR;for(let u=0;u<Ti;u++){if(i[u]<=0)continue;i[u]-=t;let f=u*3;if(i[u]<=0){l[f]=0,a[u*4+3]=0;continue}let d=u*5,g=1-i[u]/r[u],x=o[d+3];if(x){let _=Math.exp(-x*t);n[f]*=_,n[f+1]*=_,n[f+2]*=_}let m=o[d+4];if(m){let _=e[f],v=e[f+1],y=e[f+2],C=Math.hypot(_,v,y)||1;n[f]-=_/C*m*t,n[f+1]-=v/C*m*t,n[f+2]-=y/C*m*t,l[f+1]===ti.bit&&C<c(Ji.set(_/C,v/C,y/C))+.08&&(n[f]=n[f+1]=n[f+2]=0)}e[f]+=n[f]*t,e[f+1]+=n[f+1]*t,e[f+2]+=n[f+2]*t,l[f]=o[d]+(o[d+1]-o[d])*g;let p=o[d+2]*Math.min(1,g*12)*(1-g*g);l[f+1]===ti.spark&&(p*=.6+.4*Math.sin(this.time*34+u*1.7)),a[u*4+3]=p}let h=this.points.geometry;h.attributes.position.needsUpdate=!0,h.attributes.aCol.needsUpdate=!0,h.attributes.aDat.needsUpdate=!0;for(let u of this.rings){if(u.t>=1)continue;u.t=Math.min(1,u.t+t/u.life);let f=Kn.outCubic(u.t);u.mesh.scale.setScalar(u.r0+(u.r1-u.r0)*f),u.mesh.material.opacity=u.a*(1-u.t)*(1-u.t),u.t>=1&&(u.mesh.visible=!1)}for(let u of this.bubbles)u.t>=1||(u.t=Math.min(1,u.t+t/u.life),u.mesh.scale.setScalar(.4+(u.r-.4)*Kn.outCubic(u.t)),u.mesh.material.uniforms.uOpacity.value=(1-u.t)*(1-u.t),u.t>=1&&(u.mesh.visible=!1));this.flash.intensity*=Math.exp(-7*t),this.flash.intensity<.05&&(this.flash.intensity=0);for(let u=this.rockets.length-1;u>=0;u--){let f=this.rockets[u];f.h+=t*15,Ji.copy(f.n).multiplyScalar(f.h),this.emit(Ji.x,Ji.y,Ji.z,Te(-.4,.4),Te(-.4,.4),Te(-.4,.4),.35,.28,.03,2.4,1.9,1.1,1,ti.glow,1,1,0),f.h>=f.top&&(this.burst(Ji,f.color),this.flashAt(Ji,f.color,90),this.onBoom&&this.onBoom(Ji),this.rockets.splice(u,1))}}};var se=(s=0,t=0,e=0)=>new R(s,t,e),lr=se(),Sn=se(),Ha=se(),Uh=se(),Zf=new Re,Hy=se(0,1,0),ei=[...Mi.map(s=>({hex:s.hex,ribbon:16777215,css:s.css,symbol:s.symbol})),{hex:11824127,ribbon:16765514,css:"#c58bff",symbol:"magic"}];function vs(s,t,e,n){let i=se().subVectors(t,s),r=An(new le(e,e,i.length(),5),n);return r.applyQuaternion(new Re().setFromUnitVectors(Hy,i.clone().normalize())),r.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),r}var Ce=.8;function ky(s,t){let e=new Q(s),n=e.clone().multiplyScalar(.72);return be([et(new Ft(Ce,Ce*.82,Ce),(i,r,o)=>i.copy(n).lerp(e,$t(o/(Ce*.82)+.6)),{p:[0,Ce*.41,0]}),et(new Ft(Ce*1.05,Ce*.845,Ce*.2),t,{p:[0,Ce*.415,0]}),et(new Ft(Ce*.2,Ce*.845,Ce*1.05),t,{p:[0,Ce*.415,0]}),et(new Je(Ce*.15,Ce*.055,6,12),t,{p:[-Ce*.15,Ce*.93,0],r:[0,0,.6]}),et(new Je(Ce*.15,Ce*.055,6,12),t,{p:[Ce*.15,Ce*.93,0],r:[0,0,-.6]}),et(new Ht(Ce*.085,8,6),t,{p:[0,Ce*.86,0]})])}function zy(s){let t=new Q(s),e=new Q(16777215),n=et(new Ht(.66,16,6,0,Gt,0,Math.PI/2),(r,o,a,l)=>r.copy(Math.floor((Math.atan2(l,o)+Gt)/Gt*8+.001)%2?t:e),{s:[1,.62,1],p:[0,1.5,0]}),i=[];for(let[r,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])i.push(vs(se(r*.24,Ce*.8,o*.24),se(r*.46,1.52,o*.46),.012,16774364));return be([n,...i])}function Vy(s){return Rn(128,128,t=>{t.fillStyle=s.css,t.beginPath(),t.arc(64,64,52,0,Gt),t.fill(),t.lineWidth=8,t.strokeStyle="#ffffff",t.stroke(),Ra(t,s.symbol,64,64,66,"#ffffff")})}function $f(s){let t={world:s};t.boxGeo=ei.map(n=>ky(n.hex,n.ribbon)),t.boxMat=ei.map(n=>new De({vertexColors:!0,emissive:new Q(n.hex).multiplyScalar(.32)})),t.chuteGeo=ei.map(n=>zy(n.hex)),t.chuteMat=new De({vertexColors:!0,side:Ne,emissive:3817308}),t.badgeMat=ei.map(n=>new Jn({map:Vy(n),transparent:!0,depthWrite:!1,fog:!1}));let e=Rn(4,128,(n,i,r)=>{let o=n.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.55,"rgba(255,255,255,0.28)"),o.addColorStop(1,"rgba(255,255,255,1)"),n.fillStyle=o,n.fillRect(0,0,i,r)});return t.beamTex=e,t.beamGeo=new le(.2,.12,4,10,1,!0).translate(0,2,0),t.beamMat=ei.map(n=>new jt({map:e,color:new Q(n.hex).multiplyScalar(1.5),transparent:!0,opacity:.4,blending:Ee,depthWrite:!1,side:Ne,fog:!1})),t.flatGeo=new en(1,1).rotateX(-Math.PI/2),t.glowMat=ei.map(n=>new jt({map:s.glowTex,color:new Q(n.hex),transparent:!0,opacity:.7,blending:Ee,depthWrite:!1,fog:!1})),t.ringTex=Rn(128,128,n=>{n.strokeStyle="#fff",n.lineWidth=9,n.setLineDash([22,11.5]),n.beginPath(),n.arc(64,64,53,0,Gt),n.stroke(),n.setLineDash([]),n.fillStyle="rgba(255,255,255,0.28)",n.beginPath(),n.arc(64,64,30,0,Gt),n.fill()}),t.shadowTex=Yi(64,[[0,"rgba(0,0,0,1)"],[.5,"rgba(0,0,0,0.5)"],[1,"rgba(0,0,0,0)"]]),t.shadowMat=new jt({map:t.shadowTex,color:659520,transparent:!0,opacity:.4,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),t.colors=ei.map(n=>new Q(n.hex)),t.candyGeo=(()=>{let n=new Q(15742543),i=new Q(16777215);return be([et(new Ht(.2,14,10),(r,o,a,l)=>r.copy(Math.floor((Math.atan2(a,o)+Gt)/Gt*8+l*3)%2?n:i),{s:[1,1,.55]}),et(new $e(.11,.18,6),16777215,{p:[.27,0,0],r:[0,0,Math.PI/2]}),et(new $e(.11,.18,6),16777215,{p:[-.27,0,0],r:[0,0,-Math.PI/2]})])})(),t.candyMat=new De({vertexColors:!0,emissive:8007744}),t}var ka=class{constructor(t){this.kit=t,this.state="gone",this.n=se(),this.color=0,this.alt=0,this.yaw=0,this.t=0,this.pos=se(),this.squash=new ze(1,260,9),this.group=new ne,this.box=new wt(t.boxGeo[0],t.boxMat[0]),this.box.castShadow=!0,this.chute=new wt(t.chuteGeo[0],t.chuteMat),this.badge=new vi(t.badgeMat[0]),this.badge.scale.setScalar(.7),this.badge.position.y=1.55,this.badge.renderOrder=15,this.group.add(this.box,this.chute,this.badge),this.mark=new ne,this.beam=new wt(t.beamGeo,t.beamMat[0]),this.beam.renderOrder=6,this.glow=new wt(t.flatGeo,t.glowMat[0]),this.glow.renderOrder=3,this.ring=new wt(t.flatGeo,new jt({map:t.ringTex,transparent:!0,depthWrite:!1,blending:Ee,fog:!1})),this.ring.renderOrder=4,this.mark.add(this.beam,this.glow,this.ring),this.group.visible=this.mark.visible=!1,t.world.root.add(this.group,this.mark)}setColor(t){let e=this.kit;this.color=t,this.box.geometry=e.boxGeo[t],this.box.material=e.boxMat[t],this.chute.geometry=e.chuteGeo[t],this.badge.material=e.badgeMat[t],this.beam.material=e.beamMat[t],this.glow.material=e.glowMat[t],this.ring.material.color.copy(e.colors[t]).multiplyScalar(1.6)}spawn(t,e,n=10){this.n.copy(t),this.setColor(e),this.state="fall",this.alt=n,this.fallSpeed=3.5,this.yaw=Math.random()*Gt,this.t=0,this.squash.snap(1),this.group.visible=this.mark.visible=!0,this.group.scale.setScalar(1),this.chute.visible=!0,this.chute.scale.setScalar(1),this.holder=null,this.nope=0,this.placeMark(),this.sync(0)}placeMark(){let t=this.kit.world;this.mark.position.copy(this.n).multiplyScalar(t.surfaceR(this.n)+.12),an(this.n,Xe(this.n,Sn),this.mark.quaternion)}drop(t=5){this.state="ground",this.alt=Math.max(0,this.alt),this.vAlt=t,this.holder=null,this.chute.visible=!1,this.group.visible=this.mark.visible=!0,this.group.scale.setScalar(1),this.placeMark()}remove(){this.state="gone",this.group.visible=this.mark.visible=!1,this.holder=null}deliverTo(t,e,n){this.state="deliver",this.t=-e,this.from=this.pos.clone(),this.to=t.clone(),this.done=n,this.mark.visible=!1}flyToGhost(t){this.state="fly",this.t=-t,this.from=this.pos.clone(),this.chute.visible=!1,this.mark.visible=!1}update(t,e,n,i){let r=this.kit.world;this.t+=t;let o=e.time;switch(this.state){case"fall":{this.alt-=this.fallSpeed*t,this.yaw+=t*.6,this.alt<=0&&(this.alt=0,this.state="ground",this.vAlt=0,this.squash.x=.62,this.chute.visible=!1,this.t=0,e.presentLanded(this));break}case"ground":{(this.vAlt||this.alt>0)&&(this.vAlt-=22*t,this.alt+=this.vAlt*t,this.alt<=0&&(this.alt=0,this.vAlt=0,this.squash.x=.7)),this.yaw+=t*.9,this.nope>0&&(this.nope-=t),Math.sin(o*2.2+this.n.x*20)>.985&&this.alt===0&&(this.vAlt=3.2);break}case"tail":{let a=i===0?1.5:1.02,l=ce(this.n,n)*16;l>a&&gs(this.n,on(this.n,n,Sn),(l-a)/16),this.alt=pn(this.alt,1.15*.62+Math.sin(o*5-i*.85)*.16,10,t),this.yaw+=t*1.6;break}case"stolen":{let a=this.holder;this.n.copy(a.n),this.alt=.95+a.bounce,this.yaw=a.yawFacing||0;break}case"deliver":{if(this.t<0)break;let a=$t(this.t/.42),l=Kn.inOutQuad(a);if(this.pos.copy(this.from).lerp(this.to,l),lr.copy(this.pos).normalize(),this.pos.addScaledVector(lr,Math.sin(a*Math.PI)*1.7),this.group.position.copy(this.pos),this.group.scale.setScalar(Me(.9,.45,l)),this.group.rotateY(t*14),a>=1){let c=this.done;this.done=null,this.remove(),c&&c(this)}return}case"fly":{if(this.t<0)break;let a=$t(this.t/.55),l=Kn.inCubic(a),c=e.ghost;this.pos.copy(this.from).lerp(c.pos,l),lr.copy(this.pos).normalize(),this.pos.addScaledVector(lr,Math.sin(a*Math.PI)*2.6),this.group.position.copy(this.pos),this.group.rotateY(t*18),this.group.scale.setScalar(Me(1,.8,l)),a>=1&&(this.n.copy(c.n),this.alt=1.15*.6,this.state="tail",e.presentJoined(this));return}default:return}this.sync(t)}sync(t){let e=this.kit.world,n=this.state,i=e.surfaceR(this.n);this.pos.copy(this.n).multiplyScalar(i+this.alt),this.group.position.copy(this.pos),an(this.n,bn(this.n,this.yaw,Sn),this.group.quaternion);let r=this.squash.update(t),o=n==="tail"?.86:1,a=this.nope>0?Math.sin(this.nope*40)*.18:0;if(this.box.scale.set(o/Math.sqrt(r),o*r,o/Math.sqrt(r)),this.box.rotation.z=a,this.badge.visible=n==="ground"||n==="fall",this.badge.position.y=1.55+Math.sin(this.t*3+this.yaw)*.08+(n==="fall"?1.2:0),n==="fall"){this.group.rotateZ(Math.sin(this.t*2.4)*.16);let l=$t(1-this.alt/10);this.ring.visible=!0,this.ring.scale.setScalar(Me(3.2,1.5,l)),this.ring.material.opacity=.25+l*.6,this.ring.rotation.y=this.t*1.5,this.glow.visible=!1,this.beam.visible=!0,this.beam.scale.set(1,.35+l*.4,1)}else n==="ground"?(this.ring.visible=!1,this.glow.visible=!0,this.glow.scale.setScalar(2.5+Math.sin(this.t*3.4)*.25),this.beam.visible=!0,this.beam.scale.set(1,1,1),this.mark.visible=!0):this.mark.visible=!1}};function Gy(s){let t=new Q(s?1940134:8011712),e=t.clone().multiplyScalar(.5),n=t.clone().lerp(new Q(16777215),.5),i=1641510,r=new ne,o=new ne;r.add(o);let a=be([et(new Ht(.5,20,14),(_,v,y,C)=>{y<-.14?_.copy(n):_.copy(Math.sin(C*12+1)>.3&&C<.22&&y>-.02?e:t)},{s:[1,.86,1.14],p:[0,.54,0]}),vs(se(.13,.9,.22),se(.3,1.3,.4),.024,i),vs(se(-.13,.9,.22),se(-.3,1.3,.4),.024,i),et(new Ht(.06,8,6),s?16769146:16743121,{p:[.3,1.32,.4]}),et(new Ht(.06,8,6),s?16769146:16743121,{p:[-.3,1.32,.4]}),et(new Je(.1,.03,5,10,Math.PI),i,{p:[0,.33,.545],r:[.2,0,0]}),et(new Ft(.055,.07,.03),16777215,{p:[-.035,.385,.565]}),et(new Ft(.055,.07,.03),16777215,{p:[.035,.385,.565]}),...s?[et(new Ht(.5,20,6,0,Gt,1,.36),i,{s:[1.03,.89,1.17],p:[0,.54,0]})]:[]]),l=new De({vertexColors:!0,emissive:t.clone().multiplyScalar(.22)}),c=new wt(a,l);c.castShadow=!0,o.add(c);let h=new De({color:i,emissive:2363448}),u=[new ne,new ne];[-.3,0,.3].forEach((_,v)=>{for(let y of[-1,1]){let C=vs(se(y*.3,0,_),se(y*.52,-.34,_+.03),.045,i),T=new wt(C,h);u[(v+(y>0?0:1))%2].add(T)}});for(let _ of u)_.position.y=.36,o.add(_);let f=new jt({color:new Q(1.7,1.5,.55)}),d=new jt({color:i}),g=new ne,x=new ne;for(let _ of[-1,1]){let v=new wt(new Ht(.165,14,10),f);v.position.set(_*.19,.68,.42);let y=new wt(new Ht(.07,10,8),d);y.position.set(_*.18,.67,.56),g.add(v,y);let C=new wt(new Ft(.3,.075,.08),d);C.position.set(_*.2,.86,.5),C.rotation.z=_*.5,x.add(C)}o.add(g,x);let m=s?be([et(new Ht(.34,14,8,0,Gt,0,Math.PI/2),2306142,{p:[0,.86,-.02],s:[1,.9,1.05]}),et(new Je(.33,.05,6,16),3820684,{p:[0,.87,-.02],r:[Math.PI/2,0,0],s:[1,1,1.05]}),et(new Ht(.09,8,6),16777215,{p:[0,1.2,-.02]})]):be([et(new le(.34,.34,.045,16),1643810,{p:[0,.95,-.02]}),et(new le(.2,.23,.36,16),1643810,{p:[0,1.14,-.02]}),et(new le(.236,.238,.08,16),15217226,{p:[0,1.01,-.02]})]),p=new wt(m,new De({vertexColors:!0,emissive:1841200}));return p.castShadow=!0,o.add(p),{group:r,rock:o,body:c,legs:u,eyes:g,brows:x,hat:p}}var za=class{constructor(t,e){this.kit=t,this.snatcher=e,Object.assign(this,Gy(e)),this.n=se(),this.face=se(0,0,1),this.pos=se(),this.state="dead",this.t=0,this.bounce=0,this.jump=new ze(0,240,9),this.hatPop=new ze(0,90,5),this.shadow=new wt(t.flatGeo,t.shadowMat),this.shadow.scale.setScalar(1.5),this.shadow.renderOrder=1,this.group.visible=this.shadow.visible=!1,t.world.root.add(this.group,this.shadow)}get alive(){return this.state!=="dead"}get scareable(){return this.state==="seek"||this.state==="chew"||this.state==="sit"||this.state==="carry"||this.state==="emerge"||this.state==="wait"}spawn(t,e,n,i){this.n.copy(t),this.target=e,this.speed=n,this.chewTime=i,this.state="emerge",this.t=0,this.chewT=0,this.cargo=null,this.jump.snap(0),this.hatPop.snap(0),this.group.visible=this.shadow.visible=!0,Xe(t,this.face),this.sync(0,0)}targetN(){return this.snatcher?this.target.n:this.target.plugN}scare(t,e){let n=this.state;return n==="chew"&&(this.target.chewing=Math.max(0,this.target.chewing-1)),this.cargo&&(this.cargo.n.copy(this.n),this.cargo.alt=.9,this.cargo.drop(6),this.cargo=null),this.state="flee",this.t=0,this.jump.kick(9),this.hatPop.kick(11),on(this.n,t,this.away=this.away||se()).negate(),n}leave(){this.state==="chew"&&(this.target.chewing=Math.max(0,this.target.chewing-1)),this.cargo&&(this.cargo.remove(),this.cargo=null),this.state!=="dead"&&this.state!=="burrow"&&(this.state="burrow",this.t=0)}kill(){this.state="dead",this.group.visible=this.shadow.visible=!1}update(t,e){if(this.state==="dead")return;this.t+=t;let n=this.kit.world,i=0,r=1,o=0;switch(this.state){case"emerge":{let a=$t(this.t/.6);r=Kn.outBack(a),o=(1-a)*.7,this.t===t&&e.fx.puff(this.pos,this.n,12,2.6,.5),a>=1&&(this.state="seek",this.t=0);break}case"seek":{if(!e.bugTargetValid(this)){e.retargetBug(this)||(this.state="wait",this.t=0);break}let a=this.targetN(),l=ce(this.n,a)*16;on(this.n,a,Sn),this.turnTo(Sn,t,8);let c=Math.min(l,this.speed*t);gs(this.n,Sn,c/16),this.face.addScaledVector(this.n,-this.face.dot(this.n)).normalize(),i=1,l<.22&&(this.t=0,this.snatcher?(this.state="carry",this.cargo=this.target,this.cargo.state="stolen",this.cargo.holder=this,this.cargo.mark.visible=!1,this.jump.kick(5),on(this.n,e.ghost.n,this.away=this.away||se()).negate(),e.bugGrabbed(this)):(this.state="chew",this.chewT=this.chewTime,this.target.chewing++,e.bugStartedChewing(this)));break}case"wait":{this.t>1.2&&(this.state=e.retargetBug(this)?"seek":"wait",this.state==="wait"&&this.t>6&&this.leave());break}case"chew":{if(on(this.n,this.target.n,Sn),this.turnTo(Sn,t,10),this.chewT-=t,!this.target.lit||this.target.unplugged){this.target.chewing=Math.max(0,this.target.chewing-1),this.state="seek";break}e.bugChewing(this,t),this.chewT<=0&&(this.target.chewing=Math.max(0,this.target.chewing-1),this.state="sit",this.t=0,this.jump.kick(6),e.bugUnplugged(this));break}case"sit":on(this.n,e.ghost.n,Sn),this.turnTo(Sn,t,3);break;case"carry":{on(this.n,e.ghost.n,Sn).negate(),this.away.lerp(Sn,1-Math.exp(-1.5*t)).addScaledVector(this.n,-this.away.dot(this.n)).normalize(),this.turnTo(this.away,t,8),gs(this.n,this.away,this.speed*1.2*t/16),this.face.addScaledVector(this.n,-this.face.dot(this.n)).normalize(),this.away.addScaledVector(this.n,-this.away.dot(this.n)).normalize(),i=1.4,this.t>6.5&&(e.bugEscaped(this),this.cargo.remove(),this.cargo=null,this.state="burrow",this.t=0);break}case"flee":{this.t>.32&&(this.away.addScaledVector(this.n,-this.away.dot(this.n)).normalize(),this.turnTo(this.away,t,14),gs(this.n,this.away,7.5*t/16),this.face.addScaledVector(this.n,-this.face.dot(this.n)).normalize(),i=2.2),this.t>1.25&&(this.state="burrow",this.t=0);break}case"burrow":{let a=$t(this.t/.35);if(r=1-Kn.inQuad(a),o=a*.6,this.t===t&&e.fx.puff(this.pos,this.n,14,3,.55),a>=1){this.kill();return}break}}this.sync(t,i,r,o,e.time)}turnTo(t,e,n){let i=Math.atan2(Ha.crossVectors(this.face,t).dot(this.n),this.face.dot(t));this.face.applyAxisAngle(this.n,$t(i,-n*e,n*e))}sync(t,e,n=1,i=0,r=0){let o=this.kit.world,a=this.state;this.jump.update(t),this.hatPop.update(t);let l=o.surfaceR(this.n),c=Math.max(0,this.jump.x);this.bounce=c,this.pos.copy(this.n).multiplyScalar(l+.36+c-i),this.group.position.copy(this.pos),an(this.n,this.face,this.group.quaternion),this.group.scale.setScalar(Math.max(.001,n));let h=r*(9+e*4)+this.n.x*30,u=0,f=0,d=0;e>0&&(u=Math.sin(h)*.17,d=Math.abs(Math.sin(h))*.07),a==="chew"?(f=.28+Math.sin(r*26)*.14,d=Math.abs(Math.sin(r*13))*.05):a==="sit"?(d=Math.abs(Math.sin(r*4.2))*.12,u=Math.sin(r*4.2)*.1):a==="wait"?u=Math.sin(r*3)*.12:a==="flee"&&(f=-.25),this.rock.rotation.set(f,0,u),this.rock.position.y=d;let g=e>0?Math.sin(h)*.55:0;this.legs[0].rotation.x=g,this.legs[1].rotation.x=-g;let x=a==="flee";this.eyes.scale.setScalar(x?1.35:1),this.eyes.position.set(0,x?-.22:0,x?-.14:0),this.brows.visible=!x,this.hat.position.y=Math.max(0,this.hatPop.x)*.5,this.hat.rotation.z=-.12+this.hatPop.v*.02,this.shadow.position.copy(this.n).multiplyScalar(l+.1),an(this.n,this.face,this.shadow.quaternion),this.shadow.scale.setScalar(1.5*n*(1-c*.25)),this.yawFacing=r*2}},Va=class{constructor(t){this.kit=t,this.mesh=new wt(t.candyGeo,t.candyMat),this.mesh.visible=!1,this.n=se(),this.dir=se(),this.pos=se(),this.alive=!1,t.world.root.add(this.mesh)}spawn(t,e,n){this.n.copy(t),this.dir.copy(e),this.speed=n,this.alt=.5,this.vAlt=Te(5,8),this.t=0,this.alive=!0,this.homing=!1,this.mesh.visible=!0,this.mesh.scale.setScalar(1)}update(t,e){if(!this.alive)return;this.t+=t;let n=this.kit.world,i=e.ghost,r=ce(this.n,i.n)*16;if(!this.homing)this.speed>.05&&(gs(this.n,this.dir,this.speed*t/16),this.dir.addScaledVector(this.n,-this.dir.dot(this.n)).normalize(),this.speed*=Math.exp(-3*t)),this.vAlt-=20*t,this.alt+=this.vAlt*t,this.alt<.4&&(this.alt=.4,this.vAlt=Math.abs(this.vAlt)>1.5?-this.vAlt*.45:0),this.t>.45&&r<e.magnetRadius*2.2&&(this.homing=!0);else{let o=10+this.t*8;if(gs(this.n,on(this.n,i.n,Sn),Math.min(r,o*t)/16),this.alt=pn(this.alt,1.15,8,t),r<.75){this.alive=!1,this.mesh.visible=!1,e.candyCollected(this);return}}if(this.t>11){this.alive=!1,this.mesh.visible=!1;return}this.pos.copy(this.n).multiplyScalar(n.surfaceR(this.n)+this.alt+Math.sin(this.t*5)*.06),this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(e.camera.quaternion),this.mesh.rotateZ(this.t*4),this.mesh.visible=this.t<9||Math.sin(this.t*30)>0}},Ga=class{constructor(t,e){this.world=t,this.fx=e;let n=14033980,i=16762938,r=9067062,o=[et(new Ft(1.1,.55,1.9),n,{p:[0,.45,0]}),et(new Ft(1.1,.75,.3),n,{p:[0,.85,-.85]}),et(new Ft(1.14,.1,1.94),i,{p:[0,.74,0]}),et(new Ht(.55,10,8),8014380,{p:[0,1,-.35],s:[1,1.1,1]}),et(new Ht(.4,10,8),n,{p:[0,1,.45],s:[1,1.15,1]}),et(new Ht(.22,10,8),15911332,{p:[0,1.55,.5]}),et(new Ht(.2,10,8),16777215,{p:[0,1.45,.62],s:[1.1,.9,.8]}),et(new $e(.2,.42,8),n,{p:[0,1.86,.46],r:[-.3,0,0]}),et(new Ht(.08,6,5),16777215,{p:[0,2.04,.34]})];for(let a of[-1,1])o.push(et(new Ft(.08,.08,2.5),i,{p:[a*.5,.06,.1]})),o.push(vs(se(a*.5,.06,.8),se(a*.5,.3,.6),.035,i)),o.push(vs(se(a*.5,.06,-.6),se(a*.5,.3,-.5),.035,i));for(let a=0;a<3;a++)for(let l of[-1,1]){if(a===2&&l===1)continue;let c=a===2?0:l*.42,h=2.3+a*1.5;o.push(et(new Ft(.34,.4,.9),r,{p:[c,.62,h]})),o.push(et(new Ft(.26,.3,.36),r,{p:[c,1,h+.5]})),o.push(et(new $e(.05,.34,4),15325104,{p:[c-.1,1.3,h+.45],r:[0,0,.4]})),o.push(et(new $e(.05,.34,4),15325104,{p:[c+.1,1.3,h+.45],r:[0,0,-.4]}));for(let[u,f]of[[-.11,-.3],[.11,-.3],[-.11,.3],[.11,.3]])o.push(et(new Ft(.08,.42,.08),5979438,{p:[c+u,.25,h+f]}))}o.push(vs(se(0,.7,1),se(0,.75,5.3),.02,3810326)),this.mesh=new wt(be(o),new De({vertexColors:!0,emissive:3350570})),this.nose=new wt(new Ht(.11,8,6),new jt({color:new Q(3.2,.5,.4)})),this.nose.position.set(0,1,6.02),this.group=new ne,this.group.add(this.mesh,this.nose),t.root.add(this.group),this.axis=se(.25,1,.1).normalize(),this.dir=Xe(this.axis,se()),this.radius=21.5,this.radiusTarget=21.5,this.speed=.42,this.size=.62,this.trail=0,this.gold=new Q(1,.8,.35),this.pos=se()}update(t,e,n){Ha.copy(this.axis).lerp(e,1-Math.exp(-.7*t)).normalize(),Zf.setFromUnitVectors(this.axis,Ha),this.dir.applyQuaternion(Zf),this.axis.copy(Ha),this.dir.addScaledVector(this.axis,-this.dir.dot(this.axis)).normalize(),this.dir.applyAxisAngle(this.axis,this.speed*t),this.radius=pn(this.radius,this.radiusTarget,1.5,t);let i=Math.sin(n*1.3)*.5;this.pos.copy(this.dir).multiplyScalar(this.radius+i),this.group.position.copy(this.pos),Uh.crossVectors(this.axis,this.dir).normalize(),an(this.dir,Uh,this.group.quaternion),this.group.rotateX(Math.sin(n*1.3+1)*.12),this.group.scale.setScalar(this.size),this.trail-=t,this.trail<=0&&this.group.visible&&(this.trail=.045,lr.copy(this.pos).addScaledVector(Uh,-.9*this.size),this.fx.mote(lr,this.gold,.26,.9,1.8,Math.random()<.4?1:0))}};var Wy=13.2,Xy=9.6,In=()=>new R,Pn=In(),hn=In(),Ki=In(),zn=In(),ni=In(),Le=In(),Nh=In(),ii=In(),Wa=new ie,Fh=new Re,cr=new R(0,1,0),Jf=.085,Xa=.24,hr=new Q(.6,.95,1),h_=new Q(1,.8,.3),Bh=new Q(1,1,1),Kf=new Q(1,.85,.3),qy=s=>Math.round(s).toLocaleString("en-US"),qa=class{constructor(t){Object.assign(this,t),this.world=Wf({scene:this.scene,snowCount:this.view.snowCount}),this.fx=new Oa(this.world),this.kit=$f(this.world),this.ghost=new Ba(this.world),this.sleigh=new Ga(this.world,this.fx),this.presents=[],this.bugs=[],this.candies=[],this.tail=[],this.jobs=[],this.perks={},this.steer={x:0,y:0},this.time=0,this.modeT=0,this.mode="title",this.paused=!1,this.freeze=0,this.score=0,this.night=0,this.streak=0,this.streakT=0,this.booCd=0,this.shakeMeter=0,this.stormUntil=0,this.trauma=0,this.zoom=new ze(1,55,9),this.inside=0,this.blend=0,this.titleAngle=.9,this.focusN=this.ghost.n.clone(),this.spawnN=In(),this.wanderN=this.ghost.n.clone(),this.wanderT=0,this.attractT=3,this.restT=0,this.greet=0,this.viewerN=In(),this.poseA={pos:In(),quat:new Re,fov:40},this.poseB={pos:In(),quat:new Re,fov:40},this.proj={x:0,y:0,front:!1,hidden:!1,on:!1},this.houseState=this.world.houses.map(()=>({have:0,need:0,lit:!1,warn:!1,out:!1})),this.carryCss=[],this.arrowList=[],this.arrowPool=Array.from({length:10},()=>({x:0,y:0,angle:0,css:"",symbol:"",cls:""})),this.tips={},this.stats={},this.autoplay=!1,this.botSkill=.9,this.fx.onBoom=()=>{this.mode!=="title"&&this.sound.play("firework")},this.world.onBrush=e=>{Pn.copy(e.n).multiplyScalar(this.world.surfaceR(e.n)+1.7*e.scale),this.fx.puff(Pn,e.n,5,1.5,.36)},this.beacons=this.world.houses.map(e=>{let n=new wt(this.kit.beamGeo,new jt({map:this.kit.beamTex,color:new Q(e.color.hex).multiplyScalar(1.7),transparent:!0,opacity:0,blending:Ee,depthWrite:!1,side:Ne,fog:!1}));return n.position.copy(e.group.position).addScaledVector(e.n,2.3),n.quaternion.copy(e.group.quaternion),n.scale.set(2.6,1.35,2.6),n.renderOrder=6,n.visible=!1,this.world.root.add(n),n}),this.enterTitle(),this.updateCamera(0)}perk(t){return this.perks[t]||0}get carryCap(){return rn.carry+2*this.perk("ribbon")}get booRadius(){return rn.booRadius*(1+.3*this.perk("lungs"))}get booCooldown(){return rn.booCooldown*Math.pow(.7,this.perk("breath"))}get magnetRadius(){return rn.pickupRadius*(1+.9*this.perk("magnet"))}get streakWindow(){return rn.streakWindow*(1+.6*this.perk("streak"))}after(t,e,n=!1){this.jobs.push({t:this.time+t,fn:e,mode:n?null:this.mode})}project(t){let e=this.camera,n=this.proj;Pn.copy(t).applyMatrix4(e.matrixWorldInverse),n.front=Pn.z<-.1,Pn.applyMatrix4(e.projectionMatrix),n.x=(Pn.x*.5+.5)*this.view.width,n.y=(-Pn.y*.5+.5)*this.view.height,hn.copy(t).sub(e.position);let i=$t(-e.position.dot(hn)/hn.lengthSq(),0,1);return Ki.copy(e.position).addScaledVector(hn,i),n.hidden=!n.front||i>0&&i<.97&&Ki.length()<16-.5,n.on=!n.hidden&&n.x>0&&n.x<this.view.width&&n.y>0&&n.y<this.view.height,n}popAt(t,e,n){let i=this.project(t);if(i.hidden)return;let r=this.view,o=Math.min(r.width/2-4,e.length*(n&&n.includes("big")?10.5:7.5)+8);this.ui.pop($t(i.x,o,r.width-o),$t(i.y,r.hudTop+96,r.height-150),e,n,r.hudTop+50)}say(t,e,n){let i=this.project(t);i.on&&this.ui.bubble(i.x,i.y,e,n)}near(t,e=15){return ce(t,this.ghost.n)*16<e}addScore(t,e,n="",i){this.score+=t,e&&this.popAt(e,i||`+${t}`,n)}charge(t){let e=this.shakeMeter;this.shakeMeter=Math.min(1,e+t*(1+.45*this.perk("globe"))),e<1&&this.shakeMeter>=1&&(this.sound.play("shakeReady"),this.ui.toast("SHAKE READY!","cool"))}getPresent(){for(let e of this.presents)if(e.state==="gone")return e;let t=new ka(this.kit);return this.presents.push(t),t}getBug(t){for(let n of this.bugs)if(!n.alive&&n.snatcher===t)return n;let e=new za(this.kit,t);return this.bugs.push(e),e}getCandy(){for(let e of this.candies)if(!e.alive)return e;if(this.candies.length>=30)return null;let t=new Va(this.kit);return this.candies.push(t),t}clearActors(){for(let t of this.presents)t.remove();for(let t of this.bugs)t.kill();for(let t of this.candies)t.alive=!1,t.mesh.visible=!1;this.tail.length=0,this.jobs.length=0;for(let t of this.world.houses)t.chewing=0}setMode(t){this.mode=t,this.modeT=0,this.ui.app.dataset.mode=t}enterTitle(){let t=this.world;this.clearActors(),this.setMode("title"),this.paused=!1,this.restT=0,this.wanderT=0,this.inside=0,this.blend=0;for(let n of t.houses)n.reset(2),n.showcase(!0),n.xray=!1;t.setTreeProgress(8),t.setStar(!0),t.setDawn(0),this.stormUntil=0,this.zoom.snap(1),this.trauma=0,this.ghost.speedMul=1,this.ghost.setExpr("idle",0),this.sleigh.radiusTarget=21.5,this.sleigh.size=.5;let e=this.ui;e.showHud(!1),e.hideCard(),e.hideResults(),e.pause(!1),e.el.perks.hidden=!0,e.showTitle(!0,this.store.best),e.dawn(0),e.danger(0),this.input.enabled=!1,this.sound.setMode("title"),this.sound.setTension(!1)}play(){if(this.mode!=="title")return;this.setMode("intro"),this.ghost.watch=null,this.restT=0,this.introDark=!1,this.ui.showTitle(!1),this.sound.play("whoosh");let t=this.titleAngle,e=56*Math.PI/180;this.spawnN.set(Math.cos(t)*Math.cos(e),Math.sin(e),Math.sin(t)*Math.cos(e)),this.perks={},this.score=0,this.shakeMeter=0,this.tips={},this.ui.score(0,!0)}startNight(t){let e=this.world;this.clearActors(),this.night=t,this.cfg=Df(t),this.duration=this.cfg.duration+25*this.perk("owl"),this.timeLeft=this.duration;for(let n of e.houses)n.reset(this.cfg.need),n.xray=!1;e.setTreeProgress(0),e.setStar(!1),e.setDawn(0),this.stormUntil=0,this.litCount=0,this.firstLit=!1,this.streak=0,this.streakT=0,this.booCd=0,this.spawnT=1.2,this.bugT=this.cfg.humbug.first,this.blizzardT=16,this.lastTick=99,this.lastFull=-9,this.scoreAtStart=this.score,this.stats={delivered:0,bestStreak:0,scared:0,rescued:0,catches:0},this.ghost.speedMul=1+.14*this.perk("cocoa"),this.ghost.setExpr("idle",0),this.inside=1,this.blend=1,this.sleigh.radiusTarget=27,this.sleigh.size=.8,this.setMode("card"),this.input.enabled=!1,this.ui.showHud(!1),this.ui.dawn(0),this.ui.danger(0),this.ui.card(this.cfg,La(this.duration)),this.sound.play("card"),this.sound.setMode("game"),this.sound.setIntensity(0),this.sound.setTension(!1),this.store.best.night=Math.max(this.store.best.night||1,t)}go(){if(this.mode==="card"){this.setMode("play"),this.ui.hideCard(),this.ui.showHud(!0),this.ui.score(this.score,!0),this.input.enabled=!0,this.input.clear(),this.wantBoo=this.wantShake=!1,this.ui.toast("GO!","gold"),this.sound.play("go");for(let t=0;t<3;t++)this.spawnPresent(4.5+t*2.2,!0)}}pause(){this.mode!=="play"||this.paused||(this.paused=!0,this.input.release(),this.ui.pause(!0,this.store.settingsView()),this.sound.suspend())}resume(){this.paused&&(this.paused=!1,this.ui.pause(!1),this.sound.resume(),this.input.clear())}restart(){this.paused=!1,this.ui.pause(!1),this.ui.hideResults(),this.sound.resume(),this.score=this.scoreAtStart||0,this.startNight(this.night||1)}quit(){this.sound.resume(),this.enterTitle()}winNight(){let t=this.world;this.setMode("win"),this.input.enabled=!1,this.steer.x=this.steer.y=0;for(let r of this.bugs)r.alive&&r.leave();let e=this.timeLeft/this.duration;this.stars=e>.45?3:e>.18?2:1,this.timeBonus=Math.round(this.timeLeft)*We.timeBonus,this.score+=this.timeBonus,t.setStar(!0),t.bigTree.burst=4,t.setDawn(0),this.ui.dawn(0),this.ui.danger(0),this.ui.hint(null),this.sound.setTension(!1),this.sound.setIntensity(3),this.sound.play("win"),this.ghost.setExpr("happy",4),this.zoom.target=1.22,this.trauma=Math.max(this.trauma,.45);let n=this.cfg.finale;this.ui.toast(n?"YOU SAVED CHRISTMAS!":"ALL LIT UP!","gold",n?"Merry and very bright":`${La(this.timeLeft)} to spare`),this.ui.flash(.4,"#fff4c8");let i=n?26:12;for(let r=0;r<i;r++)this.after(.25+r*.26+Math.random()*.15,()=>{let o=this.world.freeSpot({near:this.ghost.n,minArc:.15,maxArc:.75,clear:0});this.fx.firework(o,this.kit.colors[Math.random()*5|0],Te(7,11))});n&&(this.sleigh.radiusTarget=22.5,this.sleigh.size=1.15,this.after(1.6,()=>this.sound.play("hoho"))),this.winLength=n?8:4.4,this.store.best.score=Math.max(this.store.best.score||0,this.score),this.store.save()}failNight(){this.setMode("fail"),this.input.enabled=!1,this.steer.x=this.steer.y=0;for(let t of this.bugs)t.alive&&t.leave();this.ui.hint(null),this.ui.toast("SUNRISE!","bad","The town woke up in the dark"),this.sound.setTension(!1),this.sound.play("fail"),this.ghost.setExpr("sad",6),this.store.best.score=Math.max(this.store.best.score||0,this.score),this.store.save()}showResults(t){this.setMode("results");let e=this.stats,n=this.night,i=this.world.houses.length,r=[["Houses lit",`${this.litCount} / ${i}`],["Presents delivered",e.delivered],["Best HO HO HO streak",`x${e.bestStreak}`],["Humbugs spooked",e.scared]];t&&r.push(["Time left bonus",`+${qy(this.timeBonus)}`]);let o;if(t)this.cfg.finale?o="Every house is merry and bright. Bonus nights await!":this.stars===3?o="Three stars! Santa is seriously impressed.":o="Light them all faster to earn more stars.";else{let a=i-this.litCount;o=`So close! Just ${a} more house${a===1?"":"s"} to light.`}this.ui.showHud(!1),this.ui.results({ribbon:n<=3?`Night ${n} of 3`:`Bonus night ${n-3}`,title:t?this.cfg.finale?"You saved Christmas!":"Santa\u2019s Nice List":"Sunrise!",stars:this.stars,rows:r,total:this.score,note:o,win:t,nextLabel:"UNWRAP A GIFT"})}next(){if(this.mode!=="results")return;this.ui.hideResults(),this.setMode("perks");let t=Uf.filter(e=>this.perk(e.id)<e.max);for(let e=t.length-1;e>0;e--){let n=Math.random()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}if(!t.length)return this.startNight(this.night+1);this.ui.perks(t.slice(0,3).map(e=>({perk:e,have:this.perk(e.id)})))}pickPerk(t){this.mode==="perks"&&(this.perks[t]=this.perk(t)+1,this.startNight(this.night+1))}retry(){this.mode==="results"&&this.restart()}doBoo(t=!1){let e=this.ghost,n=this.world,i=this.booRadius;if(this.booCd=this.booCooldown,e.boo(),Le.copy(e.pos),this.fx.ring(Le,e.n,.5,i,.42,hr,1.4),this.fx.ring(Le,e.n,.3,i*.72,.6,Bh,.6),this.fx.bubble(Le,i,.45,hr),this.fx.shock(Le,e.n,28,hr,i*2.3),n.wobbleNear(e.n,i*1.25,1),t)return 0;this.sound.play("boo"),this.say(Le.addScaledVector(e.n,1.6),"BOO!","boo"),this.trauma=Math.max(this.trauma,.42);for(let o of n.houses)ce(e.n,o.n)*16<i&&(o.bump(.55),this.fx.puff(o.top,o.n,8,2.2,.5));for(let o of this.presents)o.state==="fall"&&ce(e.n,o.n)*16<i&&(o.fallSpeed=16);let r=0;for(let o of this.bugs)o.scareable&&ce(e.n,o.n)*16<i+.4&&(this.scareBug(o,e.n),r++);if(r>=2){let o=We.scare*r;this.addScore(o,e.pos,"big gold",`${r===2?"DOUBLE":r===3?"TRIPLE":"MEGA"} BOO! +${o}`)}return r&&(this.freeze=.07,this.tips.scared=!0),r}scareBug(t,e){let n=t.scare(e,this);this.stats.scared++,Le.copy(t.pos).addScaledVector(t.n,1.2),this.say(Le,"EEK!"),this.near(t.n)&&this.sound.play("eek"),this.addScore(We.scare,t.pos,"mint"),this.charge(.05),this.fx.sparkle(t.pos,10,Bh,{speed:4,life:.4,size:.25,shape:0});let i=n==="sit"||n==="chew"?3:2;for(let r=0;r<i;r++){let o=this.getCandy();if(!o)break;Xe(t.n,zn).applyAxisAngle(t.n,Math.random()*Gt),o.spawn(t.n,zn,Te(2.5,5))}if(n==="sit"){let r=t.target;r.unplugged=!1,r.flash=1,r.bump(.8),this.stats.rescued++,this.sound.play("relight"),this.addScore(We.rescue,r.top,"gold",`LIGHTS BACK! +${We.rescue}`),this.fx.sparkle(r.top,24,this.kit.colors[r.colorIdx],{speed:5,life:.8,size:.3})}else n==="carry"&&this.addScore(We.rescue,t.pos,"gold",`SAVED! +${We.rescue}`)}doShake(){let t=this.ghost;this.shakeMeter=0,this.tips.shook=!0,this.sound.play("shake"),this.ui.flash(.55,"#dff6ff"),this.ui.toast("SHAKE!","cool"),this.trauma=1,this.stormUntil=this.time+2.6,t.boost=5,t.boo(),this.fx.ring(t.pos,t.n,1,14,.9,hr,1.2),this.fx.ring(t.pos,t.n,.5,9,.7,Bh,.8),this.world.wobbleNear(t.n,40,1);for(let n of this.world.houses)n.bump(.7);for(let n of this.bugs)n.scareable&&this.scareBug(n,t.n);let e=0;for(let n of this.presents)(n.state==="ground"||n.state==="fall")&&(this.tail.push(n),n.flyToGhost(.15+e*.07),this.fx.puff(n.pos,n.n,5,2,.4),e++);e&&this.after(.5,()=>this.sound.play("magic"))}wantsByColor(){let t=[0,0,0,0];for(let e of this.world.houses)e.lit||(t[e.colorIdx]+=e.need-e.have);return t}spawnPresent(t=10,e=!1){let n=this.wantsByColor(),i=0,r=0,o=[this.ghost.n];for(let f of this.presents)f.state==="gone"||f.state==="deliver"||(f.color===bi?r++:n[f.color]--,(f.state==="ground"||f.state==="fall")&&(i++,o.push(f.n)));let a=-r;for(let f of n)a+=Math.max(0,f);if(a<=0||i>=this.cfg.maxField)return!1;let l=Math.random()*n.reduce((f,d)=>f+Math.max(0,d),0),c=0;for(let f=0;f<4;f++)if(l-=Math.max(0,n[f]),l<=0){c=f;break}Math.random()<.07+.14*this.perk("lucky")&&(c=bi);let h=e||Math.random()<.5?this.ghost.n:null,u=this.world.freeSpot({near:h,minArc:.28,maxArc:e?.6:1.05,clear:1.1,avoid:o,avoidDist:2.4});return this.getPresent().spawn(u,c,t),!0}rebalance(){let t=this.wantsByColor(),e=["ground","fall","fly","tail","stolen"];for(let n=0;n<4;n++){let i=this.presents.filter(r=>r.color===n&&e.includes(r.state));i.sort((r,o)=>e.indexOf(r.state)-e.indexOf(o.state));for(let r=i.length-t[n];r>0;r--){let o=i[r-1];o.setColor(bi),this.fx.sparkle(o.pos,14,this.kit.colors[bi],{speed:3,life:.6,size:.28})}}}presentLanded(t){this.fx.puff(t.pos,t.n,9,2.1,.45),this.near(t.n,12)&&this.sound.play("land")}presentJoined(){}checkPickups(){let t=this.ghost,e=this.carryCap,n=this.magnetRadius;for(let i of this.presents){let r=i.state;if(r!=="ground"&&r!=="fall")continue;let o=ce(t.n,i.n)*16;if(r==="fall"){if(i.alt>2.7||o>1.5)continue}else if(o>n)continue;if(this.tail.length>=e){r==="ground"&&i.nope<=0&&o<1.35&&(i.nope=.55,this.ui.carryNope(),this.time-this.lastFull>1.4&&(this.lastFull=this.time,this.sound.play("full"),this.popAt(t.pos,"HANDS FULL!","pink")));continue}let a=r==="fall";this.tail.push(i),o>1.7?i.flyToGhost(0):(i.state="tail",i.chute.visible=!1,i.mark.visible=!1),a?(this.stats.catches++,this.addScore(We.airCatch,i.pos,"mint",`CATCH! +${We.airCatch}`),t.setExpr("happy",.7)):this.addScore(We.pickup,i.pos),this.sound.play("pickup",this.tail.length-1),this.fx.sparkle(i.pos,8,this.kit.colors[i.color],{speed:2.6,life:.45,size:.24}),t.hop(2.4),this.tips.picked=!0}}tryDeliver(t){let e=0;for(let n=0;n<this.tail.length&&t.have<t.need;){let i=this.tail[n];i.state==="tail"&&(i.color===t.colorIdx||i.color===bi)?(this.tail.splice(n,1),this.deliver(i,t,e++)):n++}e&&(this.ghost.boost=1.9,this.tips.delivered=!0,this.tips.need||(this.tips.need=!0,this.tips.needUntil=this.time+5),t.have>=t.need&&this.after(.34+e*.09,()=>this.lightHouse(t)))}deliver(t,e,n){let i=t.color;e.have++,this.stats.delivered++,this.streak=this.streakT>0?this.streak+1:1,this.streakT=this.streakWindow,this.stats.bestStreak=Math.max(this.stats.bestStreak,this.streak);let r=We.deliver+We.streakStep*Math.min(9,this.streak-1)+(i===bi?We.magic:0),o=this.streak,a=e.giftSlots[(e.gifts.length+n)%e.giftSlots.length];this.after(n*.09,()=>{this.sound.play("deliver",o),this.addScore(r,Pn.copy(e.top).addScaledVector(e.n,n*.5),"gold")}),t.deliverTo(a,n*.09,()=>{e.addGift(new wt(this.kit.boxGeo[i],this.kit.boxMat[i])),this.fx.sparkle(a,10,this.kit.colors[i],{speed:2.6,life:.5,size:.24}),e.bump(.45)}),o===5&&this.after(.2,()=>this.sound.play("hoho")),this.charge(.07)}lightHouse(t){if(t.lit)return;t.lit=!0,t.flash=1,t.bump(1.3),this.firstLit=!0;let e=this.kit.colors[t.colorIdx];this.sound.play("house");let n=this.world.houses.filter(a=>a.lit&&!a.unplugged).length,i=this.world.houses.length,r=null;n===1&&this.night===1?r=["LIGHTS ON!",`${i-1} houses to go`]:n===i/2?r=["HALFWAY!",""]:n===i-1&&(r=["ONE MORE!",""]),r&&this.ui.toast(r[0],"gold",r[1]);let o=r||n===i;this.addScore(We.house,Pn.copy(t.top).addScaledVector(t.n,1),"big gold",o?`+${We.house}`:`LIGHTS ON! +${We.house}`),this.fx.confetti(t.top,t.n,46,this.kit.colors,7),this.fx.sparkle(t.top,30,e,{speed:6,life:.9,size:.34}),this.fx.ring(t.center,t.n,1,6.5,.7,e,1.2),this.fx.flashAt(t.top,e,70),this.zoom.kick(-1.4),this.trauma=Math.max(this.trauma,.3),this.freeze=.06,this.ghost.setExpr("happy",1.2),this.charge(.12),this.rebalance()}candyCollected(t){this.addScore(We.candy,t.pos,"pink"),this.sound.play("candy"),this.charge(.012)}bugTargetValid(t){return t.snatcher?t.target.state==="ground":t.target.lit&&!t.target.unplugged}pickHouseForBug(t){let e=new Set;for(let i of this.bugs)i.alive&&i!==t&&!i.snatcher&&i.state!=="flee"&&i.state!=="burrow"&&e.add(i.target);let n=this.world.houses.filter(i=>i.lit&&!i.unplugged&&!e.has(i));return n.length?n[Math.random()*n.length|0]:null}pickPresentForBug(t){let e=new Set;for(let r of this.bugs)r.alive&&r!==t&&r.snatcher&&e.add(r.target);let n=null,i=0;for(let r of this.presents){if(r.state!=="ground"||e.has(r))continue;let o=ce(r.n,this.ghost.n);o>i&&(i=o,n=r)}return i*16>7?n:null}retargetBug(t){let e=t.snatcher?this.pickPresentForBug(t):this.pickHouseForBug(t);return e?(t.target=e,!0):!1}spawnBug(){let t=this.cfg.humbug,e=0;for(let a of this.bugs)a.alive&&e++;if(e>=t.max)return!1;let n=Math.random()<this.cfg.snatch,i=n?this.pickPresentForBug(null):this.pickHouseForBug(null);if(!i)return!1;let r=i.n,o=this.world.freeSpot({near:r,minArc:5.5/16,maxArc:8.5/16,clear:.9,avoid:[this.ghost.n],avoidDist:6.5});return this.getBug(n).spawn(o,i,t.speed*(n?1.15:1),t.chew),this.near(o,12)&&this.sound.play("poof"),!0}bugStartedChewing(t){Le.copy(t.pos).addScaledVector(t.n,1.3),this.say(Le,"BAH!","bad"),this.near(t.n,16)&&this.sound.play("bah"),this.tips.warned||(this.tips.warned=!0,this.ui.toast("HUMBUG ALERT!","bad","One is chewing on the lights"))}bugChewing(t,e){t.sparkT=(t.sparkT||0)-e,!(t.sparkT>0)&&(t.sparkT=.11,Le.copy(t.pos).addScaledVector(t.face,.55).addScaledVector(t.n,.1),this.fx.sparkle(Le,2,Kf,{speed:3,life:.35,size:.2,grav:6}),t.chompT=(t.chompT||0)+1,t.chompT%4===0&&this.near(t.n,11)&&this.sound.play("chew"))}bugUnplugged(t){let e=t.target;e.unplugged=!0,Le.copy(t.pos).addScaledVector(t.n,1.3),this.say(Le,"HUMBUG!","bad"),this.sound.play("unplug"),this.fx.sparkle(e.top,16,Kf,{speed:5,life:.5,size:.26,grav:5}),this.near(e.n,12)&&(this.trauma=Math.max(this.trauma,.25))}bugGrabbed(t){Le.copy(t.pos).addScaledVector(t.n,1.5),this.say(Le,"MINE!","bad"),this.near(t.n,14)&&this.sound.play("steal")}bugEscaped(t){this.popAt(t.pos,"STOLEN!","pink")}update(t){let e=this.input;if(e.update(),e.take("mute")&&this.ui.h.mute(),e.take("pause")&&(this.paused?this.resume():this.pause()),e.take("confirm")&&(this.mode!=="play"||this.paused)&&this.ui.confirm(),!this.paused){this.freeze>0&&(this.freeze-=t,t*=.08),this.time+=t,this.modeT+=t;for(let n=this.jobs.length-1;n>=0;n--){let i=this.jobs[n];this.time>=i.t&&(this.jobs.splice(n,1),(i.mode===null||i.mode===this.mode)&&i.fn())}switch(this.mode){case"title":this.updateTitle(t);break;case"intro":this.updateIntro(t);break;case"card":this.steer.x=this.steer.y=0,(this.modeT>7||this.autoplay)&&this.go();break;case"play":this.updatePlay(t);break;case"win":this.spinView(t,.22),this.modeT>this.winLength&&(this.zoom.target=1.08,this.showResults(!0));break;case"fail":{let n=$t(this.modeT/2);this.world.setDawn(Me(.55,1,n)),this.ui.dawn(Me(.4,.8,n)),this.modeT>3.2&&this.showResults(!1);break}default:this.spinView(t,.08)}this.updateWorld(t)}}spinView(t,e){let n=this.ghost;n.fwd.applyAxisAngle(n.n,e*t)}botSteer(t,e=1){let n=this.ghost,i=ce(n.n,t)*16;if(i<.35)return this.steer.x=this.steer.y=0,i;on(n.n,t,zn),ni.crossVectors(n.fwd,n.n).normalize();let r=Math.min(1,i/2.2)*e;return this.steer.x=zn.dot(ni)*r,this.steer.y=zn.dot(n.fwd)*r,i}updateTitle(t){this.titleAngle+=t*Jf;let e=this.ghost,n=this.viewerN.copy(this.camera.position).normalize();if(e.watch=n,this.restT>0){this.restT-=t,this.steer.x=this.steer.y=0,this.attractT-=t,this.attractT<=0&&(this.attractT=99,this.greet++%2?(e.setExpr("happy",1.1),e.hop(4)):(this.doBoo(!0),this.booCd=0)),this.restT<=0&&(this.wanderT=0);return}if(this.wanderT-=t,this.wanderT<=0){this.wanderT=7;let i=this.titleAngle+Jf*4.5;ii.set(Math.cos(i)*Math.cos(Xa),Math.sin(Xa),Math.sin(i)*Math.cos(Xa)),ni.crossVectors(cr,ii).normalize(),Ki.crossVectors(ii,ni).normalize();let r=Te(.66,.98),o=Te(-.25,1);hn.copy(ii).multiplyScalar(Math.cos(r)).addScaledVector(Ki,Math.sin(r)*Math.cos(o)).addScaledVector(ni,Math.sin(r)*Math.sin(o)).normalize(),this.wanderN.copy(this.world.freeSpot({near:hn,maxArc:.16,clear:2.6}))}this.botSteer(this.wanderN,.62)<.7&&(this.restT=Te(2.6,3.8),this.attractT=.95)}updateIntro(t){let n=$t(this.modeT/3),i=Kn.inOutCubic(n);this.inside=i,this.blend=i;let r=this.ghost;this.botSteer(this.spawnN,1),on(r.n,cr,zn);let o=Math.atan2(hn.crossVectors(r.fwd,zn).dot(r.n),r.fwd.dot(zn));r.fwd.applyAxisAngle(r.n,$t(o,-2.6*t,2.6*t)),!this.introDark&&this.modeT>.5&&(this.introDark=!0,this.sound.play("lightsOut"),this.world.houses.forEach((a,l)=>this.after(l*.1,()=>a.showcase(!1))),this.after(.5,()=>{this.world.setTreeProgress(0),this.world.setStar(!1)})),this.modeT>3+.3&&this.startNight(1)}updatePlay(t){let e=this.ghost,n=this.world,i=this.cfg;this.autoplay?this.botPlay():(this.steer.x=this.input.x,this.steer.y=this.input.y),this.timeLeft-=t;let r=$t(1-this.timeLeft/32)*.55;if((r>0||n.dawn>0)&&(n.setDawn(r),this.ui.dawn(r*.7)),this.sound.setTension(this.timeLeft<30),this.timeLeft<10.5){let a=Math.ceil(this.timeLeft);a!==this.lastTick&&(this.lastTick=a,this.sound.play("tick",a)),this.ui.danger(.35+.45*Math.abs(Math.sin(this.timeLeft*Math.PI)))}else this.ui.danger(0);if(this.timeLeft<=0){this.timeLeft=0,this.failNight();return}this.booCd=Math.max(0,this.booCd-t),(this.input.take("boo")||this.wantBoo)&&(this.wantBoo=!1,this.booCd<=0&&this.doBoo()),(this.input.take("shake")||this.wantShake)&&(this.wantShake=!1,this.shakeMeter>=1&&this.doShake()),this.streak>0&&(this.streakT-=t,this.streakT<=0&&(this.streak=0)),this.spawnT-=t,this.spawnT<=0&&(this.spawnT=i.spawnEvery*Te(.75,1.25),this.spawnPresent()),this.firstLit&&(this.bugT-=t,this.bugT<=0&&(this.bugT=this.spawnBug()?i.humbug.every*Te(.8,1.2):2.5)),i.blizzard&&(this.blizzardT-=t,this.blizzardT<=0&&(this.blizzardT=Te(30,40),this.stormUntil=this.time+9,this.ui.toast("BLIZZARD!","cool","Hold on to your hat"),this.sound.play("whoosh"))),this.checkPickups();let o=0;for(let a of n.houses){let l=ce(e.n,a.n)*16;a.xray=l<2.15,l<rn.houseRadius&&!a.lit&&a.have<a.need&&this.tail.length&&this.tryDeliver(a),a.lit&&!a.unplugged&&o++}if(o!==this.litCount&&(this.litCount=o,n.setTreeProgress(o),this.sound.setIntensity(Math.min(3,Math.floor(o/n.houses.length*3.2)))),this.perk("snowmen")){for(let a of n.snowmen)if(!(a.cool>0)){for(let l of this.bugs)if(l.scareable&&ce(a.n,l.n)*16<4.6){a.cool=7,a.hop.kick(8),a.hatHop.kick(10),Le.copy(a.n).multiplyScalar(n.surfaceR(a.n)+2.6),this.say(Le,"BOO!","boo"),this.fx.ring(Le,a.n,.4,4.6,.45,hr,1),this.near(a.n)&&this.sound.play("boo"),this.scareBug(l,a.n);break}}}this.updateHints(),o===n.houses.length&&this.winNight()}updateHints(){let t=this.tips,e=this.input.touch,n=null;this.night===1&&!t.picked?n=e?"Drag anywhere to float. Scoop up a <b>present</b>!":"Float with <b>WASD</b> or the <b>arrow keys</b>. Scoop up a <b>present</b>!":this.night===1&&!t.delivered&&this.tail.length?n="Now float right <b>through</b> the house with the matching roof!":t.needUntil>this.time?n=`Every house wants <b>${this.cfg.need}</b> presents. Light them all before sunrise!`:!t.scared&&this.bugs.some(i=>i.state==="chew"||i.state==="sit")?n=e?"A Humbug is at the lights! Float close and tap <b>BOO!</b>":"A Humbug is at the lights! Float close and press <b>SPACE</b> to BOO!":!t.shook&&this.shakeMeter>=1&&(n=e?"The snow globe is charged. Tap <b>SHAKE</b>!":"The snow globe is charged. Press <b>SHIFT</b> to SHAKE!"),this.ui.hint(n)}botPlay(){let t=this.ghost,e=null,n=!1,i=1e9;for(let r of this.bugs){if(!r.scareable)continue;let o=ce(t.n,r.n)*16;o<this.booRadius*.8&&this.booCd<=0&&(this.wantBoo=!0),(r.state==="chew"||r.state==="sit")&&o<i&&(i=o,e=r.n,n=!0)}if(!e&&this.tail.length){let r=1e9;for(let o of this.world.houses){if(o.lit||o.have>=o.need||!this.tail.some(l=>l.color===o.colorIdx||l.color===bi))continue;let a=ce(t.n,o.n);a<r&&(r=a,e=o.n)}}if(!n&&this.tail.length<this.carryCap){let r=1e9,o=null;for(let a of this.presents){if(a.state!=="ground"&&a.state!=="fall")continue;let l=ce(t.n,a.n);l<r&&(r=l,o=a)}o&&(!e||r*16<5)&&(e=o.n)}this.shakeMeter>=1&&(this.wantShake=!0),e?this.botSteer(e,this.botSkill):this.steer.x=this.steer.y=0}updateWorld(t){let e=this.world,n=this.ghost;e.stormTarget=this.time<this.stormUntil?1:0,n.size=Me(3.1,1.25,this.blend),n.lift=(n.size-1.25)*.62,n.update(t,this.steer);for(let r=0;r<this.tail.length;r++)this.tail[r].update(t,this,r===0?n.n:this.tail[r-1].n,r);for(let r of this.presents)r.state!=="gone"&&r.state!=="tail"&&!this.tail.includes(r)&&r.update(t,this);for(let r of this.bugs)r.update(t,this);for(let r of this.candies)r.update(t,this);n.boost>0&&n.speed>4&&Math.random()<t*40&&this.fx.mote(n.pos,hr,.3,.45,1.6,1);let i=this.mode==="title"||this.mode==="intro";this.sleigh.update(t,i?hn.set(.25,1,.1).normalize():n.n,this.time),e.setInside(this.inside),e.update(t,n.n),this.fx.update(t),this.updateCamera(t),(this.mode==="play"||this.mode==="win")&&this.updateHud(t),this.ui.update(t)}gamePose(t){let e=this.ghost,n=this.view,i=$t((1.2-n.aspect)/.75),r=$t((540-n.height)/200),o=(1+i*.34-r*.2)*this.zoom.x,a=this.focusN;Le.copy(a).multiplyScalar(this.world.surfaceR(a)+1.15*.7),Nh.copy(e.fwd).addScaledVector(a,-e.fwd.dot(a)).normalize(),t.pos.copy(Le).addScaledVector(a,Wy*o).addScaledVector(Nh,-Xy*o),ii.copy(Le).addScaledVector(Nh,1.5),Wa.lookAt(t.pos,ii,a),t.quat.setFromRotationMatrix(Wa),t.fov=Me(46,58,i)}titlePose(t){let e=this.view,n=this.titleAngle,i=Xa,r=34,o=Math.tan(r*Math.PI/360),a=e.aspect>=1.1,l=Math.max(28.5/(o*(a?.84:.6)),26.5/(o*e.aspect*(a?.52:.92)));hn.set(Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i)),t.pos.copy(hn).multiplyScalar(l),t.pos.y-=1.5,ni.crossVectors(hn,cr).normalize().negate(),Ki.crossVectors(ni,hn).negate(),ii.set(0,-1.5,0),a?ii.addScaledVector(ni,-.42*l*o*e.aspect):ii.addScaledVector(Ki,.07*l*o),Wa.lookAt(t.pos,ii,cr),t.quat.setFromRotationMatrix(Wa),t.fov=r}updateCamera(t){let e=this.camera,n=this.ghost,i=this.world;Pn.copy(n.n).addScaledVector(n.vel,.17/16).normalize(),this.focusN.lerp(Pn,1-Math.exp(-7*t)).normalize(),this.mode==="play"&&(this.zoom.target=1+$t(n.speed/rn.boostSpeed)*.07),this.zoom.update(t);let r=this.blend,o;if(r<=0)this.titlePose(this.poseA),o=this.poseA;else if(r>=1)this.gamePose(this.poseB),o=this.poseB;else{let c=this.poseA,h=this.poseB;this.titlePose(c),this.gamePose(h);let u=c.pos.length(),f=h.pos.length();hn.copy(c.pos).multiplyScalar(1/u),Ki.copy(h.pos).multiplyScalar(1/f),Fh.setFromUnitVectors(hn,Ki),Fh.slerp(new Re,1-r),c.pos.copy(hn).applyQuaternion(Fh).multiplyScalar(Me(u,f,r)),c.quat.slerp(h.quat,r),c.fov=Me(c.fov,h.fov,r),o=c}e.position.copy(o.pos),e.quaternion.copy(o.quat),Math.abs(e.fov-o.fov)>.01&&(e.fov=o.fov,e.updateProjectionMatrix());let a=this.trauma*this.trauma*(this.view.reduceMotion?.2:1);if(a>5e-4){let c=this.time*39;e.translateX(Math.sin(c*1.13)*a*.6),e.translateY(Math.sin(c*1.71+1)*a*.6),e.rotateZ(Math.sin(c*1.37+2)*a*.035)}this.trauma=Math.max(0,this.trauma-t*1.5),e.updateMatrixWorld(!0);let l=i.uniforms;l.uUp.value.copy(cr).lerp(this.focusN,r).normalize(),l.uPxH.value=this.view.pxHeight/(2*Math.tan(e.fov*Math.PI/360)),l.uPx.value=this.view.dpr,r<.5?i.aimLights(e,Pn.set(0,0,0),cr):i.aimLights(e,n.pos,this.focusN)}updateHud(t){let e=this.ui,n=this.world,i=this.ghost,r=this.view;e.timer(this.timeLeft,1-this.timeLeft/this.duration),e.score(this.score);let o=[!1,!1,!1,!1,!1];this.carryCss.length=0;for(let h of this.tail)o[h.color]=!0,this.carryCss.push(ei[h.color].css);e.carry(this.carryCss,this.carryCap),e.boo(this.booCd/this.booCooldown),e.shake(this.shakeMeter,this.shakeMeter>=1),e.combo(this.streak,this.streak?this.streakT/this.streakWindow:0);let a=this.arrowList;a.length=0;let l=0,c=(h,u,f,d)=>{if(l>=this.arrowPool.length)return;on(i.n,h,zn),ni.crossVectors(i.fwd,i.n).normalize();let g=zn.dot(ni),x=-zn.dot(i.fwd),m=r.width/2,p=r.hudTop+34,_=r.height-138,v=(p+_)/2,y=r.width/2-34,C=(_-p)/2,T=Math.min(y/Math.max(.001,Math.abs(g)),C/Math.max(.001,Math.abs(x))),I=this.arrowPool[l++];I.x=m+g*T,I.y=v+x*T,I.angle=Math.atan2(x,g)*180/Math.PI,I.css=u,I.symbol=f,I.cls=d,a.push(I)};for(let h=0;h<n.houses.length;h++){let u=n.houses[h],f=this.houseState[h];f.have=u.have,f.need=u.need,f.lit=u.lit,f.warn=u.chewing>0,f.out=u.unplugged;let d=!u.lit&&u.have<u.need&&(o[u.colorIdx]||o[bi]),g=this.project(u.top),x=g.on&&g.y>r.hudTop&&g.y<r.height-60;e.houseLabel(h,x&&!u.lit,g.x,g.y,u.have,u.need,d);let m=u.chewing>0||u.unplugged;x||(m?c(u.n,"#e8324a","","alert"):d&&c(u.n,u.color.css,u.color.symbol,""));let p=this.beacons[h],_=d?.4+.18*Math.sin(this.time*6):0;p.material.opacity=pn(p.material.opacity,_,8,t),p.visible=p.material.opacity>.01}if(e.houses(this.houseState),this.tail.length<this.carryCap){let h=null,u=null,f=1e9,d=1e9;for(let g of this.presents){if(g.state!=="ground"&&g.state!=="fall")continue;let x=ce(i.n,g.n);x<f?(d=f,u=h,f=x,h=g):x<d&&(d=x,u=g)}for(let g of[h,this.tail.length?null:u]){if(!g)continue;let x=this.project(g.pos);if(x.on&&x.y>r.hudTop&&x.y<r.height-60)continue;let m=ei[g.color];c(g.n,m.css,m.symbol,"small")}}e.arrows(a)}snapshot(){return{mode:this.mode,night:this.night,score:this.score,perks:{...this.perks}}}};var Ya=[{name:"Low",dpr:1,bloom:!1,shadows:!1},{name:"Medium",dpr:1.25,bloom:!0,shadows:!1},{name:"High",dpr:1.5,bloom:!0,shadows:!0},{name:"Ultra",dpr:2,bloom:!0,shadows:!0}];function Yy(){try{return JSON.parse(localStorage.getItem(wh))||{}}catch{return{}}}function Zy(s={}){let t=document.getElementById("game"),e=document.getElementById("app"),n=new URLSearchParams(location.search),i=matchMedia("(pointer: coarse)").matches,r;try{r=new Yo({canvas:t,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{document.querySelector("#loading p").textContent="This game needs WebGL, which this browser has switched off.";return}r.toneMapping=Gr,r.toneMappingExposure=1.05,r.shadowMap.enabled=!0,r.shadowMap.type=eh,r.setClearColor(329770,1);let o=new $o,a=new tn(40,1,.5,2400),l={...Yy(),...s},c={best:{score:l.best?.score||0,night:l.best?.night||0},settings:{music:l.settings?.music!==!1,sfx:l.settings?.sfx!==!1,quality:l.settings?.quality??"auto"},save(){try{localStorage.setItem(wh,JSON.stringify({best:this.best,settings:this.settings}))}catch{}},settingsView(){let U=this.settings.quality;return{music:this.settings.music,sfx:this.settings.sfx,qualityLabel:U==="auto"?"Auto":Ya[U].name}}},h={width:1,height:1,aspect:1,dpr:1,pxHeight:1,hudTop:74,reduceMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,snowCount:i?4500:7e3},u=new Ze(4,4,{type:_n,samples:i?0:4}),f=new Ma(r,u);f.addPass(new ba(o,a));let d=new ir(new st(4,4),.55,.6,.88);f.addPass(d),f.addPass(new Sa);let g=new wa;g.setMusic(c.settings.music),g.setSfx(c.settings.sfx);let x=new Ea(document.getElementById("touch"),document.getElementById("stick")),m={},p=new Ia(m),_=new qa({scene:o,camera:a,sound:g,input:x,ui:p,view:h,store:c}),v=n.get("q"),y=v!==null?Math.max(0,Math.min(3,Number(v)||0)):c.settings.quality==="auto"?i?2:3:c.settings.quality,C=v===null&&c.settings.quality==="auto",T=0;function I(){let U=Math.max(1,e.clientWidth),j=Math.max(1,e.clientHeight),q=Ya[y],ct=Math.min(window.devicePixelRatio||1,q.dpr);r.setPixelRatio(ct),r.setSize(U,j,!1),f.setPixelRatio(ct),f.setSize(U,j),a.aspect=U/j,a.updateProjectionMatrix();let gt=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sat"))||0;Object.assign(h,{width:U,height:j,aspect:U/j,dpr:ct,pxHeight:j*ct,hudTop:(U<=700?128:74)+gt})}function P(){let U=Ya[y];d.enabled=U.bloom,_.world.key.castShadow!==U.shadows&&(_.world.key.castShadow=U.shadows),I()}P(),addEventListener("resize",I),addEventListener("orientationchange",()=>setTimeout(I,250)),window.visualViewport&&window.visualViewport.addEventListener("resize",I);let S=()=>{g.setMusic(c.settings.music),g.setSfx(c.settings.sfx),p.settings(c.settingsView()),c.save()};Object.assign(m,{click:()=>{g.unlock(),g.play("click")},play:()=>{g.unlock(),_.play()},pause:()=>_.pause(),resume:()=>_.resume(),restart:()=>_.restart(),quit:()=>_.quit(),go:()=>_.go(),next:()=>_.next(),retry:()=>_.retry(),perk:U=>_.pickPerk(U),perkPicked:()=>g.play("unwrap"),star:U=>g.play("star",U),boo:()=>{_.wantBoo=!0},shake:()=>{_.wantShake=!0},mute:()=>{let U=!(c.settings.music||c.settings.sfx);c.settings.music=c.settings.sfx=U,S()},music:()=>{c.settings.music=!c.settings.music,S()},sfx:()=>{c.settings.sfx=!c.settings.sfx,S()},quality:()=>{let U=c.settings.quality;c.settings.quality=U==="auto"?0:U>=Ya.length-1?"auto":U+1,C=c.settings.quality==="auto",y=C?i?2:3:c.settings.quality,T=0,P(),p.settings(c.settingsView()),c.save()}}),p.settings(c.settingsView()),x.onAny=()=>g.unlock(),document.addEventListener("visibilitychange",()=>{document.hidden?(_.pause(),g.suspend()):_.paused||g.resume()});let M=performance.now(),L=0,z=0,D=0;function O(U){requestAnimationFrame(O);let j=(U-M)/1e3;M=U;let q=Math.min(j,.066);if(!Z.hold&&(_.update(q),f.render(q),C&&j<.5&&!_.paused&&(L+=j,z++,L>=2.5))){let ct=z/L;L=0,z=0,ct<42&&y>0?(y--,T++,D=0,P()):ct>57&&T===1&&y<3&&++D>=6&&(y++,T++,D=0,P())}}let Z=window.__boo={game:_,sound:g,store:c,renderer:r,view:h,hold:!1,sim(U,j=1/30){for(let q=0;q<U;q+=j)_.update(j)},render:()=>f.render(0),setQuality(U){C=!1,y=U,P()}};window.claude?.hot?.snapshot?.(()=>({best:c.best,settings:c.settings})),_.update(.016),f.render(0),p.loaded(),requestAnimationFrame(U=>{M=U,requestAnimationFrame(O)})}function Qf(s){let t=()=>Zy(s),e=null;try{e=Promise.all([document.fonts.load('400 20px "Titan One"'),document.fonts.load('700 16px "Grandstander"')])}catch{e=null}e?Promise.race([e,new Promise(n=>setTimeout(n,1500))]).then(t,t):t()}window.claude?.hot?.ready?window.claude.hot.ready(Qf):Qf(window.claude?.hot?.data??{});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
