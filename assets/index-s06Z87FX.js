(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const La="179",Zh=0,vc=1,$h=2,ql=1,Yl=2,Nn=3,ti=0,je=1,re=2,Zn=0,Ji=1,Ur=2,xc=3,Mc=4,Qh=5,Mi=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Go=204,Bo=205,cd=206,ld=207,hd=208,dd=209,ud=210,fd=211,pd=212,md=213,gd=214,zo=0,Vo=1,Ho=2,is=3,Wo=4,jo=5,Xo=6,qo=7,Ia=0,_d=1,vd=2,$n=0,xd=1,Md=2,yd=3,Da=4,bd=5,wd=6,Sd=7,Kl=300,ss=301,rs=302,Nr=303,Yo=304,zr=306,an=1e3,Jn=1001,Ko=1002,Be=1003,Ed=1004,Hs=1005,Ne=1006,qr=1007,bi=1008,Fs=1008,yn=1009,Jl=1010,Zl=1011,Ps=1012,Ua=1013,ei=1014,vn=1015,Ti=1016,Na=1017,ka=1018,Ls=1020,$l=35902,Ql=1021,th=1022,Te=1023,os=1026,Is=1027,Oa=1028,Fa=1029,eh=1030,Ga=1031,Ba=1033,Sr=33776,Er=33777,Tr=33778,Ar=33779,Jo=35840,Zo=35841,$o=35842,Qo=35843,ta=36196,ea=37492,na=37496,ia=37808,sa=37809,ra=37810,oa=37811,aa=37812,ca=37813,la=37814,ha=37815,da=37816,ua=37817,fa=37818,pa=37819,ma=37820,ga=37821,Rr=36492,_a=36494,va=36495,nh=36283,xa=36284,Ma=36285,ya=36286,Td=3200,ih=3201,za=0,Ad=1,On="",ue="srgb",Si="srgb-linear",kr="linear",le="srgb",Pi=7680,yc=519,Rd=512,Cd=513,Pd=514,sh=515,Ld=516,Id=517,Dd=518,Ud=519,bc=35044,wc="300 es",xn=2e3,Or=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sc=1234567;const Es=Math.PI/180,as=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function Va(n,t){return(n%t+t)%t}function Nd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function kd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ts(n,t,e){return(1-e)*n+e*t}function Od(n,t,e,i){return Ts(n,t,1-Math.exp(-e*i))}function Fd(n,t=1){return t-Math.abs(Va(n,t*2)-t)}function Gd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Bd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function zd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vd(n,t){return n+Math.random()*(t-n)}function Hd(n){return n*(.5-Math.random())}function Wd(n){n!==void 0&&(Sc=n);let t=Sc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jd(n){return n*Es}function Xd(n){return n*as}function qd(n){return(n&n-1)===0&&n!==0}function Yd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jd(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const cn={DEG2RAD:Es,RAD2DEG:as,generateUUID:Ai,clamp:$t,euclideanModulo:Va,mapLinear:Nd,inverseLerp:kd,lerp:Ts,damp:Od,pingpong:Fd,smoothstep:Gd,smootherstep:Bd,randInt:zd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:jd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Kd,setQuaternionFromProperEuler:Jd,normalize:Oe,denormalize:qi};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ni{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==m){let g=1-a;const p=l*f+c*u+h*m+d*_,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,p*b);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}const x=a*b;if(l=l*g+f*x,c=c*g+u*x,h=h*g+m*x,d=d*g+_*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new O,Ec=new ni;class Zt{constructor(t,e,i,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],y=s[4],x=s[7],T=s[2],A=s[5],P=s[8];return r[0]=o*_+a*b+l*T,r[3]=o*g+a*y+l*A,r[6]=o*p+a*x+l*P,r[1]=c*_+h*b+d*T,r[4]=c*g+h*y+d*A,r[7]=c*p+h*x+d*P,r[2]=f*_+u*b+m*T,r[5]=f*g+u*y+m*A,r[8]=f*p+u*x+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Zt;function rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){const n=Ds("canvas");return n.style.display="block",n}const Tc={};function Zi(n){n in Tc||(Tc[n]=!0,console.warn(n))}function $d(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Ac=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){const n={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Si]:{primaries:t,whitePoint:i,transfer:kr,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),n}const ie=Qd();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Li;class tu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Li===void 0&&(Li=Ds("canvas")),Li.width=t.width,Li.height=t.height;const s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Li}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ds("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eu=0;class Ha{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jr(s[o].image)):r.push(Jr(s[o]))}else r=Jr(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Jr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nu=0;const Zr=new O;class Ie extends ds{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,i=Jn,s=Jn,r=Ne,o=bi,a=Te,l=yn,c=Ie.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ai(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zr).x}get height(){return this.source.getSize(Zr).y}get depth(){return this.source.getSize(Zr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Kl;Ie.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,i=0,s=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(u+1)/2,T=(p+1)/2,A=(h+f)/4,P=(d+_)/4,w=(m+g)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iu extends ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ie(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends iu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class oh extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class su extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),js.subVectors(this.max,ps),Ii.subVectors(t.a,ps),Di.subVectors(t.b,ps),Ui.subVectors(t.c,ps),Wn.subVectors(Di,Ii),jn.subVectors(Ui,Di),ci.subVectors(Ii,Ui);let e=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-ci.z,ci.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,ci.z,0,-ci.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-ci.y,ci.x,0];return!$r(e,Ii,Di,Ui,js)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,Ii,Di,Ui,js))?!1:(Xs.crossVectors(Wn,jn),e=[Xs.x,Xs.y,Xs.z],$r(e,Ii,Di,Ui,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const An=[new O,new O,new O,new O,new O,new O,new O,new O],ln=new O,Ws=new Sn,Ii=new O,Di=new O,Ui=new O,Wn=new O,jn=new O,ci=new O,ps=new O,js=new O,Xs=new O,li=new O;function $r(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){li.fromArray(n,r);const a=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),h=i.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ru=new Sn,ms=new O,Qr=new O;class Ri{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ru.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ms,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(Qr)),this.expandByPoint(ms.copy(t.center).sub(Qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Rn=new O,to=new O,qs=new O,Xn=new O,eo=new O,Ys=new O,no=new O;class Wa{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){to.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(to);const r=t.distanceTo(e)*.5,o=-this.direction.dot(qs),a=Xn.dot(this.direction),l=-Xn.dot(qs),c=Xn.lengthSq(),h=Math.abs(1-o*o);let d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(to).addScaledVector(qs,f),u}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,s,r){eo.subVectors(e,t),Ys.subVectors(i,t),no.crossVectors(eo,Ys);let o=this.direction.dot(no),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(Ys.crossVectors(Xn,Ys));if(l<0)return null;const c=a*this.direction.dot(eo.cross(Xn));if(c<0||l+c>o)return null;const h=-a*Xn.dot(no);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,au)}lookAt(t,e,i){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),qn.crossVectors(i,Ye),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),qn.crossVectors(i,Ye)),qn.normalize(),Ks.crossVectors(Ye,qn),s[0]=qn.x,s[4]=Ks.x,s[8]=Ye.x,s[1]=qn.y,s[5]=Ks.y,s[9]=Ye.y,s[2]=qn.z,s[6]=Ks.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],y=i[7],x=i[11],T=i[15],A=s[0],P=s[4],w=s[8],v=s[12],M=s[1],R=s[5],G=s[9],j=s[13],U=s[2],z=s[6],I=s[10],F=s[14],H=s[3],$=s[7],ot=s[11],k=s[15];return r[0]=o*A+a*M+l*U+c*H,r[4]=o*P+a*R+l*z+c*$,r[8]=o*w+a*G+l*I+c*ot,r[12]=o*v+a*j+l*F+c*k,r[1]=h*A+d*M+f*U+u*H,r[5]=h*P+d*R+f*z+u*$,r[9]=h*w+d*G+f*I+u*ot,r[13]=h*v+d*j+f*F+u*k,r[2]=m*A+_*M+g*U+p*H,r[6]=m*P+_*R+g*z+p*$,r[10]=m*w+_*G+g*I+p*ot,r[14]=m*v+_*j+g*F+p*k,r[3]=b*A+y*M+x*U+T*H,r[7]=b*P+y*R+x*z+T*$,r[11]=b*w+y*G+x*I+T*ot,r[15]=b*v+y*j+x*F+T*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+_*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=d*g*c-_*f*c+_*l*u-a*g*u-d*l*p+a*f*p,y=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,x=h*_*c-m*d*c+m*a*u-o*_*u-h*a*p+o*d*p,T=m*d*l-h*_*l-m*a*f+o*_*f+h*a*g-o*d*g,A=e*b+i*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/A;return t[0]=b*P,t[1]=(_*f*r-d*g*r-_*s*u+i*g*u+d*s*p-i*f*p)*P,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*P,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*P,t[4]=y*P,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*P,t[8]=x*P,t[9]=(m*d*r-h*_*r-m*i*u+e*_*u+h*i*p-e*d*p)*P,t[10]=(o*_*r-m*a*r+m*i*c-e*_*c-o*i*p+e*a*p)*P,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*P,t[12]=T*P,t[13]=(h*_*s-m*d*s+m*i*f-e*_*f-h*i*g+e*d*g)*P,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*P,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,g=o*d,p=a*d,b=l*c,y=l*h,x=l*d,T=i.x,A=i.y,P=i.z;return s[0]=(1-(_+p))*T,s[1]=(u+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(u-x)*A,s[5]=(1-(f+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+y)*P,s[9]=(g-b)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ni.set(s[0],s[1],s[2]).length();const o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/o,d=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=xn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===xn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=xn,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===xn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ni=new O,hn=new ae,ou=new O(0,0,0),au=new O(1,1,1),qn=new O,Ks=new O,Ye=new O,Cc=new ae,Pc=new ni;class $e{constructor(t=0,e=0,i=0,s=$e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$e.DEFAULT_ORDER="XYZ";class ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cu=0;const Lc=new O,ki=new ni,Cn=new ae,Js=new O,gs=new O,lu=new O,hu=new ni,Ic=new O(1,0,0),Dc=new O(0,1,0),Uc=new O(0,0,1),Nc={type:"added"},du={type:"removed"},Oi={type:"childadded",child:null},io={type:"childremoved",child:null};class he extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new O,e=new $e,i=new ni,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Js.copy(t):Js.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(gs,Js,this.up):Cn.lookAt(Js,gs,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Cn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}he.DEFAULT_UP=new O(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new O,Pn=new O,so=new O,Ln=new O,Fi=new O,Gi=new O,kc=new O,ro=new O,oo=new O,ao=new O,co=new oe,lo=new oe,ho=new oe;class un{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){dn.subVectors(s,e),Pn.subVectors(i,e),so.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Pn),l=dn.dot(so),c=Pn.dot(Pn),h=Pn.dot(so),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return co.setScalar(0),lo.setScalar(0),ho.setScalar(0),co.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,i),ho.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(co,r.x),o.addScaledVector(lo,r.y),o.addScaledVector(ho,r.z),o}static isFrontFacing(t,e,i,s){return dn.subVectors(i,e),Pn.subVectors(t,e),dn.cross(Pn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),dn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Fi.subVectors(s,i),Gi.subVectors(r,i),ro.subVectors(t,i);const l=Fi.dot(ro),c=Gi.dot(ro);if(l<=0&&c<=0)return e.copy(i);oo.subVectors(t,s);const h=Fi.dot(oo),d=Gi.dot(oo);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Fi,o);ao.subVectors(t,r);const u=Fi.dot(ao),m=Gi.dot(ao);if(m>=0&&u<=m)return e.copy(r);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Gi,a);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return kc.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(kc,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(Fi,o).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function uo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Va(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=uo(o,r,t+1/3),this.g=uo(o,r,t),this.b=uo(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){const i=ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return ie.workingToColorSpace(Ue.copy(this),t),Math.round($t(Ue.r*255,0,255))*65536+Math.round($t(Ue.g*255,0,255))*256+Math.round($t(Ue.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ue.copy(this),e);const i=Ue.r,s=Ue.g,r=Ue.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ue){ie.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,i=Ue.g,s=Ue.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Zs);const i=Ts(Yn.h,Zs.h,e),s=Ts(Yn.s,Zs.s,e),r=Ts(Yn.l,Zs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new jt;jt.NAMES=ch;let uu=0;class bn extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Ji,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Bo,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Go&&(i.blendSrc=this.blendSrc),this.blendDst!==Bo&&(i.blendDst=this.blendDst),this.blendEquation!==Mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zn extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fn=fu();function fu(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function pu(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),Fn.floatView[0]=n;const t=Fn.uint32View[0],e=t>>23&511;return Fn.baseTable[e]+((t&8388607)>>Fn.shiftTable[e])}function mu(n){const t=n>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(n&1023)]+Fn.exponentTable[t],Fn.floatView[0]}class gu{static toHalfFloat(t){return pu(t)}static fromHalfFloat(t){return mu(t)}}const we=new O,$s=new pt;let _u=0;class ze{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bc,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=qi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bc&&(t.usage=this.usage),t}}class lh extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class hh extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vt extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}}let vu=0;const en=new ae,fo=new he,Bi=new O,Ke=new Sn,_s=new Sn,Ce=new O;class ge extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?hh:lh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,i){return en.makeTranslation(t,e,i),this.applyMatrix4(en),this}scale(t,e,i){return en.makeScale(t,e,i),this.applyMatrix4(en),this}lookAt(t){return fo.lookAt(t),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ke.min,_s.min),Ke.expandByPoint(Ce),Ce.addVectors(Ke.max,_s.max),Ke.expandByPoint(Ce)):(Ke.expandByPoint(_s.min),Ke.expandByPoint(_s.max))}Ke.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(t,c),Ce.add(Bi)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new O,l[w]=new O;const c=new O,h=new O,d=new O,f=new pt,u=new pt,m=new pt,_=new O,g=new O;function p(w,v,M){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,v),d.fromBufferAttribute(i,M),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,v),m.fromBufferAttribute(r,M),h.sub(c),d.sub(c),u.sub(f),m.sub(f);const R=1/(u.x*m.y-m.x*u.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(R),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(R),a[w].add(_),a[v].add(_),a[M].add(_),l[w].add(g),l[v].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,v=b.length;w<v;++w){const M=b[w],R=M.start,G=M.count;for(let j=R,U=R+G;j<U;j+=3)p(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const y=new O,x=new O,T=new O,A=new O;function P(w){T.fromBufferAttribute(s,w),A.copy(T);const v=a[w];y.copy(v),y.sub(T.multiplyScalar(T.dot(v))).normalize(),x.crossVectors(A,v);const R=x.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,v=b.length;w<v;++w){const M=b[w],R=M.start,G=M.count;for(let j=R,U=R+G;j<U;j+=3)P(t.getX(j+0)),P(t.getX(j+1)),P(t.getX(j+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new ze(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oc=new ae,hi=new Wa,Qs=new Ri,Fc=new O,tr=new O,er=new O,nr=new O,po=new O,ir=new O,Gc=new O,sr=new O;class ee extends he{constructor(t=new ge,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(po.fromBufferAttribute(d,t),o?ir.addScaledVector(po,h):ir.addScaledVector(po.sub(e),h))}e.add(ir)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(Qs.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Qs,Fc)===null||hi.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Oc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Oc),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,u.start),y=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=b,T=y;x<T;x+=3){const A=a.getX(x),P=a.getX(x+1),w=a.getX(x+2);s=rr(this,p,t,i,c,h,d,A,P,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const b=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=rr(this,o,t,i,c,h,d,b,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,u.start),y=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=b,T=y;x<T;x+=3){const A=x,P=x+1,w=x+2;s=rr(this,p,t,i,c,h,d,A,P,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const b=g,y=g+1,x=g+2;s=rr(this,o,t,i,c,h,d,b,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function xu(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;sr.copy(a),sr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:n}}function rr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,tr),n.getVertexPosition(l,er),n.getVertexPosition(c,nr);const h=xu(n,t,e,i,tr,er,nr,Gc);if(h){const d=new O;un.getBarycoord(Gc,tr,er,nr,d),s&&(h.uv=un.getInterpolatedAttribute(s,a,l,c,d,new pt)),r&&(h.uv1=un.getInterpolatedAttribute(r,a,l,c,d,new pt)),o&&(h.normal=un.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new O,materialIndex:0};un.getNormal(tr,er,nr,f.normal),h.face=f,h.barycoord=d}return h}class ri extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function m(_,g,p,b,y,x,T,A,P,w,v){const M=x/P,R=T/w,G=x/2,j=T/2,U=A/2,z=P+1,I=w+1;let F=0,H=0;const $=new O;for(let ot=0;ot<I;ot++){const k=ot*R-j;for(let J=0;J<z;J++){const rt=J*M-G;$[_]=rt*b,$[g]=k*y,$[p]=U,c.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=A>0?1:-1,h.push($.x,$.y,$.z),d.push(J/P),d.push(1-ot/w),F+=1}}for(let ot=0;ot<w;ot++)for(let k=0;k<P;k++){const J=f+k+z*ot,rt=f+k+z*(ot+1),bt=f+(k+1)+z*(ot+1),K=f+(k+1)+z*ot;l.push(J,rt,K),l.push(rt,bt,K),H+=6}a.addGroup(u,H,v),u+=H,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fe(n){const t={};for(let e=0;e<n.length;e++){const i=cs(n[e]);for(const s in i)t[s]=i[s]}return t}function Mu(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function dh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const yu={clone:cs,merge:Fe};var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uh extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new O,Bc=new pt,zc=new pt;class Ge extends uh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Es*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zi=-90,Vi=1;class Su extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(zi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new Ge(zi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new Ge(zi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new Ge(zi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new Ge(zi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ge(zi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class fh extends Ie{constructor(t=[],e=ss,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Eu extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Zn});r.uniforms.tEquirect.value=e;const o=new ee(s,r),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=Ne),new Su(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class fe extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tu={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ja{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new ja(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xa extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hn extends Ie{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Be,h=Be,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vc extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new ae,Hc=new ae,or=[],Wc=new Sn,Au=new ae,vs=new ee,xs=new Ri;class Mn extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Au)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hi),Wc.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Wc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hi),xs.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(i),t.ray.intersectsSphere(xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hi),Hc.multiplyMatrices(i,Hi),vs.matrixWorld=Hc,vs.raycast(t,or);for(let o=0,a=or.length;o<a;o++){const l=or[o];l.instanceId=r,l.object=this,e.push(l)}or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Oa,vn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const go=new O,Ru=new O,Cu=new Zt;class _i{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=go.subVectors(i,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(go),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cu.getNormalMatrix(t),s=this.coplanarPoint(go).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Ri,Pu=new pt(.5,.5),ar=new O;class qa{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,u-h,p-m,T-b).normalize(),s[1].setComponents(c+o,u+h,p+m,T+b).normalize(),s[2].setComponents(c+a,u+d,p+_,T+y).normalize(),s[3].setComponents(c-a,u-d,p-_,T-y).normalize(),i)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,u-f,p-g,T-x).normalize();else if(s[4].setComponents(c-l,u-f,p-g,T-x).normalize(),e===xn)s[5].setComponents(c+l,u+f,p+g,T+x).normalize();else if(e===Or)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);const e=Pu.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ar.x=s.normal.x>0?t.max.x:t.min.x,ar.y=s.normal.y>0?t.max.y:t.min.y,ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cr extends bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fr=new O,Gr=new O,jc=new ae,Ms=new Wa,cr=new Ri,_o=new O,Xc=new O;class Lu extends he{constructor(t=new ge,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fr.fromBufferAttribute(e,s-1),Gr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fr.distanceTo(Gr);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;jc.copy(s).invert(),Ms.copy(t.ray).applyMatrix4(jc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=h.getX(_),b=h.getX(_+1),y=lr(this,t,Ms,l,p,b,_);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),p=lr(this,t,Ms,l,_,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=lr(this,t,Ms,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=lr(this,t,Ms,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Fr.fromBufferAttribute(a,s),Gr.fromBufferAttribute(a,r),e.distanceSqToSegment(Fr,Gr,_o,Xc)>i)return;_o.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(_o);if(!(c<t.near||c>t.far))return{distance:c,point:Xc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const qc=new O,Yc=new O;class Kc extends Lu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)qc.fromBufferAttribute(e,s),Yc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qc.distanceTo(Yc);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yi extends bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jc=new ae,ba=new Wa,hr=new Ri,dr=new O;class Pr extends he{constructor(t=new ge,e=new Yi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;Jc.copy(s).invert(),ba.copy(t.ray).applyMatrix4(Jc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){const g=c.getX(m);dr.fromBufferAttribute(d,g),Zc(dr,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)dr.fromBufferAttribute(d,m),Zc(dr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zc(n,t,e,i,s,r,o){const a=ba.distanceSqToPoint(n);if(a<e){const l=new O;ba.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vn extends Ie{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ya extends Ie{constructor(t,e,i=ei,s,r,o,a=Be,l=Be,c,h=os,d=1){if(h!==os&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ka extends ge{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=i*2+r,_=s+1,g=new O,p=new O;for(let b=0;b<=m;b++){let y=0,x=0,T=0,A=0;if(b<=i){const v=b/i,M=v*Math.PI/2;x=-h-t*Math.cos(M),T=t*Math.sin(M),A=-t*Math.cos(M),y=v*d}else if(b<=i+r){const v=(b-i)/r;x=-h+v*e,T=t,A=0,y=d+v*f}else{const v=(b-i-r)/i,M=v*Math.PI/2;x=h+t*Math.sin(M),T=t*Math.cos(M),A=t*Math.sin(M),y=d+f+v*d}const P=Math.max(0,Math.min(1,y/u));let w=0;b===0?w=.5/s:b===m&&(w=-.5/s);for(let v=0;v<=s;v++){const M=v/s,R=M*Math.PI*2,G=Math.sin(R),j=Math.cos(R);p.x=-T*j,p.y=x,p.z=T*G,a.push(p.x,p.y,p.z),g.set(-T*j,A,T*G),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+w,P)}if(b>0){const v=(b-1)*_;for(let M=0;M<s;M++){const R=v+M,G=v+M+1,j=b*_+M,U=b*_+M+1;o.push(R,G,j),o.push(G,U,j)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ja extends ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new O,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ve extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const _=[],g=i/2;let p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function b(){const x=new O,T=new O;let A=0;const P=(e-t)/i;for(let w=0;w<=r;w++){const v=[],M=w/r,R=M*(e-t)+t;for(let G=0;G<=s;G++){const j=G/s,U=j*l+a,z=Math.sin(U),I=Math.cos(U);T.x=R*z,T.y=-M*i+g,T.z=R*I,d.push(T.x,T.y,T.z),x.set(z,P,I).normalize(),f.push(x.x,x.y,x.z),u.push(j,1-M),v.push(m++)}_.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){const M=_[v][w],R=_[v+1][w],G=_[v+1][w+1],j=_[v][w+1];(t>0||v!==0)&&(h.push(M,R,j),A+=3),(e>0||v!==r-1)&&(h.push(R,G,j),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const T=m,A=new pt,P=new O;let w=0;const v=x===!0?t:e,M=x===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*M,0),f.push(0,M,0),u.push(.5,.5),m++;const R=m;for(let G=0;G<=s;G++){const U=G/s*l+a,z=Math.cos(U),I=Math.sin(U);P.x=v*I,P.y=g*M,P.z=v*z,d.push(P.x,P.y,P.z),f.push(0,M,0),A.x=z*.5+.5,A.y=I*.5*M+.5,u.push(A.x,A.y),m++}for(let G=0;G<s;G++){const j=T+G,U=R+G;x===!0?h.push(U,U+1,j):h.push(U+1,U,j),w+=3}c.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Za extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const y=new O,x=new O,T=new O;for(let A=0;A<e.length;A+=3)u(e[A+0],y),u(e[A+1],x),u(e[A+2],T),l(y,x,T,b)}function l(b,y,x,T){const A=T+1,P=[];for(let w=0;w<=A;w++){P[w]=[];const v=b.clone().lerp(x,w/A),M=y.clone().lerp(x,w/A),R=A-w;for(let G=0;G<=R;G++)G===0&&w===A?P[w][G]=v:P[w][G]=v.clone().lerp(M,G/R)}for(let w=0;w<A;w++)for(let v=0;v<2*(A-w)-1;v++){const M=Math.floor(v/2);v%2===0?(f(P[w][M+1]),f(P[w+1][M]),f(P[w][M])):(f(P[w][M+1]),f(P[w+1][M+1]),f(P[w+1][M]))}}function c(b){const y=new O;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const b=new O;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const x=g(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(x,1-T)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){const y=o[b+0],x=o[b+2],T=o[b+4],A=Math.max(y,x,T),P=Math.min(y,x,T);A>.9&&P<.1&&(y<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,y){const x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const b=new O,y=new O,x=new O,T=new O,A=new pt,P=new pt,w=new pt;for(let v=0,M=0;v<r.length;v+=9,M+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),x.set(r[v+6],r[v+7],r[v+8]),A.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),T.copy(b).add(y).add(x).divideScalar(3);const R=g(T);_(A,M+0,b,R),_(P,M+2,y,R),_(w,M+4,x,R)}}function _(b,y,x,T){T<0&&b.x===1&&(o[y]=b.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.vertices,t.indices,t.radius,t.details)}}class En{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new O,s=[],r=[],o=[],a=new O,l=new ae;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos($t(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos($t(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $a extends En{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Iu extends $a{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const ur=new O,vo=new Qa,xo=new Qa,Mo=new Qa;class tc extends En{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ur.subVectors(s[0],s[1]).add(s[0]),c=ur);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),vo.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,g),xo.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,g),Mo.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),xo.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Mo.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(vo.calc(l),xo.calc(l),Mo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $c(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Du(n,t){const e=1-n;return e*e*t}function Uu(n,t){return 2*(1-n)*n*t}function Nu(n,t){return n*n*t}function As(n,t,e,i){return Du(n,t)+Uu(n,e)+Nu(n,i)}function ku(n,t){const e=1-n;return e*e*e*t}function Ou(n,t){const e=1-n;return 3*e*e*n*t}function Fu(n,t){return 3*(1-n)*n*n*t}function Gu(n,t){return n*n*n*t}function Rs(n,t,e,i,s){return ku(n,t)+Ou(n,e)+Fu(n,i)+Gu(n,s)}class ph extends En{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rs(t,s.x,r.x,o.x,a.x),Rs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bu extends En{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Rs(t,s.x,r.x,o.x,a.x),Rs(t,s.y,r.y,o.y,a.y),Rs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mh extends En{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends En{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends En{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends En{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y),As(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set($c(a,l.x,c.x,h.x,d.x),$c(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Br=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:tc,CubicBezierCurve:ph,CubicBezierCurve3:Bu,EllipseCurve:$a,LineCurve:mh,LineCurve3:zu,QuadraticBezierCurve:gh,QuadraticBezierCurve3:_h,SplineCurve:vh});class Vu extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Br[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Br[s.type]().fromJSON(s))}return this}}class Qc extends Vu{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new mh(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new gh(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new ph(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new $a(t,e,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vr extends Qc{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Qc().fromJSON(s))}return this}}function Hu(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=xh(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Yu(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const u=n[f],m=n[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Us(r,o,e,a,l,c,0),o}function xh(n,t,e,i,s){let r;if(s===of(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=tl(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=tl(o/i|0,n[o],n[o+1],r);return r&&ls(r,r.next)&&(ks(r),r=r.next),r}function Ei(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ls(e,e.next)||ye(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Us(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Qu(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?ju(n,i,s,r):Wu(n)){t.push(l.i,n.i,c.i),ks(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Xu(Ei(n),t),Us(n,t,e,i,s,r,2)):o===2&&qu(n,t,e,i,s,r):Us(Ei(n),t,e,i,s,r,1);break}}}function Wu(n){const t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&ws(s,a,r,l,o,c,m.x,m.y)&&ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ju(n,t,e,i){const s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),_=Math.max(a,l,c),g=Math.max(h,d,f),p=wa(u,m,t,e,i),b=wa(_,g,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=b;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ws(a,h,l,d,c,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ws(a,h,l,d,c,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ws(a,h,l,d,c,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ws(a,h,l,d,c,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xu(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ls(i,s)&&yh(i,e,e.next,s)&&Ns(i,s)&&Ns(s,i)&&(t.push(i.i,e.i,s.i),ks(e),ks(e.next),e=n=s),e=e.next}while(e!==n);return Ei(e)}function qu(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nf(o,a)){let l=bh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Us(o,t,e,i,s,r,0),Us(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Yu(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=xh(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ef(c))}s.sort(Ku);for(let r=0;r<s.length;r++)e=Ju(s[r],e);return e}function Ku(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ju(n,t){const e=Zu(n,t);if(!e)return t;const i=bh(e,n);return Ei(i,i.next),Ei(e,e.next)}function Zu(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(ls(n,e))return e;do{if(ls(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mh(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);Ns(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&$u(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function $u(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function Qu(n,t,e,i){let s=n;do s.z===0&&(s.z=wa(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tf(s)}function tf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function wa(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ef(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mh(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ws(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mh(n,t,e,i,s,r,o,a)}function nf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!sf(n,t)&&(Ns(n,t)&&Ns(t,n)&&rf(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||ls(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ls(n,t){return n.x===t.x&&n.y===t.y}function yh(n,t,e,i){const s=pr(ye(n,t,e)),r=pr(ye(n,t,i)),o=pr(ye(e,i,n)),a=pr(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&fr(n,e,t)||r===0&&fr(n,i,t)||o===0&&fr(e,n,i)||a===0&&fr(e,t,i))}function fr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pr(n){return n>0?1:n<0?-1:0}function sf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ns(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function rf(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bh(n,t){const e=Sa(n.i,n.x,n.y),i=Sa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function tl(n,t,e,i){const s=Sa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ks(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sa(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class af{static triangulate(t,e,i=2){return Hu(t,e,i)}}class Gn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Gn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];el(t),nl(i,t);let o=t.length;e.forEach(el);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nl(i,e[l]);const a=af.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function el(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ec extends ge{constructor(t=new Vr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:cf;let y,x=!1,T,A,P,w;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,T=p.computeFrenetFrames(h,!1),A=new O,P=new O,w=new O),f||(g=0,u=0,m=0,_=0);const v=a.extractPoints(c);let M=v.shape;const R=v.holes;if(!Gn.isClockWise(M)){M=M.reverse();for(let nt=0,it=R.length;nt<it;nt++){const dt=R[nt];Gn.isClockWise(dt)&&(R[nt]=dt.reverse())}}function j(nt){const dt=10000000000000001e-36;let at=nt[0];for(let wt=1;wt<=nt.length;wt++){const mt=wt%nt.length,St=nt[mt],qt=St.x-at.x,Xt=St.y-at.y,D=qt*qt+Xt*Xt,S=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(at.x),Math.abs(at.y)),Y=dt*S*S;if(D<=Y){nt.splice(mt,1),wt--;continue}at=St}}j(M),R.forEach(j);const U=R.length,z=M;for(let nt=0;nt<U;nt++){const it=R[nt];M=M.concat(it)}function I(nt,it,dt){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(it,dt)}const F=M.length;function H(nt,it,dt){let at,wt,mt;const St=nt.x-it.x,qt=nt.y-it.y,Xt=dt.x-nt.x,D=dt.y-nt.y,S=St*St+qt*qt,Y=St*D-qt*Xt;if(Math.abs(Y)>Number.EPSILON){const et=Math.sqrt(S),ft=Math.sqrt(Xt*Xt+D*D),st=it.x-qt/et,kt=it.y+St/et,yt=dt.x-D/ft,Dt=dt.y+Xt/ft,Ut=((yt-st)*D-(Dt-kt)*Xt)/(St*D-qt*Xt);at=st+St*Ut-nt.x,wt=kt+qt*Ut-nt.y;const _t=at*at+wt*wt;if(_t<=2)return new pt(at,wt);mt=Math.sqrt(_t/2)}else{let et=!1;St>Number.EPSILON?Xt>Number.EPSILON&&(et=!0):St<-Number.EPSILON?Xt<-Number.EPSILON&&(et=!0):Math.sign(qt)===Math.sign(D)&&(et=!0),et?(at=-qt,wt=St,mt=Math.sqrt(S)):(at=St,wt=qt,mt=Math.sqrt(S/2))}return new pt(at/mt,wt/mt)}const $=[];for(let nt=0,it=z.length,dt=it-1,at=nt+1;nt<it;nt++,dt++,at++)dt===it&&(dt=0),at===it&&(at=0),$[nt]=H(z[nt],z[dt],z[at]);const ot=[];let k,J=$.concat();for(let nt=0,it=U;nt<it;nt++){const dt=R[nt];k=[];for(let at=0,wt=dt.length,mt=wt-1,St=at+1;at<wt;at++,mt++,St++)mt===wt&&(mt=0),St===wt&&(St=0),k[at]=H(dt[at],dt[mt],dt[St]);ot.push(k),J=J.concat(k)}let rt;if(g===0)rt=Gn.triangulateShape(z,R);else{const nt=[],it=[];for(let dt=0;dt<g;dt++){const at=dt/g,wt=u*Math.cos(at*Math.PI/2),mt=m*Math.sin(at*Math.PI/2)+_;for(let St=0,qt=z.length;St<qt;St++){const Xt=I(z[St],$[St],mt);L(Xt.x,Xt.y,-wt),at===0&&nt.push(Xt)}for(let St=0,qt=U;St<qt;St++){const Xt=R[St];k=ot[St];const D=[];for(let S=0,Y=Xt.length;S<Y;S++){const et=I(Xt[S],k[S],mt);L(et.x,et.y,-wt),at===0&&D.push(et)}at===0&&it.push(D)}}rt=Gn.triangulateShape(nt,it)}const bt=rt.length,K=m+_;for(let nt=0;nt<F;nt++){const it=f?I(M[nt],J[nt],K):M[nt];x?(P.copy(T.normals[0]).multiplyScalar(it.x),A.copy(T.binormals[0]).multiplyScalar(it.y),w.copy(y[0]).add(P).add(A),L(w.x,w.y,w.z)):L(it.x,it.y,0)}for(let nt=1;nt<=h;nt++)for(let it=0;it<F;it++){const dt=f?I(M[it],J[it],K):M[it];x?(P.copy(T.normals[nt]).multiplyScalar(dt.x),A.copy(T.binormals[nt]).multiplyScalar(dt.y),w.copy(y[nt]).add(P).add(A),L(w.x,w.y,w.z)):L(dt.x,dt.y,d/h*nt)}for(let nt=g-1;nt>=0;nt--){const it=nt/g,dt=u*Math.cos(it*Math.PI/2),at=m*Math.sin(it*Math.PI/2)+_;for(let wt=0,mt=z.length;wt<mt;wt++){const St=I(z[wt],$[wt],at);L(St.x,St.y,d+dt)}for(let wt=0,mt=R.length;wt<mt;wt++){const St=R[wt];k=ot[wt];for(let qt=0,Xt=St.length;qt<Xt;qt++){const D=I(St[qt],k[qt],at);x?L(D.x,D.y+y[h-1].y,y[h-1].x+dt):L(D.x,D.y,d+dt)}}}lt(),V();function lt(){const nt=s.length/3;if(f){let it=0,dt=F*it;for(let at=0;at<bt;at++){const wt=rt[at];Z(wt[2]+dt,wt[1]+dt,wt[0]+dt)}it=h+g*2,dt=F*it;for(let at=0;at<bt;at++){const wt=rt[at];Z(wt[0]+dt,wt[1]+dt,wt[2]+dt)}}else{for(let it=0;it<bt;it++){const dt=rt[it];Z(dt[2],dt[1],dt[0])}for(let it=0;it<bt;it++){const dt=rt[it];Z(dt[0]+F*h,dt[1]+F*h,dt[2]+F*h)}}i.addGroup(nt,s.length/3-nt,0)}function V(){const nt=s.length/3;let it=0;E(z,it),it+=z.length;for(let dt=0,at=R.length;dt<at;dt++){const wt=R[dt];E(wt,it),it+=wt.length}i.addGroup(nt,s.length/3-nt,1)}function E(nt,it){let dt=nt.length;for(;--dt>=0;){const at=dt;let wt=dt-1;wt<0&&(wt=nt.length-1);for(let mt=0,St=h+g*2;mt<St;mt++){const qt=F*mt,Xt=F*(mt+1),D=it+at+qt,S=it+wt+qt,Y=it+wt+Xt,et=it+at+Xt;ut(D,S,Y,et)}}}function L(nt,it,dt){l.push(nt),l.push(it),l.push(dt)}function Z(nt,it,dt){ht(nt),ht(it),ht(dt);const at=s.length/3,wt=b.generateTopUV(i,s,at-3,at-2,at-1);N(wt[0]),N(wt[1]),N(wt[2])}function ut(nt,it,dt,at){ht(nt),ht(it),ht(at),ht(it),ht(dt),ht(at);const wt=s.length/3,mt=b.generateSideWallUV(i,s,wt-6,wt-3,wt-2,wt-1);N(mt[0]),N(mt[1]),N(mt[3]),N(mt[1]),N(mt[2]),N(mt[3])}function ht(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function N(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return lf(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Br[s.type]().fromJSON(s)),new ec(i,t.options)}}const cf={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-d),new pt(f,1-m),new pt(_,1-p)]:[new pt(a,1-l),new pt(h,1-d),new pt(u,1-m),new pt(g,1-p)]}};function lf(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class nc extends ge{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new O,f=new pt,u=new O,m=new O,_=new O;let g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let b=0;b<=e;b++){const y=i+b*h*s,x=Math.sin(y),T=Math.cos(y);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*x,d.y=t[A].y,d.z=t[A].x*T,o.push(d.x,d.y,d.z),f.x=b/e,f.y=A/(t.length-1),a.push(f.x,f.y);const P=l[3*A+0]*x,w=l[3*A+1],v=l[3*A+0]*T;c.push(P,w,v)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){const x=y+b*t.length,T=x,A=x+t.length,P=x+t.length+1,w=x+1;r.push(T,A,w),r.push(P,w,A)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class Os extends Za{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Os(t.radius,t.detail)}}class me extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const b=p*f-o;for(let y=0;y<c;y++){const x=y*d-r;m.push(x,-b,0),_.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const y=b+c*p,x=b+c*(p+1),T=b+1+c*(p+1),A=b+1+c*p;u.push(y,x,A),u.push(x,T,A)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.width,t.height,t.widthSegments,t.heightSegments)}}class ic extends ge{constructor(t=new Vr([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const m=f.holes;Gn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const b=m[g];Gn.isClockWise(b)===!0&&(m[g]=b.reverse())}const _=Gn.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const b=m[g];u=u.concat(b)}for(let g=0,p=u.length;g<p;g++){const b=u[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=_.length;g<p;g++){const b=_[g],y=b[0]+d,x=b[1]+d,T=b[2]+d;i.push(y,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return hf(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new ic(i,t.curveSegments)}}function hf(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Gs extends ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new O,f=new O,u=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const b=[],y=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;d.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(A+x,1-y),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const y=h[p][b+1],x=h[p][b],T=h[p+1][b],A=h[p+1][b+1];(p!==0||o>0)&&u.push(y,x,A),(p!==i-1||l<Math.PI)&&u.push(x,T,A)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new O,d=new O,f=new O;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const _=m/s*r,g=u/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,b=(s+1)*u+m;o.push(_,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sc extends ge{constructor(t=new _h(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,c=new pt;let h=new O;const d=[],f=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),b(),p()}function g(y){h=t.getPointAt(y/e,h);const x=o.normals[y],T=o.binormals[y];for(let A=0;A<=s;A++){const P=A/s*Math.PI*2,w=Math.sin(P),v=-Math.cos(P);l.x=v*x.x+w*T.x,l.y=v*x.y+w*T.y,l.z=v*x.z+w*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const T=(s+1)*(y-1)+(x-1),A=(s+1)*y+(x-1),P=(s+1)*y+x,w=(s+1)*(y-1)+x;m.push(T,A,w),m.push(A,P,w)}}function b(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sc(new Br[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Me extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wh extends Me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class df extends bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new jt(16777215),this.specular=new jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sh extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class uf extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Cs={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class ff{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const pf=new ff;class Bs{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const In={};class mf extends Error{constructor(t,e){super(t),this.response=e}}class gf extends Bs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Cs.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(In[t]!==void 0){In[t].push({onLoad:e,onProgress:i,onError:s});return}In[t]=[],In[t].push({onLoad:e,onProgress:i,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=In[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0;let _=0;const g=new ReadableStream({start(p){b();function b(){d.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:u});for(let A=0,P=h.length;A<P;A++){const w=h[A];w.onProgress&&w.onProgress(T)}p.enqueue(x),b()}},y=>{p.error(y)})}}});return new Response(g)}else throw new mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Cs.add(`file:${t}`,c);const h=In[t];delete In[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=In[t];if(h===void 0)throw this.manager.itemError(t),c;delete In[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Wi=new WeakMap;class _f extends Bs{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Cs.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Wi.get(o);d===void 0&&(d=[],Wi.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=Ds("img");function l(){h(),e&&e(this);const d=Wi.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}Wi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Cs.remove(`image:${t}`);const f=Wi.get(this)||[];for(let u=0;u<f.length;u++){const m=f[u];m.onError&&m.onError(d)}Wi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Cs.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class vf extends Bs{constructor(t){super(t)}load(t,e,i,s){const r=new Ie,o=new _f(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Hr extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Eh extends Hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new ae,il=new O,sl=new O;class rc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;il.setFromMatrixPosition(t.matrixWorld),e.position.copy(il),sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sl),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xf extends rc{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=as*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Mf extends Hr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const rl=new ae,ys=new O,bo=new O;class yf extends rc{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),i.position.copy(ys),bo.copy(i.position),bo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(bo),i.updateMatrixWorld(),s.makeTranslation(-ys.x,-ys.y,-ys.z),rl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl,i.coordinateSystem,i.reversedDepth)}}class Lr extends Hr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class oc extends uh{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bf extends rc{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ea extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wf extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function ol(n,t,e,i){const s=Sf(i);switch(e){case Ql:return n*t;case Oa:return n*t/s.components*s.byteLength;case Fa:return n*t/s.components*s.byteLength;case eh:return n*t*2/s.components*s.byteLength;case Ga:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case Te:return n*t*4/s.components*s.byteLength;case Ba:return n*t*4/s.components*s.byteLength;case Sr:case Er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Qo:return Math.max(n,16)*Math.max(t,8)/4;case Jo:case $o:return Math.max(n,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rr:case _a:case va:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nh:case xa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ma:case ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sf(n){switch(n){case yn:case Jl:return{byteLength:1,components:1};case Ps:case Zl:case Ti:return{byteLength:2,components:1};case Na:case ka:return{byteLength:2,components:4};case ei:case Ua:case vn:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);function Th(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ef(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,$0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,Qt={alphahash_fragment:Tf,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:If,aomap_pars_fragment:Df,batching_pars_vertex:Uf,batching_vertex:Nf,begin_vertex:kf,beginnormal_vertex:Of,bsdfs:Ff,iridescence_fragment:Gf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Wf,color_fragment:jf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:Kf,cube_uv_reflection_fragment:Jf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:$f,displacementmap_vertex:Qf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:hp,fog_fragment:dp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:xp,lights_toon_pars_fragment:Mp,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:wp,lights_physical_pars_fragment:Sp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Fp,morphcolor_vertex:Gp,morphnormal_vertex:Bp,morphtarget_pars_vertex:zp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:jp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:$p,opaque_fragment:Qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:h0,skinbase_vertex:d0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:v0,transmission_fragment:x0,transmission_pars_fragment:M0,uv_pars_fragment:y0,uv_pars_vertex:b0,uv_vertex:w0,worldpos_vertex:S0,background_vert:E0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:L0,depth_frag:I0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:k0,linedashed_vert:O0,linedashed_frag:F0,meshbasic_vert:G0,meshbasic_frag:B0,meshlambert_vert:z0,meshlambert_frag:V0,meshmatcap_vert:H0,meshmatcap_frag:W0,meshnormal_vert:j0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:K0,meshphysical_frag:J0,meshtoon_vert:Z0,meshtoon_frag:$0,points_vert:Q0,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Tt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},gn={basic:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fe([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fe([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fe([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fe([Tt.points,Tt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fe([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fe([Tt.common,Tt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fe([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fe([Tt.sprite,Tt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Fe([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Fe([Tt.lights,Tt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};gn.physical={uniforms:Fe([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const mr={r:0,b:0,g:0},ui=new $e,rm=new ae;function om(n,t,e,i,s,r,o){const a=new jt(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===zr)?(h===void 0&&(h=new ee(new ri(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:cs(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ui.copy(x.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(ui)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,(d!==T||f!==T.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ee(new me(2,2),new wn({name:"BackgroundMaterial",uniforms:cs(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(mr,dh(n)),i.buffers.color.setClear(mr.r,mr.g,mr.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:g,dispose:b}}function am(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(M,R,G,j,U){let z=!1;const I=d(j,G,R);r!==I&&(r=I,c(r.object)),z=u(M,j,G,U),z&&m(M,j,G,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(M,R,G,j),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,R,G){const j=G.wireframe===!0;let U=i[M.id];U===void 0&&(U={},i[M.id]=U);let z=U[R.id];z===void 0&&(z={},U[R.id]=z);let I=z[j];return I===void 0&&(I=f(l()),z[j]=I),I}function f(M){const R=[],G=[],j=[];for(let U=0;U<e;U++)R[U]=0,G[U]=0,j[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:j,object:M,attributes:{},index:null}}function u(M,R,G,j){const U=r.attributes,z=R.attributes;let I=0;const F=G.getAttributes();for(const H in F)if(F[H].location>=0){const ot=U[H];let k=z[H];if(k===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(k=M.instanceColor)),ot===void 0||ot.attribute!==k||k&&ot.data!==k.data)return!0;I++}return r.attributesNum!==I||r.index!==j}function m(M,R,G,j){const U={},z=R.attributes;let I=0;const F=G.getAttributes();for(const H in F)if(F[H].location>=0){let ot=z[H];ot===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const k={};k.attribute=ot,ot&&ot.data&&(k.data=ot.data),U[H]=k,I++}r.attributes=U,r.attributesNum=I,r.index=j}function _(){const M=r.newAttributes;for(let R=0,G=M.length;R<G;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){const G=r.newAttributes,j=r.enabledAttributes,U=r.attributeDivisors;G[M]=1,j[M]===0&&(n.enableVertexAttribArray(M),j[M]=1),U[M]!==R&&(n.vertexAttribDivisor(M,R),U[M]=R)}function b(){const M=r.newAttributes,R=r.enabledAttributes;for(let G=0,j=R.length;G<j;G++)R[G]!==M[G]&&(n.disableVertexAttribArray(G),R[G]=0)}function y(M,R,G,j,U,z,I){I===!0?n.vertexAttribIPointer(M,R,G,U,z):n.vertexAttribPointer(M,R,G,j,U,z)}function x(M,R,G,j){_();const U=j.attributes,z=G.getAttributes(),I=R.defaultAttributeValues;for(const F in z){const H=z[F];if(H.location>=0){let $=U[F];if($===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){const ot=$.normalized,k=$.itemSize,J=t.get($);if(J===void 0)continue;const rt=J.buffer,bt=J.type,K=J.bytesPerElement,lt=bt===n.INT||bt===n.UNSIGNED_INT||$.gpuType===Ua;if($.isInterleavedBufferAttribute){const V=$.data,E=V.stride,L=$.offset;if(V.isInstancedInterleavedBuffer){for(let Z=0;Z<H.locationSize;Z++)p(H.location+Z,V.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<H.locationSize;Z++)g(H.location+Z);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Z=0;Z<H.locationSize;Z++)y(H.location+Z,k/H.locationSize,bt,ot,E*K,(L+k/H.locationSize*Z)*K,lt)}else{if($.isInstancedBufferAttribute){for(let V=0;V<H.locationSize;V++)p(H.location+V,$.meshPerAttribute);M.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let V=0;V<H.locationSize;V++)g(H.location+V);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let V=0;V<H.locationSize;V++)y(H.location+V,k/H.locationSize,bt,ot,k*K,k/H.locationSize*V*K,lt)}}else if(I!==void 0){const ot=I[F];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}b()}function T(){w();for(const M in i){const R=i[M];for(const G in R){const j=R[G];for(const U in j)h(j[U].object),delete j[U];delete R[G]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const G in R){const j=R[G];for(const U in j)h(j[U].object),delete j[U];delete R[G]}delete i[M.id]}function P(M){for(const R in i){const G=i[R];if(G[M.id]===void 0)continue;const j=G[M.id];for(const U in j)h(j[U].object),delete j[U];delete G[M.id]}}function w(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function cm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Te&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const w=P===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==yn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==vn&&!w)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function hm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new _i,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const b=r?0:i,y=b*4;let x=p.clippingState||null;l.value=x,x=h(m,f,y,u);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=u+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function dm(n){let t=new WeakMap;function e(o,a){return a===Nr?o.mapping=ss:a===Yo&&(o.mapping=rs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Nr||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Eu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ki=4,al=[.125,.215,.35,.446,.526,.582],yi=20,wo=new oc,cl=new jt;let So=null,Eo=0,To=0,Ao=!1;const vi=(1+Math.sqrt(5))/2,ji=1/vi,ll=[new O(-vi,ji,0),new O(vi,ji,0),new O(-ji,0,vi),new O(ji,0,vi),new O(0,vi,-ji),new O(0,vi,ji),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],um=new O;class Ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=um}=r;So=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,Eo,To),this._renderer.xr.enabled=Ao,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),Eo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ne,minFilter:Ne,generateMipmaps:!1,type:Ti,format:Te,colorSpace:Si,depthBuffer:!1},s=hl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(r)),this._blurMaterial=pm(r,t,e)}return s}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,i,s,r){const l=new Ge(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(cl),d.toneMapping=$n,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new zn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new ee(new ri,_);let p=!1;const b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(cl),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;gr(s,x*T,y>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,wo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ll[(s-r-1)%ll.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ee(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*yi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):yi;g>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yi}`);const p=[];let b=0;for(let P=0;P<yi;++P){const w=P/_,v=Math.exp(-w*w/2);p.push(v),P===0?b+=v:P<g&&(b+=2*v)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-Ki?s-y+Ki:0),A=4*(this._cubeSize-x);gr(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(d,wo)}}function fm(n){const t=[],e=[],i=[];let s=n;const r=n-Ki+1+al.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ki?l=al[o-n+Ki-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*u),y=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let A=0;A<u;A++){const P=A%3*2/3-1,w=A>2?0:-1,v=[P,w,0,P+2/3,w,0,P+2/3,w+1,0,P,w,0,P+2/3,w+1,0,P,w+1,0];b.set(v,_*m*A),y.set(f,g*m*A);const M=[A,A,A,A,A,A];x.set(M,p*m*A)}const T=new ge;T.setAttribute("position",new ze(b,_)),T.setAttribute("uv",new ze(y,g)),T.setAttribute("faceIndex",new ze(x,p)),t.push(T),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hl(n,t,e){const i=new ii(n,t,e);return i.texture.mapping=zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function pm(n,t,e){const i=new Float32Array(yi),s=new O(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function dl(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ul(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function mm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Nr||l===Yo,h=l===ss||l===rs;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ta(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Ta(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function gm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Zi("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _m(n,t,e,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,m=d.attributes.position;let _=0;if(u!==null){const b=u.array;_=u.version;for(let y=0,x=b.length;y<x;y+=3){const T=b[y+0],A=b[y+1],P=b[y+2];f.push(T,A,A,P,P,T)}}else if(m!==void 0){const b=m.array;_=m.version;for(let y=0,x=b.length/3-1;y<x;y+=3){const T=y+0,A=y+1,P=y+2;f.push(T,A,A,P,P,T)}}else return;const g=new(rh(f)?hh:lh)(f,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function vm(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(f,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=u[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function xm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mm(n,t,e){const i=new WeakMap,s=new oe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let v=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;u===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*T*4*d),P=new oh(A,x,T,d);P.type=vn,P.needsUpdate=!0;const w=y*4;for(let M=0;M<d;M++){const R=g[M],G=p[M],j=b[M],U=x*T*4*M;for(let z=0;z<R.count;z++){const I=z*w;u===!0&&(s.fromBufferAttribute(R,z),A[U+I+0]=s.x,A[U+I+1]=s.y,A[U+I+2]=s.z,A[U+I+3]=0),m===!0&&(s.fromBufferAttribute(G,z),A[U+I+4]=s.x,A[U+I+5]=s.y,A[U+I+6]=s.z,A[U+I+7]=0),_===!0&&(s.fromBufferAttribute(j,z),A[U+I+8]=s.x,A[U+I+9]=s.y,A[U+I+10]=s.z,A[U+I+11]=j.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new pt(x,T)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ym(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Ah=new Ie,fl=new Ya(1,1),Rh=new oh,Ch=new su,Ph=new fh,pl=[],ml=[],gl=new Float32Array(16),_l=new Float32Array(9),vl=new Float32Array(4);function us(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=pl[s];if(r===void 0&&(r=new Float32Array(s),pl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ae(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wr(n,t){let e=ml[t];e===void 0&&(e=new Int32Array(t),ml[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function Em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function Tm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;vl.set(i),n.uniformMatrix2fv(this.addr,!1,vl),Re(e,i)}}function Am(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;_l.set(i),n.uniformMatrix3fv(this.addr,!1,_l),Re(e,i)}}function Rm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;gl.set(i),n.uniformMatrix4fv(this.addr,!1,gl),Re(e,i)}}function Cm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function Lm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Im(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function Dm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Um(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Nm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Om(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fl.compareFunction=sh,r=fl):r=Ah,e.setTexture2D(t||r,s)}function Fm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ch,s)}function Gm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ph,s)}function Bm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rh,s)}function zm(n){switch(n){case 5126:return bm;case 35664:return wm;case 35665:return Sm;case 35666:return Em;case 35674:return Tm;case 35675:return Am;case 35676:return Rm;case 5124:case 35670:return Cm;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Im;case 5125:return Dm;case 36294:return Um;case 36295:return Nm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Bm}}function Vm(n,t){n.uniform1fv(this.addr,t)}function Hm(n,t){const e=us(t,this.size,2);n.uniform2fv(this.addr,e)}function Wm(n,t){const e=us(t,this.size,3);n.uniform3fv(this.addr,e)}function jm(n,t){const e=us(t,this.size,4);n.uniform4fv(this.addr,e)}function Xm(n,t){const e=us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qm(n,t){const e=us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ym(n,t){const e=us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Km(n,t){n.uniform1iv(this.addr,t)}function Jm(n,t){n.uniform2iv(this.addr,t)}function Zm(n,t){n.uniform3iv(this.addr,t)}function $m(n,t){n.uniform4iv(this.addr,t)}function Qm(n,t){n.uniform1uiv(this.addr,t)}function t1(n,t){n.uniform2uiv(this.addr,t)}function e1(n,t){n.uniform3uiv(this.addr,t)}function n1(n,t){n.uniform4uiv(this.addr,t)}function i1(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ah,r[o])}function s1(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ch,r[o])}function r1(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ph,r[o])}function o1(n,t,e){const i=this.cache,s=t.length,r=Wr(e,s);Ae(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rh,r[o])}function a1(n){switch(n){case 5126:return Vm;case 35664:return Hm;case 35665:return Wm;case 35666:return jm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Km;case 35667:case 35671:return Jm;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}class c1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}}class l1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}}class h1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function xl(n,t){n.seq.push(t),n.map[t.id]=t}function d1(n,t,e){const i=n.name,s=i.length;for(Ro.lastIndex=0;;){const r=Ro.exec(i),o=Ro.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xl(e,c===void 0?new c1(a,n,t):new l1(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new h1(a),xl(e,d)),e=d}}}class Ir{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ml(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const u1=37297;let f1=0;function p1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const yl=new Zt;function m1(n){ie._getMatrix(yl,ie.workingColorSpace,n);const t=`mat3( ${yl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case kr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function bl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p1(n.getShaderSource(t),a)}else return r}function g1(n,t){const e=m1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _1(n,t){let e;switch(t){case xd:e="Linear";break;case Md:e="Reinhard";break;case yd:e="Cineon";break;case Da:e="ACESFilmic";break;case wd:e="AgX";break;case Sd:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new O;function v1(){ie.getLuminanceCoefficients(_r);const n=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function M1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function y1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ss(n){return n!==""}function wl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(n){return n.replace(b1,S1)}const w1=new Map;function S1(n,t){let e=Qt[t];if(e===void 0){const i=w1.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}const E1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(n){return n.replace(E1,T1)}function T1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function A1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ql?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function R1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function P1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ia:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case vd:t="ENVMAP_BLENDING_ADD";break}return t}function L1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function I1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=A1(e),c=R1(e),h=C1(e),d=P1(e),f=L1(e),u=x1(e),m=M1(r),_=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ss).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ss).join(`
`),p.length>0&&(p+=`
`)):(g=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),p=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Qt.tonemapping_pars_fragment:"",e.toneMapping!==$n?_1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,g1("linearToOutputTexel",e.outputColorSpace),v1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Aa(o),o=wl(o,e),o=Sl(o,e),a=Aa(a),a=wl(a,e),a=Sl(a,e),o=El(o),a=El(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+g+o,x=b+p+a,T=Ml(s,s.VERTEX_SHADER,y),A=Ml(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(R){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(_)||"",j=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",z=G.trim(),I=j.trim(),F=U.trim();let H=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,A);else{const ot=bl(s,T,"vertex"),k=bl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+ot+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(I===""||F==="")&&($=!1);$&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:I,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(A),w=new Ir(s,_),v=y1(s,_)}let w;this.getUniforms=function(){return w===void 0&&P(this),w};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,u1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let D1=0;class U1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new N1(t),e.set(t,i)),i}}class N1{constructor(t){this.id=D1++,this.code=t,this.usedTimes=0}}function k1(n,t,e,i,s,r,o){const a=new ah,l=new U1,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,M,R,G,j){const U=G.fog,z=j.geometry,I=v.isMeshStandardMaterial?G.environment:null,F=(v.isMeshStandardMaterial?e:t).get(v.envMap||I),H=F&&F.mapping===zr?F.image.height:null,$=m[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const ot=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,k=ot!==void 0?ot.length:0;let J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let rt,bt,K,lt;if($){const se=gn[$];rt=se.vertexShader,bt=se.fragmentShader}else rt=v.vertexShader,bt=v.fragmentShader,l.update(v),K=l.getVertexShaderID(v),lt=l.getFragmentShaderID(v);const V=n.getRenderTarget(),E=n.state.buffers.depth.getReversed(),L=j.isInstancedMesh===!0,Z=j.isBatchedMesh===!0,ut=!!v.map,ht=!!v.matcap,N=!!F,nt=!!v.aoMap,it=!!v.lightMap,dt=!!v.bumpMap,at=!!v.normalMap,wt=!!v.displacementMap,mt=!!v.emissiveMap,St=!!v.metalnessMap,qt=!!v.roughnessMap,Xt=v.anisotropy>0,D=v.clearcoat>0,S=v.dispersion>0,Y=v.iridescence>0,et=v.sheen>0,ft=v.transmission>0,st=Xt&&!!v.anisotropyMap,kt=D&&!!v.clearcoatMap,yt=D&&!!v.clearcoatNormalMap,Dt=D&&!!v.clearcoatRoughnessMap,Ut=Y&&!!v.iridescenceMap,_t=Y&&!!v.iridescenceThicknessMap,Ct=et&&!!v.sheenColorMap,Ht=et&&!!v.sheenRoughnessMap,Ot=!!v.specularMap,At=!!v.specularColorMap,Jt=!!v.specularIntensityMap,W=ft&&!!v.transmissionMap,Mt=ft&&!!v.thicknessMap,Et=!!v.gradientMap,Lt=!!v.alphaMap,vt=v.alphaTest>0,ct=!!v.alphaHash,Nt=!!v.extensions;let Yt=$n;v.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Yt=n.toneMapping);const pe={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:rt,fragmentShader:bt,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Z,batchingColor:Z&&j._colorsTexture!==null,instancing:L,instancingColor:L&&j.instanceColor!==null,instancingMorph:L&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Si,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:ht,envMap:N,envMapMode:N&&F.mapping,envMapCubeUVHeight:H,aoMap:nt,lightMap:it,bumpMap:dt,normalMap:at,displacementMap:f&&wt,emissiveMap:mt,normalMapObjectSpace:at&&v.normalMapType===Ad,normalMapTangentSpace:at&&v.normalMapType===za,metalnessMap:St,roughnessMap:qt,anisotropy:Xt,anisotropyMap:st,clearcoat:D,clearcoatMap:kt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Dt,dispersion:S,iridescence:Y,iridescenceMap:Ut,iridescenceThicknessMap:_t,sheen:et,sheenColorMap:Ct,sheenRoughnessMap:Ht,specularMap:Ot,specularColorMap:At,specularIntensityMap:Jt,transmission:ft,transmissionMap:W,thicknessMap:Mt,gradientMap:Et,opaque:v.transparent===!1&&v.blending===Ji&&v.alphaToCoverage===!1,alphaMap:Lt,alphaTest:vt,alphaHash:ct,combine:v.combine,mapUv:ut&&_(v.map.channel),aoMapUv:nt&&_(v.aoMap.channel),lightMapUv:it&&_(v.lightMap.channel),bumpMapUv:dt&&_(v.bumpMap.channel),normalMapUv:at&&_(v.normalMap.channel),displacementMapUv:wt&&_(v.displacementMap.channel),emissiveMapUv:mt&&_(v.emissiveMap.channel),metalnessMapUv:St&&_(v.metalnessMap.channel),roughnessMapUv:qt&&_(v.roughnessMap.channel),anisotropyMapUv:st&&_(v.anisotropyMap.channel),clearcoatMapUv:kt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(v.sheenRoughnessMap.channel),specularMapUv:Ot&&_(v.specularMap.channel),specularColorMapUv:At&&_(v.specularColorMap.channel),specularIntensityMapUv:Jt&&_(v.specularIntensityMap.channel),transmissionMapUv:W&&_(v.transmissionMap.channel),thicknessMapUv:Mt&&_(v.thicknessMap.channel),alphaMapUv:Lt&&_(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(at||Xt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!z.attributes.uv&&(ut||Lt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:E,skinning:j.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:mt&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===re,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Nt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&v.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(b(M,v),y(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function b(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function y(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){const M=m[v.type];let R;if(M){const G=gn[M];R=yu.clone(G.uniforms)}else R=v.uniforms;return R}function T(v,M){let R;for(let G=0,j=h.length;G<j;G++){const U=h[G];if(U.cacheKey===M){R=U,++R.usedTimes;break}}return R===void 0&&(R=new I1(n,M,v,r),h.push(R)),R}function A(v){if(--v.usedTimes===0){const M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function P(v){l.remove(v)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:w}}function O1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Al(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,m,_,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||F1),i.length>1&&i.sort(f||Al),s.length>1&&s.sort(f||Al)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function G1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Rl,n.set(i,[o])):s>=r.length?(o=new Rl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new jt};break;case"SpotLight":e={position:new O,direction:new O,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function z1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let V1=0;function H1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W1(n){const t=new B1,e=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,r=new ae,o=new ae;function a(c){let h=0,d=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,b=0,y=0,x=0,T=0,A=0,P=0;c.sort(H1);for(let v=0,M=c.length;v<M;v++){const R=c[v],G=R.color,j=R.intensity,U=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*j,d+=G.g*j,f+=G.b*j;else if(R.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(R.sh.coefficients[I],j);P++}else if(R.isDirectionalLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const F=R.shadow,H=e.get(R);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,i.directionalShadow[u]=H,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=R.shadow.matrix,b++}i.directional[u]=I,u++}else if(R.isSpotLight){const I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(G).multiplyScalar(j),I.distance=U,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,i.spot[_]=I;const F=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,F.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=F.matrix,R.castShadow){const H=e.get(R);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=z,x++}_++}else if(R.isRectAreaLight){const I=t.get(R);I.color.copy(G).multiplyScalar(j),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=I,g++}else if(R.isPointLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){const F=R.shadow,H=e.get(R);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=I,m++}else if(R.isHemisphereLight){const I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(j),I.groundColor.copy(R.groundColor).multiplyScalar(j),i.hemi[p]=I,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==u||w.pointLength!==m||w.spotLength!==_||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==b||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==T||w.numLightProbes!==P)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,w.directionalLength=u,w.pointLength=m,w.spotLength=_,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=b,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=T,w.numLightProbes=P,i.version=V1++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Cl(n){const t=new W1(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Cl(n),t.set(s,[a])):r>=o.length?(a=new Cl(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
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
}`;function Y1(n,t,e){let i=new qa;const s=new pt,r=new pt,o=new oe,a=new Sh({depthPacking:ih}),l=new uf,c={},h=e.maxTextureSize,d={[ti]:je,[je]:ti,[re]:re},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:X1,fragmentShader:q1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(A,P,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const v=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Zn),G.buffers.depth.getReversed()?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const j=p!==Nn&&this.type===Nn,U=p===Nn&&this.type!==Nn;for(let z=0,I=A.length;z<I;z++){const F=A[z],H=F.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const $=H.getFrameExtents();if(s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y)),H.map===null||j===!0||U===!0){const k=this.type!==Nn?{minFilter:Be,magFilter:Be}:{};H.map!==null&&H.map.dispose(),H.map=new ii(s.x,s.y,k),H.map.texture.name=F.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ot=H.getViewportCount();for(let k=0;k<ot;k++){const J=H.getViewport(k);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),G.viewport(o),H.updateMatrices(F,k),i=H.getFrustum(),x(P,w,H.camera,F,this.type)}H.isPointLightShadow!==!0&&this.type===Nn&&b(H,w),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,M,R)};function b(A,P){const w=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,w,f,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,w,u,_,null)}function y(A,P,w,v){let M=null;const R=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=w.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const G=M.uuid,j=P.uuid;let U=c[G];U===void 0&&(U={},c[G]=U);let z=U[j];z===void 0&&(z=M.clone(),U[j]=z,P.addEventListener("dispose",T)),M=z}if(M.visible=P.visible,M.wireframe=P.wireframe,v===Nn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:d[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=n.properties.get(M);G.light=w}return M}function x(A,P,w,v,M){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Nn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const j=t.update(A),U=A.material;if(Array.isArray(U)){const z=j.groups;for(let I=0,F=z.length;I<F;I++){const H=z[I],$=U[H.materialIndex];if($&&$.visible){const ot=y(A,$,v,M);A.onBeforeShadow(n,A,P,w,j,ot,H),n.renderBufferDirect(w,null,j,ot,A,H),A.onAfterShadow(n,A,P,w,j,ot,H)}}}else if(U.visible){const z=y(A,U,v,M);A.onBeforeShadow(n,A,P,w,j,z,null),n.renderBufferDirect(w,null,j,z,A,null),A.onAfterShadow(n,A,P,w,j,z,null)}}const G=A.children;for(let j=0,U=G.length;j<U;j++)x(G[j],P,w,v,M)}function T(A){A.target.removeEventListener("dispose",T);for(const w in c){const v=c[w],M=A.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const K1={[zo]:Vo,[Ho]:Xo,[Wo]:qo,[is]:jo,[Vo]:zo,[Xo]:Ho,[qo]:Wo,[jo]:is};function J1(n,t){function e(){let W=!1;const Mt=new oe;let Et=null;const Lt=new oe(0,0,0,0);return{setMask:function(vt){Et!==vt&&!W&&(n.colorMask(vt,vt,vt,vt),Et=vt)},setLocked:function(vt){W=vt},setClear:function(vt,ct,Nt,Yt,pe){pe===!0&&(vt*=Yt,ct*=Yt,Nt*=Yt),Mt.set(vt,ct,Nt,Yt),Lt.equals(Mt)===!1&&(n.clearColor(vt,ct,Nt,Yt),Lt.copy(Mt))},reset:function(){W=!1,Et=null,Lt.set(-1,0,0,0)}}}function i(){let W=!1,Mt=!1,Et=null,Lt=null,vt=null;return{setReversed:function(ct){if(Mt!==ct){const Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ct;const Yt=vt;vt=null,this.setClear(Yt)}},getReversed:function(){return Mt},setTest:function(ct){ct?V(n.DEPTH_TEST):E(n.DEPTH_TEST)},setMask:function(ct){Et!==ct&&!W&&(n.depthMask(ct),Et=ct)},setFunc:function(ct){if(Mt&&(ct=K1[ct]),Lt!==ct){switch(ct){case zo:n.depthFunc(n.NEVER);break;case Vo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case jo:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=ct}},setLocked:function(ct){W=ct},setClear:function(ct){vt!==ct&&(Mt&&(ct=1-ct),n.clearDepth(ct),vt=ct)},reset:function(){W=!1,Et=null,Lt=null,vt=null,Mt=!1}}}function s(){let W=!1,Mt=null,Et=null,Lt=null,vt=null,ct=null,Nt=null,Yt=null,pe=null;return{setTest:function(se){W||(se?V(n.STENCIL_TEST):E(n.STENCIL_TEST))},setMask:function(se){Mt!==se&&!W&&(n.stencilMask(se),Mt=se)},setFunc:function(se,Tn,pn){(Et!==se||Lt!==Tn||vt!==pn)&&(n.stencilFunc(se,Tn,pn),Et=se,Lt=Tn,vt=pn)},setOp:function(se,Tn,pn){(ct!==se||Nt!==Tn||Yt!==pn)&&(n.stencilOp(se,Tn,pn),ct=se,Nt=Tn,Yt=pn)},setLocked:function(se){W=se},setClear:function(se){pe!==se&&(n.clearStencil(se),pe=se)},reset:function(){W=!1,Mt=null,Et=null,Lt=null,vt=null,ct=null,Nt=null,Yt=null,pe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,b=null,y=null,x=null,T=null,A=null,P=new jt(0,0,0),w=0,v=!1,M=null,R=null,G=null,j=null,U=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,F=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=F>=1):H.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=F>=2);let $=null,ot={};const k=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),rt=new oe().fromArray(k),bt=new oe().fromArray(J);function K(W,Mt,Et,Lt){const vt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(W,ct),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<Et;Nt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(Mt+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return ct}const lt={};lt[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(is),dt(!1),at(vc),V(n.CULL_FACE),nt(Zn);function V(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function E(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function L(W,Mt){return d[W]!==Mt?(n.bindFramebuffer(W,Mt),d[W]=Mt,W===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Mt),W===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Z(W,Mt){let Et=u,Lt=!1;if(W){Et=f.get(Mt),Et===void 0&&(Et=[],f.set(Mt,Et));const vt=W.textures;if(Et.length!==vt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Nt=vt.length;ct<Nt;ct++)Et[ct]=n.COLOR_ATTACHMENT0+ct;Et.length=vt.length,Lt=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(Et)}function ut(W){return m!==W?(n.useProgram(W),m=W,!0):!1}const ht={[Mi]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};ht[nd]=n.MIN,ht[id]=n.MAX;const N={[sd]:n.ZERO,[rd]:n.ONE,[od]:n.SRC_COLOR,[Go]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[hd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ad]:n.ONE_MINUS_SRC_COLOR,[Bo]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[pd]:n.ONE_MINUS_CONSTANT_COLOR,[md]:n.CONSTANT_ALPHA,[gd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(W,Mt,Et,Lt,vt,ct,Nt,Yt,pe,se){if(W===Zn){_===!0&&(E(n.BLEND),_=!1);return}if(_===!1&&(V(n.BLEND),_=!0),W!==Qh){if(W!==g||se!==v){if((p!==Mi||x!==Mi)&&(n.blendEquation(n.FUNC_ADD),p=Mi,x=Mi),se)switch(W){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFunc(n.ONE,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,y=null,T=null,A=null,P.set(0,0,0),w=0,g=W,v=se}return}vt=vt||Mt,ct=ct||Et,Nt=Nt||Lt,(Mt!==p||vt!==x)&&(n.blendEquationSeparate(ht[Mt],ht[vt]),p=Mt,x=vt),(Et!==b||Lt!==y||ct!==T||Nt!==A)&&(n.blendFuncSeparate(N[Et],N[Lt],N[ct],N[Nt]),b=Et,y=Lt,T=ct,A=Nt),(Yt.equals(P)===!1||pe!==w)&&(n.blendColor(Yt.r,Yt.g,Yt.b,pe),P.copy(Yt),w=pe),g=W,v=!1}function it(W,Mt){W.side===re?E(n.CULL_FACE):V(n.CULL_FACE);let Et=W.side===je;Mt&&(Et=!Et),dt(Et),W.blending===Ji&&W.transparent===!1?nt(Zn):nt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Lt=W.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),mt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):E(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(W){M!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),M=W)}function at(W){W!==Zh?(V(n.CULL_FACE),W!==R&&(W===vc?n.cullFace(n.BACK):W===$h?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):E(n.CULL_FACE),R=W}function wt(W){W!==G&&(I&&n.lineWidth(W),G=W)}function mt(W,Mt,Et){W?(V(n.POLYGON_OFFSET_FILL),(j!==Mt||U!==Et)&&(n.polygonOffset(Mt,Et),j=Mt,U=Et)):E(n.POLYGON_OFFSET_FILL)}function St(W){W?V(n.SCISSOR_TEST):E(n.SCISSOR_TEST)}function qt(W){W===void 0&&(W=n.TEXTURE0+z-1),$!==W&&(n.activeTexture(W),$=W)}function Xt(W,Mt,Et){Et===void 0&&($===null?Et=n.TEXTURE0+z-1:Et=$);let Lt=ot[Et];Lt===void 0&&(Lt={type:void 0,texture:void 0},ot[Et]=Lt),(Lt.type!==W||Lt.texture!==Mt)&&($!==Et&&(n.activeTexture(Et),$=Et),n.bindTexture(W,Mt||lt[W]),Lt.type=W,Lt.texture=Mt)}function D(){const W=ot[$];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function et(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(W){rt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),rt.copy(W))}function Ht(W){bt.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),bt.copy(W))}function Ot(W,Mt){let Et=c.get(Mt);Et===void 0&&(Et=new WeakMap,c.set(Mt,Et));let Lt=Et.get(W);Lt===void 0&&(Lt=n.getUniformBlockIndex(Mt,W.name),Et.set(W,Lt))}function At(W,Mt){const Lt=c.get(Mt).get(W);l.get(Mt)!==Lt&&(n.uniformBlockBinding(Mt,Lt,W.__bindingPointIndex),l.set(Mt,Lt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,ot={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,b=null,y=null,x=null,T=null,A=null,P=new jt(0,0,0),w=0,v=!1,M=null,R=null,G=null,j=null,U=null,rt.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:E,bindFramebuffer:L,drawBuffers:Z,useProgram:ut,setBlending:nt,setMaterial:it,setFlipSided:dt,setCullFace:at,setLineWidth:wt,setPolygonOffset:mt,setScissorTest:St,activeTexture:qt,bindTexture:Xt,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:Ut,texImage3D:_t,updateUBOMapping:Ot,uniformBlockBinding:At,texStorage2D:yt,texStorage3D:Dt,texSubImage2D:et,texSubImage3D:ft,compressedTexSubImage2D:st,compressedTexSubImage3D:kt,scissor:Ct,viewport:Ht,reset:Jt}}function Z1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return u?new OffscreenCanvas(D,S):Ds("canvas")}function _(D,S,Y){let et=1;const ft=Xt(D);if((ft.width>Y||ft.height>Y)&&(et=Y/Math.max(ft.width,ft.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const st=Math.floor(et*ft.width),kt=Math.floor(et*ft.height);d===void 0&&(d=m(st,kt));const yt=S?m(st,kt):d;return yt.width=st,yt.height=kt,yt.getContext("2d").drawImage(D,0,0,st,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+st+"x"+kt+")."),yt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,S,Y,et,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let st=S;if(S===n.RED&&(Y===n.FLOAT&&(st=n.R32F),Y===n.HALF_FLOAT&&(st=n.R16F),Y===n.UNSIGNED_BYTE&&(st=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.R8UI),Y===n.UNSIGNED_SHORT&&(st=n.R16UI),Y===n.UNSIGNED_INT&&(st=n.R32UI),Y===n.BYTE&&(st=n.R8I),Y===n.SHORT&&(st=n.R16I),Y===n.INT&&(st=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(st=n.RG32F),Y===n.HALF_FLOAT&&(st=n.RG16F),Y===n.UNSIGNED_BYTE&&(st=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RG8UI),Y===n.UNSIGNED_SHORT&&(st=n.RG16UI),Y===n.UNSIGNED_INT&&(st=n.RG32UI),Y===n.BYTE&&(st=n.RG8I),Y===n.SHORT&&(st=n.RG16I),Y===n.INT&&(st=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(st=n.RGB16UI),Y===n.UNSIGNED_INT&&(st=n.RGB32UI),Y===n.BYTE&&(st=n.RGB8I),Y===n.SHORT&&(st=n.RGB16I),Y===n.INT&&(st=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),Y===n.UNSIGNED_INT&&(st=n.RGBA32UI),Y===n.BYTE&&(st=n.RGBA8I),Y===n.SHORT&&(st=n.RGBA16I),Y===n.INT&&(st=n.RGBA32I)),S===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),S===n.RGBA){const kt=ft?kr:ie.getTransfer(et);Y===n.FLOAT&&(st=n.RGBA32F),Y===n.HALF_FLOAT&&(st=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(st=kt===le?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(D,S){let Y;return D?S===null||S===ei||S===Ls?Y=n.DEPTH24_STENCIL8:S===vn?Y=n.DEPTH32F_STENCIL8:S===Ps&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ei||S===Ls?Y=n.DEPTH_COMPONENT24:S===vn?Y=n.DEPTH_COMPONENT32F:S===Ps&&(Y=n.DEPTH_COMPONENT16),Y}function T(D,S){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Be&&D.minFilter!==Ne?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function A(D){const S=D.target;S.removeEventListener("dispose",A),w(S),S.isVideoTexture&&h.delete(S)}function P(D){const S=D.target;S.removeEventListener("dispose",P),M(S)}function w(D){const S=i.get(D);if(S.__webglInit===void 0)return;const Y=D.source,et=f.get(Y);if(et){const ft=et[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&v(D),Object.keys(et).length===0&&f.delete(Y)}i.remove(D)}function v(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const Y=D.source,et=f.get(Y);delete et[S.__cacheKey],o.memory.textures--}function M(D){const S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ft=0;ft<S.__webglFramebuffer[et].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[et][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=D.textures;for(let et=0,ft=Y.length;et<ft;et++){const st=i.get(Y[et]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(Y[et])}i.remove(D)}let R=0;function G(){R=0}function j(){const D=R;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),R+=1,D}function U(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function z(D,S){const Y=i.get(D);if(D.isVideoTexture&&St(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Y,D,S);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function I(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){lt(Y,D,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function F(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){lt(Y,D,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function H(D,S){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){V(Y,D,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const $={[an]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[Ko]:n.MIRRORED_REPEAT},ot={[Be]:n.NEAREST,[Ed]:n.NEAREST_MIPMAP_NEAREST,[Hs]:n.NEAREST_MIPMAP_LINEAR,[Ne]:n.LINEAR,[qr]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},k={[Rd]:n.NEVER,[Ud]:n.ALWAYS,[Cd]:n.LESS,[sh]:n.LEQUAL,[Pd]:n.EQUAL,[Dd]:n.GEQUAL,[Ld]:n.GREATER,[Id]:n.NOTEQUAL};function J(D,S){if(S.type===vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ne||S.magFilter===qr||S.magFilter===Hs||S.magFilter===bi||S.minFilter===Ne||S.minFilter===qr||S.minFilter===Hs||S.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,$[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,$[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,$[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ot[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,k[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Be||S.minFilter!==Hs&&S.minFilter!==bi||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(D,S){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",A));const et=S.source;let ft=f.get(et);ft===void 0&&(ft={},f.set(et,ft));const st=U(S);if(st!==D.__cacheKey){ft[st]===void 0&&(ft[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ft[st].usedTimes++;const kt=ft[D.__cacheKey];kt!==void 0&&(ft[D.__cacheKey].usedTimes--,kt.usedTimes===0&&v(S)),D.__cacheKey=st,D.__webglTexture=ft[st].texture}return Y}function bt(D,S,Y){return Math.floor(Math.floor(D/Y)/S)}function K(D,S,Y,et){const st=D.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,et,S.data);else{st.sort((_t,Ct)=>_t.start-Ct.start);let kt=0;for(let _t=1;_t<st.length;_t++){const Ct=st[kt],Ht=st[_t],Ot=Ct.start+Ct.count,At=bt(Ht.start,S.width,4),Jt=bt(Ct.start,S.width,4);Ht.start<=Ot+1&&At===Jt&&bt(Ht.start+Ht.count-1,S.width,4)===At?Ct.count=Math.max(Ct.count,Ht.start+Ht.count-Ct.start):(++kt,st[kt]=Ht)}st.length=kt+1;const yt=n.getParameter(n.UNPACK_ROW_LENGTH),Dt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ut=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let _t=0,Ct=st.length;_t<Ct;_t++){const Ht=st[_t],Ot=Math.floor(Ht.start/4),At=Math.ceil(Ht.count/4),Jt=Ot%S.width,W=Math.floor(Ot/S.width),Mt=At,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,Jt,W,Mt,Et,Y,et,S.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,yt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Dt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function lt(D,S,Y){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);const ft=rt(D,S),st=S.source;e.bindTexture(et,D.__webglTexture,n.TEXTURE0+Y);const kt=i.get(st);if(st.version!==kt.__version||ft===!0){e.activeTexture(n.TEXTURE0+Y);const yt=ie.getPrimaries(ie.workingColorSpace),Dt=S.colorSpace===On?null:ie.getPrimaries(S.colorSpace),Ut=S.colorSpace===On||yt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let _t=_(S.image,!1,s.maxTextureSize);_t=qt(S,_t);const Ct=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type);let Ot=y(S.internalFormat,Ct,Ht,S.colorSpace,S.isVideoTexture);J(et,S);let At;const Jt=S.mipmaps,W=S.isVideoTexture!==!0,Mt=kt.__version===void 0||ft===!0,Et=st.dataReady,Lt=T(S,_t);if(S.isDepthTexture)Ot=x(S.format===Is,S.type),Mt&&(W?e.texStorage2D(n.TEXTURE_2D,1,Ot,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Ot,_t.width,_t.height,0,Ct,Ht,null));else if(S.isDataTexture)if(Jt.length>0){W&&Mt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ot,Jt[0].width,Jt[0].height);for(let vt=0,ct=Jt.length;vt<ct;vt++)At=Jt[vt],W?Et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,Ct,Ht,At.data):e.texImage2D(n.TEXTURE_2D,vt,Ot,At.width,At.height,0,Ct,Ht,At.data);S.generateMipmaps=!1}else W?(Mt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ot,_t.width,_t.height),Et&&K(S,_t,Ct,Ht)):e.texImage2D(n.TEXTURE_2D,0,Ot,_t.width,_t.height,0,Ct,Ht,_t.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){W&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ot,Jt[0].width,Jt[0].height,_t.depth);for(let vt=0,ct=Jt.length;vt<ct;vt++)if(At=Jt[vt],S.format!==Te)if(Ct!==null)if(W){if(Et)if(S.layerUpdates.size>0){const Nt=ol(At.width,At.height,S.format,S.type);for(const Yt of S.layerUpdates){const pe=At.data.subarray(Yt*Nt/At.data.BYTES_PER_ELEMENT,(Yt+1)*Nt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Yt,At.width,At.height,1,Ct,pe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,At.width,At.height,_t.depth,Ct,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Ot,At.width,At.height,_t.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,At.width,At.height,_t.depth,Ct,Ht,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Ot,At.width,At.height,_t.depth,0,Ct,Ht,At.data)}else{W&&Mt&&e.texStorage2D(n.TEXTURE_2D,Lt,Ot,Jt[0].width,Jt[0].height);for(let vt=0,ct=Jt.length;vt<ct;vt++)At=Jt[vt],S.format!==Te?Ct!==null?W?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,Ct,Ht,At.data):e.texImage2D(n.TEXTURE_2D,vt,Ot,At.width,At.height,0,Ct,Ht,At.data)}else if(S.isDataArrayTexture)if(W){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Lt,Ot,_t.width,_t.height,_t.depth),Et)if(S.layerUpdates.size>0){const vt=ol(_t.width,_t.height,S.format,S.type);for(const ct of S.layerUpdates){const Nt=_t.data.subarray(ct*vt/_t.data.BYTES_PER_ELEMENT,(ct+1)*vt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,_t.width,_t.height,1,Ct,Ht,Nt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Ht,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,_t.width,_t.height,_t.depth,0,Ct,Ht,_t.data);else if(S.isData3DTexture)W?(Mt&&e.texStorage3D(n.TEXTURE_3D,Lt,Ot,_t.width,_t.height,_t.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Ht,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,_t.width,_t.height,_t.depth,0,Ct,Ht,_t.data);else if(S.isFramebufferTexture){if(Mt)if(W)e.texStorage2D(n.TEXTURE_2D,Lt,Ot,_t.width,_t.height);else{let vt=_t.width,ct=_t.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,Ot,vt,ct,0,Ct,Ht,null),vt>>=1,ct>>=1}}else if(Jt.length>0){if(W&&Mt){const vt=Xt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Lt,Ot,vt.width,vt.height)}for(let vt=0,ct=Jt.length;vt<ct;vt++)At=Jt[vt],W?Et&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Ct,Ht,At):e.texImage2D(n.TEXTURE_2D,vt,Ot,Ct,Ht,At);S.generateMipmaps=!1}else if(W){if(Mt){const vt=Xt(_t);e.texStorage2D(n.TEXTURE_2D,Lt,Ot,vt.width,vt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Ht,_t)}else e.texImage2D(n.TEXTURE_2D,0,Ot,Ct,Ht,_t);g(S)&&p(et),kt.__version=st.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function V(D,S,Y){if(S.image.length!==6)return;const et=rt(D,S),ft=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);const st=i.get(ft);if(ft.version!==st.__version||et===!0){e.activeTexture(n.TEXTURE0+Y);const kt=ie.getPrimaries(ie.workingColorSpace),yt=S.colorSpace===On?null:ie.getPrimaries(S.colorSpace),Dt=S.colorSpace===On||kt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Ut=S.isCompressedTexture||S.image[0].isCompressedTexture,_t=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let ct=0;ct<6;ct++)!Ut&&!_t?Ct[ct]=_(S.image[ct],!0,s.maxCubemapSize):Ct[ct]=_t?S.image[ct].image:S.image[ct],Ct[ct]=qt(S,Ct[ct]);const Ht=Ct[0],Ot=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Jt=y(S.internalFormat,Ot,At,S.colorSpace),W=S.isVideoTexture!==!0,Mt=st.__version===void 0||et===!0,Et=ft.dataReady;let Lt=T(S,Ht);J(n.TEXTURE_CUBE_MAP,S);let vt;if(Ut){W&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Jt,Ht.width,Ht.height);for(let ct=0;ct<6;ct++){vt=Ct[ct].mipmaps;for(let Nt=0;Nt<vt.length;Nt++){const Yt=vt[Nt];S.format!==Te?Ot!==null?W?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Yt.width,Yt.height,Ot,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Yt.width,Yt.height,Ot,At,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Jt,Yt.width,Yt.height,0,Ot,At,Yt.data)}}}else{if(vt=S.mipmaps,W&&Mt){vt.length>0&&Lt++;const ct=Xt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Jt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(_t){W?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ct[ct].width,Ct[ct].height,Ot,At,Ct[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Jt,Ct[ct].width,Ct[ct].height,0,Ot,At,Ct[ct].data);for(let Nt=0;Nt<vt.length;Nt++){const pe=vt[Nt].image[ct].image;W?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,pe.width,pe.height,Ot,At,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Jt,pe.width,pe.height,0,Ot,At,pe.data)}}else{W?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ot,At,Ct[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Jt,Ot,At,Ct[ct]);for(let Nt=0;Nt<vt.length;Nt++){const Yt=vt[Nt];W?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,Ot,At,Yt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Jt,Ot,At,Yt.image[ct])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),st.__version=ft.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function E(D,S,Y,et,ft,st){const kt=r.convert(Y.format,Y.colorSpace),yt=r.convert(Y.type),Dt=y(Y.internalFormat,kt,yt,Y.colorSpace),Ut=i.get(S),_t=i.get(Y);if(_t.__renderTarget=S,!Ut.__hasExternalTextures){const Ct=Math.max(1,S.width>>st),Ht=Math.max(1,S.height>>st);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,st,Dt,Ct,Ht,S.depth,0,kt,yt,null):e.texImage2D(ft,st,Dt,Ct,Ht,0,kt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ft,_t.__webglTexture,0,wt(S)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ft,_t.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function L(D,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const et=S.depthTexture,ft=et&&et.isDepthTexture?et.type:null,st=x(S.stencilBuffer,ft),kt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=wt(S);mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,st,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,D)}else{const et=S.textures;for(let ft=0;ft<et.length;ft++){const st=et[ft],kt=r.convert(st.format,st.colorSpace),yt=r.convert(st.type),Dt=y(st.internalFormat,kt,yt,st.colorSpace),Ut=wt(S);Y&&mt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Dt,S.width,S.height):mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Dt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(S.depthTexture);et.__renderTarget=S,(!et.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const ft=et.__webglTexture,st=wt(S);if(S.depthTexture.format===os)mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(S.depthTexture.format===Is)mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function ut(D){const S=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",ft)};et.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=et}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const et=D.texture.mipmaps;et&&et.length>0?Z(S.__webglFramebuffer[0],D):Z(S.__webglFramebuffer,D)}else if(Y){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=n.createRenderbuffer(),L(S.__webglDepthbuffer[et],D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,st)}}else{const et=D.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),L(S.__webglDepthbuffer,D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(D,S,Y){const et=i.get(D);S!==void 0&&E(et.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ut(D)}function N(D){const S=D.texture,Y=i.get(D),et=i.get(S);D.addEventListener("dispose",P);const ft=D.textures,st=D.isWebGLCubeRenderTarget===!0,kt=ft.length>1;if(kt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,o.memory.textures++),st){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)Y.__webglFramebuffer[yt][Dt]=n.createFramebuffer()}else Y.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<S.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(kt)for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Ut=i.get(ft[yt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&mt(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){const Dt=ft[yt];Y.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);const Ut=r.convert(Dt.format,Dt.colorSpace),_t=r.convert(Dt.type),Ct=y(Dt.internalFormat,Ut,_t,Dt.colorSpace,D.isXRRenderTarget===!0),Ht=wt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Ct,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),L(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),J(n.TEXTURE_CUBE_MAP,S);for(let yt=0;yt<6;yt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)E(Y.__webglFramebuffer[yt][Dt],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Dt);else E(Y.__webglFramebuffer[yt],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let yt=0,Dt=ft.length;yt<Dt;yt++){const Ut=ft[yt],_t=i.get(Ut);let Ct=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ct=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,_t.__webglTexture),J(Ct,Ut),E(Y.__webglFramebuffer,D,Ut,n.COLOR_ATTACHMENT0+yt,Ct,0),g(Ut)&&p(Ct)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(yt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,et.__webglTexture),J(yt,S),S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)E(Y.__webglFramebuffer[Dt],D,S,n.COLOR_ATTACHMENT0,yt,Dt);else E(Y.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,yt,0);g(S)&&p(yt),e.unbindTexture()}D.depthBuffer&&ut(D)}function nt(D){const S=D.textures;for(let Y=0,et=S.length;Y<et;Y++){const ft=S[Y];if(g(ft)){const st=b(D),kt=i.get(ft).__webglTexture;e.bindTexture(st,kt),p(st),e.unbindTexture()}}}const it=[],dt=[];function at(D){if(D.samples>0){if(mt(D)===!1){const S=D.textures,Y=D.width,et=D.height;let ft=n.COLOR_BUFFER_BIT;const st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(D),yt=S.length>1;if(yt)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Dt=D.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);const _t=i.get(S[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_t,0)}n.blitFramebuffer(0,0,Y,et,0,0,Y,et,ft,n.NEAREST),l===!0&&(it.length=0,dt.length=0,it.push(n.COLOR_ATTACHMENT0+Ut),D.depthBuffer&&D.resolveDepthBuffer===!1&&(it.push(st),dt.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Ut]);const _t=i.get(S[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,_t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function wt(D){return Math.min(s.maxSamples,D.samples)}function mt(D){const S=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function St(D){const S=o.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function qt(D,S){const Y=D.colorSpace,et=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Si&&Y!==On&&(ie.getTransfer(Y)===le?(et!==Te||ft!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Xt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=G,this.setTexture2D=z,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=H,this.rebindTextures=ht,this.setupRenderTarget=N,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=E,this.useMultisampledRTT=mt}function $1(n,t){function e(i,s=On){let r;const o=ie.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Na)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Jl)return n.BYTE;if(i===Zl)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===Ua)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===vn)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===Ql)return n.ALPHA;if(i===th)return n.RGB;if(i===Te)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===Is)return n.DEPTH_STENCIL;if(i===Oa)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===eh)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===Sr||i===Er||i===Tr||i===Ar)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===Zo||i===$o||i===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ta||i===ea||i===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ta||i===ea)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ia||i===sa||i===ra||i===oa||i===aa||i===ca||i===la||i===ha||i===da||i===ua||i===fa||i===pa||i===ma||i===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===la)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===_a||i===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===xa||i===Ma||i===ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Lh extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`;class eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Lh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new wn({vertexShader:Q1,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new me(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ng extends ds{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null;const _=new eg,g={},p=e.getContextAttributes();let b=null,y=null;const x=[],T=[],A=new pt;let P=null;const w=new Ge;w.viewport=new oe;const v=new Ge;v.viewport=new oe;const M=[w,v],R=new wf;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=x[K];return lt===void 0&&(lt=new mo,x[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=x[K];return lt===void 0&&(lt=new mo,x[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=x[K];return lt===void 0&&(lt=new mo,x[K]=lt),lt.getHandSpace()};function U(K){const lt=T.indexOf(K.inputSource);if(lt===-1)return;const V=x[lt];V!==void 0&&(V.update(K.inputSource,K.frame,c||o),V.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",I);for(let K=0;K<x.length;K++){const lt=T[K];lt!==null&&(T[K]=null,x[K].disconnect(lt))}G=null,j=null,_.reset();for(const K in g)delete g[K];t.setRenderTarget(b),u=null,f=null,d=null,s=null,y=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",I),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,e)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,E=null,L=null;p.depth&&(L=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=p.stencil?Is:os,E=p.stencil?Ls:ei);const Z={colorFormat:e.RGBA8,depthFormat:L,scaleFactor:r};f=d.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ii(f.textureWidth,f.textureHeight,{format:Te,type:yn,depthTexture:new Ya(f.textureWidth,f.textureHeight,E,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const V={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ii(u.framebufferWidth,u.framebufferHeight,{format:Te,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(K){for(let lt=0;lt<K.removed.length;lt++){const V=K.removed[lt],E=T.indexOf(V);E>=0&&(T[E]=null,x[E].disconnect(V))}for(let lt=0;lt<K.added.length;lt++){const V=K.added[lt];let E=T.indexOf(V);if(E===-1){for(let Z=0;Z<x.length;Z++)if(Z>=T.length){T.push(V),E=Z;break}else if(T[Z]===null){T[Z]=V,E=Z;break}if(E===-1)break}const L=x[E];L&&L.connect(V)}}const F=new O,H=new O;function $(K,lt,V){F.setFromMatrixPosition(lt.matrixWorld),H.setFromMatrixPosition(V.matrixWorld);const E=F.distanceTo(H),L=lt.projectionMatrix.elements,Z=V.projectionMatrix.elements,ut=L[14]/(L[10]-1),ht=L[14]/(L[10]+1),N=(L[9]+1)/L[5],nt=(L[9]-1)/L[5],it=(L[8]-1)/L[0],dt=(Z[8]+1)/Z[0],at=ut*it,wt=ut*dt,mt=E/(-it+dt),St=mt*-it;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),L[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const qt=ut+mt,Xt=ht+mt,D=at-St,S=wt+(E-St),Y=N*ht/Xt*qt,et=nt*ht/Xt*qt;K.projectionMatrix.makePerspective(D,S,Y,et,qt,Xt),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ot(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,V=K.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(V=_.depthFar)),R.near=v.near=w.near=lt,R.far=v.far=w.far=V,(G!==R.near||j!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,j=R.far),R.layers.mask=K.layers.mask|6,w.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;const E=K.parent,L=R.cameras;ot(R,E);for(let Z=0;Z<L.length;Z++)ot(L[Z],E);L.length===2?$(R,w,v):R.projectionMatrix.copy(w.projectionMatrix),k(K,R,E)};function k(K,lt,V){V===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(V.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(K){return g[K]};let J=null;function rt(K,lt){if(h=lt.getViewerPose(c||o),m=lt,h!==null){const V=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let E=!1;V.length!==R.cameras.length&&(R.cameras.length=0,E=!0);for(let ht=0;ht<V.length;ht++){const N=V[ht];let nt=null;if(u!==null)nt=u.getViewport(N);else{const dt=d.getViewSubImage(f,N);nt=dt.viewport,ht===0&&(t.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(y))}let it=M[ht];it===void 0&&(it=new Ge,it.layers.enable(ht),it.viewport=new oe,M[ht]=it),it.matrix.fromArray(N.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(N.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(nt.x,nt.y,nt.width,nt.height),ht===0&&(R.matrix.copy(it.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),E===!0&&R.cameras.push(it)}const L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const ht=d.getDepthInformation(V[0]);ht&&ht.isValid&&ht.texture&&_.init(ht,s.renderState)}if(L&&L.includes("camera-access")&&(t.state.unbindTexture(),d))for(let ht=0;ht<V.length;ht++){const N=V[ht].camera;if(N){let nt=g[N];nt||(nt=new Lh,g[N]=nt);const it=d.getCameraImage(N);nt.sourceTexture=it}}}for(let V=0;V<x.length;V++){const E=T[V],L=x[V];E!==null&&L!==void 0&&L.update(E,lt,c||o)}J&&J(K,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),m=null}const bt=new Th;bt.setAnimationLoop(rt),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}}const fi=new $e,ig=new ae;function sg(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,dh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,x=b.envMapRotation;y&&(g.envMap.value=y,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),g.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(fi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rg(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const x=y.program;i.uniformBlockBinding(b,x)}function c(b,y){let x=s[b.id];x===void 0&&(m(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));const T=y.program;i.updateUBOMapping(b,T);const A=t.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){const y=d();b.__bindingPointIndex=y;const x=n.createBuffer(),T=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=s[b.id],x=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=x.length;A<P;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let v=0,M=w.length;v<M;v++){const R=w[v];if(u(R,A,v,T)===!0){const G=R.__offset,j=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let z=0;z<j.length;z++){const I=j[z],F=_(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,G+U,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,U),U+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,y,x,T){const A=b.value,P=y+"_"+x;if(T[P]===void 0)return typeof A=="number"||typeof A=="boolean"?T[P]=A:T[P]=A.clone(),!0;{const w=T[P];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return T[P]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function m(b){const y=b.uniforms;let x=0;const T=16;for(let P=0,w=y.length;P<w;P++){const v=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,R=v.length;M<R;M++){const G=v[M],j=Array.isArray(G.value)?G.value:[G.value];for(let U=0,z=j.length;U<z;U++){const I=j[U],F=_(I),H=x%T,$=H%F.boundary,ot=H+$;x+=$,ot!==0&&T-ot<F.storage&&(x+=T-ot),G.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=F.storage}}}const A=x%T;return A>0&&(x+=T-A),b.__size=x,b.__cache={},this}function _(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){const y=b.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Ih{constructor(t={}){const{canvas:e=Zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=ue;let A=0,P=0,w=null,v=-1,M=null;const R=new oe,G=new oe;let j=null;const U=new jt(0);let z=0,I=e.width,F=e.height,H=1,$=null,ot=null;const k=new oe(0,0,I,F),J=new oe(0,0,I,F);let rt=!1;const bt=new qa;let K=!1,lt=!1;const V=new ae,E=new O,L=new oe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function ht(){return w===null?H:1}let N=i;function nt(C,X){return e.getContext(C,X)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${La}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){const X="webgl2";if(N=nt(X,C),N===null)throw nt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,dt,at,wt,mt,St,qt,Xt,D,S,Y,et,ft,st,kt,yt,Dt,Ut,_t,Ct,Ht,Ot,At,Jt;function W(){it=new gm(N),it.init(),Ot=new $1(N,it),dt=new lm(N,it,t,Ot),at=new J1(N,it),dt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),wt=new xm(N),mt=new O1,St=new Z1(N,it,at,mt,dt,Ot,wt),qt=new dm(x),Xt=new mm(x),D=new Ef(N),At=new am(N,D),S=new _m(N,D,wt,At),Y=new ym(N,S,D,wt),_t=new Mm(N,dt,St),yt=new hm(mt),et=new k1(x,qt,Xt,it,dt,At,yt),ft=new sg(x,mt),st=new G1,kt=new j1(it),Ut=new om(x,qt,Xt,at,Y,u,l),Dt=new Y1(x,Y,dt),Jt=new rg(N,wt,dt,at),Ct=new cm(N,it,wt),Ht=new vm(N,it,wt),wt.programs=et.programs,x.capabilities=dt,x.extensions=it,x.properties=mt,x.renderLists=st,x.shadowMap=Dt,x.state=at,x.info=wt}W();const Mt=new ng(x,N);this.xr=Mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(I,F,!1))},this.getSize=function(C){return C.set(I,F)},this.setSize=function(C,X,Q=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,F=X,e.width=Math.floor(C*H),e.height=Math.floor(X*H),Q===!0&&(e.style.width=C+"px",e.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(I*H,F*H).floor()},this.setDrawingBufferSize=function(C,X,Q){I=C,F=X,H=Q,e.width=Math.floor(C*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(k)},this.setViewport=function(C,X,Q,tt){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,X,Q,tt),at.viewport(R.copy(k).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(J)},this.setScissor=function(C,X,Q,tt){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,X,Q,tt),at.scissor(G.copy(J).multiplyScalar(H).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){at.setScissorTest(rt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){ot=C},this.getClearColor=function(C){return C.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,Q=!0){let tt=0;if(C){let q=!1;if(w!==null){const xt=w.texture.format;q=xt===Ba||xt===Ga||xt===Fa}if(q){const xt=w.texture.type,Rt=xt===yn||xt===ei||xt===Ps||xt===Ls||xt===Na||xt===ka,It=Ut.getClearColor(),Pt=Ut.getClearAlpha(),zt=It.r,Wt=It.g,Gt=It.b;Rt?(m[0]=zt,m[1]=Wt,m[2]=Gt,m[3]=Pt,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=zt,_[1]=Wt,_[2]=Gt,_[3]=Pt,N.clearBufferiv(N.COLOR,0,_))}else tt|=N.COLOR_BUFFER_BIT}X&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ut.dispose(),st.dispose(),kt.dispose(),mt.dispose(),qt.dispose(),Xt.dispose(),Y.dispose(),At.dispose(),Jt.dispose(),et.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",pn),Mt.removeEventListener("sessionend",uc),oi.stop()};function Et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=wt.autoReset,X=Dt.enabled,Q=Dt.autoUpdate,tt=Dt.needsUpdate,q=Dt.type;W(),wt.autoReset=C,Dt.enabled=X,Dt.autoUpdate=Q,Dt.needsUpdate=tt,Dt.type=q}function vt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){const X=C.target;X.removeEventListener("dispose",ct),Nt(X)}function Nt(C){Yt(C),mt.remove(C)}function Yt(C){const X=mt.get(C).programs;X!==void 0&&(X.forEach(function(Q){et.releaseProgram(Q)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,Q,tt,q,xt){X===null&&(X=Z);const Rt=q.isMesh&&q.matrixWorld.determinant()<0,It=jh(C,X,Q,tt,q);at.setMaterial(tt,Rt);let Pt=Q.index,zt=1;if(tt.wireframe===!0){if(Pt=S.getWireframeAttribute(Q),Pt===void 0)return;zt=2}const Wt=Q.drawRange,Gt=Q.attributes.position;let te=Wt.start*zt,ce=(Wt.start+Wt.count)*zt;xt!==null&&(te=Math.max(te,xt.start*zt),ce=Math.min(ce,(xt.start+xt.count)*zt)),Pt!==null?(te=Math.max(te,0),ce=Math.min(ce,Pt.count)):Gt!=null&&(te=Math.max(te,0),ce=Math.min(ce,Gt.count));const be=ce-te;if(be<0||be===1/0)return;At.setup(q,tt,It,Q,Pt);let _e,de=Ct;if(Pt!==null&&(_e=D.get(Pt),de=Ht,de.setIndex(_e)),q.isMesh)tt.wireframe===!0?(at.setLineWidth(tt.wireframeLinewidth*ht()),de.setMode(N.LINES)):de.setMode(N.TRIANGLES);else if(q.isLine){let Bt=tt.linewidth;Bt===void 0&&(Bt=1),at.setLineWidth(Bt*ht()),q.isLineSegments?de.setMode(N.LINES):q.isLineLoop?de.setMode(N.LINE_LOOP):de.setMode(N.LINE_STRIP)}else q.isPoints?de.setMode(N.POINTS):q.isSprite&&de.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Bt=q._multiDrawStarts,ve=q._multiDrawCounts,ne=q._multiDrawCount,Xe=Pt?D.get(Pt).bytesPerElement:1,Ci=mt.get(tt).currentProgram.getUniforms();for(let qe=0;qe<ne;qe++)Ci.setValue(N,"_gl_DrawID",qe),de.render(Bt[qe]/Xe,ve[qe])}else if(q.isInstancedMesh)de.renderInstances(te,be,q.count);else if(Q.isInstancedBufferGeometry){const Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ve=Math.min(Q.instanceCount,Bt);de.renderInstances(te,be,ve)}else de.render(te,be)};function pe(C,X,Q){C.transparent===!0&&C.side===re&&C.forceSinglePass===!1?(C.side=je,C.needsUpdate=!0,Vs(C,X,Q),C.side=ti,C.needsUpdate=!0,Vs(C,X,Q),C.side=re):Vs(C,X,Q)}this.compile=function(C,X,Q=null){Q===null&&(Q=C),p=kt.get(Q),p.init(X),y.push(p),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),C!==Q&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const tt=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){const It=xt[Rt];pe(It,Q,q),tt.add(It)}else pe(xt,Q,q),tt.add(xt)}),p=y.pop(),tt},this.compileAsync=function(C,X,Q=null){const tt=this.compile(C,X,Q);return new Promise(q=>{function xt(){if(tt.forEach(function(Rt){mt.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){q(C);return}setTimeout(xt,10)}it.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let se=null;function Tn(C){se&&se(C)}function pn(){oi.stop()}function uc(){oi.start()}const oi=new Th;oi.setAnimationLoop(Tn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(C){se=C,Mt.setAnimationLoop(C),C===null?oi.stop():oi.start()},Mt.addEventListener("sessionstart",pn),Mt.addEventListener("sessionend",uc),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,X,w),p=kt.get(C,y.length),p.init(X),y.push(p),V.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),bt.setFromProjectionMatrix(V,xn,X.reversedDepth),lt=this.localClippingEnabled,K=yt.init(this.clippingPlanes,lt),g=st.get(C,b.length),g.init(),b.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){const xt=x.xr.getDepthSensingMesh();xt!==null&&jr(xt,X,-1/0,x.sortObjects)}jr(C,X,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort($,ot),ut=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,ut&&Ut.addToRenderList(g,C),this.info.render.frame++,K===!0&&yt.beginShadows();const Q=p.state.shadowsArray;Dt.render(Q,C,X),K===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){const xt=X.cameras;if(q.length>0)for(let Rt=0,It=xt.length;Rt<It;Rt++){const Pt=xt[Rt];pc(tt,q,C,Pt)}ut&&Ut.render(C);for(let Rt=0,It=xt.length;Rt<It;Rt++){const Pt=xt[Rt];fc(g,C,Pt,Pt.viewport)}}else q.length>0&&pc(tt,q,C,X),ut&&Ut.render(C),fc(g,C,X);w!==null&&P===0&&(St.updateMultisampleRenderTarget(w),St.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,X),At.resetDefaultState(),v=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&yt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function jr(C,X,Q,tt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||bt.intersectsSprite(C)){tt&&L.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Rt=Y.update(C),It=C.material;It.visible&&g.push(C,Rt,It,Q,L.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||bt.intersectsObject(C))){const Rt=Y.update(C),It=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),L.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),L.copy(Rt.boundingSphere.center)),L.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(It)){const Pt=Rt.groups;for(let zt=0,Wt=Pt.length;zt<Wt;zt++){const Gt=Pt[zt],te=It[Gt.materialIndex];te&&te.visible&&g.push(C,Rt,te,Q,L.z,Gt)}}else It.visible&&g.push(C,Rt,It,Q,L.z,null)}}const xt=C.children;for(let Rt=0,It=xt.length;Rt<It;Rt++)jr(xt[Rt],X,Q,tt)}function fc(C,X,Q,tt){const q=C.opaque,xt=C.transmissive,Rt=C.transparent;p.setupLightsView(Q),K===!0&&yt.setGlobalState(x.clippingPlanes,Q),tt&&at.viewport(R.copy(tt)),q.length>0&&zs(q,X,Q),xt.length>0&&zs(xt,X,Q),Rt.length>0&&zs(Rt,X,Q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function pc(C,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new ii(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ti:yn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const xt=p.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||R;xt.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);const It=x.getRenderTarget(),Pt=x.getActiveCubeFace(),zt=x.getActiveMipmapLevel();x.setRenderTarget(xt),x.getClearColor(U),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),ut&&Ut.render(Q);const Wt=x.toneMapping;x.toneMapping=$n;const Gt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),K===!0&&yt.setGlobalState(x.clippingPlanes,tt),zs(C,Q,tt),St.updateMultisampleRenderTarget(xt),St.updateRenderTargetMipmap(xt),it.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ce=0,be=X.length;ce<be;ce++){const _e=X[ce],de=_e.object,Bt=_e.geometry,ve=_e.material,ne=_e.group;if(ve.side===re&&de.layers.test(tt.layers)){const Xe=ve.side;ve.side=je,ve.needsUpdate=!0,mc(de,Q,tt,Bt,ve,ne),ve.side=Xe,ve.needsUpdate=!0,te=!0}}te===!0&&(St.updateMultisampleRenderTarget(xt),St.updateRenderTargetMipmap(xt))}x.setRenderTarget(It,Pt,zt),x.setClearColor(U,z),Gt!==void 0&&(tt.viewport=Gt),x.toneMapping=Wt}function zs(C,X,Q){const tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,xt=C.length;q<xt;q++){const Rt=C[q],It=Rt.object,Pt=Rt.geometry,zt=Rt.group;let Wt=Rt.material;Wt.allowOverride===!0&&tt!==null&&(Wt=tt),It.layers.test(Q.layers)&&mc(It,X,Q,Pt,Wt,zt)}}function mc(C,X,Q,tt,q,xt){C.onBeforeRender(x,X,Q,tt,q,xt),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(x,X,Q,tt,C,xt),q.transparent===!0&&q.side===re&&q.forceSinglePass===!1?(q.side=je,q.needsUpdate=!0,x.renderBufferDirect(Q,X,tt,q,C,xt),q.side=ti,q.needsUpdate=!0,x.renderBufferDirect(Q,X,tt,q,C,xt),q.side=re):x.renderBufferDirect(Q,X,tt,q,C,xt),C.onAfterRender(x,X,Q,tt,q,xt)}function Vs(C,X,Q){X.isScene!==!0&&(X=Z);const tt=mt.get(C),q=p.state.lights,xt=p.state.shadowsArray,Rt=q.state.version,It=et.getParameters(C,q.state,xt,X,Q),Pt=et.getProgramCacheKey(It);let zt=tt.programs;tt.environment=C.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(C.isMeshStandardMaterial?Xt:qt).get(C.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",ct),zt=new Map,tt.programs=zt);let Wt=zt.get(Pt);if(Wt!==void 0){if(tt.currentProgram===Wt&&tt.lightsStateVersion===Rt)return _c(C,It),Wt}else It.uniforms=et.getUniforms(C),C.onBeforeCompile(It,x),Wt=et.acquireProgram(It,Pt),zt.set(Pt,Wt),tt.uniforms=It.uniforms;const Gt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=yt.uniform),_c(C,It),tt.needsLights=qh(C),tt.lightsStateVersion=Rt,tt.needsLights&&(Gt.ambientLightColor.value=q.state.ambient,Gt.lightProbe.value=q.state.probe,Gt.directionalLights.value=q.state.directional,Gt.directionalLightShadows.value=q.state.directionalShadow,Gt.spotLights.value=q.state.spot,Gt.spotLightShadows.value=q.state.spotShadow,Gt.rectAreaLights.value=q.state.rectArea,Gt.ltc_1.value=q.state.rectAreaLTC1,Gt.ltc_2.value=q.state.rectAreaLTC2,Gt.pointLights.value=q.state.point,Gt.pointLightShadows.value=q.state.pointShadow,Gt.hemisphereLights.value=q.state.hemi,Gt.directionalShadowMap.value=q.state.directionalShadowMap,Gt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Gt.spotShadowMap.value=q.state.spotShadowMap,Gt.spotLightMatrix.value=q.state.spotLightMatrix,Gt.spotLightMap.value=q.state.spotLightMap,Gt.pointShadowMap.value=q.state.pointShadowMap,Gt.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=Wt,tt.uniformsList=null,Wt}function gc(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Ir.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function _c(C,X){const Q=mt.get(C);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function jh(C,X,Q,tt,q){X.isScene!==!0&&(X=Z),St.resetTextureUnits();const xt=X.fog,Rt=tt.isMeshStandardMaterial?X.environment:null,It=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Si,Pt=(tt.isMeshStandardMaterial?Xt:qt).get(tt.envMap||Rt),zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Wt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!Q.morphAttributes.position,te=!!Q.morphAttributes.normal,ce=!!Q.morphAttributes.color;let be=$n;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=x.toneMapping);const _e=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,de=_e!==void 0?_e.length:0,Bt=mt.get(tt),ve=p.state.lights;if(K===!0&&(lt===!0||C!==M)){const ke=C===M&&tt.id===v;yt.setState(tt,C,ke)}let ne=!1;tt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==ve.state.version||Bt.outputColorSpace!==It||q.isBatchedMesh&&Bt.batching===!1||!q.isBatchedMesh&&Bt.batching===!0||q.isBatchedMesh&&Bt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Bt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Bt.instancing===!1||!q.isInstancedMesh&&Bt.instancing===!0||q.isSkinnedMesh&&Bt.skinning===!1||!q.isSkinnedMesh&&Bt.skinning===!0||q.isInstancedMesh&&Bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Bt.instancingMorph===!1&&q.morphTexture!==null||Bt.envMap!==Pt||tt.fog===!0&&Bt.fog!==xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==yt.numPlanes||Bt.numIntersection!==yt.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Wt||Bt.morphTargets!==Gt||Bt.morphNormals!==te||Bt.morphColors!==ce||Bt.toneMapping!==be||Bt.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Bt.__version=tt.version);let Xe=Bt.currentProgram;ne===!0&&(Xe=Vs(tt,X,q));let Ci=!1,qe=!1,fs=!1;const xe=Xe.getUniforms(),Qe=Bt.uniforms;if(at.useProgram(Xe.program)&&(Ci=!0,qe=!0,fs=!0),tt.id!==v&&(v=tt.id,qe=!0),Ci||M!==C){at.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(N,"projectionMatrix",C.projectionMatrix),xe.setValue(N,"viewMatrix",C.matrixWorldInverse);const He=xe.map.cameraPosition;He!==void 0&&He.setValue(N,E.setFromMatrixPosition(C.matrixWorld)),dt.logarithmicDepthBuffer&&xe.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&xe.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,qe=!0,fs=!0)}if(q.isSkinnedMesh){xe.setOptional(N,q,"bindMatrix"),xe.setOptional(N,q,"bindMatrixInverse");const ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),xe.setValue(N,"boneTexture",ke.boneTexture,St))}q.isBatchedMesh&&(xe.setOptional(N,q,"batchingTexture"),xe.setValue(N,"batchingTexture",q._matricesTexture,St),xe.setOptional(N,q,"batchingIdTexture"),xe.setValue(N,"batchingIdTexture",q._indirectTexture,St),xe.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&xe.setValue(N,"batchingColorTexture",q._colorsTexture,St));const tn=Q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&_t.update(q,Q,Xe),(qe||Bt.receiveShadow!==q.receiveShadow)&&(Bt.receiveShadow=q.receiveShadow,xe.setValue(N,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Qe.envMap.value=Pt,Qe.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(Qe.envMapIntensity.value=X.environmentIntensity),qe&&(xe.setValue(N,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&Xh(Qe,fs),xt&&tt.fog===!0&&ft.refreshFogUniforms(Qe,xt),ft.refreshMaterialUniforms(Qe,tt,H,F,p.state.transmissionRenderTarget[C.id]),Ir.upload(N,gc(Bt),Qe,St)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ir.upload(N,gc(Bt),Qe,St),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&xe.setValue(N,"center",q.center),xe.setValue(N,"modelViewMatrix",q.modelViewMatrix),xe.setValue(N,"normalMatrix",q.normalMatrix),xe.setValue(N,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const ke=tt.uniformsGroups;for(let He=0,Xr=ke.length;He<Xr;He++){const ai=ke[He];Jt.update(ai,Xe),Jt.bind(ai,Xe)}}return Xe}function Xh(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function qh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,X,Q){const tt=mt.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=X,mt.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const Q=mt.get(C);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};const Yh=N.createFramebuffer();this.setRenderTarget=function(C,X=0,Q=0){w=C,A=X,P=Q;let tt=!0,q=null,xt=!1,Rt=!1;if(C){const Pt=mt.get(C);if(Pt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(Pt.__webglFramebuffer===void 0)St.setupRenderTarget(C);else if(Pt.__hasExternalTextures)St.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Gt=C.depthTexture;if(Pt.__boundDepthTexture!==Gt){if(Gt!==null&&mt.has(Gt)&&(C.width!==Gt.image.width||C.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(C)}}const zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Rt=!0);const Wt=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[X])?q=Wt[X][Q]:q=Wt[X],xt=!0):C.samples>0&&St.useMultisampledRTT(C)===!1?q=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[Q]:q=Wt,R.copy(C.viewport),G.copy(C.scissor),j=C.scissorTest}else R.copy(k).multiplyScalar(H).floor(),G.copy(J).multiplyScalar(H).floor(),j=rt;if(Q!==0&&(q=Yh),at.bindFramebuffer(N.FRAMEBUFFER,q)&&tt&&at.drawBuffers(C,q),at.viewport(R),at.scissor(G),at.setScissorTest(j),xt){const Pt=mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,Q)}else if(Rt){const Pt=X;for(let zt=0;zt<C.textures.length;zt++){const Wt=mt.get(C.textures[zt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+zt,Wt.__webglTexture,Q,Pt)}}else if(C!==null&&Q!==0){const Pt=mt.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,Q)}v=-1},this.readRenderTargetPixels=function(C,X,Q,tt,q,xt,Rt,It=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){at.bindFramebuffer(N.FRAMEBUFFER,Pt);try{const zt=C.textures[It],Wt=zt.format,Gt=zt.type;if(!dt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-tt&&Q>=0&&Q<=C.height-q&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+It),N.readPixels(X,Q,tt,q,Ot.convert(Wt),Ot.convert(Gt),xt))}finally{const zt=w!==null?mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,X,Q,tt,q,xt,Rt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(X>=0&&X<=C.width-tt&&Q>=0&&Q<=C.height-q){at.bindFramebuffer(N.FRAMEBUFFER,Pt);const zt=C.textures[It],Wt=zt.format,Gt=zt.type;if(!dt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.bufferData(N.PIXEL_PACK_BUFFER,xt.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+It),N.readPixels(X,Q,tt,q,Ot.convert(Wt),Ot.convert(Gt),0);const ce=w!==null?mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(N.FRAMEBUFFER,ce);const be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $d(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xt),N.deleteBuffer(te),N.deleteSync(be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,Q=0){const tt=Math.pow(2,-Q),q=Math.floor(C.image.width*tt),xt=Math.floor(C.image.height*tt),Rt=X!==null?X.x:0,It=X!==null?X.y:0;St.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Rt,It,q,xt),at.unbindTexture()};const Kh=N.createFramebuffer(),Jh=N.createFramebuffer();this.copyTextureToTexture=function(C,X,Q=null,tt=null,q=0,xt=null){xt===null&&(q!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=q,q=0):xt=0);let Rt,It,Pt,zt,Wt,Gt,te,ce,be;const _e=C.isCompressedTexture?C.mipmaps[xt]:C.image;if(Q!==null)Rt=Q.max.x-Q.min.x,It=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,Wt=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{const tn=Math.pow(2,-q);Rt=Math.floor(_e.width*tn),It=Math.floor(_e.height*tn),C.isDataArrayTexture?Pt=_e.depth:C.isData3DTexture?Pt=Math.floor(_e.depth*tn):Pt=1,zt=0,Wt=0,Gt=0}tt!==null?(te=tt.x,ce=tt.y,be=tt.z):(te=0,ce=0,be=0);const de=Ot.convert(X.format),Bt=Ot.convert(X.type);let ve;X.isData3DTexture?(St.setTexture3D(X,0),ve=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(St.setTexture2DArray(X,0),ve=N.TEXTURE_2D_ARRAY):(St.setTexture2D(X,0),ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const ne=N.getParameter(N.UNPACK_ROW_LENGTH),Xe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ci=N.getParameter(N.UNPACK_SKIP_PIXELS),qe=N.getParameter(N.UNPACK_SKIP_ROWS),fs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_e.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_e.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);const xe=C.isDataArrayTexture||C.isData3DTexture,Qe=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const tn=mt.get(C),ke=mt.get(X),He=mt.get(tn.__renderTarget),Xr=mt.get(ke.__renderTarget);at.bindFramebuffer(N.READ_FRAMEBUFFER,He.__webglFramebuffer),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let ai=0;ai<Pt;ai++)xe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,q,Gt+ai),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(X).__webglTexture,xt,be+ai)),N.blitFramebuffer(zt,Wt,Rt,It,te,ce,Rt,It,N.DEPTH_BUFFER_BIT,N.NEAREST);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||mt.has(C)){const tn=mt.get(C),ke=mt.get(X);at.bindFramebuffer(N.READ_FRAMEBUFFER,Kh),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jh);for(let He=0;He<Pt;He++)xe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,tn.__webglTexture,q,Gt+He):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,tn.__webglTexture,q),Qe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,xt,be+He):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ke.__webglTexture,xt),q!==0?N.blitFramebuffer(zt,Wt,Rt,It,te,ce,Rt,It,N.COLOR_BUFFER_BIT,N.NEAREST):Qe?N.copyTexSubImage3D(ve,xt,te,ce,be+He,zt,Wt,Rt,It):N.copyTexSubImage2D(ve,xt,te,ce,zt,Wt,Rt,It);at.bindFramebuffer(N.READ_FRAMEBUFFER,null),at.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qe?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(ve,xt,te,ce,be,Rt,It,Pt,de,Bt,_e.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(ve,xt,te,ce,be,Rt,It,Pt,de,_e.data):N.texSubImage3D(ve,xt,te,ce,be,Rt,It,Pt,de,Bt,_e):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xt,te,ce,Rt,It,de,Bt,_e.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xt,te,ce,_e.width,_e.height,de,_e.data):N.texSubImage2D(N.TEXTURE_2D,xt,te,ce,Rt,It,de,Bt,_e);N.pixelStorei(N.UNPACK_ROW_LENGTH,ne),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ci),N.pixelStorei(N.UNPACK_SKIP_ROWS,qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,fs),xt===0&&X.generateMipmaps&&N.generateMipmap(ve),at.unbindTexture()},this.copyTextureToTexture3D=function(C,X,Q=null,tt=null,q=0){return Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,Q,tt,q)},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&St.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?St.setTextureCube(C,0):C.isData3DTexture?St.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?St.setTexture2DArray(C,0):St.setTexture2D(C,0),at.unbindTexture()},this.resetState=function(){A=0,P=0,w=null,at.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const bs=new O;function nn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;bs.copy(t),bs[i]=0,bs.normalize();const c=.5*o/(o+a),h=1-bs.angleTo(n)/l;return Math.sign(bs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class fn extends ri{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new O,c=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,_=new O,g=.5/o;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[b+0]=nn(_,c,"z","y",r,i),u[b+1]=1-nn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[b+0]=1-nn(_,c,"z","y",r,i),u[b+1]=1-nn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[b+0]=1-nn(_,c,"x","z",r,t),u[b+1]=nn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[b+0]=1-nn(_,c,"x","z",r,t),u[b+1]=1-nn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[b+0]=1-nn(_,c,"x","y",r,t),u[b+1]=1-nn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[b+0]=nn(_,c,"x","y",r,t),u[b+1]=1-nn(_,c,"y","x",r,e);break}}static fromJSON(t){return new fn(t.width,t.height,t.depth,t.segments,t.radius)}}const We=[-18,-6,6,18],Ra={x:0,z:-23},Dh={x:0,z:23.6},Qi=5,cc=3,Uh=()=>[-1,1].flatMap(n=>We.map(t=>({x:n*10.35,z:t}))),Ze=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function Le(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function og(n,t){const e=[...n];for(let i=e.length-1;i>0;i--){const s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}function ag(n,t,e,i=-1){const s=Le(1301+n*31+t*71);return{seals:og(Uh().map((r,o)=>o),s).slice(0,Qi),ghosts:i>=0?[i]:Array.from({length:3},(r,o)=>(n*9+(t-1)*3+o)%e)}}function Nh(n,t,e,i){const s=n-Math.max(i.minX,Math.min(n,i.maxX)),r=t-Math.max(i.minZ,Math.min(t,i.maxZ));return s*s+r*r<e*e}function kh(n,t,e){let i=0,s=1;for(const[r,o,a,l]of[[n.x,t.x,e.minX,e.maxX],[n.z,t.z,e.minZ,e.maxZ]]){const c=o-r;if(Math.abs(c)<1e-8){if(r<a||r>l)return!1}else{let h=(a-r)/c,d=(l-r)/c;if(h>d&&([h,d]=[d,h]),i=Math.max(i,h),s=Math.min(s,d),i>s)return!1}}return!0}function cg(){const n=[],t=[],e=r=>(n.push(r),t.push([]),n.length-1),i=(r,o)=>{t[r].push(o),t[o].push(r)};let s=e(Ra);for(const r of We){const o=e({x:0,z:r});i(s,o),s=o;for(const a of[-1,1]){const l=e({x:a*3.6,z:r});i(o,l);const c=e({x:a*7.2,z:r});i(l,c);const h=e({x:a*10.2,z:r});i(c,h)}}return i(s,e(Dh)),{nodes:n,links:t}}function lg(n,t,e,i){if(i(n,t))return t;const s=d=>{let f=-1,u=1/0;return e.nodes.forEach((m,_)=>{const g=Ze(d,m);g<u&&i(d,m)&&(u=g,f=_)}),f},r=s(n),o=s(t);if(r<0||o<0)return n;const a=e.nodes.map(()=>1/0),l=e.nodes.map(()=>-1),c=new Set;a[r]=0;for(let d=0;d<e.nodes.length;d++){let f=-1;for(let u=0;u<a.length;u++)!c.has(u)&&(f<0||a[u]<a[f])&&(f=u);if(f<0||!Number.isFinite(a[f])||f===o)break;c.add(f);for(const u of e.links[f]){const m=a[f]+Ze(e.nodes[f],e.nodes[u]);m<a[u]&&(a[u]=m,l[u]=f)}}if(r===o)return e.nodes[r];let h=o;for(;l[h]>=0&&l[h]!==r;)h=l[h];return l[h]<0?e.nodes[r]:e.nodes[h]}function _n(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new Vn(i);return s.colorSpace=ue,s.anisotropy=4,s}function hg(n){const t=["NỘI QUY THƯ VIỆN","AN TOÀN ĐIỆN","LỊCH TRỰC TẦNG","SƠ ĐỒ THOÁT HIỂM"],e=["#38554c","#70413a","#3e5260","#796242"];return _n(256,384,(i,s,r)=>{i.fillStyle="#b7a98a",i.fillRect(0,0,s,r),i.fillStyle=e[n],i.fillRect(12,12,s-24,74),i.fillStyle="#e5d6b2",i.font="bold 15px Georgia",i.textAlign="center",i.fillText("TRƯỜNG • KHU A",s/2,35),i.font="bold 16px Arial",i.fillText(t[n],s/2,62,228),i.strokeStyle=e[n],i.lineWidth=3,i.strokeRect(15,96,s-30,229),n===3?(i.lineWidth=8,i.strokeRect(45,123,165,115),i.clearRect(65,149,52,36),i.fillStyle="#b7a98a",i.fillRect(65,149,52,36),i.strokeStyle="#426354",i.lineWidth=5,i.beginPath(),i.moveTo(84,167),i.lineTo(145,167),i.lineTo(145,218),i.stroke(),i.fillStyle="#426354",i.beginPath(),i.moveTo(134,209),i.lineTo(156,209),i.lineTo(145,228),i.fill()):(i.fillStyle=e[n],i.beginPath(),i.arc(128,165,42,0,Math.PI*2),i.fill(),i.strokeStyle="#d8c9a6",i.lineWidth=4,n===0&&(i.strokeRect(104,141,48,48),i.beginPath(),i.moveTo(128,142),i.lineTo(128,189),i.stroke()),n===1&&(i.beginPath(),i.moveTo(133,133),i.lineTo(112,169),i.lineTo(130,169),i.lineTo(121,198),i.lineTo(147,158),i.lineTo(129,158),i.stroke()),n===2&&(i.beginPath(),i.arc(128,165,26,0,Math.PI*2),i.moveTo(128,145),i.lineTo(128,165),i.lineTo(143,173),i.stroke())),i.fillStyle="#554c3c",i.textAlign="left";for(let a=0;a<6;a++)i.fillRect(31,257+a*10,9,3),i.globalAlpha=.65,i.fillRect(48,257+a*10,145-(a*29+n*13)%45,3),i.globalAlpha=1;i.font="11px Arial",i.textAlign="center",i.fillText("THÔNG BÁO  /  0"+(n+1),128,351);const o=Le(211+n);for(let a=0;a<4800;a++)i.fillStyle=o()>.5?"rgba(50,39,27,.06)":"rgba(255,239,204,.10)",i.fillRect(o()*s,o()*r,1+o()*2,1)})}function dg(){return _n(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,63);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function ug(){return _n(256,256,n=>{const t=Le(1224);for(let e=0;e<100;e++){const i=40+t()*176,s=40+t()*176,r=5+t()*27,o=n.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,"rgba(40,34,26,.12)"),o.addColorStop(1,"rgba(40,34,26,0)"),n.fillStyle=o,n.fillRect(i-r,s-r,r*2,r*2)}n.strokeStyle="rgba(36,30,24,.18)",n.lineWidth=1;for(let e=0;e<60;e++){const i=40+t()*176,s=40+t()*176;n.beginPath(),n.moveTo(i,s),n.lineTo(i+5+t()*16,s+1+t()*5),n.stroke()}})}function fg(){return _n(256,256,n=>{const t=Le(92);function e(i,s,r,o,a){n.beginPath(),n.moveTo(i,s);for(let l=0;l<5;l++)r+=(t()-.5)*.7,i+=Math.cos(r)*o/5,s+=Math.sin(r)*o/5,n.lineTo(i,s),a>0&&l===2&&(n.stroke(),e(i,s,r+(t()>.5?1:-1)*.8,o*.45,a-1),n.beginPath(),n.moveTo(i,s));n.stroke()}n.lineWidth=1.5,n.strokeStyle="rgba(52,43,35,.66)",e(120,12,1.5,210,3)})}function pg(){const n=_n(128,256,(t,e,i)=>{t.fillStyle="#eee9df",t.fillRect(0,0,e,i);const s=Le(77);for(let r=0;r<180;r++){const o=s()*e;t.strokeStyle="rgba(72,55,38,"+(.025+s()*.09)+")",t.lineWidth=.5+s(),t.beginPath(),t.moveTo(o,0),t.bezierCurveTo(o-9+s()*18,i*.35,o-8+s()*16,i*.7,o,i),t.stroke()}});return n.wrapS=n.wrapT=an,n}function mg(n){const t=n.block.bind(n),e=n.group,i=k=>(n.resources.push(k),k),s=(k,J,rt,bt)=>{const K=new ee(k,J);return K.position.set(...rt),K.rotation.set(...bt),e.add(K),K},r=i(pg());for(const k of["dark"])n.mats[k].map=r,n.mats[k].bumpMap=r,n.mats[k].bumpScale=.018;n.mats.metal.roughness=.48,n.mats.glass.roughness=.55;const o=Array.from({length:4},(k,J)=>i(new Me({map:i(hg(J)),roughness:.94,side:re}))),a=i(new me(.78,.91)),l=i(new me(.75,.72)),c=i(new zn({map:i(fg()),transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:re})),h=i(_n(384,512,(k,J,rt)=>{const bt=Le(741+n.floor);for(let K=0;K<15;K++){const lt=65+bt()*(J-130),V=98+bt()*210,E=14+bt()*52,L=25+bt()*68,Z=k.createRadialGradient(lt,V,1,lt,V,Math.max(E,L)),ut=K%3===0?"74,22,28":K%3===1?"90,30,34":"57,24,29";if(Z.addColorStop(0,"rgba("+ut+","+(.39+bt()*.24)+")"),Z.addColorStop(.5,"rgba("+ut+","+(.2+bt()*.13)+")"),Z.addColorStop(1,"rgba("+ut+",0)"),k.fillStyle=Z,k.beginPath(),k.ellipse(lt,V,E,L,bt()*.8,0,Math.PI*2),k.fill(),K%3===0)for(let ht=0;ht<2+Math.floor(bt()*3);ht++){const N=lt+(bt()-.5)*E,nt=V+L*.48,it=25+bt()*105;k.fillStyle="rgba("+ut+","+(.21+bt()*.17)+")",k.beginPath(),k.moveTo(N-2,nt),k.quadraticCurveTo(N-3,nt+it*.6,N,nt+it),k.quadraticCurveTo(N+3,nt+it*.58,N+2,nt),k.fill()}}})),d=i(new Me({map:h,transparent:!0,opacity:.7,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:re})),f=i(new me(.82,1.04)),u=i(new me(1.25,.86)),m=i(new me(1,1)),_=i(new Me({map:i(ug()),transparent:!0,opacity:.82,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:re})),g=Le(833+n.floor);for(const k of[-1,1]){t(k*2.52,3.5,0,.055,.055,48,"metal",!1,!1),t(k*2.41,3.52,0,.032,.032,48,"dark",!1,!1);for(let J=-23;J<=23;J+=2)t(k*2.49,3.53,J,.24,.07,.07,"trim",!1,!1),t(k*2.86,.13,J,.06,.1,.075,"trim",!1,!1);for(let J=-23;J<=23;J+=1)We.some(bt=>Math.abs(J-bt)<1.45)||(t(k*2.905,.49,J,.04,.78,.025,"trim",!1,!1),t(k*2.89,.16,J,.07,.07,.96,"dark",!1,!1));We.forEach((J,rt)=>{s(a,o[(rt+n.floor+(k>0?1:0))%4],[k*2.765,1.88,J+3.5],[0,k>0?-Math.PI/2:Math.PI/2,0]),s(l,c,[k*2.935,2.98,J-2.12],[0,k>0?-Math.PI/2:Math.PI/2,0]),s(m,_,[k*(1.2+g()*.9),.012,J+1.8],[-Math.PI/2,0,g()*Math.PI]).scale.set(1.1,2.2,1),(rt+n.floor+(k>0?0:1))%2===0&&s(f,d,[k*12.925,1.24,J+(rt%2?1:-1)*1.72],[0,k>0?-Math.PI/2:Math.PI/2,0]).scale.set(.73,.76,1)})}for(let k=0;k<4;k++){const J=-19+k*11.4;s(u,d,[(k%2*2-1)*.82,.014,J],[-Math.PI/2,0,k*1.93%Math.PI]).scale.set(.82,.65,1)}for(let k=-22;k<=22;k+=4){t(0,3.62,k+1.72,5.85,.1,.11,"panel",!1,!1),t(0,3.42,k,.83,.025,.055,"metal",!1,!1);for(const J of[-.52,.52])t(J,3.44,k,.055,.04,1.31,"trim",!1,!1)}const p=i(new Me({map:i(_n(384,96,(k,J,rt)=>{k.fillStyle="#293b35",k.fillRect(0,0,J,rt),k.strokeStyle="#bca578",k.lineWidth=4,k.strokeRect(5,5,J-10,rt-10),k.fillStyle="#e5d4ad",k.font="bold 37px Georgia",k.textAlign="center",k.textBaseline="middle",k.fillText("KHU A  ·  TẦNG 0"+n.floor,J/2,rt/2,350)})),roughness:.8,side:re}));t(0,3.12,-15.5,2.07,.53,.12,"metal",!1,!1);for(const k of[-.77,.77])t(k,3.44,-15.5,.025,.33,.025,"metal",!1,!1);const b=i(new me(1.96,.45));s(b,p,[0,3.12,-15.57],[0,Math.PI,0]),s(b,p,[0,3.12,-15.43],[0,0,0]);const y=Array.from({length:3},(k,J)=>i(new Me({map:i(_n(512,160,(rt,bt,K)=>{rt.fillStyle="#29483d",rt.fillRect(0,0,bt,K);const lt=Le(420+J);for(let E=0;E<3800;E++)rt.fillStyle=lt()>.5?"rgba(208,218,188,.045)":"rgba(8,23,19,.07)",rt.fillRect(lt()*bt,lt()*K,1+lt()*4,1+lt()*2);rt.strokeStyle="#bec9a9",rt.fillStyle="#c6ceb3",rt.lineWidth=2,rt.globalAlpha=.86,rt.font="italic 24px Georgia",rt.fillText(["Hình học  /  Bài 04","Vật lý  /  Bài 07","Lịch sử  /  Bài 12"][J],22,35),rt.beginPath(),rt.moveTo(20,44),rt.lineTo(290,44),rt.stroke(),rt.font="italic 20px Georgia",[["a² + b² = c²","S = ½ · a · h"],["v = s / t","F = m · a"],["1945 — 1954","Ghi chú: đọc bài 12"]][J].forEach((E,L)=>rt.fillText(E,24,77+L*33)),rt.beginPath(),rt.moveTo(356,125),rt.lineTo(471,125),rt.lineTo(403,54),rt.closePath(),rt.stroke(),rt.font="italic 15px Georgia",rt.fillText("A",397,51),rt.fillText("B",343,140),rt.fillText("C",471,140),rt.globalAlpha=1})),roughness:.98,side:re}))),x=i(new me(3.52,.96)),T=i(new Me({map:i(_n(128,128,k=>{k.fillStyle="#53483a",k.beginPath(),k.arc(64,64,62,0,Math.PI*2),k.fill(),k.fillStyle="#d2c6a4",k.beginPath(),k.arc(64,64,55,0,Math.PI*2),k.fill(),k.strokeStyle="#39372e",k.lineWidth=3;for(let J=0;J<12;J++){const rt=J*Math.PI/6;k.beginPath(),k.moveTo(64+43*Math.sin(rt),64-43*Math.cos(rt)),k.lineTo(64+49*Math.sin(rt),64-49*Math.cos(rt)),k.stroke()}k.lineWidth=4,k.beginPath(),k.moveTo(64,64),k.lineTo(42,45),k.moveTo(64,64),k.lineTo(35,78),k.stroke(),k.fillStyle="#79372e",k.beginPath(),k.arc(64,64,4,0,Math.PI*2),k.fill()})),transparent:!0,roughness:.65,side:re})),A=i(new me(.56,.56));for(const k of[-1,1])We.forEach((J,rt)=>{if((rt+(k>0?0:2)+n.floor-1)%4===0){const K=[0,k>0?-Math.PI/2:Math.PI/2,0];s(x,y[(rt+n.floor)%3],[k*12.625,2.12,J],K),s(A,T,[k*12.74,3.08,J+2.9],K),t(k*12.57,1.48,J,.38,.075,3.94,"wood"),t(k*11.45,.79,J,.75,.13,1.72,"wood",!0);for(const lt of[-.27,.27])for(const V of[-.7,.7])t(k*11.45+lt,.38,J+V,.065,.74,.065,"metal");t(k*11.45,.88,J+.35,.37,.07,.47,"red"),t(k*11.45,.92,J+.35,.33,.025,.43,"paper")}});const P=i(_n(256,256,(k,J,rt)=>{const bt=Le(340);for(let K=0;K<130;K++){const lt=bt()*J,V=bt()*rt,E=5+bt()*28;k.strokeStyle="rgba(190,218,222,"+(.12+bt()*.34)+")",k.lineWidth=.5+bt()*1.2;for(const L of[-rt,0,rt])k.beginPath(),k.moveTo(lt,V+L),k.lineTo(lt-2,V+E+L),k.stroke()}for(let K=0;K<55;K++){const lt=bt()*J,V=bt()*rt,E=.8+bt()*2;k.fillStyle="rgba(197,219,225,.24)",k.beginPath(),k.ellipse(lt,V,E*.65,E,0,0,Math.PI*2),k.fill()}}));P.wrapS=P.wrapT=an,n.rainMap=P;const w=i(new me(2.18,1.82)),v=i(new zn({map:P,transparent:!0,opacity:.48,depthWrite:!1,side:re})),M=new Mn(w,v,We.length*2*3),R=new he;let G=0;for(const k of[-1,1])for(const J of We)for(let rt=-1;rt<=1;rt++)R.position.set(k*12.852,2.22,J+rt*2.65),R.rotation.set(0,k>0?-Math.PI/2:Math.PI/2,0),R.updateMatrix(),M.setMatrixAt(G++,R.matrix);M.instanceMatrix.needsUpdate=!0,e.add(M);const j=i(new wn({uniforms:{time:{value:0}},transparent:!0,depthWrite:!1,depthTest:!0,blending:Ur,side:re,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
      varying vec2 vUv;uniform float time;
      void main(){
        float across=abs(vUv.x-.5)*2.0;
        float edge=pow(max(0.0,1.0-across),2.2);
        float height=pow(max(0.0,sin(vUv.y*3.14159265)),.72);
        float haze=.88+.12*sin(time*.65+vUv.y*7.0);
        float alpha=edge*height*.075*haze;
        gl_FragColor=vec4(vec3(.43,.62,.67)*alpha,alpha);
      }
    `})),U=i(new me(.94,2.62));n.lightShafts=[];for(let k=-20;k<=20;k+=8)for(const J of[0,Math.PI/2]){const rt=new ee(U,j);rt.position.set(0,2.13,k),rt.rotation.y=J,rt.visible=!1,n.lightShafts.push(rt),e.add(rt)}n.shaftMaterial=j;const z=i(dg()),I=i(new me(2.8,2.6)),F=i(new zn({map:z,color:10671065,transparent:!0,opacity:.13,blending:Ur,depthWrite:!1,side:re}));for(let k=-22;k<=22;k+=4)s(I,F,[0,3.46,k],[Math.PI/2,0,0]);const H=i(new ge),$=[];for(let k=0;k<340;k++)$.push((g()-.5)*5.1,.3+g()*3.1,(g()-.5)*47);H.setAttribute("position",new Vt($,3));const ot=i(new Yi({color:13031893,map:z,size:.018,transparent:!0,opacity:.35,depthWrite:!1,sizeAttenuation:!0}));n.dust=new Pr(H,ot),e.add(n.dust)}const gg=new URL(""+new URL("floor-diff-DKCgBnA_.jpg",import.meta.url).href,import.meta.url).href,_g=new URL(""+new URL("floor-nor_gl-CiDczAO5.jpg",import.meta.url).href,import.meta.url).href,vg=new URL(""+new URL("floor-rough-I7qReAP_.jpg",import.meta.url).href,import.meta.url).href,xg=new URL(""+new URL("wall-diff-qAJA_YIc.jpg",import.meta.url).href,import.meta.url).href,Mg=new URL(""+new URL("wall-nor_gl-C2V0SZ9c.jpg",import.meta.url).href,import.meta.url).href,yg=new URL(""+new URL("wall-rough-CeifQS7b.jpg",import.meta.url).href,import.meta.url).href,bg=new URL(""+new URL("wood-diff-CPC0paOh.jpg",import.meta.url).href,import.meta.url).href,wg=new URL(""+new URL("wood-nor_gl-B5_iXAKC.jpg",import.meta.url).href,import.meta.url).href,Sg=new URL(""+new URL("wood-rough-CTW5L4Ps.jpg",import.meta.url).href,import.meta.url).href;let vr;function Oh(){if(vr)return vr;const n=new vf,t=(i,s=!1,r=[1,1])=>{const o=n.load(i);return o.wrapS=o.wrapT=an,o.repeat.set(...r),o.anisotropy=4,s&&(o.colorSpace=ue),o},e=(i,s,r,o)=>({map:t(i,!0,o),normalMap:t(s,!1,o),roughnessMap:t(r,!1,o)});return vr={floor:e(gg,_g,vg,[13.2,26.2]),wall:e(xg,Mg,yg,[1,1]),wood:e(bg,wg,Sg,[1,1])},vr}function Pl(n,t=!1){n.onBeforeCompile=e=>{const i=t?`
      vec3 dims = vec3(1.0);
      vec3 p = position;
      #ifdef USE_INSTANCING
        dims = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        p = (instanceMatrix * vec4(position,1.0)).xyz;
      #endif
      vec3 n = abs(normal);
      vec2 surfaceUV;
      if(n.x > 0.5) {
        surfaceUV = dims.y > dims.z ? vec2(p.z,p.y) : vec2(p.y,p.z);
      } else if(n.y > 0.5) {
        surfaceUV = dims.x > dims.z ? vec2(p.z,p.x) : vec2(p.x,p.z);
      } else {
        surfaceUV = dims.x > dims.y ? vec2(p.y,p.x) : vec2(p.x,p.y);
      }
      surfaceUV *= vec2(1.25,0.36);
    `:`
      vec3 p = position;
      #ifdef USE_INSTANCING
        p = (instanceMatrix * vec4(position,1.0)).xyz;
      #endif
      vec3 n = abs(normal);
      vec2 surfaceUV = n.x > 0.5 ? p.zy : (n.y > 0.5 ? p.xz : p.xy);
      surfaceUV *= 0.4;
    `;e.vertexShader=e.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      ${i}
      #ifdef USE_MAP
        vMapUv = surfaceUV;
      #endif
      #ifdef USE_NORMALMAP
        vNormalMapUv = surfaceUV;
      #endif
      #ifdef USE_ROUGHNESSMAP
        vRoughnessMapUv = surfaceUV;
      #endif
    `)},n.customProgramCacheKey=()=>t?"projected-wood":"projected-plaster"}function Eg(n){n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`
      #include <uv_vertex>
      vec3 p = position;
      #ifdef USE_INSTANCING
        p = (instanceMatrix * vec4(position,1.0)).xyz;
      #endif
      #ifdef USE_MAP
        vMapUv = vec2((p.z + 26.0) / 52.0, (p.y - 1.28) / 1.88);
        if(p.x < 0.0) vMapUv.x = 1.0 - vMapUv.x;
        #ifdef USE_EMISSIVEMAP
          vEmissiveMapUv = vMapUv;
        #endif
      #endif
    `)},n.customProgramCacheKey=()=>"panoramic-windows"}function Tg(n){const t=U=>(n.resources.push(U),U);n.roomAnchors=[],n.roomLights=[];for(let U=0;U<2;U++)n.roomLights.push(n.point(0,3.28,0,14017499,0,7));const e={ivory:[14076072,.58,0],brass:[10453072,.39,.58],enamel:[6585206,.42,.28],linen:[10135970,.94,0],velvet:[7351088,.97,0],vessel:[5405826,.22,.24],paint:[9921370,.75,0]};for(const[U,[z,I,F]]of Object.entries(e))n.mats[U]=t(new Me({color:z,roughness:I,metalness:F}));const i={round:t(new Ve(1,1,1,16)),ball:t(new Gs(1,14,10)),ring:t(new si(1,.085,8,24)),flask:t(new nc([new pt(.05,0),new pt(.085,.025),new pt(.078,.105),new pt(.03,.2),new pt(.028,.28),new pt(.039,.29)],14))},s=new Map,r=new he,o=new O(0,1,0);function a(U,z,I,F,H,$,ot,k,J){const rt=U+"_"+z;s.has(rt)||s.set(rt,[]),r.position.set(I,F,H),r.scale.set($,ot,k),r.quaternion.identity(),J?.isQuaternion?r.quaternion.copy(J):J&&r.rotation.set(...J),r.updateMatrix(),s.get(rt).push(r.matrix.clone())}function l(U,z,I,F){const H=new O(...z),$=new O(...I),ot=$.clone().sub(H),k=ot.length(),J=new ni().setFromUnitVectors(o,ot.normalize());H.addScaledVector(ot,k*.5),a("round",U,H.x,H.y,H.z,F,k,F,J)}const c=(U,z,I,F,H,$,ot,k,J,rt=!1)=>n.block(U*I,F,z+H,$,ot,k,J,rt);function h(U,z){const I=document.createElement("canvas");I.width=512,I.height=256;const F=I.getContext("2d");if(F.fillStyle="#b6aa8c",F.fillRect(0,0,512,256),F.fillStyle="#334c45",F.fillRect(12,12,488,48),F.fillStyle="#e3d5b0",F.font="bold 25px Georgia",F.textAlign="center",F.fillText(U,256,45,460),F.strokeStyle="#6c6551",F.lineWidth=3,F.strokeRect(13,68,486,175),F.fillStyle="#536657",F.strokeStyle="#536657",F.lineWidth=4,z===1||z===6){for(let $=0;$<5;$++)F.beginPath(),F.moveTo(44,101+$*23),F.lineTo(460,101+$*23),F.stroke();for(let $=0;$<8;$++){const ot=66+$*52,k=101+$*3%5*11.5;F.beginPath(),F.ellipse(ot,k,11,7,-.3,0,Math.PI*2),F.fill(),F.fillRect(ot+8,k-31,3,32)}}else if(z===2){const $=["#97584a","#b38a54","#71846a","#537c82","#625c79","#916474"];for(let ot=0;ot<6;ot++){const k=ot*Math.PI/3;F.fillStyle=$[ot],F.beginPath(),F.moveTo(256,155),F.arc(256,155,74,k,k+Math.PI/3),F.closePath(),F.fill()}}else if(z===4)for(let $=0;$<3;$++){const ot=85+$*170;F.beginPath(),F.arc(ot,155,38,0,Math.PI*2),F.stroke();for(let k=0;k<3;k++)F.beginPath(),F.ellipse(ot,155,51,15,k*Math.PI/3,0,Math.PI*2),F.stroke()}else for(let $=0;$<4;$++){const ot=47+$*110;F.strokeRect(ot,96,78,100);for(let k=0;k<4;k++)F.fillRect(ot+9,110+k*19,45+k%2*15,3)}const H=t(new Vn(I));return H.colorSpace=ue,t(new Me({map:H,roughness:.9,side:re}))}const d=["SƠ ĐỒ LỚP HỌC","NHẠC LÝ","MỸ THUẬT","HƯỚNG DẪN Y TẾ","THÍ NGHIỆM","DANH MỤC SÁCH","CHƯƠNG TRÌNH BIỂU DIỄN","PHÒNG MÁY","MỤC LỤC HỒ SƠ"].map((U,z)=>h(U,z)),f=t(new me(2.2,1.15)),u=d.map(()=>[]),m=new he,_=Oh();function g(U,z,I,F){const H={};for(const $ of["map","normalMap","roughnessMap"])H[$]=t(U[$].clone()),H[$].repeat.set(...z);return t(new Me({...H,color:I,roughness:F,normalScale:new pt(.42,.42)}))}const p=g(_.wood,[6.3,7.5],new jt().setRGB(2.1,1.9,1.7),.8),b=g(_.floor,[4.85,5.65],14541272,.9),y=g(_.wall,[4.85,5.65],new jt().setRGB(1.35,1.55,1.5),.65),x=[p,b,y],T=x.map(()=>[]),A=t(new me(9.7,11.3));function P(U,z){const I=(F,H,$,ot,k,J,rt,bt=!1)=>c(U,z,F,H,$,ot,k,J,rt,bt);I(12.13,1.08,2.65,.75,2.15,2.55,"wood",!0),I(11.71,1.61,2.65,.08,.78,2.3,"dark"),I(11.5,.93,2.65,.56,.15,2.55,"wood"),I(11.49,1.04,2.65,.48,.08,2.37,"ivory");for(let F=0;F<28;F++){const H=1.51+F*.0845;I(11.49,1.089,H,.46,.014,.007,"dark"),![2,6].includes(F%7)&&F<27&&I(11.62,1.12,H+.04,.24,.045,.043,"ink")}I(11.63,1.36,2.65,.22,.06,1.12,"wood");for(let F=-1;F<=1;F++)I(11.57,.14,2.65+F*.19,.25,.045,.07,"brass");I(10.82,.52,2.65,.53,.14,1.34,"linen",!0);for(const F of[2.15,3.15])for(const H of[10.63,11.01])I(H,.26,F,.065,.49,.065,"wood")}function w(U,z){for(const I of[-3.2,3.2]){const F=U*8.5,H=z+I;l("wood",[F-.46,0,H-.42],[F,2.23,H],.044),l("wood",[F+.46,0,H+.42],[F,2.23,H],.044),l("wood",[F+U*.64,0,H],[F,1.93,H],.045),c(U,z,8.5,1.43,I,.13,1.12,.93,"paper"),c(U,z,8.5,.86,I,.34,.085,1.12,"wood"),c(U,z,8.42,1.55,I,.04,.38,.63,"paint"),c(U,z,8.4,1.38,I-.17,.045,.21,.32,"panel"),c(U,z,8.39,1.28,I+.15,.045,.13,.35,"enamel"),c(U,z,8.5,.06,I,.85,.1,.82,"wood",!0),c(U,z,11.7,.85,I,.85,.13,1.5,"wood",!0);for(let $=0;$<3;$++)a("round","ivory",U*11.7,1.01,z+I+($-1)*.39,.12,.22,.12),l("wood",[U*11.7,1.02,z+I+($-1)*.39],[U*11.73,1.48,z+I+($-1)*.39],.015)}}function v(U,z){for(const I of[-3.15,3.15]){const F=(H,$,ot,k,J,rt,bt,K=!1)=>c(U,z,H,$,I+ot,k,J,rt,bt,K);F(8.8,.48,0,2.28,.14,1.02,"enamel",!0),F(8.8,.61,0,2.12,.16,.94,"ivory"),F(8.65,.73,0,1.68,.09,.91,"linen"),a("ball","ivory",U*9.55,.77,z+I,.23,.105,.39);for(const H of[7.78,9.82])for(const $ of[-.38,.38])F(H,.25,$,.065,.48,.065,"brass"),a("ball","ink",U*H,.09,z+I+$,.095,.085,.065);for(const H of[7.68,9.92]){F(H,.77,0,.065,.065,1.02,"brass");for(const $ of[-.44,.44])F(H,.66,$,.06,.5,.06,"brass")}F(11.7,.82,0,.75,.15,1.1,"enamel",!0),F(11.7,.4,0,.6,.7,.93,"ivory"),F(11.29,.59,0,.055,.075,.34,"brass"),F(11.7,1.02,0,.34,.23,.43,"ivory")}}function M(U,z){const I=U*11.5,F=z-3.45;a("round","wood",I,.08,F,.41,.16,.41),a("round","brass",I,.55,F,.065,.91,.065),a("ball","enamel",I,1.24,F,.34,.34,.34),a("ring","brass",I,1.24,F,.39,.39,.39,[0,0,.43]),a("ring","brass",I,1.24,F,.345,.345,.345,[Math.PI/2,0,0]),c(U,z,11.5,.1,-3.45,.9,.18,.9,"wood",!0)}function R(U,z){const I=(J,rt,bt,K,lt,V,E,L=!1)=>c(U,z,J,rt,bt,K,lt,V,E,L);I(11.85,.2,0,2.05,.4,9.3,"wood",!0),I(10.68,.09,0,.48,.18,4.3,"wood"),I(12.48,1.95,0,.14,2.8,8.8,"dark");const F=document.createElement("canvas");F.width=512,F.height=256;const H=F.getContext("2d"),$=H.createLinearGradient(0,0,0,256);$.addColorStop(0,"#273d4a"),$.addColorStop(1,"#78918a"),H.fillStyle=$,H.fillRect(0,0,512,256),H.fillStyle="#d5c7a1",H.beginPath(),H.arc(360,55,29,0,Math.PI*2),H.fill(),H.fillStyle="#273b40";for(let J=0;J<12;J++)H.fillRect(J*47,140+Math.sin(J*2.3)*23,45,116);H.fillStyle="#b1a27c";for(let J=0;J<20;J++)H.fillRect(9+J*26,182+Math.sin(J)*8,4,8);const ot=t(new Vn(F));ot.colorSpace=ue;const k=new ee(t(new me(4,2.45)),t(new Me({map:ot,roughness:.95,side:re})));k.position.set(U*12.39,1.94,z),k.rotation.y=U>0?-Math.PI/2:Math.PI/2,n.group.add(k);for(const J of[-1,1]){const rt=t(new me(2.5,2.75,48,12)),bt=rt.attributes.position;for(let V=0;V<bt.count;V++){const E=bt.getX(V),L=bt.getY(V);bt.setZ(V,.07*Math.cos(E*18)+.025*Math.cos(E*36)+.025*Math.sin(L*2))}rt.computeVertexNormals();const K=n.mats.velvet;K.side=re;const lt=new ee(rt,K);lt.position.set(U*12.29,1.98,z+J*3.22),lt.rotation.y=U>0?-Math.PI/2:Math.PI/2,n.group.add(lt),I(12.16,1.75,J*4.39,.23,2.8,.18,"brass")}I(12.18,3.26,0,.23,.3,9.05,"velvet"),I(12.04,3.09,0,.15,.055,8.9,"brass");for(let J=-4;J<=4;J++)a("round","brass",U*10.95,.44,z+J*.92,.105,.07,.105),a("ball","warm",U*10.95,.49,z+J*.92,.065,.055,.065);for(const J of[6.2,7.8,9.3])for(const rt of[-3.3,-2.15,2.15,3.3])n.roundBlock(U*J,.46,z+rt,.6,.13,.63,"velvet",!0),n.roundBlock(U*(J-.26),.78,z+rt,.11,.58,.63,"wood"),I(J,.23,rt,.08,.42,.42,"metal")}function G(U,z){const I=document.createElement("canvas");I.width=256,I.height=128;const F=I.getContext("2d");F.fillStyle="#23484a",F.fillRect(0,0,256,128),F.fillStyle="#8bb8ac",F.font="bold 15px Arial",F.fillText("HỒ SƠ / 09",12,23);for(let k=0;k<6;k++)F.fillRect(12,36+k*13,55+k*37%155,3);const H=t(new Vn(I));H.colorSpace=ue;const $=t(new zn({map:H,side:re})),ot=t(new me(.65,.4));for(const k of[-3.4,3.4])for(const J of[7.55,8.95]){c(U,z,J,1.02,k,.38,.08,.56,"metal"),c(U,z,J,1.19,k,.09,.3,.09,"metal"),c(U,z,J,1.56,k,.12,.61,.88,"ink"),c(U,z,J-.075,1.56,k,.035,.49,.75,"enamel"),c(U,z,J-.095,1.56,k,.022,.4,.65,"cold");const rt=new ee(ot,$);rt.position.set(U*(J-.11),1.56,z+k),rt.rotation.y=U>0?-Math.PI/2:Math.PI/2,n.group.add(rt),c(U,z,J-.38,1.015,k,.31,.035,.7,"ink");for(let bt=-2;bt<=2;bt++)c(U,z,J-.38,1.04,k+bt*.12,.22,.012,.085,"metal");l("metal",[U*(J+.05),1.03,z+k],[U*(J+.22),.95,z+k+.26],.012)}}function j(U,z){for(const I of[-3.4,3.4]){for(let $=0;$<3;$++){const ot=U*(7.5+$*.66),k=z+I;a("flask","vessel",ot,.98,k,1,1,1),a("round","brass",ot,1.275,k,.043,.025,.043)}const F=U*10.85,H=z+I;a("round","ink",F,1.41,H,.24,.035,.24),l("brass",[F,1.42,H],[F,1.83,H],.027),l("brass",[F,1.83,H],[F-U*.24,1.83,H],.027),l("brass",[F-U*.24,1.83,H],[F-U*.24,1.69,H],.027)}}for(const U of[-1,1])We.forEach((z,I)=>{const F=(I+(U>0?0:2)+n.floor-1)%4,H=F===0?0:F===1?U<0&&n.floor===1?6:n.floor:F===2?U<0?8:5:U<0?7:4,$=F===3||F===1&&n.floor===3?2:F===1&&n.floor===2?1:0;m.position.set(U*8.05,.004,z),m.rotation.set(-Math.PI/2,0,0),m.updateMatrix(),T[$].push(m.matrix.clone()),n.roomAnchors.push({x:U*8.7,z,color:n.floor===2?16765600:12179929});for(const ot of[6.6,10.7])n.block(U*ot,3.57,z,.72,.12,2.18,"metal",!1,!1),n.block(U*ot,3.49,z,.53,.045,1.93,n.floor===2?"warm":"cold",!1,!1);for(const ot of[-1,1]){const k=z+ot*5.86;n.block(U*8.1,2.12,k,2.46,1.4,.09,"wood"),m.position.set(U*8.1,2.12,k-ot*.055),m.rotation.set(0,ot>0?Math.PI:0,0),m.updateMatrix(),u[H].push(m.matrix.clone())}F===1&&(U<0&&n.floor===1?R:[null,P,w,v][n.floor])(U,z),F===2&&U>0&&M(U,z),F===3&&(U<0?G:j)(U,z)});u.forEach((U,z)=>{const I=new Mn(f,d[z],U.length);U.forEach((F,H)=>I.setMatrixAt(H,F)),I.instanceMatrix.needsUpdate=!0,I.receiveShadow=!0,n.group.add(I)}),T.forEach((U,z)=>{if(!U.length)return;const I=new Mn(A,x[z],U.length);U.forEach((F,H)=>I.setMatrixAt(H,F)),I.instanceMatrix.needsUpdate=!0,I.receiveShadow=!0,n.group.add(I)});for(const[U,z]of s){const[I,F]=U.split("_"),H=new Mn(i[I],n.mats[F],z.length);z.forEach(($,ot)=>H.setMatrixAt(ot,$)),H.instanceMatrix.needsUpdate=!0,H.castShadow=!0,H.receiveShadow=!0,n.group.add(H)}}function Ag(n){const t=h=>(n.resources.push(h),h),e=[];for(const h of[-1,1])for(const d of We)e.push([h*8.65,d]);for(const h of[-20,-8,4,16])e.push([0,h]);const i=t(new Ve(1,1,1,16)),s=new Mn(i,n.mats.metal,e.length*3),r=new Vr;r.moveTo(.08,-.035),r.lineTo(.43,-.105),r.quadraticCurveTo(.6,-.1,.64,-.045),r.lineTo(.59,.075),r.lineTo(.3,.055),r.lineTo(.08,.035),r.closePath();const o=t(new ec(r,{depth:.018,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.008,bevelThickness:.006,curveSegments:5}));o.rotateX(Math.PI/2);const a=new Mn(o,n.mats.panel,e.length*3),l=new he;e.forEach(([h,d],f)=>{for(const[u,m,_,g]of[[0,3.61,.18,.1],[1,3.46,.034,.26],[2,3.3,.13,.12]])l.position.set(h,m,d),l.rotation.set(0,0,0),l.scale.set(_,g,_),l.updateMatrix(),s.setMatrixAt(f*3+u,l.matrix)}),s.instanceMatrix.needsUpdate=!0,s.receiveShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,n.group.add(s,a);const c=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return h=>{for(let d=0;d<e.length;d++){const[f,u]=e[d],m=d*1.71,_=n.floor===3?.25:n.floor===2?.75:1.2,g=m+(c?0:_*h+.45*Math.sin(h*.23+m));for(let p=0;p<3;p++)l.position.set(f,3.3,u),l.rotation.set(0,g+p*Math.PI*2/3,0),l.scale.setScalar(1),l.updateMatrix(),a.setMatrixAt(d*3+p,l.matrix)}a.instanceMatrix.needsUpdate=!0}}const Dr=[{title:"Sổ trực ngày 12",text:"Cô giám thị dặn khóa cổng lúc mười giờ. Hôm nay đồng hồ hành lang dừng ở 21 giờ 09. Chuông vẫn vang sau khi cầu dao đã ngắt."},{title:"Danh sách lớp 9A",text:"Tên Hanako được viết thêm ở cuối danh sách bằng mực đỏ. Cả lớp quả quyết chỗ ngồi cạnh cửa sổ vốn luôn bỏ trống."},{title:"Mẩu giấy trong ngăn bàn",text:"Nếu nghe tiếng bước chân ở cầu thang, hãy nhìn xuống sàn. Đừng mở cửa chỉ vì người bên ngoài gọi đúng tên bạn."},{title:"Biên bản phòng lưu trữ",text:"Tầng hai đổi vị trí các phòng sau mỗi hồi chuông. Người giữ kho ghi lại tám cánh cửa, nhưng sơ đồ cũ chỉ có bảy."},{title:"Bản nhạc thiếu trang",text:"Trang cuối chỉ còn năm dấu chấm. Người chơi đàn nói mỗi dấu sáng lên khi một chiếc ấn được mang về cổng."},{title:"Ghi chú của họa sĩ",text:"Bức tranh cửa sổ đã đổi cảnh ba lần trong một đêm. Ở lần cuối, người đứng ngoài mưa chính là tôi."},{title:"Sổ bàn giao y tế",text:"Phòng y tế nhận ba học sinh sau giờ đóng cổng. Không ai có trong danh sách. Trên giường thứ tư chỉ có một chiếc khăn còn ấm."},{title:"Báo cáo máy phát",text:"Mạch điện không đủ tải cho cả ba tầng. Những ngọn đèn ở tầng cuối sáng ngay cả khi máy phát đã ngừng."},{title:"Lời nhắn cuối ca",text:"Mang đủ năm ấn đến cổng. Nếu đã nghe chuông lần thứ ba, hãy đi ngay. Tôi sẽ đợi ở phía bên kia."}];function Rg(n){const t=r=>(n.resources.push(r),r),e=t(new me(.72,.48)),i=t(new Os(.065)),s=t(new Me({color:15318137,emissive:10182696,emissiveIntensity:1.6}));n.notes=[];for(let r=0;r<3;r++){const o=(n.floor-1)*3+r,a=Dr[o],l=r===1?-1:1,c=We[(r*2+n.floor-1)%4],h=r===2?-1:1,d=c+h*5.85,f=l*4.85,u=document.createElement("canvas");u.width=256,u.height=160;const m=u.getContext("2d"),_=Le(o+47);m.fillStyle="#c5b390",m.fillRect(0,0,256,160),m.fillStyle="#665443",m.fillRect(15,14,226,3);for(let x=0;x<9;x++)m.fillStyle="rgba(69,56,42,"+(.3+_()*.3)+")",m.fillRect(17,28+x*12,110+_()*110,2);m.fillStyle="#803f36",m.beginPath(),m.arc(226,137,9,0,Math.PI*2),m.fill();const g=t(new Vn(u));g.colorSpace=ue;const p=t(new Me({map:g,roughness:.9,side:re}));n.block(f,1.57,d,.82,.58,.075,"wood");const b=new ee(e,p);b.position.set(f,1.57,d-h*.045),b.rotation.y=h>0?Math.PI:0,n.group.add(b);const y=new ee(i,s);y.position.set(f,1.99,d-h*.2),n.group.add(y),n.notes.push({id:o,entry:a,pos:{x:f,z:c+h*5.2},marker:y,baseY:1.99})}}let Co,Po,xr;function Fh(n=!1){if(n?Po:Co)return n?Po:Co;const t=64,e=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const a=(o+.5)/t*2-1,l=(r+.5)/t*2-1,c=n?Math.hypot(a,l):Math.hypot(Math.max(0,Math.abs(a)-.6),Math.max(0,Math.abs(l)-.6))/.4,h=n?Math.max(0,1-c*c)**2:1-cn.smoothstep(c,0,1),d=(r*t+o)*4,f=Math.round(h*255);e.set([f,f,f,255],d)}const i=new Hn(e,t,t,Te);i.magFilter=i.minFilter=Ne,i.needsUpdate=!0;const s=new zn({color:1119513,alphaMap:i,transparent:!0,opacity:n?.42:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return n?Po=s:Co=s,s}function Cg(n){const t=new me(1,1);t.rotateX(-Math.PI/2),n.resources.push(t);const e=new Mn(t,Fh(),n.solids.length),i=new he;n.solids.forEach((s,r)=>{i.position.set((s.minX+s.maxX)/2,.009,(s.minZ+s.maxZ)/2),i.scale.set(s.maxX-s.minX+.5,1,s.maxZ-s.minZ+.5),i.updateMatrix(),e.setMatrixAt(r,i.matrix)}),e.instanceMatrix.needsUpdate=!0,e.renderOrder=1,n.group.add(e)}function Ca(){xr||(xr=new me(1,1),xr.rotateX(-Math.PI/2));const n=new ee(xr,Fh(!0));return n.position.y=.016,n.scale.set(.88,1,.74),n.renderOrder=2,n}function Pg(n){const t=new fe;n.group.add(t);const e=new fn(.085,2.62,2.39,3,.025),i=new fn(.025,1.64,1.88,3,.012),s=new ri(1,1,1);n.resources.push(e,i,s);const r=[],o=(l,c,h,d,f,u,m=1,_=1,g=1)=>{const p=new ee(c,h);return p.position.set(d,f,u),p.scale.set(m,_,g),p.castShadow=!0,p.receiveShadow=!0,l.add(p),p};for(const l of[-1,1])for(const c of We){const h=new fe,d=l*3.05,f=c+1.2;h.position.set(d,0,f),t.add(h),o(h,e,n.mats.wood,0,1.34,-1.195);for(const u of[-1,1])o(h,i,n.mats.panel,u*.048,1.55,-1.195),o(h,s,n.mats.trim,u*.056,.67,-1.195,.025,.045,2.06),o(h,s,n.mats.metal,u*.079,1.15,-2.04,.07,.18,.12),o(h,s,n.mats.trim,u*.14,1.17,-1.97,.09,.045,.24);for(const u of[.42,2.26])n.block(d,u,f,.13,.18,.12,"metal",!1,!1);r.push({hinge:h,x:d,z:c,side:l,amount:1,away:0,closed:!1,bounds:{minX:d-.065,maxX:d+.065,minZ:c-1.2,maxZ:c+1.2}})}let a=0;return{tick(l,c,h=[]){if(l-a<.04)return;const d=Math.min(.12,Math.max(.04,l-a));a=l;for(const f of r){const u=b=>b&&Math.hypot(b.x-f.x,b.z-f.z)<2.9,m=u(c)||h.some(b=>u(b.pos));f.away=m?0:f.away+d;const _=f.away<2.2?1:0,g=d*1.55;f.amount+=cn.clamp(_-f.amount,-g,g);const p=f.amount*f.amount*(3-2*f.amount);f.hinge.rotation.y=-f.side*p*(Math.PI/2-.035),f.closed=f.amount<.22}},visible(l,c){return!r.some(h=>h.closed&&kh(l,c,h.bounds))},canMove(l,c,h){return!r.some(d=>d.closed&&Nh(l,c,h,d.bounds))}}}const Lo=new Map,Dn=(n,t)=>(n%t+t)%t;function Mr(n,t){let e=Math.imul(n+17,374761393)^Math.imul(t+41,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}const Ll=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function Lg(n){if(n===1)return null;if(Lo.has(n))return Lo.get(n);const t=512,e=new Uint8Array(t*t*4),i=new Uint8Array(t*t*4),s=new Uint8Array(t*t*4),r=new Float32Array(t*t),o=n===3;for(let c=0;c<t;c++)for(let h=0;h<t;h++){const d=c*t+h,f=d*4,u=Mr(h,c)-.5;let m,_,g,p,b;if(o){const y=Math.floor(c/32),x=Dn(c,32),T=y%3*42,A=Dn(h+T,128),P=Math.floor(Dn(h+T,t)/128),w=Mr(P,y)-.5,v=Math.min(x,32-x,A,128-A),M=Ll(.4,2.1,v),R=x+1.25*Math.sin(A*.071+y*3)+.5*Math.sin(A*.19+y),G=Math.sin(R*3.2+Math.sin(R*.8)*2)*.5+Math.sin(R*1.27+A*.019)*.32+Math.sin(R*7.1)*.18,j=w*25+G*8+u*5;m=(126+j)*(.64+.36*M),_=(83+j*.77)*(.64+.36*M),g=(51+j*.53)*(.64+.36*M),p=M*.8+G*.045+u*.025,b=130+w*18-G*8+(1-M)*45}else{const y=Math.floor(h/64),x=Math.floor(c/64),T=Dn(h,64),A=Dn(c,64),P=Ll(.5,2.2,Math.min(T,64-T,A,64-A)),w=(Mr(y,x)-.5)*13,v=Mr(Math.floor(h/3),Math.floor(c/3)),M=v>.93?-22:v<.045?17:0,R=w+u*8+M;m=(173+R)*(.73+.27*P),_=(173+R)*(.73+.27*P),g=(155+R*.85)*(.73+.27*P),p=P*.78+u*.04+M*.0015,b=153+w+u*12+(1-P)*45}e.set([m,_,g,255],f),i.set([b,b,b,255],f),r[d]=p}for(let c=0;c<t;c++)for(let h=0;h<t;h++){const d=r[c*t+Dn(h-1,t)]-r[c*t+Dn(h+1,t)],f=r[Dn(c-1,t)*t+h]-r[Dn(c+1,t)*t+h],u=Math.hypot(d,f,1),m=(c*t+h)*4;s.set([128+127*d/u,128+127*f/u,128+127/u,255],m)}const a=(c,h=!1)=>{const d=new Hn(c,t,t,Te);return d.wrapS=d.wrapT=an,d.repeat.set(26.4/4.8,52.4/4.8),d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=Fs,d.magFilter=Ne,h&&(d.colorSpace=ue),d.needsUpdate=!0,d},l={map:a(e,!0),normalMap:a(s),roughnessMap:a(i)};return Lo.set(n,l),l}function Ig(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=new Path2D,i=24;for(let o=0;o<i;o++){const a=o/i*Math.PI*2,l=48+Math.sin(o*2.17)*5+Math.cos(o*.73)*3,c=64+Math.cos(a)*l,h=64+Math.sin(a)*l;o===0?e.moveTo(c,h):e.lineTo(c,h)}e.closePath(),t.save(),t.clip(e);const s=t.createRadialGradient(64,64,15,64,64,61);s.addColorStop(0,"rgb(238,238,238)"),s.addColorStop(.64,"rgb(192,192,192)"),s.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=s,t.fillRect(0,0,128,128),t.restore();const r=new Vn(n);return r.wrapS=r.wrapT=Jn,r}function Dg(n){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createImageData(128,128),s=Le(900+n);for(let o=0;o<128;o++)for(let a=0;a<128;a++){const l=Math.hypot(a-64,o-64),c=Math.sin(l*.73)*3.3,h=(s()-.5)*6,d=Math.max(0,Math.min(255,128+c+h)),f=(o*128+a)*4;i.data[f]=i.data[f+1]=i.data[f+2]=d,i.data[f+3]=255}e.putImageData(i,0,0);const r=new Vn(t);return r.wrapS=r.wrapT=an,r.repeat.set(1,1),r.anisotropy=4,r}function Ug(n,t){const e=new Ja(1,40);e.rotateX(-Math.PI/2);const i=Ig(),s=Dg(t),r=new wh({color:9019302,transparent:!0,opacity:.72,alphaMap:i,roughness:.13,metalness:.12,clearcoat:.88,clearcoatRoughness:.055,bumpMap:s,bumpScale:.004,envMapIntensity:.95,depthWrite:!1,side:re});n.resources.push(e,i,s,r);const o=t===3?34:28,a=new Mn(e,r,o),l=new he,c=Le(470+t*97);for(let h=0;h<o;h++){const d=h%3===0,f=c()>.5?1:-1,u=d?f*(7.8+c()*3.9):(c()-.5)*4.5,m=(c()-.5)*48;l.position.set(u,.014,m),l.rotation.set(0,c()*Math.PI,0),l.scale.set(.18+c()*.43,1,.2+c()*.56),l.updateMatrix(),a.setMatrixAt(h,l.matrix)}return a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),a.renderOrder=3,a.visible=!1,n.group.add(a),n.puddles=a,n.puddleMap=s,a}function Ng(){const n=document.createElement("canvas");n.width=2048,n.height=256;const t=n.getContext("2d"),e=Le(122),i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#142837"),i.addColorStop(.65,"#425766"),i.addColorStop(1,"#35454b"),t.fillStyle=i,t.fillRect(0,0,2048,256);const s=t.createRadialGradient(1430,51,12,1430,51,68);s.addColorStop(0,"rgba(169,190,186,.36)"),s.addColorStop(1,"rgba(169,190,186,0)"),t.fillStyle=s,t.fillRect(1360,0,140,122),t.fillStyle="#b4bcb1",t.beginPath(),t.arc(1430,51,19,0,Math.PI*2),t.fill();for(let o=0;o<40;o++){const a=e()*2048,l=18+e()*100;t.fillStyle="rgba(117,139,148,.08)",t.beginPath(),t.ellipse(a,l,35+e()*100,2+e()*5,0,0,Math.PI*2),t.fill()}for(let o=0;o<2;o++){t.fillStyle=o?"#23333c":"#30444e";for(let a=-20;a<2048;){const l=18+e()*39,c=22+e()*(o?57:81),h=256-c;if(t.fillRect(a,h,l,256-h),e()>.55&&t.fillRect(a+l*.35,h-6,l*.3,8),o){t.fillStyle="rgba(175,155,108,.43)";for(let d=a+4;d<a+l-3;d+=7)for(let f=h+7;f<252;f+=9)e()>.64&&t.fillRect(d,f,2,3);t.fillStyle="#23333c"}a+=l+2+e()*7}}const r=new Vn(n);return r.colorSpace=ue,r}function Il(n){const t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#263630",e.fillRect(0,0,256,96),e.strokeStyle="#9a8662",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle="#eee0bc",e.font="bold 38px Georgia",e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,49);const i=new Vn(t);return i.colorSpace=ue,i}class Dl{constructor(t,e){this.group=new fe,t.add(this.group),this.floor=e,this.solids=[],this.batches={},this.roundBatches={},this.nav=cg(),this.spots=Uh(),this.hideSpots=[],this.rng=Le(400+e),this.resources=[],this.flickers=[],this.reducedMotion=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;const i={wall:10656387,panel:4215629,wood:7624001,dark:4470060,metal:4740950,board:3164992,glass:2309196,trim:9140314,paper:12431508,warm:15980706,cold:13034719,red:10699575,ink:2239532};this.mats={};for(const[d,f]of Object.entries(i)){const u={warm:12684109,cold:7513761,red:4396816,glass:1057586}[d];this.mats[d]=new Me({color:f,roughness:d==="glass"?.27:.83,metalness:d==="metal"?.45:.05,emissive:u||0,emissiveIntensity:u?.85:0}),this.resources.push(this.mats[d])}const s=Oh(),r=Ng();e===2&&this.mats.panel.color.set(3492688),e===3&&this.mats.panel.color.set(5325887),Object.assign(this.mats.wall,s.wall),this.mats.wall.color.set(13681315),this.mats.wall.normalScale.set(.55,.55),this.mats.wall.roughness=1,Pl(this.mats.wall),Object.assign(this.mats.wood,s.wood),this.mats.wood.color.setRGB(2.2,2,1.75),this.mats.wood.normalScale.set(.45,.45),this.mats.wood.roughness=.85,Pl(this.mats.wood,!0),this.mats.glass.map=r,this.mats.glass.color.set(16777215),this.mats.glass.emissiveMap=r,this.mats.glass.emissive.set(16777215),this.mats.glass.emissiveIntensity=.45,this.mats.glass.metalness=0,Eg(this.mats.glass),this.resources.push(r);const o=Lg(e),a=new Me({...s.floor,...o||{},roughness:o?.86:.72,color:e===1?13884886:e===2?13224640:12298908,normalScale:new pt(.65,.65)});this.resources.push(a);const l=new ri(1,1,1);this.resources.push(l),this.box=l;const c=new ee(l,a);c.position.y=-.12,c.scale.set(26.4,.24,52.4),c.receiveShadow=!0,this.group.add(c),this.shell(),this.doors=Pg(this),this.rooms(),Tg(this),mg(this),Rg(this),this.flush(),Ug(this,e),Cg(this),this.fans=Ag(this),this.fans(0);const h=this.nav;this.next=(d,f)=>lg(d,f,h,(u,m)=>this.visible(u,m))}block(t,e,i,s,r,o,a,l=!1,c=!0){const h=a+"_"+c;(this.batches[h]??=[]).push([t,e,i,s,r,o]),l&&e-r/2<1.7&&e+r/2>.1&&this.solids.push({minX:t-s/2,maxX:t+s/2,minZ:i-o/2,maxZ:i+o/2})}roundBlock(t,e,i,s,r,o,a,l=!1){(this.roundBatches[a]??=[]).push([t,e,i,s,r,o]),l&&e-r/2<1.7&&e+r/2>.1&&this.solids.push({minX:t-s/2,maxX:t+s/2,minZ:i-o/2,maxZ:i+o/2})}flush(){const t=new he;for(const[i,s]of Object.entries(this.batches)){const[r,o]=i.split("_"),a=new Mn(this.box,this.mats[r],s.length);s.forEach(([l,c,h,d,f,u],m)=>{t.position.set(l,c,h),t.scale.set(d,f,u),t.updateMatrix(),a.setMatrixAt(m,t.matrix)}),a.castShadow=o==="true",a.receiveShadow=!0,a.instanceMatrix.needsUpdate=!0,this.group.add(a)}const e=new fn(1,1,1,2,.07);this.resources.push(e);for(const[i,s]of Object.entries(this.roundBatches)){const r=new Mn(e,this.mats[i],s.length);s.forEach(([o,a,l,c,h,d],f)=>{t.position.set(o,a,l),t.scale.set(c,h,d),t.updateMatrix(),r.setMatrixAt(f,t.matrix)}),r.castShadow=!0,r.receiveShadow=!0,r.instanceMatrix.needsUpdate=!0,this.group.add(r)}}sign(t,e,i,s,r){const o=Il(t),a=new me(1.35,.5),l=new zn({map:o,side:re});this.resources.push(o,a,l);const c=new ee(a,l);c.position.set(e,i,s),c.rotation.y=r>0?-Math.PI/2:Math.PI/2,this.group.add(c)}point(t,e,i,s,r,o){const a=new Lr(s,r,o,2);return a.position.set(t,e,i),this.group.add(a),a}shell(){const t=this.block.bind(this);t(0,3.72,0,26.4,.18,52.4,"wall",!1,!1),t(0,1.8,-26,6.4,3.6,.25,"wall",!0),t(0,1.8,26,6.4,3.6,.25,"wall",!0),t(0,1.5,25.82,2.8,3,.12,"dark");for(const o of[-1.48,1.48])t(o,1.55,25.72,.17,3.1,.2,"trim");t(0,3.08,25.72,3.1,.19,.2,"trim");for(let o=-5;o<=5;o++)t(o*.23,1.5,25.68,.035,2.8,.06,"metal");t(0,3.36,25.61,1.15,.2,.1,"red");const e=Il("EXIT"),i=new me(1.12,.4),s=new zn({map:e,side:re});this.resources.push(e,i,s);const r=new ee(i,s);r.position.set(0,3.13,25.59),r.rotation.y=Math.PI,this.group.add(r);for(const o of[-1,1]){t(o*13.1,1.8,0,.22,3.6,48.3,"wall",!0),t(o*12.95,.5,0,.08,1,48,"panel"),t(o*12.89,1.02,0,.08,.08,48,"trim"),t(o*3.05,1.8,-25,.2,3.6,2,"wall",!0),t(o*3.05,1.8,25,.2,3.6,2,"wall",!0),We.forEach((a,l)=>{t(o*3.05,1.8,a-3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,1.8,a+3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,3.18,a,.2,.84,2.6,"wall",!0);for(const c of[-1.28,1.28])t(o*2.94,1.39,a+c,.18,2.78,.12,"wood");t(o*2.94,2.76,a,.18,.16,2.7,"wood");for(const c of[-1,1])t(o*2.92,.48,a+c*3.65,.08,.96,4.65,"panel"),t(o*2.87,1,a+c*3.65,.09,.07,4.65,"trim");this.sign("P "+(this.floor*100+l*2+(o>0?1:2)),o*2.79,3.14,a,o);for(let c=-1;c<=1;c++){const h=a+c*2.65;t(o*12.95,2.22,h,.08,2.07,2.42,"dark"),t(o*12.89,2.22,h,.06,1.86,2.22,"glass"),t(o*12.83,2.22,h,.07,.055,2.25,"trim"),t(o*12.83,2.22,h,.07,1.88,.055,"trim"),t(o*12.8,1.18,h,.38,.1,2.48,"wood")}t(o*2.7,1.18,a-3.75,.42,2.36,2.55,"metal",!0),this.hideSpots.push({x:o*2.08,z:a-3.75,side:o});for(let c=0;c<3;c++){const h=a-4.59+c*.84;t(o*2.46,1.18,h,.07,2.2,.79,"panel");for(let d=0;d<3;d++)t(o*2.41,1.87-d*.11,h,.028,.035,.49,"ink");t(o*2.39,1.08,h+.22,.08,.16,.045,"trim")}t(o*2.91,1.88,a+3.5,.09,1.03,.93,"dark"),t(o*2.85,1.88,a+3.5,.04,.94,.85,"trim");for(let c=0;c<3;c++)t(o*2.81,1.9+c%2*.13,a+3.1+c*.37,.025,.53,.27,"paper")});for(const a of[-24,-12,0,12,24]){t(o*8.05,1.8,a,10.1,3.6,.18,"wall",!0);for(const l of[-1,1])t(o*8.05,.48,a+l*.11,10,.96,.06,"panel")}}for(let o=-22;o<=22;o+=4){if(t(0,3.57,o,1.25,.12,1.55,"metal"),(o+22)%12===0){const l=this.mats[(o+22)%24===0?"warm":"cold"].clone();this.resources.push(l);const c=new ee(this.box,l);c.position.set(0,3.49,o),c.scale.set(.95,.055,1.3),this.group.add(c);const h=this.point(0,3.24,o,(o+22)%24===0?16762501:10145238,15,8.5);this.flickers.push({light:h,mat:l,base:15,glow:l.emissiveIntensity,phase:o+27})}else t(0,3.49,o,.95,.055,1.3,"cold");for(const l of[-2.68,2.68])t(l,.006,o,.065,.012,3.85,"trim",!1,!1)}for(let o=0;o<45;o++)t(this.rng()*4.7-2.35,.007,this.rng()*48-24,.018,.008,.05+this.rng()*.25,"panel",!1,!1)}desk(t,e){const i=this.block.bind(this),s=this.roundBlock.bind(this);s(t,.77,e,1.05,.13,.66,"wood",!0);for(const r of[-1,1])for(const o of[-1,1])i(t+r*.4,.38,e+o*.23,.07,.72,.07,"metal"),i(t+r*.4,.047,e+o*.23,.09,.09,.09,"ink");for(const r of[-1,1])i(t+r*.4,.25,e,.045,.045,.46,"metal");s(t,.44,e+.6,.56,.1,.51,"wood",!0),s(t,.78,e+.82,.56,.48,.09,"wood");for(const r of[-1,1])i(t+r*.2,.23,e+.6,.065,.43,.39,"metal"),i(t+r*.22,.67,e+.82,.045,.51,.045,"metal");this.rng()>.44&&(s(t+.12,.85,e,.32,.034,.41,"red"),i(t+.12,.87,e,.29,.024,.38,"paper"),i(t-.15,.85,e+.08,.025,.026,.28,"trim"))}shelf(t,e){const i=this.block.bind(this),s=Math.sign(t);i(t,1.2,e,.52,2.4,1.65,"dark",!0);for(let r=0;r<4;r++){i(t,.25+r*.55,e,.65,.075,1.72,"wood");for(let o=0;o<6;o++)i(t-s*.29,.48+r*.55,e-.65+o*.25,.16,.25+this.rng()*.17,.18,o%3===0?"red":"panel")}}filingCabinet(t,e,i){const s=this.block.bind(this),r=this.roundBlock.bind(this);r(t,1.13,e,.59,2.26,1.55,"metal",!0);for(let o=0;o<5;o++){const a=.26+o*.43;r(t-i*.31,a,e,.055,.38,1.43,"panel"),s(t-i*.35,a+.04,e,.035,.07,.28,"trim"),s(t-i*.35,a-.07,e,.035,.035,.34,"ink")}r(t,2.3,e,.52,.13,.83,"paper")}rooms(){const t=this.block.bind(this);for(const e of[-1,1])We.forEach((i,s)=>{const r=(s+(e>0?0:2)+this.floor-1)%4;if(r===0){t(e*12.78,2.12,i,.12,1.25,3.9,"wood"),t(e*12.69,2.12,i,.06,1.06,3.65,"board");for(let o=0;o<2;o++)t(e*12.64,2.2-o*.22,i-.7,.015,.025,1.25-o*.35,"paper");for(let o=0;o<(this.floor===1?3:2);o++)for(const a of[-1,1])this.desk(e*(6.25+o*2.18),i+a*(this.floor===2?2.95:3.15))}else if(r!==1)if(r===2)if(e<0)for(const o of[-3.4,3.4])for(const a of[7.3,9.2,11.1])this.filingCabinet(e*a,i+o,e);else{for(let o=-2;o<=2;o++)o!==0&&this.shelf(e*8,i+o*1.75);this.shelf(e*11.6,i+3.5)}else for(const o of[-1,1]){const a=i+o*3.4;t(e*8.5,.91,a,3.4,.13,.91,"wood",!0);for(const l of[-1.4,1.4])for(const c of[-.32,.32])t(e*8.5+l,.44,a+c,.075,.85,.075,"metal");t(e*10.9,.65,a,1.05,1.3,1.35,"panel",!0),t(e*10.9,1.34,a,1.14,.1,1.43,"dark"),t(e*10.34,.89,a,.08,.08,.37,"trim")}})}tick(t,e,i=[]){this.shaftMaterial&&(this.shaftMaterial.uniforms.time.value=t),this.doors.tick(t,e,i);for(const s of this.notes)s.marker.position.y=s.baseY+.025*Math.sin(t*1.8+s.id),s.marker.rotation.y=t*.7+s.id;if(t>=(this.nextFanUpdate||0)&&(this.fans(t),this.nextFanUpdate=t+.05),e&&this.roomLights&&t>=(this.nextLightUpdate||0)){this.nextLightUpdate=t+.2;const s=this.roomAnchors.map(r=>({a:r,d:Math.hypot(r.x-e.x,r.z-e.z)})).sort((r,o)=>r.d-o.d);this.roomLights.forEach((r,o)=>{const a=s[o];if(!a){r.intensity=0;return}r.position.set(a.a.x,3.28,a.a.z),r.color.set(a.a.color),r.intensity=17*(1-cn.smoothstep(a.d,8,15))})}this.rainMap&&(this.rainMap.offset.y=t*.025%1),this.puddleMap&&(this.puddleMap.offset.y=t*.009%1),this.dust&&(this.dust.position.x=Math.sin(t*.12)*.06,this.dust.position.y=Math.sin(t*.18)*.035);for(const s of this.flickers){const r=15+s.phase%7,o=(t+s.phase*2)%r,a=o<1.8?Math.sin(Math.PI*o/1.8)**2:0,l=this.reducedMotion?1:1-.58*a;s.light.intensity=s.base*l,s.mat.emissiveIntensity=s.glow*l}}setQuality(t){for(const e of this.lightShafts||[])e.visible=!!t;this.puddles&&(this.puddles.visible=!!t)}visible(t,e){return!this.solids.some(i=>kh(t,e,i))&&this.doors.visible(t,e)}canMove(t,e,i=.28){return!this.solids.some(s=>Nh(t,e,i,s))&&this.doors.canMove(t,e,i)}dispose(t){t.remove(this.group);for(const e of this.resources)e.dispose();this.group.traverse(e=>{e.isInstancedMesh&&e.dispose()})}}const kg="modulepreload",Og=function(n,t){return new URL(n,t).href},Ul={},B=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(e.map(h=>{if(h=Og(h,i),h in Ul)return;Ul[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const _=o[m];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":kg,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((m,_)=>{u.addEventListener("load",m),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};function Gh(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ge;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Nl(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);const m=Nl(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Nl(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ze(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Fg=new Set([11,17,38,39,40,48,50,51,52,53,54,81,82,91,106,107,109,172,199]);function Gg(n,t){const{mesh:e,oval:i,line:s,limb:r,patch:o,surface:a,mat:l,rigPart:c,mergeCharacter:h}=t,d=new fe,f=l(5792098,.91),u=l(6505530,.73),m=l(13155748,.92),_=l(2566960,.8),g=l(10061420,.38,{metalness:.5}),p=l(parseInt(n.accent,16),.72),b=l(13941641,.4,{emissive:8803624,emissiveIntensity:.5}),y=(w,v,M,R,G=.018)=>{const j=e(w,new fn(...M,3,G),R);return j.position.set(...v),j},x=(w,v,M,R,G,j=[0,0,0])=>{const U=e(w,new si(M,R,10,40),G);return U.position.set(...v),U.rotation.set(...j),U},T=(w,v,M,R,G)=>{const j=e(w,new Ve(M,M,R,36),G);return j.position.set(...v),j},A=(w,v,M,R,G=1)=>{i(w,[v,M,R],[.085*G,.047*G,.025*G],m),i(w,[v,M,R+.019*G],[.032*G,.038*G,.015*G],p),i(w,[v,M,R+.031*G],[.012*G,.026*G,.01*G],_)},P=(w,v,M,R,G,j)=>{for(const U of[-1,1])y(w,[U*v/2,R,G],[.075,M,.11],j),y(w,[0,R+U*M/2,G],[v+.07,.075,.11],j)};switch(n.id){case 11:{y(d,[0,.05,0],[1.15,.1,.7],f);for(const v of[-.27,.27])y(d,[v,.115,.01],[.04,.05,.68],g);for(let v=0;v<5;v++)y(d,[0,.1,-.27+v*.14],[.82,.035,.045],u);P(d,.94,1.34,.79,-.08,u),y(d,[0,1.53,-.08],[1.17,.18,.23],f),y(d,[0,1.51,.05],[.73,.095,.025],b);const w=c(d,"relicFloat",[0,.8,0]);i(w,[0,.85,-.13],[.17,.35,.08],_),A(w,0,1.04,-.047,.7);break}case 17:{y(d,[0,.04,0],[1.1,.08,.55],u),P(d,.92,1.42,.79,0,p),y(d,[0,1.56,0],[1.12,.13,.2],u);const w=c(d,"relicFloat",[0,1.48,0]);a(w,24,36,(v,M)=>[(M-.5)*.8,1.48-v*1.31,-.07+.035*Math.cos(M*Math.PI*16)*(v+.3)],p);break}case 38:{y(d,[0,.04,0],[1.05,.08,.4],u),y(d,[0,.81,0],[.91,1.5,.055],m),P(d,.92,1.48,.81,.04,u);for(let v=-2;v<=2;v++)y(d,[v*.16,.81,.05],[.018,1.43,.025],u);for(let v=0;v<7;v++)y(d,[0,.19+v*.2,.052],[.87,.018,.025],u);const w=c(d,"relicFloat",[0,.81,.07]);for(let v=0;v<6;v++)A(w,(v%2?1:-1)*.23,.37+Math.floor(v/2)*.4,.08,.65);break}case 40:{y(d,[0,.055,0],[1.25,.11,.48],f),y(d,[0,.82,0],[1.15,1.48,.25],f,.065);for(let v=0;v<6;v++){const M=.23+v*.23;y(d,[0,M,.135],[1.08,.018,.012],_,.005);for(let R=0;R<3;R++)y(d,[-.4+R*.4+(v%2?.12:0),M+.1,.135],[.015,.2,.012],_,.004)}const w=c(d,"relicFloat",[0,.92,.15]);A(w,-.25,.98,.17),A(w,.25,.98,.17);break}case 50:{T(d,[0,.04,0],.29,.08,u),r(d,[0,.08,0],[0,1.5,0],.035,.03,u);const w=c(d,"relicFloat",[0,1.43,0]);a(w,16,72,(v,M)=>{const R=M*Math.PI*2,G=.68*v,j=.025*v*Math.cos(12*R);return[G*Math.sin(R),1.52-.28*v*v+j,G*Math.cos(R)]},p);for(let v=0;v<12;v++){const M=v*Math.PI/6;s(w,[[0,1.53,0],[Math.sin(M)*.35,1.45,Math.cos(M)*.35],[Math.sin(M)*.68,1.26,Math.cos(M)*.68]],.012,u)}A(d,0,1.04,.044,1.2);break}case 51:{T(d,[0,.055,0],.3,.1,u),r(d,[0,.1,-.18],[0,1.63,-.18],.035,.035,g),s(d,[[0,1.63,-.18],[0,1.72,0],[0,1.6,.03]],.025,g);const w=c(d,"relicFloat",[0,1.56,0]);i(w,[0,1.13,0],[.32,.42,.32],p);for(let v=0;v<9;v++){const M=.79+v*.085,R=.3*Math.sqrt(Math.max(.1,1-Math.pow((M-1.13)/.43,2)));x(w,[0,M,0],R,.012,u,[Math.PI/2,0,0])}T(w,[0,1.52,0],.17,.07,g),T(w,[0,.74,0],.16,.07,g),A(w,-.11,1.17,.28,.7),A(w,.11,1.17,.28,.7);break}case 53:{T(d,[0,.045,0],.3,.09,u);const w=c(d,"relicFloat",[0,.78,0]);i(w,[0,.61,0],[.32,.46,.15],u),i(w,[0,.61,.11],[.28,.41,.06],m),y(w,[0,1.24,0],[.14,.63,.13],u),y(w,[0,1.6,-.01],[.23,.19,.14],p);for(let v=0;v<4;v++)s(w,[[(v-1.5)*.025,.3,.17],[(v-1.5)*.025,.85,.18],[(v-1.5)*.025,1.62,.075]],.005,g);for(const v of[-1,1])x(w,[v*.13,.62,.166],.042,.012,_);break}case 81:{for(let w=0;w<4;w++){const v=.18+w*.34,M=w%2?.13:-.1;T(d,[M,v,0],.2,.33,g);for(const R of[v-.15,v+.15])x(d,[M,R,0],.2,.012,_,[Math.PI/2,0,0])}A(d,.13,1.18,.19,.8);break}case 106:{T(d,[0,.045,0],.39,.09,u);const w=c(d,"relicFloat",[0,.86,0]);r(w,[-.14,.29,0],[.15,1.45,0],.065,.055,p),r(w,[-.19,.12,0],[-.14,.3,0],.008,.065,g),r(w,[.14,1.44,0],[.17,1.57,0],.06,.045,g);break}case 107:{y(d,[0,.055,0],[.8,.11,.58],u);const w=c(d,"relicFloat",[0,.8,0]);for(let v=0;v<6;v++){const M=.16+v*.235,R=Math.sin(v*1.7)*.08;T(w,[R,M,0],.3,.038,m),x(w,[R,M+.02,0],.27,.024,p,[Math.PI/2,0,0])}break}case 109:{y(d,[0,.055,0],[.85,.11,.47],u),r(d,[0,.1,0],[0,.47,0],.07,.07,g);const w=c(d,"relicFloat",[0,1,0]);i(w,[0,1.04,0],[.42,.59,.07],u);const v=l(10268591,.15,{metalness:.7});i(w,[0,1.04,.046],[.35,.51,.045],v),A(w,0,1.08,.092,1.3);break}case 172:{T(d,[0,.05,0],.32,.1,f),r(d,[0,.08,0],[0,1.38,0],.095,.065,u);const w=c(d,"relicFloat",[0,1.4,0]);for(const v of[-1,1])r(w,[0,1.42,0],[v*.41,1.61,0],.08,.19,g),i(w,[v*.42,1.61,0],[.035,.17,.17],_),x(w,[v*.43,1.61,0],.16,.022,p,[0,Math.PI/2,0]);break}case 48:case 91:{T(d,[0,.05,0],.4,.1,f),r(d,[0,.08,0],[.03,1.12,0],.18,.105,u);for(const v of[-1,1])s(d,[[0,.28,0],[v*.22,.12,.12],[v*.36,.1,.18]],.055,u,!0),s(d,[[0,.79,0],[v*.28,1.12,0],[v*.38,1.5,0]],.085,u,!0);const w=c(d,"relicFloat",[0,1.16,0]);i(w,[0,1.3,0],[.38,.31,.3],p);for(const v of[-1,1])i(w,[v*.29,1.35,0],[.2,.2,.2],p);A(d,0,.83,.13,.85);break}case 54:{for(const w of[-1,1]){const v=c(d,"relicFloat"+w,[w*.22,.4,0]);i(v,[w*.22,.28,0],[.15,.075,.29],u),s(v,[[w*.22-.12,.31,.01],[w*.22,.47,.13],[w*.22+.12,.31,.01]],.027,p);for(let M=0;M<7;M++)s(v,[[w*.22-.1,.33,-.19+M*.05],[w*.22+.1,.33,-.19+M*.05]],.009,m)}break}case 39:{const w=c(d,"relicFloat",[0,1.3,0]);a(w,38,18,(v,M)=>[(M-.5)*(.6-v*.2)+Math.sin(v*5)*.18,1.58-v*1.38,Math.sin(v*8+M*3)*.11],m),A(w,0,1.38,.12,.9);break}case 82:{T(d,[0,.05,0],.31,.1,f);const w=c(d,"relicFloat",[0,.8,0]);a(w,26,40,(v,M)=>{const R=M*Math.PI*2,G=.31*Math.sin(Math.PI*v)*(.9+.1*Math.cos(R*5));return[G*Math.sin(R)+v*v*.15,.24+v*1.32,G*Math.cos(R)]},b),i(w,[0,.72,.04],[.14,.34,.13],p);break}case 199:{y(d,[0,.045,0],[.8,.09,.55],u);for(let w=0;w<4;w++){const v=c(d,"relicFloat"+w,[0,.6+w*.3,0]),M=y(v,[Math.sin(w*2)*.19,.6+w*.3,0],[.33,.14,.23],w%2?p:m);M.rotation.z=w%2?.34:-.28}break}default:{T(d,[0,.05,0],.35,.1,u);const w=c(d,"relicFloat",[0,.9,0]);y(w,[0,.83,0],[.64,.87,.42],p,.07),A(w,0,1.01,.22,1.1);break}}return h(d)}const Qn=[{id:"student",name:"Học sinh trực đêm",description:"Áo khoác xanh, sơ mi sáng và ba lô của ca trực.",cloth:3426912,trim:10244425,hair:2629669,skin:13675155,hairLength:1},{id:"autumn",name:"Đồng phục mùa thu",description:"Áo len màu nâu hổ phách với khăn cổ đỏ trầm.",cloth:7754044,trim:11827779,hair:4534315,skin:12884865,hairLength:0},{id:"winter",name:"Đồng phục mùa đông",description:"Áo khoác xám lạnh với dải phản quang và túi đeo.",cloth:4937561,trim:7904667,hair:2239281,skin:13806998,hairLength:1}],Io=new Map;function Bg(){const e=new Uint8Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=r+1.8*Math.sin(s*.045+r*.07),a=209+17*Math.sin(o*2.1)+12*Math.sin(o*.71)+7*Math.sin(o*4.7),l=(s*256+r)*4;e.set([a,a,a,255],l)}const i=new Hn(e,256,128,Te);return i.wrapS=an,i.colorSpace=ue,i.generateMipmaps=!0,i.minFilter=Fs,i.magFilter=Ne,i.needsUpdate=!0,i}let Do;const ts=(n,t,e)=>new O(n,t,e),Kt=(n,t=.75,e={})=>new Me({color:n,roughness:t,side:re,...e});let sn,yr,Uo,No;function kl(){if(yr)return{map:yr,bumpMap:Uo,roughnessMap:No,bumpScale:.008};const n=512,t=new Uint8Array(n*n*4),e=new Uint8Array(n*n*4),i=new Uint8Array(n*n*4);for(let r=0;r<n;r++)for(let o=0;o<n;o++){const a=(r*n+o)*4,l=((Math.imul(o+37,374761393)^Math.imul(r+19,668265263))>>>0)/4294967295,c=228+l*11+3*Math.sin(o*.039+r*.023)+2*Math.sin(r*.071-o*.025),h=(o/n-.5)*2,d=r/n,f=Math.max(0,Math.sin(o*.11+Math.sin(r*.035)*8))*Ol(1-Math.abs(h)*.18)*Ol(d*.9),u=Math.max(0,Math.sin(o*1.21+Math.sin(r*.17)*2)*Math.sin(r*1.37+o*.09)),m=c-f*8-u*2.5;t.set([m,m*.965,m*.94,255],a);const _=126+l*7+u*6+Math.sin(o*.22+r*.13)*2,g=164+l*22+f*12-u*9;e.set([_,_,_,255],a),i.set([g,g,g,255],a)}const s=(r,o=On)=>{const a=new Hn(r,n,n,Te);return a.wrapS=a.wrapT=an,a.repeat.set(2,3),a.generateMipmaps=!0,a.colorSpace=o,a.minFilter=Fs,a.magFilter=Ne,a.needsUpdate=!0,a};return yr=s(t,ue),Uo=s(e),No=s(i),{map:yr,bumpMap:Uo,roughnessMap:No,bumpScale:.008}}const Ol=n=>(n=cn.clamp(n,0,1),n*n*(3-2*n));function kn(){if(sn)return sn;const n=256,t=new Uint8Array(n*n*4);for(let e=0;e<n;e++)for(let i=0;i<n;i++){const s=(Math.sin(i*.41+Math.sin(e*.09)*1.7)+Math.sin(e*.43+Math.sin(i*.08))*.8)*1.7,r=((Math.imul(i+31,374761393)^Math.imul(e+47,668265263))>>>0)/4294967295,o=(e*n+i)*4,a=242+s+r*3;t.set([a,a,a,255],o)}return sn=new Hn(t,n,n,Te),sn.wrapS=sn.wrapT=an,sn.repeat.set(5,5),sn.colorSpace=ue,sn.generateMipmaps=!0,sn.minFilter=Fs,sn.magFilter=Ne,sn.needsUpdate=!0,sn}function Ee(n,t,e){const i=new ee(t,e);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i}function gt(n,t,e,i){const s=Ee(n,new Gs(1,24,16),i);return s.position.set(...t),s.scale.set(...e),s}function Ft(n,t,e,i,s=!1){const r=new tc(t.map(c=>ts(...c))),o=Math.max(8,t.length*4),a=6,l=new sc(r,o,e,a,!1);if(s){const c=l.attributes.position;for(let h=0;h<=o;h++){const d=r.getPointAt(h/o),f=.18+.82*Math.pow(Math.sin(Math.PI*h/o),.45);for(let u=0;u<=a;u++){const m=h*(a+1)+u,_=ts(c.getX(m),c.getY(m),c.getZ(m)).sub(d).multiplyScalar(f).add(d);c.setXYZ(m,_.x,_.y,_.z)}}l.computeVertexNormals()}return Ee(n,l,i)}function Je(n,t,e,i,s){const r=[],o=[],a=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++)if(r.push(...i(c/t,h/e)),o.push(h/e,c/t),c<t&&h<e){const d=c*(e+1)+h,f=d+e+1;a.push(d,d+1,f+1,d,f+1,f)}const l=new ge;return l.setIndex(a),l.setAttribute("position",new Vt(r,3)),l.setAttribute("uv",new Vt(o,2)),l.computeVertexNormals(),Ee(n,l,s)}function pi(n,t,e,i=0){const s=new tc(t.map(([r,o,a])=>ts(o,r,a)));return Je(n,24,64,(r,o)=>{const a=s.getPoint(r),l=o*Math.PI*2+Math.PI,c=i?1+i*(1-r)*Math.cos(24*l):1;return[a.x*Math.sin(l)*c,a.y,a.z*Math.cos(l)*c]},e)}function Pe(n,t,e,i,s,r){const o=ts(...t),a=ts(...e),l=a.clone().sub(o),c=Ee(n,new Ve(s,i,l.length(),16,1),r);return c.position.copy(o).addScaledVector(l,.5),c.quaternion.setFromUnitVectors(ts(0,1,0),l.normalize()),c}function xi(n,t,e){const i=new ge;return i.setAttribute("position",new Vt(t.flat(),3)),i.setIndex(t.length===4?[0,1,2,0,2,3]:[0,1,2]),i.computeVertexNormals(),Ee(n,i,e)}function Fl(n,t,e,i,s){const r=new Vr;r.moveTo(-t,0),r.quadraticCurveTo(-t*.15,e*1.55,t,0),r.quadraticCurveTo(t*.15,-e*1.35,-t,0);const o=Ee(n,new ic(r,16),i);return o.position.z=s,o}function on(n,t,e){const i=new fe;return i.name=t,i.userData.pivot=e,n.add(i),i}function hs(n){n.updateMatrixWorld(!0);const t=new Map,e=new Set,i=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.parent;for(;r!==n&&!r.userData.pivot;)r=r.parent;const o=r===n?"body":r.name,a=r===n?[0,0,0]:r.userData.pivot;i.set(o,a),e.add(s.geometry);let l=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();l.applyMatrix4(s.matrixWorld),l.translate(-a[0],-a[1],-a[2]),l.attributes.normal||l.computeVertexNormals(),l.attributes.uv||l.setAttribute("uv",new ze(new Float32Array(l.attributes.position.count*2),2));for(const h of Object.keys(l.attributes))["position","normal","uv","color"].includes(h)||l.deleteAttribute(h);t.has(o)||t.set(o,new Map);const c=t.get(o);c.has(s.material)||c.set(s.material,[]),c.get(s.material).push(l)}),n.clear();for(const[s,r]of t){const o=s==="body"?n:new fe;o!==n&&(o.name=s,o.position.set(...i.get(s)),n.add(o));for(const[a,l]of r){const c=Gh(l,!1);if(!c)throw new Error("Character geometry could not be merged");Ee(o,c,a);for(const h of l)h.dispose()}}for(const s of e)s.dispose();return n}function zg(n,t,e){if(!n)return;const i=Math.sin(t)*e;for(const o of n.children){if(o.name.startsWith("leg")&&(o.rotation.x=(o.name.endsWith("-1")?-1:1)*i),o.name.startsWith("arm")){const a=o.name.endsWith("-1")?1:-1;o.rotation.x=a*i*.82,o.rotation.z=a*Math.abs(i)*.11}o.name==="head"&&(o.rotation.z=Math.sin(t*.5)*e*.035+Math.sin(t-.65)*e*.018,o.rotation.x=Math.sin(t*.5-.8)*e*.035)}const s=n.children.find(o=>o.name==="head"),r=n.children.find(o=>o.name==="hair");s&&r&&(r.rotation.x=s.rotation.x+Math.sin(t-1.1)*e*.018,r.rotation.y=s.rotation.y+Math.sin(t*.55)*e*.014,r.rotation.z=s.rotation.z+Math.sin(t-.9)*e*.026),n.position.y=Math.abs(Math.sin(t*2))*e*.022,n.rotation.z=Math.sin(t)*e*.018,n.rotation.x=Math.sin(t-.55)*e*.012}function Bh(n,t=null){const e=!t&&n==="hanako",i=Qn.find(E=>E.id===n)||Qn[0],s=t?.traits||{},r=!!s.masculine,o=!t||t.kind==="schoolgirl",a=t?.kind,l=!t||a==="schoolgirl"||a==="crawler",c=["robed","floating","shadow","aquatic"].includes(a),h=c&&!r,d=a==="skeletal",f=(E,L)=>t?parseInt(t[E],16):L,u=new fe;u.name=t?.name||(e?"Hanako-san":i.name);const m=d?12168598:f("skin",e?14078157:i.skin),_=o?new wh({color:m,roughness:.78,metalness:0,clearcoat:.035,clearcoatRoughness:.58,side:re,...kl()}):Kt(m,a==="doll"?.47:.82,d?{}:{map:kl().map}),g=Kt(9724765),p=Kt(3154473),b=Kt(f("hair",e?1249817:i.hair),.39),y=Kt(e?3156273:4470843,.56);Do??=Bg(),b.map=Do,b.bumpMap=Do,b.bumpScale=.002;const x=Kt(f("cloth",e?7548728:i.cloth),.88,{map:kn(),bumpMap:kn(),bumpScale:.018}),T=Kt(f("accent",e?10501184:i.trim),.69,{map:kn()}),A=Kt(t&&t.detail%3===0?f("cloth",14604231):14604231,.9,{map:kn()}),P=Kt(12171693,.87,{map:kn()}),w=Kt(12892062,.77),v=Kt(2566193,.94,{map:kn()}),M=Kt(2499883,.38),R=Kt(1514273),G=Kt(10783330,.36,{metalness:.55}),j=Kt(14272693),U=Kt(e?7811384:5849400,.38),z=Kt(16181193,.25,{emissive:7361083,emissiveIntensity:.24});for(const E of[-1,1]){if((a==="floating"||a==="shadow")&&t.detail%2===0)continue;const L=E*.092,Z=E*.012,ut=on(u,"leg"+E,[L,.91,0]);if(d){gt(ut,[L,.09,.047],[.055,.045,.11],w);for(let ht=0;ht<4;ht++)gt(ut,[L+(ht-1.5)*.024,.07,.143],[.012,.022,.047],w)}else gt(ut,[L,.039,.06+Z],[.078,.038,.158],R),gt(ut,[L,.074,.06+Z],[.073,.055,.146],M),Ft(ut,[[L-.051,.095,.09+Z],[L,.122,.095+Z],[L+.051,.095,.09+Z]],.009,M);Pe(ut,[L,.12,Z],[L,.52,.014],.046,.066,l?P:d?w:x),Pe(ut,[L,.48,.014],[L,.91,0],.065,.082,l?_:d?w:x),gt(ut,[L,.51,.014],[.066,.065,.066],d?w:l?_:x),Pe(ut,[L,.45,.014],[L,.49,.014],.068,.069,l?A:T)}if(l&&!r?pi(u,[[.69,.3,.205],[.74,.29,.2],[.88,.22,.15],[1,.17,.12]],x,.052):h?(pi(u,[[.1,.4,.28],[.26,.38,.26],[.59,.29,.2],[.84,.22,.15],[1.01,.17,.12]],x,.095),pi(u,[[.13,.405,.282],[.16,.401,.28]],T,.075)):d||pi(u,[[.7,.27,.18],[.78,.25,.17],[1,.17,.12]],x,.035),pi(u,[[.96,.188,.135],[1.015,.184,.133]],T),pi(u,[[1,.17,.12],[1.1,.172,.117],[1.26,.205,.135],[1.35,.203,.12],[1.39,.115,.086]],l?A:d?v:x),Pe(u,[0,1.36,0],[0,a==="longneck"?1.81:1.49,0],.057,.056,d?w:_),d){Ft(u,[[0,1.37,.105],[0,1.22,.146],[0,1.04,.12]],.016,w);for(let E=0;E<6;E++)for(const L of[-1,1]){const Z=1.34-E*.043,ut=.15-E*.008;Ft(u,[[0,Z,.141],[L*ut*.65,Z-.016,.12],[L*ut,Z-.028,.03],[L*ut*.8,Z-.015,-.07]],.012,w)}for(let E=0;E<8;E++)gt(u,[0,1.37-E*.042,-.119],[.026,.018,.023],w)}for(const E of[-1,1]){const L=[E*.188,1.32,0],Z=[E*.25,1.06,.018],ut=[E*.27,.87,.075],ht=on(u,"arm"+E,L),N=l?A:d?w:x,nt=l?_:d?w:x;gt(ht,L,[.073,.076,.075],N),Pe(ht,L,Z,.074,.052,N),gt(ht,Z,[.051,.053,.05],nt),Pe(ht,Z,ut,l?.05:.065,.032,nt),(!e||!l)&&Pe(ht,[E*.268,.9,.068],ut,.042,.041,T),gt(ht,[ut[0],.832,.08],[.036,.064,.025],_),gt(ht,[ut[0]-E*.029,.835,.095],[.013,.039,.014],_);const it=Kt(8020580,.9,{transparent:!0,opacity:.4});Ft(ht,[[E*.238,.99,.047],[E*.253,.953,.061],[E*.259,.925,.084],[E*.278,.887,.098]],.0025,it,!0),Ft(ht,[[E*.253,.953,.061],[E*.228,.931,.066],[E*.226,.905,.083]],.0018,it,!0),Ft(ht,[[E*.259,.925,.084],[E*.246,.906,.105],[E*.243,.884,.108]],.0016,it,!0);for(let dt=0;dt<4;dt++){const at=ut[0]+E*(dt-1.5)*.014;if(o){const wt=[.052,.067,.061,.048][dt],mt=.812-wt,St=.812-wt*.48;Pe(ht,[at,.812,.084],[at+E*.002,St,.092],.009,.007,_),Pe(ht,[at+E*.002,St,.092],[at+E*.004,mt,.095],.007,.005,_),gt(ht,[at+E*.004,mt+.009,.101],[.0045,.007,.0025],P)}else Pe(ht,[at,.809,.084],[at+E*.004,.77+Math.abs(dt-1)*.008,.09],.009,.006,_)}xi(u,[[E*.012,1.39,.086],[E*.119,1.37,.112],[E*.069,1.26,.146]],l?A:T),Ft(u,[[E*.115,1.366,.115],[E*.088,1.31,.141],[E*.069,1.26,.148]],.0025,T,!0),l&&!r?(gt(u,[E*.043,1.305,.143],[.044,.024,.015],T).rotation.z=E*.38,xi(u,[[E*.006,1.3,.15],[E*.027,1.3,.151],[E*.064,1.18,.143],[E*.039,1.2,.145]],T)):t?d||(xi(u,[[E*.015,1.38,.092],[E*.095,1.36,.105],[E*.064,1.23,.139]],T),Ft(u,[[E*.12,1.37,.095],[E*.15,1.22,.11],[E*.11,1.04,.11]],.009,T)):(xi(u,[[E*.015,1.38,.092],[E*.095,1.36,.105],[E*.064,1.23,.139]],T),Ft(u,[[E*.13,1.36,-.09],[E*.16,1.36,.05],[E*.15,1.19,.125],[E*.14,1.03,.075]],.018,T))}if(!d)for(let E=0;E<4;E++)gt(u,[0,1.22-E*.065,.134-E*.003],[.012,.012,.009],G);if(e||t?.id===1){const E=Kt(5189684,.98,{transparent:!0,opacity:.22});for(const L of[-1,1])Ft(u,[[L*.09,1.18,.145],[L*.115,1.14,.158],[L*.13,1.1,.17]],.0045,E,!0),Ft(u,[[L*.115,1.14,.158],[L*.08,1.12,.16]],.0028,E,!0),Ft(u,[[L*.145,.83,.215],[L*.16,.77,.224],[L*.17,.72,.224]],.0048,E,!0);for(const[L,Z,ut]of[[-.075,1.16,.012],[.08,1.09,.009],[-.14,.79,.011]]){const ht=gt(u,[L,Z,.151],[ut,ut*1.8,.004],E);ht.rotation.z=L*.8}}if(!e&&!t&&(Ee(u,new fn(.32,.43,.19,4,.065),x).position.set(0,1.17,-.185),Ee(u,new fn(.25,.19,.075,3,.035),T).position.set(0,1.1,-.285),Ft(u,[[-.13,1.22,-.28],[-.11,1.34,-.28],[0,1.38,-.27],[.11,1.34,-.28],[.13,1.22,-.28]],.006,G),Ft(u,[[-.1,1.17,-.325],[0,1.19,-.326],[.1,1.17,-.325]],.005,G),Ft(u,[[-.055,1.38,-.2],[-.048,1.43,-.21],[.048,1.43,-.21],[.055,1.38,-.2]],.012,T),gt(u,[.085,1.15,-.33],[.013,.025,.008],G)),(c||a==="masked")&&(Je(u,18,40,(E,L)=>{const Z=Math.PI*.48+L*Math.PI*1.04,ut=1.39-E*(c?.84:.46),ht=.17+E*(c?.25:.12),N=1+.06*E*Math.cos(L*Math.PI*18);return[ht*Math.sin(Z)*N,ut,ht*.76*Math.cos(Z)*N-.025]},x),gt(u,[0,1.355,.112],[.031,.037,.014],G),gt(u,[0,1.357,.126],[.016,.022,.009],T)),a==="aquatic")for(const E of[-1,1])for(let L=0;L<4;L++)xi(u,[[E*.2,1.3-L*.075,-.04],[E*(.34+L*.018),1.35-L*.085,-.13],[E*.22,1.22-L*.075,-.06]],T);if(a==="doll")for(const E of[-1,1])gt(u,[E*.27,.89,.075],[.038,.038,.035],G),gt(u,[E*.25,1.06,.018],[.052,.052,.052],_);if(a==="winged")for(const E of[-1,1]){Je(u,16,12,(L,Z)=>{const ut=E*(.14+L*.58),ht=1.3+L*.38-Z*(.22-.1*L),N=-.12-L*.2-.035*Math.sin(Math.PI*Z);return[ut,ht,N]},x);for(let L=0;L<8;L++){const Z=gt(u,[E*(.25+L*.063),1.35+L*.038,-.16-L*.023],[.036,.18-L*.008,.022],T);Z.rotation.z=-E*(.65+L*.065)}}if(a==="statue"&&(/Ninomiya|sách/i.test(t.name+" "+t.description)||t.detail%4===0)){const E=Ee(u,new fn(.25,.17,.065,3,.012),T);E.position.set(0,1.15,.19),E.rotation.z=-.12;const L=Ee(u,new fn(.225,.145,.05,3,.009),w);L.position.set(0,1.15,.208),L.rotation.z=-.12,Ft(u,[[-.11,1.13,.18],[0,1.1,.22],[.11,1.12,.18]],.022,_)}const I=on(u,"head",[0,1.45,0]),F=on(u,"hair",[0,1.45,0]),H=_.clone();H.vertexColors=!0;const ot=pi(I,o?[[1.43,.014,.035],[1.45,.052,.064],[1.49,.086,.092],[1.54,.112,.112],[1.61,.132,.128],[1.69,.139,.133],[1.76,.132,.127],[1.82,.105,.108],[1.86,.062,.073],[1.88,.008,.012]]:[[1.46,.035,.056],[1.48,.075,.095],[1.52,.114,.123],[1.59,.143,.142],[1.67,.151,.145],[1.75,.141,.137],[1.81,.103,.103],[1.84,.014,.015]],H),k=ot.geometry.attributes.position,J=[],rt=new jt(1,.72,.65);for(let E=0;E<k.count;E++){const L=Math.abs(k.getX(E)),Z=k.getY(E),ut=k.getZ(E),ht=Math.exp(-Math.pow((L-.086)/.046,2)-Math.pow((Z-1.605)/.035,2))*Math.max(0,ut/.145)*(o?.28:.65),N=new jt(1,1,1).lerp(rt,ht);J.push(N.r,N.g,N.b)}ot.geometry.setAttribute("color",new Vt(J,3));const bt=Kt(8416882,.91,{transparent:!0,opacity:o?.19:.31});for(const E of[-1,1])Ft(I,[[E*.071,1.708,.125],[E*.1,1.681,.115],[E*.112,1.645,.098],[E*.136,1.62,.072]],.0026,bt,!0),Ft(I,[[E*.1,1.681,.115],[E*.091,1.655,.119],[E*.097,1.633,.111]],.0016,bt,!0),Ft(I,[[E*.111,1.646,.098],[E*.095,1.632,.112],[E*.085,1.609,.116]],.0014,bt,!0);if(!s.faceless){for(const E of[-1,1]){if(o?(gt(I,[E*.139,1.649,-.002],[.018,.032,.02],_),Ft(I,[[E*.137,1.664,.014],[E*.146,1.65,.018],[E*.139,1.637,.013]],.0024,g,!0)):gt(I,[E*.145,1.605,0],[.022,.04,.026],_),Ft(I,[[E*.162,1.63,.013],[E*.168,1.615,.019],[E*.162,1.589,.014]],.003,g,!0),s.eyeless){const ut=gt(I,[E*.062,1.665,.137],[.041,.026,.012],t.id===171?z:p);ut.rotation.y=E*.28;continue}const L=new fe;I.add(L),L.position.set(E*.062,1.665,o?.128:.132),L.rotation.y=E*(o?.16:.28);const Z=Kt(4798780,.94,{transparent:!0,opacity:o?.2:.37});gt(I,[E*.064,1.635,.129],o?[.034,.008,.007]:[.045,.014,.012],Z),o?(gt(L,[0,0,0],[.03,.014,.01],j),gt(L,[0,0,.008],[.0095,.0105,.0045],U),gt(L,[0,5e-4,.011],[.0042,.0062,.0027],p),gt(L,[-.003,.004,.013],[.0018,.0018,.0014],z),Ft(L,[[-.029,0,.003],[-.015,.01,.006],[0,.012,.007],[.016,.009,.006],[.029,0,.003]],.0022,g,!0),Ft(L,[[-.027,-.002,.003],[-.012,-.009,.005],[.012,-.009,.005],[.027,-.002,.003]],.0017,g,!0)):(Fl(L,.043,.022,p,.007),Fl(L,.038,.0165,j,.009),gt(L,[0,0,.012],[.014,.015,.006],U),gt(L,[0,.001,.018],[.0065,.011,.004],p),gt(L,[-.004,.008,.022],[.0035,.0035,.0025],z),gt(L,[.006,-.006,.02],[.0018,.0018,.0015],z),Ft(L,[[-.038,.002,.011],[0,.02,.012],[.037,.002,.011]],.0027,p,!0),Ft(L,[[E*.03,.009,.011],[E*.04,.011,.01],[E*.049,.018,.008]],.0025,p,!0),Ft(L,[[-.029,-.014,.008],[0,-.019,.008],[.028,-.014,.008]],.0017,g,!0)),Ft(I,[[E*.023,1.701,.142],[E*.058,1.713,.137],[E*.099,1.701,.116]],.0035,b,!0),Ft(I,[[E*.093,1.635,.116],[E*.111,1.63,.104]],.0025,g,!0)}if(o){const E=gt(I,[0,1.635,.139],[.014,.042,.021],_);E.rotation.x=-.08,gt(I,[0,1.606,.154],[.023,.016,.024],_);for(const L of[-1,1])gt(I,[L*.01,1.6,.171],[.005,.003,.003],g),gt(I,[L*.035,1.612,.139],[.01,.008,.008],_);gt(I,[0,1.558,.133],[.02,.0045,.004],g),Ft(I,[[-.026,1.559,.129],[-.012,1.561,.135],[0,1.559,.137],[.012,1.561,.135],[.026,1.559,.129]],.0022,g,!0)}else{gt(I,[0,1.635,.14],[.012,.031,.012],_),gt(I,[0,1.612,.15],[.014,.015,.016],_);for(const E of[-1,1])gt(I,[E*.011,1.604,.145],[.009,.008,.01],_),Ft(I,[[E*.006,1.601,.152],[E*.011,1.6,.15],[E*.016,1.603,.145]],.0018,g,!0);gt(I,[0,1.551,.129],[.021,.006,.006],g),Ft(I,[[-.029,1.558,.123],[-.011,1.56,.132],[0,1.558,.135],[.011,1.56,.132],[.029,1.558,.123]],.003,g,!0)}}if(a==="masked"&&!s.faceless&&!s.eyeless)if(/miệng|khẩu trang|rạch/i.test(t.description)){Ft(I,[[-.105,1.571,.098],[-.062,1.551,.126],[0,1.55,.138],[.062,1.551,.126],[.105,1.571,.098]],.006,g,!0);for(const E of[-1,1])for(let L=0;L<3;L++)Ft(I,[[E*(.06+L*.014),1.553+L*.006,.125-L*.009],[E*(.064+L*.014),1.565+L*.006,.125-L*.009]],.002,G)}else{const E=Kt(t.detail%2?12826783:f("accent",10190944),.49,{metalness:.12});Je(I,20,24,(L,Z)=>{const ut=(Z*2-1)*(.105+.037*Math.sin(Math.PI*L)),ht=1.49+L*.29;return[ut,ht,.192-.055*Math.pow(ut/.145,2)-.015*Math.pow((L-.55)*2,2)]},E);for(const L of[-1,1]){const Z=gt(I,[L*.061,1.667,.179],[.034,.018,.007],p);Z.rotation.y=L*.3,Ft(I,[[L*.024,1.693,.188],[L*.065,1.696,.181],[L*.103,1.677,.162]],.003,G),Ft(I,[[L*.102,1.632,.159],[L*.082,1.602,.176],[L*.07,1.582,.18]],.003,G)}Ft(I,[[-.046,1.545,.178],[0,1.538,.183],[.046,1.545,.178]],.004,p,!0)}if(a==="doll")for(const E of[-1,1])Ft(I,[[E*.124,1.62,.087],[E*.117,1.56,.092],[E*.08,1.5,.105]],.0025,g),gt(I,[E*.096,1.604,.116],[.019,.014,.005],T);if(d){for(const E of[-1,1])gt(I,[E*.06,1.665,.151],[.04,.028,.01],p).rotation.y=E*.24,gt(I,[E*.106,1.602,.104],[.035,.025,.025],w);for(let E=-2;E<=2;E++)gt(I,[E*.017,1.549,.132],[.007,.021,.008],w)}if(s.horns)for(const E of[-1,1]){const L=E*(t.id===97?0:.085);if(gt(I,[L,1.79,.025],[.047,.042,.047],G),Ft(I,[[L,1.79,.025],[L+E*.027,1.87,.005],[L+E*.058,1.98,-.026],[L+E*.052,2.045,-.044]],.034,w,!0),t.id===97)break}if(s.manyEyes){for(let E=0;E<5;E++)for(const L of[-1,1]){const Z=L*(.025+E*.024),ut=1.735-E%2*.012;gt(I,[Z,ut,.146-Math.abs(Z)*.23],[.016,.009,.008],j),gt(I,[Z,ut,.154-Math.abs(Z)*.23],[.005,.007,.004],U)}for(const E of[-1,1])for(let L=0;L<3;L++)gt(u,[E*(.22+L*.012),1.06-L*.065,.055],[.013,.019,.01],j),gt(u,[E*(.22+L*.012),1.06-L*.065,.065],[.005,.009,.004],U)}if(s.clown){gt(I,[0,1.618,.166],[.032,.03,.03],T);for(const E of[-1,1])gt(I,[E*.102,1.605,.113],[.028,.02,.009],T),Ft(I,[[E*.06,1.71,.14],[E*.063,1.75,.13]],.006,T,!0)}if([43,70,100,145].includes(t?.id))if(t.id===43){const E=gt(I,[0,1.624,.205],[.03,.033,.11],T);E.rotation.x=.1}else{gt(I,[0,1.625,.174],[.102,.135,.067],_),gt(I,[0,1.575,.235],[.092,.06,.073],T);for(const E of[-1,1])if(gt(I,[E*.056,1.58,.283],[.019,.015,.012],p),t.id===70||t.id===100)Ft(I,[[E*.085,1.76,.01],[E*.18,1.82,-.01],[E*.22,1.93,-.03]],.032,w,!0);else{const L=gt(I,[E*.1,1.83,-.01],[.034,.09,.038],b);L.rotation.z=-E*.35}}if(t?.id===181)for(let E=0;E<3;E++)for(const L of[-1,1])for(let Z=0;Z<2;Z++)gt(I,[L*(.041+Z*.041),1.55+E*.032,.178-Z*.012],[.008,.009,.006],p);if(t?.id===184){gt(I,[0,1.559,.183],[.031,.055,.012],p);for(const E of[-1,1])gt(I,[E*.072,1.666,.174],[.041,.022,.009],p).rotation.z=E*.3}if([178,218].includes(t?.id)&&Je(I,14,42,(E,L)=>{const Z=.83+L*(Math.PI*2-1.66),ut=.165+E*.012;return[ut*Math.sin(Z),1.8-E*.32,ut*.94*Math.cos(Z)-.005]},A),s.hat){const E=Ee(I,new Ve(.255,.255,.025,48),x);E.position.set(0,1.82,0),E.scale.z=1.08,Ee(I,new Ve(.145,.17,.17,40),x).position.set(0,1.9,-.005),Ee(I,new Ve(.165,.174,.035,40),T).position.set(0,1.84,-.005)}t?.id===167&&(Ee(I,new si(.037,.008,10,32),G).position.set(.062,1.665,.151),Ft(I,[[.062,1.69,.157],[.062,1.665,.159],[.079,1.659,.157]],.003,p));const K=t?t.kind==="crawler"?.25:t.crown%3/2:e?.43:i.hairLength;function lt(E,L){const Z=cn.smoothstep(Math.cos(L),.13,.85),ut=(r?1.68:1.06+K*.01+(1-K)*.39)+(r?.1:.65-(1-K)*.39)*Z+.012*Math.sin(L*7+.5),ht=1.875*(1-E)+ut*E,N=Math.sqrt(Math.max(.001,1-Math.pow(Math.max(0,ht-1.65)/.226,2))),nt=1+Math.max(0,1.52-ht)*.15;return[.173*N*nt*Math.sin(L),ht,.164*N*Math.cos(L)-.009-Math.max(0,1.55-ht)*.28]}if(!d&&!s.bald&&!s.headless){Je(F,20,72,(E,L)=>lt(1-E,L*Math.PI*2+Math.PI),b);for(let E=0;E<18;E++){const L=.9+E*(Math.PI*2-1.8)/17;Je(F,14,4,(Z,ut)=>{const ht=L+(ut-.5)*.16*Math.sin(Math.PI*Z)+.025*Math.sin(Z*3+E),N=lt(.08+.9*Z,ht),nt=.003+.004*Math.sin(Math.PI*ut)*Math.sin(Math.PI*Z);return N[0]+=Math.sin(ht)*nt,N[2]+=Math.cos(ht)*nt,N},b)}if(e||t&&l&&!r)for(let E=0;E<9;E++){const L=(E-4)*.025,Z=.005*Math.sin(E*1.9);Je(F,12,4,(ut,ht)=>{const N=.015*(.3+.7*Math.sin(Math.PI*ut)),nt=L+(ht-.5)*N*2+.008*ut*ut;return[nt,1.795-ut*(.092+Z),.105+.051*ut+.009*Math.sin(Math.PI*ut)-nt*nt*2]},b)}for(let E=0;E<38;E++){const L=(E+.3)*Math.PI*2/38,Z=[];for(let ut=0;ut<=7;ut++){const ht=lt(.08+ut*.92/7,L+.018*Math.sin(ut*.5+E));ht[0]*=1.012,ht[2]=ht[2]*1.012,Z.push(ht)}Ft(F,Z,E%4===0?.0027:.0015,E%4===0?y:b,!0)}for(const E of[-1,1]){for(let L=0;L<(r?0:3);L++){const Z=E*(.126+L*.013);Ft(F,[[Z,1.75,.071-L*.035],[Z*1.1,1.55,.08-L*.04],[Z*1.12,1.28,-.025-L*.04],[Z*1.03,1.08+(1-K)*.34,-.055-L*.04]],.012,L===1?y:b,!0)}t&&t.detail%2===0&&(Ft(F,[[E*.123,1.737,.106],[E*.146,1.716,.088]],.006,T,!0),gt(F,[E*.148,1.71,.088],[.012,.016,.009],G))}if((a==="robed"||a==="shadow")&&!r&&!s.hat&&Je(I,18,40,(E,L)=>{const Z=.86+L*(Math.PI*2-1.72),ut=1.87-E*.47,ht=.19*Math.sqrt(Math.max(.04,1-Math.pow(Math.max(0,ut-1.65)/.225,2)))+E*.025;return[ht*Math.sin(Z),ut,ht*.95*Math.cos(Z)-.014]},x),a==="aquatic")for(const E of[-1,1])for(let L=0;L<3;L++)xi(I,[[E*.14,1.69-L*.035,.025],[E*(.23+L*.013),1.7-L*.042,-.075],[E*.15,1.63-L*.035,-.025]],T)}s.headless&&u.remove(I);const V=hs(u);if(o){const E=V.getObjectByName("head"),L=V.getObjectByName("hair");E&&E.scale.setScalar(.62),L&&L.scale.setScalar(.62)}return V}function lc(n="student"){return Io.has(n)||Io.set(n,Bh(n)),Io.get(n).clone(!0)}const mn=new Map,Xi=new Map;function Vg(n){const t=(n.name+" "+n.description).toLowerCase(),e=/kitsune|gumiho|hồ ly/.test(t),i=/mèo|cat|nekomata|bakeneko|kasha|beom/.test(t),s=/wendigo/.test(t),r=/tikbalang|long horse|ngựa cổ/.test(t),o=/nure-onna/.test(t),a=n.id===174,l=/dog|chó|chupacabra/.test(t),c=/beom/.test(t),h=new fe,d=Kt(parseInt(n.cloth,16),.87,{map:kn()}),f=Kt(parseInt(n.hair,16),.82,{map:kn()}),u=Kt(parseInt(n.skin,16),.8),m=Kt(parseInt(n.accent,16),.73),_=Kt(2498857,.55),g=Kt(13871980,.28,{emissive:6504991,emissiveIntensity:.32}),p=o?m:d;if(o){const b=[];for(let y=0;y<=22;y++){const x=y/22,T=x*Math.PI*3.5,A=.45*(1-x*.58);b.push([Math.cos(T)*A,.13+x*.56,Math.sin(T)*A])}b.push([0,.88,.18],[0,1.02,.33]),Ft(h,b,.105,p),gt(h,[0,1.04,.38],[.15,.19,.15],u);for(const y of[-1,1])gt(h,[y*.068,1.075,.505],[.035,.022,.016],g);Ft(h,[[-.065,.985,.498],[0,.974,.515],[.065,.985,.498]],.007,_,!0)}else{const b=s?1.33:r?1.22:1,y=.56*b;gt(h,[0,y,-.08],[.245,.235*b,.49],p),gt(h,[0,y+.025,.23],[.23,.26*b,.245],p),gt(h,[0,y,-.36],[.245,.24*b,.23],p),gt(h,[0,y-.13,.02],[.18,.13,.35],u);for(const v of[-1,1])for(const M of[!1,!0]){const R=M?.25:-.36,G=v*.16,j=y-.03,U=on(h,"paw"+(M?"F":"B")+v,[G,j,R]),z=[G*1.08,j*.49,R+(M?.015:.09)],I=[G*1.1,.115,R+(M?.04:-.035)];gt(U,[G,j-.06,R],[M?.085:.115,.15,.12],p),Pe(U,[G,j-.03,R],z,.09,.062,p),gt(U,z,[.067,.072,.067],p),Pe(U,z,I,.062,.043,p),gt(U,[I[0],.082,I[2]+.035],[.075,.071,.112],f);for(let F=0;F<3;F++)gt(U,[I[0]+(F-1)*.042,.062,I[2]+.105],[.025,.04,.046],u)}const x=y+.15+(a?.72:0),T=.46+(a?.3:0),A=r||l;if(a){Pe(h,[0,y+.08,.23],[0,x-.05,T-.04],.15,.095,p);for(let v=0;v<7;v++){const M=v/7;gt(h,[0,y+.19+M*.66,.14+M*.53],[.045,.09,.065],f)}}const P=on(h,"beastHead",[0,x-.06,T-.12]);gt(P,[0,x,T],[.215,.208*b,.21],p),gt(P,[0,x-.065,T+(A?.19:.13)],[A?.145:.15,.106,.16],u),gt(P,[0,x-.018,T+(A?.325:.266)],[.09,.058,.056],_),Ft(P,[[-.105,x-.105,T+.23],[0,x-.124,T+.27],[.105,x-.105,T+.23]],.008,_,!0);for(const v of[-1,1]){const M=gt(P,[v*.146,x+.032,T+.139],[.079,.057,.04],_);M.rotation.y=v*.5;const R=gt(P,[v*.151,x+.037,T+.166],[.046,.034,.024],g);if(R.rotation.y=v*.5,gt(P,[v*.157,x+.039,T+.185],[.012,.025,.009],_),gt(P,[v*.151,x+.053,T+.188],[.008,.008,.006],u),s){Ft(P,[[v*.1,x+.13,T],[v*.18,x+.36,T-.06],[v*.3,x+.57,T-.13]],.033,u,!0);for(let G=0;G<2;G++)Ft(P,[[v*(.15+G*.06),x+.31+G*.1,T-.04-G*.04],[v*(.27+G*.08),x+.41+G*.14,T-.03-G*.04]],.019,u,!0)}else Je(P,12,12,(G,j)=>{const U=(1-G)*.084;return[v*(.12+G*(e?.095:.045))+(j*2-1)*U,x+.115+G*(r||i||e?.25:.16),T-.04-.035*Math.sin(j*Math.PI)*(1-G)-G*.045]},f),Je(P,10,10,(G,j)=>{const U=(1-G)*.054;return[v*(.12+G*(e?.095:.045))+(j*2-1)*U,x+.14+G*(r||i||e?.21:.12),T-.027-G*.041]},m);if(i||e)for(let G=0;G<3;G++)Ft(P,[[v*.07,x-.071+G*.012,T+.22],[v*.2,x-.07+G*.017,T+.23],[v*(.33+G*.025),x-.1+G*.032,T+.21]],.0035,u,!0)}const w=/gumiho/.test(t)?9:e?3:/nekomata/.test(t)?2:1;for(let v=0;v<w;v++){const M=w===1?0:(v-(w-1)/2)/(w-1),R=on(h,"tail"+v,[0,y,-.49]);Ft(R,[[0,y,-.48],[M*.18,y+.09,-.69],[M*.66,y+.18+Math.abs(M)*.22,-.91],[M*.9,y+.36+Math.abs(M)*.32,-.99],[M*1.03,y+.43+Math.abs(M)*.34,-.91]],e?.075:.045,f,!0)}if(c||i||e)for(const v of[-1,1])for(let M=0;M<5;M++){const R=-.38+M*.15;Ft(h,[[v*.04,y+.218,R-.035],[v*.15,y+.17,R],[v*.228,y+.025,R+.035]],c?.018:.009,f,!0)}if(/nue/.test(t))for(const v of[-1,1])for(let M=0;M<6;M++){const R=gt(h,[v*(.24+M*.052),y+.16+M*.025,-.16-M*.045],[.039,.15,.035],m);R.rotation.z=-v*.72}}return hs(h)}function Hg(n){const t=new fe,e=Kt(parseInt(n.cloth,16),.43,{metalness:.18}),i=Kt(parseInt(n.hair,16),.54),s=Kt(parseInt(n.accent,16),.56),r=Kt(parseInt(n.skin,16),.8),o=Kt(12284484,.25,{emissive:6827029,emissiveIntensity:.45});gt(t,[0,.52,-.28],[.3,.27,.39],e),gt(t,[0,.48,.16],[.23,.18,.24],e);for(let a=0;a<5;a++)for(const l of[-1,1]){const c=-.54+a*.11;Ft(t,[[0,.77,c],[l*.13,.74,c+.02],[l*.25,.62,c+.04]],.012,s,!0)}for(const a of[-1,1])for(let l=0;l<4;l++){const c=.28-l*.19,h=on(t,"spiderLeg"+a+"_"+l,[a*.15,.47,c]),d=[a*(.48+l*.055),.72-l*.025,c+(1.5-l)*.15],f=[a*(.71+l*.035),.045,c+(1.5-l)*.23];Pe(h,[a*.15,.47,c],d,.065,.043,e),gt(h,d,[.05,.05,.05],i),Pe(h,d,f,.039,.015,i),gt(h,f,[.035,.024,.058],i)}if(n.id===30){gt(t,[0,.69,.18],[.16,.23,.13],s);const a=on(t,"beastHead",[0,.83,.2]);gt(a,[0,.94,.21],[.12,.15,.11],r),gt(a,[0,1.02,.17],[.13,.11,.12],i);for(const l of[-1,1])gt(a,[l*.048,.96,.304],[.023,.014,.009],o)}else for(let a=0;a<3;a++)for(const l of[-1,1])gt(t,[l*(.035+a*.054),.54-a*.025,.36-a*.016],[.028,.025,.022],o);return hs(t)}function Wg(n){const t=new fe,e=Kt(6308658,.67,{map:kn()}),i=Kt(2828072,.45,{metalness:.18}),s=Kt(10127729,.35,{metalness:.55}),r=Kt(12629924,.79),o=Kt(1841696,.48),a=Kt(2368810,.8),l=(m,_,g,p,b=.025)=>{const y=Ee(m,new fn(...g,4,b),p);return y.position.set(..._),y};l(t,[0,.07,0],[.92,.1,.52],e);for(const m of[-1,1])l(t,[m*.32,.035,.14],[.12,.07,.18],i);l(t,[0,.31,0],[.24,.44,.23],i),l(t,[0,.91,0],[1.1,.91,.53],e,.075),l(t,[-.105,.93,.267],[.83,.73,.065],i,.055);const c=128,h=new Uint8Array(c*c*4);for(let m=0;m<c;m++)for(let _=0;_<c;_++){const g=(m*c+_)*4,b=72+(_*73+m*151+_*m*19)%43/43*55+18*Math.sin(m*.44)-(m%3===0?21:0);h.set([b*.83,b,b*.93,255],g)}const d=new Hn(h,c,c,Te);d.needsUpdate=!0;const f=Kt(12043702,.3,{map:d,emissive:5400924,emissiveMap:d,emissiveIntensity:.7});l(t,[-.105,.93,.307],[.73,.63,.045],f,.075);for(let m=0;m<2;m++){const _=Ee(t,new Ve(.058,.058,.045,24),s);_.rotation.x=Math.PI/2,_.position.set(.434,1.17-m*.16,.286),l(t,[.434,1.17-m*.16,.314],[.012,.065,.012],i,.005)}for(let m=0;m<7;m++)l(t,[.432,.59+m*.031,.274],[.13,.012,.018],a,.004);const u=on(t,"apparition",[-.1,.91,.34]);gt(u,[-.1,.82,.35],[.2,.12,.09],r),gt(u,[-.1,1.01,.37],[.116,.15,.073],r);for(let m=0;m<13;m++){const _=-.1+(m-6)*.016;Ft(u,[[_,1.12,.375],[_-.013,1.05,.438],[_+.014,.93,.447],[_+.035,.8-m%3*.025,.415]],.016,o,!0)}for(const m of[-1,1]){const _=on(t,"tvHand"+m,[-.1+m*.18,.82,.34]);Pe(_,[-.1+m*.18,.82,.35],[-.1+m*.25,.75,.44],.036,.025,r),gt(_,[-.1+m*.25,.74,.45],[.033,.049,.022],r);for(let g=0;g<4;g++)Pe(_,[-.1+m*.25+(g-1.5)*.014,.72,.45],[-.1+m*.25+(g-1.5)*.018,.68-Math.abs(g-1)*.009,.46],.009,.005,r)}return hs(t)}function jg(n){if(!Xi.has(n.id)){const t=[30,75].includes(n.id)?Hg(n):n.kind==="screen"?Wg():Vg(n);t.scale.set(n.width,n.height,n.width),t.userData.creature=!0,t.userData.screen=n.kind==="screen",Xi.size>=12&&Xi.delete(Xi.keys().next().value),Xi.set(n.id,t)}return Xi.get(n.id).clone(!0)}function Xg(n){if(!mn.has(n.id)){if(Fg.has(n.id)){const r=Gg(n,{mesh:Ee,oval:gt,line:Ft,limb:Pe,patch:xi,surface:Je,mat:Kt,rigPart:on,mergeCharacter:hs});return r.scale.set(n.width,n.height,n.width),r.userData.relic=!0,mn.size>=12&&mn.delete(mn.keys().next().value),mn.set(n.id,r),r.clone(!0)}const t=Bh("hanako",n);if(n.traits?.floatingHead){const r=t.getObjectByName("head");for(const l of[...t.children])l!==r&&t.remove(l);r.position.y=.95;const o=new fe,a=Kt(parseInt(n.accent,16),.8,{transparent:!0,opacity:.65,depthWrite:!1});for(let l=0;l<9;l++){const c=l*Math.PI*2/9;Je(o,18,4,(h,d)=>{const f=.1+h*.08,u=c+h*.8;return[Math.sin(u)*f+(d-.5)*.046*(1-h),.99-h*(.46+l%3*.08),Math.cos(u)*f-h*.06]},a)}t.add(hs(o))}const e=new fe;if(n.kind==="crawler"){const r=new fe;if(r.name="crawlPose",r.position.set(0,.32,-.28),r.rotation.x=1.03,t.position.y=-.93,/không chân|cụt chân/i.test(n.description))for(const o of[...t.children])o.name.startsWith("leg")&&t.remove(o);else for(const o of t.children)o.name.startsWith("leg")&&(o.rotation.x=.8);for(const o of t.children)o.name.startsWith("arm")&&(o.rotation.x=-1.85),o.name==="head"&&(o.rotation.x=-.92);r.add(t),e.add(r)}else{if(n.kind==="longneck"){t.getObjectByName("head").position.y+=.32;const r=t.getObjectByName("hair");r&&(r.position.y+=.32)}if(n.kind==="child"){const r=t.getObjectByName("head"),o=t.getObjectByName("hair");r.scale.multiplyScalar(1.12),o&&o.scale.multiplyScalar(1.12)}if((n.kind==="floating"||n.kind==="shadow")&&(t.position.y=.06),n.kind==="statue"){t.position.y=.09;const r=Kt(parseInt(n.skin,16),.79),o=Ee(e,new Ve(.39,.43,.09,32),r);o.position.y=.045;const a=Ee(e,new Ve(.41,.41,.022,32),r);a.position.y=.084}e.add(t)}const i=n.kind==="child"?.74:n.kind==="tall"?1.25:1,s=n.kind==="tall"?.85:n.width;e.scale.set(s,n.height*i,s),e.userData.spectralFigure=!0,e.userData.crawler=n.kind==="crawler",e.userData.stone=n.kind==="statue",e.userData.motionMode=n.mode,e.userData.motionPhase=n.id%31*.81,mn.size>=12&&mn.delete(mn.keys().next().value),mn.set(n.id,e)}return mn.get(n.id).clone(!0)}function zh(n,t){if(n?.userData.relic){for(const c of n.children)c.name.startsWith("relicFloat")&&(c.rotation.z=Math.sin(t*1.6)*.065,c.rotation.x=Math.cos(t*1.2)*.025);return}if(n?.userData.creature){for(const c of n.children){if(c.name.startsWith("paw")){const h=c.name.endsWith("-1")?-1:1,d=c.name.includes("F")?1:-1;c.rotation.x=h*d*Math.sin(t*4.5)*.24}if(c.name.startsWith("tail")&&(c.rotation.y=Math.sin(t*2.3+Number(c.name.slice(4))*.22)*.18),c.name.startsWith("spiderLeg")){const h=Number(c.name.split("_").at(-1)),d=c.name.includes("-1")?-1:1;c.rotation.z=d*Math.sin(t*4+h*1.6)*.075}c.name==="beastHead"&&(c.rotation.y=Math.sin(t*1.7)*.075),c.name==="apparition"&&(c.rotation.x=Math.sin(t*1.9)*.08),c.name.startsWith("tvHand")&&(c.rotation.x=Math.sin(t*2.1)*.11)}return}if(!n?.userData.spectralFigure)return;const e=n.userData.crawler,i=e?n.children.find(c=>c.name==="crawlPose"):null,s=e?i?.children[0]:n.children.find(c=>c.isGroup);if(!s||n.userData.stone)return;const r=n.userData.motionMode,o=Math.sin(t*(e?5.3:2.4));for(const c of s.children){const h=c.name.endsWith("-1")?-1:1;if(c.name.startsWith("arm")&&(c.rotation.x=e?-1.85+h*o*.38:h*o*.11),c.name.startsWith("leg")&&(c.rotation.x=e?.8+h*o*.18:h*o*.13),c.name==="head"){const d=r==="pulse"?Math.sin(t*8.5+n.userData.motionPhase)*.07:Math.sin(t*.8+n.userData.motionPhase)*.025;c.rotation.x=e?-.92+o*.11:o*.035,c.rotation.y=d}}const a=s.children.find(c=>c.name==="head"),l=s.children.find(c=>c.name==="hair");a&&l&&(l.rotation.x=a.rotation.x+Math.sin(t*2.1+n.userData.motionPhase)*.022,l.rotation.y=a.rotation.y+Math.sin(t*1.3+n.userData.motionPhase)*.025,l.rotation.z=a.rotation.z+Math.sin(t*1.7+n.userData.motionPhase)*.03),e&&i&&(s.position.y=-.93+Math.abs(o)*.042,s.rotation.z=Math.sin(t*2.65)*.025,i.rotation.z=Math.sin(t*2.65+.7)*.045)}function qg(n){const t=n.geometry;if(!Array.isArray(n.material)||t.groups.length<2)return;const e=t.index?t.toNonIndexed():t,i=new Map;for(const l of e.groups){const c=n.material[l.materialIndex];!c||!l.count||(i.has(c)||i.set(c,[]),i.get(c).push(l))}if(!i.size){e!==t&&e.dispose();return}const s=[...i.values()].flat().reduce((l,c)=>l+c.count,0),r=new ge;for(const[l,c]of Object.entries(e.attributes)){const h=c.itemSize,d=new c.array.constructor(s*h);let f=0;for(const u of i.values())for(const m of u)d.set(c.array.subarray(m.start*h,(m.start+m.count)*h),f*h),f+=m.count;r.setAttribute(l,new ze(d,h,c.normalized))}let o=0,a=0;for(const l of i.values()){const c=l.reduce((h,d)=>h+d.count,0);r.addGroup(o,c,a++),o+=c}n.geometry=r,n.material=[...i.keys()],e!==t&&e.dispose(),t.dispose()}function Yg(n,t){const e=new Sn().setFromObject(n),i=e.getSize(new O);if(i.y<.1)return;const s=i.y,r=e.min.y,o=(e.min.x+e.max.x)/2,a=e.min.z+i.z*.79,l=(e.min.z+e.max.z)/2,c=Math.min(i.x*.5,s*.29),h=(w,v,M)=>new O(w,v,M),d=(w,v,M=0,R=0)=>new Me({color:w,roughness:v,metalness:M,emissive:R,emissiveIntensity:.4,side:re}),f=d(11050631,.85),u=d(8417629,.42,.48),m=d(2695721,.73),_=d(parseInt(t.accent,16),.71),g=d(13019006,.39,.12,7092258),p=new Map;function b(w,v,M,R,G){const j=new ae,U=new ni;if(G&&U.setFromEuler(new $e(...G)),j.compose(h(...M),U,h(...R)),w.applyMatrix4(j),w.index){const z=w.toNonIndexed();w.dispose(),w=z}for(const z of Object.keys(w.attributes))["position","normal","uv"].includes(z)||w.deleteAttribute(z);w.attributes.normal||w.computeVertexNormals(),w.attributes.uv||w.setAttribute("uv",new ze(new Float32Array(w.attributes.position.count*2),2)),p.has(v)||p.set(v,[]),p.get(v).push(w)}const y=(w,v,M,R,G,j,U)=>b(new Gs(1,12,8),U,[w,v,M],[R,G,j]),x=(w,v,M,R,G=M)=>{const j=h(...w),U=h(...v),z=U.clone().sub(j),I=new ni().setFromUnitVectors(h(0,1,0),z.clone().normalize()),F=new $e().setFromQuaternion(I);b(new Ve(G,M,z.length(),8),R,j.addScaledVector(z,.5).toArray(),[1,1,1],[F.x,F.y,F.z])},T=w=>r+s*w,A=w=>o+c*w;if(t.kind==="screen"){for(let w=0;w<10;w++){const v=T(.49+w*.042);x([A(-.72),v,a+.008],[A(.72),v,a+.008],s*.0015,m)}for(const w of[-1,1])x([A(w*.85),T(.42),a],[A(w*.85),T(.94),a],s*.012,u);y(A(.68),T(.39),a,s*.013,s*.013,s*.009,g)}else if(t.kind==="beast")for(const w of[-1,1]){x([A(w*.48),T(.89),l+i.z*.23],[A(w*.61),T(1.02),l+i.z*.19],s*.038,f,s*.004);for(let v=0;v<3;v++)x([A(w*(.28+v*.15)),T(.045),a],[A(w*(.29+v*.15)),T(.015),a+s*.05],s*.012,f,s*.002)}else if(t.kind==="skeletal"){for(let w=0;w<5;w++)for(const v of[-1,1]){const M=T(.53+w*.042),R=c*(.46+w*.065);x([o,M,a],[o+v*R,M-s*.023,a-s*.012],s*.009,f,s*.006)}x([o,T(.51),a],[o,T(.75),a],s*.012,u)}else if(t.kind==="masked"||t.kind==="doll")for(const w of[-1,1]){for(let v=0;v<3;v++){const M=A(w*(.18+v*.14));x([M,T(.84),a],[M+s*.009,T(.855),a],s*.003,u)}y(A(w*.62),T(.78),a,s*.013,s*.013,s*.009,_)}else{for(const v of[-1,1]){x([A(v*.5),T(.73),a],[A(v*.11),T(.64),a+s*.008],s*.006,_);for(let M=0;M<3;M++)y(A(v*.34),T(.54+M*.045),a,s*.008,s*.008,s*.006,u)}if(["robed","shadow","floating","aquatic","winged"].includes(t.kind))for(let v=0;v<7;v++){const M=A((v-3)*.22),R=.3+(t.id*17+v*13)%11*.008;x([M,T(.43),l+i.z*.27],[M+s*.009,T(R),l+i.z*.26],s*.024,_,s*.002)}if(t.kind==="schoolgirl"||t.kind==="longneck"){const v=t.id%2?1:-1;x([A(v*.44),T(.89),a],[A(v*.67),T(.88),a],s*.006,u),y(A(v*.66),T(.88),a,s*.013,s*.013,s*.008,_)}}const P=new fe;P.name="Surface details";for(const[w,v]of p){const M=Gh(v,!1);if(M){const R=new ee(M,w);R.castShadow=!0,P.add(R)}for(const R of v)R.dispose()}n.add(P)}const Vh={value:0};function Kg(n){Vh.value=n}function Jg(n,t){const e=new Sn().setFromObject(n),i=e.getSize(new O);if(i.y<.1)return;const s={value:new oe(e.min.y,1/i.y,i.y*({crawl:.032,drift:.045,watch:.012,still:.009,pulse:.035}[t.mode]||.025),t.id%31*.71)},r={value:{crawl:1,drift:2,watch:3,still:3,pulse:4}[t.mode]||0},o=c=>{c.onBeforeCompile=h=>{h.uniforms.specterTime=Vh,h.uniforms.specterShape=s,h.uniforms.specterStyle=r,h.vertexShader=h.vertexShader.replace("#include <common>",`
        #include <common>
        uniform float specterTime;
        uniform vec4 specterShape;
        uniform float specterStyle;
      `).replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vec2 wovenUv = vec2(position.x + position.z * 0.61, position.y + position.z * 0.23) * 2.4;
        #ifdef USE_MAP
          vMapUv = wovenUv;
        #endif
        #ifdef USE_BUMPMAP
          vBumpMapUv = wovenUv;
        #endif
      `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float h = clamp((position.y - specterShape.x) * specterShape.y, 0.0, 1.0);
        float phase = specterTime * (1.55 + specterShape.w * 0.018) + specterShape.w;
        float wave = sin(phase + h * (2.0 + specterStyle * 0.6));
        transformed.x += specterShape.z * h * h * wave;
        transformed.z += specterShape.z * h * sin(phase * 0.77 + h * 3.0) * 0.65;
      `)},c.customProgramCacheKey=()=>"specter-motion"},a=new Sh({depthPacking:ih});o(a);const l=new Set;n.traverse(c=>{if(c.isMesh){for(const h of Array.isArray(c.material)?c.material:[c.material])l.has(h)||(o(h),l.add(h));c.customDepthMaterial=a,c.geometry.boundingSphere&&(c.geometry.boundingSphere.radius+=i.y*.06)}})}const ko=new Map;function Zg(n){if(ko.has(n))return ko.get(n);const t=256,e=new Uint8Array(t*t*4),i=Math.PI*2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){const a=o/t,l=r/t,c=((Math.imul(o+17,374761393)^Math.imul(r+31,668265263))>>>0)/4294967295;let h;if(n==="hair"){const u=a+.008*Math.sin(i*l)+.004*Math.sin(i*(3*l+a));h=.8+.1*Math.sin(i*39*u)+.055*Math.sin(i*71*u)+.04*c}else if(n==="cloth"){const u=o%4<2==r%4<2?1:0;h=.79+.065*Math.sin(i*(4*a+.08*Math.sin(i*l)))+.055*u+.035*c}else h=.91+.035*Math.sin(i*(3*a+2*l))+.025*c;const d=(r*t+o)*4,f=Math.round(255*Math.min(1,Math.max(0,h)));e.set([f,f,f,255],d)}const s=new Hn(e,t,t,Te);return s.wrapS=s.wrapT=an,s.generateMipmaps=!0,s.minFilter=Fs,s.magFilter=Ne,s.anisotropy=4,s.needsUpdate=!0,ko.set(n,s),s}function $g(n,t){const e=t==="Hair"||t==="HairLight"?"hair":t==="Cloth"||t==="Top"?"cloth":t==="Skin"||t==="Bone"?"skin":null;e&&(n.map=Zg(e),n.bumpMap=n.map,n.bumpScale=e==="hair"?.009:e==="cloth"?.013:.004)}const Qg=/^[og]\s*(.+)?/,t_=/^mtllib /,e_=/^usemtl /,n_=/^usemap /,Gl=/\s+/,Bl=new O,Oo=new O,zl=new O,Vl=new O,rn=new O,br=new jt;function i_(){const n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){const o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);const a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},i&&i.name&&typeof i.clone=="function"){const s=i.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseNormalIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseUVIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/2)*2},addVertex:function(t,e,i){const s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addVertexPoint:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,i){const s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addFaceNormal:function(t,e,i){const s=this.vertices,r=this.object.geometry.normals;Bl.fromArray(s,t),Oo.fromArray(s,e),zl.fromArray(s,i),rn.subVectors(zl,Oo),Vl.subVectors(Bl,Oo),rn.cross(Vl),rn.normalize(),r.push(rn.x,rn.y,rn.z),r.push(rn.x,rn.y,rn.z),r.push(rn.x,rn.y,rn.z)},addColor:function(t,e,i){const s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[i]!==void 0&&r.push(s[i+0],s[i+1],s[i+2])},addUV:function(t,e,i){const s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[i+0],s[i+1])},addDefaultUV:function(){const t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){const e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,i,s,r,o,a,l,c){const h=this.vertices.length;let d=this.parseVertexIndex(t,h),f=this.parseVertexIndex(e,h),u=this.parseVertexIndex(i,h);if(this.addVertex(d,f,u),this.addColor(d,f,u),a!==void 0&&a!==""){const m=this.normals.length;d=this.parseNormalIndex(a,m),f=this.parseNormalIndex(l,m),u=this.parseNormalIndex(c,m),this.addNormal(d,f,u)}else this.addFaceNormal(d,f,u);if(s!==void 0&&s!==""){const m=this.uvs.length;d=this.parseUVIndex(s,m),f=this.parseUVIndex(r,m),u=this.parseUVIndex(o,m),this.addUV(d,f,u),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";const e=this.vertices.length;for(let i=0,s=t.length;i<s;i++){const r=this.parseVertexIndex(t[i],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";const i=this.vertices.length,s=this.uvs.length;for(let r=0,o=t.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(t[r],i));for(let r=0,o=e.length;r<o;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return n.startObject("",!1),n}class s_ extends Bs{constructor(t){super(t),this.materials=null}load(t,e,i,s){const r=this,o=new gf(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},i,s)}setMaterials(t){return this.materials=t,this}parse(t){const e=new i_;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));const i=t.split(`
`);let s=[];for(let a=0,l=i.length;a<l;a++){const c=i[a].trimStart();if(c.length===0)continue;const h=c.charAt(0);if(h!=="#")if(h==="v"){const d=c.split(Gl);switch(d[0]){case"v":e.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(br.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),ue),e.colors.push(br.r,br.g,br.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":e.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const f=c.slice(1).trim().split(Gl),u=[];for(let _=0,g=f.length;_<g;_++){const p=f[_];if(p.length>0){const b=p.split("/");u.push(b)}}const m=u[0];for(let _=1,g=u.length-1;_<g;_++){const p=u[_],b=u[_+1];e.addFace(m[0],p[0],b[0],m[1],p[1],b[1],m[2],p[2],b[2])}}else if(h==="l"){const d=c.substring(1).trim().split(" ");let f=[];const u=[];if(c.indexOf("/")===-1)f=d;else for(let m=0,_=d.length;m<_;m++){const g=d[m].split("/");g[0]!==""&&f.push(g[0]),g[1]!==""&&u.push(g[1])}e.addLineGeometry(f,u)}else if(h==="p"){const f=c.slice(1).trim().split(" ");e.addPointGeometry(f)}else if((s=Qg.exec(c))!==null){const d=(" "+s[0].slice(1).trim()).slice(1);e.startObject(d)}else if(e_.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(t_.test(c))e.materialLibraries.push(c.substring(7).trim());else if(n_.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=c.split(" "),s.length>1){const f=s[1].trim().toLowerCase();e.object.smooth=f!=="0"&&f!=="off"}else e.object.smooth=!0;const d=e.object.currentMaterial();d&&(d.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();const r=new fe;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=e.objects.length;a<l;a++){const c=e.objects[a],h=c.geometry,d=c.materials,f=h.type==="Line",u=h.type==="Points";let m=!1;if(h.vertices.length===0)continue;const _=new ge;_.setAttribute("position",new Vt(h.vertices,3)),h.normals.length>0&&_.setAttribute("normal",new Vt(h.normals,3)),h.colors.length>0&&(m=!0,_.setAttribute("color",new Vt(h.colors,3))),h.hasUVIndices===!0&&_.setAttribute("uv",new Vt(h.uvs,2));const g=[];for(let b=0,y=d.length;b<y;b++){const x=d[b],T=x.name+"_"+x.smooth+"_"+m;let A=e.materials[T];if(this.materials!==null){if(A=this.materials.create(x.name),f&&A&&!(A instanceof Cr)){const P=new Cr;bn.prototype.copy.call(P,A),P.color.copy(A.color),A=P}else if(u&&A&&!(A instanceof Yi)){const P=new Yi({size:10,sizeAttenuation:!1});bn.prototype.copy.call(P,A),P.color.copy(A.color),P.map=A.map,A=P}}A===void 0&&(f?A=new Cr:u?A=new Yi({size:1,sizeAttenuation:!1}):A=new df,A.name=x.name,A.flatShading=!x.smooth,A.vertexColors=m,e.materials[T]=A),g.push(A)}let p;if(g.length>1){for(let b=0,y=d.length;b<y;b++){const x=d[b];_.addGroup(x.groupStart,x.groupCount,b)}f?p=new Kc(_,g):u?p=new Pr(_,g):p=new ee(_,g)}else f?p=new Kc(_,g[0]):u?p=new Pr(_,g[0]):p=new ee(_,g[0]);p.name=c.name,r.add(p)}else if(e.vertices.length>0){const a=new Yi({size:1,sizeAttenuation:!1}),l=new ge;l.setAttribute("position",new Vt(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(l.setAttribute("color",new Vt(e.colors,3)),a.vertexColors=!0);const c=new Pr(l,a);r.add(c)}return r}}const r_=JSON.parse('[{"id":1,"name":"Hanako-san","description":"Hồn ma nhà vệ sinh","kind":"schoolgirl","mode":"watch","seed":"15051158004434730482","height":0.871,"speed":1.43,"sight":10.7,"skin":"c5b5ad","cloth":"67252b","hair":"17151b","accent":"80252c","detail":5,"crown":0,"width":1.005},{"id":2,"name":"Teke-teke","description":"Nữ sinh không chân di chuyển bằng tay","kind":"crawler","mode":"crawl","seed":"6691921891162517284","height":0.935,"speed":1.79,"sight":8.6,"skin":"9a8773","cloth":"593842","hair":"1f1418","accent":"8f2948","detail":5,"crown":3,"width":0.881},{"id":3,"name":"Aka Manto","description":"Áo choàng đỏ","kind":"robed","mode":"pulse","seed":"6073082667557499750","height":1.138,"speed":1.81,"sight":6.6,"skin":"907a73","cloth":"81282b","hair":"14161f","accent":"1c296c","detail":2,"crown":4,"width":1.024},{"id":4,"name":"Kashima Reiko","description":"Hồn ma cụt chân tìm chân","kind":"crawler","mode":"crawl","seed":"11765292025636156444","height":1.101,"speed":1.4,"sight":10,"skin":"8d8377","cloth":"182f39","hair":"0b1519","accent":"4d839a","detail":7,"crown":3,"width":1.108},{"id":5,"name":"Ninomiya Kinjiro","description":"Bức tượng biết đi","kind":"statue","mode":"watch","seed":"5730721400009867202","height":0.972,"speed":1.84,"sight":7.3,"skin":"777a72","cloth":"313447","hair":"65665f","accent":"293ca2","detail":0,"crown":0,"width":0.89},{"id":6,"name":"Sadako Yamamura","description":"Ma chui ra từ TV","kind":"screen","mode":"pulse","seed":"9230099580245089870","height":1.12,"speed":1.49,"sight":9.2,"skin":"a18b7c","cloth":"375744","hair":"252e29","accent":"3f885c","detail":3,"crown":4,"width":0.997},{"id":7,"name":"Kayako Saeki","description":"Oán hồn bò cầu thang","kind":"crawler","mode":"crawl","seed":"7182786004857163649","height":1.028,"speed":1.24,"sight":8.4,"skin":"b7a687","cloth":"312226","hair":"382e31","accent":"863b52","detail":0,"crown":3,"width":1.074},{"id":8,"name":"Toshio Saeki","description":"Cậu bé ma mèo trắng","kind":"child","mode":"patrol","seed":"11334196027317717430","height":1.049,"speed":1.56,"sight":7.3,"skin":"b1a094","cloth":"232637","hair":"0c0e16","accent":"303a70","detail":1,"crown":1,"width":1.064},{"id":9,"name":"Kuchisake-onna","description":"Mỹ nhân rạch miệng","kind":"masked","mode":"pulse","seed":"2493018999969276557","height":1.084,"speed":1.91,"sight":10.3,"skin":"998580","cloth":"283d46","hair":"181c1e","accent":"34728d","detail":1,"crown":3,"width":0.863},{"id":10,"name":"Hasshaku-sama","description":"Bà cao 8 thước","kind":"tall","mode":"drift","seed":"11051917923438657878","height":0.971,"speed":1.56,"sight":10.8,"skin":"7c6f6e","cloth":"342328","hair":"1e0f14","accent":"98415b","detail":5,"crown":3,"width":1.047},{"id":11,"name":"Kisaragi","description":"Nhà ga ma ám","kind":"shadow","mode":"crawl","seed":"3452308222386374752","height":0.953,"speed":1.35,"sight":9.4,"skin":"c7be97","cloth":"603854","hair":"2b2429","accent":"aa2f87","detail":3,"crown":1,"width":1.012},{"id":12,"name":"Kune-kune","description":"Thực thể uốn éo trên đồng","kind":"floating","mode":"crawl","seed":"16635347559915907531","height":1.038,"speed":1.98,"sight":10.5,"skin":"b4a88d","cloth":"55312f","hair":"1e1b1a","accent":"ad544e","detail":5,"crown":4,"width":1.07},{"id":13,"name":"Mary-san","description":"Búp bê gọi điện","kind":"doll","mode":"crawl","seed":"8217967189001734590","height":1.032,"speed":1.32,"sight":10.6,"skin":"9e8480","cloth":"42324e","hair":"151316","accent":"8145b0","detail":3,"crown":2,"width":0.893},{"id":14,"name":"Kokkuri-san","description":"Trò chơi gọi hồn bút/đồng xu","kind":"doll","mode":"patrol","seed":"973356089685385994","height":0.922,"speed":1.44,"sight":8.3,"skin":"ae9e94","cloth":"255c56","hair":"203634","accent":"3e9d92","detail":4,"crown":3,"width":0.938},{"id":15,"name":"Daruma-san","description":"Hồn ma bồn tắm","kind":"crawler","mode":"crawl","seed":"12227474153708172660","height":1.074,"speed":1.42,"sight":6.8,"skin":"837265","cloth":"354a53","hair":"0e191d","accent":"2a7696","detail":1,"crown":3,"width":0.916},{"id":16,"name":"Aoi Manto","description":"Áo choàng xanh","kind":"robed","mode":"pulse","seed":"13524030243066412555","height":1.057,"speed":1.4,"sight":9.7,"skin":"b1aea7","cloth":"254e77","hair":"261f24","accent":"b55f9d","detail":2,"crown":4,"width":1.005},{"id":17,"name":"Akai Heya","description":"Căn phòng đỏ","kind":"robed","mode":"crawl","seed":"17111767482382350037","height":0.946,"speed":1.67,"sight":8.2,"skin":"86726d","cloth":"762629","hair":"2c2631","accent":"9161b7","detail":7,"crown":0,"width":1.073},{"id":18,"name":"Okiku","description":"Oán hồn đếm đĩa","kind":"shadow","mode":"crawl","seed":"16989438311153382720","height":0.877,"speed":1.39,"sight":6.5,"skin":"9f8d82","cloth":"354a48","hair":"283231","accent":"439389","detail":2,"crown":0,"width":0.869},{"id":19,"name":"Oiwa","description":"Ma nữ gương mặt biến dạng","kind":"floating","mode":"crawl","seed":"6172998842437294380","height":0.966,"speed":1.92,"sight":10.8,"skin":"a39d7e","cloth":"503940","hair":"31282b","accent":"7e344a","detail":5,"crown":2,"width":1.064},{"id":20,"name":"Kiyo","description":"Người tình hóa rắn","kind":"masked","mode":"drift","seed":"14938358210955554535","height":0.975,"speed":1.7,"sight":11,"skin":"80736d","cloth":"5c3533","hair":"2f2726","accent":"914944","detail":1,"crown":0,"width":1.068},{"id":21,"name":"Yuki-onna","description":"Tuyết nữ","kind":"floating","mode":"crawl","seed":"6566633021657186818","height":0.975,"speed":1.68,"sight":6.5,"skin":"a29880","cloth":"283e48","hair":"101416","accent":"4a859e","detail":2,"crown":1,"width":1.034},{"id":22,"name":"Rokurokubi","description":"Yêu quái cổ dài","kind":"longneck","mode":"pulse","seed":"15994834153322296253","height":1.112,"speed":1.99,"sight":6.8,"skin":"c5bdb6","cloth":"21402d","hair":"19251e","accent":"2c9e5a","detail":3,"crown":1,"width":0.962},{"id":23,"name":"Futakuchi-onna","description":"Người phụ nữ hai miệng","kind":"floating","mode":"pulse","seed":"15213143849841106930","height":1.065,"speed":1.21,"sight":10,"skin":"c0b6aa","cloth":"623e29","hair":"2d2623","accent":"80492a","detail":3,"crown":1,"width":1.007},{"id":24,"name":"Hone-onna","description":"Nữ quỷ xương","kind":"skeletal","mode":"pulse","seed":"11274381269702967237","height":1.061,"speed":1.45,"sight":8.2,"skin":"ada09b","cloth":"3a5b47","hair":"0d0f0e","accent":"2d764b","detail":2,"crown":0,"width":0.967},{"id":25,"name":"Ubume","description":"Hồn ma sản phụ","kind":"masked","mode":"patrol","seed":"11296598430166782902","height":0.881,"speed":1.3,"sight":9.7,"skin":"ae968e","cloth":"5d302d","hair":"251514","accent":"9e504b","detail":2,"crown":1,"width":1.005},{"id":26,"name":"Noppera-bo","description":"Ma không mặt","kind":"masked","mode":"watch","seed":"9863267253768860742","height":1.043,"speed":1.96,"sight":9.7,"skin":"a7a086","cloth":"262c4b","hair":"080910","accent":"293679","detail":4,"crown":2,"width":1.043},{"id":27,"name":"Bakeneko","description":"Yêu mèo","kind":"beast","mode":"pulse","seed":"15928441704568518246","height":0.947,"speed":1.61,"sight":9.5,"skin":"a79b7f","cloth":"16312e","hair":"1b3330","accent":"61b3a9","detail":2,"crown":1,"width":1.014},{"id":28,"name":"Nekomata","description":"Mèo hai đuôi","kind":"beast","mode":"drift","seed":"1257318533279373294","height":1.13,"speed":1.65,"sight":10.8,"skin":"c0b199","cloth":"56384d","hair":"31252d","accent":"762a61","detail":1,"crown":3,"width":0.953},{"id":29,"name":"Kitsune","description":"Hồ ly","kind":"beast","mode":"drift","seed":"17409047715800816133","height":0.885,"speed":1.81,"sight":7,"skin":"afa38d","cloth":"234642","hair":"0c1615","accent":"64b5ab","detail":4,"crown":3,"width":0.885},{"id":30,"name":"Jorogumo","description":"Nhện tinh","kind":"masked","mode":"patrol","seed":"855768701764210267","height":1.109,"speed":1.39,"sight":10.8,"skin":"afa88a","cloth":"264f60","hair":"1a262c","accent":"508399","detail":4,"crown":4,"width":1.046},{"id":31,"name":"Gashadokuro","description":"Bộ xương khổng lồ","kind":"skeletal","mode":"pulse","seed":"7866803212345256522","height":1.093,"speed":1.29,"sight":9.7,"skin":"8a7973","cloth":"44223a","hair":"181116","accent":"782d63","detail":3,"crown":4,"width":0.958},{"id":32,"name":"Onryo","description":"Oán linh","kind":"statue","mode":"watch","seed":"888218232769615528","height":1.111,"speed":1.52,"sight":9.6,"skin":"777a72","cloth":"624c40","hair":"65665f","accent":"b88060","detail":2,"crown":0,"width":0.92},{"id":33,"name":"Yurei","description":"U linh / Hồn ma","kind":"masked","mode":"pulse","seed":"16733066098182389874","height":1.038,"speed":1.19,"sight":11,"skin":"77675d","cloth":"402029","hair":"27171c","accent":"97475f","detail":5,"crown":2,"width":0.923},{"id":34,"name":"Jibakurei","description":"Địa phược linh - ma vất vưởng một chỗ","kind":"floating","mode":"watch","seed":"10394787257418898962","height":0.881,"speed":2.01,"sight":6.3,"skin":"858071","cloth":"1e254c","hair":"1c1d24","accent":"4254ae","detail":1,"crown":2,"width":1.13},{"id":35,"name":"Ikiryo","description":"Sinh linh - hồn người sống","kind":"aquatic","mode":"drift","seed":"4610643258355029970","height":1.099,"speed":1.26,"sight":9.6,"skin":"ad9991","cloth":"5a3c45","hair":"150f11","accent":"7a3a4d","detail":6,"crown":4,"width":0.911},{"id":36,"name":"Hyakume","description":"Yêu quái trăm mắt","kind":"statue","mode":"watch","seed":"1820955659188305402","height":0.987,"speed":1.5,"sight":7.7,"skin":"777a72","cloth":"372247","hair":"65665f","accent":"714d8d","detail":5,"crown":3,"width":0.895},{"id":37,"name":"Akaname","description":"Yêu quái liếm cặn nhà tắm","kind":"statue","mode":"watch","seed":"14543101158613828651","height":0.933,"speed":1.93,"sight":10.4,"skin":"777a72","cloth":"372131","hair":"65665f","accent":"ad6097","detail":2,"crown":0,"width":0.865},{"id":38,"name":"Mokumokuren","description":"Mắt trên cửa giấy","kind":"masked","mode":"drift","seed":"220546489012196727","height":1.052,"speed":1.79,"sight":7.3,"skin":"a7a39d","cloth":"1b303a","hair":"151e21","accent":"24596f","detail":7,"crown":3,"width":1.003},{"id":39,"name":"Ittan-momen","description":"Ma mảnh vải bay","kind":"floating","mode":"pulse","seed":"150807764430201998","height":0.961,"speed":1.6,"sight":8.9,"skin":"938783","cloth":"342c18","hair":"36332c","accent":"7a683a","detail":3,"crown":1,"width":1.115},{"id":40,"name":"Nurikabe","description":"Ma bức tường vô hình","kind":"statue","mode":"watch","seed":"2285184558678207334","height":1.094,"speed":1.7,"sight":8.8,"skin":"777a72","cloth":"43374b","hair":"65665f","accent":"845ba5","detail":3,"crown":4,"width":1.03},{"id":41,"name":"Hitotsume-kozo","description":"Tiểu hòa thượng một mắt","kind":"floating","mode":"crawl","seed":"4949370766999942553","height":1.068,"speed":1.5,"sight":8.6,"skin":"a0827e","cloth":"2a603f","hair":"1a3123","accent":"2da75e","detail":1,"crown":0,"width":1.085},{"id":42,"name":"Kappa","description":"Hà bá Nhật Bản","kind":"floating","mode":"patrol","seed":"5519767684827139074","height":0.906,"speed":1.44,"sight":9.3,"skin":"766865","cloth":"5e2436","hair":"301d23","accent":"b26179","detail":3,"crown":0,"width":1.077},{"id":43,"name":"Tengu","description":"Thiên cẩu","kind":"masked","mode":"crawl","seed":"8013857389418763621","height":0.984,"speed":1.91,"sight":7.5,"skin":"c1ad8f","cloth":"242737","hair":"090a10","accent":"2f3c83","detail":1,"crown":3,"width":1.11},{"id":44,"name":"Oni","description":"Quỷ dữ Nhật Bản","kind":"shadow","mode":"drift","seed":"7009841844628172607","height":0.891,"speed":1.94,"sight":10.1,"skin":"7e7a6b","cloth":"3b3420","hair":"141311","accent":"7f6a35","detail":7,"crown":0,"width":0.882},{"id":45,"name":"Amanojaku","description":"Yêu quái làm ngược","kind":"shadow","mode":"pulse","seed":"13253200511090579107","height":1.102,"speed":1.96,"sight":6.2,"skin":"c9c4b0","cloth":"3a2e44","hair":"2a2131","accent":"772fb0","detail":6,"crown":4,"width":0.93},{"id":46,"name":"Zashiki-warashi","description":"Thần đồng trong nhà","kind":"robed","mode":"watch","seed":"8984954996608494809","height":0.945,"speed":1.81,"sight":7.8,"skin":"97857e","cloth":"293260","hair":"10121d","accent":"394170","detail":5,"crown":2,"width":1.07},{"id":47,"name":"Umibozu","description":"Quái vật biển đen","kind":"aquatic","mode":"drift","seed":"5005400913913811619","height":0.959,"speed":1.32,"sight":9.2,"skin":"af9992","cloth":"4a2d60","hair":"322e35","accent":"714e8d","detail":5,"crown":1,"width":0.976},{"id":48,"name":"Kodama","description":"Thần cây / Hồn cây","kind":"shadow","mode":"watch","seed":"3757652308292569741","height":0.951,"speed":1.21,"sight":8,"skin":"8c7e71","cloth":"3c232a","hair":"180e11","accent":"93314f","detail":6,"crown":4,"width":0.865},{"id":49,"name":"Shirime","description":"Yêu quái mắt ở mông","kind":"masked","mode":"watch","seed":"547058155059931095","height":1.001,"speed":1.95,"sight":6.6,"skin":"887b79","cloth":"361d49","hair":"23192b","accent":"653789","detail":0,"crown":0,"width":0.92},{"id":50,"name":"Kasa-obake","description":"Ma ô dù","kind":"masked","mode":"watch","seed":"3301459593700632162","height":0.897,"speed":1.63,"sight":6.6,"skin":"7b796f","cloth":"5d322f","hair":"1e1211","accent":"8f3f3a","detail":7,"crown":1,"width":1.057},{"id":51,"name":"Chochin-obake","description":"Ma đèn lồng","kind":"floating","mode":"crawl","seed":"10553593818012593458","height":1.018,"speed":1.43,"sight":6.3,"skin":"bbb5af","cloth":"26392e","hair":"07100b","accent":"3a7752","detail":4,"crown":1,"width":1.096},{"id":52,"name":"Tsukumogami","description":"Yêu quái đồ vật cũ","kind":"statue","mode":"watch","seed":"9292799689170905316","height":0.94,"speed":1.64,"sight":10.8,"skin":"777a72","cloth":"58354e","hair":"65665f","accent":"b25999","detail":4,"crown":1,"width":0.967},{"id":53,"name":"Biwa-bokuboku","description":"Ma đàn tỳ bà","kind":"masked","mode":"drift","seed":"2575448372971976745","height":1.126,"speed":1.43,"sight":6.6,"skin":"9f9180","cloth":"54313b","hair":"1f1518","accent":"9b3252","detail":2,"crown":1,"width":1.024},{"id":54,"name":"Bake-zori","description":"Ma dép rơm","kind":"shadow","mode":"watch","seed":"13750828287043527597","height":0.935,"speed":1.31,"sight":8.3,"skin":"8e8271","cloth":"3e5660","hair":"0e191e","accent":"3487aa","detail":3,"crown":1,"width":0.963},{"id":55,"name":"Kosode-no-te","description":"Bàn tay từ tay áo","kind":"shadow","mode":"patrol","seed":"17200313466465901633","height":0.884,"speed":1.7,"sight":9.6,"skin":"b5a597","cloth":"2a615b","hair":"101e1c","accent":"5db4a9","detail":2,"crown":1,"width":0.963},{"id":56,"name":"Tenome","description":"Yêu quái mắt ở lòng bàn tay","kind":"floating","mode":"crawl","seed":"3169301268816980568","height":1.121,"speed":1.27,"sight":7.2,"skin":"7b6b60","cloth":"27373e","hair":"263136","accent":"2a667f","detail":3,"crown":0,"width":1.071},{"id":57,"name":"Kubikajiri","description":"Ma cắn đầu","kind":"statue","mode":"watch","seed":"14532664644832097730","height":1.014,"speed":1.44,"sight":10.4,"skin":"777a72","cloth":"485b63","hair":"65665f","accent":"1f5971","detail":5,"crown":4,"width":1.087},{"id":58,"name":"Dodomeki","description":"Nữ quỷ trăm mắt trên tay","kind":"statue","mode":"watch","seed":"3226171363983524482","height":0.967,"speed":1.68,"sight":10.1,"skin":"777a72","cloth":"43342b","hair":"65665f","accent":"784223","detail":0,"crown":4,"width":1.116},{"id":59,"name":"Mikoshi-nyudo","description":"Hòa thượng vươn cổ cao","kind":"statue","mode":"watch","seed":"3589672803770421829","height":1.14,"speed":1.47,"sight":6.3,"skin":"777a72","cloth":"4b4024","hair":"65665f","accent":"a28b4f","detail":1,"crown":1,"width":0.943},{"id":60,"name":"Nure-onna","description":"Rắn nước mặt người","kind":"beast","mode":"crawl","seed":"18435837978764765472","height":0.984,"speed":1.34,"sight":7,"skin":"908b7b","cloth":"27504b","hair":"193431","accent":"56aca1","detail":2,"crown":1,"width":1.094},{"id":61,"name":"Iso-onna","description":"Ma nữ bờ biển","kind":"aquatic","mode":"drift","seed":"6226085410333884159","height":1.037,"speed":1.52,"sight":8.1,"skin":"bead97","cloth":"4f383f","hair":"322a2d","accent":"862542","detail":1,"crown":3,"width":1.074},{"id":62,"name":"Yama-uba","description":"Bà già ăn thịt trên núi","kind":"floating","mode":"watch","seed":"6332575745216916941","height":0.986,"speed":1.95,"sight":10.2,"skin":"9e8c7e","cloth":"37493e","hair":"1f2f26","accent":"2bb060","detail":7,"crown":3,"width":0.909},{"id":63,"name":"Taka-onna","description":"Ma nữ vươn người nhìn lầu","kind":"robed","mode":"crawl","seed":"17709479606735809556","height":0.988,"speed":1.27,"sight":10.1,"skin":"99938d","cloth":"5c4b41","hair":"1b1714","accent":"a97456","detail":1,"crown":0,"width":0.876},{"id":64,"name":"Hashihime","description":"Ma nữ giữ cầu","kind":"statue","mode":"watch","seed":"11866798615204156865","height":1.089,"speed":1.62,"sight":8.7,"skin":"777a72","cloth":"405c59","hair":"65665f","accent":"2cb7a7","detail":5,"crown":2,"width":0.995},{"id":65,"name":"Kijo","description":"Nữ quỷ","kind":"schoolgirl","mode":"crawl","seed":"4466158103231278711","height":0.903,"speed":1.72,"sight":10.5,"skin":"c8ac92","cloth":"1c3b38","hair":"1f2928","accent":"259083","detail":6,"crown":4,"width":0.868},{"id":66,"name":"Hannya","description":"Mặt nạ quỷ ghen tuông","kind":"statue","mode":"watch","seed":"8230245292661932208","height":1.13,"speed":1.21,"sight":8.2,"skin":"777a72","cloth":"60303e","hair":"65665f","accent":"8d2343","detail":7,"crown":4,"width":0.925},{"id":67,"name":"Shuten-doji","description":"Vua quỷ tửu sắc","kind":"floating","mode":"drift","seed":"13797422746642523431","height":1.053,"speed":2,"sight":9.3,"skin":"a89082","cloth":"4c2422","hair":"2d2625","accent":"7a2d28","detail":7,"crown":4,"width":1.097},{"id":68,"name":"Ibaraki-doji","description":"Quỷ hộ vệ","kind":"shadow","mode":"crawl","seed":"4537801963576615935","height":0.957,"speed":1.77,"sight":8.8,"skin":"888268","cloth":"2b3362","hair":"212437","accent":"354078","detail":7,"crown":0,"width":0.972},{"id":69,"name":"Nurarihyon","description":"Trùm bách quỷ","kind":"masked","mode":"pulse","seed":"11181618328464457698","height":1.023,"speed":2.02,"sight":6.9,"skin":"b9b1ab","cloth":"353c5e","hair":"282930","accent":"4d5892","detail":5,"crown":3,"width":0.905},{"id":70,"name":"Ushi-oni","description":"Ngưu quỷ","kind":"statue","mode":"watch","seed":"4760111860379249313","height":0.948,"speed":1.91,"sight":8.2,"skin":"777a72","cloth":"605843","hair":"65665f","accent":"a18233","detail":1,"crown":3,"width":1.078},{"id":71,"name":"Kamaitachi","description":"Chồn gió chém người","kind":"floating","mode":"patrol","seed":"11377012594234269268","height":0.915,"speed":1.25,"sight":10.9,"skin":"ac9f8a","cloth":"3c2135","hair":"30192a","accent":"b33c92","detail":3,"crown":0,"width":1.061},{"id":72,"name":"Kasha","description":"Mèo cướp xác","kind":"beast","mode":"drift","seed":"11667235112269656498","height":0.958,"speed":1.55,"sight":8.8,"skin":"998a7b","cloth":"2f625c","hair":"1f2927","accent":"2b978a","detail":7,"crown":4,"width":1.114},{"id":73,"name":"Obariyon","description":"Ma cưỡi lưng","kind":"shadow","mode":"crawl","seed":"15722400084301967362","height":1.003,"speed":1.91,"sight":7.3,"skin":"bfb8b0","cloth":"294133","hair":"0f1411","accent":"48ab6f","detail":7,"crown":2,"width":0.994},{"id":74,"name":"Satori","description":"Yêu quái đọc suy nghĩ","kind":"statue","mode":"watch","seed":"16764619799136496472","height":1.138,"speed":1.32,"sight":9,"skin":"777a72","cloth":"3e1b26","hair":"65665f","accent":"9f425e","detail":2,"crown":1,"width":1.111},{"id":75,"name":"Tsuchigumo","description":"Nhện đất khổng lồ","kind":"tall","mode":"pulse","seed":"5437240039499216076","height":1.128,"speed":1.26,"sight":10.3,"skin":"ada586","cloth":"5b2f4f","hair":"301b2a","accent":"923277","detail":5,"crown":3,"width":1.121},{"id":76,"name":"Nue","description":"Quái thú tổng hợp","kind":"beast","mode":"watch","seed":"14153204764958490951","height":1.022,"speed":1.61,"sight":10.9,"skin":"ada589","cloth":"382447","hair":"160f1c","accent":"6b4986","detail":0,"crown":2,"width":0.939},{"id":77,"name":"Boto","description":"Ma bóng nước/dưới sông","kind":"aquatic","mode":"watch","seed":"8100212884812993125","height":1.166,"speed":2.02,"sight":9.1,"skin":"c3b3a7","cloth":"5f3754","hair":"341c2d","accent":"9c5588","detail":6,"crown":2,"width":1.082},{"id":78,"name":"Ma Da","description":"Hồn ma dưới nước kéo giò","kind":"aquatic","mode":"pulse","seed":"1942060090411620993","height":0.975,"speed":1.65,"sight":8.5,"skin":"7b7663","cloth":"462725","hair":"100b0b","accent":"a8352d","detail":4,"crown":0,"width":0.962},{"id":79,"name":"Ma Xó","description":"Ma trong góc nhà","kind":"schoolgirl","mode":"pulse","seed":"3458328960382202603","height":1.087,"speed":1.81,"sight":7.6,"skin":"c8b0ad","cloth":"3a1b31","hair":"2d1f29","accent":"9c3880","detail":4,"crown":4,"width":1.06},{"id":80,"name":"Ma Lai","description":"Ma bay đầu kèm nội tạng","kind":"floating","mode":"pulse","seed":"8122382101231100278","height":1.131,"speed":2.03,"sight":9.2,"skin":"b7b3ab","cloth":"1b432b","hair":"232b26","accent":"418a5e","detail":1,"crown":1,"width":1.079},{"id":81,"name":"Ma Lon","description":"Trò chơi gọi hồn bằng lon","kind":"statue","mode":"watch","seed":"5314433093358769993","height":0.945,"speed":1.93,"sight":7.8,"skin":"777a72","cloth":"342630","hair":"65665f","accent":"b0629a","detail":2,"crown":0,"width":1.075},{"id":82,"name":"Ma Trơi","description":"Lửa ma ngoài đồng/nghĩa địa","kind":"shadow","mode":"drift","seed":"3525748020929327232","height":1.091,"speed":1.7,"sight":6.5,"skin":"c1b8af","cloth":"5e4846","hair":"100808","accent":"9d3029","detail":5,"crown":0,"width":0.952},{"id":83,"name":"Ma Giấu","description":"Ma bắt người giấu đi","kind":"floating","mode":"watch","seed":"6910362213973577233","height":1.018,"speed":1.95,"sight":10.1,"skin":"92897d","cloth":"412f4f","hair":"1d1721","accent":"742cac","detail":6,"crown":0,"width":1.079},{"id":84,"name":"Ma Đề","description":"Hồn ma đánh lạc hướng","kind":"floating","mode":"crawl","seed":"13795350095369774847","height":0.907,"speed":1.17,"sight":10.1,"skin":"978681","cloth":"331b45","hair":"110d15","accent":"693c8c","detail":1,"crown":0,"width":1.123},{"id":85,"name":"Ma Vú Dài","description":"Ma nữ ngực dài chuyên bắt trẻ","kind":"shadow","mode":"drift","seed":"2477903760861129161","height":1.039,"speed":1.62,"sight":8.7,"skin":"b3a285","cloth":"48203c","hair":"211c20","accent":"89236d","detail":3,"crown":1,"width":0.882},{"id":86,"name":"Ma Xương","description":"Ma hiện hình bộ xương","kind":"skeletal","mode":"drift","seed":"2786071878251441287","height":1.121,"speed":1.46,"sight":7.6,"skin":"8c7872","cloth":"34251d","hair":"2a231e","accent":"7a4d33","detail":2,"crown":0,"width":1.04},{"id":87,"name":"Ma Trành","description":"Hồn người bị hổ ăn thịt","kind":"schoolgirl","mode":"crawl","seed":"12627317638946603213","height":1.004,"speed":1.19,"sight":10.8,"skin":"b79893","cloth":"212d32","hair":"070d0f","accent":"3f6373","detail":3,"crown":4,"width":0.946},{"id":88,"name":"Ma Chút","description":"Ma trẻ con","kind":"statue","mode":"watch","seed":"13966577288929303745","height":1.024,"speed":1.39,"sight":10.5,"skin":"777a72","cloth":"264733","hair":"65665f","accent":"4d8e67","detail":2,"crown":1,"width":0.903},{"id":89,"name":"Ma Sông","description":"Hồn ma sông nước","kind":"aquatic","mode":"drift","seed":"6047186638418691546","height":0.953,"speed":1.38,"sight":8.2,"skin":"b0908b","cloth":"5d4638","hair":"372d28","accent":"b37756","detail":7,"crown":0,"width":0.869},{"id":90,"name":"Ma Mực","description":"Ma mực đen/hồ mực","kind":"robed","mode":"drift","seed":"13207574740221320407","height":1.008,"speed":1.21,"sight":8.4,"skin":"c9bdb6","cloth":"301e3f","hair":"2b2232","accent":"7a509a","detail":4,"crown":1,"width":1.011},{"id":91,"name":"Ma Rừng","description":"Ma trong rừng sâu","kind":"statue","mode":"watch","seed":"861654867070618476","height":0.922,"speed":2,"sight":6.7,"skin":"777a72","cloth":"422f24","hair":"65665f","accent":"a36847","detail":5,"crown":3,"width":0.979},{"id":92,"name":"Quỷ Nhập Tràng","description":"Xác chết bật dậy","kind":"masked","mode":"watch","seed":"13517979794282912734","height":0.934,"speed":1.63,"sight":10.5,"skin":"c6a5a1","cloth":"5c244c","hair":"23131f","accent":"8a3c74","detail":7,"crown":2,"width":0.941},{"id":93,"name":"Ông Ba Bị","description":"Nhân vật dọa trẻ con","kind":"shadow","mode":"pulse","seed":"17801467640142093887","height":0.9,"speed":2,"sight":10.5,"skin":"776358","cloth":"325a55","hair":"24302f","accent":"41857d","detail":7,"crown":3,"width":1.103},{"id":94,"name":"Con Ranh","description":"Vong trẻ con chết yểu","kind":"masked","mode":"patrol","seed":"12105631607459007356","height":0.941,"speed":1.76,"sight":8.1,"skin":"767369","cloth":"272e55","hair":"252731","accent":"5562aa","detail":5,"crown":1,"width":0.999},{"id":95,"name":"Cô Hồn","description":"Vong lang thang không nơi thờ","kind":"masked","mode":"pulse","seed":"3324451908840059879","height":1.161,"speed":1.67,"sight":8.2,"skin":"8c8677","cloth":"414761","hair":"15161a","accent":"35469e","detail":6,"crown":4,"width":0.878},{"id":96,"name":"Oan Hồn","description":"Linh hồn chết oan","kind":"floating","mode":"drift","seed":"5558262895011724485","height":0.969,"speed":1.45,"sight":10,"skin":"736e5b","cloth":"232c5a","hair":"131728","accent":"25389b","detail":0,"crown":0,"width":0.884},{"id":97,"name":"Độc Giác Quỷ","description":"Quỷ một sừng","kind":"masked","mode":"patrol","seed":"8824857355971097206","height":1.068,"speed":1.92,"sight":8.3,"skin":"878278","cloth":"482e36","hair":"221a1c","accent":"8c445a","detail":6,"crown":3,"width":0.96},{"id":98,"name":"Bạch Cốt Tinh","description":"Yêu tinh xương trắng","kind":"skeletal","mode":"drift","seed":"8413208728551470958","height":1.075,"speed":1.69,"sight":10.2,"skin":"aea894","cloth":"3c415d","hair":"10131e","accent":"283b9d","detail":0,"crown":2,"width":0.861},{"id":99,"name":"Hắc Bạch Vô Thường","description":"Hai sứ giả âm phủ","kind":"schoolgirl","mode":"crawl","seed":"13714673756748100465","height":1.024,"speed":1.52,"sight":10.5,"skin":"8e856f","cloth":"252839","hair":"0f0f12","accent":"5f6cad","detail":4,"crown":2,"width":0.879},{"id":100,"name":"Ngưu Đầu Mã Diện","description":"Đầu trâu mặt ngựa","kind":"masked","mode":"patrol","seed":"4011999965126496987","height":1.127,"speed":1.26,"sight":7.6,"skin":"887a76","cloth":"2b4636","hair":"0f1511","accent":"428f61","detail":4,"crown":0,"width":0.967},{"id":101,"name":"Cương Thi","description":"Xác sống nhảy","kind":"aquatic","mode":"watch","seed":"2675795928447548232","height":1.067,"speed":1.53,"sight":9.6,"skin":"76746e","cloth":"26504b","hair":"0f1111","accent":"238d80","detail":4,"crown":1,"width":0.914},{"id":102,"name":"Huyết Thi","description":"Xác sống khát máu","kind":"aquatic","mode":"patrol","seed":"11242861939462596416","height":1.098,"speed":1.81,"sight":8.4,"skin":"c3b594","cloth":"2a4c38","hair":"121814","accent":"387751","detail":7,"crown":0,"width":0.927},{"id":103,"name":"Họa Bì","description":"Yêu quái lột da người vẽ mặt","kind":"statue","mode":"watch","seed":"1955430266513656420","height":1.024,"speed":1.39,"sight":8.2,"skin":"777a72","cloth":"21274a","hair":"65665f","accent":"2b3e9d","detail":4,"crown":4,"width":1.104},{"id":104,"name":"Nhiếp Tiểu Thiến","description":"Nữ quỷ áo trắng","kind":"robed","mode":"crawl","seed":"2167234511197395901","height":1.138,"speed":1.68,"sight":8,"skin":"b69d8a","cloth":"c7c3b7","hair":"28302b","accent":"388758","detail":5,"crown":3,"width":0.936},{"id":105,"name":"Sở Nhân Mỹ","description":"Oán hồn áo xanh","kind":"schoolgirl","mode":"pulse","seed":"10412755084451028250","height":0.926,"speed":1.19,"sight":6.5,"skin":"b2aaa4","cloth":"58324d","hair":"22181f","accent":"74265e","detail":7,"crown":2,"width":1.071},{"id":106,"name":"Bút Tiên","description":"Trò chơi gọi hồn bằng bút","kind":"shadow","mode":"pulse","seed":"4668227223033684314","height":0.996,"speed":1.95,"sight":6.4,"skin":"b0a7a1","cloth":"2a593d","hair":"172d20","accent":"237443","detail":2,"crown":1,"width":0.995},{"id":107,"name":"Đĩa Tiên","description":"Trò chơi gọi hồn bằng đĩa","kind":"statue","mode":"watch","seed":"9691484199792093232","height":0.964,"speed":1.38,"sight":7.3,"skin":"777a72","cloth":"193f28","hair":"65665f","accent":"1e7a43","detail":1,"crown":2,"width":0.939},{"id":108,"name":"Điệp Tiên","description":"Hồn bướm/gọi hồn","kind":"robed","mode":"patrol","seed":"9462130302155728437","height":0.911,"speed":1.74,"sight":10.7,"skin":"856e69","cloth":"3e435d","hair":"272a34","accent":"384795","detail":7,"crown":2,"width":1.089},{"id":109,"name":"Gương Tiên","description":"Gọi hồn qua gương","kind":"shadow","mode":"pulse","seed":"60852256134489763","height":0.909,"speed":1.27,"sight":8.4,"skin":"b8a098","cloth":"5c4a40","hair":"362921","accent":"6c4c3a","detail":5,"crown":1,"width":0.92},{"id":110,"name":"Cát Cát","description":"Ma nữ gọi hồn","kind":"floating","mode":"pulse","seed":"3451085339333616917","height":1.048,"speed":2.04,"sight":7.7,"skin":"76726d","cloth":"532d49","hair":"271c24","accent":"873a71","detail":7,"crown":2,"width":0.951},{"id":111,"name":"Phi Đầu Man","description":"Ma bay đầu Trung Hoa","kind":"floating","mode":"patrol","seed":"13636585392312743619","height":1.03,"speed":1.61,"sight":10.2,"skin":"8a7572","cloth":"472e20","hair":"140f0d","accent":"ab7557","detail":5,"crown":1,"width":0.974},{"id":112,"name":"Đậu Quỷ","description":"Quỷ đậu mùa","kind":"shadow","mode":"crawl","seed":"17365648961905489718","height":1.036,"speed":1.41,"sight":8.4,"skin":"bdb08a","cloth":"4f301e","hair":"1f1915","accent":"b67450","detail":4,"crown":1,"width":1.036},{"id":113,"name":"Thủy Quỷ","description":"Quỷ nước","kind":"aquatic","mode":"crawl","seed":"17745539429861835024","height":0.908,"speed":1.43,"sight":10.2,"skin":"907d75","cloth":"3c4d55","hair":"172931","accent":"3682a2","detail":1,"crown":0,"width":0.959},{"id":114,"name":"Hỏa Quỷ","description":"Quỷ lửa","kind":"floating","mode":"patrol","seed":"14780105266577917306","height":0.956,"speed":1.93,"sight":7,"skin":"735f5b","cloth":"224554","hair":"0a0f12","accent":"1d556d","detail":4,"crown":1,"width":1.022},{"id":115,"name":"Thực Nhân Quỷ","description":"Quỷ ăn thịt người","kind":"floating","mode":"drift","seed":"7584176435765108084","height":0.883,"speed":1.49,"sight":9.1,"skin":"9e8c7b","cloth":"5e4443","hair":"1d1414","accent":"8e3a35","detail":1,"crown":2,"width":1.072},{"id":116,"name":"Vô Đầu Quỷ","description":"Quỷ không đầu","kind":"floating","mode":"pulse","seed":"5591996582647283805","height":1.099,"speed":1.32,"sight":9.3,"skin":"96867f","cloth":"322a16","hair":"312f2b","accent":"7d6d42","detail":3,"crown":4,"width":0.993},{"id":117,"name":"Hắc Sơn Lão Yêu","description":"Yêu quái núi đen","kind":"floating","mode":"crawl","seed":"14332961822240081792","height":1.161,"speed":1.86,"sight":6.7,"skin":"a89e98","cloth":"493a31","hair":"38302c","accent":"b05e2f","detail":2,"crown":2,"width":0.955},{"id":118,"name":"Lão Sơn Đạo Sĩ","description":"Đạo sĩ tà thuật","kind":"robed","mode":"crawl","seed":"3733108114795266352","height":0.91,"speed":1.74,"sight":7.6,"skin":"c7bfaf","cloth":"49233e","hair":"352631","accent":"8b4b79","detail":4,"crown":1,"width":1.108},{"id":119,"name":"Mae Nak","description":"Hồn ma người vợ chờ chồng Thái Lan","kind":"shadow","mode":"drift","seed":"11029118800229461072","height":1.005,"speed":1.93,"sight":9.4,"skin":"c5b2a9","cloth":"332721","hair":"271a13","accent":"8a5435","detail":7,"crown":4,"width":0.973},{"id":120,"name":"Krasue","description":"Ma lai Thái Lan","kind":"statue","mode":"watch","seed":"13850487096556479293","height":0.895,"speed":1.69,"sight":8,"skin":"777a72","cloth":"4a4436","hair":"65665f","accent":"a98835","detail":1,"crown":0,"width":0.933},{"id":121,"name":"Krahang","description":"Ma nam bay bằng mẹt","kind":"floating","mode":"drift","seed":"5876516816528332931","height":0.97,"speed":1.71,"sight":6.1,"skin":"9b9375","cloth":"291c34","hair":"2f2835","accent":"8758ac","detail":6,"crown":1,"width":0.95},{"id":122,"name":"Preta","description":"Quỷ đói","kind":"winged","mode":"patrol","seed":"16689588624126908703","height":1.063,"speed":1.43,"sight":9.7,"skin":"a18981","cloth":"3d2d24","hair":"16100d","accent":"8b573a","detail":0,"crown":4,"width":0.987},{"id":123,"name":"Phi Pop","description":"Ma ăn nội tạng","kind":"masked","mode":"pulse","seed":"14344091717693180061","height":0.996,"speed":2.04,"sight":8.5,"skin":"a49a8e","cloth":"553634","hair":"231a19","accent":"b74942","detail":2,"crown":3,"width":0.973},{"id":124,"name":"Phi Tai Hong","description":"Oán hồn chết đột ngột","kind":"robed","mode":"patrol","seed":"4676707767027318212","height":0.983,"speed":1.22,"sight":6.7,"skin":"c0ab95","cloth":"415e4d","hair":"1b221e","accent":"316e49","detail":3,"crown":4,"width":0.917},{"id":125,"name":"Phi Am","description":"Ma đè","kind":"schoolgirl","mode":"drift","seed":"3471041891753776548","height":1.122,"speed":1.64,"sight":7.5,"skin":"bdb9af","cloth":"273534","hair":"2a302f","accent":"2b8f83","detail":5,"crown":4,"width":0.93},{"id":126,"name":"Phi Kong Koi","description":"Ma nhảy một chân trong rừng","kind":"schoolgirl","mode":"pulse","seed":"8236853197230905738","height":0.962,"speed":1.82,"sight":7.9,"skin":"c7bcb7","cloth":"462c3f","hair":"1e181c","accent":"6c2358","detail":6,"crown":0,"width":0.943},{"id":127,"name":"Nang Tani","description":"Ma nữ cây chuối","kind":"robed","mode":"crawl","seed":"16039461303270655392","height":0.874,"speed":1.68,"sight":7.6,"skin":"928772","cloth":"1b3844","hair":"1f272a","accent":"4894b4","detail":2,"crown":0,"width":0.93},{"id":128,"name":"Nang Takhian","description":"Ma nữ cây gỗ cổ thụ","kind":"masked","mode":"drift","seed":"14366869661540921104","height":1.153,"speed":1.7,"sight":9.3,"skin":"9f9694","cloth":"4e353d","hair":"27181d","accent":"8a344e","detail":7,"crown":2,"width":0.915},{"id":129,"name":"Nang Ram","description":"Ma nữ múa Thái","kind":"shadow","mode":"pulse","seed":"10440268758308442972","height":1.147,"speed":1.77,"sight":7.2,"skin":"b1a89d","cloth":"264441","hair":"1f2d2b","accent":"539f96","detail":5,"crown":3,"width":0.896},{"id":130,"name":"Kumantong","description":"Vong nhi nuôi lấy lộc","kind":"floating","mode":"crawl","seed":"12148606814780187772","height":1.069,"speed":1.57,"sight":10.6,"skin":"857f6a","cloth":"5b4234","hair":"34261e","accent":"ad6035","detail":5,"crown":2,"width":0.877},{"id":131,"name":"Luk Thep","description":"Búp bê thần linh","kind":"doll","mode":"patrol","seed":"3057608885276875934","height":1.002,"speed":1.76,"sight":10.9,"skin":"958c72","cloth":"132932","hair":"0d161a","accent":"3c6374","detail":7,"crown":4,"width":1.011},{"id":132,"name":"Pret","description":"Ma cao lều nghều miệng nhỏ","kind":"schoolgirl","mode":"patrol","seed":"14145962901281808261","height":1.032,"speed":1.7,"sight":10.1,"skin":"837369","cloth":"331e25","hair":"150d10","accent":"8d475c","detail":6,"crown":4,"width":0.923},{"id":133,"name":"Pontianak","description":"Ma nữ sản phụ Malaysia","kind":"floating","mode":"patrol","seed":"5447634648865237657","height":1.106,"speed":2.02,"sight":8.8,"skin":"998b7a","cloth":"19333f","hair":"0d1113","accent":"397189","detail":7,"crown":2,"width":0.949},{"id":134,"name":"Kuntilanak","description":"Ma nữ sản phụ Indonesia","kind":"floating","mode":"crawl","seed":"7080510658147184056","height":0.889,"speed":2.01,"sight":10.2,"skin":"c5b4a5","cloth":"422f35","hair":"1b1416","accent":"b2365b","detail":6,"crown":4,"width":0.943},{"id":135,"name":"Pocong","description":"Ma xác quấn khăn liệm","kind":"schoolgirl","mode":"patrol","seed":"11841248077388820220","height":1.161,"speed":1.96,"sight":9.5,"skin":"937e76","cloth":"1d2341","hair":"101322","accent":"33449d","detail":6,"crown":2,"width":1.021},{"id":136,"name":"Sundel Bolong","description":"Ma nữ lưng thủng lỗ","kind":"masked","mode":"patrol","seed":"16508442487784751282","height":1.144,"speed":1.59,"sight":6.2,"skin":"7e6b66","cloth":"431f1d","hair":"361c1a","accent":"7b2e29","detail":0,"crown":2,"width":0.999},{"id":137,"name":"Tuyul","description":"Ma trẻ con ăn trộm tiền","kind":"schoolgirl","mode":"crawl","seed":"15806515600258350840","height":0.935,"speed":1.36,"sight":9.4,"skin":"a7a198","cloth":"522846","hair":"34232f","accent":"9a347e","detail":3,"crown":4,"width":0.885},{"id":138,"name":"Genderuwo","description":"Quỷ lông lá cao lớn","kind":"tall","mode":"crawl","seed":"4567195365190354495","height":1.107,"speed":1.57,"sight":6.9,"skin":"958c72","cloth":"504528","hair":"2a271f","accent":"b6933a","detail":7,"crown":3,"width":1.015},{"id":139,"name":"Wewe Gombel","description":"Ma nữ bắt cóc trẻ em","kind":"child","mode":"patrol","seed":"8955238140252373771","height":1.043,"speed":1.91,"sight":9.1,"skin":"867469","cloth":"453a1e","hair":"262218","accent":"a58940","detail":2,"crown":2,"width":0.981},{"id":140,"name":"Rangda","description":"Nữ hoàng phù thủy ác quỷ Bali","kind":"aquatic","mode":"drift","seed":"14239924698256354753","height":1.057,"speed":1.34,"sight":7.6,"skin":"735b55","cloth":"3f3249","hair":"201c23","accent":"4e2371","detail":2,"crown":0,"width":0.864},{"id":141,"name":"Leyak","description":"Phù thủy bay đầu Bali","kind":"aquatic","mode":"drift","seed":"13557308064861043146","height":1.144,"speed":1.33,"sight":9.7,"skin":"beb198","cloth":"462f57","hair":"140d1a","accent":"683392","detail":1,"crown":3,"width":1.029},{"id":142,"name":"Manananggal","description":"Ma nửa người có cánh Philippines","kind":"winged","mode":"pulse","seed":"9170281046688146297","height":0.902,"speed":1.38,"sight":7.9,"skin":"ae9b98","cloth":"132831","hair":"181b1c","accent":"468aa8","detail":3,"crown":0,"width":0.952},{"id":143,"name":"Tiyanak","description":"Quỷ đội lốt trẻ sơ sinh","kind":"winged","mode":"pulse","seed":"6330990559658160616","height":0.976,"speed":1.63,"sight":10.9,"skin":"8f7f70","cloth":"32474f","hair":"16272f","accent":"24617c","detail":7,"crown":3,"width":0.867},{"id":144,"name":"Aswang","description":"Quái vật biến hình hút máu","kind":"aquatic","mode":"patrol","seed":"4379963195884477451","height":1.107,"speed":1.96,"sight":9.6,"skin":"816963","cloth":"37251b","hair":"1e1713","accent":"ae714e","detail":5,"crown":0,"width":0.953},{"id":145,"name":"Tikbalang","description":"Quái vật đầu ngựa thân người","kind":"beast","mode":"drift","seed":"17738813051989009526","height":1.115,"speed":1.24,"sight":8.7,"skin":"89857b","cloth":"31553f","hair":"29352e","accent":"277f4a","detail":2,"crown":0,"width":0.943},{"id":146,"name":"Kapre","description":"Người khổng lồ hút xì gà trên cây","kind":"tall","mode":"pulse","seed":"3312403936124329727","height":1.074,"speed":1.7,"sight":9.7,"skin":"807970","cloth":"332a25","hair":"312924","accent":"9b603e","detail":2,"crown":2,"width":1.12},{"id":147,"name":"White Lady","description":"Quý bà áo trắng","kind":"robed","mode":"crawl","seed":"4129149550572273644","height":1.078,"speed":1.4,"sight":10.5,"skin":"9c938f","cloth":"c7c3b7","hair":"130c11","accent":"7e2666","detail":5,"crown":2,"width":0.902},{"id":148,"name":"Black Lady","description":"Quý bà áo đen","kind":"robed","mode":"crawl","seed":"12857734134629100054","height":0.884,"speed":1.74,"sight":7.4,"skin":"8e887f","cloth":"25252a","hair":"211d24","accent":"562180","detail":0,"crown":4,"width":0.874},{"id":149,"name":"Cheonyeo Gwishin","description":"Ma trinh nữ Hàn Quốc","kind":"floating","mode":"pulse","seed":"9629241986349682068","height":1.145,"speed":1.24,"sight":9,"skin":"74665f","cloth":"612f3e","hair":"1f0f14","accent":"b6637c","detail":3,"crown":1,"width":0.912},{"id":150,"name":"Dalgyal Gwishin","description":"Ma quả trứng không mặt","kind":"masked","mode":"pulse","seed":"5580909822962995021","height":0.966,"speed":1.96,"sight":10.9,"skin":"83736a","cloth":"5f4e44","hair":"372f2a","accent":"70391b","detail":0,"crown":3,"width":1.058},{"id":151,"name":"Mul Gwishin","description":"Ma nước Hàn Quốc","kind":"aquatic","mode":"drift","seed":"3945164683370748617","height":1.131,"speed":1.39,"sight":6.7,"skin":"7a776b","cloth":"5f2a27","hair":"331917","accent":"894a46","detail":1,"crown":1,"width":0.984},{"id":152,"name":"Mongdal Gwishin","description":"Ma chàng trai độc thân","kind":"robed","mode":"drift","seed":"5437195404393047894","height":0.906,"speed":1.99,"sight":7.3,"skin":"a89780","cloth":"203127","hair":"29312c","accent":"31ab62","detail":0,"crown":3,"width":1.048},{"id":153,"name":"Jangsan Beom","description":"Quái thú hổ trắng giả giọng","kind":"beast","mode":"pulse","seed":"5969352098252105221","height":1.123,"speed":1.6,"sight":9.1,"skin":"c1b0ab","cloth":"3b5662","hair":"1f2c32","accent":"2e6075","detail":7,"crown":4,"width":0.953},{"id":154,"name":"Gumiho","description":"Hồ ly chín đuôi Hàn Quốc","kind":"beast","mode":"crawl","seed":"7590872407397721425","height":1.092,"speed":1.89,"sight":7.5,"skin":"b1a298","cloth":"25362c","hair":"1b211e","accent":"47825f","detail":0,"crown":2,"width":1.032},{"id":155,"name":"Dokkaebi","description":"Yêu tinh Hàn Quốc","kind":"statue","mode":"watch","seed":"15648414508461970438","height":1.157,"speed":1.61,"sight":9.8,"skin":"777a72","cloth":"183440","hair":"65665f","accent":"305e71","detail":2,"crown":1,"width":0.961},{"id":156,"name":"Bulgasari","description":"Quái thú ăn sắt","kind":"beast","mode":"pulse","seed":"4861134445746552461","height":1.086,"speed":1.16,"sight":7.5,"skin":"86776a","cloth":"4a3534","hair":"110a0a","accent":"884f4b","detail":0,"crown":4,"width":1.05},{"id":157,"name":"Eoduksini","description":"Ma bóng tối phình to","kind":"statue","mode":"watch","seed":"17859522243889565772","height":0.949,"speed":1.72,"sight":6.5,"skin":"777a72","cloth":"403824","hair":"65665f","accent":"7a6531","detail":5,"crown":4,"width":0.921},{"id":158,"name":"Changgwi","description":"Ma trành Hàn Quốc","kind":"robed","mode":"drift","seed":"9848198934373514901","height":0.903,"speed":2.01,"sight":9.7,"skin":"ad9a95","cloth":"2e3f46","hair":"101a1f","accent":"367590","detail":7,"crown":1,"width":0.985},{"id":159,"name":"Imugi","description":"Mãng xà chưa hóa rồng","kind":"shadow","mode":"patrol","seed":"10213708618861279317","height":0.92,"speed":1.69,"sight":10.2,"skin":"997b70","cloth":"463b1f","hair":"241e10","accent":"b59a55","detail":2,"crown":0,"width":0.925},{"id":160,"name":"Bloody Mary","description":"Bà Mary đẫm máu trong gương","kind":"masked","mode":"watch","seed":"13991810628127511965","height":1.123,"speed":1.72,"sight":10.8,"skin":"ab908b","cloth":"3b4f57","hair":"1a2c33","accent":"508297","detail":5,"crown":3,"width":0.867},{"id":161,"name":"Slenderman","description":"Gã mảnh khảnh không mặt","kind":"masked","mode":"crawl","seed":"7868642910714933217","height":1.056,"speed":1.38,"sight":7.7,"skin":"87816e","cloth":"1f3729","hair":"1e2320","accent":"447d5b","detail":5,"crown":2,"width":1.008},{"id":162,"name":"Jeff the Killer","description":"Sát nhân rạch miệng mỉm cười","kind":"masked","mode":"watch","seed":"16043643399143189836","height":1.02,"speed":1.88,"sight":7.6,"skin":"bbac9d","cloth":"1c413d","hair":"111918","accent":"407871","detail":5,"crown":1,"width":1.075},{"id":163,"name":"Smile Dog","description":"Chú chó mỉm cười quái dị","kind":"beast","mode":"crawl","seed":"11885427550280336668","height":0.909,"speed":1.85,"sight":7.8,"skin":"9d857a","cloth":"3f1925","hair":"372c2f","accent":"973754","detail":4,"crown":3,"width":0.963},{"id":164,"name":"Ben Drowned","description":"Linh hồn chết đuối trong game","kind":"floating","mode":"drift","seed":"14384993697961169215","height":1.007,"speed":1.73,"sight":6.5,"skin":"857a77","cloth":"2c2134","hair":"0f0914","accent":"8040b2","detail":3,"crown":3,"width":1.058},{"id":165,"name":"Eyeless Jack","description":"Gã Jack không mắt","kind":"masked","mode":"watch","seed":"17614316312464266887","height":1.059,"speed":1.92,"sight":6.2,"skin":"b8aaa0","cloth":"553b43","hair":"342126","accent":"902847","detail":7,"crown":1,"width":1.005},{"id":166,"name":"Laughing Jack","description":"Gã hề Jack cười điên dại","kind":"schoolgirl","mode":"patrol","seed":"32555556728111183","height":1.104,"speed":1.61,"sight":10.8,"skin":"827c78","cloth":"362b24","hair":"37251a","accent":"714127","detail":0,"crown":0,"width":0.94},{"id":167,"name":"Clockwork","description":"Cô gái gắn đồng hồ vào mắt","kind":"schoolgirl","mode":"watch","seed":"4034906193814454180","height":1.079,"speed":1.94,"sight":8.5,"skin":"978986","cloth":"29533a","hair":"121d17","accent":"3ca566","detail":0,"crown":2,"width":1.078},{"id":168,"name":"Ticci Toby","description":"Sát nhân cầm rìu co giật","kind":"masked","mode":"watch","seed":"14610368786454011671","height":0.939,"speed":1.3,"sight":9.5,"skin":"8f886a","cloth":"153531","hair":"223432","accent":"4fb7aa","detail":3,"crown":4,"width":1.059},{"id":169,"name":"Masky","description":"Sát nhân đeo mặt nạ trắng","kind":"masked","mode":"watch","seed":"13439124276040257601","height":0.987,"speed":1.75,"sight":7.9,"skin":"998d74","cloth":"232c59","hair":"11131e","accent":"34438f","detail":4,"crown":1,"width":0.987},{"id":170,"name":"Hoodie","description":"Sát nhân trùm mũ vàng","kind":"statue","mode":"watch","seed":"9574754624849931811","height":0.924,"speed":1.75,"sight":9.6,"skin":"777a72","cloth":"243b2d","hair":"65665f","accent":"3a7552","detail":3,"crown":4,"width":0.976},{"id":171,"name":"Herobrine","description":"Thực thể mắt trắng trong Minecraft","kind":"robed","mode":"patrol","seed":"16970123489354778941","height":1.133,"speed":2.01,"sight":6.2,"skin":"b2aca4","cloth":"615127","hair":"1a1917","accent":"a58d50","detail":6,"crown":3,"width":1.128},{"id":172,"name":"Siren Head","description":"Quái vật đầu còi hú","kind":"statue","mode":"watch","seed":"18321667585743909298","height":1.142,"speed":1.9,"sight":6.7,"skin":"777a72","cloth":"274654","hair":"65665f","accent":"2b7392","detail":2,"crown":0,"width":1.122},{"id":173,"name":"Cartoon Cat","description":"Mèo hoạt hình quái dị","kind":"beast","mode":"patrol","seed":"15859309159857290181","height":0.975,"speed":1.87,"sight":6.4,"skin":"a2998b","cloth":"47273e","hair":"281f26","accent":"a12b80","detail":5,"crown":4,"width":0.906},{"id":174,"name":"Long Horse","description":"Ngựa cổ dài vô tận","kind":"longneck","mode":"watch","seed":"17600852227660947072","height":1.111,"speed":1.64,"sight":9.4,"skin":"947e71","cloth":"2b2231","hair":"0e0a12","accent":"8a56b2","detail":7,"crown":4,"width":1.103},{"id":175,"name":"Momo","description":"Quái vật mặt người thân chim","kind":"winged","mode":"drift","seed":"15918126994393486392","height":1.161,"speed":1.34,"sight":7.7,"skin":"96887f","cloth":"2f2239","hair":"1e1c20","accent":"5b2e7d","detail":4,"crown":3,"width":0.957},{"id":176,"name":"Annabelle","description":"Búp bê quỷ ám","kind":"doll","mode":"crawl","seed":"3921403889707441835","height":0.875,"speed":1.2,"sight":8.1,"skin":"a49a88","cloth":"583b44","hair":"211518","accent":"a43254","detail":1,"crown":1,"width":1.03},{"id":177,"name":"Chucky","description":"Búp bê sát nhân","kind":"doll","mode":"patrol","seed":"15458029245957688806","height":0.943,"speed":1.36,"sight":7.5,"skin":"b1a09c","cloth":"3c2134","hair":"22151e","accent":"862b6d","detail":5,"crown":3,"width":0.907},{"id":178,"name":"Valak","description":"Ác quỷ sơ","kind":"robed","mode":"patrol","seed":"14462467451599010498","height":1.135,"speed":1.59,"sight":10.9,"skin":"c4b3aa","cloth":"1f3740","hair":"111415","accent":"5d95ad","detail":4,"crown":1,"width":1.112},{"id":179,"name":"Pennywise","description":"Gã hề nhảy múa","kind":"robed","mode":"watch","seed":"10776535509543916886","height":1.114,"speed":1.98,"sight":7,"skin":"a88f8b","cloth":"202335","hair":"1f2235","accent":"3043a9","detail":6,"crown":4,"width":1.083},{"id":180,"name":"Freddy Krueger","description":"Ác quỷ trong giấc mơ","kind":"shadow","mode":"pulse","seed":"3856801538889492125","height":1.069,"speed":1.6,"sight":7.9,"skin":"776d66","cloth":"483023","hair":"0e0b09","accent":"6c3a1f","detail":6,"crown":3,"width":1.111},{"id":181,"name":"Jason Voorhees","description":"Sát nhân đeo mặt nạ khúc côn cầu","kind":"masked","mode":"crawl","seed":"5743936820147357501","height":0.873,"speed":1.4,"sight":9.9,"skin":"bca78c","cloth":"381a18","hair":"301f1d","accent":"6d3d3a","detail":7,"crown":4,"width":1.015},{"id":182,"name":"Michael Myers","description":"Sát nhân bóng tối Halloween","kind":"statue","mode":"watch","seed":"14766259387515260949","height":1.165,"speed":1.53,"sight":10.8,"skin":"777a72","cloth":"532331","hair":"65665f","accent":"963c57","detail":4,"crown":2,"width":0.939},{"id":183,"name":"Leatherface","description":"Gã mặt da","kind":"schoolgirl","mode":"pulse","seed":"16103416381095481435","height":0.896,"speed":1.65,"sight":6.6,"skin":"8e876b","cloth":"494232","hair":"2f2a1c","accent":"a58e55","detail":7,"crown":2,"width":0.99},{"id":184,"name":"Ghostface","description":"Sát nhân mặt nạ ma","kind":"masked","mode":"drift","seed":"2570402742411263838","height":1.052,"speed":1.72,"sight":8.6,"skin":"9c9988","cloth":"63413f","hair":"160f0f","accent":"733835","detail":1,"crown":1,"width":1.114},{"id":185,"name":"Pinhead","description":"Thủ lĩnh quỷ cắm đinh","kind":"schoolgirl","mode":"drift","seed":"8578747497585540894","height":1.045,"speed":1.71,"sight":9.4,"skin":"9e9b92","cloth":"34515e","hair":"121618","accent":"1c556d","detail":4,"crown":2,"width":1.094},{"id":186,"name":"Candyman","description":"Ma kẹo ong","kind":"masked","mode":"watch","seed":"193946926922649287","height":0.985,"speed":1.9,"sight":6,"skin":"a18e7b","cloth":"472f22","hair":"241d19","accent":"a2603b","detail":3,"crown":4,"width":0.978},{"id":187,"name":"Samara Morgan","description":"Ma nữ giếng sâu","kind":"masked","mode":"patrol","seed":"4496405545625449141","height":1.052,"speed":1.65,"sight":8.5,"skin":"8f8777","cloth":"3d5a49","hair":"1e3728","accent":"3e7955","detail":7,"crown":1,"width":0.994},{"id":188,"name":"La Llorona","description":"Người phụ nữ khóc than","kind":"statue","mode":"watch","seed":"7998593794928713045","height":0.939,"speed":1.24,"sight":10,"skin":"777a72","cloth":"552849","hair":"65665f","accent":"99357d","detail":6,"crown":4,"width":1.062},{"id":189,"name":"El Cucuy","description":"Ông kẹ Mỹ Latin","kind":"robed","mode":"watch","seed":"17647818774367102638","height":0.9,"speed":1.86,"sight":9.1,"skin":"9a9483","cloth":"5e4436","hair":"231a15","accent":"af673f","detail":0,"crown":1,"width":0.862},{"id":190,"name":"El Silbón","description":"Người đàn ông huýt sáo","kind":"statue","mode":"watch","seed":"16292787631133826324","height":1.059,"speed":1.88,"sight":9.2,"skin":"777a72","cloth":"295954","hair":"65665f","accent":"38736c","detail":5,"crown":0,"width":1.088},{"id":191,"name":"Chupacabra","description":"Quái thú hút máu dê","kind":"beast","mode":"pulse","seed":"10448400380285216301","height":1.096,"speed":1.4,"sight":6.9,"skin":"7d7561","cloth":"613c27","hair":"110c09","accent":"aa7557","detail":3,"crown":3,"width":0.87},{"id":192,"name":"Mothman","description":"Người bướm báo điềm gở","kind":"statue","mode":"watch","seed":"15993647263558031029","height":0.914,"speed":1.54,"sight":6.6,"skin":"777a72","cloth":"354248","hair":"65665f","accent":"4a798d","detail":2,"crown":0,"width":0.938},{"id":193,"name":"Jersey Devil","description":"Ác quỷ vùng Jersey","kind":"robed","mode":"watch","seed":"3698748520684949787","height":1.125,"speed":1.82,"sight":8.3,"skin":"847b7a","cloth":"2c3043","hair":"101116","accent":"3e4ea0","detail":2,"crown":1,"width":1.06},{"id":194,"name":"Wendigo","description":"Quái thú ăn thịt người mùa đông","kind":"beast","mode":"drift","seed":"13643619027017528933","height":0.89,"speed":1.3,"sight":6.2,"skin":"8d7f7c","cloth":"2a4643","hair":"18322f","accent":"58a59c","detail":6,"crown":2,"width":0.995},{"id":195,"name":"Skinwalker","description":"Phù thủy lột da biến hình","kind":"aquatic","mode":"drift","seed":"6442352493038258132","height":0.972,"speed":1.88,"sight":6.4,"skin":"937c77","cloth":"572b38","hair":"341c23","accent":"7a3a4d","detail":6,"crown":2,"width":0.991},{"id":196,"name":"Rake","description":"Sinh vật cào cấu kỳ dị","kind":"beast","mode":"drift","seed":"8103891659975912597","height":1.161,"speed":1.68,"sight":8,"skin":"968b76","cloth":"305260","hair":"121314","accent":"36728c","detail":6,"crown":0,"width":0.95},{"id":197,"name":"Banshee","description":"Nữ thần báo tử hét vang","kind":"schoolgirl","mode":"patrol","seed":"6497572235547380949","height":1.043,"speed":1.39,"sight":6.5,"skin":"958f89","cloth":"345652","hair":"091110","accent":"46a79b","detail":0,"crown":2,"width":1.083},{"id":198,"name":"Dullahan","description":"Kỵ sĩ không đầu","kind":"floating","mode":"watch","seed":"6036537808253668421","height":0.888,"speed":1.39,"sight":10.1,"skin":"8f8786","cloth":"1d3742","hair":"162228","accent":"4c8097","detail":3,"crown":0,"width":0.927},{"id":199,"name":"Poltergeist","description":"Ma phá phách đồ đạc","kind":"floating","mode":"patrol","seed":"4085492626138448453","height":1.093,"speed":1.77,"sight":10.8,"skin":"8d8776","cloth":"4c2441","hair":"291a25","accent":"9d3c82","detail":3,"crown":4,"width":1.025},{"id":200,"name":"Shadow Person","description":"Người bóng đen","kind":"robed","mode":"patrol","seed":"7074270290908658497","height":1.158,"speed":1.68,"sight":10.7,"skin":"ab9e9b","cloth":"1a3b27","hair":"111c16","accent":"2ba95e","detail":7,"crown":0,"width":0.928},{"id":201,"name":"Hat Man","description":"Gã đội mũ bóng đen","kind":"winged","mode":"watch","seed":"366147460288008941","height":1.15,"speed":1.49,"sight":7.3,"skin":"b1a4a2","cloth":"28404b","hair":"1d2b31","accent":"256e8d","detail":6,"crown":4,"width":0.995},{"id":202,"name":"Black-Eyed Kids","description":"Những đứa trẻ mắt đen","kind":"robed","mode":"watch","seed":"8132883840502143626","height":0.991,"speed":1.87,"sight":10.5,"skin":"907774","cloth":"46242e","hair":"201619","accent":"712b40","detail":7,"crown":0,"width":0.95},{"id":203,"name":"Smiling Man","description":"Gã đàn ông nhảy múa mỉm cười","kind":"masked","mode":"pulse","seed":"14358395473846159429","height":0.883,"speed":1.65,"sight":7.6,"skin":"c8bbac","cloth":"43252e","hair":"1a1315","accent":"ab516c","detail":0,"crown":0,"width":1.098},{"id":204,"name":"Babadook","description":"Quái vật sách tranh","kind":"shadow","mode":"watch","seed":"761291462625042881","height":0.963,"speed":2.03,"sight":10.7,"skin":"a5977f","cloth":"3e1b18","hair":"2b1a19","accent":"924641","detail":3,"crown":3,"width":0.929},{"id":205,"name":"Boogeyman","description":"Ông kẹ phương Tây","kind":"statue","mode":"watch","seed":"6107579254087583116","height":0.875,"speed":1.47,"sight":8.4,"skin":"777a72","cloth":"25293c","hair":"65665f","accent":"29367e","detail":5,"crown":2,"width":1.105},{"id":206,"name":"Krampus","description":"Ác quỷ Giáng sinh","kind":"floating","mode":"drift","seed":"6737418958073268461","height":1.053,"speed":1.48,"sight":9,"skin":"7c7364","cloth":"3c242c","hair":"130d0f","accent":"9c2b4d","detail":7,"crown":3,"width":1.119},{"id":207,"name":"Dracula","description":"Ma cà rồng chúa","kind":"shadow","mode":"crawl","seed":"379612045919396523","height":0.939,"speed":1.59,"sight":8.3,"skin":"b1a78e","cloth":"3f2c2b","hair":"1a1111","accent":"ad3932","detail":7,"crown":1,"width":1.096},{"id":208,"name":"Nosferatu","description":"Ma cà rồng cổ đại","kind":"longneck","mode":"drift","seed":"17295644838589657437","height":1.045,"speed":1.42,"sight":7.1,"skin":"c9afa6","cloth":"335753","hair":"0d1413","accent":"4b938a","detail":1,"crown":1,"width":1.084},{"id":209,"name":"Bathsheba","description":"Phù thủy treo cổ","kind":"aquatic","mode":"watch","seed":"12088396920183786751","height":1.084,"speed":1.68,"sight":6.8,"skin":"94877c","cloth":"3b312b","hair":"110c0a","accent":"7d4d33","detail":5,"crown":0,"width":1.081},{"id":210,"name":"Vecna","description":"Chúa tể thế giới ngược","kind":"robed","mode":"crawl","seed":"11187006875989081925","height":1.116,"speed":1.36,"sight":7.1,"skin":"b6a39f","cloth":"57313d","hair":"160a0e","accent":"782840","detail":0,"crown":2,"width":0.896},{"id":211,"name":"Art the Clown","description":"Gã hề sát nhân câm","kind":"statue","mode":"watch","seed":"3923309937806351384","height":1.003,"speed":1.73,"sight":10.4,"skin":"777a72","cloth":"233a37","hair":"65665f","accent":"447a74","detail":7,"crown":2,"width":1.032},{"id":212,"name":"Jigsaw","description":"Sát nhân trò chơi sinh tử","kind":"robed","mode":"watch","seed":"2420657976682006362","height":0.996,"speed":1.17,"sight":7.5,"skin":"797459","cloth":"181e3d","hair":"1c1e28","accent":"3144ac","detail":2,"crown":1,"width":1.076},{"id":213,"name":"Regan MacNeil","description":"Cô bé bị quỷ ám","kind":"floating","mode":"crawl","seed":"17413132955940025331","height":1.14,"speed":1.98,"sight":11,"skin":"a59885","cloth":"415e5a","hair":"243332","accent":"42b2a5","detail":7,"crown":2,"width":1.028},{"id":214,"name":"Pazuzu","description":"Ác quỷ gió Assyria","kind":"masked","mode":"drift","seed":"10266298312570333776","height":1.104,"speed":1.18,"sight":9.8,"skin":"c8ab95","cloth":"203330","hair":"1c2020","accent":"46a095","detail":5,"crown":1,"width":1.001},{"id":215,"name":"Bagul","description":"Thần ăn linh hồn trẻ em","kind":"floating","mode":"watch","seed":"17184060666553031314","height":0.908,"speed":1.35,"sight":6.4,"skin":"968b80","cloth":"363c59","hair":"090a0f","accent":"5c68a9","detail":4,"crown":1,"width":0.885},{"id":216,"name":"Red Face Demon","description":"Quỷ mặt đỏ","kind":"floating","mode":"watch","seed":"15647569689851227989","height":1.034,"speed":1.81,"sight":6.7,"skin":"9d998a","cloth":"282d46","hair":"15161a","accent":"5b69b5","detail":7,"crown":1,"width":1.086},{"id":217,"name":"Woman in Black","description":"Người phụ nữ áo đen","kind":"robed","mode":"drift","seed":"7048657345148464629","height":1.112,"speed":1.49,"sight":8.3,"skin":"9b968b","cloth":"25252a","hair":"111618","accent":"3c6373","detail":0,"crown":3,"width":1.025},{"id":218,"name":"Nun","description":"Ma sơ","kind":"robed","mode":"drift","seed":"2926582245020347212","height":1.055,"speed":1.33,"sight":10.2,"skin":"a29c8f","cloth":"29413f","hair":"0c1413","accent":"47988f","detail":0,"crown":2,"width":1.04},{"id":219,"name":"Crooked Man","description":"Ông già còng lưng","kind":"floating","mode":"pulse","seed":"18329219203065921894","height":0.879,"speed":1.97,"sight":6.4,"skin":"b5a9a5","cloth":"1f2647","hair":"080910","accent":"404a7d","detail":4,"crown":1,"width":0.994},{"id":220,"name":"Ferryman","description":"Người lái đò âm phủ","kind":"schoolgirl","mode":"patrol","seed":"3080183394930082876","height":1.107,"speed":1.48,"sight":9.2,"skin":"9a8d79","cloth":"634c40","hair":"1f1510","accent":"865a42","detail":6,"crown":2,"width":1.111}]'),o_={items:r_},Se=n=>new Set(n),a_={floating:Se([32,37,41,59,62,67,80,111,120,130,141,188,197]),masked:Se([20,26,30,43,49,66,69,70,74,92,97,100,145,150,161,162,165,169,181,183,184,186,187,211,214]),robed:Se([46,101,102,135,152,166,170,171,178,179,193,202,217,218]),shadow:Se([44,45,55,68,73,99,112,119,125,129,138,144,146,160,168,180,182,185,190,200,201,204,205,207,210,212,215,216,220]),child:Se([8,46,88,94,130,137,143,202]),tall:Se([10,138,146,161,219]),longneck:Se([22,59,63,174,208]),winged:Se([30,75,142,175,192,193,214]),beast:Se([174]),doll:Se([13,14,131,176,177])},c_=Se([8,10,11,24,26,31,38,40,41,42,43,44,45,46,47,48,49,52,54,56,59,67,68,69,70,71,73,74,75,76,79,80,81,82,85,86,88,90,93,97,98,99,100,101,102,106,107,111,112,113,114,115,116,117,118,121,122,126,130,132,137,138,143,144,145,146,152,155,156,157,159,161,162,165,166,168,169,170,171,172,173,174,177,179,180,181,182,183,184,185,186,189,190,191,192,193,194,195,196,198,200,201,203,204,205,206,207,208,210,211,212,214,215,219,220]),l_=Se([8,24,26,31,41,42,44,45,47,49,56,59,67,70,74,86,88,97,98,100,101,102,112,113,114,116,130,132,137,138,143,146,150,155,157,165,171,172,180,185,194,196,198,206,208,210,214,216,219]),h_=Se([26,150,161,200]),d_=Se([165,171,202]),u_=Se([44,45,66,67,68,70,97,117,138,155,156,193,194,206,214]),f_=Se([10,43,59,118,170,184,201,204,212,220]),p_=Se([36,38,56,58]),m_=Se([116,198]),g_=Se([80,111,120,141]),__=Se([166,179,211]);function v_(n){const t=n.id;let e=n.kind;for(const[i,s]of Object.entries(a_))s.has(t)&&(e=i);return{...n,kind:e,traits:{masculine:c_.has(t),bald:l_.has(t),faceless:h_.has(t),eyeless:d_.has(t),horns:u_.has(t),hat:f_.has(t),manyEyes:p_.has(t),headless:m_.has(t),floatingHead:g_.has(t),clown:__.has(t)}}}const Hl=Object.assign({"../../Assets/Resources/Ghosts/G001.obj":()=>B(()=>import("./G001-C9q8bZLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G002.obj":()=>B(()=>import("./G002-ComhKvcm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G003.obj":()=>B(()=>import("./G003-CCBQoc3M.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G004.obj":()=>B(()=>import("./G004-CubqztKK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G005.obj":()=>B(()=>import("./G005-CPdvZVfR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G006.obj":()=>B(()=>import("./G006-DzK7yxFj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G007.obj":()=>B(()=>import("./G007-DQnHrOY8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G008.obj":()=>B(()=>import("./G008-r3p9ixBg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G009.obj":()=>B(()=>import("./G009-CTaJ7Gj9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G010.obj":()=>B(()=>import("./G010-BDb8nt0Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G011.obj":()=>B(()=>import("./G011-C3dn-alJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G012.obj":()=>B(()=>import("./G012-Bz842eNY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G013.obj":()=>B(()=>import("./G013-C7LB9NnR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G014.obj":()=>B(()=>import("./G014-CUFP58sd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G015.obj":()=>B(()=>import("./G015-Wf7BhxRi.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G016.obj":()=>B(()=>import("./G016-DptJBgrA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G017.obj":()=>B(()=>import("./G017-BPIBCx_b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G018.obj":()=>B(()=>import("./G018-BJ-9Isdt.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G019.obj":()=>B(()=>import("./G019-D1P0HESY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G020.obj":()=>B(()=>import("./G020-BrLH3iL9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G021.obj":()=>B(()=>import("./G021-BJ_YHVfv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G022.obj":()=>B(()=>import("./G022-B7oQjSZb.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G023.obj":()=>B(()=>import("./G023-Bu249GeM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G024.obj":()=>B(()=>import("./G024-4UNWLLIk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G025.obj":()=>B(()=>import("./G025-CuOdSPVz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G026.obj":()=>B(()=>import("./G026-CcGWOoXI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G027.obj":()=>B(()=>import("./G027-D9RcCpW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G028.obj":()=>B(()=>import("./G028-BBQRwrxP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G029.obj":()=>B(()=>import("./G029-CHY_cVZ3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G030.obj":()=>B(()=>import("./G030-DAFgLKao.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G031.obj":()=>B(()=>import("./G031-CQ9e9zUk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G032.obj":()=>B(()=>import("./G032-GjLu_VJ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G033.obj":()=>B(()=>import("./G033-Csjq1NGh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G034.obj":()=>B(()=>import("./G034-DNmol9xv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G035.obj":()=>B(()=>import("./G035-BpKa0YeT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G036.obj":()=>B(()=>import("./G036-CR7CkM-Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G037.obj":()=>B(()=>import("./G037-B4aToLnn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G038.obj":()=>B(()=>import("./G038-D-ujkD7C.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G039.obj":()=>B(()=>import("./G039-sTgVlWHU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G040.obj":()=>B(()=>import("./G040-FYqK3xD6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G041.obj":()=>B(()=>import("./G041-B1DWCMqu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G042.obj":()=>B(()=>import("./G042-DXHt6hzu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G043.obj":()=>B(()=>import("./G043-D_33waOP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G044.obj":()=>B(()=>import("./G044-Cq8db7pJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G045.obj":()=>B(()=>import("./G045-CI8eify9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G046.obj":()=>B(()=>import("./G046-Dcpzzwjr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G047.obj":()=>B(()=>import("./G047-BBNkeQ6z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G048.obj":()=>B(()=>import("./G048-CRMGBjZd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G049.obj":()=>B(()=>import("./G049-DLnlREZS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G050.obj":()=>B(()=>import("./G050-C9vuf4JC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G051.obj":()=>B(()=>import("./G051-91omNmMa.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G052.obj":()=>B(()=>import("./G052-DVPuHOnM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G053.obj":()=>B(()=>import("./G053-CTWeABOn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G054.obj":()=>B(()=>import("./G054-CC1wP5oc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G055.obj":()=>B(()=>import("./G055-CjVJ8zXy.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G056.obj":()=>B(()=>import("./G056-Be2lnfwS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G057.obj":()=>B(()=>import("./G057-m2U2DBDJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G058.obj":()=>B(()=>import("./G058-CS8phUJe.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G059.obj":()=>B(()=>import("./G059-BF3jIkW6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G060.obj":()=>B(()=>import("./G060-BrR_O4iQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G061.obj":()=>B(()=>import("./G061-CaNY_wW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G062.obj":()=>B(()=>import("./G062-BrSSWA3L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G063.obj":()=>B(()=>import("./G063-B3P2AJqU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G064.obj":()=>B(()=>import("./G064-DtX5zmSI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G065.obj":()=>B(()=>import("./G065-CoR7IW6K.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G066.obj":()=>B(()=>import("./G066-DPFi1f4a.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G067.obj":()=>B(()=>import("./G067-c9EJAuJW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G068.obj":()=>B(()=>import("./G068-DEQa-aJG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G069.obj":()=>B(()=>import("./G069-CPQuiziK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G070.obj":()=>B(()=>import("./G070-CraeRutv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G071.obj":()=>B(()=>import("./G071-Bfof1GEs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G072.obj":()=>B(()=>import("./G072-iXPhUOcM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G073.obj":()=>B(()=>import("./G073-BXENyca1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G074.obj":()=>B(()=>import("./G074-VYRe8JZ2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G075.obj":()=>B(()=>import("./G075-BItUL__L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G076.obj":()=>B(()=>import("./G076-Ch22zK2-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G077.obj":()=>B(()=>import("./G077-CyvB_ORK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G078.obj":()=>B(()=>import("./G078-BvxZMkKv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G079.obj":()=>B(()=>import("./G079-cD-wGMUn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G080.obj":()=>B(()=>import("./G080-Bym41VJV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G081.obj":()=>B(()=>import("./G081-DjA1Z6cV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G082.obj":()=>B(()=>import("./G082-DxIwDvbr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G083.obj":()=>B(()=>import("./G083-CNLJvKC8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G084.obj":()=>B(()=>import("./G084-BgJnP8Wm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G085.obj":()=>B(()=>import("./G085-DkhrChfl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G086.obj":()=>B(()=>import("./G086-TPLNnGRq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G087.obj":()=>B(()=>import("./G087-NX_u7jbv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G088.obj":()=>B(()=>import("./G088-mNr7Y5xO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G089.obj":()=>B(()=>import("./G089-DW2gaz3P.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G090.obj":()=>B(()=>import("./G090-L32NoO31.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G091.obj":()=>B(()=>import("./G091-BdjKtEN2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G092.obj":()=>B(()=>import("./G092-BAAk9VIB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G093.obj":()=>B(()=>import("./G093-DHADxHcP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G094.obj":()=>B(()=>import("./G094-DsT5PVK9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G095.obj":()=>B(()=>import("./G095-D7GMuCgH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G096.obj":()=>B(()=>import("./G096-CvqL0eqM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G097.obj":()=>B(()=>import("./G097-DL3aCk8Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G098.obj":()=>B(()=>import("./G098-041nGckV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G099.obj":()=>B(()=>import("./G099-3SodxjhX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G100.obj":()=>B(()=>import("./G100-DcVgV2Tu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G101.obj":()=>B(()=>import("./G101-Cg0erGF2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G102.obj":()=>B(()=>import("./G102-CUvtfTY4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G103.obj":()=>B(()=>import("./G103-CqHY0IyW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G104.obj":()=>B(()=>import("./G104-CQ2izn57.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G105.obj":()=>B(()=>import("./G105-BufBsxc-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G106.obj":()=>B(()=>import("./G106-tGZjMOdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G107.obj":()=>B(()=>import("./G107-CKLieTz1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G108.obj":()=>B(()=>import("./G108-DhpKe8Og.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G109.obj":()=>B(()=>import("./G109-h9uMNw4j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G110.obj":()=>B(()=>import("./G110-CvByoF42.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G111.obj":()=>B(()=>import("./G111-CbbPfXph.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G112.obj":()=>B(()=>import("./G112-BI7Id0_O.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G113.obj":()=>B(()=>import("./G113-BrMXZm7b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G114.obj":()=>B(()=>import("./G114-DLanEUBp.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G115.obj":()=>B(()=>import("./G115-CDNZvvb6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G116.obj":()=>B(()=>import("./G116-B9Px3ASO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G117.obj":()=>B(()=>import("./G117-CZBBs5iM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G118.obj":()=>B(()=>import("./G118-BIoc6hTQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G119.obj":()=>B(()=>import("./G119-CwPcFM_X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G120.obj":()=>B(()=>import("./G120-RsO7_xyX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G121.obj":()=>B(()=>import("./G121-DULD4jvB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G122.obj":()=>B(()=>import("./G122-BPWrjTPj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G123.obj":()=>B(()=>import("./G123-1XPf_VT-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G124.obj":()=>B(()=>import("./G124-CF6A1zfC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G125.obj":()=>B(()=>import("./G125-BJxiXTkj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G126.obj":()=>B(()=>import("./G126-B9ZzkqB7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G127.obj":()=>B(()=>import("./G127-B_pB1SEl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G128.obj":()=>B(()=>import("./G128-qOg3Dero.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G129.obj":()=>B(()=>import("./G129-C6Hb2Pn5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G130.obj":()=>B(()=>import("./G130-B1RntoO1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G131.obj":()=>B(()=>import("./G131-Dcw7WYo4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G132.obj":()=>B(()=>import("./G132-DfRor6lR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G133.obj":()=>B(()=>import("./G133-VuWzgJOY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G134.obj":()=>B(()=>import("./G134-D2jqT9Sc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G135.obj":()=>B(()=>import("./G135-BJnWBlwA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G136.obj":()=>B(()=>import("./G136-BV65aWRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G137.obj":()=>B(()=>import("./G137-TrTYOaek.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G138.obj":()=>B(()=>import("./G138-B3xknM0X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G139.obj":()=>B(()=>import("./G139-BOVeKoZj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G140.obj":()=>B(()=>import("./G140-CDQCc9M8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G141.obj":()=>B(()=>import("./G141-B3Bj3jOD.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G142.obj":()=>B(()=>import("./G142-fSnLiI2S.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G143.obj":()=>B(()=>import("./G143-B7L0DP6I.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G144.obj":()=>B(()=>import("./G144-CS64EON6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G145.obj":()=>B(()=>import("./G145-BmffH5aq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G146.obj":()=>B(()=>import("./G146-Cuh5aT0Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G147.obj":()=>B(()=>import("./G147-D2E8s9HG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G148.obj":()=>B(()=>import("./G148-NN3w4FDz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G149.obj":()=>B(()=>import("./G149-DRjWze_o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G150.obj":()=>B(()=>import("./G150-BpOLpC9F.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G151.obj":()=>B(()=>import("./G151-Dw8YxJ2o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G152.obj":()=>B(()=>import("./G152-Bv59yfkx.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G153.obj":()=>B(()=>import("./G153-CKighyZc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G154.obj":()=>B(()=>import("./G154-CdIOMaO9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G155.obj":()=>B(()=>import("./G155-hcI-jTz0.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G156.obj":()=>B(()=>import("./G156-DlyfkBft.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G157.obj":()=>B(()=>import("./G157-D31JPxve.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G158.obj":()=>B(()=>import("./G158-CvKqeI2Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G159.obj":()=>B(()=>import("./G159-B_7sXsJf.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G160.obj":()=>B(()=>import("./G160-CWixjVLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G161.obj":()=>B(()=>import("./G161-Cq7aNbu-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G162.obj":()=>B(()=>import("./G162-DokxeEUc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G163.obj":()=>B(()=>import("./G163-BaNXF0KP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G164.obj":()=>B(()=>import("./G164-_tewHZwW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G165.obj":()=>B(()=>import("./G165-Bw5RZIz9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G166.obj":()=>B(()=>import("./G166-DvAMtAlg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G167.obj":()=>B(()=>import("./G167-3vcpI0d2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G168.obj":()=>B(()=>import("./G168-xLc7prpK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G169.obj":()=>B(()=>import("./G169-Bto6d7M3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G170.obj":()=>B(()=>import("./G170-CiIZ_TFd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G171.obj":()=>B(()=>import("./G171-Cl4rNhzB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G172.obj":()=>B(()=>import("./G172-BiSOxvHQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G173.obj":()=>B(()=>import("./G173-CXpqZzu_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G174.obj":()=>B(()=>import("./G174-BBs-E7_q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G175.obj":()=>B(()=>import("./G175-Bcc_LA0-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G176.obj":()=>B(()=>import("./G176-5KPwQDoI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G177.obj":()=>B(()=>import("./G177-D4vqv91B.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G178.obj":()=>B(()=>import("./G178-CKSdDfGP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G179.obj":()=>B(()=>import("./G179-t_QNo8Th.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G180.obj":()=>B(()=>import("./G180-DogiqJ0j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G181.obj":()=>B(()=>import("./G181-DzniELhh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G182.obj":()=>B(()=>import("./G182-C-0Iw_lk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G183.obj":()=>B(()=>import("./G183-C3HSdeJH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G184.obj":()=>B(()=>import("./G184-DZVENAdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G185.obj":()=>B(()=>import("./G185-D4AdlmRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G186.obj":()=>B(()=>import("./G186-Cg33dbIh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G187.obj":()=>B(()=>import("./G187-Nc9po9gW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G188.obj":()=>B(()=>import("./G188-Af8nNAQ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G189.obj":()=>B(()=>import("./G189-DXVUYUM-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G190.obj":()=>B(()=>import("./G190-BQi78HQA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G191.obj":()=>B(()=>import("./G191-BQbMpkoj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G192.obj":()=>B(()=>import("./G192-CqbQZ4fw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G193.obj":()=>B(()=>import("./G193-DjdJ03Bs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G194.obj":()=>B(()=>import("./G194-D91Vg0Zs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G195.obj":()=>B(()=>import("./G195-B8I4OeLc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G196.obj":()=>B(()=>import("./G196-BxYMJyiZ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G197.obj":()=>B(()=>import("./G197-Ci2SxjM1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G198.obj":()=>B(()=>import("./G198-C6-HHDM6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G199.obj":()=>B(()=>import("./G199-BkilWcBo.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G200.obj":()=>B(()=>import("./G200-P34stwwq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G201.obj":()=>B(()=>import("./G201-e2ge0vD5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G202.obj":()=>B(()=>import("./G202-BW7QBvE6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G203.obj":()=>B(()=>import("./G203-CZt9tiNj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G204.obj":()=>B(()=>import("./G204-DpWr2Tut.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G205.obj":()=>B(()=>import("./G205-CU62uS3T.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G206.obj":()=>B(()=>import("./G206-DuZupjo5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G207.obj":()=>B(()=>import("./G207-y6QzuJq7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G208.obj":()=>B(()=>import("./G208-CZjsMkoB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G209.obj":()=>B(()=>import("./G209-C9nJO1Bw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G210.obj":()=>B(()=>import("./G210-fpcs6j-p.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G211.obj":()=>B(()=>import("./G211-GlK2xH8b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G212.obj":()=>B(()=>import("./G212-yxg__m86.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G213.obj":()=>B(()=>import("./G213-CSwijJSM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G214.obj":()=>B(()=>import("./G214-qvX_qN9l.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G215.obj":()=>B(()=>import("./G215-DBeHdO9Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G216.obj":()=>B(()=>import("./G216-BNJa6BCc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G217.obj":()=>B(()=>import("./G217-BVScR25N.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G218.obj":()=>B(()=>import("./G218-Cb7e--vg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G219.obj":()=>B(()=>import("./G219-CXze8f-A.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G220.obj":()=>B(()=>import("./G220-D0GeBthJ.js"),[],import.meta.url).then(n=>n.default)}),mi=new Map,es=o_.items;new URL(""+new URL("Student-mIC0_cjU.obj",import.meta.url).href,import.meta.url).href;function x_(n){const t={Skin:n.skin,Cloth:n.cloth,Hair:n.hair,Accent:n.accent,Top:"d6d1c5",Lips:"79534f",HairLight:"30272b",Eyes:"d9c8a0",Bone:"a49b91",Metal:"766b62",Shadow:"211b23"};return Object.fromEntries(Object.entries(t).map(([e,i])=>{const s=new Me({color:"#"+i,roughness:e==="Hair"?.68:.85,metalness:e==="Metal"?.35:.02,emissive:e==="Eyes"?"#382518":"#000000",emissiveIntensity:.35});return $g(s,e),[e,s]}))}async function hc(n){if(n.id===1&&n.source!=="obj")return lc("hanako");if(n=v_(n),n.source!=="obj")return n.kind==="beast"||n.kind==="screen"||[30,75].includes(n.id)?jg(n):Xg(n);const t="G"+String(n.id).padStart(3,"0");if(!mi.has(t)){mi.size>=12&&mi.delete(mi.keys().next().value);const e="../../Assets/Resources/Ghosts/"+t+".obj",i=(async()=>{if(!Hl[e])throw new Error("Missing "+t);const s=await Hl[e](),r=await fetch(s);if(!r.ok)throw new Error("Cannot load "+t);const o=new s_().parse(await r.text()),a=x_(n);return o.traverse(l=>{if(!l.isMesh)return;const c=h=>a[h.name.split("_").at(-1)]||a.Cloth;l.material=Array.isArray(l.material)?l.material.map(c):c(l.material),l.castShadow=!0,l.receiveShadow=!0,qg(l)}),Yg(o,n),Jg(o,n),o})();mi.set(t,i),i.catch(()=>mi.delete(t))}return(await mi.get(t)).clone(!0)}async function M_(n="student"){return lc(n)}function Hh(n){const t=n.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),i=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER);return/swiftshader|llvmpipe|software|swrast/i.test(i||"")}class y_{constructor(t){this.renderer=t,this.available=t.extensions.has("EXT_color_buffer_float"),this.size=new pt,this.available&&(this.target=new ii(1,1,{type:Ti,depthBuffer:!0,stencilBuffer:!1}),this.target.depthTexture=new Ya(1,1,ei),this.target.depthTexture.format=os,this.target.depthTexture.minFilter=Be,this.target.depthTexture.magFilter=Be,this.target.samples=Math.min(2,t.capabilities.maxSamples||0),this.uniforms={image:{value:this.target.texture},pixel:{value:new pt(1,1)},time:{value:0},depthImage:{value:this.target.depthTexture},cameraRange:{value:new pt(.05,85)},fear:{value:0},motion:{value:0}},this.material=new wn({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv=uv;
          gl_Position=vec4(position.xy,0.0,1.0);
        }
      `,fragmentShader:`
        uniform sampler2D image;
        uniform sampler2D depthImage;
        uniform vec2 pixel;
        uniform vec2 cameraRange;
        uniform float time;
        uniform float fear;
        uniform float motion;
        varying vec2 vUv;
        float linearDepth(vec2 uv) {
          float d=texture2D(depthImage,uv).x;
          return cameraRange.x*cameraRange.y /
            max(0.0001,cameraRange.y-d*(cameraRange.y-cameraRange.x));
        }
        float occlusionTap(vec2 offset,float centerDepth) {
          vec2 uv=clamp(vUv+offset*pixel,pixel,vec2(1.0)-pixel);
          float delta=centerDepth-linearDepth(uv);
          return smoothstep(0.035,0.72,delta);
        }
        vec3 bright(vec2 uv) {
          vec3 c=texture2D(image,uv).rgb;
          float l=max(max(c.r,c.g),c.b);
          return c*smoothstep(0.9,2.3,l);
        }
        void main() {
          vec2 q=vUv-0.5;
          vec2 fringe=q*(fear*0.0025+motion*0.00055);
          vec3 color=vec3(texture2D(image,clamp(vUv+fringe,vec2(0.0),vec2(1.0))).r,
            texture2D(image,vUv).g,
            texture2D(image,clamp(vUv-fringe,vec2(0.0),vec2(1.0))).b);
          float centerDepth=linearDepth(vUv);
          float ao=(occlusionTap(vec2(3.0,0.0),centerDepth)+occlusionTap(vec2(-3.0,0.0),centerDepth)
            +occlusionTap(vec2(0.0,3.0),centerDepth)+occlusionTap(vec2(0.0,-3.0),centerDepth)
            +occlusionTap(vec2(4.0,4.0),centerDepth)+occlusionTap(vec2(-4.0,4.0),centerDepth)
            +occlusionTap(vec2(4.0,-4.0),centerDepth)+occlusionTap(vec2(-4.0,-4.0),centerDepth))*0.125;
          color*=1.0-ao*0.11;
          vec2 a=pixel*2.0,b=pixel*6.0;
          vec3 halo=bright(vUv+vec2(a.x,0.0))+bright(vUv-vec2(a.x,0.0))
            +bright(vUv+vec2(0.0,a.y))+bright(vUv-vec2(0.0,a.y));
          halo+=bright(vUv+b)+bright(vUv-b)
            +bright(vUv+vec2(b.x,-b.y))+bright(vUv+vec2(-b.x,b.y));
          color+=halo*0.018;
          color.r*=1.0+fear*0.045;color.b*=1.0-fear*0.07;
          color*=1.0-(0.13+fear*0.20+motion*0.025)*dot(q,q)*1.35;
          float grain=fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453);
          color*=1.0+(grain-0.5)*(0.014+fear*0.028+motion*0.006);
          gl_FragColor=vec4(max(color,vec3(0.0)),1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.scene=new Xa,this.camera=new oc(-1,1,1,-1,0,1),this.quad=new ee(new me(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad))}render(t,e,i,s,r=0,o=0){const a=this.renderer;if(!s||!this.available){a.render(t,e);return}a.getDrawingBufferSize(this.size),(this.target.width!==this.size.x||this.target.height!==this.size.y)&&(this.target.setSize(this.size.x,this.size.y),this.uniforms.pixel.value.set(1/this.size.x,1/this.size.y)),this.uniforms.time.value=Math.floor(i*12)%1e3,this.uniforms.cameraRange.value.set(e.near,e.far),this.uniforms.fear.value=cn.clamp(r,0,1),this.uniforms.motion.value=cn.clamp(o,0,1),a.setRenderTarget(this.target),a.render(t,e),a.setRenderTarget(null),a.render(this.scene,this.camera)}}function b_(n){if(!n.extensions.has("EXT_color_buffer_float"))return null;const t=256,e=128,i=new Uint16Array(t*e*4),s=gu.toHalfFloat,r=(c,h,d)=>cn.smoothstep(d,c,h);for(let c=0;c<e;c++)for(let h=0;h<t;h++){const d=(h+.5)/t,f=(c+.5)/e,u=(f-.5)*Math.PI,m=Math.sin(u),_=r(.1,.95,m),g=1-r(-.95,-.25,m);let p=.035+_*.1+g*.028,b=.045+_*.12+g*.023,y=.055+_*.13+g*.019;const x=d*12%1,T=f*7%1,A=(1-r(.19,.24,Math.abs(x-.5)))*(1-r(.28,.36,Math.abs(T-.5)))*r(.42,.58,m)*(1-r(.93,1,m)),P=Math.floor(d*12)%3===0;p+=A*(P?3.2:1.65),b+=A*(P?1.9:2.25),y+=A*(P?1:2.65);const w=(1-r(.31,.36,Math.abs(d*18%1-.5)))*r(-.18,-.08,m)*(1-r(.31,.38,m));p+=w*.09,b+=w*.17,y+=w*.23;const v=(c*t+h)*4;i[v]=s(p),i[v+1]=s(b),i[v+2]=s(y),i[v+3]=s(1)}const o=new Hn(i,t,e,Te,Ti);o.mapping=Nr,o.colorSpace=Si,o.needsUpdate=!0;const a=new Ta(n),l=a.fromEquirectangular(o);return o.dispose(),a.dispose(),l}class w_{constructor(t,e){this.ctx=t,this.enabled=!0,this.active=!1,this.seed=71,this.floor=1,this.bus=t.createGain(),this.bus.gain.value=0,this.bus.connect(e),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=260,this.filter.Q.value=.7,this.filter.connect(this.bus),this.voices=[43,57,69].map((i,s)=>{const r=t.createOscillator(),o=t.createGain();return r.type=s===1?"triangle":"sine",r.frequency.value=i,o.gain.value=[.11,.045,.025][s],r.connect(o),o.connect(this.filter),r.start(),{osc:r,gain:o}}),this.nextUpdate=0,this.nextBell=0}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}level(){const t=this.ctx.currentTime;this.bus.gain.setTargetAtTime(this.active&&this.enabled?.55:0,t,.25)}resume(){this.active=!0,this.nextBell=this.ctx.currentTime+3,this.level()}pause(){this.active=!1,this.level()}setEnabled(t){this.enabled=!!t,this.level()}bell(t,e,i){const s=this.ctx,r=s.currentTime,o=s.createOscillator(),a=s.createOscillator(),l=s.createGain(),c=s.createGain(),h=s.createStereoPanner?.();o.type="sine",a.type="sine",o.frequency.value=t,a.frequency.value=t*2.73,c.gain.value=.13,a.connect(c),c.connect(l),o.connect(l),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(i,r+.035),l.gain.exponentialRampToValueAtTime(1e-4,r+2.4),h?(h.pan.value=e,l.connect(h),h.connect(this.bus)):l.connect(this.bus),o.start(r),a.start(r),o.stop(r+2.45),a.stop(r+2.45),o.onended=()=>{o.disconnect(),a.disconnect(),c.disconnect(),l.disconnect(),h?.disconnect()}}tick(t,e,i){if(!this.active||!this.enabled)return;const s=this.ctx,r=s.currentTime;if(r>=this.nextUpdate){this.nextUpdate=r+.35;const o=Math.max(t,Math.max(0,1-e/12)*.65),a=[43,40,46],l=a[Math.max(0,Math.min(2,i-1))];[l,l*1.325,l*(1.6+o*.025)].forEach((c,h)=>this.voices[h].osc.frequency.setTargetAtTime(c,r,1.1)),this.filter.frequency.setTargetAtTime(230+o*330,r,.5)}if(r>=this.nextBell){const o=[185,220,247,277,330,370];this.bell(o[Math.floor(this.random()*o.length)],this.random()*1.4-.7,.035+t*.025),this.nextBell=r+5+this.random()*8-t*2}}}class S_{constructor(){this.volume=.65,this.ctx=null,this.active=!1,this.music=!0,this.space=.2}start(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume*.35,this.master.connect(e.destination),this.convolver=e.createConvolver();const i=Math.floor(e.sampleRate*1.25),s=e.createBuffer(2,i,e.sampleRate);let r=813;for(let m=0;m<2;m++){const _=s.getChannelData(m);for(let g=0;g<i;g++)r=Math.imul(r,1664525)+1013904223>>>0,_[g]=(r/2147483648-1)*(1-g/i)**3.1*.13}this.convolver.buffer=s,this.reverbFilter=e.createBiquadFilter(),this.reverbFilter.type="lowpass",this.reverbFilter.frequency.value=3100,this.reverbGain=e.createGain(),this.reverbGain.gain.value=.1,this.convolver.connect(this.reverbFilter),this.reverbFilter.connect(this.reverbGain),this.reverbGain.connect(this.master),this.score=new w_(e,this.master),this.score.setEnabled(this.music);const o=e.sampleRate*4,a=e.createBuffer(1,o,e.sampleRate),l=a.getChannelData(0);let c=0;r=429;for(let m=0;m<o;m++){r=Math.imul(r,1664525)+1013904223>>>0;const _=r/2147483648-1,g=m/e.sampleRate;c=.96*c+.04*_;const p=Math.min(1,m/300,(o-1-m)/300);l[m]=(c*.26+Math.sin(2*Math.PI*47*g)*.05+Math.sin(2*Math.PI*63*g)*.025)*p}this.air=e.createBufferSource(),this.air.buffer=a,this.air.loop=!0,this.airGain=e.createGain(),this.airGain.gain.value=.45,this.air.connect(this.airGain),this.airGain.connect(this.master),this.air.start();const h=e.createBuffer(1,o,e.sampleRate),d=h.getChannelData(0);this.noiseBuffer=h;let f=0;for(let m=0;m<o;m++){r=Math.imul(r,1664525)+1013904223>>>0;const _=r/2147483648-1,g=m/e.sampleRate;f=.91*f+.09*_;const p=Math.min(1,m/500,(o-1-m)/500);d[m]=(_-f)*(.12+.025*Math.sin(2*Math.PI*.5*g))*p}this.rain=e.createBufferSource(),this.rain.buffer=h,this.rain.loop=!0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=3800,this.rainGain=e.createGain(),this.rainGain.gain.value=.28,this.rain.connect(u),u.connect(this.rainGain),this.rainGain.connect(this.master),this.rain.start()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.active=!0,this.score?.resume(),this.airGain?.gain.setTargetAtTime(.45,this.ctx.currentTime,.15),this.rainGain?.gain.setTargetAtTime(.28,this.ctx.currentTime,.15)}pause(){this.active=!1,this.score?.pause(),this.ctx&&(this.airGain.gain.setTargetAtTime(.03,this.ctx.currentTime,.18),this.rainGain?.gain.setTargetAtTime(.06,this.ctx.currentTime,.18))}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ctx&&this.master.gain.setTargetAtTime(this.volume*.35,this.ctx.currentTime,.04)}setSpace(t){this.space=Math.max(0,Math.min(1,t)),this.reverbGain&&this.reverbGain.gain.setTargetAtTime(.08+this.space*.17,this.ctx.currentTime,.22)}setMusic(t){this.music=!!t,this.score?.setEnabled(this.music)}updateScore(t,e,i){this.score?.tick(t,e,i)}output(t,e=0){if(!this.ctx.createStereoPanner)return t.connect(this.master),this.convolver&&t.connect(this.convolver),()=>t.disconnect();const i=this.ctx.createStereoPanner();return i.pan.value=Math.max(-1,Math.min(1,e)),t.connect(i),i.connect(this.master),this.convolver&&i.connect(this.convolver),()=>{t.disconnect(),i.disconnect()}}whisper(t,e=1){if(!this.ctx||!this.active||!this.noiseBuffer)return;const i=this.ctx,s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter();r.buffer=this.noiseBuffer,o.type="bandpass",o.Q.value=1.8,o.frequency.setValueAtTime(680,s),o.frequency.exponentialRampToValueAtTime(1150,s+.45);const a=i.createGain(),l=.3*Math.max(.1,Math.min(1,e));a.gain.setValueAtTime(.001,s),a.gain.exponentialRampToValueAtTime(l,s+.12),a.gain.exponentialRampToValueAtTime(.001,s+.85),r.connect(o),o.connect(a);const c=this.output(a,t);r.start(s,.5,.9),r.onended=()=>{r.disconnect(),o.disconnect(),c()}}play(t,e=0,i=1,s="tile"){if(!this.ctx)return;const r=this.ctx,o=r.currentTime,a={step:s==="wood"?[79,43,.19,"triangle",.3]:[132,56,.14,"triangle",.31],seal:[480,710,.46,"sine",.26],fear:[83,49,.65,"triangle",.34],door:[110,42,.8,"triangle",.32],ui:[560,480,.1,"sine",.16],sting:[1120,103,.72,"sawtooth",.29]},[l,c,h,d,f]=a[t]||a.ui,u=r.createOscillator(),m=r.createGain();u.type=d,u.frequency.setValueAtTime(l,o),u.frequency.exponentialRampToValueAtTime(c,o+h),m.gain.setValueAtTime(.001,o),m.gain.exponentialRampToValueAtTime(Math.max(.001,f*i),o+.015),m.gain.exponentialRampToValueAtTime(.001,o+h),u.connect(m);const _=this.output(m,e);if(u.start(o),u.stop(o+h+.02),u.onended=()=>{u.disconnect(),_()},t==="step"&&this.noiseBuffer){const g=r.createBufferSource(),p=r.createBiquadFilter(),b=r.createGain();g.buffer=this.noiseBuffer,p.type="bandpass",p.frequency.value=s==="wood"?520:1450,p.Q.value=.8,b.gain.setValueAtTime(.001,o),b.gain.exponentialRampToValueAtTime(.1*i,o+.005),b.gain.exponentialRampToValueAtTime(.001,o+.095),g.connect(p),p.connect(b);const y=this.output(b,e);g.start(o,.12,.11),g.onended=()=>{g.disconnect(),p.disconnect(),y()}}}}const ns=["○","△","□","◇"];function E_(n,t,e){if(e!==3&&!(t>1&&e===1))return null;const i=Le(8471+n*137+t*331+e*73),s=Array.from({length:3},()=>Math.floor(i()*ns.length)),r=s.map(o=>(o+1+Math.floor(i()*(ns.length-1)))%ns.length);return{target:s,values:r}}function T_(n,t,e){if(!n||!Number.isInteger(t)||t<0||t>=n.values.length)return;const i=ns.length;n.values[t]=((n.values[t]+e)%i+i)%i}function Wh(n){return!!n&&n.target.every((t,e)=>t===n.values[e])}const Un=(n,t,e)=>Math.max(t,Math.min(e,n)),wr=(n,t,e)=>new O(n,t,e);function gi(n,t){try{const e=localStorage.getItem("school-"+n);return e===null?t:Number(e)}catch{return t}}function wi(n,t){try{localStorage.setItem("school-"+n,String(t))}catch{}}const Pa="school-checkpoint-v1";function Fo(){try{const n=JSON.parse(localStorage.getItem(Pa));return!n||!Number.isInteger(n.floor)||n.floor<1||n.floor>cc||!Number.isInteger(n.run)||n.run<0||!Number.isFinite(n.elapsed)||n.elapsed<0?null:n}catch{return null}}function Wl(n){try{n?localStorage.setItem(Pa,JSON.stringify(n)):localStorage.removeItem(Pa)}catch{}}function dc(){try{const n=JSON.parse(localStorage.getItem("school-journal-v1"));return Array.isArray(n)?[...new Set(n.filter(t=>Number.isInteger(t)&&t>=0&&t<9))]:[]}catch{return[]}}function A_(n){const t=dc();t.includes(n)||t.push(n);try{localStorage.setItem("school-journal-v1",JSON.stringify(t))}catch{}}class R_{constructor(t,e,i,s){this.profile=t,this.world=e,this.pos={...i},this.target={...i},this.patrol=e.nav.nodes[t.id%e.nav.nodes.length],this.rng=Le(t.id*71),this.decision=0,this.pulse=7+t.id%5,this.lastKnown=null,this.memory=0,this.root=new fe,this.root.position.set(i.x,0,i.z),s.add(this.root),this.root.add(Ca()),this.model=null,hc(t).then(r=>{this.dead||(this.model=r,this.root.add(r))}).catch(console.error)}tick(t,e,i,s,r=!0,o=0,a=!0){const l=this.profile,c=this.world,h=this.pos;let d=Ze(h,e);const f=h.x-e.x,u=h.z-e.z,m=r&&c.visible(h,e)&&d<15&&(f*i.x+u*i.z)/Math.max(.01,d)>.68;if(this.pulse-=t,l.mode==="pulse"&&this.pulse<=0&&(this.pulse=7+l.id%5,r&&!m))for(let p=0;p<c.nav.nodes.length;p++){const b=c.nav.nodes[(p+l.id+Math.floor(this.rng()*c.nav.nodes.length))%c.nav.nodes.length],y=Ze(b,e);if(y>5&&y<12&&((b.x-e.x)*i.x+(b.z-e.z)*i.z)/y<.25){this.pos={...b},this.root.position.set(b.x,0,b.z);break}}const _=r&&d<l.sight*(a?1:.7)&&(l.mode==="drift"||c.visible(this.pos,e)),g=r&&o>0&&d<o;if(_||g?(this.lastKnown={...e},this.memory=_?5:3):(this.memory=Math.max(0,this.memory-t),(this.memory<=0||this.lastKnown&&Ze(this.pos,this.lastKnown)<.6)&&(this.lastKnown=null)),this.decision-=t,this.decision<=0&&(this.decision=.55,Ze(this.pos,this.patrol)<.7&&(this.patrol=c.nav.nodes[Math.floor(this.rng()*c.nav.nodes.length)]),this.target=c.next(this.pos,this.lastKnown||this.patrol)),!((l.mode==="watch"||l.mode==="still")&&m)){let p=l.speed*(l.mode==="crawl"?1.2*(s?1.12:1):l.mode==="drift"?.72:1);const b=this.target.x-this.pos.x,y=this.target.z-this.pos.z,x=Math.hypot(b,y);if(x>.025){const T=Math.min(x,p*t),A={x:this.pos.x+b/x*T,z:this.pos.z+y/x*T};c.visible(this.pos,A)&&(this.pos=A);const P=Math.atan2(b,y),w=this.root.rotation.y,v=Math.atan2(Math.sin(P-w),Math.cos(P-w));this.root.rotation.y+=v*Math.min(1,t*5)}}if(this.root.position.set(this.pos.x,0,this.pos.z),this.model){const p=performance.now()*.001;this.model.position.y=.03*Math.sin(p*3+l.id),zh(this.model,p+l.id)}}dispose(t){this.dead=!0,t.remove(this.root)}}class C_{constructor(t,e={}){this.canvas=t,this.cb=e,this.mode="title",this.generation=0,this.keys=new Set,this.reducedMotion=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,this.scene=new Xa,this.scene.background=new jt(1385515),this.scene.fog=new ja(1385515,.027),this.camera=new Ge(64,1,.055,85),this.camera.rotation.order="YXZ",this.renderer=new Ih({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.software=Hh(this.renderer),this.quality=gi("quality",this.software||matchMedia("(pointer: coarse)").matches?0:1)?1:0,this.renderScale=Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1),this.renderer.setPixelRatio(this.renderScale),this.frameAverage=16.7,this.nextPerfCheck=0,this.shadowInterval=50,this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.type=Yl,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Da,this.renderer.toneMappingExposure=1.13,this.renderer.outputColorSpace=ue,this.cinema=new y_(this.renderer),this.forceCinema=new URLSearchParams(location.search).get("effects")==="1",this.environmentTarget=null,this.updateEnvironment(),this.scene.add(new Eh(11127509,5325112,1));const i=new Ea(11586521,1.35);i.position.set(7,14,-16),i.target.position.set(0,0,-8),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-19,right:19,top:22,bottom:-22,near:.5,far:50}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-6e-4,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,this.scene.add(i,i.target),this.moon=i,this.torch=new Mf(16769457,78,21,Math.PI/5,.45,2),this.torch.castShadow=!0,this.torch.shadow.mapSize.set(512,512),this.torch.shadow.bias=-.001,this.scene.add(this.torch,this.torch.target),this.sealLight=new Lr(16758108,3.2,4,2),this.sealLight.visible=!1,this.scene.add(this.sealLight),this.scene.add(this.camera),this.hand=this.makeHand(),this.camera.add(this.hand),this.student=new fe,this.scene.add(this.student),this.studentShadow=Ca(),this.scene.add(this.studentShadow),this.outfit=Un(Math.round(gi("outfit",0)),0,Qn.length-1),this.setOutfit(this.outfit),this.audio=new S_,this.audio.setVolume(gi("volume",.65)),this.audio.setMusic(!!gi("music",1)),this.sensitivity=gi("sensitivity",1.7),this.agents=[],this.seals=[],this.world=null,this.titleGroup=null,this.sealGroup=null,this.locked=!1,this.drag=!1,this.last=performance.now(),this.resize=()=>{const s=innerWidth,r=innerHeight;this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()},addEventListener("resize",this.resize),this.resize(),addEventListener("keydown",s=>this.key(s,!0)),addEventListener("keyup",s=>this.key(s,!1)),addEventListener("blur",()=>{this.keys.clear(),this.mode==="playing"&&this.requestPause()}),document.addEventListener("pointerlockchange",()=>{const s=document.pointerLockElement===t;this.locked&&!s&&this.mode==="playing"&&this.requestPause(),this.locked=s}),document.addEventListener("mousemove",s=>{if(this.mode==="playing"&&(this.locked||this.drag)){const r=.00135*this.sensitivity;this.yaw-=s.movementX*r,this.pitch=Un(this.pitch-s.movementY*r,-1.4,1.4)}}),t.addEventListener("pointerdown",s=>{this.mode==="playing"&&(this.drag=!0,s.pointerType==="mouse"&&this.lock())}),addEventListener("pointerup",()=>this.drag=!1),this.title(),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setQuality(t){this.quality=t?1:0,wi("quality",this.quality),this.world?.setQuality(this.quality),this.updateEnvironment(),this.renderScale=Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1),this.renderer.setPixelRatio(this.renderScale),this.frameAverage=16.7,this.nextPerfCheck=0,this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.needsUpdate=!0,this.resize()}updateEnvironment(){this.quality&&(!this.software||this.forceCinema)?(this.environmentTarget??=b_(this.renderer),this.scene.environment=this.environmentTarget?.texture||null,this.scene.environmentIntensity=.28):this.scene.environment=null}restoreGraphics(){this.environmentTarget?.dispose(),this.environmentTarget=null,this.updateEnvironment(),this.renderer.shadowMap.needsUpdate=!0}setOutfit(t){this.outfit=Un(t,0,Qn.length-1),wi("outfit",this.outfit);const e=this.outfit;M_(Qn[e].id).then(i=>{e===this.outfit&&(this.student.clear(),this.student.add(i))}).catch(console.error)}makeHand(){const t=new fe,e=(f,u,m=0)=>new Me({color:f,roughness:u,metalness:m}),i=e(2503738,.37,.55),s=e(9207914,.38,.62),r=e(1383971,.88),o=e(3427163,.9),a=e(13148040,.8),l=new Me({color:13809802,emissive:16764556,emissiveIntensity:1.2,roughness:.25}),c=(f,u,m,_,g)=>{const p=new ee(f,u);return p.position.set(m,_,g),t.add(p),p},h=(f,u,m,_,g)=>{const p=c(new Ve(f,u,m,20),_,0,0,g);return p.rotation.x=Math.PI/2,p};h(.042,.042,.25,i,0),h(.064,.044,.065,i,-.115),h(.065,.065,.025,s,-.153),h(.052,.052,.004,l,-.167),h(.048,.048,.025,r,.115);for(let f=0;f<7;f++)h(.046,.046,.007,f%3===0?s:r,-.075+f*.027);const d=(f,u,m,_)=>{const g=wr(...f),p=wr(...u),b=p.clone().sub(g),y=c(new Ka(m,b.length(),4,10),_,0,0,0);y.position.copy(g).addScaledVector(b,.5),y.quaternion.setFromUnitVectors(wr(0,1,0),b.normalize())};d([.075,-.1,.26],[.05,-.055,.08],.065,o),d([.048,-.055,.12],[.032,-.035,.035],.055,a);for(let f=0;f<4;f++){const u=.075-f*.041;d([.058,-.05,u],[.065,.005,u-.008],.016,a),d([.065,.005,u-.008],[.023,.037,u-.012],.014,a)}return d([0,-.057,.084],[-.046,-.018,.058],.022,a),d([-.046,-.018,.058],[-.039,.018,.015],.018,a),t.userData.lens=l,t.position.set(.34,-.3,-.63),t}clear(){this.generation++,this.renderer.shadowMap.needsUpdate=!0,this.moon.shadow.needsUpdate=!0,this.sealLight.visible=!1,this.world&&this.world.dispose(this.scene),this.world=null;for(const t of this.agents)t.dispose(this.scene);this.agents=[],this.titleGroup&&this.scene.remove(this.titleGroup),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.titleRim&&(this.scene.remove(this.titleRim),this.titleRim=null),this.titleGroup=null,this.sealGroup&&(this.scene.remove(this.sealGroup),this.sealGroup.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())})),this.sealGroup=null,this.seals=[]}title(){this.mode="title",this.hiding=!1,this.clear(),this.floor=1,this.world=new Dl(this.scene,1),this.world.setQuality(this.quality),this.titleGroup=new fe,this.scene.add(this.titleGroup),this.titleGroup.add(Ca()),this.titleGroup.position.set(-1.14,0,-20),this.titleGroup.rotation.y=Math.PI;const t=new Lr(16762256,15,7,2);t.position.set(-.6,2.55,-21.8),this.scene.add(t),this.titleLight=t;const e=new Lr(8899039,13,6,2);e.position.set(-2.1,2.2,-18.9),this.scene.add(e),this.titleRim=e;const i=this.generation;hc(es[0]).then(s=>{i===this.generation&&(this.titleGroup.add(s),this.renderer.shadowMap.needsUpdate=!0)}).catch(console.error),this.camera.position.set(.2,1.38,-23),this.camera.rotation.set(0,Math.PI,0),this.camera.fov=49,this.camera.updateProjectionMatrix(),this.hand.visible=!1,this.student.visible=!1,this.torch.visible=!1,this.studentShadow.visible=!1,this.audio.pause(),this.unlock()}start(t=-1,e=null){this.trial=t,this.run=e?.run??gi("runs",0),t<0&&!e&&wi("runs",this.run+1),this.floor=e?.floor||1,this.elapsed=e?.elapsed||0,this.fear=0,this.stamina=100,this.battery=100,this.scareClock=8,this.flashlight=!0,this.third=!1,this.mode="playing",this.keys.clear(),this.camera.fov=65,this.camera.updateProjectionMatrix(),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.audio.start(),this.setupFloor(),this.lock()}setupFloor(){this.clear(),this.world=new Dl(this.scene,this.floor),this.world.setQuality(this.quality),this.trial<0&&Wl({floor:this.floor,run:this.run,elapsed:this.elapsed}),this.pos={...Ra},this.yaw=Math.PI,this.pitch=0,this.found=0,this.fear=0,this.hiding=!1,this.detected=0,this.hideSpot=null,this.activeNote=null,this.activeSeal=null;const t=dc();for(const s of this.world.notes)s.marker.visible=!t.includes(s.id);this.stepClock=0,this.warnClock=0,this.ghostClock=2,this.bob=0,this.prompt=null;const e=ag(this.run,this.floor,es.length,this.trial);this.sealGroup=new fe,this.scene.add(this.sealGroup);for(const[s,r]of e.seals.entries()){const o=this.world.spots[r],a=new fe;a.position.set(o.x,1.1,o.z),this.sealGroup.add(a);const l=new Me({color:16041082,emissive:9986344,emissiveIntensity:2}),c=new ee(new Os(.25),l);a.add(c);const h=new ee(new si(.34,.017,5,24),l);h.rotation.x=Math.PI/2,a.add(h);const d=new ee(new si(.39,.009,5,32),l);d.rotation.x=Math.PI/2,a.add(d);for(let f=0;f<8;f++){const u=f*Math.PI/4,m=new ee(new Os(.035),l);m.position.set(Math.sin(u)*.38,0,Math.cos(u)*.38),a.add(m)}this.seals.push({index:r,pos:o,root:a,collected:!1,puzzle:this.trial<0?E_(this.run,this.floor,s):null})}const i=Le(1301+this.run*31+this.floor*71);for(const s of e.ghosts){let r=this.world.nav.nodes[1];for(let o=0;o<50;o++){const a=this.world.nav.nodes[Math.floor(i()*this.world.nav.nodes.length)];if(Ze(a,Ra)>14&&Math.abs(a.x)>4){r=a;break}}this.agents.push(new R_(es[s],this.world,r,this.scene))}this.updateCamera(0,!1)}lock(){if(!matchMedia("(pointer: coarse)").matches)try{const t=this.canvas.requestPointerLock?.();t?.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock()}requestPause(t="pause"){this.mode==="playing"&&(this.mode="paused",this.keys.clear(),this.unlock(),this.audio.pause(),this.cb.pause?.(t))}resume(){this.mode="playing",this.keys.clear(),this.audio.start(),this.lock()}turnSealDial(t,e){this.mode==="paused"&&this.activeSeal?.puzzle&&(T_(this.activeSeal.puzzle,t,e),this.audio.play("ui"))}resolveSealPuzzle(){return!this.activeSeal||!Wh(this.activeSeal.puzzle)?!1:(this.collectSeal(this.activeSeal),this.activeSeal=null,!0)}collectSeal(t){!t||t.collected||(t.collected=!0,t.root.visible=!1,this.found++,this.fear=Math.max(0,this.fear-.12),this.audio.play("seal"),this.cb.toast?.("Đã thu thập ấn · "+this.found+" / "+Qi))}key(t,e){if(this.mode==="playing"){if(["Tab","Escape","Space"].includes(t.code)&&t.preventDefault(),["Tab","Escape"].includes(t.code)&&t.stopImmediatePropagation(),!e){this.keys.delete(t.code);return}this.keys.add(t.code),!t.repeat&&(t.code==="Escape"&&this.requestPause(),t.code==="Tab"&&this.requestPause("map"),t.code==="KeyF"&&this.battery>0&&!this.hiding&&(this.flashlight=!this.flashlight),t.code==="KeyV"&&(this.third=!this.third),t.code==="KeyE"&&this.interact())}}interact(){if(this.prompt==="note"&&this.activeNote){A_(this.activeNote.id),this.activeNote.marker.visible=!1,this.audio.play("ui"),this.requestPause("note");return}if(this.prompt==="hide"&&this.hideSpot&&!this.hiding){const t=this.hideSpot;this.detected=this.agents.some(e=>Ze(e.pos,this.pos)<5.5&&this.world.visible(e.pos,this.pos))?4:0,this.hiding=!0,this.hideYaw=t.side*Math.PI/2,this.yaw=this.hideYaw,this.pitch=0,this.pos={x:t.x,z:t.z},this.savedLight=this.flashlight,this.flashlight=!1,this.audio.play("door",0,.55),this.keys.clear(),this.prompt="unhide";return}if(this.prompt==="unhide"&&this.hiding){this.hiding=!1,this.detected=0,this.flashlight=this.savedLight&&this.battery>0,this.audio.play("door",0,.55),this.prompt=null;return}if(this.prompt==="exit"){if(this.audio.play("door"),this.floor===cc||this.trial>=0){this.finish(!0);return}this.floor++,this.setupFloor(),this.cb.toast?.("Đã đến tầng "+this.floor);return}if(typeof this.prompt=="number"){const t=this.seals[this.prompt];if(t&&!t.collected){if(t.puzzle){this.activeSeal=t,this.requestPause("puzzle");return}this.collectSeal(t)}}}finish(t){this.mode="end",this.keys.clear(),this.unlock(),this.audio.pause(),t&&this.trial<0&&(wi("completed",gi("completed",0)+1),Wl(null)),this.cb.end?.({won:t,floor:this.floor,elapsed:this.elapsed,trial:this.trial})}updateCamera(t,e){this.hiding&&(this.yaw=Un(this.yaw,this.hideYaw-.65,this.hideYaw+.65),this.pitch=Un(this.pitch,-.4,.4));const i={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},s={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)},r=wr(this.pos.x,1.55+(e?Math.sin(this.bob)*.028:0),this.pos.z);this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");const o=this.camera.getWorldDirection(new O);if(this.third&&!this.hiding){let a={x:r.x-i.x*3.05+s.x*.58,z:r.z-i.z*3.05+s.z*.58},l=1;for(;l>.08&&!this.world.visible(this.pos,a);)l-=.07,a={x:r.x+(-i.x*3.05+s.x*.58)*l,z:r.z+(-i.z*3.05+s.z*.58)*l};this.camera.position.set(a.x,r.y+.08*l,a.z)}else this.camera.position.copy(r);return this.student.visible=this.third&&!this.hiding,this.studentShadow.visible=this.student.visible,this.studentShadow.position.set(this.pos.x,.016,this.pos.z),this.student.position.set(this.pos.x,e?Math.abs(Math.sin(this.bob))*.024:0,this.pos.z),this.student.rotation.y=this.yaw+Math.PI,this.walkAmount=cn.damp(this.walkAmount||0,e?.25:0,9,t),this.third&&!this.hiding&&zg(this.student.children[0],this.bob||0,this.walkAmount),this.hand.visible=!this.third&&!this.hiding,this.hand.userData.lens.emissiveIntensity=this.flashlight&&this.battery>0?1.2:0,this.hand.position.y=-.3+(e?Math.sin(this.bob)*.012:0),this.torch.position.copy(r),this.torch.target.position.copy(r).addScaledVector(o,12),this.torch.visible=this.flashlight&&this.battery>0,{x:o.x,z:o.z}}update(t,e){if(this.mode==="title"){const P=innerWidth<innerHeight*.8,w=P?40:49;this.camera.fov!==w&&(this.camera.fov=w,this.camera.updateProjectionMatrix()),P?(this.camera.position.set(-1.14,1.38,-23),this.camera.lookAt(-1.14,1.3,-20)):(this.camera.position.set(.2+Math.sin(e*3e-4)*.025,1.38,-23),this.camera.lookAt(-.3,1.25,-14)),this.titleGroup&&(this.titleGroup.position.y=.006*Math.sin(e*.0018));return}if(this.mode!=="playing")return;this.elapsed+=t;const i=P=>this.keys.has(P),s={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},r={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)};let o=(i("KeyD")?1:0)-(i("KeyA")?1:0),a=(i("KeyW")?1:0)-(i("KeyS")?1:0);this.hiding&&(o=0,a=0,this.detected=Math.max(0,this.detected-t));const l=Math.hypot(o,a);l>1&&(o/=l,a/=l);const c=l>0,h=c&&(i("ShiftLeft")||i("ShiftRight"))&&this.stamina>2;this.stamina=Un(this.stamina+(h?-25:15)*t,0,100),this.battery=Un(this.battery+(this.flashlight?-2.1:5.5)*t,0,100),this.battery<=0&&(this.flashlight=!1);const d=(h?5.1:3.05)*t,f=(r.x*o+s.x*a)*d,u=(r.z*o+s.z*a)*d;this.world.canMove(this.pos.x+f,this.pos.z)&&(this.pos.x+=f),this.world.canMove(this.pos.x,this.pos.z+u)&&(this.pos.z+=u),c?(this.bob+=t*(h?13:9),this.stepClock-=t,this.stepClock<=0&&(this.audio.play("step",0,h?1.12:1,this.floor===3?"wood":"tile"),this.stepClock=h?.32:.49)):this.stepClock=0;const m=this.updateCamera(t,c);let _=100,g=null;for(const P of this.agents)P.tick(t,this.pos,m,h,!this.hiding||this.detected>0,h?9:c?3.2:0,this.flashlight),this.world.visible(P.pos,this.pos)&&Ze(P.pos,this.pos)<_&&(_=Ze(P.pos,this.pos),g=P);const b=this.hiding&&g&&_<1.15&&g.memory>0?.65:this.hiding&&this.detected<=0?-.25:_<3.2?(1-_/3.2)*.75:-.18;this.fear=Un(this.fear+b*t,0,1),this.warnClock-=t,this.audio.updateScore(this.fear,_,this.floor),this.danger=Un(Math.max(this.fear,g?1-_/10:0),0,1);const y=this.world.roomAnchors.reduce((P,w)=>Math.min(P,Math.hypot(w.x-this.pos.x,w.z-this.pos.z)),1/0);this.audio.setSpace(cn.clamp(1-y/7,0,1));const x=g?((g.pos.x-this.pos.x)*Math.cos(this.yaw)-(g.pos.z-this.pos.z)*Math.sin(this.yaw))/Math.max(.1,_):0;if(this.scareClock-=t,!this.hiding&&g&&_<2.15&&this.world.visible(g.pos,this.pos)&&this.scareClock<=0&&(this.scareClock=14+g.profile.id%5,this.audio.play("sting",x,.72),this.cb.scare?.()),_<5.5&&this.warnClock<=0&&(this.audio.play("fear",x),this.warnClock=3.5),this.ghostClock-=t,g&&_<10&&this.ghostClock<=0&&(this.audio.whisper(x,1-_/13),this.ghostClock=4+g.profile.id%5),this.fear>=1){this.finish(!1);return}if(this.prompt=null,this.hiding){this.sealLight.visible=!1,this.prompt="unhide",this.cb.hud?.(this);return}let T=6;this.sealLight.visible=!1;for(const P of this.seals)!P.collected&&Ze(this.pos,P.pos)<T&&(T=Ze(this.pos,P.pos),this.sealLight.position.set(P.pos.x,1.3,P.pos.z),this.sealLight.visible=!0);let A=2.2;if(this.seals.forEach((P,w)=>{if(P.collected)return;P.root.rotation.y=e*.001*.8+w,P.root.position.y=1.1+Math.sin(e*.002+w)*.06;const v=P.pos.x-this.pos.x,M=P.pos.z-this.pos.z,R=Math.hypot(v,M);R<A&&(v*m.x+M*m.z)/Math.max(.01,R)>.45&&this.world.visible(this.pos,P.pos)&&(A=R,this.prompt=w)}),this.activeNote=null,this.prompt===null)for(const P of this.world.notes){const w=P.pos.x-this.pos.x,v=P.pos.z-this.pos.z,M=Math.hypot(w,v);if(M<1.8&&(w*m.x+v*m.z)/Math.max(.01,M)>.35&&this.world.visible(this.pos,P.pos)){this.prompt="note",this.activeNote=P;break}}if(this.hideSpot=null,this.prompt===null)for(const P of this.world.hideSpots){const w=P.x-this.pos.x,v=P.z-this.pos.z,M=Math.hypot(w,v),R=(-Math.sin(this.yaw)*w-Math.cos(this.yaw)*v)/Math.max(.01,M);if(M<1.35&&(R>.3||M<.48)&&this.world.visible(this.pos,P)){this.prompt="hide",this.hideSpot=P;break}}Ze(this.pos,Dh)<2.35&&(this.prompt=this.found===Qi?"exit":"need"),this.cb.hud?.(this)}frame(t){Kg(t*.001);const e=t-this.last,i=Math.min(.05,Math.max(0,e/1e3));if(this.last=t,this.mode==="playing"&&this.quality&&!this.software&&e>0&&e<500&&(this.frameAverage=this.frameAverage*.94+e*.06,t>=this.nextPerfCheck)){this.nextPerfCheck=t+3e3;const o=Math.min(devicePixelRatio,1.35),a=this.frameAverage>33?Math.max(.75,this.renderScale-.12):this.frameAverage<19?Math.min(o,this.renderScale+.08):this.renderScale;this.shadowInterval=this.frameAverage>33?110:50,Math.abs(a-this.renderScale)>.01&&(this.renderScale=a,this.renderer.setPixelRatio(a))}this.update(i,t),this.world?.tick(t*.001,this.mode==="playing"?this.pos:this.camera.position,this.agents);const s=["archive","wardrobe-screen","dialog"].some(o=>!document.getElementById(o).hidden),r=this.mode==="playing"?this.software?50:0:this.mode==="title"?s?1e3:65:300;if(t-(this.renderedAt||0)>=r||this.quality&&this.renderer.shadowMap.needsUpdate){this.mode==="playing"&&this.quality&&t-(this.shadowAt||0)>this.shadowInterval&&(this.renderer.shadowMap.needsUpdate=!0,this.shadowAt=t);const o=this.reducedMotion?(this.danger||0)*.35:this.danger||0;this.cinema.render(this.scene,this.camera,t*.001,!!this.quality&&(!this.software||this.forceCinema),o,this.mode==="playing"?Math.min(1,(this.walkAmount||0)*3.5):0),this.renderedAt=t}requestAnimationFrame(this.frame)}}function P_(n){const t=document.getElementById("touch-controls"),e=document.getElementById("joystick");let i=null,s=null,r=0,o=0;const a=["KeyW","KeyS","KeyA","KeyD"];function l(){for(const h of a)n.keys.delete(h);i=null,e.firstElementChild.style.transform=""}function c(h){const d=e.getBoundingClientRect(),f=h.clientX-d.left-d.width/2,u=h.clientY-d.top-d.height/2,m=d.width*.32,_=Math.hypot(f,u),g=_>m?m/_:1;e.firstElementChild.style.transform="translate("+f*g+"px,"+u*g+"px)";for(const p of a)n.keys.delete(p);u<-m*.24&&n.keys.add("KeyW"),u>m*.24&&n.keys.add("KeyS"),f<-m*.24&&n.keys.add("KeyA"),f>m*.24&&n.keys.add("KeyD")}e.addEventListener("pointerdown",h=>{n.mode==="playing"&&(i=h.pointerId,e.setPointerCapture(h.pointerId),c(h),h.preventDefault())}),e.addEventListener("pointermove",h=>{h.pointerId===i&&c(h)});for(const h of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(h,d=>{d.pointerId===i&&l()});n.canvas.addEventListener("pointerdown",h=>{h.pointerType!=="touch"||n.mode!=="playing"||s!==null||(s=h.pointerId,r=h.clientX,o=h.clientY,n.canvas.setPointerCapture(h.pointerId))}),n.canvas.addEventListener("pointermove",h=>{h.pointerId!==s||n.mode!=="playing"||(n.yaw-=(h.clientX-r)*.004,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(h.clientY-o)*.004)),r=h.clientX,o=h.clientY)});for(const h of["pointerup","pointercancel","lostpointercapture"])n.canvas.addEventListener(h,d=>{d.pointerId===s&&(s=null)});return t.addEventListener("click",h=>{const d=h.target.closest("[data-touch]")?.dataset.touch;!d||n.mode!=="playing"||(d==="pause"&&n.requestPause(),d==="map"&&n.requestPause("map"),d==="light"&&n.battery>0&&!n.hiding&&(n.flashlight=!n.flashlight),d==="view"&&(n.third=!n.third),d==="use"&&n.interact())}),h=>{t.hidden=!h,h||(l(),s=null)}}const L_={schoolgirl:"Học sinh",crawler:"Bò thấp",robed:"Áo choàng",statue:"Tượng",screen:"Màn hình",floating:"Lơ lửng",beast:"Thú",longneck:"Cổ dài",masked:"Mặt nạ",doll:"Búp bê",shadow:"Bóng tối",aquatic:"Thủy vực",tall:"Cao lớn",winged:"Có cánh",skeletal:"Khung xương",child:"Trẻ nhỏ"},I_={watch:"Dừng khi bị quan sát",still:"Dừng khi bị quan sát",crawl:"Bò, tăng tốc khi bạn chạy",pulse:"Dịch chuyển theo chu kỳ",drift:"Di chuyển chậm, áp sát",patrol:"Tuần tra và bám theo"};class jl{constructor(t){this.canvas=t,this.renderer=new Ih({canvas:t,antialias:!0,alpha:!0}),this.software=Hh(this.renderer),this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.software?1:1.5)),this.renderer.outputColorSpace=ue,this.renderer.toneMapping=Da,this.renderer.toneMappingExposure=1.12,this.scene=new Xa,this.camera=new Ge(36,1,.05,60),this.scene.add(new Eh(13163747,5521973,1.45));const e=new Ea(16766113,2.5);e.position.set(3,5,4),this.scene.add(e);const i=new Ea(8632521,3);i.position.set(-3,3,-3),this.scene.add(i);const s=new ee(new Ve(.91,.96,.085,64),new Me({color:3425096,roughness:.43,metalness:.35}));s.position.y=-.055,this.scene.add(s);const r=new Me({color:11111005,roughness:.4,metalness:.55});for(const a of[.83,.91]){const l=new ee(new si(a,.006,6,64),r);l.rotation.x=Math.PI/2,l.position.y=-.008,this.scene.add(l)}this.turn=new fe,this.scene.add(this.turn),this.target=new O(0,1,0),this.distance=3.7,this.fit=3.7,this.active=!1,this.token=0,this.angle=0,this.drag=null,this.auto=!0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderedAt=0,t.addEventListener("pointerdown",a=>{this.drag=a.clientX,this.auto=!1,t.setPointerCapture(a.pointerId)}),t.addEventListener("pointermove",a=>{this.drag!==null&&(this.angle+=(a.clientX-this.drag)*.012,this.drag=a.clientX)});const o=()=>{this.drag=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",a=>{a.preventDefault(),this.distance=cn.clamp(this.distance*Math.exp(a.deltaY*.001),this.fit*.65,this.fit*2)},{passive:!1}),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setModel(t){this.turn.clear(),this.turn.add(t);const e=new Sn().setFromObject(t),i=e.getSize(new O);e.getCenter(this.target),this.target.y=Math.max(.4,this.target.y),this.fit=Math.max(2.3,Math.max(i.y,i.x*.8)/(2*Math.tan(cn.degToRad(18)))*1.23),this.distance=this.fit,this.angle=0,this.auto=!0}show(t){this.active=!0;const e=++this.token;this.turn.clear(),hc(t).then(i=>{e===this.token&&this.setModel(i)}).catch(console.error)}showCharacter(t){this.active=!0,this.token++,this.setModel(lc(t))}hide(){this.active=!1,this.token++,this.turn.clear(),this.drag=null}frame(t){if(this.active&&t-this.renderedAt>(this.software?100:33)){this.renderedAt=t;const e=this.canvas,i=e.clientWidth,s=e.clientHeight;if(i&&s){(Math.abs(e.width/this.renderer.getPixelRatio()-i)>1||Math.abs(e.height/this.renderer.getPixelRatio()-s)>1)&&(this.renderer.setSize(i,s,!1),this.camera.aspect=i/s,this.camera.updateProjectionMatrix());const r=this.angle+(this.auto&&!this.reduced?Math.sin(t*37e-5)*.65:0);this.camera.position.set(this.target.x+Math.sin(r)*this.distance,this.target.y+.12,this.target.z+Math.cos(r)*this.distance),this.camera.lookAt(this.target),zh(this.turn.children[0],t*.001),this.renderer.render(this.scene,this.camera)}}requestAnimationFrame(this.frame)}}const Xl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");function D_(){const n=V=>document.getElementById(V),t=n("title"),e=n("hud"),i=n("dialog"),s=n("archive"),r=n("wardrobe-screen");let o="",a="",l=0,c=null,h=null,d=0,f;const u=new C_(n("world"),{pause:V=>V==="map"?R():V==="note"?G():V==="puzzle"?j():M(),end:V=>F(V),hud:K,toast:V=>y(V),scare:()=>{const V=n("scare-flash");V.hidden=!1,V.classList.remove("active"),V.offsetWidth,V.classList.add("active"),clearTimeout(V.timer),V.timer=setTimeout(()=>{V.hidden=!0,V.classList.remove("active")},850)}}),m=P_(u),_=n("world"),g=n("error");_.addEventListener("webglcontextlost",V=>{V.preventDefault(),g.hidden=!1,g.textContent="Đồ họa tạm ngắt. Đang chờ WebGL khôi phục…",u.mode==="playing"&&u.requestPause()}),_.addEventListener("webglcontextrestored",()=>{g.hidden=!0,u.restoreGraphics()}),n("seal-bars").innerHTML=Array.from({length:Qi},()=>"<i></i>").join("");function p(){i.hidden=!0,s.hidden=!0,r.hidden=!0,h?.hide(),o=""}function b(){u.audio.play("ui")}function y(V){n("toast").textContent=V,n("toast").hidden=!1,clearTimeout(f),f=setTimeout(()=>n("toast").hidden=!0,1800)}function x(V=-1,E=null){m(!0),p(),c?.hide(),t.hidden=!0,e.hidden=!1,n("fear-vignette").style.opacity=0,u.start(V,E)}function T(){const V=Fo();n("start").querySelector("span").textContent=V?"Tiếp tục · Tầng "+V.floor:"Bắt đầu ca trực",n("new-run").hidden=!V}function A(){n("hide-view").hidden=!0,m(!1),p(),c?.hide(),e.hidden=!0,t.hidden=!1,n("fear-vignette").style.opacity=0,u.title(),T()}function P(){m(!0),p(),e.hidden=!1,t.hidden=!0,u.resume()}function w(V,E,L,Z,ut=!0){o=V,i.hidden=!1,s.hidden=!0,n("dialog-kicker").textContent=E,n("dialog-title").textContent=L,n("dialog-body").innerHTML=Z,n("close").hidden=!ut}function v(V="title"){a=V,w("rules","HƯỚNG DẪN / 01","Luật chơi",'<div class="rule"><b>01</b><span>Tìm 5 ấn phát sáng trong các phòng mỗi tầng. Nhìn vào ấn và nhấn E để thu thập. Một số ấn cần xoay ba vòng cho khớp mẫu.</span></div><div class="rule"><b>02</b><span>Đến cổng EXIT cuối hành lang khi đủ ấn. Nhấn E để mở. Vượt 3 tầng để hoàn thành.</span></div><div class="rule"><b>03</b><span>Thực thể có thể nghe tiếng chạy và tìm đến vị trí cuối cùng phát hiện bạn. Ở gần chúng làm lo âu tăng. Đạt 100% thì ca trực kết thúc.</span></div><div class="rule"><b>04</b><span>Đến gần tủ hành lang, nhìn vào tủ và nhấn E để ẩn. Nhấn E lần nữa để ra ngoài. Thực thể ở gần có thể thấy bạn bước vào.</span></div><div class="rule"><b>05</b><span>WASD di chuyển, chuột nhìn, Shift chạy, F bật/tắt đèn pin để hồi pin, V đổi góc nhìn, Tab xem bản đồ, Esc tạm dừng. Nhấp vào cảnh để khóa chuột nếu cần.</span></div><div class="dialog-actions"><button data-action="back">Quay lại</button></div>')}function M(){n("hide-view").hidden=!0,m(!1),e.hidden=!0,w("pause","CA TRỰC / TẠM DỪNG","Tạm nghỉ",'<div class="dialog-actions stack"><button class="primary" data-action="resume">Tiếp tục <b>→</b></button><button data-action="map">Bản đồ tầng</button><button data-action="rules">Luật chơi</button></div><div class="setting"><label for="volume">Âm lượng</label><input id="volume" type="range" min="0" max="1" step=".05" value="'+u.audio.volume+'"></div><div class="setting"><label for="music">Nhạc nền</label><input id="music" type="checkbox" '+(u.audio.music?"checked":"")+'></div><div class="setting"><label for="sensitivity">Độ nhạy chuột</label><input id="sensitivity" type="range" min=".5" max="4" step=".1" value="'+u.sensitivity+'"></div><div class="setting"><label for="quality">Đồ họa</label><select id="quality"><option value="1">Cao · HDR · AO · phản chiếu nước</option><option value="0">Nhẹ · ưu tiên FPS</option></select></div><p class="quality-hint">Chế độ Cao bật bóng mềm, phản chiếu vũng nước, vùng tối ở khe góc và bụi trong tia sáng. Độ phân giải tự điều chỉnh nếu máy chậm.</p><div class="dialog-actions"><button data-action="restart">Chơi lại</button><button data-action="home">Màn hình chính</button></div>'),n("quality").value=u.quality,n("quality").onchange=V=>u.setQuality(+V.target.value),n("volume").oninput=V=>{u.audio.setVolume(+V.target.value),wi("volume",+V.target.value)},n("music").onchange=V=>{u.audio.setMusic(V.target.checked),wi("music",+V.target.checked)},n("sensitivity").oninput=V=>{u.sensitivity=+V.target.value,wi("sensitivity",u.sensitivity)}}function R(){n("hide-view").hidden=!0,m(!1),e.hidden=!0,w("map","CA TRỰC / SƠ ĐỒ","Tầng "+u.floor,'<div class="rule"><b>·</b><span>Chấm vàng là ấn còn lại. Chấm xanh là vị trí của bạn.</span></div><canvas id="map-canvas" width="500" height="400"></canvas><div class="dialog-actions"><button data-action="pause">Tạm nghỉ</button><button class="primary" data-action="resume">Tiếp tục</button></div>'),I()}function G(){m(!1),e.hidden=!0,n("hide-view").hidden=!0;const V=u.activeNote;w("note","NHẬT KÝ / "+String(V.id+1).padStart(2,"0"),V.entry.title,'<p class="note-text">'+V.entry.text+'</p><div class="dialog-actions"><button class="primary" data-action="resume">Tiếp tục</button></div>')}function j(){m(!1),e.hidden=!0,n("hide-view").hidden=!0;const E=u.activeSeal.puzzle.target.map((L,Z)=>'<div class="seal-dial"><small>VÒNG '+(Z+1)+'</small><strong aria-label="Mẫu">'+ns[L]+'</strong><div><button data-dial="'+Z+'" data-step="-1" aria-label="Xoay lùi vòng '+(Z+1)+'">‹</button><output id="dial-'+Z+'"></output><button data-dial="'+Z+'" data-step="1" aria-label="Xoay tới vòng '+(Z+1)+'">›</button></div></div>').join("");w("puzzle","ẤN THU THẬP / KHÓA KÝ HIỆU","Giải ấn",'<p class="puzzle-help">Hàng trên là mẫu. Xoay từng vòng ở hàng dưới cho khớp ký hiệu.</p><div class="seal-dials">'+E+'</div><div class="dialog-actions"><button data-action="back">Để sau</button><button class="primary" id="solve-seal" data-action="solve">Thu thập ấn</button></div>'),U()}function U(){const V=u.activeSeal?.puzzle;V&&(V.values.forEach((E,L)=>{const Z=n("dial-"+L);Z.textContent=ns[E],Z.classList.toggle("matched",E===V.target[L])}),n("solve-seal").disabled=!Wh(V))}function z(){const V=dc().sort((L,Z)=>L-Z),E=V.length?V.map(L=>'<div class="journal-entry"><h3>'+Dr[L].title+"</h3><p>"+Dr[L].text+"</p></div>").join(""):'<p class="note-text">Chưa có ghi chép. Hãy tìm những trang giấy phát sáng trong các phòng.</p>';w("journal","NHẬT KÝ / "+V.length+" TRÊN "+Dr.length,"Ghi chép ca trực",E)}function I(){const V=n("map-canvas"),E=V.getContext("2d"),L=6.6,Z=250,ut=200,ht=nt=>Z+nt*L,N=nt=>ut-nt*L;E.fillStyle="#111c20",E.fillRect(0,0,500,400),E.fillStyle="#435953",E.fillRect(ht(-3),N(26),6*L,52*L);for(const nt of We)for(const it of[-1,1])E.fillStyle="#2c403e",E.fillRect(ht(it<0?-13:3),N(nt+5.8),10*L,11.6*L);E.fillStyle="#c27e56",E.fillRect(ht(-1.5),N(25.5),3*L,3);for(const nt of u.seals)nt.collected||(E.fillStyle="#e1b876",E.beginPath(),E.arc(ht(nt.pos.x),N(nt.pos.z),4,0,Math.PI*2),E.fill());E.fillStyle="#86d9c1",E.beginPath(),E.arc(ht(u.pos.x),N(u.pos.z),5,0,Math.PI*2),E.fill()}function F(V){m(!1),n("hide-view").hidden=!0,e.hidden=!0;const E=String(Math.floor(V.elapsed/60)).padStart(2,"0")+":"+String(Math.floor(V.elapsed%60)).padStart(2,"0");w("end","KẾT QUẢ / CA TRỰC",V.won?"Đã thoát ra":"Ca trực kết thúc",'<div class="rule"><b>·</b><span>'+(V.won?"Bạn đã mở được cổng trường.":"Nỗi sợ đã lấn át. Hãy thử lại.")+'</span></div><div class="rule"><b>·</b><span>Thời gian '+E+" · Tầng "+V.floor+'</span></div><div class="dialog-actions"><button class="primary" data-action="'+(!V.won&&V.trial<0?"retry":"restart")+'">'+(!V.won&&V.trial<0?"Chơi lại tầng":"Chơi lại")+'</button><button data-action="home">Màn hình chính</button></div>',!1)}function H(){o="wardrobe",r.hidden=!1,i.hidden=!0,d=u.outfit,h||(h=new jl(n("wardrobe-preview"))),$()}function $(){const V=n("outfit-list");V.replaceChildren(),Qn.forEach((E,L)=>{const Z=document.createElement("button");Z.className="outfit-option"+(L===d?" active":"");const ut=document.createElement("b");ut.textContent=String(L+1).padStart(2,"0");const ht=document.createElement("span");ht.textContent=E.name,Z.append(ut,ht),Z.onclick=()=>{d=L,$(),b()},V.append(Z)}),n("equip").textContent=d===u.outfit?"Đang sử dụng":"Sử dụng trang phục →",h.showCharacter(Qn[d].id)}function ot(){h?.hide(),r.hidden=!0,o=""}n("wardrobe").onclick=()=>{b(),H()},n("wardrobe-close").onclick=ot,n("equip").onclick=()=>{u.setOutfit(d),b(),ot(),y("Đã chọn "+Qn[d].name)};function k(){o="archive",s.hidden=!1,i.hidden=!0,c||(c=new jl(n("preview"))),n("search").value="",rt(),bt(l)}function J(){c?.hide(),s.hidden=!0,o=""}function rt(){const V=Xl(n("search").value.trim()),E=n("entries");E.replaceChildren();for(let L=0;L<es.length;L++){const Z=es[L];if(V&&!Xl(Z.name+" "+Z.description).includes(V))continue;const ut=document.createElement("button");ut.className="entry"+(L===l?" active":"");const ht=document.createElement("b");ht.textContent=String(Z.id).padStart(3,"0");const N=document.createElement("span");N.textContent=Z.name,ut.append(ht,N),ut.dataset.index=L,ut.onclick=()=>bt(L),E.append(ut)}if(!E.children.length){const L=document.createElement("p");L.textContent="Không tìm thấy hồ sơ.",E.append(L)}}function bt(V){l=V;const E=es[V];for(const L of n("entries").querySelectorAll(".entry"))L.classList.toggle("active",+L.dataset.index===V);n("profile-id").textContent="HỒ SƠ / "+String(E.id).padStart(3,"0"),n("profile-name").textContent=E.name,n("profile-desc").textContent=E.description,n("profile-kind").textContent=L_[E.kind]||E.kind,n("profile-mode").textContent=I_[E.mode]||E.mode,c.show(E)}function K(V){n("hide-view").hidden=!V.hiding,n("floor-label").textContent="TẦNG "+String(V.floor).padStart(2,"0")+" / "+String(cc).padStart(2,"0"),n("seal-count").textContent="Ấn thu thập "+V.found+" / "+Qi,[...n("seal-bars").children].forEach((L,Z)=>L.classList.toggle("on",Z<V.found)),n("battery-label").textContent=Math.round(V.battery)+"%",n("stamina-label").textContent=Math.round(V.stamina)+"%",n("battery-bar").style.width=V.battery+"%",n("stamina-bar").style.width=V.stamina+"%",n("fear-label").textContent="LO ÂU "+Math.round(V.fear*100)+"%",n("fear-vignette").style.opacity=Math.min(.8,V.fear),n("warning").hidden=V.fear<.35;const E=n("prompt");E.hidden=V.prompt===null,V.prompt!==null&&(E.textContent=V.prompt==="exit"?"E · Mở lối thoát":V.prompt==="need"?"Cần "+(Qi-V.found)+" ấn nữa":V.prompt==="hide"?"E · Ẩn trong tủ":V.prompt==="unhide"?"E · Ra khỏi tủ":V.prompt==="note"?"E · Đọc ghi chép":"E · Thu thập ấn")}function lt(){o==="credits"||o==="journal"?p():o==="puzzle"?(u.activeSeal=null,P()):o==="note"?P():o==="rules"?a==="pause"?M():p():(o==="pause"||o==="map")&&P()}n("start").onclick=()=>{b(),x(-1,Fo())},n("new-run").onclick=()=>{b(),x()},T(),n("rules").onclick=()=>{b(),v()},n("journal").onclick=()=>{b(),z()},n("credits").onclick=()=>{b(),w("credits","TRƯỜNG MA ÁM / TÀI NGUYÊN","Nguồn tài nguyên",'<div class="rule"><b>01</b><span>Chất liệu sàn, tường và gỗ từ <a href="https://polyhaven.com/" target="_blank" rel="noopener">Poly Haven</a>, giấy phép CC0.</span></div><div class="rule"><b>02</b><span>Đồ họa 3D dùng <a href="./licenses/three.txt" target="_blank" rel="noopener">Three.js (MIT)</a>.</span></div><div class="rule"><b>03</b><span><a href="./licenses/assets.txt" target="_blank" rel="noopener">Danh sách chất liệu và tác giả</a></span></div>')},n("gallery").onclick=()=>{b(),k()},n("archive-close").onclick=()=>{b(),J()},n("search").oninput=rt,n("trial").onclick=()=>{b(),x(l)},n("close").onclick=lt,n("dialog-body").onclick=V=>{const E=V.target.closest("[data-dial]");if(E&&o==="puzzle"){u.turnSealDial(+E.dataset.dial,+E.dataset.step),U();return}const L=V.target.closest("[data-action]")?.dataset.action;L&&(b(),L==="resume"&&P(),L==="solve"&&u.resolveSealPuzzle()&&P(),L==="pause"&&M(),L==="map"&&R(),L==="rules"&&v("pause"),L==="back"&&lt(),L==="restart"&&x(u.trial),L==="retry"&&x(-1,Fo()),L==="home"&&A())},addEventListener("keydown",V=>{u.mode!=="playing"&&(V.key==="Escape"&&(o==="archive"?J():o==="wardrobe"?ot():o&&lt()),V.key==="Tab"&&o==="map"&&(V.preventDefault(),P()))})}try{D_()}catch(n){const t=document.getElementById("error");t.hidden=!1,t.textContent="Không thể khởi động đồ họa 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa.",console.error(n)}
