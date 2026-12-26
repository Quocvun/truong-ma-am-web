(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wa="179",Fh=0,lc=1,Gh=2,Nl=1,kl=2,Rn=3,Kn=0,He=1,fe=2,Xn=0,Ki=1,Po=2,hc=3,dc=4,Bh=5,pi=100,zh=101,Vh=102,Hh=103,Wh=104,jh=200,Xh=201,qh=202,Yh=203,Lo=204,Io=205,Kh=206,Jh=207,Zh=208,$h=209,Qh=210,td=211,ed=212,nd=213,id=214,Do=0,Uo=1,No=2,es=3,ko=4,Oo=5,Fo=6,Go=7,Sa=0,sd=1,rd=2,qn=0,od=1,ad=2,cd=3,Ea=4,ld=5,hd=6,dd=7,Ol=300,ns=301,is=302,Rr=303,Bo=304,Ur=306,Nn=1e3,gi=1001,zo=1002,Je=1003,ud=1004,Gs=1005,Ve=1006,zr=1007,_i=1008,Ta=1008,_n=1009,Fl=1010,Gl=1011,As=1012,Aa=1013,Mi=1014,mn=1015,wi=1016,Ra=1017,Ca=1018,Rs=1020,Bl=35902,zl=1021,Vl=1022,Ce=1023,Cs=1026,Ps=1027,Pa=1028,La=1029,Hl=1030,Ia=1031,Da=1033,vr=33776,xr=33777,Mr=33778,yr=33779,Vo=35840,Ho=35841,Wo=35842,jo=35843,Xo=36196,qo=37492,Yo=37496,Ko=37808,Jo=37809,Zo=37810,$o=37811,Qo=37812,ta=37813,ea=37814,na=37815,ia=37816,sa=37817,ra=37818,oa=37819,aa=37820,ca=37821,br=36492,la=36494,ha=36495,Wl=36283,da=36284,ua=36285,fa=36286,fd=3200,jl=3201,Ua=0,pd=1,Wn="",xe="srgb",yi="srgb-linear",Cr="linear",ce="srgb",Ci=7680,uc=519,md=512,gd=513,_d=514,Xl=515,vd=516,xd=517,Md=518,yd=519,fc=35044,pc="300 es",gn=2e3,Pr=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const bs=Math.PI/180,ss=180/Math.PI;function Si(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Na(n,t){return(n%t+t)%t}function bd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wd(n,t,e){return n!==t?(e-n)/(t-n):0}function ws(n,t,e){return(1-e)*n+e*t}function Sd(n,t,e,i){return ws(n,t,1-Math.exp(-e*i))}function Ed(n,t=1){return t-Math.abs(Na(n,t*2)-t)}function Td(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ad(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Cd(n,t){return n+Math.random()*(t-n)}function Pd(n){return n*(.5-Math.random())}function Ld(n){n!==void 0&&(mc=n);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(n){return n*bs}function Dd(n){return n*ss}function Ud(n){return(n&n-1)===0&&n!==0}function Nd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Od(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Jn={DEG2RAD:bs,RAD2DEG:ss,generateUUID:Si,clamp:Zt,euclideanModulo:Na,mapLinear:bd,inverseLerp:wd,lerp:ws,damp:Sd,pingpong:Ed,smoothstep:Td,smootherstep:Ad,randInt:Rd,randFloat:Cd,randFloatSpread:Pd,seededRandom:Ld,degToRad:Id,radToDeg:Dd,isPowerOfTwo:Ud,ceilPowerOfTwo:Nd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Od,normalize:Ne,denormalize:Xi};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3];const f=r[o+0],u=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==m){let g=1-a;const p=c*f+l*u+h*m+d*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),S=Math.atan2(A,p*b);g=Math.sin(g*S)/A,a=Math.sin(a*S)/A}const y=a*b;if(c=c*g+f*y,l=l*g+u*y,h=h*g+m*y,d=d*g+v*y,g===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-a*u,t[e+2]=l*m+h*u+a*f-c*d,t[e+3]=h*m-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),f=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new O,gc=new Zn;class Kt{constructor(t,e,i,s,r,o,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],v=s[0],g=s[3],p=s[6],b=s[1],M=s[4],y=s[7],A=s[2],S=s[5],D=s[8];return r[0]=o*v+a*b+c*A,r[3]=o*g+a*M+c*S,r[6]=o*p+a*y+c*D,r[1]=l*v+h*b+d*A,r[4]=l*g+h*M+d*S,r[7]=l*p+h*y+d*D,r[2]=f*v+u*b+m*A,r[5]=f*g+u*M+m*S,r[8]=f*p+u*y+m*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hr.makeScale(t,e)),this}rotate(t){return this.premultiply(Hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hr=new Kt;function ql(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ls(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fd(){const n=Ls("canvas");return n.style.display="block",n}const _c={};function Ji(n){n in _c||(_c[n]=!0,console.warn(n))}function Gd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const vc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const n={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Cr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yi]:{primaries:t,whitePoint:i,transfer:Cr,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),n}const ie=Bd();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pi;class zd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pi===void 0&&(Pi=Ls("canvas")),Pi.width=t.width,Pi.height=t.height;const s=Pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Pi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ls("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vd=0;class ka{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wr(s[o].image)):r.push(Wr(s[o]))}else r=Wr(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Wr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;const jr=new O;class Pe extends cs{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,i=gi,s=gi,r=Ve,o=_i,a=Ce,c=_n,l=Pe.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Si(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nn:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nn:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Ol;Pe.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,i=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,y=(u+1)/2,A=(p+1)/2,S=(h+f)/4,D=(d+v)/4,w=(m+g)/4;return M>y&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=D/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=D/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Pe(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Wd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Yl extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),zs.subVectors(this.max,ds),Li.subVectors(t.a,ds),Ii.subVectors(t.b,ds),Di.subVectors(t.c,ds),On.subVectors(Ii,Li),Fn.subVectors(Di,Ii),ni.subVectors(Li,Di);let e=[0,-On.z,On.y,0,-Fn.z,Fn.y,0,-ni.z,ni.y,On.z,0,-On.x,Fn.z,0,-Fn.x,ni.z,0,-ni.x,-On.y,On.x,0,-Fn.y,Fn.x,0,-ni.y,ni.x,0];return!Xr(e,Li,Ii,Di,zs)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,Li,Ii,Di,zs))?!1:(Vs.crossVectors(On,Fn),e=[Vs.x,Vs.y,Vs.z],Xr(e,Li,Ii,Di,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bn=[new O,new O,new O,new O,new O,new O,new O,new O],rn=new O,Bs=new xn,Li=new O,Ii=new O,Di=new O,On=new O,Fn=new O,ni=new O,ds=new O,zs=new O,Vs=new O,ii=new O;function Xr(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ii.fromArray(n,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=i.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Xd=new xn,us=new O,qr=new O;class Ei{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Xd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;us.subVectors(t,this.center);const e=us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(us.copy(t.center).add(qr)),this.expandByPoint(us.copy(t.center).sub(qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const wn=new O,Yr=new O,Hs=new O,Gn=new O,Kr=new O,Ws=new O,Jr=new O;class Oa{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yr.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Yr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hs),a=Gn.dot(this.direction),c=-Gn.dot(Hs),l=Gn.lengthSq(),h=Math.abs(1-o*o);let d,f,u,m;if(h>0)if(d=o*c-a,f=o*a-c,m=r*h,d>=0)if(f>=-m)if(f<=m){const v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yr).addScaledVector(Hs,f),u}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const i=wn.dot(this.direction),s=wn.dot(wn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,i,s,r){Kr.subVectors(e,t),Ws.subVectors(i,t),Jr.crossVectors(Kr,Ws);let o=this.direction.dot(Jr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const c=a*this.direction.dot(Ws.crossVectors(Gn,Ws));if(c<0)return null;const l=a*this.direction.dot(Kr.cross(Gn));if(l<0||c+l>o)return null;const h=-a*Gn.dot(Jr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,r,o,a,c,l,h,d,f,u,m,v,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,f,u,m,v,g)}set(t,e,i,s,r,o,a,c,l,h,d,f,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),o=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f+v*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f-v*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,u=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Yd)}lookAt(t,e,i){const s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Bn.crossVectors(i,Xe),Bn.lengthSq()===0&&(Math.abs(i.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Bn.crossVectors(i,Xe)),Bn.normalize(),js.crossVectors(Xe,Bn),s[0]=Bn.x,s[4]=js.x,s[8]=Xe.x,s[1]=Bn.y,s[5]=js.y,s[9]=Xe.y,s[2]=Bn.z,s[6]=js.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],v=i[6],g=i[10],p=i[14],b=i[3],M=i[7],y=i[11],A=i[15],S=s[0],D=s[4],w=s[8],_=s[12],x=s[1],C=s[5],z=s[9],W=s[13],R=s[2],P=s[6],k=s[10],I=s[14],F=s[3],K=s[7],Q=s[11],et=s[15];return r[0]=o*S+a*x+c*R+l*F,r[4]=o*D+a*C+c*P+l*K,r[8]=o*w+a*z+c*k+l*Q,r[12]=o*_+a*W+c*I+l*et,r[1]=h*S+d*x+f*R+u*F,r[5]=h*D+d*C+f*P+u*K,r[9]=h*w+d*z+f*k+u*Q,r[13]=h*_+d*W+f*I+u*et,r[2]=m*S+v*x+g*R+p*F,r[6]=m*D+v*C+g*P+p*K,r[10]=m*w+v*z+g*k+p*Q,r[14]=m*_+v*W+g*I+p*et,r[3]=b*S+M*x+y*R+A*F,r[7]=b*D+M*C+y*P+A*K,r[11]=b*w+M*z+y*k+A*Q,r[15]=b*_+M*W+y*I+A*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*a*f+i*l*f+s*a*u-i*c*u)+v*(+e*c*u-e*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+g*(+e*l*d-e*a*u-r*o*d+i*o*u+r*a*h-i*l*h)+p*(-s*a*h-e*c*d+e*a*f+s*o*d-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],b=d*g*l-v*f*l+v*c*u-a*g*u-d*c*p+a*f*p,M=m*f*l-h*g*l-m*c*u+o*g*u+h*c*p-o*f*p,y=h*v*l-m*d*l+m*a*u-o*v*u-h*a*p+o*d*p,A=m*d*c-h*v*c-m*a*f+o*v*f+h*a*g-o*d*g,S=e*b+i*M+s*y+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/S;return t[0]=b*D,t[1]=(v*f*r-d*g*r-v*s*u+i*g*u+d*s*p-i*f*p)*D,t[2]=(a*g*r-v*c*r+v*s*l-i*g*l-a*s*p+i*c*p)*D,t[3]=(d*c*r-a*f*r-d*s*l+i*f*l+a*s*u-i*c*u)*D,t[4]=M*D,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*D,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*D,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*u+e*c*u)*D,t[8]=y*D,t[9]=(m*d*r-h*v*r-m*i*u+e*v*u+h*i*p-e*d*p)*D,t[10]=(o*v*r-m*a*r+m*i*l-e*v*l-o*i*p+e*a*p)*D,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*u-e*a*u)*D,t[12]=A*D,t[13]=(h*v*s-m*d*s+m*i*f-e*v*f-h*i*g+e*d*g)*D,t[14]=(m*a*s-o*v*s-m*i*c+e*v*c+o*i*g-e*a*g)*D,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*f+e*a*f)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,m=r*d,v=o*h,g=o*d,p=a*d,b=c*l,M=c*h,y=c*d,A=i.x,S=i.y,D=i.z;return s[0]=(1-(v+p))*A,s[1]=(u+y)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(u-y)*S,s[5]=(1-(f+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+M)*D,s[9]=(g-b)*D,s[10]=(1-(f+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const o=Ui.set(s[4],s[5],s[6]).length(),a=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const l=1/r,h=1/o,d=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===gn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Pr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gn,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===gn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Pr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ui=new O,on=new oe,qd=new O(0,0,0),Yd=new O(1,1,1),Bn=new O,js=new O,Xe=new O,Mc=new oe,yc=new Zn;class $e{constructor(t=0,e=0,i=0,s=$e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$e.DEFAULT_ORDER="XYZ";class Kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const bc=new O,Ni=new Zn,Sn=new oe,Xs=new O,fs=new O,Jd=new O,Zd=new Zn,wc=new O(1,0,0),Sc=new O(0,1,0),Ec=new O(0,0,1),Tc={type:"added"},$d={type:"removed"},ki={type:"childadded",child:null},Zr={type:"childremoved",child:null};class de extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new O,e=new $e,i=new Zn,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xs.copy(t):Xs.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(fs,Xs,this.up):Sn.lookAt(Xs,fs,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}de.DEFAULT_UP=new O(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new O,En=new O,$r=new O,Tn=new O,Oi=new O,Fi=new O,Ac=new O,Qr=new O,to=new O,eo=new O,no=new re,io=new re,so=new re;class ln{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){an.subVectors(s,e),En.subVectors(i,e),$r.subVectors(t,e);const o=an.dot(an),a=an.dot(En),c=an.dot($r),l=En.dot(En),h=En.dot($r),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Tn.x),c.addScaledVector(o,Tn.y),c.addScaledVector(a,Tn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,i),so.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(no,r.x),o.addScaledVector(io,r.y),o.addScaledVector(so,r.z),o}static isFrontFacing(t,e,i,s){return an.subVectors(i,e),En.subVectors(t,e),an.cross(En).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),En.subVectors(this.a,this.b),an.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Oi.subVectors(s,i),Fi.subVectors(r,i),Qr.subVectors(t,i);const c=Oi.dot(Qr),l=Fi.dot(Qr);if(c<=0&&l<=0)return e.copy(i);to.subVectors(t,s);const h=Oi.dot(to),d=Fi.dot(to);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Oi,o);eo.subVectors(t,r);const u=Oi.dot(eo),m=Fi.dot(eo);if(m>=0&&u<=m)return e.copy(r);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Fi,a);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return Ac.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Ac,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(i).addScaledVector(Oi,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},qs={h:0,s:0,l:0};function ro(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Na(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ro(o,r,t+1/3),this.g=ro(o,r,t),this.b=ro(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const i=Jl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return ie.workingToColorSpace(Ie.copy(this),t),Math.round(Zt(Ie.r*255,0,255))*65536+Math.round(Zt(Ie.g*255,0,255))*256+Math.round(Zt(Ie.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ie.copy(this),e);const i=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=xe){ie.workingToColorSpace(Ie.copy(this),t);const e=Ie.r,i=Ie.g,s=Ie.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(qs);const i=ws(zn.h,qs.h,e),s=ws(zn.s,qs.s,e),r=ws(zn.l,qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Wt;Wt.NAMES=Jl;let Qd=0;class vn extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Ki,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Io,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lo&&(i.blendSrc=this.blendSrc),this.blendDst!==Io&&(i.blendDst=this.blendDst),this.blendEquation!==pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Dn extends vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cn=tu();function tu(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function eu(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Zt(n,-65504,65504),Cn.floatView[0]=n;const t=Cn.uint32View[0],e=t>>23&511;return Cn.baseTable[e]+((t&8388607)>>Cn.shiftTable[e])}function nu(n){const t=n>>10;return Cn.uint32View[0]=Cn.mantissaTable[Cn.offsetTable[t]+(n&1023)]+Cn.exponentTable[t],Cn.floatView[0]}class iu{static toHalfFloat(t){return eu(t)}static fromHalfFloat(t){return nu(t)}}const we=new O,Ys=new ht;let su=0;class Fe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}}class Zl extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $l extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Vt extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ru=0;const en=new oe,oo=new de,Gi=new O,qe=new xn,ps=new xn,Re=new O;class me extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ql(t)?$l:Zl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,i){return en.makeTranslation(t,e,i),this.applyMatrix4(en),this}scale(t,e,i){return en.makeScale(t,e,i),this.applyMatrix4(en),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(qe.min,ps.min),qe.expandByPoint(Re),Re.addVectors(qe.max,ps.max),qe.expandByPoint(Re)):(qe.expandByPoint(ps.min),qe.expandByPoint(ps.max))}qe.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Re.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(t,l),Re.add(Gi)),s=Math.max(s,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new O,c[w]=new O;const l=new O,h=new O,d=new O,f=new ht,u=new ht,m=new ht,v=new O,g=new O;function p(w,_,x){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,x),f.fromBufferAttribute(r,w),u.fromBufferAttribute(r,_),m.fromBufferAttribute(r,x),h.sub(l),d.sub(l),u.sub(f),m.sub(f);const C=1/(u.x*m.y-m.x*u.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(C),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(C),a[w].add(v),a[_].add(v),a[x].add(v),c[w].add(g),c[_].add(g),c[x].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,_=b.length;w<_;++w){const x=b[w],C=x.start,z=x.count;for(let W=C,R=C+z;W<R;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const M=new O,y=new O,A=new O,S=new O;function D(w){A.fromBufferAttribute(s,w),S.copy(A);const _=a[w];M.copy(_),M.sub(A.multiplyScalar(A.dot(_))).normalize(),y.crossVectors(S,_);const C=y.dot(c[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,C)}for(let w=0,_=b.length;w<_;++w){const x=b[w],C=x.start,z=x.count;for(let W=C,R=C+z;W<R;W+=3)D(t.getX(W+0)),D(t.getX(W+1)),D(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new Fe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new oe,si=new Oa,Ks=new Ei,Cc=new O,Js=new O,Zs=new O,$s=new O,ao=new O,Qs=new O,Pc=new O,tr=new O;class te extends de{constructor(t=new me,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(ao.fromBufferAttribute(d,t),o?Qs.addScaledVector(ao,h):Qs.addScaledVector(ao.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Ks.containsPoint(si.origin)===!1&&(si.intersectSphere(Ks,Cc)===null||si.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(r).invert(),si.copy(t.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=b,A=M;y<A;y+=3){const S=a.getX(y),D=a.getX(y+1),w=a.getX(y+2);s=er(this,p,t,i,l,h,d,S,D,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=er(this,o,t,i,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,u.start),M=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=b,A=M;y<A;y+=3){const S=y,D=y+1,w=y+2;s=er(this,p,t,i,l,h,d,S,D,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const b=g,M=g+1,y=g+2;s=er(this,o,t,i,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function ou(n,t,e,i,s,r,o,a){let c;if(t.side===He?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Kn,a),c===null)return null;tr.copy(a),tr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(tr);return l<e.near||l>e.far?null:{distance:l,point:tr.clone(),object:n}}function er(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Js),n.getVertexPosition(c,Zs),n.getVertexPosition(l,$s);const h=ou(n,t,e,i,Js,Zs,$s,Pc);if(h){const d=new O;ln.getBarycoord(Pc,Js,Zs,$s,d),s&&(h.uv=ln.getInterpolatedAttribute(s,a,c,l,d,new ht)),r&&(h.uv1=ln.getInterpolatedAttribute(r,a,c,l,d,new ht)),o&&(h.normal=ln.getInterpolatedAttribute(o,a,c,l,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new O,materialIndex:0};ln.getNormal(Js,Zs,$s,f.normal),h.face=f,h.barycoord=d}return h}class Qn extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function m(v,g,p,b,M,y,A,S,D,w,_){const x=y/D,C=A/w,z=y/2,W=A/2,R=S/2,P=D+1,k=w+1;let I=0,F=0;const K=new O;for(let Q=0;Q<k;Q++){const et=Q*C-W;for(let L=0;L<P;L++){const V=L*x-z;K[v]=V*b,K[g]=et*M,K[p]=R,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),d.push(L/D),d.push(1-Q/w),I+=1}}for(let Q=0;Q<w;Q++)for(let et=0;et<D;et++){const L=f+et+P*Q,V=f+et+P*(Q+1),it=f+(et+1)+P*(Q+1),N=f+(et+1)+P*Q;c.push(L,V,N),c.push(V,it,N),F+=6}a.addGroup(u,F,_),u+=F,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ke(n){const t={};for(let e=0;e<n.length;e++){const i=rs(n[e]);for(const s in i)t[s]=i[s]}return t}function au(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ql(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const cu={clone:rs,merge:ke};var lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class th extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new O,Lc=new ht,Ic=new ht;class Oe extends th{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Ic),e.subVectors(Ic,Lc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,zi=1;class du extends de{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Oe(Bi,zi,t,e);s.layers=this.layers,this.add(s);const r=new Oe(Bi,zi,t,e);r.layers=this.layers,this.add(r);const o=new Oe(Bi,zi,t,e);o.layers=this.layers,this.add(o);const a=new Oe(Bi,zi,t,e);a.layers=this.layers,this.add(a);const c=new Oe(Bi,zi,t,e);c.layers=this.layers,this.add(c);const l=new Oe(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class eh extends Pe{constructor(t=[],e=ns,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uu extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new eh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:Xn});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ve),new du(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class he extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Fa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Fa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ga extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ti extends Pe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Je,h=Je,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends Fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vi=new oe,Uc=new oe,nr=[],Nc=new xn,pu=new oe,ms=new te,gs=new Ei;class Un extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vi),Nc.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Nc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vi),gs.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),t.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vi),Uc.multiplyMatrices(i,Vi),ms.matrixWorld=Uc,ms.raycast(t,nr);for(let o=0,a=nr.length;o<a;o++){const c=nr[o];c.instanceId=r,c.object=this,e.push(c)}nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,Pa,mn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lo=new O,mu=new O,gu=new Kt;class di{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=lo.subVectors(i,e).cross(mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(lo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gu.getNormalMatrix(t),s=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ei,_u=new ht(.5,.5),ir=new O;class Ba{constructor(t=new di,e=new di,i=new di,s=new di,r=new di,o=new di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],v=r[9],g=r[10],p=r[11],b=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,u-h,p-m,A-b).normalize(),s[1].setComponents(l+o,u+h,p+m,A+b).normalize(),s[2].setComponents(l+a,u+d,p+v,A+M).normalize(),s[3].setComponents(l-a,u-d,p-v,A-M).normalize(),i)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,u-f,p-g,A-y).normalize();else if(s[4].setComponents(l-c,u-f,p-g,A-y).normalize(),e===gn)s[5].setComponents(l+c,u+f,p+g,A+y).normalize();else if(e===Pr)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){ri.center.set(0,0,0);const e=_u.distanceTo(t.center);return ri.radius=.7071067811865476+e,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wr extends vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new O,Ir=new O,kc=new oe,_s=new Oa,sr=new Ei,ho=new O,Oc=new O;class vu extends de{constructor(t=new me,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Lr.fromBufferAttribute(e,s-1),Ir.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Lr.distanceTo(Ir);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,t.ray.intersectsSphere(sr)===!1)return;kc.copy(s).invert(),_s.copy(t.ray).applyMatrix4(kc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){const p=h.getX(v),b=h.getX(v+1),M=rr(this,t,_s,c,p,b,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=rr(this,t,_s,c,v,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){const p=rr(this,t,_s,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=rr(this,t,_s,c,m-1,u,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rr(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(Lr.fromBufferAttribute(a,s),Ir.fromBufferAttribute(a,r),e.distanceSqToSegment(Lr,Ir,ho,Oc)>i)return;ho.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ho);if(!(l<t.near||l>t.far))return{distance:l,point:Oc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Fc=new O,Gc=new O;class Bc extends vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Fc.fromBufferAttribute(e,s),Gc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fc.distanceTo(Gc);t.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qi extends vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zc=new oe,pa=new Oa,or=new Ei,ar=new O;class Sr extends de{constructor(t=new me,e=new qi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(s),or.radius+=r,t.ray.intersectsSphere(or)===!1)return;zc.copy(s).invert(),pa.copy(t.ray).applyMatrix4(zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=f,v=u;m<v;m++){const g=l.getX(m);ar.fromBufferAttribute(d,g),Vc(ar,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,v=u;m<v;m++)ar.fromBufferAttribute(d,m),Vc(ar,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vc(n,t,e,i,s,r,o){const a=pa.distanceSqToPoint(n);if(a<e){const c=new O;pa.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class xi extends Pe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nh extends Pe{constructor(t,e,i=Mi,s,r,o,a=Je,c=Je,l,h=Cs,d=1){if(h!==Cs&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class za extends me{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=i*2+r,v=s+1,g=new O,p=new O;for(let b=0;b<=m;b++){let M=0,y=0,A=0,S=0;if(b<=i){const _=b/i,x=_*Math.PI/2;y=-h-t*Math.cos(x),A=t*Math.sin(x),S=-t*Math.cos(x),M=_*d}else if(b<=i+r){const _=(b-i)/r;y=-h+_*e,A=t,S=0,M=d+_*f}else{const _=(b-i-r)/i,x=_*Math.PI/2;y=h+t*Math.sin(x),A=t*Math.cos(x),S=t*Math.sin(x),M=d+f+_*d}const D=Math.max(0,Math.min(1,M/u));let w=0;b===0?w=.5/s:b===m&&(w=-.5/s);for(let _=0;_<=s;_++){const x=_/s,C=x*Math.PI*2,z=Math.sin(C),W=Math.cos(C);p.x=-A*W,p.y=y,p.z=A*z,a.push(p.x,p.y,p.z),g.set(-A*W,S,A*z),g.normalize(),c.push(g.x,g.y,g.z),l.push(x+w,D)}if(b>0){const _=(b-1)*v;for(let x=0;x<s;x++){const C=_+x,z=_+x+1,W=b*v+x,R=b*v+x+1;o.push(C,z,W),o.push(z,R,W)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ge extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const v=[],g=i/2;let p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function b(){const y=new O,A=new O;let S=0;const D=(e-t)/i;for(let w=0;w<=r;w++){const _=[],x=w/r,C=x*(e-t)+t;for(let z=0;z<=s;z++){const W=z/s,R=W*c+a,P=Math.sin(R),k=Math.cos(R);A.x=C*P,A.y=-x*i+g,A.z=C*k,d.push(A.x,A.y,A.z),y.set(P,D,k).normalize(),f.push(y.x,y.y,y.z),u.push(W,1-x),_.push(m++)}v.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){const x=v[_][w],C=v[_+1][w],z=v[_+1][w+1],W=v[_][w+1];(t>0||_!==0)&&(h.push(x,C,W),S+=3),(e>0||_!==r-1)&&(h.push(C,z,W),S+=3)}l.addGroup(p,S,0),p+=S}function M(y){const A=m,S=new ht,D=new O;let w=0;const _=y===!0?t:e,x=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*x,0),f.push(0,x,0),u.push(.5,.5),m++;const C=m;for(let z=0;z<=s;z++){const R=z/s*c+a,P=Math.cos(R),k=Math.sin(R);D.x=_*k,D.y=g*x,D.z=_*P,d.push(D.x,D.y,D.z),f.push(0,x,0),S.x=P*.5+.5,S.y=k*.5*x+.5,u.push(S.x,S.y),m++}for(let z=0;z<s;z++){const W=A+z,R=C+z;y===!0?h.push(R,R+1,W):h.push(R+1,R,W),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Va extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const M=new O,y=new O,A=new O;for(let S=0;S<e.length;S+=3)u(e[S+0],M),u(e[S+1],y),u(e[S+2],A),c(M,y,A,b)}function c(b,M,y,A){const S=A+1,D=[];for(let w=0;w<=S;w++){D[w]=[];const _=b.clone().lerp(y,w/S),x=M.clone().lerp(y,w/S),C=S-w;for(let z=0;z<=C;z++)z===0&&w===S?D[w][z]=_:D[w][z]=_.clone().lerp(x,z/C)}for(let w=0;w<S;w++)for(let _=0;_<2*(S-w)-1;_++){const x=Math.floor(_/2);_%2===0?(f(D[w][x+1]),f(D[w+1][x]),f(D[w][x])):(f(D[w][x+1]),f(D[w+1][x+1]),f(D[w+1][x]))}}function l(b){const M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){const b=new O;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const y=g(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(y,1-A)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){const M=o[b+0],y=o[b+2],A=o[b+4],S=Math.max(M,y,A),D=Math.min(M,y,A);S>.9&&D<.1&&(M<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,M){const y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){const b=new O,M=new O,y=new O,A=new O,S=new ht,D=new ht,w=new ht;for(let _=0,x=0;_<r.length;_+=9,x+=6){b.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),S.set(o[x+0],o[x+1]),D.set(o[x+2],o[x+3]),w.set(o[x+4],o[x+5]),A.copy(b).add(M).add(y).divideScalar(3);const C=g(A);v(S,x+0,b,C),v(D,x+2,M,C),v(w,x+4,y,C)}}function v(b,M,y,A){A<0&&b.x===1&&(o[M]=b.x-1),y.x===0&&y.z===0&&(o[M]=A/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.vertices,t.indices,t.radius,t.details)}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new O,s=[],r=[],o=[],a=new O,c=new oe;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Zt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Zt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ha extends Mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends Ha{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const cr=new O,uo=new Wa,fo=new Wa,po=new Wa;class ja extends Mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(cr.subVectors(s[0],s[1]).add(s[0]),l=cr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),uo.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,m,v,g),fo.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,m,v,g),po.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),fo.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),po.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(uo.calc(c),fo.calc(c),po.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Mu(n,t){const e=1-n;return e*e*t}function yu(n,t){return 2*(1-n)*n*t}function bu(n,t){return n*n*t}function Ss(n,t,e,i){return Mu(n,t)+yu(n,e)+bu(n,i)}function wu(n,t){const e=1-n;return e*e*e*t}function Su(n,t){const e=1-n;return 3*e*e*n*t}function Eu(n,t){return 3*(1-n)*n*n*t}function Tu(n,t){return n*n*n*t}function Es(n,t,e,i,s){return wu(n,t)+Su(n,e)+Eu(n,i)+Tu(n,s)}class ih extends Mn{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends Mn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sh extends Mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends Mn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rh extends Mn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ss(t,s.x,r.x,o.x),Ss(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oh extends Mn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ss(t,s.x,r.x,o.x),Ss(t,s.y,r.y,o.y),Ss(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Hc(a,c.x,l.x,h.x,d.x),Hc(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var Dr=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:ja,CubicBezierCurve:ih,CubicBezierCurve3:Au,EllipseCurve:Ha,LineCurve:sh,LineCurve3:Ru,QuadraticBezierCurve:rh,QuadraticBezierCurve3:oh,SplineCurve:ah});class Cu extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Dr[s.type]().fromJSON(s))}return this}}class Wc extends Cu{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new sh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new rh(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new ih(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new ah(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Ha(t,e,i,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nr extends Wc{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Wc().fromJSON(s))}return this}}function Pu(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=ch(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Nu(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const u=n[f],m=n[f+1];u<a&&(a=u),m<c&&(c=m),u>h&&(h=u),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Is(r,o,e,a,c,l,0),o}function ch(n,t,e,i,s){let r;if(s===Xu(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=jc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=jc(o/i|0,n[o],n[o+1],r);return r&&os(r,r.next)&&(Us(r),r=r.next),r}function bi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(os(e,e.next)||Me(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Is(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Bu(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Iu(n,i,s,r):Lu(n)){t.push(c.i,n.i,l.i),Us(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Du(bi(n),t),Is(n,t,e,i,s,r,2)):o===2&&Uu(n,t,e,i,s,r):Is(bi(n),t,e,i,s,r,1);break}}}function Lu(n){const t=n.prev,e=n,i=n.next;if(Me(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),u=Math.max(a,c,l);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Ms(s,a,r,c,o,l,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Iu(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Me(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,c,l),m=Math.min(h,d,f),v=Math.max(a,c,l),g=Math.max(h,d,f),p=ma(u,m,t,e,i),b=ma(v,g,t,e,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=b;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ms(a,h,c,d,l,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ms(a,h,c,d,l,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ms(a,h,c,d,l,f,M.x,M.y)&&Me(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ms(a,h,c,d,l,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Du(n,t){let e=n;do{const i=e.prev,s=e.next.next;!os(i,s)&&hh(i,e,e.next,s)&&Ds(i,s)&&Ds(s,i)&&(t.push(i.i,e.i,s.i),Us(e),Us(e.next),e=n=s),e=e.next}while(e!==n);return bi(e)}function Uu(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hu(o,a)){let c=dh(o,a);o=bi(o,o.next),c=bi(c,c.next),Is(o,t,e,i,s,r,0),Is(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Nu(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ch(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Vu(l))}s.sort(ku);for(let r=0;r<s.length;r++)e=Ou(s[r],e);return e}function ku(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ou(n,t){const e=Fu(n,t);if(!e)return t;const i=dh(e,n);return bi(i,i.next),bi(e,e.next)}function Fu(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(os(n,e))return e;do{if(os(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&lh(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);Ds(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Gu(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Gu(n,t){return Me(n.prev,n,t.prev)<0&&Me(t.next,n,n.next)<0}function Bu(n,t,e,i){let s=n;do s.z===0&&(s.z=ma(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zu(s)}function zu(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ma(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Vu(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lh(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ms(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&lh(n,t,e,i,s,r,o,a)}function Hu(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Wu(n,t)&&(Ds(n,t)&&Ds(t,n)&&ju(n,t)&&(Me(n.prev,n,t.prev)||Me(n,t.prev,t))||os(n,t)&&Me(n.prev,n,n.next)>0&&Me(t.prev,t,t.next)>0)}function Me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function os(n,t){return n.x===t.x&&n.y===t.y}function hh(n,t,e,i){const s=hr(Me(n,t,e)),r=hr(Me(n,t,i)),o=hr(Me(e,i,n)),a=hr(Me(e,i,t));return!!(s!==r&&o!==a||s===0&&lr(n,e,t)||r===0&&lr(n,i,t)||o===0&&lr(e,n,i)||a===0&&lr(e,t,i))}function lr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function hr(n){return n>0?1:n<0?-1:0}function Wu(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ds(n,t){return Me(n.prev,n,n.next)<0?Me(n,t,n.next)>=0&&Me(n,n.prev,t)>=0:Me(n,t,n.prev)<0||Me(n,n.next,t)<0}function ju(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dh(n,t){const e=ga(n.i,n.x,n.y),i=ga(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jc(n,t,e,i){const s=ga(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Us(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ga(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xu(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class qu{static triangulate(t,e,i=2){return Pu(t,e,i)}}class Pn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Pn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Xc(t),qc(i,t);let o=t.length;e.forEach(Xc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,qc(i,e[c]);const a=qu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Xc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Xa extends me{constructor(t=new Nr([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Yu;let M,y=!1,A,S,D,w;p&&(M=p.getSpacedPoints(h),y=!0,f=!1,A=p.computeFrenetFrames(h,!1),S=new O,D=new O,w=new O),f||(g=0,u=0,m=0,v=0);const _=a.extractPoints(l);let x=_.shape;const C=_.holes;if(!Pn.isClockWise(x)){x=x.reverse();for(let at=0,st=C.length;at<st;at++){const lt=C[at];Pn.isClockWise(lt)&&(C[at]=lt.reverse())}}function W(at){const lt=10000000000000001e-36;let rt=at[0];for(let Mt=1;Mt<=at.length;Mt++){const dt=Mt%at.length,yt=at[dt],jt=yt.x-rt.x,Ht=yt.y-rt.y,U=jt*jt+Ht*Ht,E=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(rt.x),Math.abs(rt.y)),Y=lt*E*E;if(U<=Y){at.splice(dt,1),Mt--;continue}rt=yt}}W(x),C.forEach(W);const R=C.length,P=x;for(let at=0;at<R;at++){const st=C[at];x=x.concat(st)}function k(at,st,lt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(st,lt)}const I=x.length;function F(at,st,lt){let rt,Mt,dt;const yt=at.x-st.x,jt=at.y-st.y,Ht=lt.x-at.x,U=lt.y-at.y,E=yt*yt+jt*jt,Y=yt*U-jt*Ht;if(Math.abs(Y)>Number.EPSILON){const tt=Math.sqrt(E),ct=Math.sqrt(Ht*Ht+U*U),nt=st.x-jt/tt,Ut=st.y+yt/tt,_t=lt.x-U/ct,Lt=lt.y+Ht/ct,It=((_t-nt)*U-(Lt-Ut)*Ht)/(yt*U-jt*Ht);rt=nt+yt*It-at.x,Mt=Ut+jt*It-at.y;const ut=rt*rt+Mt*Mt;if(ut<=2)return new ht(rt,Mt);dt=Math.sqrt(ut/2)}else{let tt=!1;yt>Number.EPSILON?Ht>Number.EPSILON&&(tt=!0):yt<-Number.EPSILON?Ht<-Number.EPSILON&&(tt=!0):Math.sign(jt)===Math.sign(U)&&(tt=!0),tt?(rt=-jt,Mt=yt,dt=Math.sqrt(E)):(rt=yt,Mt=jt,dt=Math.sqrt(E/2))}return new ht(rt/dt,Mt/dt)}const K=[];for(let at=0,st=P.length,lt=st-1,rt=at+1;at<st;at++,lt++,rt++)lt===st&&(lt=0),rt===st&&(rt=0),K[at]=F(P[at],P[lt],P[rt]);const Q=[];let et,L=K.concat();for(let at=0,st=R;at<st;at++){const lt=C[at];et=[];for(let rt=0,Mt=lt.length,dt=Mt-1,yt=rt+1;rt<Mt;rt++,dt++,yt++)dt===Mt&&(dt=0),yt===Mt&&(yt=0),et[rt]=F(lt[rt],lt[dt],lt[yt]);Q.push(et),L=L.concat(et)}let V;if(g===0)V=Pn.triangulateShape(P,C);else{const at=[],st=[];for(let lt=0;lt<g;lt++){const rt=lt/g,Mt=u*Math.cos(rt*Math.PI/2),dt=m*Math.sin(rt*Math.PI/2)+v;for(let yt=0,jt=P.length;yt<jt;yt++){const Ht=k(P[yt],K[yt],dt);vt(Ht.x,Ht.y,-Mt),rt===0&&at.push(Ht)}for(let yt=0,jt=R;yt<jt;yt++){const Ht=C[yt];et=Q[yt];const U=[];for(let E=0,Y=Ht.length;E<Y;E++){const tt=k(Ht[E],et[E],dt);vt(tt.x,tt.y,-Mt),rt===0&&U.push(tt)}rt===0&&st.push(U)}}V=Pn.triangulateShape(at,st)}const it=V.length,N=m+v;for(let at=0;at<I;at++){const st=f?k(x[at],L[at],N):x[at];y?(D.copy(A.normals[0]).multiplyScalar(st.x),S.copy(A.binormals[0]).multiplyScalar(st.y),w.copy(M[0]).add(D).add(S),vt(w.x,w.y,w.z)):vt(st.x,st.y,0)}for(let at=1;at<=h;at++)for(let st=0;st<I;st++){const lt=f?k(x[st],L[st],N):x[st];y?(D.copy(A.normals[at]).multiplyScalar(lt.x),S.copy(A.binormals[at]).multiplyScalar(lt.y),w.copy(M[at]).add(D).add(S),vt(w.x,w.y,w.z)):vt(lt.x,lt.y,d/h*at)}for(let at=g-1;at>=0;at--){const st=at/g,lt=u*Math.cos(st*Math.PI/2),rt=m*Math.sin(st*Math.PI/2)+v;for(let Mt=0,dt=P.length;Mt<dt;Mt++){const yt=k(P[Mt],K[Mt],rt);vt(yt.x,yt.y,d+lt)}for(let Mt=0,dt=C.length;Mt<dt;Mt++){const yt=C[Mt];et=Q[Mt];for(let jt=0,Ht=yt.length;jt<Ht;jt++){const U=k(yt[jt],et[jt],rt);y?vt(U.x,U.y+M[h-1].y,M[h-1].x+lt):vt(U.x,U.y,d+lt)}}}j(),J();function j(){const at=s.length/3;if(f){let st=0,lt=I*st;for(let rt=0;rt<it;rt++){const Mt=V[rt];Rt(Mt[2]+lt,Mt[1]+lt,Mt[0]+lt)}st=h+g*2,lt=I*st;for(let rt=0;rt<it;rt++){const Mt=V[rt];Rt(Mt[0]+lt,Mt[1]+lt,Mt[2]+lt)}}else{for(let st=0;st<it;st++){const lt=V[st];Rt(lt[2],lt[1],lt[0])}for(let st=0;st<it;st++){const lt=V[st];Rt(lt[0]+I*h,lt[1]+I*h,lt[2]+I*h)}}i.addGroup(at,s.length/3-at,0)}function J(){const at=s.length/3;let st=0;gt(P,st),st+=P.length;for(let lt=0,rt=C.length;lt<rt;lt++){const Mt=C[lt];gt(Mt,st),st+=Mt.length}i.addGroup(at,s.length/3-at,1)}function gt(at,st){let lt=at.length;for(;--lt>=0;){const rt=lt;let Mt=lt-1;Mt<0&&(Mt=at.length-1);for(let dt=0,yt=h+g*2;dt<yt;dt++){const jt=I*dt,Ht=I*(dt+1),U=st+rt+jt,E=st+Mt+jt,Y=st+Mt+Ht,tt=st+rt+Ht;ee(U,E,Y,tt)}}}function vt(at,st,lt){c.push(at),c.push(st),c.push(lt)}function Rt(at,st,lt){kt(at),kt(st),kt(lt);const rt=s.length/3,Mt=b.generateTopUV(i,s,rt-3,rt-2,rt-1);G(Mt[0]),G(Mt[1]),G(Mt[2])}function ee(at,st,lt,rt){kt(at),kt(st),kt(rt),kt(st),kt(lt),kt(rt);const Mt=s.length/3,dt=b.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);G(dt[0]),G(dt[1]),G(dt[3]),G(dt[1]),G(dt[2]),G(dt[3])}function kt(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function G(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ku(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dr[s.type]().fromJSON(s)),new Xa(i,t.options)}}const Yu={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-d),new ht(f,1-m),new ht(v,1-p)]:[new ht(a,1-c),new ht(h,1-d),new ht(u,1-m),new ht(g,1-p)]}};function Ku(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qa extends me{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new O,f=new ht,u=new O,m=new O,v=new O;let g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(m)}for(let b=0;b<=e;b++){const M=i+b*h*s,y=Math.sin(M),A=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*y,d.y=t[S].y,d.z=t[S].x*A,o.push(d.x,d.y,d.z),f.x=b/e,f.y=S/(t.length-1),a.push(f.x,f.y);const D=c[3*S+0]*y,w=c[3*S+1],_=c[3*S+0]*A;l.push(D,w,_)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){const y=M+b*t.length,A=y,S=y+t.length,D=y+t.length+1,w=y+1;r.push(A,S,w),r.push(D,w,S)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.points,t.segments,t.phiStart,t.phiLength)}}class kr extends Va{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kr(t.radius,t.detail)}}class ve extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const b=p*f-o;for(let M=0;M<l;M++){const y=M*d-r;m.push(y,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const M=b+l*p,y=b+l*(p+1),A=b+1+l*(p+1),S=b+1+l*p;u.push(M,y,S),u.push(y,A,S)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ya extends me{constructor(t=new Nr([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function l(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const m=f.holes;Pn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const b=m[g];Pn.isClockWise(b)===!0&&(m[g]=b.reverse())}const v=Pn.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const b=m[g];u=u.concat(b)}for(let g=0,p=u.length;g<p;g++){const b=u[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=v.length;g<p;g++){const b=v[g],M=b[0]+d,y=b[1]+d,A=b[2]+d;i.push(M,y,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ju(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Ya(i,t.curveSegments)}}function Ju(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Ns extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new O,f=new O,u=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const b=[],M=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const S=A/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(S+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const M=h[p][b+1],y=h[p][b],A=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&u.push(M,y,S),(p!==i-1||c<Math.PI)&&u.push(y,A,S)}this.setIndex(u),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(v,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ai extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new O,d=new O,f=new O;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const v=m/s*r,g=u/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,b=(s+1)*u+m;o.push(v,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ka extends me{constructor(t=new oh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,c=new O,l=new ht;let h=new O;const d=[],f=[],u=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(u,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),b(),p()}function g(M){h=t.getPointAt(M/e,h);const y=o.normals[M],A=o.binormals[M];for(let S=0;S<=s;S++){const D=S/s*Math.PI*2,w=Math.sin(D),_=-Math.cos(D);c.x=_*y.x+w*A.x,c.y=_*y.y+w*A.y,c.z=_*y.z+w*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const A=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),D=(s+1)*M+y,w=(s+1)*(M-1)+y;m.push(A,S,w),m.push(S,D,w)}}function b(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ka(new Dr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class be extends vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zu extends vn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uh extends vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $u extends vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ts={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Qu{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){const u=l[d],m=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const tf=new Qu;class ks{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const An={};class ef extends Error{constructor(t,e){super(t),this.response=e}}class nf extends ks{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ts.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(An[t]!==void 0){An[t].push({onLoad:e,onProgress:i,onError:s});return}An[t]=[],An[t].push({onLoad:e,onProgress:i,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=An[t],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0;let v=0;const g=new ReadableStream({start(p){b();function b(){d.read().then(({done:M,value:y})=>{if(M)p.close();else{v+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:u});for(let S=0,D=h.length;S<D;S++){const w=h[S];w.onProgress&&w.onProgress(A)}p.enqueue(y),b()}},M=>{p.error(M)})}}});return new Response(g)}else throw new ef(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{Ts.add(`file:${t}`,l);const h=An[t];delete An[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(l)}}).catch(l=>{const h=An[t];if(h===void 0)throw this.manager.itemError(t),l;delete An[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Hi=new WeakMap;class sf extends ks{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ts.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Hi.get(o);d===void 0&&(d=[],Hi.set(o,d)),d.push({onLoad:e,onError:s})}return o}const a=Ls("img");function c(){h(),e&&e(this);const d=Hi.get(this)||[];for(let f=0;f<d.length;f++){const u=d[f];u.onLoad&&u.onLoad(this)}Hi.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Ts.remove(`image:${t}`);const f=Hi.get(this)||[];for(let u=0;u<f.length;u++){const m=f[u];m.onError&&m.onError(d)}Hi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ts.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class rf extends ks{constructor(t){super(t)}load(t,e,i,s){const r=new Pe,o=new sf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Or extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fh extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mo=new oe,Yc=new O,Kc=new O;class Ja{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Yc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yc),Kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kc),e.updateMatrixWorld(),mo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class of extends Ja{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ss*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class af extends Or{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new of}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Jc=new oe,vs=new O,go=new O;class cf extends Ja{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),vs.setFromMatrixPosition(t.matrixWorld),i.position.copy(vs),go.copy(i.position),go.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(go),i.updateMatrixWorld(),s.makeTranslation(-vs.x,-vs.y,-vs.z),Jc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,i.coordinateSystem,i.reversedDepth)}}class Er extends Or{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Za extends th{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lf extends Ja{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _a extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hf extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Zc(n,t,e,i){const s=df(i);switch(e){case zl:return n*t;case Pa:return n*t/s.components*s.byteLength;case La:return n*t/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case Ia:return n*t*2/s.components*s.byteLength;case Vl:return n*t*3/s.components*s.byteLength;case Ce:return n*t*4/s.components*s.byteLength;case Da:return n*t*4/s.components*s.byteLength;case vr:case xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mr:case yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:case jo:return Math.max(n,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(n,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ta:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ea:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case na:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ia:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case br:case la:case ha:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wl:case da:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ua:case fa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(n){switch(n){case _n:case Fl:return{byteLength:1,components:1};case As:case Gl:case wi:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case Mi:case Aa:case mn:return{byteLength:4,components:1};case Bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);function ph(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function uf(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],v=d[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const v=d[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,dp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:_f,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:Mf,batching_pars_vertex:yf,batching_vertex:bf,begin_vertex:wf,beginnormal_vertex:Sf,bsdfs:Ef,iridescence_fragment:Tf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Lf,color_fragment:If,color_pars_fragment:Df,color_pars_vertex:Uf,color_vertex:Nf,common:kf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Gf,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:Vf,colorspace_fragment:Hf,colorspace_pars_fragment:Wf,envmap_fragment:jf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:rp,envmap_vertex:Kf,fog_vertex:Jf,fog_pars_vertex:Zf,fog_fragment:$f,fog_pars_fragment:Qf,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:dp,lights_fragment_begin:up,lights_fragment_maps:fp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:Mp,map_particle_fragment:yp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Ip,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Gp,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Wp,dithering_pars_fragment:jp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Zp,skinbase_vertex:$p,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:cm,uv_pars_vertex:lm,uv_vertex:hm,worldpos_vertex:dm,background_vert:um,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:_m,depth_vert:vm,depth_frag:xm,distanceRGBA_vert:Mm,distanceRGBA_frag:ym,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Im,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:km,meshphysical_frag:Om,meshtoon_vert:Fm,meshtoon_frag:Gm,points_vert:Bm,points_frag:zm,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:jm},wt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},pn={basic:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ke([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ke([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ke([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ke([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ke([wt.lights,wt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};pn.physical={uniforms:ke([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const dr={r:0,b:0,g:0},oi=new $e,Xm=new oe;function qm(n,t,e,i,s,r,o){const a=new Wt(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const A=m(M);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,y){const A=m(y);A&&(A.isCubeTexture||A.mapping===Ur)?(h===void 0&&(h=new te(new Qn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:rs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(y.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(oi)),h.material.toneMapped=ie.getTransfer(A.colorSpace)!==ce,(d!==A||f!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new te(new ve(2,2),new kn({name:"BackgroundMaterial",uniforms:rs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(A.colorSpace)!==ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=A,f=A.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(dr,Ql(n)),i.buffers.color.setClear(dr.r,dr.g,dr.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:g,dispose:b}}function Ym(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(x,C,z,W,R){let P=!1;const k=d(W,z,C);r!==k&&(r=k,l(r.object)),P=u(x,W,z,R),P&&m(x,W,z,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,y(x,C,z,W),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function d(x,C,z){const W=z.wireframe===!0;let R=i[x.id];R===void 0&&(R={},i[x.id]=R);let P=R[C.id];P===void 0&&(P={},R[C.id]=P);let k=P[W];return k===void 0&&(k=f(c()),P[W]=k),k}function f(x){const C=[],z=[],W=[];for(let R=0;R<e;R++)C[R]=0,z[R]=0,W[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:W,object:x,attributes:{},index:null}}function u(x,C,z,W){const R=r.attributes,P=C.attributes;let k=0;const I=z.getAttributes();for(const F in I)if(I[F].location>=0){const Q=R[F];let et=P[F];if(et===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),Q===void 0||Q.attribute!==et||et&&Q.data!==et.data)return!0;k++}return r.attributesNum!==k||r.index!==W}function m(x,C,z,W){const R={},P=C.attributes;let k=0;const I=z.getAttributes();for(const F in I)if(I[F].location>=0){let Q=P[F];Q===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor));const et={};et.attribute=Q,Q&&Q.data&&(et.data=Q.data),R[F]=et,k++}r.attributes=R,r.attributesNum=k,r.index=W}function v(){const x=r.newAttributes;for(let C=0,z=x.length;C<z;C++)x[C]=0}function g(x){p(x,0)}function p(x,C){const z=r.newAttributes,W=r.enabledAttributes,R=r.attributeDivisors;z[x]=1,W[x]===0&&(n.enableVertexAttribArray(x),W[x]=1),R[x]!==C&&(n.vertexAttribDivisor(x,C),R[x]=C)}function b(){const x=r.newAttributes,C=r.enabledAttributes;for(let z=0,W=C.length;z<W;z++)C[z]!==x[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function M(x,C,z,W,R,P,k){k===!0?n.vertexAttribIPointer(x,C,z,R,P):n.vertexAttribPointer(x,C,z,W,R,P)}function y(x,C,z,W){v();const R=W.attributes,P=z.getAttributes(),k=C.defaultAttributeValues;for(const I in P){const F=P[I];if(F.location>=0){let K=R[I];if(K===void 0&&(I==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),I==="instanceColor"&&x.instanceColor&&(K=x.instanceColor)),K!==void 0){const Q=K.normalized,et=K.itemSize,L=t.get(K);if(L===void 0)continue;const V=L.buffer,it=L.type,N=L.bytesPerElement,j=it===n.INT||it===n.UNSIGNED_INT||K.gpuType===Aa;if(K.isInterleavedBufferAttribute){const J=K.data,gt=J.stride,vt=K.offset;if(J.isInstancedInterleavedBuffer){for(let Rt=0;Rt<F.locationSize;Rt++)p(F.location+Rt,J.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Rt=0;Rt<F.locationSize;Rt++)g(F.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Rt=0;Rt<F.locationSize;Rt++)M(F.location+Rt,et/F.locationSize,it,Q,gt*N,(vt+et/F.locationSize*Rt)*N,j)}else{if(K.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)p(F.location+J,K.meshPerAttribute);x.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let J=0;J<F.locationSize;J++)g(F.location+J);n.bindBuffer(n.ARRAY_BUFFER,V);for(let J=0;J<F.locationSize;J++)M(F.location+J,et/F.locationSize,it,Q,et*N,et/F.locationSize*J*N,j)}}else if(k!==void 0){const Q=k[I];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(F.location,Q);break;case 3:n.vertexAttrib3fv(F.location,Q);break;case 4:n.vertexAttrib4fv(F.location,Q);break;default:n.vertexAttrib1fv(F.location,Q)}}}}b()}function A(){w();for(const x in i){const C=i[x];for(const z in C){const W=C[z];for(const R in W)h(W[R].object),delete W[R];delete C[z]}delete i[x]}}function S(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const z in C){const W=C[z];for(const R in W)h(W[R].object),delete W[R];delete C[z]}delete i[x.id]}function D(x){for(const C in i){const z=i[C];if(z[x.id]===void 0)continue;const W=z[x.id];for(const R in W)h(W[R].object),delete W[R];delete z[x.id]}}function w(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Km(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,i,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*f[v];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Ce&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const w=D===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==_n&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==mn&&!w)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:A,maxSamples:S}}function Zm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new di,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const b=r?0:i,M=b*4;let y=p.clippingState||null;c.value=y,y=h(m,f,M,u);for(let A=0;A!==M;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=u+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=u;M!==v;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function $m(n){let t=new WeakMap;function e(o,a){return a===Rr?o.mapping=ns:a===Bo&&(o.mapping=is),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rr||a===Bo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new uu(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Yi=4,$c=[.125,.215,.35,.446,.526,.582],mi=20,_o=new Za,Qc=new Wt;let vo=null,xo=0,Mo=0,yo=!1;const ui=(1+Math.sqrt(5))/2,Wi=1/ui,tl=[new O(-ui,Wi,0),new O(ui,Wi,0),new O(-Wi,0,ui),new O(Wi,0,ui),new O(0,ui,-Wi),new O(0,ui,Wi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Qm=new O;class va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=Qm}=r;vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo,xo,Mo),this._renderer.xr.enabled=yo,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:wi,format:Ce,colorSpace:yi,depthBuffer:!1},s=el(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(r)),this._blurMaterial=e0(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,i,s,r){const c=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Qc),d.toneMapping=qn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const v=new Dn({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new te(new Qn,v);let p=!1;const b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(Qc),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));const A=this._cubeSize;ur(s,y*A,M>2?A:0,A,A),d.setRenderTarget(s),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ns||t.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;ur(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,_o)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tl[(s-r-1)%tl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new te(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*mi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):mi;g>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mi}`);const p=[];let b=0;for(let D=0;D<mi;++D){const w=D/v,_=Math.exp(-w*w/2);p.push(_),D===0?b+=_:D<g&&(b+=2*_)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-i;const y=this._sizeLods[s],A=3*y*(s>M-Yi?s-M+Yi:0),S=4*(this._cubeSize-y);ur(e,A,S,3*y,2*y),c.setRenderTarget(e),c.render(d,_o)}}function t0(n){const t=[],e=[],i=[];let s=n;const r=n-Yi+1+$c.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Yi?c=$c[o-n+Yi-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*u),M=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let S=0;S<u;S++){const D=S%3*2/3-1,w=S>2?0:-1,_=[D,w,0,D+2/3,w,0,D+2/3,w+1,0,D,w,0,D+2/3,w+1,0,D,w+1,0];b.set(_,v*m*S),M.set(f,g*m*S);const x=[S,S,S,S,S,S];y.set(x,p*m*S)}const A=new me;A.setAttribute("position",new Fe(b,v)),A.setAttribute("uv",new Fe(M,g)),A.setAttribute("faceIndex",new Fe(y,p)),t.push(A),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function el(n,t,e){const i=new $n(n,t,e);return i.texture.mapping=Ur,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ur(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function e0(n,t,e){const i=new Float32Array(mi),s=new O(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$a(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function nl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function il(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function $a(){return`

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
	`}function n0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rr||c===Bo,h=c===ns||c===is;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new va(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new va(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function i0(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ji("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function s0(n,t,e,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,m=d.attributes.position;let v=0;if(u!==null){const b=u.array;v=u.version;for(let M=0,y=b.length;M<y;M+=3){const A=b[M+0],S=b[M+1],D=b[M+2];f.push(A,S,S,D,D,A)}}else if(m!==void 0){const b=m.array;v=m.version;for(let M=0,y=b.length/3-1;M<y;M+=3){const A=M+0,S=M+1,D=M+2;f.push(A,S,S,D,D,A)}}else return;const g=new(ql(f)?$l:Zl)(f,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function r0(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function l(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(f,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=u[b]*v[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function o0(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a0(n,t,e){const i=new WeakMap,s=new re;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let _=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const S=new Float32Array(y*A*4*d),D=new Yl(S,y,A,d);D.type=mn,D.needsUpdate=!0;const w=M*4;for(let x=0;x<d;x++){const C=g[x],z=p[x],W=b[x],R=y*A*4*x;for(let P=0;P<C.count;P++){const k=P*w;u===!0&&(s.fromBufferAttribute(C,P),S[R+k+0]=s.x,S[R+k+1]=s.y,S[R+k+2]=s.z,S[R+k+3]=0),m===!0&&(s.fromBufferAttribute(z,P),S[R+k+4]=s.x,S[R+k+5]=s.y,S[R+k+6]=s.z,S[R+k+7]=0),v===!0&&(s.fromBufferAttribute(W,P),S[R+k+8]=s.x,S[R+k+9]=s.y,S[R+k+10]=s.z,S[R+k+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new ht(y,A)},i.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function c0(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const mh=new Pe,sl=new nh(1,1),gh=new Yl,_h=new jd,vh=new eh,rl=[],ol=[],al=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rl[s];if(r===void 0&&(r=new Float32Array(s),rl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Te(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ae(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fr(n,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function h0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2fv(this.addr,t),Ae(e,t)}}function d0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;n.uniform3fv(this.addr,t),Ae(e,t)}}function u0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4fv(this.addr,t),Ae(e,t)}}function f0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;ll.set(i),n.uniformMatrix2fv(this.addr,!1,ll),Ae(e,i)}}function p0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;cl.set(i),n.uniformMatrix3fv(this.addr,!1,cl),Ae(e,i)}}function m0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;al.set(i),n.uniformMatrix4fv(this.addr,!1,al),Ae(e,i)}}function g0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function _0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2iv(this.addr,t),Ae(e,t)}}function v0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3iv(this.addr,t),Ae(e,t)}}function x0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4iv(this.addr,t),Ae(e,t)}}function M0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;n.uniform2uiv(this.addr,t),Ae(e,t)}}function b0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;n.uniform3uiv(this.addr,t),Ae(e,t)}}function w0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;n.uniform4uiv(this.addr,t),Ae(e,t)}}function S0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sl.compareFunction=Xl,r=sl):r=mh,e.setTexture2D(t||r,s)}function E0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_h,s)}function T0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vh,s)}function A0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gh,s)}function R0(n){switch(n){case 5126:return l0;case 35664:return h0;case 35665:return d0;case 35666:return u0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return M0;case 36294:return y0;case 36295:return b0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function C0(n,t){n.uniform1fv(this.addr,t)}function P0(n,t){const e=ls(t,this.size,2);n.uniform2fv(this.addr,e)}function L0(n,t){const e=ls(t,this.size,3);n.uniform3fv(this.addr,e)}function I0(n,t){const e=ls(t,this.size,4);n.uniform4fv(this.addr,e)}function D0(n,t){const e=ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U0(n,t){const e=ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N0(n,t){const e=ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k0(n,t){n.uniform1iv(this.addr,t)}function O0(n,t){n.uniform2iv(this.addr,t)}function F0(n,t){n.uniform3iv(this.addr,t)}function G0(n,t){n.uniform4iv(this.addr,t)}function B0(n,t){n.uniform1uiv(this.addr,t)}function z0(n,t){n.uniform2uiv(this.addr,t)}function V0(n,t){n.uniform3uiv(this.addr,t)}function H0(n,t){n.uniform4uiv(this.addr,t)}function W0(n,t,e){const i=this.cache,s=t.length,r=Fr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mh,r[o])}function j0(n,t,e){const i=this.cache,s=t.length,r=Fr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_h,r[o])}function X0(n,t,e){const i=this.cache,s=t.length,r=Fr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vh,r[o])}function q0(n,t,e){const i=this.cache,s=t.length,r=Fr(e,s);Te(i,r)||(n.uniform1iv(this.addr,r),Ae(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gh,r[o])}function Y0(n){switch(n){case 5126:return C0;case 35664:return P0;case 35665:return L0;case 35666:return I0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return k0;case 35667:case 35671:return O0;case 35668:case 35672:return F0;case 35669:case 35673:return G0;case 5125:return B0;case 36294:return z0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}class K0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R0(e.type)}}class J0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}}class Z0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function hl(n,t){n.seq.push(t),n.map[t.id]=t}function $0(n,t,e){const i=n.name,s=i.length;for(bo.lastIndex=0;;){const r=bo.exec(i),o=bo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hl(e,l===void 0?new K0(a,n,t):new J0(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Z0(a),hl(e,d)),e=d}}}class Tr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$0(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function dl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Q0=37297;let t1=0;function e1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const ul=new Kt;function n1(n){ie._getMatrix(ul,ie.workingColorSpace,n);const t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Cr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e1(n.getShaderSource(t),a)}else return r}function i1(n,t){const e=n1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s1(n,t){let e;switch(t){case od:e="Linear";break;case ad:e="Reinhard";break;case cd:e="Cineon";break;case Ea:e="ACESFilmic";break;case hd:e="AgX";break;case dd:e="Neutral";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fr=new O;function r1(){ie.getLuminanceCoefficients(fr);const n=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function a1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ys(n){return n!==""}function pl(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function xa(n){return n.replace(l1,d1)}const h1=new Map;function d1(n,t){let e=Jt[t];if(e===void 0){const i=h1.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xa(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(n){return n.replace(u1,f1)}function f1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _l(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function p1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function m1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case Ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===is&&(t="ENVMAP_MODE_REFRACTION"),t}function _1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sa:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function v1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function x1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=p1(e),l=m1(e),h=g1(e),d=_1(e),f=v1(e),u=o1(e),m=a1(r),v=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(g=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[_l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==qn?s1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,i1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=xa(o),o=pl(o,e),o=ml(o,e),a=xa(a),a=pl(a,e),a=ml(a,e),o=gl(o),a=gl(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=b+g+o,y=b+p+a,A=dl(s,s.VERTEX_SHADER,M),S=dl(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(C){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(S)||"",P=z.trim(),k=W.trim(),I=R.trim();let F=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,A,S);else{const Q=fl(s,A,"vertex"),et=fl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Q+`
`+et)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(k===""||I==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:P,vertexShader:{log:k,prefix:g},fragmentShader:{log:I,prefix:p}})}s.deleteShader(A),s.deleteShader(S),w=new Tr(s,v),_=c1(s,v)}let w;this.getUniforms=function(){return w===void 0&&D(this),w};let _;this.getAttributes=function(){return _===void 0&&D(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Q0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}let M1=0;class y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new b1(t),e.set(t,i)),i}}class b1{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}}function w1(n,t,e,i,s,r,o){const a=new Kl,c=new y1,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,C,z,W){const R=z.fog,P=W.geometry,k=_.isMeshStandardMaterial?z.environment:null,I=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),F=I&&I.mapping===Ur?I.image.height:null,K=m[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=Q!==void 0?Q.length:0;let L=0;P.morphAttributes.position!==void 0&&(L=1),P.morphAttributes.normal!==void 0&&(L=2),P.morphAttributes.color!==void 0&&(L=3);let V,it,N,j;if(K){const se=pn[K];V=se.vertexShader,it=se.fragmentShader}else V=_.vertexShader,it=_.fragmentShader,c.update(_),N=c.getVertexShaderID(_),j=c.getFragmentShaderID(_);const J=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),vt=W.isInstancedMesh===!0,Rt=W.isBatchedMesh===!0,ee=!!_.map,kt=!!_.matcap,G=!!I,at=!!_.aoMap,st=!!_.lightMap,lt=!!_.bumpMap,rt=!!_.normalMap,Mt=!!_.displacementMap,dt=!!_.emissiveMap,yt=!!_.metalnessMap,jt=!!_.roughnessMap,Ht=_.anisotropy>0,U=_.clearcoat>0,E=_.dispersion>0,Y=_.iridescence>0,tt=_.sheen>0,ct=_.transmission>0,nt=Ht&&!!_.anisotropyMap,Ut=U&&!!_.clearcoatMap,_t=U&&!!_.clearcoatNormalMap,Lt=U&&!!_.clearcoatRoughnessMap,It=Y&&!!_.iridescenceMap,ut=Y&&!!_.iridescenceThicknessMap,Tt=tt&&!!_.sheenColorMap,Bt=tt&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,St=!!_.specularColorMap,Yt=!!_.specularIntensityMap,H=ct&&!!_.transmissionMap,mt=ct&&!!_.thicknessMap,bt=!!_.gradientMap,Ct=!!_.alphaMap,ft=_.alphaTest>0,ot=!!_.alphaHash,Dt=!!_.extensions;let Xt=qn;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const ue={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:it,defines:_.defines,customVertexShaderID:N,customFragmentShaderID:j,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Rt,batchingColor:Rt&&W._colorsTexture!==null,instancing:vt,instancingColor:vt&&W.instanceColor!==null,instancingMorph:vt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:yi,alphaToCoverage:!!_.alphaToCoverage,map:ee,matcap:kt,envMap:G,envMapMode:G&&I.mapping,envMapCubeUVHeight:F,aoMap:at,lightMap:st,bumpMap:lt,normalMap:rt,displacementMap:f&&Mt,emissiveMap:dt,normalMapObjectSpace:rt&&_.normalMapType===pd,normalMapTangentSpace:rt&&_.normalMapType===Ua,metalnessMap:yt,roughnessMap:jt,anisotropy:Ht,anisotropyMap:nt,clearcoat:U,clearcoatMap:Ut,clearcoatNormalMap:_t,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:Y,iridescenceMap:It,iridescenceThicknessMap:ut,sheen:tt,sheenColorMap:Tt,sheenRoughnessMap:Bt,specularMap:Nt,specularColorMap:St,specularIntensityMap:Yt,transmission:ct,transmissionMap:H,thicknessMap:mt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ft,alphaHash:ot,combine:_.combine,mapUv:ee&&v(_.map.channel),aoMapUv:at&&v(_.aoMap.channel),lightMapUv:st&&v(_.lightMap.channel),bumpMapUv:lt&&v(_.bumpMap.channel),normalMapUv:rt&&v(_.normalMap.channel),displacementMapUv:Mt&&v(_.displacementMap.channel),emissiveMapUv:dt&&v(_.emissiveMap.channel),metalnessMapUv:yt&&v(_.metalnessMap.channel),roughnessMapUv:jt&&v(_.roughnessMap.channel),anisotropyMapUv:nt&&v(_.anisotropyMap.channel),clearcoatMapUv:Ut&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(_.sheenRoughnessMap.channel),specularMapUv:Nt&&v(_.specularMap.channel),specularColorMapUv:St&&v(_.specularColorMap.channel),specularIntensityMapUv:Yt&&v(_.specularIntensityMap.channel),transmissionMapUv:H&&v(_.transmissionMap.channel),thicknessMapUv:mt&&v(_.thicknessMap.channel),alphaMapUv:Ct&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(rt||Ht),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!P.attributes.uv&&(ee||Ct),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:W.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:L,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:ee&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:dt&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fe,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function p(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)x.push(C),x.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(b(x,_),M(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){const x=m[_.type];let C;if(x){const z=pn[x];C=cu.clone(z.uniforms)}else C=_.uniforms;return C}function A(_,x){let C;for(let z=0,W=h.length;z<W;z++){const R=h[z];if(R.cacheKey===x){C=R,++C.usedTimes;break}}return C===void 0&&(C=new x1(n,x,_,r),h.push(C)),C}function S(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function D(_){c.remove(_)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:D,programs:h,dispose:w}}function S1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function E1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function vl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,m,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,f,u,m,v,g){const p=o(d,f,u,m,v,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,m,v,g){const p=o(d,f,u,m,v,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||E1),i.length>1&&i.sort(f||vl),s.length>1&&s.sort(f||vl)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new xl,n.set(i,[o])):s>=r.length?(o=new xl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function A1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Wt};break;case"SpotLight":e={position:new O,direction:new O,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function R1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let C1=0;function P1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function L1(n){const t=new A1,e=R1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);const s=new O,r=new oe,o=new oe;function a(l){let h=0,d=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,b=0,M=0,y=0,A=0,S=0,D=0;l.sort(P1);for(let _=0,x=l.length;_<x;_++){const C=l[_],z=C.color,W=C.intensity,R=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*W,d+=z.g*W,f+=z.b*W;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],W);D++}else if(C.isDirectionalLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const I=C.shadow,F=e.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=C.shadow.matrix,b++}i.directional[u]=k,u++}else if(C.isSpotLight){const k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(z).multiplyScalar(W),k.distance=R,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[v]=k;const I=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,I.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=I.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=P,y++}v++}else if(C.isRectAreaLight){const k=t.get(C);k.color.copy(z).multiplyScalar(W),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=k,g++}else if(C.isPointLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const I=C.shadow,F=e.get(C);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=k,m++}else if(C.isHemisphereLight){const k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(W),k.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[p]=k,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==u||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==b||w.numPointShadows!==M||w.numSpotShadows!==y||w.numSpotMaps!==A||w.numLightProbes!==D)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=D,w.directionalLength=u,w.pointLength=m,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=b,w.numPointShadows=M,w.numSpotShadows=y,w.numSpotMaps=A,w.numLightProbes=D,i.version=C1++)}function c(l,h){let d=0,f=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const M=l[p];if(M.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isSpotLight){const y=i.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:i}}function Ml(n){const t=new L1(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ml(n),t.set(s,[a])):r>=o.length?(a=new Ml(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`;function N1(n,t,e){let i=new Ba;const s=new ht,r=new ht,o=new re,a=new uh({depthPacking:jl}),c=new $u,l={},h=e.maxTextureSize,d={[Kn]:He,[He]:Kn,[fe]:fe},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:D1,fragmentShader:U1}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new me;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new te(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(S,D,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const _=n.getRenderTarget(),x=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Xn),z.buffers.depth.getReversed()?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const W=p!==Rn&&this.type===Rn,R=p===Rn&&this.type!==Rn;for(let P=0,k=S.length;P<k;P++){const I=S[P],F=I.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||W===!0||R===!0){const et=this.type!==Rn?{minFilter:Je,magFilter:Je}:{};F.map!==null&&F.map.dispose(),F.map=new $n(s.x,s.y,et),F.map.texture.name=I.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const Q=F.getViewportCount();for(let et=0;et<Q;et++){const L=F.getViewport(et);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),z.viewport(o),F.updateMatrices(I,et),i=F.getFrustum(),y(D,w,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===Rn&&b(F,w),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(_,x,C)};function b(S,D){const w=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $n(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(D,null,w,f,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(D,null,w,u,v,null)}function M(S,D,w,_){let x=null;const C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)x=C;else if(x=w.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const z=x.uuid,W=D.uuid;let R=l[z];R===void 0&&(R={},l[z]=R);let P=R[W];P===void 0&&(P=x.clone(),R[W]=P,D.addEventListener("dispose",A)),x=P}if(x.visible=D.visible,x.wireframe=D.wireframe,_===Rn?x.side=D.shadowSide!==null?D.shadowSide:D.side:x.side=D.shadowSide!==null?D.shadowSide:d[D.side],x.alphaMap=D.alphaMap,x.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,x.map=D.map,x.clipShadows=D.clipShadows,x.clippingPlanes=D.clippingPlanes,x.clipIntersection=D.clipIntersection,x.displacementMap=D.displacementMap,x.displacementScale=D.displacementScale,x.displacementBias=D.displacementBias,x.wireframeLinewidth=D.wireframeLinewidth,x.linewidth=D.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=n.properties.get(x);z.light=w}return x}function y(S,D,w,_,x){if(S.visible===!1)return;if(S.layers.test(D.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Rn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const W=t.update(S),R=S.material;if(Array.isArray(R)){const P=W.groups;for(let k=0,I=P.length;k<I;k++){const F=P[k],K=R[F.materialIndex];if(K&&K.visible){const Q=M(S,K,_,x);S.onBeforeShadow(n,S,D,w,W,Q,F),n.renderBufferDirect(w,null,W,Q,S,F),S.onAfterShadow(n,S,D,w,W,Q,F)}}}else if(R.visible){const P=M(S,R,_,x);S.onBeforeShadow(n,S,D,w,W,P,null),n.renderBufferDirect(w,null,W,P,S,null),S.onAfterShadow(n,S,D,w,W,P,null)}}const z=S.children;for(let W=0,R=z.length;W<R;W++)y(z[W],D,w,_,x)}function A(S){S.target.removeEventListener("dispose",A);for(const w in l){const _=l[w],x=S.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const k1={[Do]:Uo,[No]:Fo,[ko]:Go,[es]:Oo,[Uo]:Do,[Fo]:No,[Go]:ko,[Oo]:es};function O1(n,t){function e(){let H=!1;const mt=new re;let bt=null;const Ct=new re(0,0,0,0);return{setMask:function(ft){bt!==ft&&!H&&(n.colorMask(ft,ft,ft,ft),bt=ft)},setLocked:function(ft){H=ft},setClear:function(ft,ot,Dt,Xt,ue){ue===!0&&(ft*=Xt,ot*=Xt,Dt*=Xt),mt.set(ft,ot,Dt,Xt),Ct.equals(mt)===!1&&(n.clearColor(ft,ot,Dt,Xt),Ct.copy(mt))},reset:function(){H=!1,bt=null,Ct.set(-1,0,0,0)}}}function i(){let H=!1,mt=!1,bt=null,Ct=null,ft=null;return{setReversed:function(ot){if(mt!==ot){const Dt=t.get("EXT_clip_control");ot?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;const Xt=ft;ft=null,this.setClear(Xt)}},getReversed:function(){return mt},setTest:function(ot){ot?J(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(ot){bt!==ot&&!H&&(n.depthMask(ot),bt=ot)},setFunc:function(ot){if(mt&&(ot=k1[ot]),Ct!==ot){switch(ot){case Do:n.depthFunc(n.NEVER);break;case Uo:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case ko:n.depthFunc(n.EQUAL);break;case Oo:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case Go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=ot}},setLocked:function(ot){H=ot},setClear:function(ot){ft!==ot&&(mt&&(ot=1-ot),n.clearDepth(ot),ft=ot)},reset:function(){H=!1,bt=null,Ct=null,ft=null,mt=!1}}}function s(){let H=!1,mt=null,bt=null,Ct=null,ft=null,ot=null,Dt=null,Xt=null,ue=null;return{setTest:function(se){H||(se?J(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(se){mt!==se&&!H&&(n.stencilMask(se),mt=se)},setFunc:function(se,yn,un){(bt!==se||Ct!==yn||ft!==un)&&(n.stencilFunc(se,yn,un),bt=se,Ct=yn,ft=un)},setOp:function(se,yn,un){(ot!==se||Dt!==yn||Xt!==un)&&(n.stencilOp(se,yn,un),ot=se,Dt=yn,Xt=un)},setLocked:function(se){H=se},setClear:function(se){ue!==se&&(n.clearStencil(se),ue=se)},reset:function(){H=!1,mt=null,bt=null,Ct=null,ft=null,ot=null,Dt=null,Xt=null,ue=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,b=null,M=null,y=null,A=null,S=null,D=new Wt(0,0,0),w=0,_=!1,x=null,C=null,z=null,W=null,R=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,I=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=I>=2);let K=null,Q={};const et=n.getParameter(n.SCISSOR_BOX),L=n.getParameter(n.VIEWPORT),V=new re().fromArray(et),it=new re().fromArray(L);function N(H,mt,bt,Ct){const ft=new Uint8Array(4),ot=n.createTexture();n.bindTexture(H,ot),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<bt;Dt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(mt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ot}const j={};j[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(es),lt(!1),rt(lc),J(n.CULL_FACE),at(Xn);function J(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function gt(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function vt(H,mt){return d[H]!==mt?(n.bindFramebuffer(H,mt),d[H]=mt,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=mt),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Rt(H,mt){let bt=u,Ct=!1;if(H){bt=f.get(mt),bt===void 0&&(bt=[],f.set(mt,bt));const ft=H.textures;if(bt.length!==ft.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Dt=ft.length;ot<Dt;ot++)bt[ot]=n.COLOR_ATTACHMENT0+ot;bt.length=ft.length,Ct=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(bt)}function ee(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const kt={[pi]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[Vh]:n.FUNC_REVERSE_SUBTRACT};kt[Hh]=n.MIN,kt[Wh]=n.MAX;const G={[jh]:n.ZERO,[Xh]:n.ONE,[qh]:n.SRC_COLOR,[Lo]:n.SRC_ALPHA,[Qh]:n.SRC_ALPHA_SATURATE,[Zh]:n.DST_COLOR,[Kh]:n.DST_ALPHA,[Yh]:n.ONE_MINUS_SRC_COLOR,[Io]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Jh]:n.ONE_MINUS_DST_ALPHA,[td]:n.CONSTANT_COLOR,[ed]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function at(H,mt,bt,Ct,ft,ot,Dt,Xt,ue,se){if(H===Xn){v===!0&&(gt(n.BLEND),v=!1);return}if(v===!1&&(J(n.BLEND),v=!0),H!==Bh){if(H!==g||se!==_){if((p!==pi||y!==pi)&&(n.blendEquation(n.FUNC_ADD),p=pi,y=pi),se)switch(H){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFunc(n.ONE,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,M=null,A=null,S=null,D.set(0,0,0),w=0,g=H,_=se}return}ft=ft||mt,ot=ot||bt,Dt=Dt||Ct,(mt!==p||ft!==y)&&(n.blendEquationSeparate(kt[mt],kt[ft]),p=mt,y=ft),(bt!==b||Ct!==M||ot!==A||Dt!==S)&&(n.blendFuncSeparate(G[bt],G[Ct],G[ot],G[Dt]),b=bt,M=Ct,A=ot,S=Dt),(Xt.equals(D)===!1||ue!==w)&&(n.blendColor(Xt.r,Xt.g,Xt.b,ue),D.copy(Xt),w=ue),g=H,_=!1}function st(H,mt){H.side===fe?gt(n.CULL_FACE):J(n.CULL_FACE);let bt=H.side===He;mt&&(bt=!bt),lt(bt),H.blending===Ki&&H.transparent===!1?at(Xn):at(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ct=H.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),dt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){x!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),x=H)}function rt(H){H!==Fh?(J(n.CULL_FACE),H!==C&&(H===lc?n.cullFace(n.BACK):H===Gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),C=H}function Mt(H){H!==z&&(k&&n.lineWidth(H),z=H)}function dt(H,mt,bt){H?(J(n.POLYGON_OFFSET_FILL),(W!==mt||R!==bt)&&(n.polygonOffset(mt,bt),W=mt,R=bt)):gt(n.POLYGON_OFFSET_FILL)}function yt(H){H?J(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function jt(H){H===void 0&&(H=n.TEXTURE0+P-1),K!==H&&(n.activeTexture(H),K=H)}function Ht(H,mt,bt){bt===void 0&&(K===null?bt=n.TEXTURE0+P-1:bt=K);let Ct=Q[bt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Q[bt]=Ct),(Ct.type!==H||Ct.texture!==mt)&&(K!==bt&&(n.activeTexture(bt),K=bt),n.bindTexture(H,mt||j[H]),Ct.type=H,Ct.texture=mt)}function U(){const H=Q[K];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(H){V.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),V.copy(H))}function Bt(H){it.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),it.copy(H))}function Nt(H,mt){let bt=l.get(mt);bt===void 0&&(bt=new WeakMap,l.set(mt,bt));let Ct=bt.get(H);Ct===void 0&&(Ct=n.getUniformBlockIndex(mt,H.name),bt.set(H,Ct))}function St(H,mt){const Ct=l.get(mt).get(H);c.get(mt)!==Ct&&(n.uniformBlockBinding(mt,Ct,H.__bindingPointIndex),c.set(mt,Ct))}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,Q={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,b=null,M=null,y=null,A=null,S=null,D=new Wt(0,0,0),w=0,_=!1,x=null,C=null,z=null,W=null,R=null,V.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:gt,bindFramebuffer:vt,drawBuffers:Rt,useProgram:ee,setBlending:at,setMaterial:st,setFlipSided:lt,setCullFace:rt,setLineWidth:Mt,setPolygonOffset:dt,setScissorTest:yt,activeTexture:jt,bindTexture:Ht,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:It,texImage3D:ut,updateUBOMapping:Nt,uniformBlockBinding:St,texStorage2D:_t,texStorage3D:Lt,texSubImage2D:tt,texSubImage3D:ct,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ut,scissor:Tt,viewport:Bt,reset:Yt}}function F1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,E){return u?new OffscreenCanvas(U,E):Ls("canvas")}function v(U,E,Y){let tt=1;const ct=Ht(U);if((ct.width>Y||ct.height>Y)&&(tt=Y/Math.max(ct.width,ct.height)),tt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const nt=Math.floor(tt*ct.width),Ut=Math.floor(tt*ct.height);d===void 0&&(d=m(nt,Ut));const _t=E?m(nt,Ut):d;return _t.width=nt,_t.height=Ut,_t.getContext("2d").drawImage(U,0,0,nt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Ut+")."),_t}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,E,Y,tt,ct=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let nt=E;if(E===n.RED&&(Y===n.FLOAT&&(nt=n.R32F),Y===n.HALF_FLOAT&&(nt=n.R16F),Y===n.UNSIGNED_BYTE&&(nt=n.R8)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.R8UI),Y===n.UNSIGNED_SHORT&&(nt=n.R16UI),Y===n.UNSIGNED_INT&&(nt=n.R32UI),Y===n.BYTE&&(nt=n.R8I),Y===n.SHORT&&(nt=n.R16I),Y===n.INT&&(nt=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(nt=n.RG32F),Y===n.HALF_FLOAT&&(nt=n.RG16F),Y===n.UNSIGNED_BYTE&&(nt=n.RG8)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RG16UI),Y===n.UNSIGNED_INT&&(nt=n.RG32UI),Y===n.BYTE&&(nt=n.RG8I),Y===n.SHORT&&(nt=n.RG16I),Y===n.INT&&(nt=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),Y===n.UNSIGNED_INT&&(nt=n.RGB32UI),Y===n.BYTE&&(nt=n.RGB8I),Y===n.SHORT&&(nt=n.RGB16I),Y===n.INT&&(nt=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(nt=n.RGBA32UI),Y===n.BYTE&&(nt=n.RGBA8I),Y===n.SHORT&&(nt=n.RGBA16I),Y===n.INT&&(nt=n.RGBA32I)),E===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),E===n.RGBA){const Ut=ct?Cr:ie.getTransfer(tt);Y===n.FLOAT&&(nt=n.RGBA32F),Y===n.HALF_FLOAT&&(nt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(nt=Ut===ce?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(U,E){let Y;return U?E===null||E===Mi||E===Rs?Y=n.DEPTH24_STENCIL8:E===mn?Y=n.DEPTH32F_STENCIL8:E===As&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mi||E===Rs?Y=n.DEPTH_COMPONENT24:E===mn?Y=n.DEPTH_COMPONENT32F:E===As&&(Y=n.DEPTH_COMPONENT16),Y}function A(U,E){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Je&&U.minFilter!==Ve?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function S(U){const E=U.target;E.removeEventListener("dispose",S),w(E),E.isVideoTexture&&h.delete(E)}function D(U){const E=U.target;E.removeEventListener("dispose",D),x(E)}function w(U){const E=i.get(U);if(E.__webglInit===void 0)return;const Y=U.source,tt=f.get(Y);if(tt){const ct=tt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&_(U),Object.keys(tt).length===0&&f.delete(Y)}i.remove(U)}function _(U){const E=i.get(U);n.deleteTexture(E.__webglTexture);const Y=U.source,tt=f.get(Y);delete tt[E.__cacheKey],o.memory.textures--}function x(U){const E=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let ct=0;ct<E.__webglFramebuffer[tt].length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[tt][ct]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=U.textures;for(let tt=0,ct=Y.length;tt<ct;tt++){const nt=i.get(Y[tt]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(Y[tt])}i.remove(U)}let C=0;function z(){C=0}function W(){const U=C;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),C+=1,U}function R(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function P(U,E){const Y=i.get(U);if(U.isVideoTexture&&yt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){const tt=U.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,U,E);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function k(U,E){const Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){j(Y,U,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function I(U,E){const Y=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){j(Y,U,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function F(U,E){const Y=i.get(U);if(U.version>0&&Y.__version!==U.version){J(Y,U,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}const K={[Nn]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},Q={[Je]:n.NEAREST,[ud]:n.NEAREST_MIPMAP_NEAREST,[Gs]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[zr]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},et={[md]:n.NEVER,[yd]:n.ALWAYS,[gd]:n.LESS,[Xl]:n.LEQUAL,[_d]:n.EQUAL,[Md]:n.GEQUAL,[vd]:n.GREATER,[xd]:n.NOTEQUAL};function L(U,E){if(E.type===mn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ve||E.magFilter===zr||E.magFilter===Gs||E.magFilter===_i||E.minFilter===Ve||E.minFilter===zr||E.minFilter===Gs||E.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,K[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,K[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,K[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Q[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,et[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Je||E.minFilter!==Gs&&E.minFilter!==_i||E.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function V(U,E){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",S));const tt=E.source;let ct=f.get(tt);ct===void 0&&(ct={},f.set(tt,ct));const nt=R(E);if(nt!==U.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[nt].usedTimes++;const Ut=ct[U.__cacheKey];Ut!==void 0&&(ct[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&_(E)),U.__cacheKey=nt,U.__webglTexture=ct[nt].texture}return Y}function it(U,E,Y){return Math.floor(Math.floor(U/Y)/E)}function N(U,E,Y,tt){const nt=U.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,tt,E.data);else{nt.sort((ut,Tt)=>ut.start-Tt.start);let Ut=0;for(let ut=1;ut<nt.length;ut++){const Tt=nt[Ut],Bt=nt[ut],Nt=Tt.start+Tt.count,St=it(Bt.start,E.width,4),Yt=it(Tt.start,E.width,4);Bt.start<=Nt+1&&St===Yt&&it(Bt.start+Bt.count-1,E.width,4)===St?Tt.count=Math.max(Tt.count,Bt.start+Bt.count-Tt.start):(++Ut,nt[Ut]=Bt)}nt.length=Ut+1;const _t=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ut=0,Tt=nt.length;ut<Tt;ut++){const Bt=nt[ut],Nt=Math.floor(Bt.start/4),St=Math.ceil(Bt.count/4),Yt=Nt%E.width,H=Math.floor(Nt/E.width),mt=St,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,Yt,H,mt,bt,Y,tt,E.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function j(U,E,Y){let tt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=n.TEXTURE_3D);const ct=V(U,E),nt=E.source;e.bindTexture(tt,U.__webglTexture,n.TEXTURE0+Y);const Ut=i.get(nt);if(nt.version!==Ut.__version||ct===!0){e.activeTexture(n.TEXTURE0+Y);const _t=ie.getPrimaries(ie.workingColorSpace),Lt=E.colorSpace===Wn?null:ie.getPrimaries(E.colorSpace),It=E.colorSpace===Wn||_t===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let ut=v(E.image,!1,s.maxTextureSize);ut=jt(E,ut);const Tt=r.convert(E.format,E.colorSpace),Bt=r.convert(E.type);let Nt=M(E.internalFormat,Tt,Bt,E.colorSpace,E.isVideoTexture);L(tt,E);let St;const Yt=E.mipmaps,H=E.isVideoTexture!==!0,mt=Ut.__version===void 0||ct===!0,bt=nt.dataReady,Ct=A(E,ut);if(E.isDepthTexture)Nt=y(E.format===Ps,E.type),mt&&(H?e.texStorage2D(n.TEXTURE_2D,1,Nt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Nt,ut.width,ut.height,0,Tt,Bt,null));else if(E.isDataTexture)if(Yt.length>0){H&&mt&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let ft=0,ot=Yt.length;ft<ot;ft++)St=Yt[ft],H?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,St.width,St.height,Tt,Bt,St.data):e.texImage2D(n.TEXTURE_2D,ft,Nt,St.width,St.height,0,Tt,Bt,St.data);E.generateMipmaps=!1}else H?(mt&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ut.width,ut.height),bt&&N(E,ut,Tt,Bt)):e.texImage2D(n.TEXTURE_2D,0,Nt,ut.width,ut.height,0,Tt,Bt,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Nt,Yt[0].width,Yt[0].height,ut.depth);for(let ft=0,ot=Yt.length;ft<ot;ft++)if(St=Yt[ft],E.format!==Ce)if(Tt!==null)if(H){if(bt)if(E.layerUpdates.size>0){const Dt=Zc(St.width,St.height,E.format,E.type);for(const Xt of E.layerUpdates){const ue=St.data.subarray(Xt*Dt/St.data.BYTES_PER_ELEMENT,(Xt+1)*Dt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Xt,St.width,St.height,1,Tt,ue)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,ut.depth,Tt,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Nt,St.width,St.height,ut.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,ut.depth,Tt,Bt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Nt,St.width,St.height,ut.depth,0,Tt,Bt,St.data)}else{H&&mt&&e.texStorage2D(n.TEXTURE_2D,Ct,Nt,Yt[0].width,Yt[0].height);for(let ft=0,ot=Yt.length;ft<ot;ft++)St=Yt[ft],E.format!==Ce?Tt!==null?H?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,St.width,St.height,Tt,St.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Nt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,St.width,St.height,Tt,Bt,St.data):e.texImage2D(n.TEXTURE_2D,ft,Nt,St.width,St.height,0,Tt,Bt,St.data)}else if(E.isDataArrayTexture)if(H){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Nt,ut.width,ut.height,ut.depth),bt)if(E.layerUpdates.size>0){const ft=Zc(ut.width,ut.height,E.format,E.type);for(const ot of E.layerUpdates){const Dt=ut.data.subarray(ot*ft/ut.data.BYTES_PER_ELEMENT,(ot+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ut.width,ut.height,1,Tt,Bt,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Bt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,ut.width,ut.height,ut.depth,0,Tt,Bt,ut.data);else if(E.isData3DTexture)H?(mt&&e.texStorage3D(n.TEXTURE_3D,Ct,Nt,ut.width,ut.height,ut.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Bt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,ut.width,ut.height,ut.depth,0,Tt,Bt,ut.data);else if(E.isFramebufferTexture){if(mt)if(H)e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ut.width,ut.height);else{let ft=ut.width,ot=ut.height;for(let Dt=0;Dt<Ct;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Nt,ft,ot,0,Tt,Bt,null),ft>>=1,ot>>=1}}else if(Yt.length>0){if(H&&mt){const ft=Ht(Yt[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ft.width,ft.height)}for(let ft=0,ot=Yt.length;ft<ot;ft++)St=Yt[ft],H?bt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Tt,Bt,St):e.texImage2D(n.TEXTURE_2D,ft,Nt,Tt,Bt,St);E.generateMipmaps=!1}else if(H){if(mt){const ft=Ht(ut);e.texStorage2D(n.TEXTURE_2D,Ct,Nt,ft.width,ft.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Bt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Nt,Tt,Bt,ut);g(E)&&p(tt),Ut.__version=nt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function J(U,E,Y){if(E.image.length!==6)return;const tt=V(U,E),ct=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Y);const nt=i.get(ct);if(ct.version!==nt.__version||tt===!0){e.activeTexture(n.TEXTURE0+Y);const Ut=ie.getPrimaries(ie.workingColorSpace),_t=E.colorSpace===Wn?null:ie.getPrimaries(E.colorSpace),Lt=E.colorSpace===Wn||Ut===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const It=E.isCompressedTexture||E.image[0].isCompressedTexture,ut=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!It&&!ut?Tt[ot]=v(E.image[ot],!0,s.maxCubemapSize):Tt[ot]=ut?E.image[ot].image:E.image[ot],Tt[ot]=jt(E,Tt[ot]);const Bt=Tt[0],Nt=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Yt=M(E.internalFormat,Nt,St,E.colorSpace),H=E.isVideoTexture!==!0,mt=nt.__version===void 0||tt===!0,bt=ct.dataReady;let Ct=A(E,Bt);L(n.TEXTURE_CUBE_MAP,E);let ft;if(It){H&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Yt,Bt.width,Bt.height);for(let ot=0;ot<6;ot++){ft=Tt[ot].mipmaps;for(let Dt=0;Dt<ft.length;Dt++){const Xt=ft[Dt];E.format!==Ce?Nt!==null?H?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Xt.width,Xt.height,Nt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,Yt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,0,0,Xt.width,Xt.height,Nt,St,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt,Yt,Xt.width,Xt.height,0,Nt,St,Xt.data)}}}else{if(ft=E.mipmaps,H&&mt){ft.length>0&&Ct++;const ot=Ht(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Yt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ut){H?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Nt,St,Tt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,Tt[ot].width,Tt[ot].height,0,Nt,St,Tt[ot].data);for(let Dt=0;Dt<ft.length;Dt++){const ue=ft[Dt].image[ot].image;H?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,ue.width,ue.height,Nt,St,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,Yt,ue.width,ue.height,0,Nt,St,ue.data)}}else{H?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt,St,Tt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,Nt,St,Tt[ot]);for(let Dt=0;Dt<ft.length;Dt++){const Xt=ft[Dt];H?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,0,0,Nt,St,Xt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Dt+1,Yt,Nt,St,Xt.image[ot])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),nt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function gt(U,E,Y,tt,ct,nt){const Ut=r.convert(Y.format,Y.colorSpace),_t=r.convert(Y.type),Lt=M(Y.internalFormat,Ut,_t,Y.colorSpace),It=i.get(E),ut=i.get(Y);if(ut.__renderTarget=E,!It.__hasExternalTextures){const Tt=Math.max(1,E.width>>nt),Bt=Math.max(1,E.height>>nt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,Lt,Tt,Bt,E.depth,0,Ut,_t,null):e.texImage2D(ct,nt,Lt,Tt,Bt,0,Ut,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),dt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,ct,ut.__webglTexture,0,Mt(E)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,ct,ut.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(U,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer){const tt=E.depthTexture,ct=tt&&tt.isDepthTexture?tt.type:null,nt=y(E.stencilBuffer,ct),Ut=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=Mt(E);dt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,nt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,nt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,nt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,U)}else{const tt=E.textures;for(let ct=0;ct<tt.length;ct++){const nt=tt[ct],Ut=r.convert(nt.format,nt.colorSpace),_t=r.convert(nt.type),Lt=M(nt.internalFormat,Ut,_t,nt.colorSpace),It=Mt(E);Y&&dt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Lt,E.width,E.height):dt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const ct=tt.__webglTexture,nt=Mt(E);if(E.depthTexture.format===Cs)dt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(E.depthTexture.format===Ps)dt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ee(U){const E=i.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const tt=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",ct)};tt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=tt}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const tt=U.texture.mipmaps;tt&&tt.length>0?Rt(E.__webglFramebuffer[0],U):Rt(E.__webglFramebuffer,U)}else if(Y){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=n.createRenderbuffer(),vt(E.__webglDepthbuffer[tt],U,!1);else{const ct=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,nt)}}else{const tt=U.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),vt(E.__webglDepthbuffer,U,!1);else{const ct=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(U,E,Y){const tt=i.get(U);E!==void 0&&gt(tt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ee(U)}function G(U){const E=U.texture,Y=i.get(U),tt=i.get(E);U.addEventListener("dispose",D);const ct=U.textures,nt=U.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=E.version,o.memory.textures++),nt){Y.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[_t]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)Y.__webglFramebuffer[_t][Lt]=n.createFramebuffer()}else Y.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)Y.__webglFramebuffer[_t]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let _t=0,Lt=ct.length;_t<Lt;_t++){const It=i.get(ct[_t]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&dt(U)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){const Lt=ct[_t];Y.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[_t]);const It=r.convert(Lt.format,Lt.colorSpace),ut=r.convert(Lt.type),Tt=M(Lt.internalFormat,It,ut,Lt.colorSpace,U.isXRRenderTarget===!0),Bt=Mt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Tt,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Y.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),L(n.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)gt(Y.__webglFramebuffer[_t][Lt],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt);else gt(Y.__webglFramebuffer[_t],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let _t=0,Lt=ct.length;_t<Lt;_t++){const It=ct[_t],ut=i.get(It);let Tt=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Tt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ut.__webglTexture),L(Tt,It),gt(Y.__webglFramebuffer,U,It,n.COLOR_ATTACHMENT0+_t,Tt,0),g(It)&&p(Tt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,tt.__webglTexture),L(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)gt(Y.__webglFramebuffer[Lt],U,E,n.COLOR_ATTACHMENT0,_t,Lt);else gt(Y.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,_t,0);g(E)&&p(_t),e.unbindTexture()}U.depthBuffer&&ee(U)}function at(U){const E=U.textures;for(let Y=0,tt=E.length;Y<tt;Y++){const ct=E[Y];if(g(ct)){const nt=b(U),Ut=i.get(ct).__webglTexture;e.bindTexture(nt,Ut),p(nt),e.unbindTexture()}}}const st=[],lt=[];function rt(U){if(U.samples>0){if(dt(U)===!1){const E=U.textures,Y=U.width,tt=U.height;let ct=n.COLOR_BUFFER_BIT;const nt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(U),_t=E.length>1;if(_t)for(let It=0;It<E.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Lt=U.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<E.length;It++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const ut=i.get(E[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,ct,n.NEAREST),c===!0&&(st.length=0,lt.length=0,st.push(n.COLOR_ATTACHMENT0+It),U.depthBuffer&&U.resolveDepthBuffer===!1&&(st.push(nt),lt.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let It=0;It<E.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const ut=i.get(E[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const E=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Mt(U){return Math.min(s.maxSamples,U.samples)}function dt(U){const E=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(U){const E=o.render.frame;h.get(U)!==E&&(h.set(U,E),U.update())}function jt(U,E){const Y=U.colorSpace,tt=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==yi&&Y!==Wn&&(ie.getTransfer(Y)===ce?(tt!==Ce||ct!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Ht(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.setTexture2D=P,this.setTexture2DArray=k,this.setTexture3D=I,this.setTextureCube=F,this.rebindTextures=kt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=dt}function G1(n,t){function e(i,s=Wn){let r;const o=ie.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Ra)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fl)return n.BYTE;if(i===Gl)return n.SHORT;if(i===As)return n.UNSIGNED_SHORT;if(i===Aa)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===zl)return n.ALPHA;if(i===Vl)return n.RGB;if(i===Ce)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===Pa)return n.RED;if(i===La)return n.RED_INTEGER;if(i===Hl)return n.RG;if(i===Ia)return n.RG_INTEGER;if(i===Da)return n.RGBA_INTEGER;if(i===vr||i===xr||i===Mr||i===yr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Ho||i===Wo||i===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===qo)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ko||i===Jo||i===Zo||i===$o||i===Qo||i===ta||i===ea||i===na||i===ia||i===sa||i===ra||i===oa||i===aa||i===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$o)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ta)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===br||i===la||i===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===br)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===da||i===ua||i===fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===br)return r.COMPRESSED_RED_RGTC1_EXT;if(i===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class xh extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class V1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new xh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new kn({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends cs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null;const v=new V1,g={},p=e.getContextAttributes();let b=null,M=null;const y=[],A=[],S=new ht;let D=null;const w=new Oe;w.viewport=new re;const _=new Oe;_.viewport=new re;const x=[w,_],C=new hf;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=y[N];return j===void 0&&(j=new co,y[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=y[N];return j===void 0&&(j=new co,y[N]=j),j.getGripSpace()},this.getHand=function(N){let j=y[N];return j===void 0&&(j=new co,y[N]=j),j.getHandSpace()};function R(N){const j=A.indexOf(N.inputSource);if(j===-1)return;const J=y[j];J!==void 0&&(J.update(N.inputSource,N.frame,l||o),J.dispatchEvent({type:N.type,data:N.inputSource}))}function P(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let N=0;N<y.length;N++){const j=A[N];j!==null&&(A[N]=null,y[N].disconnect(j))}z=null,W=null,v.reset();for(const N in g)delete g[N];t.setRenderTarget(b),u=null,f=null,d=null,s=null,M=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,e)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,gt=null,vt=null;p.depth&&(vt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?Ps:Cs,gt=p.stencil?Rs:Mi);const Rt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=d.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new $n(f.textureWidth,f.textureHeight,{format:Ce,type:_n,depthTexture:new nh(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new $n(u.framebufferWidth,u.framebufferHeight,{format:Ce,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(N){for(let j=0;j<N.removed.length;j++){const J=N.removed[j],gt=A.indexOf(J);gt>=0&&(A[gt]=null,y[gt].disconnect(J))}for(let j=0;j<N.added.length;j++){const J=N.added[j];let gt=A.indexOf(J);if(gt===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=A.length){A.push(J),gt=Rt;break}else if(A[Rt]===null){A[Rt]=J,gt=Rt;break}if(gt===-1)break}const vt=y[gt];vt&&vt.connect(J)}}const I=new O,F=new O;function K(N,j,J){I.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(J.matrixWorld);const gt=I.distanceTo(F),vt=j.projectionMatrix.elements,Rt=J.projectionMatrix.elements,ee=vt[14]/(vt[10]-1),kt=vt[14]/(vt[10]+1),G=(vt[9]+1)/vt[5],at=(vt[9]-1)/vt[5],st=(vt[8]-1)/vt[0],lt=(Rt[8]+1)/Rt[0],rt=ee*st,Mt=ee*lt,dt=gt/(-st+lt),yt=dt*-st;if(j.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(yt),N.translateZ(dt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),vt[10]===-1)N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const jt=ee+dt,Ht=kt+dt,U=rt-yt,E=Mt+(gt-yt),Y=G*kt/Ht*jt,tt=at*kt/Ht*jt;N.projectionMatrix.makePerspective(U,E,Y,tt,jt,Ht),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Q(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let j=N.near,J=N.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(J=v.depthFar)),C.near=_.near=w.near=j,C.far=_.far=w.far=J,(z!==C.near||W!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),z=C.near,W=C.far),C.layers.mask=N.layers.mask|6,w.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;const gt=N.parent,vt=C.cameras;Q(C,gt);for(let Rt=0;Rt<vt.length;Rt++)Q(vt[Rt],gt);vt.length===2?K(C,w,_):C.projectionMatrix.copy(w.projectionMatrix),et(N,C,gt)};function et(N,j,J){J===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(J.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ss*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(N){c=N,f!==null&&(f.fixedFoveation=N),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=N)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(N){return g[N]};let L=null;function V(N,j){if(h=j.getViewerPose(l||o),m=j,h!==null){const J=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let gt=!1;J.length!==C.cameras.length&&(C.cameras.length=0,gt=!0);for(let kt=0;kt<J.length;kt++){const G=J[kt];let at=null;if(u!==null)at=u.getViewport(G);else{const lt=d.getViewSubImage(f,G);at=lt.viewport,kt===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let st=x[kt];st===void 0&&(st=new Oe,st.layers.enable(kt),st.viewport=new re,x[kt]=st),st.matrix.fromArray(G.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(G.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(at.x,at.y,at.width,at.height),kt===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),gt===!0&&C.cameras.push(st)}const vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const kt=d.getDepthInformation(J[0]);kt&&kt.isValid&&kt.texture&&v.init(kt,s.renderState)}if(vt&&vt.includes("camera-access")&&(t.state.unbindTexture(),d))for(let kt=0;kt<J.length;kt++){const G=J[kt].camera;if(G){let at=g[G];at||(at=new xh,g[G]=at);const st=d.getCameraImage(G);at.sourceTexture=st}}}for(let J=0;J<y.length;J++){const gt=A[J],vt=y[J];gt!==null&&vt!==void 0&&vt.update(gt,j,l||o)}L&&L(N,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}const it=new ph;it.setAnimationLoop(V),this.setAnimationLoop=function(N){L=N},this.dispose=function(){}}}const ai=new $e,W1=new oe;function j1(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ql(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,ai.copy(y),ai.x*=-1,ai.y*=-1,ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(ai)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X1(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){const y=M.program;i.uniformBlockBinding(b,y)}function l(b,M){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));const A=M.program;i.updateUBOMapping(b,A);const S=t.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){const M=d();b.__bindingPointIndex=M;const y=n.createBuffer(),A=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=s[b.id],y=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,D=y.length;S<D;S++){const w=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,x=w.length;_<x;_++){const C=w[_];if(u(C,S,_,A)===!0){const z=C.__offset,W=Array.isArray(C.value)?C.value:[C.value];let R=0;for(let P=0;P<W.length;P++){const k=W[P],I=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,z+R,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,R),R+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,M,y,A){const S=b.value,D=M+"_"+y;if(A[D]===void 0)return typeof S=="number"||typeof S=="boolean"?A[D]=S:A[D]=S.clone(),!0;{const w=A[D];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return A[D]=S,!0}else if(w.equals(S)===!1)return w.copy(S),!0}return!1}function m(b){const M=b.uniforms;let y=0;const A=16;for(let D=0,w=M.length;D<w;D++){const _=Array.isArray(M[D])?M[D]:[M[D]];for(let x=0,C=_.length;x<C;x++){const z=_[x],W=Array.isArray(z.value)?z.value:[z.value];for(let R=0,P=W.length;R<P;R++){const k=W[R],I=v(k),F=y%A,K=F%I.boundary,Q=F+K;y+=K,Q!==0&&A-Q<I.storage&&(y+=A-Q),z.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=I.storage}}}const S=y%A;return S>0&&(y+=A-S),b.__size=y,b.__cache={},this}function v(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){const M=b.target;M.removeEventListener("dispose",g);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Mh{constructor(t={}){const{canvas:e=Fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let A=!1;this._outputColorSpace=xe;let S=0,D=0,w=null,_=-1,x=null;const C=new re,z=new re;let W=null;const R=new Wt(0);let P=0,k=e.width,I=e.height,F=1,K=null,Q=null;const et=new re(0,0,k,I),L=new re(0,0,k,I);let V=!1;const it=new Ba;let N=!1,j=!1;const J=new oe,gt=new O,vt=new re,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function kt(){return w===null?F:1}let G=i;function at(T,X){return e.getContext(T,X)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wa}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ft,!1),G===null){const X="webgl2";if(G=at(X,T),G===null)throw at(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,lt,rt,Mt,dt,yt,jt,Ht,U,E,Y,tt,ct,nt,Ut,_t,Lt,It,ut,Tt,Bt,Nt,St,Yt;function H(){st=new i0(G),st.init(),Nt=new G1(G,st),lt=new Jm(G,st,t,Nt),rt=new O1(G,st),lt.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),Mt=new o0(G),dt=new S1,yt=new F1(G,st,rt,dt,lt,Nt,Mt),jt=new $m(y),Ht=new n0(y),U=new uf(G),St=new Ym(G,U),E=new s0(G,U,Mt,St),Y=new c0(G,E,U,Mt),ut=new a0(G,lt,yt),_t=new Zm(dt),tt=new w1(y,jt,Ht,st,lt,St,_t),ct=new j1(y,dt),nt=new T1,Ut=new I1(st),It=new qm(y,jt,Ht,rt,Y,u,c),Lt=new N1(y,Y,lt),Yt=new X1(G,Mt,lt,rt),Tt=new Km(G,st,Mt),Bt=new r0(G,st,Mt),Mt.programs=tt.programs,y.capabilities=lt,y.extensions=st,y.properties=dt,y.renderLists=nt,y.shadowMap=Lt,y.state=rt,y.info=Mt}H();const mt=new H1(y,G);this.xr=mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(k,I,!1))},this.getSize=function(T){return T.set(k,I)},this.setSize=function(T,X,Z=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,I=X,e.width=Math.floor(T*F),e.height=Math.floor(X*F),Z===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(k*F,I*F).floor()},this.setDrawingBufferSize=function(T,X,Z){k=T,I=X,F=Z,e.width=Math.floor(T*Z),e.height=Math.floor(X*Z),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,X,Z,$){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,X,Z,$),rt.viewport(C.copy(et).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(L)},this.setScissor=function(T,X,Z,$){T.isVector4?L.set(T.x,T.y,T.z,T.w):L.set(T,X,Z,$),rt.scissor(z.copy(L).multiplyScalar(F).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(T){rt.setScissorTest(V=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,Z=!0){let $=0;if(T){let q=!1;if(w!==null){const pt=w.texture.format;q=pt===Da||pt===Ia||pt===La}if(q){const pt=w.texture.type,Et=pt===_n||pt===Mi||pt===As||pt===Rs||pt===Ra||pt===Ca,Pt=It.getClearColor(),At=It.getClearAlpha(),Gt=Pt.r,zt=Pt.g,Ot=Pt.b;Et?(m[0]=Gt,m[1]=zt,m[2]=Ot,m[3]=At,G.clearBufferuiv(G.COLOR,0,m)):(v[0]=Gt,v[1]=zt,v[2]=Ot,v[3]=At,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}X&&($|=G.DEPTH_BUFFER_BIT),Z&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),It.dispose(),nt.dispose(),Ut.dispose(),dt.dispose(),jt.dispose(),Ht.dispose(),Y.dispose(),St.dispose(),Yt.dispose(),tt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",un),mt.removeEventListener("sessionend",ic),ti.stop()};function bt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Mt.autoReset,X=Lt.enabled,Z=Lt.autoUpdate,$=Lt.needsUpdate,q=Lt.type;H(),Mt.autoReset=T,Lt.enabled=X,Lt.autoUpdate=Z,Lt.needsUpdate=$,Lt.type=q}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){const X=T.target;X.removeEventListener("dispose",ot),Dt(X)}function Dt(T){Xt(T),dt.remove(T)}function Xt(T){const X=dt.get(T).programs;X!==void 0&&(X.forEach(function(Z){tt.releaseProgram(Z)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,Z,$,q,pt){X===null&&(X=Rt);const Et=q.isMesh&&q.matrixWorld.determinant()<0,Pt=Ih(T,X,Z,$,q);rt.setMaterial($,Et);let At=Z.index,Gt=1;if($.wireframe===!0){if(At=E.getWireframeAttribute(Z),At===void 0)return;Gt=2}const zt=Z.drawRange,Ot=Z.attributes.position;let Qt=zt.start*Gt,ae=(zt.start+zt.count)*Gt;pt!==null&&(Qt=Math.max(Qt,pt.start*Gt),ae=Math.min(ae,(pt.start+pt.count)*Gt)),At!==null?(Qt=Math.max(Qt,0),ae=Math.min(ae,At.count)):Ot!=null&&(Qt=Math.max(Qt,0),ae=Math.min(ae,Ot.count));const ye=ae-Qt;if(ye<0||ye===1/0)return;St.setup(q,$,Pt,Z,At);let pe,le=Tt;if(At!==null&&(pe=U.get(At),le=Bt,le.setIndex(pe)),q.isMesh)$.wireframe===!0?(rt.setLineWidth($.wireframeLinewidth*kt()),le.setMode(G.LINES)):le.setMode(G.TRIANGLES);else if(q.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),rt.setLineWidth(Ft*kt()),q.isLineSegments?le.setMode(G.LINES):q.isLineLoop?le.setMode(G.LINE_LOOP):le.setMode(G.LINE_STRIP)}else q.isPoints?le.setMode(G.POINTS):q.isSprite&&le.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))le.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ft=q._multiDrawStarts,ge=q._multiDrawCounts,ne=q._multiDrawCount,We=At?U.get(At).bytesPerElement:1,Ri=dt.get($).currentProgram.getUniforms();for(let je=0;je<ne;je++)Ri.setValue(G,"_gl_DrawID",je),le.render(Ft[je]/We,ge[je])}else if(q.isInstancedMesh)le.renderInstances(Qt,ye,q.count);else if(Z.isInstancedBufferGeometry){const Ft=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ge=Math.min(Z.instanceCount,Ft);le.renderInstances(Qt,ye,ge)}else le.render(Qt,ye)};function ue(T,X,Z){T.transparent===!0&&T.side===fe&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,Fs(T,X,Z),T.side=Kn,T.needsUpdate=!0,Fs(T,X,Z),T.side=fe):Fs(T,X,Z)}this.compile=function(T,X,Z=null){Z===null&&(Z=T),p=Ut.get(Z),p.init(X),M.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const $=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const pt=q.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Pt=pt[Et];ue(Pt,Z,q),$.add(Pt)}else ue(pt,Z,q),$.add(pt)}),p=M.pop(),$},this.compileAsync=function(T,X,Z=null){const $=this.compile(T,X,Z);return new Promise(q=>{function pt(){if($.forEach(function(Et){dt.get(Et).currentProgram.isReady()&&$.delete(Et)}),$.size===0){q(T);return}setTimeout(pt,10)}st.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let se=null;function yn(T){se&&se(T)}function un(){ti.stop()}function ic(){ti.start()}const ti=new ph;ti.setAnimationLoop(yn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(T){se=T,mt.setAnimationLoop(T),T===null?ti.stop():ti.start()},mt.addEventListener("sessionstart",un),mt.addEventListener("sessionend",ic),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,X,w),p=Ut.get(T,M.length),p.init(X),M.push(p),J.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),it.setFromProjectionMatrix(J,gn,X.reversedDepth),j=this.localClippingEnabled,N=_t.init(this.clippingPlanes,j),g=nt.get(T,b.length),g.init(),b.push(g),mt.enabled===!0&&mt.isPresenting===!0){const pt=y.xr.getDepthSensingMesh();pt!==null&&Gr(pt,X,-1/0,y.sortObjects)}Gr(T,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(K,Q),ee=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ee&&It.addToRenderList(g,T),this.info.render.frame++,N===!0&&_t.beginShadows();const Z=p.state.shadowsArray;Lt.render(Z,T,X),N===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,q=g.transmissive;if(p.setupLights(),X.isArrayCamera){const pt=X.cameras;if(q.length>0)for(let Et=0,Pt=pt.length;Et<Pt;Et++){const At=pt[Et];rc($,q,T,At)}ee&&It.render(T);for(let Et=0,Pt=pt.length;Et<Pt;Et++){const At=pt[Et];sc(g,T,At,At.viewport)}}else q.length>0&&rc($,q,T,X),ee&&It.render(T),sc(g,T,X);w!==null&&D===0&&(yt.updateMultisampleRenderTarget(w),yt.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(y,T,X),St.resetDefaultState(),_=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],N===!0&&_t.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Gr(T,X,Z,$){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||it.intersectsSprite(T)){$&&vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);const Et=Y.update(T),Pt=T.material;Pt.visible&&g.push(T,Et,Pt,Z,vt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||it.intersectsObject(T))){const Et=Y.update(T),Pt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),vt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),vt.copy(Et.boundingSphere.center)),vt.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(Pt)){const At=Et.groups;for(let Gt=0,zt=At.length;Gt<zt;Gt++){const Ot=At[Gt],Qt=Pt[Ot.materialIndex];Qt&&Qt.visible&&g.push(T,Et,Qt,Z,vt.z,Ot)}}else Pt.visible&&g.push(T,Et,Pt,Z,vt.z,null)}}const pt=T.children;for(let Et=0,Pt=pt.length;Et<Pt;Et++)Gr(pt[Et],X,Z,$)}function sc(T,X,Z,$){const q=T.opaque,pt=T.transmissive,Et=T.transparent;p.setupLightsView(Z),N===!0&&_t.setGlobalState(y.clippingPlanes,Z),$&&rt.viewport(C.copy($)),q.length>0&&Os(q,X,Z),pt.length>0&&Os(pt,X,Z),Et.length>0&&Os(Et,X,Z),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function rc(T,X,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new $n(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?wi:_n,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const pt=p.state.transmissionRenderTarget[$.id],Et=$.viewport||C;pt.setSize(Et.z*y.transmissionResolutionScale,Et.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget(),At=y.getActiveCubeFace(),Gt=y.getActiveMipmapLevel();y.setRenderTarget(pt),y.getClearColor(R),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),ee&&It.render(Z);const zt=y.toneMapping;y.toneMapping=qn;const Ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),N===!0&&_t.setGlobalState(y.clippingPlanes,$),Os(T,Z,$),yt.updateMultisampleRenderTarget(pt),yt.updateRenderTargetMipmap(pt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ae=0,ye=X.length;ae<ye;ae++){const pe=X[ae],le=pe.object,Ft=pe.geometry,ge=pe.material,ne=pe.group;if(ge.side===fe&&le.layers.test($.layers)){const We=ge.side;ge.side=He,ge.needsUpdate=!0,oc(le,Z,$,Ft,ge,ne),ge.side=We,ge.needsUpdate=!0,Qt=!0}}Qt===!0&&(yt.updateMultisampleRenderTarget(pt),yt.updateRenderTargetMipmap(pt))}y.setRenderTarget(Pt,At,Gt),y.setClearColor(R,P),Ot!==void 0&&($.viewport=Ot),y.toneMapping=zt}function Os(T,X,Z){const $=X.isScene===!0?X.overrideMaterial:null;for(let q=0,pt=T.length;q<pt;q++){const Et=T[q],Pt=Et.object,At=Et.geometry,Gt=Et.group;let zt=Et.material;zt.allowOverride===!0&&$!==null&&(zt=$),Pt.layers.test(Z.layers)&&oc(Pt,X,Z,At,zt,Gt)}}function oc(T,X,Z,$,q,pt){T.onBeforeRender(y,X,Z,$,q,pt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(y,X,Z,$,T,pt),q.transparent===!0&&q.side===fe&&q.forceSinglePass===!1?(q.side=He,q.needsUpdate=!0,y.renderBufferDirect(Z,X,$,q,T,pt),q.side=Kn,q.needsUpdate=!0,y.renderBufferDirect(Z,X,$,q,T,pt),q.side=fe):y.renderBufferDirect(Z,X,$,q,T,pt),T.onAfterRender(y,X,Z,$,q,pt)}function Fs(T,X,Z){X.isScene!==!0&&(X=Rt);const $=dt.get(T),q=p.state.lights,pt=p.state.shadowsArray,Et=q.state.version,Pt=tt.getParameters(T,q.state,pt,X,Z),At=tt.getProgramCacheKey(Pt);let Gt=$.programs;$.environment=T.isMeshStandardMaterial?X.environment:null,$.fog=X.fog,$.envMap=(T.isMeshStandardMaterial?Ht:jt).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",ot),Gt=new Map,$.programs=Gt);let zt=Gt.get(At);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===Et)return cc(T,Pt),zt}else Pt.uniforms=tt.getUniforms(T),T.onBeforeCompile(Pt,y),zt=tt.acquireProgram(Pt,At),Gt.set(At,zt),$.uniforms=Pt.uniforms;const Ot=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=_t.uniform),cc(T,Pt),$.needsLights=Uh(T),$.lightsStateVersion=Et,$.needsLights&&(Ot.ambientLightColor.value=q.state.ambient,Ot.lightProbe.value=q.state.probe,Ot.directionalLights.value=q.state.directional,Ot.directionalLightShadows.value=q.state.directionalShadow,Ot.spotLights.value=q.state.spot,Ot.spotLightShadows.value=q.state.spotShadow,Ot.rectAreaLights.value=q.state.rectArea,Ot.ltc_1.value=q.state.rectAreaLTC1,Ot.ltc_2.value=q.state.rectAreaLTC2,Ot.pointLights.value=q.state.point,Ot.pointLightShadows.value=q.state.pointShadow,Ot.hemisphereLights.value=q.state.hemi,Ot.directionalShadowMap.value=q.state.directionalShadowMap,Ot.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ot.spotShadowMap.value=q.state.spotShadowMap,Ot.spotLightMatrix.value=q.state.spotLightMatrix,Ot.spotLightMap.value=q.state.spotLightMap,Ot.pointShadowMap.value=q.state.pointShadowMap,Ot.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function ac(T){if(T.uniformsList===null){const X=T.currentProgram.getUniforms();T.uniformsList=Tr.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function cc(T,X){const Z=dt.get(T);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.batchingColor=X.batchingColor,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.instancingMorph=X.instancingMorph,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function Ih(T,X,Z,$,q){X.isScene!==!0&&(X=Rt),yt.resetTextureUnits();const pt=X.fog,Et=$.isMeshStandardMaterial?X.environment:null,Pt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:yi,At=($.isMeshStandardMaterial?Ht:jt).get($.envMap||Et),Gt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,zt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,ae=!!Z.morphAttributes.color;let ye=qn;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ye=y.toneMapping);const pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,le=pe!==void 0?pe.length:0,Ft=dt.get($),ge=p.state.lights;if(N===!0&&(j===!0||T!==x)){const Ue=T===x&&$.id===_;_t.setState($,T,Ue)}let ne=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ge.state.version||Ft.outputColorSpace!==Pt||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==At||$.fog===!0&&Ft.fog!==pt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==_t.numPlanes||Ft.numIntersection!==_t.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==zt||Ft.morphTargets!==Ot||Ft.morphNormals!==Qt||Ft.morphColors!==ae||Ft.toneMapping!==ye||Ft.morphTargetsCount!==le)&&(ne=!0):(ne=!0,Ft.__version=$.version);let We=Ft.currentProgram;ne===!0&&(We=Fs($,X,q));let Ri=!1,je=!1,hs=!1;const _e=We.getUniforms(),Qe=Ft.uniforms;if(rt.useProgram(We.program)&&(Ri=!0,je=!0,hs=!0),$.id!==_&&(_=$.id,je=!0),Ri||x!==T){rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(G,"projectionMatrix",T.projectionMatrix),_e.setValue(G,"viewMatrix",T.matrixWorldInverse);const Be=_e.map.cameraPosition;Be!==void 0&&Be.setValue(G,gt.setFromMatrixPosition(T.matrixWorld)),lt.logarithmicDepthBuffer&&_e.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,je=!0,hs=!0)}if(q.isSkinnedMesh){_e.setOptional(G,q,"bindMatrix"),_e.setOptional(G,q,"bindMatrixInverse");const Ue=q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),_e.setValue(G,"boneTexture",Ue.boneTexture,yt))}q.isBatchedMesh&&(_e.setOptional(G,q,"batchingTexture"),_e.setValue(G,"batchingTexture",q._matricesTexture,yt),_e.setOptional(G,q,"batchingIdTexture"),_e.setValue(G,"batchingIdTexture",q._indirectTexture,yt),_e.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(G,"batchingColorTexture",q._colorsTexture,yt));const tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&ut.update(q,Z,We),(je||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,_e.setValue(G,"receiveShadow",q.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qe.envMap.value=At,Qe.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&X.environment!==null&&(Qe.envMapIntensity.value=X.environmentIntensity),je&&(_e.setValue(G,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&Dh(Qe,hs),pt&&$.fog===!0&&ct.refreshFogUniforms(Qe,pt),ct.refreshMaterialUniforms(Qe,$,F,I,p.state.transmissionRenderTarget[T.id]),Tr.upload(G,ac(Ft),Qe,yt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tr.upload(G,ac(Ft),Qe,yt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(G,"center",q.center),_e.setValue(G,"modelViewMatrix",q.modelViewMatrix),_e.setValue(G,"normalMatrix",q.normalMatrix),_e.setValue(G,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ue=$.uniformsGroups;for(let Be=0,Br=Ue.length;Be<Br;Be++){const ei=Ue[Be];Yt.update(ei,We),Yt.bind(ei,We)}}return We}function Dh(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Uh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,X,Z){const $=dt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),dt.get(T.texture).__webglTexture=X,dt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){const Z=dt.get(T);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0};const Nh=G.createFramebuffer();this.setRenderTarget=function(T,X=0,Z=0){w=T,S=X,D=Z;let $=!0,q=null,pt=!1,Et=!1;if(T){const At=dt.get(T);if(At.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(At.__webglFramebuffer===void 0)yt.setupRenderTarget(T);else if(At.__hasExternalTextures)yt.rebindTextures(T,dt.get(T.texture).__webglTexture,dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ot=T.depthTexture;if(At.__boundDepthTexture!==Ot){if(Ot!==null&&dt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);const zt=dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[X])?q=zt[X][Z]:q=zt[X],pt=!0):T.samples>0&&yt.useMultisampledRTT(T)===!1?q=dt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[Z]:q=zt,C.copy(T.viewport),z.copy(T.scissor),W=T.scissorTest}else C.copy(et).multiplyScalar(F).floor(),z.copy(L).multiplyScalar(F).floor(),W=V;if(Z!==0&&(q=Nh),rt.bindFramebuffer(G.FRAMEBUFFER,q)&&$&&rt.drawBuffers(T,q),rt.viewport(C),rt.scissor(z),rt.setScissorTest(W),pt){const At=dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,At.__webglTexture,Z)}else if(Et){const At=X;for(let Gt=0;Gt<T.textures.length;Gt++){const zt=dt.get(T.textures[Gt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Gt,zt.__webglTexture,Z,At)}}else if(T!==null&&Z!==0){const At=dt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(T,X,Z,$,q,pt,Et,Pt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){rt.bindFramebuffer(G.FRAMEBUFFER,At);try{const Gt=T.textures[Pt],zt=Gt.format,Ot=Gt.type;if(!lt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-$&&Z>=0&&Z<=T.height-q&&(T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt),G.readPixels(X,Z,$,q,Nt.convert(zt),Nt.convert(Ot),pt))}finally{const Gt=w!==null?dt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(G.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,X,Z,$,q,pt,Et,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(X>=0&&X<=T.width-$&&Z>=0&&Z<=T.height-q){rt.bindFramebuffer(G.FRAMEBUFFER,At);const Gt=T.textures[Pt],zt=Gt.format,Ot=Gt.type;if(!lt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Qt),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt),G.readPixels(X,Z,$,q,Nt.convert(zt),Nt.convert(Ot),0);const ae=w!==null?dt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(G.FRAMEBUFFER,ae);const ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gd(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Qt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.deleteBuffer(Qt),G.deleteSync(ye),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,Z=0){const $=Math.pow(2,-Z),q=Math.floor(T.image.width*$),pt=Math.floor(T.image.height*$),Et=X!==null?X.x:0,Pt=X!==null?X.y:0;yt.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Et,Pt,q,pt),rt.unbindTexture()};const kh=G.createFramebuffer(),Oh=G.createFramebuffer();this.copyTextureToTexture=function(T,X,Z=null,$=null,q=0,pt=null){pt===null&&(q!==0?(Ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=q,q=0):pt=0);let Et,Pt,At,Gt,zt,Ot,Qt,ae,ye;const pe=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(Z!==null)Et=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,zt=Z.min.y,Ot=Z.isBox3?Z.min.z:0;else{const tn=Math.pow(2,-q);Et=Math.floor(pe.width*tn),Pt=Math.floor(pe.height*tn),T.isDataArrayTexture?At=pe.depth:T.isData3DTexture?At=Math.floor(pe.depth*tn):At=1,Gt=0,zt=0,Ot=0}$!==null?(Qt=$.x,ae=$.y,ye=$.z):(Qt=0,ae=0,ye=0);const le=Nt.convert(X.format),Ft=Nt.convert(X.type);let ge;X.isData3DTexture?(yt.setTexture3D(X,0),ge=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(yt.setTexture2DArray(X,0),ge=G.TEXTURE_2D_ARRAY):(yt.setTexture2D(X,0),ge=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);const ne=G.getParameter(G.UNPACK_ROW_LENGTH),We=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ri=G.getParameter(G.UNPACK_SKIP_PIXELS),je=G.getParameter(G.UNPACK_SKIP_ROWS),hs=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,pe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gt),G.pixelStorei(G.UNPACK_SKIP_ROWS,zt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ot);const _e=T.isDataArrayTexture||T.isData3DTexture,Qe=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){const tn=dt.get(T),Ue=dt.get(X),Be=dt.get(tn.__renderTarget),Br=dt.get(Ue.__renderTarget);rt.bindFramebuffer(G.READ_FRAMEBUFFER,Be.__webglFramebuffer),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let ei=0;ei<At;ei++)_e&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.get(T).__webglTexture,q,Ot+ei),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.get(X).__webglTexture,pt,ye+ei)),G.blitFramebuffer(Gt,zt,Et,Pt,Qt,ae,Et,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);rt.bindFramebuffer(G.READ_FRAMEBUFFER,null),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||dt.has(T)){const tn=dt.get(T),Ue=dt.get(X);rt.bindFramebuffer(G.READ_FRAMEBUFFER,kh),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Oh);for(let Be=0;Be<At;Be++)_e?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tn.__webglTexture,q,Ot+Be):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tn.__webglTexture,q),Qe?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.__webglTexture,pt,ye+Be):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ue.__webglTexture,pt),q!==0?G.blitFramebuffer(Gt,zt,Et,Pt,Qt,ae,Et,Pt,G.COLOR_BUFFER_BIT,G.NEAREST):Qe?G.copyTexSubImage3D(ge,pt,Qt,ae,ye+Be,Gt,zt,Et,Pt):G.copyTexSubImage2D(ge,pt,Qt,ae,Gt,zt,Et,Pt);rt.bindFramebuffer(G.READ_FRAMEBUFFER,null),rt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qe?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(ge,pt,Qt,ae,ye,Et,Pt,At,le,Ft,pe.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(ge,pt,Qt,ae,ye,Et,Pt,At,le,pe.data):G.texSubImage3D(ge,pt,Qt,ae,ye,Et,Pt,At,le,Ft,pe):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,Qt,ae,Et,Pt,le,Ft,pe.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,Qt,ae,pe.width,pe.height,le,pe.data):G.texSubImage2D(G.TEXTURE_2D,pt,Qt,ae,Et,Pt,le,Ft,pe);G.pixelStorei(G.UNPACK_ROW_LENGTH,ne),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,We),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ri),G.pixelStorei(G.UNPACK_SKIP_ROWS,je),G.pixelStorei(G.UNPACK_SKIP_IMAGES,hs),pt===0&&X.generateMipmaps&&G.generateMipmap(ge),rt.unbindTexture()},this.copyTextureToTexture3D=function(T,X,Z=null,$=null,q=0){return Ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,X,Z,$,q)},this.initRenderTarget=function(T){dt.get(T).__webglFramebuffer===void 0&&yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?yt.setTextureCube(T,0):T.isData3DTexture?yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?yt.setTexture2DArray(T,0):yt.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){S=0,D=0,w=null,rt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const xs=new O;function nn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xs.copy(t),xs[i]=0,xs.normalize();const l=.5*o/(o+a),h=1-xs.angleTo(n)/c;return Math.sign(xs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class hn extends Qn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new O,l=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,v=new O,g=.5/o;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),u[b+0]=nn(v,l,"z","y",r,i),u[b+1]=1-nn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),u[b+0]=1-nn(v,l,"z","y",r,i),u[b+1]=1-nn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),u[b+0]=1-nn(v,l,"x","z",r,t),u[b+1]=nn(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),u[b+0]=1-nn(v,l,"x","z",r,t),u[b+1]=1-nn(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),u[b+0]=1-nn(v,l,"x","y",r,t),u[b+1]=1-nn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),u[b+0]=nn(v,l,"x","y",r,t),u[b+1]=1-nn(v,l,"y","x",r,e);break}}static fromJSON(t){return new hn(t.width,t.height,t.depth,t.segments,t.radius)}}const ze=[-18,-6,6,18],Ma={x:0,z:-23},yh={x:0,z:23.6},$i=5,Qa=3,bh=()=>[-1,1].flatMap(n=>ze.map(t=>({x:n*10.35,z:t}))),Ke=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function Ze(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function q1(n,t){const e=[...n];for(let i=e.length-1;i>0;i--){const s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}function Y1(n,t,e,i=-1){const s=Ze(1301+n*31+t*71);return{seals:q1(bh().map((r,o)=>o),s).slice(0,$i),ghosts:i>=0?[i]:Array.from({length:3},(r,o)=>(n*9+(t-1)*3+o)%e)}}function wh(n,t,e,i){const s=n-Math.max(i.minX,Math.min(n,i.maxX)),r=t-Math.max(i.minZ,Math.min(t,i.maxZ));return s*s+r*r<e*e}function Sh(n,t,e){let i=0,s=1;for(const[r,o,a,c]of[[n.x,t.x,e.minX,e.maxX],[n.z,t.z,e.minZ,e.maxZ]]){const l=o-r;if(Math.abs(l)<1e-8){if(r<a||r>c)return!1}else{let h=(a-r)/l,d=(c-r)/l;if(h>d&&([h,d]=[d,h]),i=Math.max(i,h),s=Math.min(s,d),i>s)return!1}}return!0}function K1(){const n=[],t=[],e=r=>(n.push(r),t.push([]),n.length-1),i=(r,o)=>{t[r].push(o),t[o].push(r)};let s=e(Ma);for(const r of ze){const o=e({x:0,z:r});i(s,o),s=o;for(const a of[-1,1]){const c=e({x:a*3.6,z:r});i(o,c);const l=e({x:a*7.2,z:r});i(c,l);const h=e({x:a*10.2,z:r});i(l,h)}}return i(s,e(yh)),{nodes:n,links:t}}function J1(n,t,e,i){if(i(n,t))return t;const s=d=>{let f=-1,u=1/0;return e.nodes.forEach((m,v)=>{const g=Ke(d,m);g<u&&i(d,m)&&(u=g,f=v)}),f},r=s(n),o=s(t);if(r<0||o<0)return n;const a=e.nodes.map(()=>1/0),c=e.nodes.map(()=>-1),l=new Set;a[r]=0;for(let d=0;d<e.nodes.length;d++){let f=-1;for(let u=0;u<a.length;u++)!l.has(u)&&(f<0||a[u]<a[f])&&(f=u);if(f<0||!Number.isFinite(a[f])||f===o)break;l.add(f);for(const u of e.links[f]){const m=a[f]+Ke(e.nodes[f],e.nodes[u]);m<a[u]&&(a[u]=m,c[u]=f)}}if(r===o)return e.nodes[r];let h=o;for(;c[h]>=0&&c[h]!==r;)h=c[h];return c[h]<0?e.nodes[r]:e.nodes[h]}function Ln(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new xi(i);return s.colorSpace=xe,s.anisotropy=4,s}function Z1(n){const t=["NỘI QUY THƯ VIỆN","AN TOÀN ĐIỆN","LỊCH TRỰC TẦNG","SƠ ĐỒ THOÁT HIỂM"],e=["#38554c","#70413a","#3e5260","#796242"];return Ln(256,384,(i,s,r)=>{i.fillStyle="#b7a98a",i.fillRect(0,0,s,r),i.fillStyle=e[n],i.fillRect(12,12,s-24,74),i.fillStyle="#e5d6b2",i.font="bold 15px Georgia",i.textAlign="center",i.fillText("TRƯỜNG • KHU A",s/2,35),i.font="bold 16px Arial",i.fillText(t[n],s/2,62,228),i.strokeStyle=e[n],i.lineWidth=3,i.strokeRect(15,96,s-30,229),n===3?(i.lineWidth=8,i.strokeRect(45,123,165,115),i.clearRect(65,149,52,36),i.fillStyle="#b7a98a",i.fillRect(65,149,52,36),i.strokeStyle="#426354",i.lineWidth=5,i.beginPath(),i.moveTo(84,167),i.lineTo(145,167),i.lineTo(145,218),i.stroke(),i.fillStyle="#426354",i.beginPath(),i.moveTo(134,209),i.lineTo(156,209),i.lineTo(145,228),i.fill()):(i.fillStyle=e[n],i.beginPath(),i.arc(128,165,42,0,Math.PI*2),i.fill(),i.strokeStyle="#d8c9a6",i.lineWidth=4,n===0&&(i.strokeRect(104,141,48,48),i.beginPath(),i.moveTo(128,142),i.lineTo(128,189),i.stroke()),n===1&&(i.beginPath(),i.moveTo(133,133),i.lineTo(112,169),i.lineTo(130,169),i.lineTo(121,198),i.lineTo(147,158),i.lineTo(129,158),i.stroke()),n===2&&(i.beginPath(),i.arc(128,165,26,0,Math.PI*2),i.moveTo(128,145),i.lineTo(128,165),i.lineTo(143,173),i.stroke())),i.fillStyle="#554c3c",i.textAlign="left";for(let a=0;a<6;a++)i.fillRect(31,257+a*10,9,3),i.globalAlpha=.65,i.fillRect(48,257+a*10,145-(a*29+n*13)%45,3),i.globalAlpha=1;i.font="11px Arial",i.textAlign="center",i.fillText("THÔNG BÁO  /  0"+(n+1),128,351);const o=Ze(211+n);for(let a=0;a<4800;a++)i.fillStyle=o()>.5?"rgba(50,39,27,.06)":"rgba(255,239,204,.10)",i.fillRect(o()*s,o()*r,1+o()*2,1)})}function $1(){return Ln(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,63);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function Q1(){return Ln(256,256,n=>{const t=Ze(1224);for(let e=0;e<100;e++){const i=40+t()*176,s=40+t()*176,r=5+t()*27,o=n.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,"rgba(40,34,26,.12)"),o.addColorStop(1,"rgba(40,34,26,0)"),n.fillStyle=o,n.fillRect(i-r,s-r,r*2,r*2)}n.strokeStyle="rgba(36,30,24,.18)",n.lineWidth=1;for(let e=0;e<60;e++){const i=40+t()*176,s=40+t()*176;n.beginPath(),n.moveTo(i,s),n.lineTo(i+5+t()*16,s+1+t()*5),n.stroke()}})}function tg(){return Ln(256,256,n=>{const t=Ze(92);function e(i,s,r,o,a){n.beginPath(),n.moveTo(i,s);for(let c=0;c<5;c++)r+=(t()-.5)*.7,i+=Math.cos(r)*o/5,s+=Math.sin(r)*o/5,n.lineTo(i,s),a>0&&c===2&&(n.stroke(),e(i,s,r+(t()>.5?1:-1)*.8,o*.45,a-1),n.beginPath(),n.moveTo(i,s));n.stroke()}n.lineWidth=1.5,n.strokeStyle="rgba(52,43,35,.66)",e(120,12,1.5,210,3)})}function eg(){const n=Ln(128,256,(t,e,i)=>{t.fillStyle="#eee9df",t.fillRect(0,0,e,i);const s=Ze(77);for(let r=0;r<180;r++){const o=s()*e;t.strokeStyle="rgba(72,55,38,"+(.025+s()*.09)+")",t.lineWidth=.5+s(),t.beginPath(),t.moveTo(o,0),t.bezierCurveTo(o-9+s()*18,i*.35,o-8+s()*16,i*.7,o,i),t.stroke()}});return n.wrapS=n.wrapT=Nn,n}function ng(n){const t=n.block.bind(n),e=n.group,i=P=>(n.resources.push(P),P),s=(P,k,I,F)=>{const K=new te(P,k);return K.position.set(...I),K.rotation.set(...F),e.add(K),K},r=i(eg());for(const P of["dark"])n.mats[P].map=r,n.mats[P].bumpMap=r,n.mats[P].bumpScale=.018;n.mats.metal.roughness=.48,n.mats.glass.roughness=.55;const o=Array.from({length:4},(P,k)=>i(new be({map:i(Z1(k)),roughness:.94,side:fe}))),a=i(new ve(.78,.91)),c=i(new ve(.75,.72)),l=i(new Dn({map:i(tg()),transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:fe})),h=i(new ve(1,1)),d=i(new be({map:i(Q1()),transparent:!0,opacity:.82,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:fe})),f=Ze(833+n.floor);for(const P of[-1,1]){t(P*2.52,3.5,0,.055,.055,48,"metal",!1,!1),t(P*2.41,3.52,0,.032,.032,48,"dark",!1,!1);for(let k=-23;k<=23;k+=2)t(P*2.49,3.53,k,.24,.07,.07,"trim",!1,!1),t(P*2.86,.13,k,.06,.1,.075,"trim",!1,!1);for(let k=-23;k<=23;k+=1)ze.some(F=>Math.abs(k-F)<1.45)||(t(P*2.905,.49,k,.04,.78,.025,"trim",!1,!1),t(P*2.89,.16,k,.07,.07,.96,"dark",!1,!1));ze.forEach((k,I)=>{s(a,o[(I+n.floor+(P>0?1:0))%4],[P*2.765,1.88,k+3.5],[0,P>0?-Math.PI/2:Math.PI/2,0]),s(c,l,[P*2.935,2.98,k-2.12],[0,P>0?-Math.PI/2:Math.PI/2,0]),s(h,d,[P*(1.2+f()*.9),.012,k+1.8],[-Math.PI/2,0,f()*Math.PI]).scale.set(1.1,2.2,1)})}for(let P=-22;P<=22;P+=4){t(0,3.62,P+1.72,5.85,.1,.11,"panel",!1,!1),t(0,3.42,P,.83,.025,.055,"metal",!1,!1);for(const k of[-.52,.52])t(k,3.44,P,.055,.04,1.31,"trim",!1,!1)}const u=i(new be({map:i(Ln(384,96,(P,k,I)=>{P.fillStyle="#293b35",P.fillRect(0,0,k,I),P.strokeStyle="#bca578",P.lineWidth=4,P.strokeRect(5,5,k-10,I-10),P.fillStyle="#e5d4ad",P.font="bold 37px Georgia",P.textAlign="center",P.textBaseline="middle",P.fillText("KHU A  ·  TẦNG 0"+n.floor,k/2,I/2,350)})),roughness:.8,side:fe}));t(0,3.12,-15.5,2.07,.53,.12,"metal",!1,!1);for(const P of[-.77,.77])t(P,3.44,-15.5,.025,.33,.025,"metal",!1,!1);const m=i(new ve(1.96,.45));s(m,u,[0,3.12,-15.57],[0,Math.PI,0]),s(m,u,[0,3.12,-15.43],[0,0,0]);const v=Array.from({length:3},(P,k)=>i(new be({map:i(Ln(512,160,(I,F,K)=>{I.fillStyle="#29483d",I.fillRect(0,0,F,K);const Q=Ze(420+k);for(let L=0;L<3800;L++)I.fillStyle=Q()>.5?"rgba(208,218,188,.045)":"rgba(8,23,19,.07)",I.fillRect(Q()*F,Q()*K,1+Q()*4,1+Q()*2);I.strokeStyle="#bec9a9",I.fillStyle="#c6ceb3",I.lineWidth=2,I.globalAlpha=.86,I.font="italic 24px Georgia",I.fillText(["Hình học  /  Bài 04","Vật lý  /  Bài 07","Lịch sử  /  Bài 12"][k],22,35),I.beginPath(),I.moveTo(20,44),I.lineTo(290,44),I.stroke(),I.font="italic 20px Georgia",[["a² + b² = c²","S = ½ · a · h"],["v = s / t","F = m · a"],["1945 — 1954","Ghi chú: đọc bài 12"]][k].forEach((L,V)=>I.fillText(L,24,77+V*33)),I.beginPath(),I.moveTo(356,125),I.lineTo(471,125),I.lineTo(403,54),I.closePath(),I.stroke(),I.font="italic 15px Georgia",I.fillText("A",397,51),I.fillText("B",343,140),I.fillText("C",471,140),I.globalAlpha=1})),roughness:.98,side:fe}))),g=i(new ve(3.52,.96)),p=i(new be({map:i(Ln(128,128,P=>{P.fillStyle="#53483a",P.beginPath(),P.arc(64,64,62,0,Math.PI*2),P.fill(),P.fillStyle="#d2c6a4",P.beginPath(),P.arc(64,64,55,0,Math.PI*2),P.fill(),P.strokeStyle="#39372e",P.lineWidth=3;for(let k=0;k<12;k++){const I=k*Math.PI/6;P.beginPath(),P.moveTo(64+43*Math.sin(I),64-43*Math.cos(I)),P.lineTo(64+49*Math.sin(I),64-49*Math.cos(I)),P.stroke()}P.lineWidth=4,P.beginPath(),P.moveTo(64,64),P.lineTo(42,45),P.moveTo(64,64),P.lineTo(35,78),P.stroke(),P.fillStyle="#79372e",P.beginPath(),P.arc(64,64,4,0,Math.PI*2),P.fill()})),transparent:!0,roughness:.65,side:fe})),b=i(new ve(.56,.56));for(const P of[-1,1])ze.forEach((k,I)=>{if((I+(P>0?0:2)+n.floor-1)%4===0){const K=[0,P>0?-Math.PI/2:Math.PI/2,0];s(g,v[(I+n.floor)%3],[P*12.625,2.12,k],K),s(b,p,[P*12.74,3.08,k+2.9],K),t(P*12.57,1.48,k,.38,.075,3.94,"wood"),t(P*11.45,.79,k,.75,.13,1.72,"wood",!0);for(const Q of[-.27,.27])for(const et of[-.7,.7])t(P*11.45+Q,.38,k+et,.065,.74,.065,"metal");t(P*11.45,.88,k+.35,.37,.07,.47,"red"),t(P*11.45,.92,k+.35,.33,.025,.43,"paper")}});const M=i(Ln(256,256,(P,k,I)=>{const F=Ze(340);for(let K=0;K<130;K++){const Q=F()*k,et=F()*I,L=5+F()*28;P.strokeStyle="rgba(190,218,222,"+(.12+F()*.34)+")",P.lineWidth=.5+F()*1.2;for(const V of[-I,0,I])P.beginPath(),P.moveTo(Q,et+V),P.lineTo(Q-2,et+L+V),P.stroke()}for(let K=0;K<55;K++){const Q=F()*k,et=F()*I,L=.8+F()*2;P.fillStyle="rgba(197,219,225,.24)",P.beginPath(),P.ellipse(Q,et,L*.65,L,0,0,Math.PI*2),P.fill()}}));M.wrapS=M.wrapT=Nn,n.rainMap=M;const y=i(new ve(2.18,1.82)),A=i(new Dn({map:M,transparent:!0,opacity:.48,depthWrite:!1,side:fe})),S=new Un(y,A,ze.length*2*3),D=new de;let w=0;for(const P of[-1,1])for(const k of ze)for(let I=-1;I<=1;I++)D.position.set(P*12.852,2.22,k+I*2.65),D.rotation.set(0,P>0?-Math.PI/2:Math.PI/2,0),D.updateMatrix(),S.setMatrixAt(w++,D.matrix);S.instanceMatrix.needsUpdate=!0,e.add(S);const _=i($1()),x=i(new ve(2.8,2.6)),C=i(new Dn({map:_,color:10671065,transparent:!0,opacity:.13,blending:Po,depthWrite:!1,side:fe}));for(let P=-22;P<=22;P+=4)s(x,C,[0,3.46,P],[Math.PI/2,0,0]);const z=i(new me),W=[];for(let P=0;P<340;P++)W.push((f()-.5)*5.1,.3+f()*3.1,(f()-.5)*47);z.setAttribute("position",new Vt(W,3));const R=i(new qi({color:13031893,map:_,size:.018,transparent:!0,opacity:.35,depthWrite:!1,sizeAttenuation:!0}));n.dust=new Sr(z,R),e.add(n.dust)}const ig=new URL(""+new URL("floor-diff-DKCgBnA_.jpg",import.meta.url).href,import.meta.url).href,sg=new URL(""+new URL("floor-nor_gl-CiDczAO5.jpg",import.meta.url).href,import.meta.url).href,rg=new URL(""+new URL("floor-rough-I7qReAP_.jpg",import.meta.url).href,import.meta.url).href,og=new URL(""+new URL("wall-diff-qAJA_YIc.jpg",import.meta.url).href,import.meta.url).href,ag=new URL(""+new URL("wall-nor_gl-C2V0SZ9c.jpg",import.meta.url).href,import.meta.url).href,cg=new URL(""+new URL("wall-rough-CeifQS7b.jpg",import.meta.url).href,import.meta.url).href,lg=new URL(""+new URL("wood-diff-CPC0paOh.jpg",import.meta.url).href,import.meta.url).href,hg=new URL(""+new URL("wood-nor_gl-B5_iXAKC.jpg",import.meta.url).href,import.meta.url).href,dg=new URL(""+new URL("wood-rough-CTW5L4Ps.jpg",import.meta.url).href,import.meta.url).href;let pr;function Eh(){if(pr)return pr;const n=new rf,t=(i,s=!1,r=[1,1])=>{const o=n.load(i);return o.wrapS=o.wrapT=Nn,o.repeat.set(...r),o.anisotropy=4,s&&(o.colorSpace=xe),o},e=(i,s,r,o)=>({map:t(i,!0,o),normalMap:t(s,!1,o),roughnessMap:t(r,!1,o)});return pr={floor:e(ig,sg,rg,[13.2,26.2]),wall:e(og,ag,cg,[1,1]),wood:e(lg,hg,dg,[1,1])},pr}function yl(n,t=!1){n.onBeforeCompile=e=>{const i=t?`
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
    `)},n.customProgramCacheKey=()=>t?"projected-wood":"projected-plaster"}function ug(n){n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`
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
    `)},n.customProgramCacheKey=()=>"panoramic-windows"}function fg(n){const t=R=>(n.resources.push(R),R);n.roomAnchors=[],n.roomLights=[];for(let R=0;R<2;R++)n.roomLights.push(n.point(0,3.28,0,14017499,0,7));const e={ivory:[14076072,.58,0],brass:[10453072,.39,.58],enamel:[6585206,.42,.28],linen:[10135970,.94,0],velvet:[7351088,.97,0],vessel:[5405826,.22,.24],paint:[9921370,.75,0]};for(const[R,[P,k,I]]of Object.entries(e))n.mats[R]=t(new be({color:P,roughness:k,metalness:I}));const i={round:t(new Ge(1,1,1,16)),ball:t(new Ns(1,14,10)),ring:t(new Ai(1,.085,8,24)),flask:t(new qa([new ht(.05,0),new ht(.085,.025),new ht(.078,.105),new ht(.03,.2),new ht(.028,.28),new ht(.039,.29)],14))},s=new Map,r=new de,o=new O(0,1,0);function a(R,P,k,I,F,K,Q,et,L){const V=R+"_"+P;s.has(V)||s.set(V,[]),r.position.set(k,I,F),r.scale.set(K,Q,et),r.quaternion.identity(),L?.isQuaternion?r.quaternion.copy(L):L&&r.rotation.set(...L),r.updateMatrix(),s.get(V).push(r.matrix.clone())}function c(R,P,k,I){const F=new O(...P),K=new O(...k),Q=K.clone().sub(F),et=Q.length(),L=new Zn().setFromUnitVectors(o,Q.normalize());F.addScaledVector(Q,et*.5),a("round",R,F.x,F.y,F.z,I,et,I,L)}const l=(R,P,k,I,F,K,Q,et,L,V=!1)=>n.block(R*k,I,P+F,K,Q,et,L,V);function h(R,P){const k=document.createElement("canvas");k.width=512,k.height=256;const I=k.getContext("2d");if(I.fillStyle="#b6aa8c",I.fillRect(0,0,512,256),I.fillStyle="#334c45",I.fillRect(12,12,488,48),I.fillStyle="#e3d5b0",I.font="bold 25px Georgia",I.textAlign="center",I.fillText(R,256,45,460),I.strokeStyle="#6c6551",I.lineWidth=3,I.strokeRect(13,68,486,175),I.fillStyle="#536657",I.strokeStyle="#536657",I.lineWidth=4,P===1||P===6){for(let K=0;K<5;K++)I.beginPath(),I.moveTo(44,101+K*23),I.lineTo(460,101+K*23),I.stroke();for(let K=0;K<8;K++){const Q=66+K*52,et=101+K*3%5*11.5;I.beginPath(),I.ellipse(Q,et,11,7,-.3,0,Math.PI*2),I.fill(),I.fillRect(Q+8,et-31,3,32)}}else if(P===2){const K=["#97584a","#b38a54","#71846a","#537c82","#625c79","#916474"];for(let Q=0;Q<6;Q++){const et=Q*Math.PI/3;I.fillStyle=K[Q],I.beginPath(),I.moveTo(256,155),I.arc(256,155,74,et,et+Math.PI/3),I.closePath(),I.fill()}}else if(P===4)for(let K=0;K<3;K++){const Q=85+K*170;I.beginPath(),I.arc(Q,155,38,0,Math.PI*2),I.stroke();for(let et=0;et<3;et++)I.beginPath(),I.ellipse(Q,155,51,15,et*Math.PI/3,0,Math.PI*2),I.stroke()}else for(let K=0;K<4;K++){const Q=47+K*110;I.strokeRect(Q,96,78,100);for(let et=0;et<4;et++)I.fillRect(Q+9,110+et*19,45+et%2*15,3)}const F=t(new xi(k));return F.colorSpace=xe,t(new be({map:F,roughness:.9,side:fe}))}const d=["SƠ ĐỒ LỚP HỌC","NHẠC LÝ","MỸ THUẬT","HƯỚNG DẪN Y TẾ","THÍ NGHIỆM","DANH MỤC SÁCH","CHƯƠNG TRÌNH BIỂU DIỄN","PHÒNG MÁY","MỤC LỤC HỒ SƠ"].map((R,P)=>h(R,P)),f=t(new ve(2.2,1.15)),u=d.map(()=>[]),m=new de,v=Eh();function g(R,P,k,I){const F={};for(const K of["map","normalMap","roughnessMap"])F[K]=t(R[K].clone()),F[K].repeat.set(...P);return t(new be({...F,color:k,roughness:I,normalScale:new ht(.42,.42)}))}const p=g(v.wood,[6.3,7.5],new Wt().setRGB(2.1,1.9,1.7),.8),b=g(v.floor,[4.85,5.65],14541272,.9),M=g(v.wall,[4.85,5.65],new Wt().setRGB(1.35,1.55,1.5),.65),y=[p,b,M],A=y.map(()=>[]),S=t(new ve(9.7,11.3));function D(R,P){const k=(I,F,K,Q,et,L,V,it=!1)=>l(R,P,I,F,K,Q,et,L,V,it);k(12.13,1.08,2.65,.75,2.15,2.55,"wood",!0),k(11.71,1.61,2.65,.08,.78,2.3,"dark"),k(11.5,.93,2.65,.56,.15,2.55,"wood"),k(11.49,1.04,2.65,.48,.08,2.37,"ivory");for(let I=0;I<28;I++){const F=1.51+I*.0845;k(11.49,1.089,F,.46,.014,.007,"dark"),![2,6].includes(I%7)&&I<27&&k(11.62,1.12,F+.04,.24,.045,.043,"ink")}k(11.63,1.36,2.65,.22,.06,1.12,"wood");for(let I=-1;I<=1;I++)k(11.57,.14,2.65+I*.19,.25,.045,.07,"brass");k(10.82,.52,2.65,.53,.14,1.34,"linen",!0);for(const I of[2.15,3.15])for(const F of[10.63,11.01])k(F,.26,I,.065,.49,.065,"wood")}function w(R,P){for(const k of[-3.2,3.2]){const I=R*8.5,F=P+k;c("wood",[I-.46,0,F-.42],[I,2.23,F],.044),c("wood",[I+.46,0,F+.42],[I,2.23,F],.044),c("wood",[I+R*.64,0,F],[I,1.93,F],.045),l(R,P,8.5,1.43,k,.13,1.12,.93,"paper"),l(R,P,8.5,.86,k,.34,.085,1.12,"wood"),l(R,P,8.42,1.55,k,.04,.38,.63,"paint"),l(R,P,8.4,1.38,k-.17,.045,.21,.32,"panel"),l(R,P,8.39,1.28,k+.15,.045,.13,.35,"enamel"),l(R,P,8.5,.06,k,.85,.1,.82,"wood",!0),l(R,P,11.7,.85,k,.85,.13,1.5,"wood",!0);for(let K=0;K<3;K++)a("round","ivory",R*11.7,1.01,P+k+(K-1)*.39,.12,.22,.12),c("wood",[R*11.7,1.02,P+k+(K-1)*.39],[R*11.73,1.48,P+k+(K-1)*.39],.015)}}function _(R,P){for(const k of[-3.15,3.15]){const I=(F,K,Q,et,L,V,it,N=!1)=>l(R,P,F,K,k+Q,et,L,V,it,N);I(8.8,.48,0,2.28,.14,1.02,"enamel",!0),I(8.8,.61,0,2.12,.16,.94,"ivory"),I(8.65,.73,0,1.68,.09,.91,"linen"),a("ball","ivory",R*9.55,.77,P+k,.23,.105,.39);for(const F of[7.78,9.82])for(const K of[-.38,.38])I(F,.25,K,.065,.48,.065,"brass"),a("ball","ink",R*F,.09,P+k+K,.095,.085,.065);for(const F of[7.68,9.92]){I(F,.77,0,.065,.065,1.02,"brass");for(const K of[-.44,.44])I(F,.66,K,.06,.5,.06,"brass")}I(11.7,.82,0,.75,.15,1.1,"enamel",!0),I(11.7,.4,0,.6,.7,.93,"ivory"),I(11.29,.59,0,.055,.075,.34,"brass"),I(11.7,1.02,0,.34,.23,.43,"ivory")}}function x(R,P){const k=R*11.5,I=P-3.45;a("round","wood",k,.08,I,.41,.16,.41),a("round","brass",k,.55,I,.065,.91,.065),a("ball","enamel",k,1.24,I,.34,.34,.34),a("ring","brass",k,1.24,I,.39,.39,.39,[0,0,.43]),a("ring","brass",k,1.24,I,.345,.345,.345,[Math.PI/2,0,0]),l(R,P,11.5,.1,-3.45,.9,.18,.9,"wood",!0)}function C(R,P){const k=(L,V,it,N,j,J,gt,vt=!1)=>l(R,P,L,V,it,N,j,J,gt,vt);k(11.85,.2,0,2.05,.4,9.3,"wood",!0),k(10.68,.09,0,.48,.18,4.3,"wood"),k(12.48,1.95,0,.14,2.8,8.8,"dark");const I=document.createElement("canvas");I.width=512,I.height=256;const F=I.getContext("2d"),K=F.createLinearGradient(0,0,0,256);K.addColorStop(0,"#273d4a"),K.addColorStop(1,"#78918a"),F.fillStyle=K,F.fillRect(0,0,512,256),F.fillStyle="#d5c7a1",F.beginPath(),F.arc(360,55,29,0,Math.PI*2),F.fill(),F.fillStyle="#273b40";for(let L=0;L<12;L++)F.fillRect(L*47,140+Math.sin(L*2.3)*23,45,116);F.fillStyle="#b1a27c";for(let L=0;L<20;L++)F.fillRect(9+L*26,182+Math.sin(L)*8,4,8);const Q=t(new xi(I));Q.colorSpace=xe;const et=new te(t(new ve(4,2.45)),t(new be({map:Q,roughness:.95,side:fe})));et.position.set(R*12.39,1.94,P),et.rotation.y=R>0?-Math.PI/2:Math.PI/2,n.group.add(et);for(const L of[-1,1]){const V=t(new ve(2.5,2.75,48,12)),it=V.attributes.position;for(let J=0;J<it.count;J++){const gt=it.getX(J),vt=it.getY(J);it.setZ(J,.07*Math.cos(gt*18)+.025*Math.cos(gt*36)+.025*Math.sin(vt*2))}V.computeVertexNormals();const N=n.mats.velvet;N.side=fe;const j=new te(V,N);j.position.set(R*12.29,1.98,P+L*3.22),j.rotation.y=R>0?-Math.PI/2:Math.PI/2,n.group.add(j),k(12.16,1.75,L*4.39,.23,2.8,.18,"brass")}k(12.18,3.26,0,.23,.3,9.05,"velvet"),k(12.04,3.09,0,.15,.055,8.9,"brass");for(let L=-4;L<=4;L++)a("round","brass",R*10.95,.44,P+L*.92,.105,.07,.105),a("ball","warm",R*10.95,.49,P+L*.92,.065,.055,.065);for(const L of[6.2,7.8,9.3])for(const V of[-3.3,-2.15,2.15,3.3])n.roundBlock(R*L,.46,P+V,.6,.13,.63,"velvet",!0),n.roundBlock(R*(L-.26),.78,P+V,.11,.58,.63,"wood"),k(L,.23,V,.08,.42,.42,"metal")}function z(R,P){const k=document.createElement("canvas");k.width=256,k.height=128;const I=k.getContext("2d");I.fillStyle="#23484a",I.fillRect(0,0,256,128),I.fillStyle="#8bb8ac",I.font="bold 15px Arial",I.fillText("HỒ SƠ / 09",12,23);for(let et=0;et<6;et++)I.fillRect(12,36+et*13,55+et*37%155,3);const F=t(new xi(k));F.colorSpace=xe;const K=t(new Dn({map:F,side:fe})),Q=t(new ve(.65,.4));for(const et of[-3.4,3.4])for(const L of[7.55,8.95]){l(R,P,L,1.02,et,.38,.08,.56,"metal"),l(R,P,L,1.19,et,.09,.3,.09,"metal"),l(R,P,L,1.56,et,.12,.61,.88,"ink"),l(R,P,L-.075,1.56,et,.035,.49,.75,"enamel"),l(R,P,L-.095,1.56,et,.022,.4,.65,"cold");const V=new te(Q,K);V.position.set(R*(L-.11),1.56,P+et),V.rotation.y=R>0?-Math.PI/2:Math.PI/2,n.group.add(V),l(R,P,L-.38,1.015,et,.31,.035,.7,"ink");for(let it=-2;it<=2;it++)l(R,P,L-.38,1.04,et+it*.12,.22,.012,.085,"metal");c("metal",[R*(L+.05),1.03,P+et],[R*(L+.22),.95,P+et+.26],.012)}}function W(R,P){for(const k of[-3.4,3.4]){for(let K=0;K<3;K++){const Q=R*(7.5+K*.66),et=P+k;a("flask","vessel",Q,.98,et,1,1,1),a("round","brass",Q,1.275,et,.043,.025,.043)}const I=R*10.85,F=P+k;a("round","ink",I,1.41,F,.24,.035,.24),c("brass",[I,1.42,F],[I,1.83,F],.027),c("brass",[I,1.83,F],[I-R*.24,1.83,F],.027),c("brass",[I-R*.24,1.83,F],[I-R*.24,1.69,F],.027)}}for(const R of[-1,1])ze.forEach((P,k)=>{const I=(k+(R>0?0:2)+n.floor-1)%4,F=I===0?0:I===1?R<0&&n.floor===1?6:n.floor:I===2?R<0?8:5:R<0?7:4,K=I===3||I===1&&n.floor===3?2:I===1&&n.floor===2?1:0;m.position.set(R*8.05,.004,P),m.rotation.set(-Math.PI/2,0,0),m.updateMatrix(),A[K].push(m.matrix.clone()),n.roomAnchors.push({x:R*8.7,z:P,color:n.floor===2?16765600:12179929});for(const Q of[6.6,10.7])n.block(R*Q,3.57,P,.72,.12,2.18,"metal",!1,!1),n.block(R*Q,3.49,P,.53,.045,1.93,n.floor===2?"warm":"cold",!1,!1);for(const Q of[-1,1]){const et=P+Q*5.86;n.block(R*8.1,2.12,et,2.46,1.4,.09,"wood"),m.position.set(R*8.1,2.12,et-Q*.055),m.rotation.set(0,Q>0?Math.PI:0,0),m.updateMatrix(),u[F].push(m.matrix.clone())}I===1&&(R<0&&n.floor===1?C:[null,D,w,_][n.floor])(R,P),I===2&&R>0&&x(R,P),I===3&&(R<0?z:W)(R,P)});u.forEach((R,P)=>{const k=new Un(f,d[P],R.length);R.forEach((I,F)=>k.setMatrixAt(F,I)),k.instanceMatrix.needsUpdate=!0,k.receiveShadow=!0,n.group.add(k)}),A.forEach((R,P)=>{if(!R.length)return;const k=new Un(S,y[P],R.length);R.forEach((I,F)=>k.setMatrixAt(F,I)),k.instanceMatrix.needsUpdate=!0,k.receiveShadow=!0,n.group.add(k)});for(const[R,P]of s){const[k,I]=R.split("_"),F=new Un(i[k],n.mats[I],P.length);P.forEach((K,Q)=>F.setMatrixAt(Q,K)),F.instanceMatrix.needsUpdate=!0,F.castShadow=!0,F.receiveShadow=!0,n.group.add(F)}}function pg(n){const t=h=>(n.resources.push(h),h),e=[];for(const h of[-1,1])for(const d of ze)e.push([h*8.65,d]);for(const h of[-20,-8,4,16])e.push([0,h]);const i=t(new Ge(1,1,1,16)),s=new Un(i,n.mats.metal,e.length*3),r=new Nr;r.moveTo(.08,-.035),r.lineTo(.43,-.105),r.quadraticCurveTo(.6,-.1,.64,-.045),r.lineTo(.59,.075),r.lineTo(.3,.055),r.lineTo(.08,.035),r.closePath();const o=t(new Xa(r,{depth:.018,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.008,bevelThickness:.006,curveSegments:5}));o.rotateX(Math.PI/2);const a=new Un(o,n.mats.panel,e.length*3),c=new de;e.forEach(([h,d],f)=>{for(const[u,m,v,g]of[[0,3.61,.18,.1],[1,3.46,.034,.26],[2,3.3,.13,.12]])c.position.set(h,m,d),c.rotation.set(0,0,0),c.scale.set(v,g,v),c.updateMatrix(),s.setMatrixAt(f*3+u,c.matrix)}),s.instanceMatrix.needsUpdate=!0,s.receiveShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,n.group.add(s,a);const l=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return h=>{for(let d=0;d<e.length;d++){const[f,u]=e[d],m=d*1.71,v=n.floor===3?.25:n.floor===2?.75:1.2,g=m+(l?0:v*h+.45*Math.sin(h*.23+m));for(let p=0;p<3;p++)c.position.set(f,3.3,u),c.rotation.set(0,g+p*Math.PI*2/3,0),c.scale.setScalar(1),c.updateMatrix(),a.setMatrixAt(d*3+p,c.matrix)}a.instanceMatrix.needsUpdate=!0}}const Ar=[{title:"Sổ trực ngày 12",text:"Cô giám thị dặn khóa cổng lúc mười giờ. Hôm nay đồng hồ hành lang dừng ở 21 giờ 09. Chuông vẫn vang sau khi cầu dao đã ngắt."},{title:"Danh sách lớp 9A",text:"Tên Hanako được viết thêm ở cuối danh sách bằng mực đỏ. Cả lớp quả quyết chỗ ngồi cạnh cửa sổ vốn luôn bỏ trống."},{title:"Mẩu giấy trong ngăn bàn",text:"Nếu nghe tiếng bước chân ở cầu thang, hãy nhìn xuống sàn. Đừng mở cửa chỉ vì người bên ngoài gọi đúng tên bạn."},{title:"Biên bản phòng lưu trữ",text:"Tầng hai đổi vị trí các phòng sau mỗi hồi chuông. Người giữ kho ghi lại tám cánh cửa, nhưng sơ đồ cũ chỉ có bảy."},{title:"Bản nhạc thiếu trang",text:"Trang cuối chỉ còn năm dấu chấm. Người chơi đàn nói mỗi dấu sáng lên khi một chiếc ấn được mang về cổng."},{title:"Ghi chú của họa sĩ",text:"Bức tranh cửa sổ đã đổi cảnh ba lần trong một đêm. Ở lần cuối, người đứng ngoài mưa chính là tôi."},{title:"Sổ bàn giao y tế",text:"Phòng y tế nhận ba học sinh sau giờ đóng cổng. Không ai có trong danh sách. Trên giường thứ tư chỉ có một chiếc khăn còn ấm."},{title:"Báo cáo máy phát",text:"Mạch điện không đủ tải cho cả ba tầng. Những ngọn đèn ở tầng cuối sáng ngay cả khi máy phát đã ngừng."},{title:"Lời nhắn cuối ca",text:"Mang đủ năm ấn đến cổng. Nếu đã nghe chuông lần thứ ba, hãy đi ngay. Tôi sẽ đợi ở phía bên kia."}];function mg(n){const t=r=>(n.resources.push(r),r),e=t(new ve(.72,.48)),i=t(new kr(.065)),s=t(new be({color:15318137,emissive:10182696,emissiveIntensity:1.6}));n.notes=[];for(let r=0;r<3;r++){const o=(n.floor-1)*3+r,a=Ar[o],c=r===1?-1:1,l=ze[(r*2+n.floor-1)%4],h=r===2?-1:1,d=l+h*5.85,f=c*4.85,u=document.createElement("canvas");u.width=256,u.height=160;const m=u.getContext("2d"),v=Ze(o+47);m.fillStyle="#c5b390",m.fillRect(0,0,256,160),m.fillStyle="#665443",m.fillRect(15,14,226,3);for(let y=0;y<9;y++)m.fillStyle="rgba(69,56,42,"+(.3+v()*.3)+")",m.fillRect(17,28+y*12,110+v()*110,2);m.fillStyle="#803f36",m.beginPath(),m.arc(226,137,9,0,Math.PI*2),m.fill();const g=t(new xi(u));g.colorSpace=xe;const p=t(new be({map:g,roughness:.9,side:fe}));n.block(f,1.57,d,.82,.58,.075,"wood");const b=new te(e,p);b.position.set(f,1.57,d-h*.045),b.rotation.y=h>0?Math.PI:0,n.group.add(b);const M=new te(i,s);M.position.set(f,1.99,d-h*.2),n.group.add(M),n.notes.push({id:o,entry:a,pos:{x:f,z:l+h*5.2},marker:M,baseY:1.99})}}let wo,So,mr;function Th(n=!1){if(n?So:wo)return n?So:wo;const t=64,e=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const a=(o+.5)/t*2-1,c=(r+.5)/t*2-1,l=n?Math.hypot(a,c):Math.hypot(Math.max(0,Math.abs(a)-.6),Math.max(0,Math.abs(c)-.6))/.4,h=n?Math.max(0,1-l*l)**2:1-Jn.smoothstep(l,0,1),d=(r*t+o)*4,f=Math.round(h*255);e.set([f,f,f,255],d)}const i=new Ti(e,t,t,Ce);i.magFilter=i.minFilter=Ve,i.needsUpdate=!0;const s=new Dn({color:1119513,alphaMap:i,transparent:!0,opacity:n?.42:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return n?So=s:wo=s,s}function gg(n){const t=new ve(1,1);t.rotateX(-Math.PI/2),n.resources.push(t);const e=new Un(t,Th(),n.solids.length),i=new de;n.solids.forEach((s,r)=>{i.position.set((s.minX+s.maxX)/2,.009,(s.minZ+s.maxZ)/2),i.scale.set(s.maxX-s.minX+.5,1,s.maxZ-s.minZ+.5),i.updateMatrix(),e.setMatrixAt(r,i.matrix)}),e.instanceMatrix.needsUpdate=!0,e.renderOrder=1,n.group.add(e)}function ya(){mr||(mr=new ve(1,1),mr.rotateX(-Math.PI/2));const n=new te(mr,Th(!0));return n.position.y=.016,n.scale.set(.88,1,.74),n.renderOrder=2,n}function _g(n){const t=new he;n.group.add(t);const e=new hn(.085,2.62,2.39,3,.025),i=new hn(.025,1.64,1.88,3,.012),s=new Qn(1,1,1);n.resources.push(e,i,s);const r=[],o=(c,l,h,d,f,u,m=1,v=1,g=1)=>{const p=new te(l,h);return p.position.set(d,f,u),p.scale.set(m,v,g),p.castShadow=!0,p.receiveShadow=!0,c.add(p),p};for(const c of[-1,1])for(const l of ze){const h=new he,d=c*3.05,f=l+1.2;h.position.set(d,0,f),t.add(h),o(h,e,n.mats.wood,0,1.34,-1.195);for(const u of[-1,1])o(h,i,n.mats.panel,u*.048,1.55,-1.195),o(h,s,n.mats.trim,u*.056,.67,-1.195,.025,.045,2.06),o(h,s,n.mats.metal,u*.079,1.15,-2.04,.07,.18,.12),o(h,s,n.mats.trim,u*.14,1.17,-1.97,.09,.045,.24);for(const u of[.42,2.26])n.block(d,u,f,.13,.18,.12,"metal",!1,!1);r.push({hinge:h,x:d,z:l,side:c,amount:1,away:0,closed:!1,bounds:{minX:d-.065,maxX:d+.065,minZ:l-1.2,maxZ:l+1.2}})}let a=0;return{tick(c,l,h=[]){if(c-a<.04)return;const d=Math.min(.12,Math.max(.04,c-a));a=c;for(const f of r){const u=b=>b&&Math.hypot(b.x-f.x,b.z-f.z)<2.9,m=u(l)||h.some(b=>u(b.pos));f.away=m?0:f.away+d;const v=f.away<2.2?1:0,g=d*1.55;f.amount+=Jn.clamp(v-f.amount,-g,g);const p=f.amount*f.amount*(3-2*f.amount);f.hinge.rotation.y=-f.side*p*(Math.PI/2-.035),f.closed=f.amount<.22}},visible(c,l){return!r.some(h=>h.closed&&Sh(c,l,h.bounds))},canMove(c,l,h){return!r.some(d=>d.closed&&wh(c,l,h,d.bounds))}}}function vg(){const n=document.createElement("canvas");n.width=2048,n.height=256;const t=n.getContext("2d"),e=Ze(122),i=t.createLinearGradient(0,0,0,256);i.addColorStop(0,"#142837"),i.addColorStop(.65,"#425766"),i.addColorStop(1,"#35454b"),t.fillStyle=i,t.fillRect(0,0,2048,256);const s=t.createRadialGradient(1430,51,12,1430,51,68);s.addColorStop(0,"rgba(169,190,186,.36)"),s.addColorStop(1,"rgba(169,190,186,0)"),t.fillStyle=s,t.fillRect(1360,0,140,122),t.fillStyle="#b4bcb1",t.beginPath(),t.arc(1430,51,19,0,Math.PI*2),t.fill();for(let o=0;o<40;o++){const a=e()*2048,c=18+e()*100;t.fillStyle="rgba(117,139,148,.08)",t.beginPath(),t.ellipse(a,c,35+e()*100,2+e()*5,0,0,Math.PI*2),t.fill()}for(let o=0;o<2;o++){t.fillStyle=o?"#23333c":"#30444e";for(let a=-20;a<2048;){const c=18+e()*39,l=22+e()*(o?57:81),h=256-l;if(t.fillRect(a,h,c,256-h),e()>.55&&t.fillRect(a+c*.35,h-6,c*.3,8),o){t.fillStyle="rgba(175,155,108,.43)";for(let d=a+4;d<a+c-3;d+=7)for(let f=h+7;f<252;f+=9)e()>.64&&t.fillRect(d,f,2,3);t.fillStyle="#23333c"}a+=c+2+e()*7}}const r=new xi(n);return r.colorSpace=xe,r}function bl(n){const t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#263630",e.fillRect(0,0,256,96),e.strokeStyle="#9a8662",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle="#eee0bc",e.font="bold 38px Georgia",e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,49);const i=new xi(t);return i.colorSpace=xe,i}class wl{constructor(t,e){this.group=new he,t.add(this.group),this.floor=e,this.solids=[],this.batches={},this.roundBatches={},this.nav=K1(),this.spots=bh(),this.hideSpots=[],this.rng=Ze(400+e),this.resources=[],this.flickers=[],this.reducedMotion=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;const i={wall:10656387,panel:4215629,wood:7624001,dark:4470060,metal:4740950,board:3164992,glass:2309196,trim:9140314,paper:12431508,warm:15980706,cold:13034719,red:10699575,ink:2239532};this.mats={};for(const[h,d]of Object.entries(i)){const f={warm:12684109,cold:7513761,red:4396816,glass:1057586}[h];this.mats[h]=new be({color:d,roughness:h==="glass"?.27:.83,metalness:h==="metal"?.45:.05,emissive:f||0,emissiveIntensity:f?.85:0}),this.resources.push(this.mats[h])}const s=Eh(),r=vg();e===2&&this.mats.panel.color.set(3492688),e===3&&this.mats.panel.color.set(5325887),Object.assign(this.mats.wall,s.wall),this.mats.wall.color.set(13681315),this.mats.wall.normalScale.set(.55,.55),this.mats.wall.roughness=1,yl(this.mats.wall),Object.assign(this.mats.wood,s.wood),this.mats.wood.color.setRGB(2.2,2,1.75),this.mats.wood.normalScale.set(.45,.45),this.mats.wood.roughness=.85,yl(this.mats.wood,!0),this.mats.glass.map=r,this.mats.glass.color.set(16777215),this.mats.glass.emissiveMap=r,this.mats.glass.emissive.set(16777215),this.mats.glass.emissiveIntensity=.45,this.mats.glass.metalness=0,ug(this.mats.glass),this.resources.push(r);const o=new be({...s.floor,roughness:.72,color:13884886,normalScale:new ht(.65,.65)});this.resources.push(o);const a=new Qn(1,1,1);this.resources.push(a),this.box=a;const c=new te(a,o);c.position.y=-.12,c.scale.set(26.4,.24,52.4),c.receiveShadow=!0,this.group.add(c),this.shell(),this.doors=_g(this),this.rooms(),fg(this),ng(this),mg(this),this.flush(),gg(this),this.fans=pg(this),this.fans(0);const l=this.nav;this.next=(h,d)=>J1(h,d,l,(f,u)=>this.visible(f,u))}block(t,e,i,s,r,o,a,c=!1,l=!0){const h=a+"_"+l;(this.batches[h]??=[]).push([t,e,i,s,r,o]),c&&e-r/2<1.7&&e+r/2>.1&&this.solids.push({minX:t-s/2,maxX:t+s/2,minZ:i-o/2,maxZ:i+o/2})}roundBlock(t,e,i,s,r,o,a,c=!1){(this.roundBatches[a]??=[]).push([t,e,i,s,r,o]),c&&e-r/2<1.7&&e+r/2>.1&&this.solids.push({minX:t-s/2,maxX:t+s/2,minZ:i-o/2,maxZ:i+o/2})}flush(){const t=new de;for(const[i,s]of Object.entries(this.batches)){const[r,o]=i.split("_"),a=new Un(this.box,this.mats[r],s.length);s.forEach(([c,l,h,d,f,u],m)=>{t.position.set(c,l,h),t.scale.set(d,f,u),t.updateMatrix(),a.setMatrixAt(m,t.matrix)}),a.castShadow=o==="true",a.receiveShadow=!0,a.instanceMatrix.needsUpdate=!0,this.group.add(a)}const e=new hn(1,1,1,2,.07);this.resources.push(e);for(const[i,s]of Object.entries(this.roundBatches)){const r=new Un(e,this.mats[i],s.length);s.forEach(([o,a,c,l,h,d],f)=>{t.position.set(o,a,c),t.scale.set(l,h,d),t.updateMatrix(),r.setMatrixAt(f,t.matrix)}),r.castShadow=!0,r.receiveShadow=!0,r.instanceMatrix.needsUpdate=!0,this.group.add(r)}}sign(t,e,i,s,r){const o=bl(t),a=new ve(1.35,.5),c=new Dn({map:o,side:fe});this.resources.push(o,a,c);const l=new te(a,c);l.position.set(e,i,s),l.rotation.y=r>0?-Math.PI/2:Math.PI/2,this.group.add(l)}point(t,e,i,s,r,o){const a=new Er(s,r,o,2);return a.position.set(t,e,i),this.group.add(a),a}shell(){const t=this.block.bind(this);t(0,3.72,0,26.4,.18,52.4,"wall",!1,!1),t(0,1.8,-26,6.4,3.6,.25,"wall",!0),t(0,1.8,26,6.4,3.6,.25,"wall",!0),t(0,1.5,25.82,2.8,3,.12,"dark");for(const o of[-1.48,1.48])t(o,1.55,25.72,.17,3.1,.2,"trim");t(0,3.08,25.72,3.1,.19,.2,"trim");for(let o=-5;o<=5;o++)t(o*.23,1.5,25.68,.035,2.8,.06,"metal");t(0,3.36,25.61,1.15,.2,.1,"red");const e=bl("EXIT"),i=new ve(1.12,.4),s=new Dn({map:e,side:fe});this.resources.push(e,i,s);const r=new te(i,s);r.position.set(0,3.13,25.59),r.rotation.y=Math.PI,this.group.add(r);for(const o of[-1,1]){t(o*13.1,1.8,0,.22,3.6,48.3,"wall",!0),t(o*12.95,.5,0,.08,1,48,"panel"),t(o*12.89,1.02,0,.08,.08,48,"trim"),t(o*3.05,1.8,-25,.2,3.6,2,"wall",!0),t(o*3.05,1.8,25,.2,3.6,2,"wall",!0),ze.forEach((a,c)=>{t(o*3.05,1.8,a-3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,1.8,a+3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,3.18,a,.2,.84,2.6,"wall",!0);for(const l of[-1.28,1.28])t(o*2.94,1.39,a+l,.18,2.78,.12,"wood");t(o*2.94,2.76,a,.18,.16,2.7,"wood");for(const l of[-1,1])t(o*2.92,.48,a+l*3.65,.08,.96,4.65,"panel"),t(o*2.87,1,a+l*3.65,.09,.07,4.65,"trim");this.sign("P "+(this.floor*100+c*2+(o>0?1:2)),o*2.79,3.14,a,o);for(let l=-1;l<=1;l++){const h=a+l*2.65;t(o*12.95,2.22,h,.08,2.07,2.42,"dark"),t(o*12.89,2.22,h,.06,1.86,2.22,"glass"),t(o*12.83,2.22,h,.07,.055,2.25,"trim"),t(o*12.83,2.22,h,.07,1.88,.055,"trim"),t(o*12.8,1.18,h,.38,.1,2.48,"wood")}t(o*2.7,1.18,a-3.75,.42,2.36,2.55,"metal",!0),this.hideSpots.push({x:o*2.08,z:a-3.75,side:o});for(let l=0;l<3;l++){const h=a-4.59+l*.84;t(o*2.46,1.18,h,.07,2.2,.79,"panel");for(let d=0;d<3;d++)t(o*2.41,1.87-d*.11,h,.028,.035,.49,"ink");t(o*2.39,1.08,h+.22,.08,.16,.045,"trim")}t(o*2.91,1.88,a+3.5,.09,1.03,.93,"dark"),t(o*2.85,1.88,a+3.5,.04,.94,.85,"trim");for(let l=0;l<3;l++)t(o*2.81,1.9+l%2*.13,a+3.1+l*.37,.025,.53,.27,"paper")});for(const a of[-24,-12,0,12,24]){t(o*8.05,1.8,a,10.1,3.6,.18,"wall",!0);for(const c of[-1,1])t(o*8.05,.48,a+c*.11,10,.96,.06,"panel")}}for(let o=-22;o<=22;o+=4){if(t(0,3.57,o,1.25,.12,1.55,"metal"),(o+22)%12===0){const c=this.mats[(o+22)%24===0?"warm":"cold"].clone();this.resources.push(c);const l=new te(this.box,c);l.position.set(0,3.49,o),l.scale.set(.95,.055,1.3),this.group.add(l);const h=this.point(0,3.24,o,(o+22)%24===0?16762501:10145238,15,8.5);this.flickers.push({light:h,mat:c,base:15,glow:c.emissiveIntensity,phase:o+27})}else t(0,3.49,o,.95,.055,1.3,"cold");for(const c of[-2.68,2.68])t(c,.006,o,.065,.012,3.85,"trim",!1,!1)}for(let o=0;o<45;o++)t(this.rng()*4.7-2.35,.007,this.rng()*48-24,.018,.008,.05+this.rng()*.25,"panel",!1,!1)}desk(t,e){const i=this.block.bind(this),s=this.roundBlock.bind(this);s(t,.77,e,1.05,.13,.66,"wood",!0);for(const r of[-1,1])for(const o of[-1,1])i(t+r*.4,.38,e+o*.23,.07,.72,.07,"metal"),i(t+r*.4,.047,e+o*.23,.09,.09,.09,"ink");for(const r of[-1,1])i(t+r*.4,.25,e,.045,.045,.46,"metal");s(t,.44,e+.6,.56,.1,.51,"wood",!0),s(t,.78,e+.82,.56,.48,.09,"wood");for(const r of[-1,1])i(t+r*.2,.23,e+.6,.065,.43,.39,"metal"),i(t+r*.22,.67,e+.82,.045,.51,.045,"metal");this.rng()>.44&&(s(t+.12,.85,e,.32,.034,.41,"red"),i(t+.12,.87,e,.29,.024,.38,"paper"),i(t-.15,.85,e+.08,.025,.026,.28,"trim"))}shelf(t,e){const i=this.block.bind(this),s=Math.sign(t);i(t,1.2,e,.52,2.4,1.65,"dark",!0);for(let r=0;r<4;r++){i(t,.25+r*.55,e,.65,.075,1.72,"wood");for(let o=0;o<6;o++)i(t-s*.29,.48+r*.55,e-.65+o*.25,.16,.25+this.rng()*.17,.18,o%3===0?"red":"panel")}}filingCabinet(t,e,i){const s=this.block.bind(this),r=this.roundBlock.bind(this);r(t,1.13,e,.59,2.26,1.55,"metal",!0);for(let o=0;o<5;o++){const a=.26+o*.43;r(t-i*.31,a,e,.055,.38,1.43,"panel"),s(t-i*.35,a+.04,e,.035,.07,.28,"trim"),s(t-i*.35,a-.07,e,.035,.035,.34,"ink")}r(t,2.3,e,.52,.13,.83,"paper")}rooms(){const t=this.block.bind(this);for(const e of[-1,1])ze.forEach((i,s)=>{const r=(s+(e>0?0:2)+this.floor-1)%4;if(r===0){t(e*12.78,2.12,i,.12,1.25,3.9,"wood"),t(e*12.69,2.12,i,.06,1.06,3.65,"board");for(let o=0;o<2;o++)t(e*12.64,2.2-o*.22,i-.7,.015,.025,1.25-o*.35,"paper");for(let o=0;o<(this.floor===1?3:2);o++)for(const a of[-1,1])this.desk(e*(6.25+o*2.18),i+a*(this.floor===2?2.95:3.15))}else if(r!==1)if(r===2)if(e<0)for(const o of[-3.4,3.4])for(const a of[7.3,9.2,11.1])this.filingCabinet(e*a,i+o,e);else{for(let o=-2;o<=2;o++)o!==0&&this.shelf(e*8,i+o*1.75);this.shelf(e*11.6,i+3.5)}else for(const o of[-1,1]){const a=i+o*3.4;t(e*8.5,.91,a,3.4,.13,.91,"wood",!0);for(const c of[-1.4,1.4])for(const l of[-.32,.32])t(e*8.5+c,.44,a+l,.075,.85,.075,"metal");t(e*10.9,.65,a,1.05,1.3,1.35,"panel",!0),t(e*10.9,1.34,a,1.14,.1,1.43,"dark"),t(e*10.34,.89,a,.08,.08,.37,"trim")}})}tick(t,e,i=[]){this.doors.tick(t,e,i);for(const s of this.notes)s.marker.position.y=s.baseY+.025*Math.sin(t*1.8+s.id),s.marker.rotation.y=t*.7+s.id;if(t>=(this.nextFanUpdate||0)&&(this.fans(t),this.nextFanUpdate=t+.05),e&&this.roomLights&&t>=(this.nextLightUpdate||0)){this.nextLightUpdate=t+.2;const s=this.roomAnchors.map(r=>({a:r,d:Math.hypot(r.x-e.x,r.z-e.z)})).sort((r,o)=>r.d-o.d);this.roomLights.forEach((r,o)=>{const a=s[o];if(!a){r.intensity=0;return}r.position.set(a.a.x,3.28,a.a.z),r.color.set(a.a.color),r.intensity=17*(1-Jn.smoothstep(a.d,8,15))})}this.rainMap&&(this.rainMap.offset.y=t*.025%1),this.dust&&(this.dust.position.x=Math.sin(t*.12)*.06,this.dust.position.y=Math.sin(t*.18)*.035);for(const s of this.flickers){const r=15+s.phase%7,o=(t+s.phase*2)%r,a=o<1.8?Math.sin(Math.PI*o/1.8)**2:0,c=this.reducedMotion?1:1-.58*a;s.light.intensity=s.base*c,s.mat.emissiveIntensity=s.glow*c}}visible(t,e){return!this.solids.some(i=>Sh(t,e,i))&&this.doors.visible(t,e)}canMove(t,e,i=.28){return!this.solids.some(s=>wh(t,e,i,s))&&this.doors.canMove(t,e,i)}dispose(t){t.remove(this.group);for(const e of this.resources)e.dispose();this.group.traverse(e=>{e.isInstancedMesh&&e.dispose()})}}const xg="modulepreload",Mg=function(n,t){return new URL(n,t).href},Sl={},B=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(h=>{if(h=Mg(h,i),h in Sl)return;Sl[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===h&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":xg,d||(u.as="script"),u.crossOrigin="",u.href=h,c&&u.setAttribute("nonce",c),document.head.appendChild(u),d)return new Promise((m,v)=>{u.addEventListener("load",m),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};function Ah(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new me;let l=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=El(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);const m=El(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function El(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Fe(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const v=h.getComponent(f,m);a.setComponent(f+d,m,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const yg=new Set([11,17,38,39,40,48,50,51,52,53,54,81,82,91,106,107,109,172,199]);function bg(n,t){const{mesh:e,oval:i,line:s,limb:r,patch:o,surface:a,mat:c,rigPart:l,mergeCharacter:h}=t,d=new he,f=c(5792098,.91),u=c(6505530,.73),m=c(13155748,.92),v=c(2566960,.8),g=c(10061420,.38,{metalness:.5}),p=c(parseInt(n.accent,16),.72),b=c(13941641,.4,{emissive:8803624,emissiveIntensity:.5}),M=(w,_,x,C,z=.018)=>{const W=e(w,new hn(...x,3,z),C);return W.position.set(..._),W},y=(w,_,x,C,z,W=[0,0,0])=>{const R=e(w,new Ai(x,C,10,40),z);return R.position.set(..._),R.rotation.set(...W),R},A=(w,_,x,C,z)=>{const W=e(w,new Ge(x,x,C,36),z);return W.position.set(..._),W},S=(w,_,x,C,z=1)=>{i(w,[_,x,C],[.085*z,.047*z,.025*z],m),i(w,[_,x,C+.019*z],[.032*z,.038*z,.015*z],p),i(w,[_,x,C+.031*z],[.012*z,.026*z,.01*z],v)},D=(w,_,x,C,z,W)=>{for(const R of[-1,1])M(w,[R*_/2,C,z],[.075,x,.11],W),M(w,[0,C+R*x/2,z],[_+.07,.075,.11],W)};switch(n.id){case 11:{M(d,[0,.05,0],[1.15,.1,.7],f);for(const _ of[-.27,.27])M(d,[_,.115,.01],[.04,.05,.68],g);for(let _=0;_<5;_++)M(d,[0,.1,-.27+_*.14],[.82,.035,.045],u);D(d,.94,1.34,.79,-.08,u),M(d,[0,1.53,-.08],[1.17,.18,.23],f),M(d,[0,1.51,.05],[.73,.095,.025],b);const w=l(d,"relicFloat",[0,.8,0]);i(w,[0,.85,-.13],[.17,.35,.08],v),S(w,0,1.04,-.047,.7);break}case 17:{M(d,[0,.04,0],[1.1,.08,.55],u),D(d,.92,1.42,.79,0,p),M(d,[0,1.56,0],[1.12,.13,.2],u);const w=l(d,"relicFloat",[0,1.48,0]);a(w,24,36,(_,x)=>[(x-.5)*.8,1.48-_*1.31,-.07+.035*Math.cos(x*Math.PI*16)*(_+.3)],p);break}case 38:{M(d,[0,.04,0],[1.05,.08,.4],u),M(d,[0,.81,0],[.91,1.5,.055],m),D(d,.92,1.48,.81,.04,u);for(let _=-2;_<=2;_++)M(d,[_*.16,.81,.05],[.018,1.43,.025],u);for(let _=0;_<7;_++)M(d,[0,.19+_*.2,.052],[.87,.018,.025],u);const w=l(d,"relicFloat",[0,.81,.07]);for(let _=0;_<6;_++)S(w,(_%2?1:-1)*.23,.37+Math.floor(_/2)*.4,.08,.65);break}case 40:{M(d,[0,.055,0],[1.25,.11,.48],f),M(d,[0,.82,0],[1.15,1.48,.25],f,.065);for(let _=0;_<6;_++){const x=.23+_*.23;M(d,[0,x,.135],[1.08,.018,.012],v,.005);for(let C=0;C<3;C++)M(d,[-.4+C*.4+(_%2?.12:0),x+.1,.135],[.015,.2,.012],v,.004)}const w=l(d,"relicFloat",[0,.92,.15]);S(w,-.25,.98,.17),S(w,.25,.98,.17);break}case 50:{A(d,[0,.04,0],.29,.08,u),r(d,[0,.08,0],[0,1.5,0],.035,.03,u);const w=l(d,"relicFloat",[0,1.43,0]);a(w,16,72,(_,x)=>{const C=x*Math.PI*2,z=.68*_,W=.025*_*Math.cos(12*C);return[z*Math.sin(C),1.52-.28*_*_+W,z*Math.cos(C)]},p);for(let _=0;_<12;_++){const x=_*Math.PI/6;s(w,[[0,1.53,0],[Math.sin(x)*.35,1.45,Math.cos(x)*.35],[Math.sin(x)*.68,1.26,Math.cos(x)*.68]],.012,u)}S(d,0,1.04,.044,1.2);break}case 51:{A(d,[0,.055,0],.3,.1,u),r(d,[0,.1,-.18],[0,1.63,-.18],.035,.035,g),s(d,[[0,1.63,-.18],[0,1.72,0],[0,1.6,.03]],.025,g);const w=l(d,"relicFloat",[0,1.56,0]);i(w,[0,1.13,0],[.32,.42,.32],p);for(let _=0;_<9;_++){const x=.79+_*.085,C=.3*Math.sqrt(Math.max(.1,1-Math.pow((x-1.13)/.43,2)));y(w,[0,x,0],C,.012,u,[Math.PI/2,0,0])}A(w,[0,1.52,0],.17,.07,g),A(w,[0,.74,0],.16,.07,g),S(w,-.11,1.17,.28,.7),S(w,.11,1.17,.28,.7);break}case 53:{A(d,[0,.045,0],.3,.09,u);const w=l(d,"relicFloat",[0,.78,0]);i(w,[0,.61,0],[.32,.46,.15],u),i(w,[0,.61,.11],[.28,.41,.06],m),M(w,[0,1.24,0],[.14,.63,.13],u),M(w,[0,1.6,-.01],[.23,.19,.14],p);for(let _=0;_<4;_++)s(w,[[(_-1.5)*.025,.3,.17],[(_-1.5)*.025,.85,.18],[(_-1.5)*.025,1.62,.075]],.005,g);for(const _ of[-1,1])y(w,[_*.13,.62,.166],.042,.012,v);break}case 81:{for(let w=0;w<4;w++){const _=.18+w*.34,x=w%2?.13:-.1;A(d,[x,_,0],.2,.33,g);for(const C of[_-.15,_+.15])y(d,[x,C,0],.2,.012,v,[Math.PI/2,0,0])}S(d,.13,1.18,.19,.8);break}case 106:{A(d,[0,.045,0],.39,.09,u);const w=l(d,"relicFloat",[0,.86,0]);r(w,[-.14,.29,0],[.15,1.45,0],.065,.055,p),r(w,[-.19,.12,0],[-.14,.3,0],.008,.065,g),r(w,[.14,1.44,0],[.17,1.57,0],.06,.045,g);break}case 107:{M(d,[0,.055,0],[.8,.11,.58],u);const w=l(d,"relicFloat",[0,.8,0]);for(let _=0;_<6;_++){const x=.16+_*.235,C=Math.sin(_*1.7)*.08;A(w,[C,x,0],.3,.038,m),y(w,[C,x+.02,0],.27,.024,p,[Math.PI/2,0,0])}break}case 109:{M(d,[0,.055,0],[.85,.11,.47],u),r(d,[0,.1,0],[0,.47,0],.07,.07,g);const w=l(d,"relicFloat",[0,1,0]);i(w,[0,1.04,0],[.42,.59,.07],u);const _=c(10268591,.15,{metalness:.7});i(w,[0,1.04,.046],[.35,.51,.045],_),S(w,0,1.08,.092,1.3);break}case 172:{A(d,[0,.05,0],.32,.1,f),r(d,[0,.08,0],[0,1.38,0],.095,.065,u);const w=l(d,"relicFloat",[0,1.4,0]);for(const _ of[-1,1])r(w,[0,1.42,0],[_*.41,1.61,0],.08,.19,g),i(w,[_*.42,1.61,0],[.035,.17,.17],v),y(w,[_*.43,1.61,0],.16,.022,p,[0,Math.PI/2,0]);break}case 48:case 91:{A(d,[0,.05,0],.4,.1,f),r(d,[0,.08,0],[.03,1.12,0],.18,.105,u);for(const _ of[-1,1])s(d,[[0,.28,0],[_*.22,.12,.12],[_*.36,.1,.18]],.055,u,!0),s(d,[[0,.79,0],[_*.28,1.12,0],[_*.38,1.5,0]],.085,u,!0);const w=l(d,"relicFloat",[0,1.16,0]);i(w,[0,1.3,0],[.38,.31,.3],p);for(const _ of[-1,1])i(w,[_*.29,1.35,0],[.2,.2,.2],p);S(d,0,.83,.13,.85);break}case 54:{for(const w of[-1,1]){const _=l(d,"relicFloat"+w,[w*.22,.4,0]);i(_,[w*.22,.28,0],[.15,.075,.29],u),s(_,[[w*.22-.12,.31,.01],[w*.22,.47,.13],[w*.22+.12,.31,.01]],.027,p);for(let x=0;x<7;x++)s(_,[[w*.22-.1,.33,-.19+x*.05],[w*.22+.1,.33,-.19+x*.05]],.009,m)}break}case 39:{const w=l(d,"relicFloat",[0,1.3,0]);a(w,38,18,(_,x)=>[(x-.5)*(.6-_*.2)+Math.sin(_*5)*.18,1.58-_*1.38,Math.sin(_*8+x*3)*.11],m),S(w,0,1.38,.12,.9);break}case 82:{A(d,[0,.05,0],.31,.1,f);const w=l(d,"relicFloat",[0,.8,0]);a(w,26,40,(_,x)=>{const C=x*Math.PI*2,z=.31*Math.sin(Math.PI*_)*(.9+.1*Math.cos(C*5));return[z*Math.sin(C)+_*_*.15,.24+_*1.32,z*Math.cos(C)]},b),i(w,[0,.72,.04],[.14,.34,.13],p);break}case 199:{M(d,[0,.045,0],[.8,.09,.55],u);for(let w=0;w<4;w++){const _=l(d,"relicFloat"+w,[0,.6+w*.3,0]),x=M(_,[Math.sin(w*2)*.19,.6+w*.3,0],[.33,.14,.23],w%2?p:m);x.rotation.z=w%2?.34:-.28}break}default:{A(d,[0,.05,0],.35,.1,u);const w=l(d,"relicFloat",[0,.9,0]);M(w,[0,.83,0],[.64,.87,.42],p,.07),S(w,0,1.01,.22,1.1);break}}return h(d)}const Yn=[{id:"student",name:"Học sinh trực đêm",description:"Áo khoác xanh, sơ mi sáng và ba lô của ca trực.",cloth:3426912,trim:10244425,hair:2629669,skin:13675155,hairLength:1},{id:"autumn",name:"Đồng phục mùa thu",description:"Áo len màu nâu hổ phách với khăn cổ đỏ trầm.",cloth:7754044,trim:11827779,hair:4534315,skin:12884865,hairLength:0},{id:"winter",name:"Đồng phục mùa đông",description:"Áo khoác xám lạnh với dải phản quang và túi đeo.",cloth:4937561,trim:7904667,hair:2239281,skin:13806998,hairLength:1}],Eo=new Map;function wg(){const e=new Uint8Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=r+1.8*Math.sin(s*.045+r*.07),a=209+17*Math.sin(o*2.1)+12*Math.sin(o*.71)+7*Math.sin(o*4.7),c=(s*256+r)*4;e.set([a,a,a,255],c)}const i=new Ti(e,256,128,Ce);return i.wrapS=Nn,i.generateMipmaps=!0,i.minFilter=Ta,i.magFilter=Ve,i.needsUpdate=!0,i}let To;const Qi=(n,t,e)=>new O(n,t,e),$t=(n,t=.75,e={})=>new be({color:n,roughness:t,side:fe,...e});let cn;function jn(){if(cn)return cn;const n=64,t=new Uint8Array(n*n*4);for(let e=0;e<n;e++)for(let i=0;i<n;i++){const s=(e*n+i)*4,r=238+(i%4<2==e%4<2?8:0)+(i*13+e*7)%5;t.set([r,r,r,255],s)}return cn=new Ti(t,n,n,Ce),cn.wrapS=cn.wrapT=Nn,cn.repeat.set(5,5),cn.generateMipmaps=!0,cn.minFilter=Ta,cn.magFilter=Ve,cn.needsUpdate=!0,cn}function Ee(n,t,e){const i=new te(t,e);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i}function xt(n,t,e,i){const s=Ee(n,new Ns(1,24,16),i);return s.position.set(...t),s.scale.set(...e),s}function qt(n,t,e,i,s=!1){const r=new ja(t.map(l=>Qi(...l))),o=Math.max(8,t.length*4),a=6,c=new Ka(r,o,e,a,!1);if(s){const l=c.attributes.position;for(let h=0;h<=o;h++){const d=r.getPointAt(h/o),f=.18+.82*Math.pow(Math.sin(Math.PI*h/o),.45);for(let u=0;u<=a;u++){const m=h*(a+1)+u,v=Qi(l.getX(m),l.getY(m),l.getZ(m)).sub(d).multiplyScalar(f).add(d);l.setXYZ(m,v.x,v.y,v.z)}}c.computeVertexNormals()}return Ee(n,c,i)}function Ye(n,t,e,i,s){const r=[],o=[],a=[];for(let l=0;l<=t;l++)for(let h=0;h<=e;h++)if(r.push(...i(l/t,h/e)),o.push(h/e,l/t),l<t&&h<e){const d=l*(e+1)+h,f=d+e+1;a.push(d,d+1,f+1,d,f+1,f)}const c=new me;return c.setIndex(a),c.setAttribute("position",new Vt(r,3)),c.setAttribute("uv",new Vt(o,2)),c.computeVertexNormals(),Ee(n,c,s)}function ci(n,t,e,i=0){const s=new ja(t.map(([r,o,a])=>Qi(o,r,a)));return Ye(n,24,64,(r,o)=>{const a=s.getPoint(r),c=o*Math.PI*2+Math.PI,l=i?1+i*(1-r)*Math.cos(24*c):1;return[a.x*Math.sin(c)*l,a.y,a.z*Math.cos(c)*l]},e)}function De(n,t,e,i,s,r){const o=Qi(...t),a=Qi(...e),c=a.clone().sub(o),l=Ee(n,new Ge(s,i,c.length(),16,1),r);return l.position.copy(o).addScaledVector(c,.5),l.quaternion.setFromUnitVectors(Qi(0,1,0),c.normalize()),l}function fi(n,t,e){const i=new me;return i.setAttribute("position",new Vt(t.flat(),3)),i.setIndex(t.length===4?[0,1,2,0,2,3]:[0,1,2]),i.computeVertexNormals(),Ee(n,i,e)}function Tl(n,t,e,i,s){const r=new Nr;r.moveTo(-t,0),r.quadraticCurveTo(-t*.15,e*1.55,t,0),r.quadraticCurveTo(t*.15,-e*1.35,-t,0);const o=Ee(n,new Ya(r,16),i);return o.position.z=s,o}function dn(n,t,e){const i=new he;return i.name=t,i.userData.pivot=e,n.add(i),i}function as(n){n.updateMatrixWorld(!0);const t=new Map,e=new Set,i=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.parent;for(;r!==n&&!r.userData.pivot;)r=r.parent;const o=r===n?"body":r.name,a=r===n?[0,0,0]:r.userData.pivot;i.set(o,a),e.add(s.geometry);let c=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();c.applyMatrix4(s.matrixWorld),c.translate(-a[0],-a[1],-a[2]),c.attributes.normal||c.computeVertexNormals(),c.attributes.uv||c.setAttribute("uv",new Fe(new Float32Array(c.attributes.position.count*2),2));for(const h of Object.keys(c.attributes))["position","normal","uv","color"].includes(h)||c.deleteAttribute(h);t.has(o)||t.set(o,new Map);const l=t.get(o);l.has(s.material)||l.set(s.material,[]),l.get(s.material).push(c)}),n.clear();for(const[s,r]of t){const o=s==="body"?n:new he;o!==n&&(o.name=s,o.position.set(...i.get(s)),n.add(o));for(const[a,c]of r){const l=Ah(c,!1);if(!l)throw new Error("Character geometry could not be merged");Ee(o,l,a);for(const h of c)h.dispose()}}for(const s of e)s.dispose();return n}function Sg(n,t,e){if(!n)return;const i=Math.sin(t)*e;for(const s of n.children)s.name.startsWith("leg")&&(s.rotation.x=(s.name.endsWith("-1")?-1:1)*i),s.name.startsWith("arm")&&(s.rotation.x=(s.name.endsWith("-1")?1:-1)*i*.82)}function Rh(n,t=null){const e=!t&&n==="hanako",i=Yn.find(L=>L.id===n)||Yn[0],s=t?.traits||{},r=!!s.masculine,o=t?.kind,a=!t||o==="schoolgirl"||o==="crawler",c=["robed","floating","shadow","aquatic"].includes(o),l=c&&!r,h=o==="skeletal",d=(L,V)=>t?parseInt(t[L],16):V,f=new he;f.name=t?.name||(e?"Hanako-san":i.name);const u=$t(h?12168598:d("skin",e?13875629:i.skin),o==="doll"?.35:.82),m=$t(9724765),v=$t(3154473),g=$t(d("hair",e?2169636:i.hair),.42),p=$t(e?3549232:4470843,.56);To??=wg(),g.map=To,g.bumpMap=To,g.bumpScale=.002;const b=$t(d("cloth",e?6891311:i.cloth),.86,{map:jn()}),M=$t(d("accent",e?10501184:i.trim),.69,{map:jn()}),y=$t(t&&t.detail%3===0?d("cloth",14604231):14604231,.9,{map:jn()}),A=$t(12171693,.87,{map:jn()}),S=$t(12892062,.77),D=$t(2566193,.94,{map:jn()}),w=$t(2499883,.38),_=$t(1514273),x=$t(10783330,.36,{metalness:.55}),C=$t(14272693),z=$t(e?7811384:5849400,.38),W=$t(16181193,.25,{emissive:7361083,emissiveIntensity:.24});for(const L of[-1,1]){if((o==="floating"||o==="shadow")&&t.detail%2===0)continue;const V=L*.092,it=L*.012,N=dn(f,"leg"+L,[V,.91,0]);if(h){xt(N,[V,.09,.047],[.055,.045,.11],S);for(let j=0;j<4;j++)xt(N,[V+(j-1.5)*.024,.07,.143],[.012,.022,.047],S)}else xt(N,[V,.039,.06+it],[.078,.038,.158],_),xt(N,[V,.074,.06+it],[.073,.055,.146],w),qt(N,[[V-.051,.095,.09+it],[V,.122,.095+it],[V+.051,.095,.09+it]],.009,w);De(N,[V,.12,it],[V,.52,.014],.046,.066,a?A:h?S:b),De(N,[V,.48,.014],[V,.91,0],.065,.082,a?u:h?S:b),xt(N,[V,.51,.014],[.066,.065,.066],h?S:a?u:b),De(N,[V,.45,.014],[V,.49,.014],.068,.069,a?y:M)}if(a&&!r?ci(f,[[.69,.3,.205],[.74,.29,.2],[.88,.22,.15],[1,.17,.12]],b,.052):l?(ci(f,[[.1,.4,.28],[.26,.38,.26],[.59,.29,.2],[.84,.22,.15],[1.01,.17,.12]],b,.095),ci(f,[[.13,.405,.282],[.16,.401,.28]],M,.075)):h||ci(f,[[.7,.27,.18],[.78,.25,.17],[1,.17,.12]],b,.035),ci(f,[[.96,.188,.135],[1.015,.184,.133]],M),ci(f,[[1,.17,.12],[1.1,.172,.117],[1.26,.205,.135],[1.35,.203,.12],[1.39,.115,.086]],a?y:h?D:b),De(f,[0,1.36,0],[0,o==="longneck"?1.81:1.49,0],.057,.056,h?S:u),h){qt(f,[[0,1.37,.105],[0,1.22,.146],[0,1.04,.12]],.016,S);for(let L=0;L<6;L++)for(const V of[-1,1]){const it=1.34-L*.043,N=.15-L*.008;qt(f,[[0,it,.141],[V*N*.65,it-.016,.12],[V*N,it-.028,.03],[V*N*.8,it-.015,-.07]],.012,S)}for(let L=0;L<8;L++)xt(f,[0,1.37-L*.042,-.119],[.026,.018,.023],S)}for(const L of[-1,1]){const V=[L*.188,1.32,0],it=[L*.25,1.06,.018],N=[L*.27,.87,.075],j=dn(f,"arm"+L,V),J=a?y:h?S:b,gt=a?u:h?S:b;xt(j,V,[.073,.076,.075],J),De(j,V,it,.074,.052,J),xt(j,it,[.051,.053,.05],gt),De(j,it,N,a?.05:.065,.032,gt),(!e||!a)&&De(j,[L*.268,.9,.068],N,.042,.041,M),xt(j,[N[0],.832,.08],[.036,.064,.025],u),xt(j,[N[0]-L*.029,.835,.095],[.013,.039,.014],u);for(let vt=0;vt<4;vt++){const Rt=N[0]+L*(vt-1.5)*.014;De(j,[Rt,.809,.084],[Rt+L*.004,.77+Math.abs(vt-1)*.008,.09],.009,.006,u)}fi(f,[[L*.012,1.39,.086],[L*.119,1.37,.112],[L*.069,1.26,.146]],a?y:M),qt(f,[[L*.115,1.366,.115],[L*.088,1.31,.141],[L*.069,1.26,.148]],.0025,M,!0),a&&!r?(xt(f,[L*.043,1.305,.143],[.044,.024,.015],M).rotation.z=L*.38,fi(f,[[L*.006,1.3,.15],[L*.027,1.3,.151],[L*.064,1.18,.143],[L*.039,1.2,.145]],M)):t?h||(fi(f,[[L*.015,1.38,.092],[L*.095,1.36,.105],[L*.064,1.23,.139]],M),qt(f,[[L*.12,1.37,.095],[L*.15,1.22,.11],[L*.11,1.04,.11]],.009,M)):(fi(f,[[L*.015,1.38,.092],[L*.095,1.36,.105],[L*.064,1.23,.139]],M),qt(f,[[L*.13,1.36,-.09],[L*.16,1.36,.05],[L*.15,1.19,.125],[L*.14,1.03,.075]],.018,M))}if(!h)for(let L=0;L<4;L++)xt(f,[0,1.22-L*.065,.134-L*.003],[.012,.012,.009],x);if(!e&&!t&&(Ee(f,new hn(.32,.43,.19,4,.065),b).position.set(0,1.17,-.185),Ee(f,new hn(.25,.19,.075,3,.035),M).position.set(0,1.1,-.285),qt(f,[[-.13,1.22,-.28],[-.11,1.34,-.28],[0,1.38,-.27],[.11,1.34,-.28],[.13,1.22,-.28]],.006,x),qt(f,[[-.1,1.17,-.325],[0,1.19,-.326],[.1,1.17,-.325]],.005,x),qt(f,[[-.055,1.38,-.2],[-.048,1.43,-.21],[.048,1.43,-.21],[.055,1.38,-.2]],.012,M),xt(f,[.085,1.15,-.33],[.013,.025,.008],x)),(c||o==="masked")&&(Ye(f,18,40,(L,V)=>{const it=Math.PI*.48+V*Math.PI*1.04,N=1.39-L*(c?.84:.46),j=.17+L*(c?.25:.12),J=1+.06*L*Math.cos(V*Math.PI*18);return[j*Math.sin(it)*J,N,j*.76*Math.cos(it)*J-.025]},b),xt(f,[0,1.355,.112],[.031,.037,.014],x),xt(f,[0,1.357,.126],[.016,.022,.009],M)),o==="aquatic")for(const L of[-1,1])for(let V=0;V<4;V++)fi(f,[[L*.2,1.3-V*.075,-.04],[L*(.34+V*.018),1.35-V*.085,-.13],[L*.22,1.22-V*.075,-.06]],M);if(o==="doll")for(const L of[-1,1])xt(f,[L*.27,.89,.075],[.038,.038,.035],x),xt(f,[L*.25,1.06,.018],[.052,.052,.052],u);if(o==="winged")for(const L of[-1,1]){Ye(f,16,12,(V,it)=>{const N=L*(.14+V*.58),j=1.3+V*.38-it*(.22-.1*V),J=-.12-V*.2-.035*Math.sin(Math.PI*it);return[N,j,J]},b);for(let V=0;V<8;V++){const it=xt(f,[L*(.25+V*.063),1.35+V*.038,-.16-V*.023],[.036,.18-V*.008,.022],M);it.rotation.z=-L*(.65+V*.065)}}if(o==="statue"&&(/Ninomiya|sách/i.test(t.name+" "+t.description)||t.detail%4===0)){const L=Ee(f,new hn(.25,.17,.065,3,.012),M);L.position.set(0,1.15,.19),L.rotation.z=-.12;const V=Ee(f,new hn(.225,.145,.05,3,.009),S);V.position.set(0,1.15,.208),V.rotation.z=-.12,qt(f,[[-.11,1.13,.18],[0,1.1,.22],[.11,1.12,.18]],.022,u)}const R=dn(f,"head",[0,1.45,0]),P=u.clone();P.vertexColors=!0;const k=ci(R,[[1.46,.035,.056],[1.48,.075,.095],[1.52,.114,.123],[1.59,.143,.142],[1.67,.151,.145],[1.75,.141,.137],[1.81,.103,.103],[1.84,.014,.015]],P),I=k.geometry.attributes.position,F=[],K=new Wt(1,.72,.65);for(let L=0;L<I.count;L++){const V=Math.abs(I.getX(L)),it=I.getY(L),N=I.getZ(L),j=Math.exp(-Math.pow((V-.086)/.046,2)-Math.pow((it-1.605)/.035,2))*Math.max(0,N/.145)*.65,J=new Wt(1,1,1).lerp(K,j);F.push(J.r,J.g,J.b)}if(k.geometry.setAttribute("color",new Vt(F,3)),!s.faceless){for(const L of[-1,1]){if(xt(R,[L*.145,1.605,0],[.022,.04,.026],u),qt(R,[[L*.162,1.63,.013],[L*.168,1.615,.019],[L*.162,1.589,.014]],.003,m,!0),s.eyeless){const it=xt(R,[L*.062,1.665,.137],[.041,.026,.012],t.id===171?W:v);it.rotation.y=L*.28;continue}const V=new he;R.add(V),V.position.set(L*.062,1.665,.132),V.rotation.y=L*.28,Tl(V,.043,.022,v,.007),Tl(V,.038,.0165,C,.009),xt(V,[0,0,.012],[.014,.015,.006],z),xt(V,[0,.001,.018],[.0065,.011,.004],v),xt(V,[-.004,.008,.022],[.0035,.0035,.0025],W),xt(V,[.006,-.006,.02],[.0018,.0018,.0015],W),qt(V,[[-.038,.002,.011],[0,.02,.012],[.037,.002,.011]],.0027,v,!0),qt(V,[[L*.03,.009,.011],[L*.04,.011,.01],[L*.049,.018,.008]],.0025,v,!0),qt(V,[[-.029,-.014,.008],[0,-.019,.008],[.028,-.014,.008]],.0017,m,!0),qt(R,[[L*.023,1.701,.142],[L*.058,1.713,.137],[L*.099,1.701,.116]],.0035,g,!0),qt(R,[[L*.093,1.635,.116],[L*.111,1.63,.104]],.0025,m,!0)}xt(R,[0,1.635,.14],[.012,.031,.012],u),xt(R,[0,1.612,.15],[.014,.015,.016],u);for(const L of[-1,1])xt(R,[L*.011,1.604,.145],[.009,.008,.01],u),qt(R,[[L*.006,1.601,.152],[L*.011,1.6,.15],[L*.016,1.603,.145]],.0018,m,!0);xt(R,[0,1.551,.129],[.021,.006,.006],m),qt(R,[[-.029,1.558,.123],[-.011,1.56,.132],[0,1.558,.135],[.011,1.56,.132],[.029,1.558,.123]],.003,m,!0)}if(o==="masked"&&!s.faceless&&!s.eyeless)if(/miệng|khẩu trang|rạch/i.test(t.description)){qt(R,[[-.105,1.571,.098],[-.062,1.551,.126],[0,1.55,.138],[.062,1.551,.126],[.105,1.571,.098]],.006,m,!0);for(const L of[-1,1])for(let V=0;V<3;V++)qt(R,[[L*(.06+V*.014),1.553+V*.006,.125-V*.009],[L*(.064+V*.014),1.565+V*.006,.125-V*.009]],.002,x)}else{const L=$t(t.detail%2?12826783:d("accent",10190944),.49,{metalness:.12});Ye(R,20,24,(V,it)=>{const N=(it*2-1)*(.105+.037*Math.sin(Math.PI*V)),j=1.49+V*.29;return[N,j,.192-.055*Math.pow(N/.145,2)-.015*Math.pow((V-.55)*2,2)]},L);for(const V of[-1,1]){const it=xt(R,[V*.061,1.667,.179],[.034,.018,.007],v);it.rotation.y=V*.3,qt(R,[[V*.024,1.693,.188],[V*.065,1.696,.181],[V*.103,1.677,.162]],.003,x),qt(R,[[V*.102,1.632,.159],[V*.082,1.602,.176],[V*.07,1.582,.18]],.003,x)}qt(R,[[-.046,1.545,.178],[0,1.538,.183],[.046,1.545,.178]],.004,v,!0)}if(o==="doll")for(const L of[-1,1])qt(R,[[L*.124,1.62,.087],[L*.117,1.56,.092],[L*.08,1.5,.105]],.0025,m),xt(R,[L*.096,1.604,.116],[.019,.014,.005],M);if(h){for(const L of[-1,1])xt(R,[L*.06,1.665,.151],[.04,.028,.01],v).rotation.y=L*.24,xt(R,[L*.106,1.602,.104],[.035,.025,.025],S);for(let L=-2;L<=2;L++)xt(R,[L*.017,1.549,.132],[.007,.021,.008],S)}if(s.horns)for(const L of[-1,1]){const V=L*(t.id===97?0:.085);if(xt(R,[V,1.79,.025],[.047,.042,.047],x),qt(R,[[V,1.79,.025],[V+L*.027,1.87,.005],[V+L*.058,1.98,-.026],[V+L*.052,2.045,-.044]],.034,S,!0),t.id===97)break}if(s.manyEyes){for(let L=0;L<5;L++)for(const V of[-1,1]){const it=V*(.025+L*.024),N=1.735-L%2*.012;xt(R,[it,N,.146-Math.abs(it)*.23],[.016,.009,.008],C),xt(R,[it,N,.154-Math.abs(it)*.23],[.005,.007,.004],z)}for(const L of[-1,1])for(let V=0;V<3;V++)xt(f,[L*(.22+V*.012),1.06-V*.065,.055],[.013,.019,.01],C),xt(f,[L*(.22+V*.012),1.06-V*.065,.065],[.005,.009,.004],z)}if(s.clown){xt(R,[0,1.618,.166],[.032,.03,.03],M);for(const L of[-1,1])xt(R,[L*.102,1.605,.113],[.028,.02,.009],M),qt(R,[[L*.06,1.71,.14],[L*.063,1.75,.13]],.006,M,!0)}if([43,70,100,145].includes(t?.id))if(t.id===43){const L=xt(R,[0,1.624,.205],[.03,.033,.11],M);L.rotation.x=.1}else{xt(R,[0,1.625,.174],[.102,.135,.067],u),xt(R,[0,1.575,.235],[.092,.06,.073],M);for(const L of[-1,1])if(xt(R,[L*.056,1.58,.283],[.019,.015,.012],v),t.id===70||t.id===100)qt(R,[[L*.085,1.76,.01],[L*.18,1.82,-.01],[L*.22,1.93,-.03]],.032,S,!0);else{const V=xt(R,[L*.1,1.83,-.01],[.034,.09,.038],g);V.rotation.z=-L*.35}}if(t?.id===181)for(let L=0;L<3;L++)for(const V of[-1,1])for(let it=0;it<2;it++)xt(R,[V*(.041+it*.041),1.55+L*.032,.178-it*.012],[.008,.009,.006],v);if(t?.id===184){xt(R,[0,1.559,.183],[.031,.055,.012],v);for(const L of[-1,1])xt(R,[L*.072,1.666,.174],[.041,.022,.009],v).rotation.z=L*.3}if([178,218].includes(t?.id)&&Ye(R,14,42,(L,V)=>{const it=.83+V*(Math.PI*2-1.66),N=.165+L*.012;return[N*Math.sin(it),1.8-L*.32,N*.94*Math.cos(it)-.005]},y),s.hat){const L=Ee(R,new Ge(.255,.255,.025,48),b);L.position.set(0,1.82,0),L.scale.z=1.08,Ee(R,new Ge(.145,.17,.17,40),b).position.set(0,1.9,-.005),Ee(R,new Ge(.165,.174,.035,40),M).position.set(0,1.84,-.005)}t?.id===167&&(Ee(R,new Ai(.037,.008,10,32),x).position.set(.062,1.665,.151),qt(R,[[.062,1.69,.157],[.062,1.665,.159],[.079,1.659,.157]],.003,v));const Q=t?t.kind==="crawler"?.25:t.crown%3/2:e?1:i.hairLength;function et(L,V){const it=Jn.smoothstep(Math.cos(V),.13,.85),N=(r?1.68:1.06+Q*.01+(1-Q)*.39)+(r?.1:.65-(1-Q)*.39)*it+.012*Math.sin(V*7+.5),j=1.875*(1-L)+N*L,J=Math.sqrt(Math.max(.001,1-Math.pow(Math.max(0,j-1.65)/.226,2))),gt=1+Math.max(0,1.52-j)*.15;return[.173*J*gt*Math.sin(V),j,.164*J*Math.cos(V)-.009-Math.max(0,1.55-j)*.28]}if(!h&&!s.bald&&!s.headless){Ye(R,20,72,(L,V)=>et(1-L,V*Math.PI*2+Math.PI),g);for(let L=0;L<18;L++){const V=.9+L*(Math.PI*2-1.8)/17;Ye(R,14,4,(it,N)=>{const j=V+(N-.5)*.16*Math.sin(Math.PI*it)+.025*Math.sin(it*3+L),J=et(.08+.9*it,j),gt=.003+.004*Math.sin(Math.PI*N)*Math.sin(Math.PI*it);return J[0]+=Math.sin(j)*gt,J[2]+=Math.cos(j)*gt,J},g)}if(e||t&&a&&!r)for(let L=0;L<9;L++){const V=(L-4)*.025,it=.005*Math.sin(L*1.9);Ye(R,12,4,(N,j)=>{const J=.015*(.3+.7*Math.sin(Math.PI*N)),gt=V+(j-.5)*J*2+.008*N*N;return[gt,1.795-N*(.092+it),.105+.051*N+.009*Math.sin(Math.PI*N)-gt*gt*2]},g)}for(let L=0;L<38;L++){const V=(L+.3)*Math.PI*2/38,it=[];for(let N=0;N<=7;N++){const j=et(.08+N*.92/7,V+.018*Math.sin(N*.5+L));j[0]*=1.012,j[2]=j[2]*1.012,it.push(j)}qt(R,it,L%4===0?.0027:.0015,L%4===0?p:g,!0)}for(const L of[-1,1]){for(let V=0;V<(r?0:3);V++){const it=L*(.126+V*.013);qt(R,[[it,1.75,.071-V*.035],[it*1.1,1.55,.08-V*.04],[it*1.12,1.28,-.025-V*.04],[it*1.03,1.08+(1-Q)*.34,-.055-V*.04]],.012,V===1?p:g,!0)}t&&t.detail%2===0&&(qt(R,[[L*.123,1.737,.106],[L*.146,1.716,.088]],.006,M,!0),xt(R,[L*.148,1.71,.088],[.012,.016,.009],x))}if((o==="robed"||o==="shadow")&&!r&&!s.hat&&Ye(R,18,40,(L,V)=>{const it=.86+V*(Math.PI*2-1.72),N=1.87-L*.47,j=.19*Math.sqrt(Math.max(.04,1-Math.pow(Math.max(0,N-1.65)/.225,2)))+L*.025;return[j*Math.sin(it),N,j*.95*Math.cos(it)-.014]},b),o==="aquatic")for(const L of[-1,1])for(let V=0;V<3;V++)fi(R,[[L*.14,1.69-V*.035,.025],[L*(.23+V*.013),1.7-V*.042,-.075],[L*.15,1.63-V*.035,-.025]],M)}return s.headless&&f.remove(R),as(f)}function tc(n="student"){return Eo.has(n)||Eo.set(n,Rh(n)),Eo.get(n).clone(!0)}const fn=new Map,ji=new Map;function Eg(n){const t=(n.name+" "+n.description).toLowerCase(),e=/kitsune|gumiho|hồ ly/.test(t),i=/mèo|cat|nekomata|bakeneko|kasha|beom/.test(t),s=/wendigo/.test(t),r=/tikbalang|long horse|ngựa cổ/.test(t),o=/nure-onna/.test(t),a=n.id===174,c=/dog|chó|chupacabra/.test(t),l=/beom/.test(t),h=new he,d=$t(parseInt(n.cloth,16),.87,{map:jn()}),f=$t(parseInt(n.hair,16),.82,{map:jn()}),u=$t(parseInt(n.skin,16),.8),m=$t(parseInt(n.accent,16),.73),v=$t(2498857,.55),g=$t(13871980,.28,{emissive:6504991,emissiveIntensity:.32}),p=o?m:d;if(o){const b=[];for(let M=0;M<=22;M++){const y=M/22,A=y*Math.PI*3.5,S=.45*(1-y*.58);b.push([Math.cos(A)*S,.13+y*.56,Math.sin(A)*S])}b.push([0,.88,.18],[0,1.02,.33]),qt(h,b,.105,p),xt(h,[0,1.04,.38],[.15,.19,.15],u);for(const M of[-1,1])xt(h,[M*.068,1.075,.505],[.035,.022,.016],g);qt(h,[[-.065,.985,.498],[0,.974,.515],[.065,.985,.498]],.007,v,!0)}else{const b=s?1.33:r?1.22:1,M=.56*b;xt(h,[0,M,-.08],[.245,.235*b,.49],p),xt(h,[0,M+.025,.23],[.23,.26*b,.245],p),xt(h,[0,M,-.36],[.245,.24*b,.23],p),xt(h,[0,M-.13,.02],[.18,.13,.35],u);for(const _ of[-1,1])for(const x of[!1,!0]){const C=x?.25:-.36,z=_*.16,W=M-.03,R=dn(h,"paw"+(x?"F":"B")+_,[z,W,C]),P=[z*1.08,W*.49,C+(x?.015:.09)],k=[z*1.1,.115,C+(x?.04:-.035)];xt(R,[z,W-.06,C],[x?.085:.115,.15,.12],p),De(R,[z,W-.03,C],P,.09,.062,p),xt(R,P,[.067,.072,.067],p),De(R,P,k,.062,.043,p),xt(R,[k[0],.082,k[2]+.035],[.075,.071,.112],f);for(let I=0;I<3;I++)xt(R,[k[0]+(I-1)*.042,.062,k[2]+.105],[.025,.04,.046],u)}const y=M+.15+(a?.72:0),A=.46+(a?.3:0),S=r||c;if(a){De(h,[0,M+.08,.23],[0,y-.05,A-.04],.15,.095,p);for(let _=0;_<7;_++){const x=_/7;xt(h,[0,M+.19+x*.66,.14+x*.53],[.045,.09,.065],f)}}const D=dn(h,"beastHead",[0,y-.06,A-.12]);xt(D,[0,y,A],[.215,.208*b,.21],p),xt(D,[0,y-.065,A+(S?.19:.13)],[S?.145:.15,.106,.16],u),xt(D,[0,y-.018,A+(S?.325:.266)],[.09,.058,.056],v),qt(D,[[-.105,y-.105,A+.23],[0,y-.124,A+.27],[.105,y-.105,A+.23]],.008,v,!0);for(const _ of[-1,1]){const x=xt(D,[_*.146,y+.032,A+.139],[.079,.057,.04],v);x.rotation.y=_*.5;const C=xt(D,[_*.151,y+.037,A+.166],[.046,.034,.024],g);if(C.rotation.y=_*.5,xt(D,[_*.157,y+.039,A+.185],[.012,.025,.009],v),xt(D,[_*.151,y+.053,A+.188],[.008,.008,.006],u),s){qt(D,[[_*.1,y+.13,A],[_*.18,y+.36,A-.06],[_*.3,y+.57,A-.13]],.033,u,!0);for(let z=0;z<2;z++)qt(D,[[_*(.15+z*.06),y+.31+z*.1,A-.04-z*.04],[_*(.27+z*.08),y+.41+z*.14,A-.03-z*.04]],.019,u,!0)}else Ye(D,12,12,(z,W)=>{const R=(1-z)*.084;return[_*(.12+z*(e?.095:.045))+(W*2-1)*R,y+.115+z*(r||i||e?.25:.16),A-.04-.035*Math.sin(W*Math.PI)*(1-z)-z*.045]},f),Ye(D,10,10,(z,W)=>{const R=(1-z)*.054;return[_*(.12+z*(e?.095:.045))+(W*2-1)*R,y+.14+z*(r||i||e?.21:.12),A-.027-z*.041]},m);if(i||e)for(let z=0;z<3;z++)qt(D,[[_*.07,y-.071+z*.012,A+.22],[_*.2,y-.07+z*.017,A+.23],[_*(.33+z*.025),y-.1+z*.032,A+.21]],.0035,u,!0)}const w=/gumiho/.test(t)?9:e?3:/nekomata/.test(t)?2:1;for(let _=0;_<w;_++){const x=w===1?0:(_-(w-1)/2)/(w-1),C=dn(h,"tail"+_,[0,M,-.49]);qt(C,[[0,M,-.48],[x*.18,M+.09,-.69],[x*.66,M+.18+Math.abs(x)*.22,-.91],[x*.9,M+.36+Math.abs(x)*.32,-.99],[x*1.03,M+.43+Math.abs(x)*.34,-.91]],e?.075:.045,f,!0)}if(l||i||e)for(const _ of[-1,1])for(let x=0;x<5;x++){const C=-.38+x*.15;qt(h,[[_*.04,M+.218,C-.035],[_*.15,M+.17,C],[_*.228,M+.025,C+.035]],l?.018:.009,f,!0)}if(/nue/.test(t))for(const _ of[-1,1])for(let x=0;x<6;x++){const C=xt(h,[_*(.24+x*.052),M+.16+x*.025,-.16-x*.045],[.039,.15,.035],m);C.rotation.z=-_*.72}}return as(h)}function Tg(n){const t=new he,e=$t(parseInt(n.cloth,16),.43,{metalness:.18}),i=$t(parseInt(n.hair,16),.54),s=$t(parseInt(n.accent,16),.56),r=$t(parseInt(n.skin,16),.8),o=$t(12284484,.25,{emissive:6827029,emissiveIntensity:.45});xt(t,[0,.52,-.28],[.3,.27,.39],e),xt(t,[0,.48,.16],[.23,.18,.24],e);for(let a=0;a<5;a++)for(const c of[-1,1]){const l=-.54+a*.11;qt(t,[[0,.77,l],[c*.13,.74,l+.02],[c*.25,.62,l+.04]],.012,s,!0)}for(const a of[-1,1])for(let c=0;c<4;c++){const l=.28-c*.19,h=dn(t,"spiderLeg"+a+"_"+c,[a*.15,.47,l]),d=[a*(.48+c*.055),.72-c*.025,l+(1.5-c)*.15],f=[a*(.71+c*.035),.045,l+(1.5-c)*.23];De(h,[a*.15,.47,l],d,.065,.043,e),xt(h,d,[.05,.05,.05],i),De(h,d,f,.039,.015,i),xt(h,f,[.035,.024,.058],i)}if(n.id===30){xt(t,[0,.69,.18],[.16,.23,.13],s);const a=dn(t,"beastHead",[0,.83,.2]);xt(a,[0,.94,.21],[.12,.15,.11],r),xt(a,[0,1.02,.17],[.13,.11,.12],i);for(const c of[-1,1])xt(a,[c*.048,.96,.304],[.023,.014,.009],o)}else for(let a=0;a<3;a++)for(const c of[-1,1])xt(t,[c*(.035+a*.054),.54-a*.025,.36-a*.016],[.028,.025,.022],o);return as(t)}function Ag(n){const t=new he,e=$t(6308658,.67,{map:jn()}),i=$t(2828072,.45,{metalness:.18}),s=$t(10127729,.35,{metalness:.55}),r=$t(12629924,.79),o=$t(1841696,.48),a=$t(2368810,.8),c=(m,v,g,p,b=.025)=>{const M=Ee(m,new hn(...g,4,b),p);return M.position.set(...v),M};c(t,[0,.07,0],[.92,.1,.52],e);for(const m of[-1,1])c(t,[m*.32,.035,.14],[.12,.07,.18],i);c(t,[0,.31,0],[.24,.44,.23],i),c(t,[0,.91,0],[1.1,.91,.53],e,.075),c(t,[-.105,.93,.267],[.83,.73,.065],i,.055);const l=128,h=new Uint8Array(l*l*4);for(let m=0;m<l;m++)for(let v=0;v<l;v++){const g=(m*l+v)*4,b=72+(v*73+m*151+v*m*19)%43/43*55+18*Math.sin(m*.44)-(m%3===0?21:0);h.set([b*.83,b,b*.93,255],g)}const d=new Ti(h,l,l,Ce);d.needsUpdate=!0;const f=$t(12043702,.3,{map:d,emissive:5400924,emissiveMap:d,emissiveIntensity:.7});c(t,[-.105,.93,.307],[.73,.63,.045],f,.075);for(let m=0;m<2;m++){const v=Ee(t,new Ge(.058,.058,.045,24),s);v.rotation.x=Math.PI/2,v.position.set(.434,1.17-m*.16,.286),c(t,[.434,1.17-m*.16,.314],[.012,.065,.012],i,.005)}for(let m=0;m<7;m++)c(t,[.432,.59+m*.031,.274],[.13,.012,.018],a,.004);const u=dn(t,"apparition",[-.1,.91,.34]);xt(u,[-.1,.82,.35],[.2,.12,.09],r),xt(u,[-.1,1.01,.37],[.116,.15,.073],r);for(let m=0;m<13;m++){const v=-.1+(m-6)*.016;qt(u,[[v,1.12,.375],[v-.013,1.05,.438],[v+.014,.93,.447],[v+.035,.8-m%3*.025,.415]],.016,o,!0)}for(const m of[-1,1]){const v=dn(t,"tvHand"+m,[-.1+m*.18,.82,.34]);De(v,[-.1+m*.18,.82,.35],[-.1+m*.25,.75,.44],.036,.025,r),xt(v,[-.1+m*.25,.74,.45],[.033,.049,.022],r);for(let g=0;g<4;g++)De(v,[-.1+m*.25+(g-1.5)*.014,.72,.45],[-.1+m*.25+(g-1.5)*.018,.68-Math.abs(g-1)*.009,.46],.009,.005,r)}return as(t)}function Rg(n){if(!ji.has(n.id)){const t=[30,75].includes(n.id)?Tg(n):n.kind==="screen"?Ag():Eg(n);t.scale.set(n.width,n.height,n.width),t.userData.creature=!0,t.userData.screen=n.kind==="screen",ji.size>=12&&ji.delete(ji.keys().next().value),ji.set(n.id,t)}return ji.get(n.id).clone(!0)}function Cg(n){if(!fn.has(n.id)){if(yg.has(n.id)){const r=bg(n,{mesh:Ee,oval:xt,line:qt,limb:De,patch:fi,surface:Ye,mat:$t,rigPart:dn,mergeCharacter:as});return r.scale.set(n.width,n.height,n.width),r.userData.relic=!0,fn.size>=12&&fn.delete(fn.keys().next().value),fn.set(n.id,r),r.clone(!0)}const t=Rh("hanako",n);if(n.traits?.floatingHead){const r=t.getObjectByName("head");for(const c of[...t.children])c!==r&&t.remove(c);r.position.y=.95;const o=new he,a=$t(parseInt(n.accent,16),.8,{transparent:!0,opacity:.65,depthWrite:!1});for(let c=0;c<9;c++){const l=c*Math.PI*2/9;Ye(o,18,4,(h,d)=>{const f=.1+h*.08,u=l+h*.8;return[Math.sin(u)*f+(d-.5)*.046*(1-h),.99-h*(.46+c%3*.08),Math.cos(u)*f-h*.06]},a)}t.add(as(o))}const e=new he;if(n.kind==="crawler"){const r=new he;if(r.name="crawlPose",r.position.set(0,.32,-.28),r.rotation.x=1.03,t.position.y=-.93,/không chân|cụt chân/i.test(n.description))for(const o of[...t.children])o.name.startsWith("leg")&&t.remove(o);else for(const o of t.children)o.name.startsWith("leg")&&(o.rotation.x=.8);for(const o of t.children)o.name.startsWith("arm")&&(o.rotation.x=-1.85),o.name==="head"&&(o.rotation.x=-.92);r.add(t),e.add(r)}else{if(n.kind==="longneck"&&(t.getObjectByName("head").position.y+=.32),n.kind==="child"&&t.getObjectByName("head").scale.setScalar(1.12),(n.kind==="floating"||n.kind==="shadow")&&(t.position.y=.06),n.kind==="statue"){t.position.y=.09;const r=$t(parseInt(n.skin,16),.79),o=Ee(e,new Ge(.39,.43,.09,32),r);o.position.y=.045;const a=Ee(e,new Ge(.41,.41,.022,32),r);a.position.y=.084}e.add(t)}const i=n.kind==="child"?.74:n.kind==="tall"?1.25:1,s=n.kind==="tall"?.85:n.width;e.scale.set(s,n.height*i,s),e.userData.spectralFigure=!0,e.userData.crawler=n.kind==="crawler",e.userData.stone=n.kind==="statue",fn.size>=12&&fn.delete(fn.keys().next().value),fn.set(n.id,e)}return fn.get(n.id).clone(!0)}function Ch(n,t){if(n?.userData.relic){for(const r of n.children)r.name.startsWith("relicFloat")&&(r.rotation.z=Math.sin(t*1.6)*.065,r.rotation.x=Math.cos(t*1.2)*.025);return}if(n?.userData.creature){for(const r of n.children){if(r.name.startsWith("paw")){const o=r.name.endsWith("-1")?-1:1,a=r.name.includes("F")?1:-1;r.rotation.x=o*a*Math.sin(t*4.5)*.24}if(r.name.startsWith("tail")&&(r.rotation.y=Math.sin(t*2.3+Number(r.name.slice(4))*.22)*.18),r.name.startsWith("spiderLeg")){const o=Number(r.name.split("_").at(-1)),a=r.name.includes("-1")?-1:1;r.rotation.z=a*Math.sin(t*4+o*1.6)*.075}r.name==="beastHead"&&(r.rotation.y=Math.sin(t*1.7)*.075),r.name==="apparition"&&(r.rotation.x=Math.sin(t*1.9)*.08),r.name.startsWith("tvHand")&&(r.rotation.x=Math.sin(t*2.1)*.11)}return}if(!n?.userData.spectralFigure)return;const e=n.userData.crawler,i=e?n.children[0]?.children[0]:n.children.find(r=>r.isGroup);if(!i||n.userData.stone)return;const s=Math.sin(t*(e?5:2.4));for(const r of i.children){const o=r.name.endsWith("-1")?-1:1;r.name.startsWith("arm")&&(r.rotation.x=e?-1.85+o*s*.24:o*s*.08),r.name==="head"&&(r.rotation.x=e?-.92+s*.04:s*.025)}}function Pg(n){const t=n.geometry;if(!Array.isArray(n.material)||t.groups.length<2)return;const e=t.index?t.toNonIndexed():t,i=new Map;for(const c of e.groups){const l=n.material[c.materialIndex];!l||!c.count||(i.has(l)||i.set(l,[]),i.get(l).push(c))}if(!i.size){e!==t&&e.dispose();return}const s=[...i.values()].flat().reduce((c,l)=>c+l.count,0),r=new me;for(const[c,l]of Object.entries(e.attributes)){const h=l.itemSize,d=new l.array.constructor(s*h);let f=0;for(const u of i.values())for(const m of u)d.set(l.array.subarray(m.start*h,(m.start+m.count)*h),f*h),f+=m.count;r.setAttribute(c,new Fe(d,h,l.normalized))}let o=0,a=0;for(const c of i.values()){const l=c.reduce((h,d)=>h+d.count,0);r.addGroup(o,l,a++),o+=l}n.geometry=r,n.material=[...i.keys()],e!==t&&e.dispose(),t.dispose()}function Lg(n,t){const e=new xn().setFromObject(n),i=e.getSize(new O);if(i.y<.1)return;const s=i.y,r=e.min.y,o=(e.min.x+e.max.x)/2,a=e.min.z+i.z*.79,c=(e.min.z+e.max.z)/2,l=Math.min(i.x*.5,s*.29),h=(w,_,x)=>new O(w,_,x),d=(w,_,x=0,C=0)=>new be({color:w,roughness:_,metalness:x,emissive:C,emissiveIntensity:.4,side:fe}),f=d(11050631,.85),u=d(8417629,.42,.48),m=d(2695721,.73),v=d(parseInt(t.accent,16),.71),g=d(13019006,.39,.12,7092258),p=new Map;function b(w,_,x,C,z){const W=new oe,R=new Zn;if(z&&R.setFromEuler(new $e(...z)),W.compose(h(...x),R,h(...C)),w.applyMatrix4(W),w.index){const P=w.toNonIndexed();w.dispose(),w=P}for(const P of Object.keys(w.attributes))["position","normal","uv"].includes(P)||w.deleteAttribute(P);w.attributes.normal||w.computeVertexNormals(),w.attributes.uv||w.setAttribute("uv",new Fe(new Float32Array(w.attributes.position.count*2),2)),p.has(_)||p.set(_,[]),p.get(_).push(w)}const M=(w,_,x,C,z,W,R)=>b(new Ns(1,12,8),R,[w,_,x],[C,z,W]),y=(w,_,x,C,z=x)=>{const W=h(...w),R=h(..._),P=R.clone().sub(W),k=new Zn().setFromUnitVectors(h(0,1,0),P.clone().normalize()),I=new $e().setFromQuaternion(k);b(new Ge(z,x,P.length(),8),C,W.addScaledVector(P,.5).toArray(),[1,1,1],[I.x,I.y,I.z])},A=w=>r+s*w,S=w=>o+l*w;if(t.kind==="screen"){for(let w=0;w<10;w++){const _=A(.49+w*.042);y([S(-.72),_,a+.008],[S(.72),_,a+.008],s*.0015,m)}for(const w of[-1,1])y([S(w*.85),A(.42),a],[S(w*.85),A(.94),a],s*.012,u);M(S(.68),A(.39),a,s*.013,s*.013,s*.009,g)}else if(t.kind==="beast")for(const w of[-1,1]){y([S(w*.48),A(.89),c+i.z*.23],[S(w*.61),A(1.02),c+i.z*.19],s*.038,f,s*.004);for(let _=0;_<3;_++)y([S(w*(.28+_*.15)),A(.045),a],[S(w*(.29+_*.15)),A(.015),a+s*.05],s*.012,f,s*.002)}else if(t.kind==="skeletal"){for(let w=0;w<5;w++)for(const _ of[-1,1]){const x=A(.53+w*.042),C=l*(.46+w*.065);y([o,x,a],[o+_*C,x-s*.023,a-s*.012],s*.009,f,s*.006)}y([o,A(.51),a],[o,A(.75),a],s*.012,u)}else if(t.kind==="masked"||t.kind==="doll")for(const w of[-1,1]){for(let _=0;_<3;_++){const x=S(w*(.18+_*.14));y([x,A(.84),a],[x+s*.009,A(.855),a],s*.003,u)}M(S(w*.62),A(.78),a,s*.013,s*.013,s*.009,v)}else{for(const _ of[-1,1]){y([S(_*.5),A(.73),a],[S(_*.11),A(.64),a+s*.008],s*.006,v);for(let x=0;x<3;x++)M(S(_*.34),A(.54+x*.045),a,s*.008,s*.008,s*.006,u)}if(["robed","shadow","floating","aquatic","winged"].includes(t.kind))for(let _=0;_<7;_++){const x=S((_-3)*.22),C=.3+(t.id*17+_*13)%11*.008;y([x,A(.43),c+i.z*.27],[x+s*.009,A(C),c+i.z*.26],s*.024,v,s*.002)}if(t.kind==="schoolgirl"||t.kind==="longneck"){const _=t.id%2?1:-1;y([S(_*.44),A(.89),a],[S(_*.67),A(.88),a],s*.006,u),M(S(_*.66),A(.88),a,s*.013,s*.013,s*.008,v)}}const D=new he;D.name="Surface details";for(const[w,_]of p){const x=Ah(_,!1);if(x){const C=new te(x,w);C.castShadow=!0,D.add(C)}for(const C of _)C.dispose()}n.add(D)}const Ph={value:0};function Ig(n){Ph.value=n}function Dg(n,t){const e=new xn().setFromObject(n),i=e.getSize(new O);if(i.y<.1)return;const s={value:new re(e.min.y,1/i.y,i.y*({crawl:.032,drift:.045,watch:.012,still:.009,pulse:.035}[t.mode]||.025),t.id%31*.71)},r={value:{crawl:1,drift:2,watch:3,still:3,pulse:4}[t.mode]||0},o=l=>{l.onBeforeCompile=h=>{h.uniforms.specterTime=Ph,h.uniforms.specterShape=s,h.uniforms.specterStyle=r,h.vertexShader=h.vertexShader.replace("#include <common>",`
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
      `)},l.customProgramCacheKey=()=>"specter-motion"},a=new uh({depthPacking:jl});o(a);const c=new Set;n.traverse(l=>{if(l.isMesh){for(const h of Array.isArray(l.material)?l.material:[l.material])c.has(h)||(o(h),c.add(h));l.customDepthMaterial=a,l.geometry.boundingSphere&&(l.geometry.boundingSphere.radius+=i.y*.06)}})}const Ao=new Map;function Ug(n){if(Ao.has(n))return Ao.get(n);const t=256,e=new Uint8Array(t*t*4),i=Math.PI*2;for(let r=0;r<t;r++)for(let o=0;o<t;o++){const a=o/t,c=r/t,l=((Math.imul(o+17,374761393)^Math.imul(r+31,668265263))>>>0)/4294967295;let h;if(n==="hair"){const u=a+.008*Math.sin(i*c)+.004*Math.sin(i*(3*c+a));h=.8+.1*Math.sin(i*39*u)+.055*Math.sin(i*71*u)+.04*l}else if(n==="cloth"){const u=o%4<2==r%4<2?1:0;h=.79+.065*Math.sin(i*(4*a+.08*Math.sin(i*c)))+.055*u+.035*l}else h=.91+.035*Math.sin(i*(3*a+2*c))+.025*l;const d=(r*t+o)*4,f=Math.round(255*Math.min(1,Math.max(0,h)));e.set([f,f,f,255],d)}const s=new Ti(e,t,t,Ce);return s.wrapS=s.wrapT=Nn,s.generateMipmaps=!0,s.minFilter=Ta,s.magFilter=Ve,s.anisotropy=4,s.needsUpdate=!0,Ao.set(n,s),s}function Ng(n,t){const e=t==="Hair"||t==="HairLight"?"hair":t==="Cloth"||t==="Top"?"cloth":t==="Skin"||t==="Bone"?"skin":null;e&&(n.map=Ug(e),n.bumpMap=n.map,n.bumpScale=e==="hair"?.009:e==="cloth"?.013:.004)}const kg=/^[og]\s*(.+)?/,Og=/^mtllib /,Fg=/^usemtl /,Gg=/^usemap /,Al=/\s+/,Rl=new O,Ro=new O,Cl=new O,Pl=new O,sn=new O,gr=new Wt;function Bg(){const n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){const o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);const a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){const l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},i&&i.name&&typeof i.clone=="function"){const s=i.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseNormalIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseUVIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/2)*2},addVertex:function(t,e,i){const s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addVertexPoint:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,i){const s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addFaceNormal:function(t,e,i){const s=this.vertices,r=this.object.geometry.normals;Rl.fromArray(s,t),Ro.fromArray(s,e),Cl.fromArray(s,i),sn.subVectors(Cl,Ro),Pl.subVectors(Rl,Ro),sn.cross(Pl),sn.normalize(),r.push(sn.x,sn.y,sn.z),r.push(sn.x,sn.y,sn.z),r.push(sn.x,sn.y,sn.z)},addColor:function(t,e,i){const s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[i]!==void 0&&r.push(s[i+0],s[i+1],s[i+2])},addUV:function(t,e,i){const s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[i+0],s[i+1])},addDefaultUV:function(){const t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){const e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,i,s,r,o,a,c,l){const h=this.vertices.length;let d=this.parseVertexIndex(t,h),f=this.parseVertexIndex(e,h),u=this.parseVertexIndex(i,h);if(this.addVertex(d,f,u),this.addColor(d,f,u),a!==void 0&&a!==""){const m=this.normals.length;d=this.parseNormalIndex(a,m),f=this.parseNormalIndex(c,m),u=this.parseNormalIndex(l,m),this.addNormal(d,f,u)}else this.addFaceNormal(d,f,u);if(s!==void 0&&s!==""){const m=this.uvs.length;d=this.parseUVIndex(s,m),f=this.parseUVIndex(r,m),u=this.parseUVIndex(o,m),this.addUV(d,f,u),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";const e=this.vertices.length;for(let i=0,s=t.length;i<s;i++){const r=this.parseVertexIndex(t[i],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";const i=this.vertices.length,s=this.uvs.length;for(let r=0,o=t.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(t[r],i));for(let r=0,o=e.length;r<o;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return n.startObject("",!1),n}class zg extends ks{constructor(t){super(t),this.materials=null}load(t,e,i,s){const r=this,o=new nf(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(c){s?s(c):console.error(c),r.manager.itemError(t)}},i,s)}setMaterials(t){return this.materials=t,this}parse(t){const e=new Bg;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));const i=t.split(`
`);let s=[];for(let a=0,c=i.length;a<c;a++){const l=i[a].trimStart();if(l.length===0)continue;const h=l.charAt(0);if(h!=="#")if(h==="v"){const d=l.split(Al);switch(d[0]){case"v":e.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(gr.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),xe),e.colors.push(gr.r,gr.g,gr.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":e.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const f=l.slice(1).trim().split(Al),u=[];for(let v=0,g=f.length;v<g;v++){const p=f[v];if(p.length>0){const b=p.split("/");u.push(b)}}const m=u[0];for(let v=1,g=u.length-1;v<g;v++){const p=u[v],b=u[v+1];e.addFace(m[0],p[0],b[0],m[1],p[1],b[1],m[2],p[2],b[2])}}else if(h==="l"){const d=l.substring(1).trim().split(" ");let f=[];const u=[];if(l.indexOf("/")===-1)f=d;else for(let m=0,v=d.length;m<v;m++){const g=d[m].split("/");g[0]!==""&&f.push(g[0]),g[1]!==""&&u.push(g[1])}e.addLineGeometry(f,u)}else if(h==="p"){const f=l.slice(1).trim().split(" ");e.addPointGeometry(f)}else if((s=kg.exec(l))!==null){const d=(" "+s[0].slice(1).trim()).slice(1);e.startObject(d)}else if(Fg.test(l))e.object.startMaterial(l.substring(7).trim(),e.materialLibraries);else if(Og.test(l))e.materialLibraries.push(l.substring(7).trim());else if(Gg.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=l.split(" "),s.length>1){const f=s[1].trim().toLowerCase();e.object.smooth=f!=="0"&&f!=="off"}else e.object.smooth=!0;const d=e.object.currentMaterial();d&&(d.smooth=e.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}e.finalize();const r=new he;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=e.objects.length;a<c;a++){const l=e.objects[a],h=l.geometry,d=l.materials,f=h.type==="Line",u=h.type==="Points";let m=!1;if(h.vertices.length===0)continue;const v=new me;v.setAttribute("position",new Vt(h.vertices,3)),h.normals.length>0&&v.setAttribute("normal",new Vt(h.normals,3)),h.colors.length>0&&(m=!0,v.setAttribute("color",new Vt(h.colors,3))),h.hasUVIndices===!0&&v.setAttribute("uv",new Vt(h.uvs,2));const g=[];for(let b=0,M=d.length;b<M;b++){const y=d[b],A=y.name+"_"+y.smooth+"_"+m;let S=e.materials[A];if(this.materials!==null){if(S=this.materials.create(y.name),f&&S&&!(S instanceof wr)){const D=new wr;vn.prototype.copy.call(D,S),D.color.copy(S.color),S=D}else if(u&&S&&!(S instanceof qi)){const D=new qi({size:10,sizeAttenuation:!1});vn.prototype.copy.call(D,S),D.color.copy(S.color),D.map=S.map,S=D}}S===void 0&&(f?S=new wr:u?S=new qi({size:1,sizeAttenuation:!1}):S=new Zu,S.name=y.name,S.flatShading=!y.smooth,S.vertexColors=m,e.materials[A]=S),g.push(S)}let p;if(g.length>1){for(let b=0,M=d.length;b<M;b++){const y=d[b];v.addGroup(y.groupStart,y.groupCount,b)}f?p=new Bc(v,g):u?p=new Sr(v,g):p=new te(v,g)}else f?p=new Bc(v,g[0]):u?p=new Sr(v,g[0]):p=new te(v,g[0]);p.name=l.name,r.add(p)}else if(e.vertices.length>0){const a=new qi({size:1,sizeAttenuation:!1}),c=new me;c.setAttribute("position",new Vt(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(c.setAttribute("color",new Vt(e.colors,3)),a.vertexColors=!0);const l=new Sr(c,a);r.add(l)}return r}}const Vg=JSON.parse('[{"id":1,"name":"Hanako-san","description":"Hồn ma nhà vệ sinh","kind":"schoolgirl","mode":"watch","seed":"15051158004434730482","height":0.871,"speed":1.43,"sight":10.7,"skin":"c5b5ad","cloth":"67252b","hair":"17151b","accent":"80252c","detail":5,"crown":0,"width":1.005},{"id":2,"name":"Teke-teke","description":"Nữ sinh không chân di chuyển bằng tay","kind":"crawler","mode":"crawl","seed":"6691921891162517284","height":0.935,"speed":1.79,"sight":8.6,"skin":"9a8773","cloth":"593842","hair":"1f1418","accent":"8f2948","detail":5,"crown":3,"width":0.881},{"id":3,"name":"Aka Manto","description":"Áo choàng đỏ","kind":"robed","mode":"pulse","seed":"6073082667557499750","height":1.138,"speed":1.81,"sight":6.6,"skin":"907a73","cloth":"81282b","hair":"14161f","accent":"1c296c","detail":2,"crown":4,"width":1.024},{"id":4,"name":"Kashima Reiko","description":"Hồn ma cụt chân tìm chân","kind":"crawler","mode":"crawl","seed":"11765292025636156444","height":1.101,"speed":1.4,"sight":10,"skin":"8d8377","cloth":"182f39","hair":"0b1519","accent":"4d839a","detail":7,"crown":3,"width":1.108},{"id":5,"name":"Ninomiya Kinjiro","description":"Bức tượng biết đi","kind":"statue","mode":"watch","seed":"5730721400009867202","height":0.972,"speed":1.84,"sight":7.3,"skin":"777a72","cloth":"313447","hair":"65665f","accent":"293ca2","detail":0,"crown":0,"width":0.89},{"id":6,"name":"Sadako Yamamura","description":"Ma chui ra từ TV","kind":"screen","mode":"pulse","seed":"9230099580245089870","height":1.12,"speed":1.49,"sight":9.2,"skin":"a18b7c","cloth":"375744","hair":"252e29","accent":"3f885c","detail":3,"crown":4,"width":0.997},{"id":7,"name":"Kayako Saeki","description":"Oán hồn bò cầu thang","kind":"crawler","mode":"crawl","seed":"7182786004857163649","height":1.028,"speed":1.24,"sight":8.4,"skin":"b7a687","cloth":"312226","hair":"382e31","accent":"863b52","detail":0,"crown":3,"width":1.074},{"id":8,"name":"Toshio Saeki","description":"Cậu bé ma mèo trắng","kind":"child","mode":"patrol","seed":"11334196027317717430","height":1.049,"speed":1.56,"sight":7.3,"skin":"b1a094","cloth":"232637","hair":"0c0e16","accent":"303a70","detail":1,"crown":1,"width":1.064},{"id":9,"name":"Kuchisake-onna","description":"Mỹ nhân rạch miệng","kind":"masked","mode":"pulse","seed":"2493018999969276557","height":1.084,"speed":1.91,"sight":10.3,"skin":"998580","cloth":"283d46","hair":"181c1e","accent":"34728d","detail":1,"crown":3,"width":0.863},{"id":10,"name":"Hasshaku-sama","description":"Bà cao 8 thước","kind":"tall","mode":"drift","seed":"11051917923438657878","height":0.971,"speed":1.56,"sight":10.8,"skin":"7c6f6e","cloth":"342328","hair":"1e0f14","accent":"98415b","detail":5,"crown":3,"width":1.047},{"id":11,"name":"Kisaragi","description":"Nhà ga ma ám","kind":"shadow","mode":"crawl","seed":"3452308222386374752","height":0.953,"speed":1.35,"sight":9.4,"skin":"c7be97","cloth":"603854","hair":"2b2429","accent":"aa2f87","detail":3,"crown":1,"width":1.012},{"id":12,"name":"Kune-kune","description":"Thực thể uốn éo trên đồng","kind":"floating","mode":"crawl","seed":"16635347559915907531","height":1.038,"speed":1.98,"sight":10.5,"skin":"b4a88d","cloth":"55312f","hair":"1e1b1a","accent":"ad544e","detail":5,"crown":4,"width":1.07},{"id":13,"name":"Mary-san","description":"Búp bê gọi điện","kind":"doll","mode":"crawl","seed":"8217967189001734590","height":1.032,"speed":1.32,"sight":10.6,"skin":"9e8480","cloth":"42324e","hair":"151316","accent":"8145b0","detail":3,"crown":2,"width":0.893},{"id":14,"name":"Kokkuri-san","description":"Trò chơi gọi hồn bút/đồng xu","kind":"doll","mode":"patrol","seed":"973356089685385994","height":0.922,"speed":1.44,"sight":8.3,"skin":"ae9e94","cloth":"255c56","hair":"203634","accent":"3e9d92","detail":4,"crown":3,"width":0.938},{"id":15,"name":"Daruma-san","description":"Hồn ma bồn tắm","kind":"crawler","mode":"crawl","seed":"12227474153708172660","height":1.074,"speed":1.42,"sight":6.8,"skin":"837265","cloth":"354a53","hair":"0e191d","accent":"2a7696","detail":1,"crown":3,"width":0.916},{"id":16,"name":"Aoi Manto","description":"Áo choàng xanh","kind":"robed","mode":"pulse","seed":"13524030243066412555","height":1.057,"speed":1.4,"sight":9.7,"skin":"b1aea7","cloth":"254e77","hair":"261f24","accent":"b55f9d","detail":2,"crown":4,"width":1.005},{"id":17,"name":"Akai Heya","description":"Căn phòng đỏ","kind":"robed","mode":"crawl","seed":"17111767482382350037","height":0.946,"speed":1.67,"sight":8.2,"skin":"86726d","cloth":"762629","hair":"2c2631","accent":"9161b7","detail":7,"crown":0,"width":1.073},{"id":18,"name":"Okiku","description":"Oán hồn đếm đĩa","kind":"shadow","mode":"crawl","seed":"16989438311153382720","height":0.877,"speed":1.39,"sight":6.5,"skin":"9f8d82","cloth":"354a48","hair":"283231","accent":"439389","detail":2,"crown":0,"width":0.869},{"id":19,"name":"Oiwa","description":"Ma nữ gương mặt biến dạng","kind":"floating","mode":"crawl","seed":"6172998842437294380","height":0.966,"speed":1.92,"sight":10.8,"skin":"a39d7e","cloth":"503940","hair":"31282b","accent":"7e344a","detail":5,"crown":2,"width":1.064},{"id":20,"name":"Kiyo","description":"Người tình hóa rắn","kind":"masked","mode":"drift","seed":"14938358210955554535","height":0.975,"speed":1.7,"sight":11,"skin":"80736d","cloth":"5c3533","hair":"2f2726","accent":"914944","detail":1,"crown":0,"width":1.068},{"id":21,"name":"Yuki-onna","description":"Tuyết nữ","kind":"floating","mode":"crawl","seed":"6566633021657186818","height":0.975,"speed":1.68,"sight":6.5,"skin":"a29880","cloth":"283e48","hair":"101416","accent":"4a859e","detail":2,"crown":1,"width":1.034},{"id":22,"name":"Rokurokubi","description":"Yêu quái cổ dài","kind":"longneck","mode":"pulse","seed":"15994834153322296253","height":1.112,"speed":1.99,"sight":6.8,"skin":"c5bdb6","cloth":"21402d","hair":"19251e","accent":"2c9e5a","detail":3,"crown":1,"width":0.962},{"id":23,"name":"Futakuchi-onna","description":"Người phụ nữ hai miệng","kind":"floating","mode":"pulse","seed":"15213143849841106930","height":1.065,"speed":1.21,"sight":10,"skin":"c0b6aa","cloth":"623e29","hair":"2d2623","accent":"80492a","detail":3,"crown":1,"width":1.007},{"id":24,"name":"Hone-onna","description":"Nữ quỷ xương","kind":"skeletal","mode":"pulse","seed":"11274381269702967237","height":1.061,"speed":1.45,"sight":8.2,"skin":"ada09b","cloth":"3a5b47","hair":"0d0f0e","accent":"2d764b","detail":2,"crown":0,"width":0.967},{"id":25,"name":"Ubume","description":"Hồn ma sản phụ","kind":"masked","mode":"patrol","seed":"11296598430166782902","height":0.881,"speed":1.3,"sight":9.7,"skin":"ae968e","cloth":"5d302d","hair":"251514","accent":"9e504b","detail":2,"crown":1,"width":1.005},{"id":26,"name":"Noppera-bo","description":"Ma không mặt","kind":"masked","mode":"watch","seed":"9863267253768860742","height":1.043,"speed":1.96,"sight":9.7,"skin":"a7a086","cloth":"262c4b","hair":"080910","accent":"293679","detail":4,"crown":2,"width":1.043},{"id":27,"name":"Bakeneko","description":"Yêu mèo","kind":"beast","mode":"pulse","seed":"15928441704568518246","height":0.947,"speed":1.61,"sight":9.5,"skin":"a79b7f","cloth":"16312e","hair":"1b3330","accent":"61b3a9","detail":2,"crown":1,"width":1.014},{"id":28,"name":"Nekomata","description":"Mèo hai đuôi","kind":"beast","mode":"drift","seed":"1257318533279373294","height":1.13,"speed":1.65,"sight":10.8,"skin":"c0b199","cloth":"56384d","hair":"31252d","accent":"762a61","detail":1,"crown":3,"width":0.953},{"id":29,"name":"Kitsune","description":"Hồ ly","kind":"beast","mode":"drift","seed":"17409047715800816133","height":0.885,"speed":1.81,"sight":7,"skin":"afa38d","cloth":"234642","hair":"0c1615","accent":"64b5ab","detail":4,"crown":3,"width":0.885},{"id":30,"name":"Jorogumo","description":"Nhện tinh","kind":"masked","mode":"patrol","seed":"855768701764210267","height":1.109,"speed":1.39,"sight":10.8,"skin":"afa88a","cloth":"264f60","hair":"1a262c","accent":"508399","detail":4,"crown":4,"width":1.046},{"id":31,"name":"Gashadokuro","description":"Bộ xương khổng lồ","kind":"skeletal","mode":"pulse","seed":"7866803212345256522","height":1.093,"speed":1.29,"sight":9.7,"skin":"8a7973","cloth":"44223a","hair":"181116","accent":"782d63","detail":3,"crown":4,"width":0.958},{"id":32,"name":"Onryo","description":"Oán linh","kind":"statue","mode":"watch","seed":"888218232769615528","height":1.111,"speed":1.52,"sight":9.6,"skin":"777a72","cloth":"624c40","hair":"65665f","accent":"b88060","detail":2,"crown":0,"width":0.92},{"id":33,"name":"Yurei","description":"U linh / Hồn ma","kind":"masked","mode":"pulse","seed":"16733066098182389874","height":1.038,"speed":1.19,"sight":11,"skin":"77675d","cloth":"402029","hair":"27171c","accent":"97475f","detail":5,"crown":2,"width":0.923},{"id":34,"name":"Jibakurei","description":"Địa phược linh - ma vất vưởng một chỗ","kind":"floating","mode":"watch","seed":"10394787257418898962","height":0.881,"speed":2.01,"sight":6.3,"skin":"858071","cloth":"1e254c","hair":"1c1d24","accent":"4254ae","detail":1,"crown":2,"width":1.13},{"id":35,"name":"Ikiryo","description":"Sinh linh - hồn người sống","kind":"aquatic","mode":"drift","seed":"4610643258355029970","height":1.099,"speed":1.26,"sight":9.6,"skin":"ad9991","cloth":"5a3c45","hair":"150f11","accent":"7a3a4d","detail":6,"crown":4,"width":0.911},{"id":36,"name":"Hyakume","description":"Yêu quái trăm mắt","kind":"statue","mode":"watch","seed":"1820955659188305402","height":0.987,"speed":1.5,"sight":7.7,"skin":"777a72","cloth":"372247","hair":"65665f","accent":"714d8d","detail":5,"crown":3,"width":0.895},{"id":37,"name":"Akaname","description":"Yêu quái liếm cặn nhà tắm","kind":"statue","mode":"watch","seed":"14543101158613828651","height":0.933,"speed":1.93,"sight":10.4,"skin":"777a72","cloth":"372131","hair":"65665f","accent":"ad6097","detail":2,"crown":0,"width":0.865},{"id":38,"name":"Mokumokuren","description":"Mắt trên cửa giấy","kind":"masked","mode":"drift","seed":"220546489012196727","height":1.052,"speed":1.79,"sight":7.3,"skin":"a7a39d","cloth":"1b303a","hair":"151e21","accent":"24596f","detail":7,"crown":3,"width":1.003},{"id":39,"name":"Ittan-momen","description":"Ma mảnh vải bay","kind":"floating","mode":"pulse","seed":"150807764430201998","height":0.961,"speed":1.6,"sight":8.9,"skin":"938783","cloth":"342c18","hair":"36332c","accent":"7a683a","detail":3,"crown":1,"width":1.115},{"id":40,"name":"Nurikabe","description":"Ma bức tường vô hình","kind":"statue","mode":"watch","seed":"2285184558678207334","height":1.094,"speed":1.7,"sight":8.8,"skin":"777a72","cloth":"43374b","hair":"65665f","accent":"845ba5","detail":3,"crown":4,"width":1.03},{"id":41,"name":"Hitotsume-kozo","description":"Tiểu hòa thượng một mắt","kind":"floating","mode":"crawl","seed":"4949370766999942553","height":1.068,"speed":1.5,"sight":8.6,"skin":"a0827e","cloth":"2a603f","hair":"1a3123","accent":"2da75e","detail":1,"crown":0,"width":1.085},{"id":42,"name":"Kappa","description":"Hà bá Nhật Bản","kind":"floating","mode":"patrol","seed":"5519767684827139074","height":0.906,"speed":1.44,"sight":9.3,"skin":"766865","cloth":"5e2436","hair":"301d23","accent":"b26179","detail":3,"crown":0,"width":1.077},{"id":43,"name":"Tengu","description":"Thiên cẩu","kind":"masked","mode":"crawl","seed":"8013857389418763621","height":0.984,"speed":1.91,"sight":7.5,"skin":"c1ad8f","cloth":"242737","hair":"090a10","accent":"2f3c83","detail":1,"crown":3,"width":1.11},{"id":44,"name":"Oni","description":"Quỷ dữ Nhật Bản","kind":"shadow","mode":"drift","seed":"7009841844628172607","height":0.891,"speed":1.94,"sight":10.1,"skin":"7e7a6b","cloth":"3b3420","hair":"141311","accent":"7f6a35","detail":7,"crown":0,"width":0.882},{"id":45,"name":"Amanojaku","description":"Yêu quái làm ngược","kind":"shadow","mode":"pulse","seed":"13253200511090579107","height":1.102,"speed":1.96,"sight":6.2,"skin":"c9c4b0","cloth":"3a2e44","hair":"2a2131","accent":"772fb0","detail":6,"crown":4,"width":0.93},{"id":46,"name":"Zashiki-warashi","description":"Thần đồng trong nhà","kind":"robed","mode":"watch","seed":"8984954996608494809","height":0.945,"speed":1.81,"sight":7.8,"skin":"97857e","cloth":"293260","hair":"10121d","accent":"394170","detail":5,"crown":2,"width":1.07},{"id":47,"name":"Umibozu","description":"Quái vật biển đen","kind":"aquatic","mode":"drift","seed":"5005400913913811619","height":0.959,"speed":1.32,"sight":9.2,"skin":"af9992","cloth":"4a2d60","hair":"322e35","accent":"714e8d","detail":5,"crown":1,"width":0.976},{"id":48,"name":"Kodama","description":"Thần cây / Hồn cây","kind":"shadow","mode":"watch","seed":"3757652308292569741","height":0.951,"speed":1.21,"sight":8,"skin":"8c7e71","cloth":"3c232a","hair":"180e11","accent":"93314f","detail":6,"crown":4,"width":0.865},{"id":49,"name":"Shirime","description":"Yêu quái mắt ở mông","kind":"masked","mode":"watch","seed":"547058155059931095","height":1.001,"speed":1.95,"sight":6.6,"skin":"887b79","cloth":"361d49","hair":"23192b","accent":"653789","detail":0,"crown":0,"width":0.92},{"id":50,"name":"Kasa-obake","description":"Ma ô dù","kind":"masked","mode":"watch","seed":"3301459593700632162","height":0.897,"speed":1.63,"sight":6.6,"skin":"7b796f","cloth":"5d322f","hair":"1e1211","accent":"8f3f3a","detail":7,"crown":1,"width":1.057},{"id":51,"name":"Chochin-obake","description":"Ma đèn lồng","kind":"floating","mode":"crawl","seed":"10553593818012593458","height":1.018,"speed":1.43,"sight":6.3,"skin":"bbb5af","cloth":"26392e","hair":"07100b","accent":"3a7752","detail":4,"crown":1,"width":1.096},{"id":52,"name":"Tsukumogami","description":"Yêu quái đồ vật cũ","kind":"statue","mode":"watch","seed":"9292799689170905316","height":0.94,"speed":1.64,"sight":10.8,"skin":"777a72","cloth":"58354e","hair":"65665f","accent":"b25999","detail":4,"crown":1,"width":0.967},{"id":53,"name":"Biwa-bokuboku","description":"Ma đàn tỳ bà","kind":"masked","mode":"drift","seed":"2575448372971976745","height":1.126,"speed":1.43,"sight":6.6,"skin":"9f9180","cloth":"54313b","hair":"1f1518","accent":"9b3252","detail":2,"crown":1,"width":1.024},{"id":54,"name":"Bake-zori","description":"Ma dép rơm","kind":"shadow","mode":"watch","seed":"13750828287043527597","height":0.935,"speed":1.31,"sight":8.3,"skin":"8e8271","cloth":"3e5660","hair":"0e191e","accent":"3487aa","detail":3,"crown":1,"width":0.963},{"id":55,"name":"Kosode-no-te","description":"Bàn tay từ tay áo","kind":"shadow","mode":"patrol","seed":"17200313466465901633","height":0.884,"speed":1.7,"sight":9.6,"skin":"b5a597","cloth":"2a615b","hair":"101e1c","accent":"5db4a9","detail":2,"crown":1,"width":0.963},{"id":56,"name":"Tenome","description":"Yêu quái mắt ở lòng bàn tay","kind":"floating","mode":"crawl","seed":"3169301268816980568","height":1.121,"speed":1.27,"sight":7.2,"skin":"7b6b60","cloth":"27373e","hair":"263136","accent":"2a667f","detail":3,"crown":0,"width":1.071},{"id":57,"name":"Kubikajiri","description":"Ma cắn đầu","kind":"statue","mode":"watch","seed":"14532664644832097730","height":1.014,"speed":1.44,"sight":10.4,"skin":"777a72","cloth":"485b63","hair":"65665f","accent":"1f5971","detail":5,"crown":4,"width":1.087},{"id":58,"name":"Dodomeki","description":"Nữ quỷ trăm mắt trên tay","kind":"statue","mode":"watch","seed":"3226171363983524482","height":0.967,"speed":1.68,"sight":10.1,"skin":"777a72","cloth":"43342b","hair":"65665f","accent":"784223","detail":0,"crown":4,"width":1.116},{"id":59,"name":"Mikoshi-nyudo","description":"Hòa thượng vươn cổ cao","kind":"statue","mode":"watch","seed":"3589672803770421829","height":1.14,"speed":1.47,"sight":6.3,"skin":"777a72","cloth":"4b4024","hair":"65665f","accent":"a28b4f","detail":1,"crown":1,"width":0.943},{"id":60,"name":"Nure-onna","description":"Rắn nước mặt người","kind":"beast","mode":"crawl","seed":"18435837978764765472","height":0.984,"speed":1.34,"sight":7,"skin":"908b7b","cloth":"27504b","hair":"193431","accent":"56aca1","detail":2,"crown":1,"width":1.094},{"id":61,"name":"Iso-onna","description":"Ma nữ bờ biển","kind":"aquatic","mode":"drift","seed":"6226085410333884159","height":1.037,"speed":1.52,"sight":8.1,"skin":"bead97","cloth":"4f383f","hair":"322a2d","accent":"862542","detail":1,"crown":3,"width":1.074},{"id":62,"name":"Yama-uba","description":"Bà già ăn thịt trên núi","kind":"floating","mode":"watch","seed":"6332575745216916941","height":0.986,"speed":1.95,"sight":10.2,"skin":"9e8c7e","cloth":"37493e","hair":"1f2f26","accent":"2bb060","detail":7,"crown":3,"width":0.909},{"id":63,"name":"Taka-onna","description":"Ma nữ vươn người nhìn lầu","kind":"robed","mode":"crawl","seed":"17709479606735809556","height":0.988,"speed":1.27,"sight":10.1,"skin":"99938d","cloth":"5c4b41","hair":"1b1714","accent":"a97456","detail":1,"crown":0,"width":0.876},{"id":64,"name":"Hashihime","description":"Ma nữ giữ cầu","kind":"statue","mode":"watch","seed":"11866798615204156865","height":1.089,"speed":1.62,"sight":8.7,"skin":"777a72","cloth":"405c59","hair":"65665f","accent":"2cb7a7","detail":5,"crown":2,"width":0.995},{"id":65,"name":"Kijo","description":"Nữ quỷ","kind":"schoolgirl","mode":"crawl","seed":"4466158103231278711","height":0.903,"speed":1.72,"sight":10.5,"skin":"c8ac92","cloth":"1c3b38","hair":"1f2928","accent":"259083","detail":6,"crown":4,"width":0.868},{"id":66,"name":"Hannya","description":"Mặt nạ quỷ ghen tuông","kind":"statue","mode":"watch","seed":"8230245292661932208","height":1.13,"speed":1.21,"sight":8.2,"skin":"777a72","cloth":"60303e","hair":"65665f","accent":"8d2343","detail":7,"crown":4,"width":0.925},{"id":67,"name":"Shuten-doji","description":"Vua quỷ tửu sắc","kind":"floating","mode":"drift","seed":"13797422746642523431","height":1.053,"speed":2,"sight":9.3,"skin":"a89082","cloth":"4c2422","hair":"2d2625","accent":"7a2d28","detail":7,"crown":4,"width":1.097},{"id":68,"name":"Ibaraki-doji","description":"Quỷ hộ vệ","kind":"shadow","mode":"crawl","seed":"4537801963576615935","height":0.957,"speed":1.77,"sight":8.8,"skin":"888268","cloth":"2b3362","hair":"212437","accent":"354078","detail":7,"crown":0,"width":0.972},{"id":69,"name":"Nurarihyon","description":"Trùm bách quỷ","kind":"masked","mode":"pulse","seed":"11181618328464457698","height":1.023,"speed":2.02,"sight":6.9,"skin":"b9b1ab","cloth":"353c5e","hair":"282930","accent":"4d5892","detail":5,"crown":3,"width":0.905},{"id":70,"name":"Ushi-oni","description":"Ngưu quỷ","kind":"statue","mode":"watch","seed":"4760111860379249313","height":0.948,"speed":1.91,"sight":8.2,"skin":"777a72","cloth":"605843","hair":"65665f","accent":"a18233","detail":1,"crown":3,"width":1.078},{"id":71,"name":"Kamaitachi","description":"Chồn gió chém người","kind":"floating","mode":"patrol","seed":"11377012594234269268","height":0.915,"speed":1.25,"sight":10.9,"skin":"ac9f8a","cloth":"3c2135","hair":"30192a","accent":"b33c92","detail":3,"crown":0,"width":1.061},{"id":72,"name":"Kasha","description":"Mèo cướp xác","kind":"beast","mode":"drift","seed":"11667235112269656498","height":0.958,"speed":1.55,"sight":8.8,"skin":"998a7b","cloth":"2f625c","hair":"1f2927","accent":"2b978a","detail":7,"crown":4,"width":1.114},{"id":73,"name":"Obariyon","description":"Ma cưỡi lưng","kind":"shadow","mode":"crawl","seed":"15722400084301967362","height":1.003,"speed":1.91,"sight":7.3,"skin":"bfb8b0","cloth":"294133","hair":"0f1411","accent":"48ab6f","detail":7,"crown":2,"width":0.994},{"id":74,"name":"Satori","description":"Yêu quái đọc suy nghĩ","kind":"statue","mode":"watch","seed":"16764619799136496472","height":1.138,"speed":1.32,"sight":9,"skin":"777a72","cloth":"3e1b26","hair":"65665f","accent":"9f425e","detail":2,"crown":1,"width":1.111},{"id":75,"name":"Tsuchigumo","description":"Nhện đất khổng lồ","kind":"tall","mode":"pulse","seed":"5437240039499216076","height":1.128,"speed":1.26,"sight":10.3,"skin":"ada586","cloth":"5b2f4f","hair":"301b2a","accent":"923277","detail":5,"crown":3,"width":1.121},{"id":76,"name":"Nue","description":"Quái thú tổng hợp","kind":"beast","mode":"watch","seed":"14153204764958490951","height":1.022,"speed":1.61,"sight":10.9,"skin":"ada589","cloth":"382447","hair":"160f1c","accent":"6b4986","detail":0,"crown":2,"width":0.939},{"id":77,"name":"Boto","description":"Ma bóng nước/dưới sông","kind":"aquatic","mode":"watch","seed":"8100212884812993125","height":1.166,"speed":2.02,"sight":9.1,"skin":"c3b3a7","cloth":"5f3754","hair":"341c2d","accent":"9c5588","detail":6,"crown":2,"width":1.082},{"id":78,"name":"Ma Da","description":"Hồn ma dưới nước kéo giò","kind":"aquatic","mode":"pulse","seed":"1942060090411620993","height":0.975,"speed":1.65,"sight":8.5,"skin":"7b7663","cloth":"462725","hair":"100b0b","accent":"a8352d","detail":4,"crown":0,"width":0.962},{"id":79,"name":"Ma Xó","description":"Ma trong góc nhà","kind":"schoolgirl","mode":"pulse","seed":"3458328960382202603","height":1.087,"speed":1.81,"sight":7.6,"skin":"c8b0ad","cloth":"3a1b31","hair":"2d1f29","accent":"9c3880","detail":4,"crown":4,"width":1.06},{"id":80,"name":"Ma Lai","description":"Ma bay đầu kèm nội tạng","kind":"floating","mode":"pulse","seed":"8122382101231100278","height":1.131,"speed":2.03,"sight":9.2,"skin":"b7b3ab","cloth":"1b432b","hair":"232b26","accent":"418a5e","detail":1,"crown":1,"width":1.079},{"id":81,"name":"Ma Lon","description":"Trò chơi gọi hồn bằng lon","kind":"statue","mode":"watch","seed":"5314433093358769993","height":0.945,"speed":1.93,"sight":7.8,"skin":"777a72","cloth":"342630","hair":"65665f","accent":"b0629a","detail":2,"crown":0,"width":1.075},{"id":82,"name":"Ma Trơi","description":"Lửa ma ngoài đồng/nghĩa địa","kind":"shadow","mode":"drift","seed":"3525748020929327232","height":1.091,"speed":1.7,"sight":6.5,"skin":"c1b8af","cloth":"5e4846","hair":"100808","accent":"9d3029","detail":5,"crown":0,"width":0.952},{"id":83,"name":"Ma Giấu","description":"Ma bắt người giấu đi","kind":"floating","mode":"watch","seed":"6910362213973577233","height":1.018,"speed":1.95,"sight":10.1,"skin":"92897d","cloth":"412f4f","hair":"1d1721","accent":"742cac","detail":6,"crown":0,"width":1.079},{"id":84,"name":"Ma Đề","description":"Hồn ma đánh lạc hướng","kind":"floating","mode":"crawl","seed":"13795350095369774847","height":0.907,"speed":1.17,"sight":10.1,"skin":"978681","cloth":"331b45","hair":"110d15","accent":"693c8c","detail":1,"crown":0,"width":1.123},{"id":85,"name":"Ma Vú Dài","description":"Ma nữ ngực dài chuyên bắt trẻ","kind":"shadow","mode":"drift","seed":"2477903760861129161","height":1.039,"speed":1.62,"sight":8.7,"skin":"b3a285","cloth":"48203c","hair":"211c20","accent":"89236d","detail":3,"crown":1,"width":0.882},{"id":86,"name":"Ma Xương","description":"Ma hiện hình bộ xương","kind":"skeletal","mode":"drift","seed":"2786071878251441287","height":1.121,"speed":1.46,"sight":7.6,"skin":"8c7872","cloth":"34251d","hair":"2a231e","accent":"7a4d33","detail":2,"crown":0,"width":1.04},{"id":87,"name":"Ma Trành","description":"Hồn người bị hổ ăn thịt","kind":"schoolgirl","mode":"crawl","seed":"12627317638946603213","height":1.004,"speed":1.19,"sight":10.8,"skin":"b79893","cloth":"212d32","hair":"070d0f","accent":"3f6373","detail":3,"crown":4,"width":0.946},{"id":88,"name":"Ma Chút","description":"Ma trẻ con","kind":"statue","mode":"watch","seed":"13966577288929303745","height":1.024,"speed":1.39,"sight":10.5,"skin":"777a72","cloth":"264733","hair":"65665f","accent":"4d8e67","detail":2,"crown":1,"width":0.903},{"id":89,"name":"Ma Sông","description":"Hồn ma sông nước","kind":"aquatic","mode":"drift","seed":"6047186638418691546","height":0.953,"speed":1.38,"sight":8.2,"skin":"b0908b","cloth":"5d4638","hair":"372d28","accent":"b37756","detail":7,"crown":0,"width":0.869},{"id":90,"name":"Ma Mực","description":"Ma mực đen/hồ mực","kind":"robed","mode":"drift","seed":"13207574740221320407","height":1.008,"speed":1.21,"sight":8.4,"skin":"c9bdb6","cloth":"301e3f","hair":"2b2232","accent":"7a509a","detail":4,"crown":1,"width":1.011},{"id":91,"name":"Ma Rừng","description":"Ma trong rừng sâu","kind":"statue","mode":"watch","seed":"861654867070618476","height":0.922,"speed":2,"sight":6.7,"skin":"777a72","cloth":"422f24","hair":"65665f","accent":"a36847","detail":5,"crown":3,"width":0.979},{"id":92,"name":"Quỷ Nhập Tràng","description":"Xác chết bật dậy","kind":"masked","mode":"watch","seed":"13517979794282912734","height":0.934,"speed":1.63,"sight":10.5,"skin":"c6a5a1","cloth":"5c244c","hair":"23131f","accent":"8a3c74","detail":7,"crown":2,"width":0.941},{"id":93,"name":"Ông Ba Bị","description":"Nhân vật dọa trẻ con","kind":"shadow","mode":"pulse","seed":"17801467640142093887","height":0.9,"speed":2,"sight":10.5,"skin":"776358","cloth":"325a55","hair":"24302f","accent":"41857d","detail":7,"crown":3,"width":1.103},{"id":94,"name":"Con Ranh","description":"Vong trẻ con chết yểu","kind":"masked","mode":"patrol","seed":"12105631607459007356","height":0.941,"speed":1.76,"sight":8.1,"skin":"767369","cloth":"272e55","hair":"252731","accent":"5562aa","detail":5,"crown":1,"width":0.999},{"id":95,"name":"Cô Hồn","description":"Vong lang thang không nơi thờ","kind":"masked","mode":"pulse","seed":"3324451908840059879","height":1.161,"speed":1.67,"sight":8.2,"skin":"8c8677","cloth":"414761","hair":"15161a","accent":"35469e","detail":6,"crown":4,"width":0.878},{"id":96,"name":"Oan Hồn","description":"Linh hồn chết oan","kind":"floating","mode":"drift","seed":"5558262895011724485","height":0.969,"speed":1.45,"sight":10,"skin":"736e5b","cloth":"232c5a","hair":"131728","accent":"25389b","detail":0,"crown":0,"width":0.884},{"id":97,"name":"Độc Giác Quỷ","description":"Quỷ một sừng","kind":"masked","mode":"patrol","seed":"8824857355971097206","height":1.068,"speed":1.92,"sight":8.3,"skin":"878278","cloth":"482e36","hair":"221a1c","accent":"8c445a","detail":6,"crown":3,"width":0.96},{"id":98,"name":"Bạch Cốt Tinh","description":"Yêu tinh xương trắng","kind":"skeletal","mode":"drift","seed":"8413208728551470958","height":1.075,"speed":1.69,"sight":10.2,"skin":"aea894","cloth":"3c415d","hair":"10131e","accent":"283b9d","detail":0,"crown":2,"width":0.861},{"id":99,"name":"Hắc Bạch Vô Thường","description":"Hai sứ giả âm phủ","kind":"schoolgirl","mode":"crawl","seed":"13714673756748100465","height":1.024,"speed":1.52,"sight":10.5,"skin":"8e856f","cloth":"252839","hair":"0f0f12","accent":"5f6cad","detail":4,"crown":2,"width":0.879},{"id":100,"name":"Ngưu Đầu Mã Diện","description":"Đầu trâu mặt ngựa","kind":"masked","mode":"patrol","seed":"4011999965126496987","height":1.127,"speed":1.26,"sight":7.6,"skin":"887a76","cloth":"2b4636","hair":"0f1511","accent":"428f61","detail":4,"crown":0,"width":0.967},{"id":101,"name":"Cương Thi","description":"Xác sống nhảy","kind":"aquatic","mode":"watch","seed":"2675795928447548232","height":1.067,"speed":1.53,"sight":9.6,"skin":"76746e","cloth":"26504b","hair":"0f1111","accent":"238d80","detail":4,"crown":1,"width":0.914},{"id":102,"name":"Huyết Thi","description":"Xác sống khát máu","kind":"aquatic","mode":"patrol","seed":"11242861939462596416","height":1.098,"speed":1.81,"sight":8.4,"skin":"c3b594","cloth":"2a4c38","hair":"121814","accent":"387751","detail":7,"crown":0,"width":0.927},{"id":103,"name":"Họa Bì","description":"Yêu quái lột da người vẽ mặt","kind":"statue","mode":"watch","seed":"1955430266513656420","height":1.024,"speed":1.39,"sight":8.2,"skin":"777a72","cloth":"21274a","hair":"65665f","accent":"2b3e9d","detail":4,"crown":4,"width":1.104},{"id":104,"name":"Nhiếp Tiểu Thiến","description":"Nữ quỷ áo trắng","kind":"robed","mode":"crawl","seed":"2167234511197395901","height":1.138,"speed":1.68,"sight":8,"skin":"b69d8a","cloth":"c7c3b7","hair":"28302b","accent":"388758","detail":5,"crown":3,"width":0.936},{"id":105,"name":"Sở Nhân Mỹ","description":"Oán hồn áo xanh","kind":"schoolgirl","mode":"pulse","seed":"10412755084451028250","height":0.926,"speed":1.19,"sight":6.5,"skin":"b2aaa4","cloth":"58324d","hair":"22181f","accent":"74265e","detail":7,"crown":2,"width":1.071},{"id":106,"name":"Bút Tiên","description":"Trò chơi gọi hồn bằng bút","kind":"shadow","mode":"pulse","seed":"4668227223033684314","height":0.996,"speed":1.95,"sight":6.4,"skin":"b0a7a1","cloth":"2a593d","hair":"172d20","accent":"237443","detail":2,"crown":1,"width":0.995},{"id":107,"name":"Đĩa Tiên","description":"Trò chơi gọi hồn bằng đĩa","kind":"statue","mode":"watch","seed":"9691484199792093232","height":0.964,"speed":1.38,"sight":7.3,"skin":"777a72","cloth":"193f28","hair":"65665f","accent":"1e7a43","detail":1,"crown":2,"width":0.939},{"id":108,"name":"Điệp Tiên","description":"Hồn bướm/gọi hồn","kind":"robed","mode":"patrol","seed":"9462130302155728437","height":0.911,"speed":1.74,"sight":10.7,"skin":"856e69","cloth":"3e435d","hair":"272a34","accent":"384795","detail":7,"crown":2,"width":1.089},{"id":109,"name":"Gương Tiên","description":"Gọi hồn qua gương","kind":"shadow","mode":"pulse","seed":"60852256134489763","height":0.909,"speed":1.27,"sight":8.4,"skin":"b8a098","cloth":"5c4a40","hair":"362921","accent":"6c4c3a","detail":5,"crown":1,"width":0.92},{"id":110,"name":"Cát Cát","description":"Ma nữ gọi hồn","kind":"floating","mode":"pulse","seed":"3451085339333616917","height":1.048,"speed":2.04,"sight":7.7,"skin":"76726d","cloth":"532d49","hair":"271c24","accent":"873a71","detail":7,"crown":2,"width":0.951},{"id":111,"name":"Phi Đầu Man","description":"Ma bay đầu Trung Hoa","kind":"floating","mode":"patrol","seed":"13636585392312743619","height":1.03,"speed":1.61,"sight":10.2,"skin":"8a7572","cloth":"472e20","hair":"140f0d","accent":"ab7557","detail":5,"crown":1,"width":0.974},{"id":112,"name":"Đậu Quỷ","description":"Quỷ đậu mùa","kind":"shadow","mode":"crawl","seed":"17365648961905489718","height":1.036,"speed":1.41,"sight":8.4,"skin":"bdb08a","cloth":"4f301e","hair":"1f1915","accent":"b67450","detail":4,"crown":1,"width":1.036},{"id":113,"name":"Thủy Quỷ","description":"Quỷ nước","kind":"aquatic","mode":"crawl","seed":"17745539429861835024","height":0.908,"speed":1.43,"sight":10.2,"skin":"907d75","cloth":"3c4d55","hair":"172931","accent":"3682a2","detail":1,"crown":0,"width":0.959},{"id":114,"name":"Hỏa Quỷ","description":"Quỷ lửa","kind":"floating","mode":"patrol","seed":"14780105266577917306","height":0.956,"speed":1.93,"sight":7,"skin":"735f5b","cloth":"224554","hair":"0a0f12","accent":"1d556d","detail":4,"crown":1,"width":1.022},{"id":115,"name":"Thực Nhân Quỷ","description":"Quỷ ăn thịt người","kind":"floating","mode":"drift","seed":"7584176435765108084","height":0.883,"speed":1.49,"sight":9.1,"skin":"9e8c7b","cloth":"5e4443","hair":"1d1414","accent":"8e3a35","detail":1,"crown":2,"width":1.072},{"id":116,"name":"Vô Đầu Quỷ","description":"Quỷ không đầu","kind":"floating","mode":"pulse","seed":"5591996582647283805","height":1.099,"speed":1.32,"sight":9.3,"skin":"96867f","cloth":"322a16","hair":"312f2b","accent":"7d6d42","detail":3,"crown":4,"width":0.993},{"id":117,"name":"Hắc Sơn Lão Yêu","description":"Yêu quái núi đen","kind":"floating","mode":"crawl","seed":"14332961822240081792","height":1.161,"speed":1.86,"sight":6.7,"skin":"a89e98","cloth":"493a31","hair":"38302c","accent":"b05e2f","detail":2,"crown":2,"width":0.955},{"id":118,"name":"Lão Sơn Đạo Sĩ","description":"Đạo sĩ tà thuật","kind":"robed","mode":"crawl","seed":"3733108114795266352","height":0.91,"speed":1.74,"sight":7.6,"skin":"c7bfaf","cloth":"49233e","hair":"352631","accent":"8b4b79","detail":4,"crown":1,"width":1.108},{"id":119,"name":"Mae Nak","description":"Hồn ma người vợ chờ chồng Thái Lan","kind":"shadow","mode":"drift","seed":"11029118800229461072","height":1.005,"speed":1.93,"sight":9.4,"skin":"c5b2a9","cloth":"332721","hair":"271a13","accent":"8a5435","detail":7,"crown":4,"width":0.973},{"id":120,"name":"Krasue","description":"Ma lai Thái Lan","kind":"statue","mode":"watch","seed":"13850487096556479293","height":0.895,"speed":1.69,"sight":8,"skin":"777a72","cloth":"4a4436","hair":"65665f","accent":"a98835","detail":1,"crown":0,"width":0.933},{"id":121,"name":"Krahang","description":"Ma nam bay bằng mẹt","kind":"floating","mode":"drift","seed":"5876516816528332931","height":0.97,"speed":1.71,"sight":6.1,"skin":"9b9375","cloth":"291c34","hair":"2f2835","accent":"8758ac","detail":6,"crown":1,"width":0.95},{"id":122,"name":"Preta","description":"Quỷ đói","kind":"winged","mode":"patrol","seed":"16689588624126908703","height":1.063,"speed":1.43,"sight":9.7,"skin":"a18981","cloth":"3d2d24","hair":"16100d","accent":"8b573a","detail":0,"crown":4,"width":0.987},{"id":123,"name":"Phi Pop","description":"Ma ăn nội tạng","kind":"masked","mode":"pulse","seed":"14344091717693180061","height":0.996,"speed":2.04,"sight":8.5,"skin":"a49a8e","cloth":"553634","hair":"231a19","accent":"b74942","detail":2,"crown":3,"width":0.973},{"id":124,"name":"Phi Tai Hong","description":"Oán hồn chết đột ngột","kind":"robed","mode":"patrol","seed":"4676707767027318212","height":0.983,"speed":1.22,"sight":6.7,"skin":"c0ab95","cloth":"415e4d","hair":"1b221e","accent":"316e49","detail":3,"crown":4,"width":0.917},{"id":125,"name":"Phi Am","description":"Ma đè","kind":"schoolgirl","mode":"drift","seed":"3471041891753776548","height":1.122,"speed":1.64,"sight":7.5,"skin":"bdb9af","cloth":"273534","hair":"2a302f","accent":"2b8f83","detail":5,"crown":4,"width":0.93},{"id":126,"name":"Phi Kong Koi","description":"Ma nhảy một chân trong rừng","kind":"schoolgirl","mode":"pulse","seed":"8236853197230905738","height":0.962,"speed":1.82,"sight":7.9,"skin":"c7bcb7","cloth":"462c3f","hair":"1e181c","accent":"6c2358","detail":6,"crown":0,"width":0.943},{"id":127,"name":"Nang Tani","description":"Ma nữ cây chuối","kind":"robed","mode":"crawl","seed":"16039461303270655392","height":0.874,"speed":1.68,"sight":7.6,"skin":"928772","cloth":"1b3844","hair":"1f272a","accent":"4894b4","detail":2,"crown":0,"width":0.93},{"id":128,"name":"Nang Takhian","description":"Ma nữ cây gỗ cổ thụ","kind":"masked","mode":"drift","seed":"14366869661540921104","height":1.153,"speed":1.7,"sight":9.3,"skin":"9f9694","cloth":"4e353d","hair":"27181d","accent":"8a344e","detail":7,"crown":2,"width":0.915},{"id":129,"name":"Nang Ram","description":"Ma nữ múa Thái","kind":"shadow","mode":"pulse","seed":"10440268758308442972","height":1.147,"speed":1.77,"sight":7.2,"skin":"b1a89d","cloth":"264441","hair":"1f2d2b","accent":"539f96","detail":5,"crown":3,"width":0.896},{"id":130,"name":"Kumantong","description":"Vong nhi nuôi lấy lộc","kind":"floating","mode":"crawl","seed":"12148606814780187772","height":1.069,"speed":1.57,"sight":10.6,"skin":"857f6a","cloth":"5b4234","hair":"34261e","accent":"ad6035","detail":5,"crown":2,"width":0.877},{"id":131,"name":"Luk Thep","description":"Búp bê thần linh","kind":"doll","mode":"patrol","seed":"3057608885276875934","height":1.002,"speed":1.76,"sight":10.9,"skin":"958c72","cloth":"132932","hair":"0d161a","accent":"3c6374","detail":7,"crown":4,"width":1.011},{"id":132,"name":"Pret","description":"Ma cao lều nghều miệng nhỏ","kind":"schoolgirl","mode":"patrol","seed":"14145962901281808261","height":1.032,"speed":1.7,"sight":10.1,"skin":"837369","cloth":"331e25","hair":"150d10","accent":"8d475c","detail":6,"crown":4,"width":0.923},{"id":133,"name":"Pontianak","description":"Ma nữ sản phụ Malaysia","kind":"floating","mode":"patrol","seed":"5447634648865237657","height":1.106,"speed":2.02,"sight":8.8,"skin":"998b7a","cloth":"19333f","hair":"0d1113","accent":"397189","detail":7,"crown":2,"width":0.949},{"id":134,"name":"Kuntilanak","description":"Ma nữ sản phụ Indonesia","kind":"floating","mode":"crawl","seed":"7080510658147184056","height":0.889,"speed":2.01,"sight":10.2,"skin":"c5b4a5","cloth":"422f35","hair":"1b1416","accent":"b2365b","detail":6,"crown":4,"width":0.943},{"id":135,"name":"Pocong","description":"Ma xác quấn khăn liệm","kind":"schoolgirl","mode":"patrol","seed":"11841248077388820220","height":1.161,"speed":1.96,"sight":9.5,"skin":"937e76","cloth":"1d2341","hair":"101322","accent":"33449d","detail":6,"crown":2,"width":1.021},{"id":136,"name":"Sundel Bolong","description":"Ma nữ lưng thủng lỗ","kind":"masked","mode":"patrol","seed":"16508442487784751282","height":1.144,"speed":1.59,"sight":6.2,"skin":"7e6b66","cloth":"431f1d","hair":"361c1a","accent":"7b2e29","detail":0,"crown":2,"width":0.999},{"id":137,"name":"Tuyul","description":"Ma trẻ con ăn trộm tiền","kind":"schoolgirl","mode":"crawl","seed":"15806515600258350840","height":0.935,"speed":1.36,"sight":9.4,"skin":"a7a198","cloth":"522846","hair":"34232f","accent":"9a347e","detail":3,"crown":4,"width":0.885},{"id":138,"name":"Genderuwo","description":"Quỷ lông lá cao lớn","kind":"tall","mode":"crawl","seed":"4567195365190354495","height":1.107,"speed":1.57,"sight":6.9,"skin":"958c72","cloth":"504528","hair":"2a271f","accent":"b6933a","detail":7,"crown":3,"width":1.015},{"id":139,"name":"Wewe Gombel","description":"Ma nữ bắt cóc trẻ em","kind":"child","mode":"patrol","seed":"8955238140252373771","height":1.043,"speed":1.91,"sight":9.1,"skin":"867469","cloth":"453a1e","hair":"262218","accent":"a58940","detail":2,"crown":2,"width":0.981},{"id":140,"name":"Rangda","description":"Nữ hoàng phù thủy ác quỷ Bali","kind":"aquatic","mode":"drift","seed":"14239924698256354753","height":1.057,"speed":1.34,"sight":7.6,"skin":"735b55","cloth":"3f3249","hair":"201c23","accent":"4e2371","detail":2,"crown":0,"width":0.864},{"id":141,"name":"Leyak","description":"Phù thủy bay đầu Bali","kind":"aquatic","mode":"drift","seed":"13557308064861043146","height":1.144,"speed":1.33,"sight":9.7,"skin":"beb198","cloth":"462f57","hair":"140d1a","accent":"683392","detail":1,"crown":3,"width":1.029},{"id":142,"name":"Manananggal","description":"Ma nửa người có cánh Philippines","kind":"winged","mode":"pulse","seed":"9170281046688146297","height":0.902,"speed":1.38,"sight":7.9,"skin":"ae9b98","cloth":"132831","hair":"181b1c","accent":"468aa8","detail":3,"crown":0,"width":0.952},{"id":143,"name":"Tiyanak","description":"Quỷ đội lốt trẻ sơ sinh","kind":"winged","mode":"pulse","seed":"6330990559658160616","height":0.976,"speed":1.63,"sight":10.9,"skin":"8f7f70","cloth":"32474f","hair":"16272f","accent":"24617c","detail":7,"crown":3,"width":0.867},{"id":144,"name":"Aswang","description":"Quái vật biến hình hút máu","kind":"aquatic","mode":"patrol","seed":"4379963195884477451","height":1.107,"speed":1.96,"sight":9.6,"skin":"816963","cloth":"37251b","hair":"1e1713","accent":"ae714e","detail":5,"crown":0,"width":0.953},{"id":145,"name":"Tikbalang","description":"Quái vật đầu ngựa thân người","kind":"beast","mode":"drift","seed":"17738813051989009526","height":1.115,"speed":1.24,"sight":8.7,"skin":"89857b","cloth":"31553f","hair":"29352e","accent":"277f4a","detail":2,"crown":0,"width":0.943},{"id":146,"name":"Kapre","description":"Người khổng lồ hút xì gà trên cây","kind":"tall","mode":"pulse","seed":"3312403936124329727","height":1.074,"speed":1.7,"sight":9.7,"skin":"807970","cloth":"332a25","hair":"312924","accent":"9b603e","detail":2,"crown":2,"width":1.12},{"id":147,"name":"White Lady","description":"Quý bà áo trắng","kind":"robed","mode":"crawl","seed":"4129149550572273644","height":1.078,"speed":1.4,"sight":10.5,"skin":"9c938f","cloth":"c7c3b7","hair":"130c11","accent":"7e2666","detail":5,"crown":2,"width":0.902},{"id":148,"name":"Black Lady","description":"Quý bà áo đen","kind":"robed","mode":"crawl","seed":"12857734134629100054","height":0.884,"speed":1.74,"sight":7.4,"skin":"8e887f","cloth":"25252a","hair":"211d24","accent":"562180","detail":0,"crown":4,"width":0.874},{"id":149,"name":"Cheonyeo Gwishin","description":"Ma trinh nữ Hàn Quốc","kind":"floating","mode":"pulse","seed":"9629241986349682068","height":1.145,"speed":1.24,"sight":9,"skin":"74665f","cloth":"612f3e","hair":"1f0f14","accent":"b6637c","detail":3,"crown":1,"width":0.912},{"id":150,"name":"Dalgyal Gwishin","description":"Ma quả trứng không mặt","kind":"masked","mode":"pulse","seed":"5580909822962995021","height":0.966,"speed":1.96,"sight":10.9,"skin":"83736a","cloth":"5f4e44","hair":"372f2a","accent":"70391b","detail":0,"crown":3,"width":1.058},{"id":151,"name":"Mul Gwishin","description":"Ma nước Hàn Quốc","kind":"aquatic","mode":"drift","seed":"3945164683370748617","height":1.131,"speed":1.39,"sight":6.7,"skin":"7a776b","cloth":"5f2a27","hair":"331917","accent":"894a46","detail":1,"crown":1,"width":0.984},{"id":152,"name":"Mongdal Gwishin","description":"Ma chàng trai độc thân","kind":"robed","mode":"drift","seed":"5437195404393047894","height":0.906,"speed":1.99,"sight":7.3,"skin":"a89780","cloth":"203127","hair":"29312c","accent":"31ab62","detail":0,"crown":3,"width":1.048},{"id":153,"name":"Jangsan Beom","description":"Quái thú hổ trắng giả giọng","kind":"beast","mode":"pulse","seed":"5969352098252105221","height":1.123,"speed":1.6,"sight":9.1,"skin":"c1b0ab","cloth":"3b5662","hair":"1f2c32","accent":"2e6075","detail":7,"crown":4,"width":0.953},{"id":154,"name":"Gumiho","description":"Hồ ly chín đuôi Hàn Quốc","kind":"beast","mode":"crawl","seed":"7590872407397721425","height":1.092,"speed":1.89,"sight":7.5,"skin":"b1a298","cloth":"25362c","hair":"1b211e","accent":"47825f","detail":0,"crown":2,"width":1.032},{"id":155,"name":"Dokkaebi","description":"Yêu tinh Hàn Quốc","kind":"statue","mode":"watch","seed":"15648414508461970438","height":1.157,"speed":1.61,"sight":9.8,"skin":"777a72","cloth":"183440","hair":"65665f","accent":"305e71","detail":2,"crown":1,"width":0.961},{"id":156,"name":"Bulgasari","description":"Quái thú ăn sắt","kind":"beast","mode":"pulse","seed":"4861134445746552461","height":1.086,"speed":1.16,"sight":7.5,"skin":"86776a","cloth":"4a3534","hair":"110a0a","accent":"884f4b","detail":0,"crown":4,"width":1.05},{"id":157,"name":"Eoduksini","description":"Ma bóng tối phình to","kind":"statue","mode":"watch","seed":"17859522243889565772","height":0.949,"speed":1.72,"sight":6.5,"skin":"777a72","cloth":"403824","hair":"65665f","accent":"7a6531","detail":5,"crown":4,"width":0.921},{"id":158,"name":"Changgwi","description":"Ma trành Hàn Quốc","kind":"robed","mode":"drift","seed":"9848198934373514901","height":0.903,"speed":2.01,"sight":9.7,"skin":"ad9a95","cloth":"2e3f46","hair":"101a1f","accent":"367590","detail":7,"crown":1,"width":0.985},{"id":159,"name":"Imugi","description":"Mãng xà chưa hóa rồng","kind":"shadow","mode":"patrol","seed":"10213708618861279317","height":0.92,"speed":1.69,"sight":10.2,"skin":"997b70","cloth":"463b1f","hair":"241e10","accent":"b59a55","detail":2,"crown":0,"width":0.925},{"id":160,"name":"Bloody Mary","description":"Bà Mary đẫm máu trong gương","kind":"masked","mode":"watch","seed":"13991810628127511965","height":1.123,"speed":1.72,"sight":10.8,"skin":"ab908b","cloth":"3b4f57","hair":"1a2c33","accent":"508297","detail":5,"crown":3,"width":0.867},{"id":161,"name":"Slenderman","description":"Gã mảnh khảnh không mặt","kind":"masked","mode":"crawl","seed":"7868642910714933217","height":1.056,"speed":1.38,"sight":7.7,"skin":"87816e","cloth":"1f3729","hair":"1e2320","accent":"447d5b","detail":5,"crown":2,"width":1.008},{"id":162,"name":"Jeff the Killer","description":"Sát nhân rạch miệng mỉm cười","kind":"masked","mode":"watch","seed":"16043643399143189836","height":1.02,"speed":1.88,"sight":7.6,"skin":"bbac9d","cloth":"1c413d","hair":"111918","accent":"407871","detail":5,"crown":1,"width":1.075},{"id":163,"name":"Smile Dog","description":"Chú chó mỉm cười quái dị","kind":"beast","mode":"crawl","seed":"11885427550280336668","height":0.909,"speed":1.85,"sight":7.8,"skin":"9d857a","cloth":"3f1925","hair":"372c2f","accent":"973754","detail":4,"crown":3,"width":0.963},{"id":164,"name":"Ben Drowned","description":"Linh hồn chết đuối trong game","kind":"floating","mode":"drift","seed":"14384993697961169215","height":1.007,"speed":1.73,"sight":6.5,"skin":"857a77","cloth":"2c2134","hair":"0f0914","accent":"8040b2","detail":3,"crown":3,"width":1.058},{"id":165,"name":"Eyeless Jack","description":"Gã Jack không mắt","kind":"masked","mode":"watch","seed":"17614316312464266887","height":1.059,"speed":1.92,"sight":6.2,"skin":"b8aaa0","cloth":"553b43","hair":"342126","accent":"902847","detail":7,"crown":1,"width":1.005},{"id":166,"name":"Laughing Jack","description":"Gã hề Jack cười điên dại","kind":"schoolgirl","mode":"patrol","seed":"32555556728111183","height":1.104,"speed":1.61,"sight":10.8,"skin":"827c78","cloth":"362b24","hair":"37251a","accent":"714127","detail":0,"crown":0,"width":0.94},{"id":167,"name":"Clockwork","description":"Cô gái gắn đồng hồ vào mắt","kind":"schoolgirl","mode":"watch","seed":"4034906193814454180","height":1.079,"speed":1.94,"sight":8.5,"skin":"978986","cloth":"29533a","hair":"121d17","accent":"3ca566","detail":0,"crown":2,"width":1.078},{"id":168,"name":"Ticci Toby","description":"Sát nhân cầm rìu co giật","kind":"masked","mode":"watch","seed":"14610368786454011671","height":0.939,"speed":1.3,"sight":9.5,"skin":"8f886a","cloth":"153531","hair":"223432","accent":"4fb7aa","detail":3,"crown":4,"width":1.059},{"id":169,"name":"Masky","description":"Sát nhân đeo mặt nạ trắng","kind":"masked","mode":"watch","seed":"13439124276040257601","height":0.987,"speed":1.75,"sight":7.9,"skin":"998d74","cloth":"232c59","hair":"11131e","accent":"34438f","detail":4,"crown":1,"width":0.987},{"id":170,"name":"Hoodie","description":"Sát nhân trùm mũ vàng","kind":"statue","mode":"watch","seed":"9574754624849931811","height":0.924,"speed":1.75,"sight":9.6,"skin":"777a72","cloth":"243b2d","hair":"65665f","accent":"3a7552","detail":3,"crown":4,"width":0.976},{"id":171,"name":"Herobrine","description":"Thực thể mắt trắng trong Minecraft","kind":"robed","mode":"patrol","seed":"16970123489354778941","height":1.133,"speed":2.01,"sight":6.2,"skin":"b2aca4","cloth":"615127","hair":"1a1917","accent":"a58d50","detail":6,"crown":3,"width":1.128},{"id":172,"name":"Siren Head","description":"Quái vật đầu còi hú","kind":"statue","mode":"watch","seed":"18321667585743909298","height":1.142,"speed":1.9,"sight":6.7,"skin":"777a72","cloth":"274654","hair":"65665f","accent":"2b7392","detail":2,"crown":0,"width":1.122},{"id":173,"name":"Cartoon Cat","description":"Mèo hoạt hình quái dị","kind":"beast","mode":"patrol","seed":"15859309159857290181","height":0.975,"speed":1.87,"sight":6.4,"skin":"a2998b","cloth":"47273e","hair":"281f26","accent":"a12b80","detail":5,"crown":4,"width":0.906},{"id":174,"name":"Long Horse","description":"Ngựa cổ dài vô tận","kind":"longneck","mode":"watch","seed":"17600852227660947072","height":1.111,"speed":1.64,"sight":9.4,"skin":"947e71","cloth":"2b2231","hair":"0e0a12","accent":"8a56b2","detail":7,"crown":4,"width":1.103},{"id":175,"name":"Momo","description":"Quái vật mặt người thân chim","kind":"winged","mode":"drift","seed":"15918126994393486392","height":1.161,"speed":1.34,"sight":7.7,"skin":"96887f","cloth":"2f2239","hair":"1e1c20","accent":"5b2e7d","detail":4,"crown":3,"width":0.957},{"id":176,"name":"Annabelle","description":"Búp bê quỷ ám","kind":"doll","mode":"crawl","seed":"3921403889707441835","height":0.875,"speed":1.2,"sight":8.1,"skin":"a49a88","cloth":"583b44","hair":"211518","accent":"a43254","detail":1,"crown":1,"width":1.03},{"id":177,"name":"Chucky","description":"Búp bê sát nhân","kind":"doll","mode":"patrol","seed":"15458029245957688806","height":0.943,"speed":1.36,"sight":7.5,"skin":"b1a09c","cloth":"3c2134","hair":"22151e","accent":"862b6d","detail":5,"crown":3,"width":0.907},{"id":178,"name":"Valak","description":"Ác quỷ sơ","kind":"robed","mode":"patrol","seed":"14462467451599010498","height":1.135,"speed":1.59,"sight":10.9,"skin":"c4b3aa","cloth":"1f3740","hair":"111415","accent":"5d95ad","detail":4,"crown":1,"width":1.112},{"id":179,"name":"Pennywise","description":"Gã hề nhảy múa","kind":"robed","mode":"watch","seed":"10776535509543916886","height":1.114,"speed":1.98,"sight":7,"skin":"a88f8b","cloth":"202335","hair":"1f2235","accent":"3043a9","detail":6,"crown":4,"width":1.083},{"id":180,"name":"Freddy Krueger","description":"Ác quỷ trong giấc mơ","kind":"shadow","mode":"pulse","seed":"3856801538889492125","height":1.069,"speed":1.6,"sight":7.9,"skin":"776d66","cloth":"483023","hair":"0e0b09","accent":"6c3a1f","detail":6,"crown":3,"width":1.111},{"id":181,"name":"Jason Voorhees","description":"Sát nhân đeo mặt nạ khúc côn cầu","kind":"masked","mode":"crawl","seed":"5743936820147357501","height":0.873,"speed":1.4,"sight":9.9,"skin":"bca78c","cloth":"381a18","hair":"301f1d","accent":"6d3d3a","detail":7,"crown":4,"width":1.015},{"id":182,"name":"Michael Myers","description":"Sát nhân bóng tối Halloween","kind":"statue","mode":"watch","seed":"14766259387515260949","height":1.165,"speed":1.53,"sight":10.8,"skin":"777a72","cloth":"532331","hair":"65665f","accent":"963c57","detail":4,"crown":2,"width":0.939},{"id":183,"name":"Leatherface","description":"Gã mặt da","kind":"schoolgirl","mode":"pulse","seed":"16103416381095481435","height":0.896,"speed":1.65,"sight":6.6,"skin":"8e876b","cloth":"494232","hair":"2f2a1c","accent":"a58e55","detail":7,"crown":2,"width":0.99},{"id":184,"name":"Ghostface","description":"Sát nhân mặt nạ ma","kind":"masked","mode":"drift","seed":"2570402742411263838","height":1.052,"speed":1.72,"sight":8.6,"skin":"9c9988","cloth":"63413f","hair":"160f0f","accent":"733835","detail":1,"crown":1,"width":1.114},{"id":185,"name":"Pinhead","description":"Thủ lĩnh quỷ cắm đinh","kind":"schoolgirl","mode":"drift","seed":"8578747497585540894","height":1.045,"speed":1.71,"sight":9.4,"skin":"9e9b92","cloth":"34515e","hair":"121618","accent":"1c556d","detail":4,"crown":2,"width":1.094},{"id":186,"name":"Candyman","description":"Ma kẹo ong","kind":"masked","mode":"watch","seed":"193946926922649287","height":0.985,"speed":1.9,"sight":6,"skin":"a18e7b","cloth":"472f22","hair":"241d19","accent":"a2603b","detail":3,"crown":4,"width":0.978},{"id":187,"name":"Samara Morgan","description":"Ma nữ giếng sâu","kind":"masked","mode":"patrol","seed":"4496405545625449141","height":1.052,"speed":1.65,"sight":8.5,"skin":"8f8777","cloth":"3d5a49","hair":"1e3728","accent":"3e7955","detail":7,"crown":1,"width":0.994},{"id":188,"name":"La Llorona","description":"Người phụ nữ khóc than","kind":"statue","mode":"watch","seed":"7998593794928713045","height":0.939,"speed":1.24,"sight":10,"skin":"777a72","cloth":"552849","hair":"65665f","accent":"99357d","detail":6,"crown":4,"width":1.062},{"id":189,"name":"El Cucuy","description":"Ông kẹ Mỹ Latin","kind":"robed","mode":"watch","seed":"17647818774367102638","height":0.9,"speed":1.86,"sight":9.1,"skin":"9a9483","cloth":"5e4436","hair":"231a15","accent":"af673f","detail":0,"crown":1,"width":0.862},{"id":190,"name":"El Silbón","description":"Người đàn ông huýt sáo","kind":"statue","mode":"watch","seed":"16292787631133826324","height":1.059,"speed":1.88,"sight":9.2,"skin":"777a72","cloth":"295954","hair":"65665f","accent":"38736c","detail":5,"crown":0,"width":1.088},{"id":191,"name":"Chupacabra","description":"Quái thú hút máu dê","kind":"beast","mode":"pulse","seed":"10448400380285216301","height":1.096,"speed":1.4,"sight":6.9,"skin":"7d7561","cloth":"613c27","hair":"110c09","accent":"aa7557","detail":3,"crown":3,"width":0.87},{"id":192,"name":"Mothman","description":"Người bướm báo điềm gở","kind":"statue","mode":"watch","seed":"15993647263558031029","height":0.914,"speed":1.54,"sight":6.6,"skin":"777a72","cloth":"354248","hair":"65665f","accent":"4a798d","detail":2,"crown":0,"width":0.938},{"id":193,"name":"Jersey Devil","description":"Ác quỷ vùng Jersey","kind":"robed","mode":"watch","seed":"3698748520684949787","height":1.125,"speed":1.82,"sight":8.3,"skin":"847b7a","cloth":"2c3043","hair":"101116","accent":"3e4ea0","detail":2,"crown":1,"width":1.06},{"id":194,"name":"Wendigo","description":"Quái thú ăn thịt người mùa đông","kind":"beast","mode":"drift","seed":"13643619027017528933","height":0.89,"speed":1.3,"sight":6.2,"skin":"8d7f7c","cloth":"2a4643","hair":"18322f","accent":"58a59c","detail":6,"crown":2,"width":0.995},{"id":195,"name":"Skinwalker","description":"Phù thủy lột da biến hình","kind":"aquatic","mode":"drift","seed":"6442352493038258132","height":0.972,"speed":1.88,"sight":6.4,"skin":"937c77","cloth":"572b38","hair":"341c23","accent":"7a3a4d","detail":6,"crown":2,"width":0.991},{"id":196,"name":"Rake","description":"Sinh vật cào cấu kỳ dị","kind":"beast","mode":"drift","seed":"8103891659975912597","height":1.161,"speed":1.68,"sight":8,"skin":"968b76","cloth":"305260","hair":"121314","accent":"36728c","detail":6,"crown":0,"width":0.95},{"id":197,"name":"Banshee","description":"Nữ thần báo tử hét vang","kind":"schoolgirl","mode":"patrol","seed":"6497572235547380949","height":1.043,"speed":1.39,"sight":6.5,"skin":"958f89","cloth":"345652","hair":"091110","accent":"46a79b","detail":0,"crown":2,"width":1.083},{"id":198,"name":"Dullahan","description":"Kỵ sĩ không đầu","kind":"floating","mode":"watch","seed":"6036537808253668421","height":0.888,"speed":1.39,"sight":10.1,"skin":"8f8786","cloth":"1d3742","hair":"162228","accent":"4c8097","detail":3,"crown":0,"width":0.927},{"id":199,"name":"Poltergeist","description":"Ma phá phách đồ đạc","kind":"floating","mode":"patrol","seed":"4085492626138448453","height":1.093,"speed":1.77,"sight":10.8,"skin":"8d8776","cloth":"4c2441","hair":"291a25","accent":"9d3c82","detail":3,"crown":4,"width":1.025},{"id":200,"name":"Shadow Person","description":"Người bóng đen","kind":"robed","mode":"patrol","seed":"7074270290908658497","height":1.158,"speed":1.68,"sight":10.7,"skin":"ab9e9b","cloth":"1a3b27","hair":"111c16","accent":"2ba95e","detail":7,"crown":0,"width":0.928},{"id":201,"name":"Hat Man","description":"Gã đội mũ bóng đen","kind":"winged","mode":"watch","seed":"366147460288008941","height":1.15,"speed":1.49,"sight":7.3,"skin":"b1a4a2","cloth":"28404b","hair":"1d2b31","accent":"256e8d","detail":6,"crown":4,"width":0.995},{"id":202,"name":"Black-Eyed Kids","description":"Những đứa trẻ mắt đen","kind":"robed","mode":"watch","seed":"8132883840502143626","height":0.991,"speed":1.87,"sight":10.5,"skin":"907774","cloth":"46242e","hair":"201619","accent":"712b40","detail":7,"crown":0,"width":0.95},{"id":203,"name":"Smiling Man","description":"Gã đàn ông nhảy múa mỉm cười","kind":"masked","mode":"pulse","seed":"14358395473846159429","height":0.883,"speed":1.65,"sight":7.6,"skin":"c8bbac","cloth":"43252e","hair":"1a1315","accent":"ab516c","detail":0,"crown":0,"width":1.098},{"id":204,"name":"Babadook","description":"Quái vật sách tranh","kind":"shadow","mode":"watch","seed":"761291462625042881","height":0.963,"speed":2.03,"sight":10.7,"skin":"a5977f","cloth":"3e1b18","hair":"2b1a19","accent":"924641","detail":3,"crown":3,"width":0.929},{"id":205,"name":"Boogeyman","description":"Ông kẹ phương Tây","kind":"statue","mode":"watch","seed":"6107579254087583116","height":0.875,"speed":1.47,"sight":8.4,"skin":"777a72","cloth":"25293c","hair":"65665f","accent":"29367e","detail":5,"crown":2,"width":1.105},{"id":206,"name":"Krampus","description":"Ác quỷ Giáng sinh","kind":"floating","mode":"drift","seed":"6737418958073268461","height":1.053,"speed":1.48,"sight":9,"skin":"7c7364","cloth":"3c242c","hair":"130d0f","accent":"9c2b4d","detail":7,"crown":3,"width":1.119},{"id":207,"name":"Dracula","description":"Ma cà rồng chúa","kind":"shadow","mode":"crawl","seed":"379612045919396523","height":0.939,"speed":1.59,"sight":8.3,"skin":"b1a78e","cloth":"3f2c2b","hair":"1a1111","accent":"ad3932","detail":7,"crown":1,"width":1.096},{"id":208,"name":"Nosferatu","description":"Ma cà rồng cổ đại","kind":"longneck","mode":"drift","seed":"17295644838589657437","height":1.045,"speed":1.42,"sight":7.1,"skin":"c9afa6","cloth":"335753","hair":"0d1413","accent":"4b938a","detail":1,"crown":1,"width":1.084},{"id":209,"name":"Bathsheba","description":"Phù thủy treo cổ","kind":"aquatic","mode":"watch","seed":"12088396920183786751","height":1.084,"speed":1.68,"sight":6.8,"skin":"94877c","cloth":"3b312b","hair":"110c0a","accent":"7d4d33","detail":5,"crown":0,"width":1.081},{"id":210,"name":"Vecna","description":"Chúa tể thế giới ngược","kind":"robed","mode":"crawl","seed":"11187006875989081925","height":1.116,"speed":1.36,"sight":7.1,"skin":"b6a39f","cloth":"57313d","hair":"160a0e","accent":"782840","detail":0,"crown":2,"width":0.896},{"id":211,"name":"Art the Clown","description":"Gã hề sát nhân câm","kind":"statue","mode":"watch","seed":"3923309937806351384","height":1.003,"speed":1.73,"sight":10.4,"skin":"777a72","cloth":"233a37","hair":"65665f","accent":"447a74","detail":7,"crown":2,"width":1.032},{"id":212,"name":"Jigsaw","description":"Sát nhân trò chơi sinh tử","kind":"robed","mode":"watch","seed":"2420657976682006362","height":0.996,"speed":1.17,"sight":7.5,"skin":"797459","cloth":"181e3d","hair":"1c1e28","accent":"3144ac","detail":2,"crown":1,"width":1.076},{"id":213,"name":"Regan MacNeil","description":"Cô bé bị quỷ ám","kind":"floating","mode":"crawl","seed":"17413132955940025331","height":1.14,"speed":1.98,"sight":11,"skin":"a59885","cloth":"415e5a","hair":"243332","accent":"42b2a5","detail":7,"crown":2,"width":1.028},{"id":214,"name":"Pazuzu","description":"Ác quỷ gió Assyria","kind":"masked","mode":"drift","seed":"10266298312570333776","height":1.104,"speed":1.18,"sight":9.8,"skin":"c8ab95","cloth":"203330","hair":"1c2020","accent":"46a095","detail":5,"crown":1,"width":1.001},{"id":215,"name":"Bagul","description":"Thần ăn linh hồn trẻ em","kind":"floating","mode":"watch","seed":"17184060666553031314","height":0.908,"speed":1.35,"sight":6.4,"skin":"968b80","cloth":"363c59","hair":"090a0f","accent":"5c68a9","detail":4,"crown":1,"width":0.885},{"id":216,"name":"Red Face Demon","description":"Quỷ mặt đỏ","kind":"floating","mode":"watch","seed":"15647569689851227989","height":1.034,"speed":1.81,"sight":6.7,"skin":"9d998a","cloth":"282d46","hair":"15161a","accent":"5b69b5","detail":7,"crown":1,"width":1.086},{"id":217,"name":"Woman in Black","description":"Người phụ nữ áo đen","kind":"robed","mode":"drift","seed":"7048657345148464629","height":1.112,"speed":1.49,"sight":8.3,"skin":"9b968b","cloth":"25252a","hair":"111618","accent":"3c6373","detail":0,"crown":3,"width":1.025},{"id":218,"name":"Nun","description":"Ma sơ","kind":"robed","mode":"drift","seed":"2926582245020347212","height":1.055,"speed":1.33,"sight":10.2,"skin":"a29c8f","cloth":"29413f","hair":"0c1413","accent":"47988f","detail":0,"crown":2,"width":1.04},{"id":219,"name":"Crooked Man","description":"Ông già còng lưng","kind":"floating","mode":"pulse","seed":"18329219203065921894","height":0.879,"speed":1.97,"sight":6.4,"skin":"b5a9a5","cloth":"1f2647","hair":"080910","accent":"404a7d","detail":4,"crown":1,"width":0.994},{"id":220,"name":"Ferryman","description":"Người lái đò âm phủ","kind":"schoolgirl","mode":"patrol","seed":"3080183394930082876","height":1.107,"speed":1.48,"sight":9.2,"skin":"9a8d79","cloth":"634c40","hair":"1f1510","accent":"865a42","detail":6,"crown":2,"width":1.111}]'),Hg={items:Vg},Se=n=>new Set(n),Wg={floating:Se([32,37,41,59,62,67,80,111,120,130,141,188,197]),masked:Se([20,26,30,43,49,66,69,70,74,92,97,100,145,150,161,162,165,169,181,183,184,186,187,211,214]),robed:Se([46,101,102,135,152,166,170,171,178,179,193,202,217,218]),shadow:Se([44,45,55,68,73,99,112,119,125,129,138,144,146,160,168,180,182,185,190,200,201,204,205,207,210,212,215,216,220]),child:Se([8,46,88,94,130,137,143,202]),tall:Se([10,138,146,161,219]),longneck:Se([22,59,63,174,208]),winged:Se([30,75,142,175,192,193,214]),beast:Se([174]),doll:Se([13,14,131,176,177])},jg=Se([8,10,11,24,26,31,38,40,41,42,43,44,45,46,47,48,49,52,54,56,59,67,68,69,70,71,73,74,75,76,79,80,81,82,85,86,88,90,93,97,98,99,100,101,102,106,107,111,112,113,114,115,116,117,118,121,122,126,130,132,137,138,143,144,145,146,152,155,156,157,159,161,162,165,166,168,169,170,171,172,173,174,177,179,180,181,182,183,184,185,186,189,190,191,192,193,194,195,196,198,200,201,203,204,205,206,207,208,210,211,212,214,215,219,220]),Xg=Se([8,24,26,31,41,42,44,45,47,49,56,59,67,70,74,86,88,97,98,100,101,102,112,113,114,116,130,132,137,138,143,146,150,155,157,165,171,172,180,185,194,196,198,206,208,210,214,216,219]),qg=Se([26,150,161,200]),Yg=Se([165,171,202]),Kg=Se([44,45,66,67,68,70,97,117,138,155,156,193,194,206,214]),Jg=Se([10,43,59,118,170,184,201,204,212,220]),Zg=Se([36,38,56,58]),$g=Se([116,198]),Qg=Se([80,111,120,141]),t_=Se([166,179,211]);function e_(n){const t=n.id;let e=n.kind;for(const[i,s]of Object.entries(Wg))s.has(t)&&(e=i);return{...n,kind:e,traits:{masculine:jg.has(t),bald:Xg.has(t),faceless:qg.has(t),eyeless:Yg.has(t),horns:Kg.has(t),hat:Jg.has(t),manyEyes:Zg.has(t),headless:$g.has(t),floatingHead:Qg.has(t),clown:t_.has(t)}}}const Ll=Object.assign({"../../Assets/Resources/Ghosts/G001.obj":()=>B(()=>import("./G001-C9q8bZLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G002.obj":()=>B(()=>import("./G002-ComhKvcm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G003.obj":()=>B(()=>import("./G003-CCBQoc3M.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G004.obj":()=>B(()=>import("./G004-CubqztKK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G005.obj":()=>B(()=>import("./G005-CPdvZVfR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G006.obj":()=>B(()=>import("./G006-DzK7yxFj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G007.obj":()=>B(()=>import("./G007-DQnHrOY8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G008.obj":()=>B(()=>import("./G008-r3p9ixBg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G009.obj":()=>B(()=>import("./G009-CTaJ7Gj9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G010.obj":()=>B(()=>import("./G010-BDb8nt0Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G011.obj":()=>B(()=>import("./G011-C3dn-alJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G012.obj":()=>B(()=>import("./G012-Bz842eNY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G013.obj":()=>B(()=>import("./G013-C7LB9NnR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G014.obj":()=>B(()=>import("./G014-CUFP58sd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G015.obj":()=>B(()=>import("./G015-Wf7BhxRi.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G016.obj":()=>B(()=>import("./G016-DptJBgrA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G017.obj":()=>B(()=>import("./G017-BPIBCx_b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G018.obj":()=>B(()=>import("./G018-BJ-9Isdt.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G019.obj":()=>B(()=>import("./G019-D1P0HESY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G020.obj":()=>B(()=>import("./G020-BrLH3iL9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G021.obj":()=>B(()=>import("./G021-BJ_YHVfv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G022.obj":()=>B(()=>import("./G022-B7oQjSZb.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G023.obj":()=>B(()=>import("./G023-Bu249GeM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G024.obj":()=>B(()=>import("./G024-4UNWLLIk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G025.obj":()=>B(()=>import("./G025-CuOdSPVz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G026.obj":()=>B(()=>import("./G026-CcGWOoXI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G027.obj":()=>B(()=>import("./G027-D9RcCpW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G028.obj":()=>B(()=>import("./G028-BBQRwrxP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G029.obj":()=>B(()=>import("./G029-CHY_cVZ3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G030.obj":()=>B(()=>import("./G030-DAFgLKao.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G031.obj":()=>B(()=>import("./G031-CQ9e9zUk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G032.obj":()=>B(()=>import("./G032-GjLu_VJ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G033.obj":()=>B(()=>import("./G033-Csjq1NGh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G034.obj":()=>B(()=>import("./G034-DNmol9xv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G035.obj":()=>B(()=>import("./G035-BpKa0YeT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G036.obj":()=>B(()=>import("./G036-CR7CkM-Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G037.obj":()=>B(()=>import("./G037-B4aToLnn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G038.obj":()=>B(()=>import("./G038-D-ujkD7C.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G039.obj":()=>B(()=>import("./G039-sTgVlWHU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G040.obj":()=>B(()=>import("./G040-FYqK3xD6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G041.obj":()=>B(()=>import("./G041-B1DWCMqu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G042.obj":()=>B(()=>import("./G042-DXHt6hzu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G043.obj":()=>B(()=>import("./G043-D_33waOP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G044.obj":()=>B(()=>import("./G044-Cq8db7pJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G045.obj":()=>B(()=>import("./G045-CI8eify9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G046.obj":()=>B(()=>import("./G046-Dcpzzwjr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G047.obj":()=>B(()=>import("./G047-BBNkeQ6z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G048.obj":()=>B(()=>import("./G048-CRMGBjZd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G049.obj":()=>B(()=>import("./G049-DLnlREZS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G050.obj":()=>B(()=>import("./G050-C9vuf4JC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G051.obj":()=>B(()=>import("./G051-91omNmMa.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G052.obj":()=>B(()=>import("./G052-DVPuHOnM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G053.obj":()=>B(()=>import("./G053-CTWeABOn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G054.obj":()=>B(()=>import("./G054-CC1wP5oc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G055.obj":()=>B(()=>import("./G055-CjVJ8zXy.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G056.obj":()=>B(()=>import("./G056-Be2lnfwS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G057.obj":()=>B(()=>import("./G057-m2U2DBDJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G058.obj":()=>B(()=>import("./G058-CS8phUJe.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G059.obj":()=>B(()=>import("./G059-BF3jIkW6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G060.obj":()=>B(()=>import("./G060-BrR_O4iQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G061.obj":()=>B(()=>import("./G061-CaNY_wW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G062.obj":()=>B(()=>import("./G062-BrSSWA3L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G063.obj":()=>B(()=>import("./G063-B3P2AJqU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G064.obj":()=>B(()=>import("./G064-DtX5zmSI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G065.obj":()=>B(()=>import("./G065-CoR7IW6K.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G066.obj":()=>B(()=>import("./G066-DPFi1f4a.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G067.obj":()=>B(()=>import("./G067-c9EJAuJW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G068.obj":()=>B(()=>import("./G068-DEQa-aJG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G069.obj":()=>B(()=>import("./G069-CPQuiziK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G070.obj":()=>B(()=>import("./G070-CraeRutv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G071.obj":()=>B(()=>import("./G071-Bfof1GEs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G072.obj":()=>B(()=>import("./G072-iXPhUOcM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G073.obj":()=>B(()=>import("./G073-BXENyca1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G074.obj":()=>B(()=>import("./G074-VYRe8JZ2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G075.obj":()=>B(()=>import("./G075-BItUL__L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G076.obj":()=>B(()=>import("./G076-Ch22zK2-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G077.obj":()=>B(()=>import("./G077-CyvB_ORK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G078.obj":()=>B(()=>import("./G078-BvxZMkKv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G079.obj":()=>B(()=>import("./G079-cD-wGMUn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G080.obj":()=>B(()=>import("./G080-Bym41VJV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G081.obj":()=>B(()=>import("./G081-DjA1Z6cV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G082.obj":()=>B(()=>import("./G082-DxIwDvbr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G083.obj":()=>B(()=>import("./G083-CNLJvKC8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G084.obj":()=>B(()=>import("./G084-BgJnP8Wm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G085.obj":()=>B(()=>import("./G085-DkhrChfl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G086.obj":()=>B(()=>import("./G086-TPLNnGRq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G087.obj":()=>B(()=>import("./G087-NX_u7jbv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G088.obj":()=>B(()=>import("./G088-mNr7Y5xO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G089.obj":()=>B(()=>import("./G089-DW2gaz3P.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G090.obj":()=>B(()=>import("./G090-L32NoO31.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G091.obj":()=>B(()=>import("./G091-BdjKtEN2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G092.obj":()=>B(()=>import("./G092-BAAk9VIB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G093.obj":()=>B(()=>import("./G093-DHADxHcP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G094.obj":()=>B(()=>import("./G094-DsT5PVK9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G095.obj":()=>B(()=>import("./G095-D7GMuCgH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G096.obj":()=>B(()=>import("./G096-CvqL0eqM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G097.obj":()=>B(()=>import("./G097-DL3aCk8Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G098.obj":()=>B(()=>import("./G098-041nGckV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G099.obj":()=>B(()=>import("./G099-3SodxjhX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G100.obj":()=>B(()=>import("./G100-DcVgV2Tu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G101.obj":()=>B(()=>import("./G101-Cg0erGF2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G102.obj":()=>B(()=>import("./G102-CUvtfTY4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G103.obj":()=>B(()=>import("./G103-CqHY0IyW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G104.obj":()=>B(()=>import("./G104-CQ2izn57.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G105.obj":()=>B(()=>import("./G105-BufBsxc-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G106.obj":()=>B(()=>import("./G106-tGZjMOdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G107.obj":()=>B(()=>import("./G107-CKLieTz1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G108.obj":()=>B(()=>import("./G108-DhpKe8Og.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G109.obj":()=>B(()=>import("./G109-h9uMNw4j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G110.obj":()=>B(()=>import("./G110-CvByoF42.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G111.obj":()=>B(()=>import("./G111-CbbPfXph.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G112.obj":()=>B(()=>import("./G112-BI7Id0_O.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G113.obj":()=>B(()=>import("./G113-BrMXZm7b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G114.obj":()=>B(()=>import("./G114-DLanEUBp.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G115.obj":()=>B(()=>import("./G115-CDNZvvb6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G116.obj":()=>B(()=>import("./G116-B9Px3ASO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G117.obj":()=>B(()=>import("./G117-CZBBs5iM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G118.obj":()=>B(()=>import("./G118-BIoc6hTQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G119.obj":()=>B(()=>import("./G119-CwPcFM_X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G120.obj":()=>B(()=>import("./G120-RsO7_xyX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G121.obj":()=>B(()=>import("./G121-DULD4jvB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G122.obj":()=>B(()=>import("./G122-BPWrjTPj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G123.obj":()=>B(()=>import("./G123-1XPf_VT-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G124.obj":()=>B(()=>import("./G124-CF6A1zfC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G125.obj":()=>B(()=>import("./G125-BJxiXTkj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G126.obj":()=>B(()=>import("./G126-B9ZzkqB7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G127.obj":()=>B(()=>import("./G127-B_pB1SEl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G128.obj":()=>B(()=>import("./G128-qOg3Dero.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G129.obj":()=>B(()=>import("./G129-C6Hb2Pn5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G130.obj":()=>B(()=>import("./G130-B1RntoO1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G131.obj":()=>B(()=>import("./G131-Dcw7WYo4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G132.obj":()=>B(()=>import("./G132-DfRor6lR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G133.obj":()=>B(()=>import("./G133-VuWzgJOY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G134.obj":()=>B(()=>import("./G134-D2jqT9Sc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G135.obj":()=>B(()=>import("./G135-BJnWBlwA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G136.obj":()=>B(()=>import("./G136-BV65aWRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G137.obj":()=>B(()=>import("./G137-TrTYOaek.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G138.obj":()=>B(()=>import("./G138-B3xknM0X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G139.obj":()=>B(()=>import("./G139-BOVeKoZj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G140.obj":()=>B(()=>import("./G140-CDQCc9M8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G141.obj":()=>B(()=>import("./G141-B3Bj3jOD.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G142.obj":()=>B(()=>import("./G142-fSnLiI2S.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G143.obj":()=>B(()=>import("./G143-B7L0DP6I.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G144.obj":()=>B(()=>import("./G144-CS64EON6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G145.obj":()=>B(()=>import("./G145-BmffH5aq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G146.obj":()=>B(()=>import("./G146-Cuh5aT0Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G147.obj":()=>B(()=>import("./G147-D2E8s9HG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G148.obj":()=>B(()=>import("./G148-NN3w4FDz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G149.obj":()=>B(()=>import("./G149-DRjWze_o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G150.obj":()=>B(()=>import("./G150-BpOLpC9F.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G151.obj":()=>B(()=>import("./G151-Dw8YxJ2o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G152.obj":()=>B(()=>import("./G152-Bv59yfkx.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G153.obj":()=>B(()=>import("./G153-CKighyZc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G154.obj":()=>B(()=>import("./G154-CdIOMaO9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G155.obj":()=>B(()=>import("./G155-hcI-jTz0.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G156.obj":()=>B(()=>import("./G156-DlyfkBft.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G157.obj":()=>B(()=>import("./G157-D31JPxve.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G158.obj":()=>B(()=>import("./G158-CvKqeI2Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G159.obj":()=>B(()=>import("./G159-B_7sXsJf.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G160.obj":()=>B(()=>import("./G160-CWixjVLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G161.obj":()=>B(()=>import("./G161-Cq7aNbu-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G162.obj":()=>B(()=>import("./G162-DokxeEUc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G163.obj":()=>B(()=>import("./G163-BaNXF0KP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G164.obj":()=>B(()=>import("./G164-_tewHZwW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G165.obj":()=>B(()=>import("./G165-Bw5RZIz9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G166.obj":()=>B(()=>import("./G166-DvAMtAlg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G167.obj":()=>B(()=>import("./G167-3vcpI0d2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G168.obj":()=>B(()=>import("./G168-xLc7prpK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G169.obj":()=>B(()=>import("./G169-Bto6d7M3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G170.obj":()=>B(()=>import("./G170-CiIZ_TFd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G171.obj":()=>B(()=>import("./G171-Cl4rNhzB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G172.obj":()=>B(()=>import("./G172-BiSOxvHQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G173.obj":()=>B(()=>import("./G173-CXpqZzu_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G174.obj":()=>B(()=>import("./G174-BBs-E7_q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G175.obj":()=>B(()=>import("./G175-Bcc_LA0-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G176.obj":()=>B(()=>import("./G176-5KPwQDoI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G177.obj":()=>B(()=>import("./G177-D4vqv91B.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G178.obj":()=>B(()=>import("./G178-CKSdDfGP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G179.obj":()=>B(()=>import("./G179-t_QNo8Th.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G180.obj":()=>B(()=>import("./G180-DogiqJ0j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G181.obj":()=>B(()=>import("./G181-DzniELhh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G182.obj":()=>B(()=>import("./G182-C-0Iw_lk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G183.obj":()=>B(()=>import("./G183-C3HSdeJH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G184.obj":()=>B(()=>import("./G184-DZVENAdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G185.obj":()=>B(()=>import("./G185-D4AdlmRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G186.obj":()=>B(()=>import("./G186-Cg33dbIh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G187.obj":()=>B(()=>import("./G187-Nc9po9gW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G188.obj":()=>B(()=>import("./G188-Af8nNAQ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G189.obj":()=>B(()=>import("./G189-DXVUYUM-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G190.obj":()=>B(()=>import("./G190-BQi78HQA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G191.obj":()=>B(()=>import("./G191-BQbMpkoj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G192.obj":()=>B(()=>import("./G192-CqbQZ4fw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G193.obj":()=>B(()=>import("./G193-DjdJ03Bs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G194.obj":()=>B(()=>import("./G194-D91Vg0Zs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G195.obj":()=>B(()=>import("./G195-B8I4OeLc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G196.obj":()=>B(()=>import("./G196-BxYMJyiZ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G197.obj":()=>B(()=>import("./G197-Ci2SxjM1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G198.obj":()=>B(()=>import("./G198-C6-HHDM6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G199.obj":()=>B(()=>import("./G199-BkilWcBo.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G200.obj":()=>B(()=>import("./G200-P34stwwq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G201.obj":()=>B(()=>import("./G201-e2ge0vD5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G202.obj":()=>B(()=>import("./G202-BW7QBvE6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G203.obj":()=>B(()=>import("./G203-CZt9tiNj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G204.obj":()=>B(()=>import("./G204-DpWr2Tut.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G205.obj":()=>B(()=>import("./G205-CU62uS3T.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G206.obj":()=>B(()=>import("./G206-DuZupjo5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G207.obj":()=>B(()=>import("./G207-y6QzuJq7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G208.obj":()=>B(()=>import("./G208-CZjsMkoB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G209.obj":()=>B(()=>import("./G209-C9nJO1Bw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G210.obj":()=>B(()=>import("./G210-fpcs6j-p.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G211.obj":()=>B(()=>import("./G211-GlK2xH8b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G212.obj":()=>B(()=>import("./G212-yxg__m86.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G213.obj":()=>B(()=>import("./G213-CSwijJSM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G214.obj":()=>B(()=>import("./G214-qvX_qN9l.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G215.obj":()=>B(()=>import("./G215-DBeHdO9Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G216.obj":()=>B(()=>import("./G216-BNJa6BCc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G217.obj":()=>B(()=>import("./G217-BVScR25N.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G218.obj":()=>B(()=>import("./G218-Cb7e--vg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G219.obj":()=>B(()=>import("./G219-CXze8f-A.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G220.obj":()=>B(()=>import("./G220-D0GeBthJ.js"),[],import.meta.url).then(n=>n.default)}),li=new Map,ts=Hg.items;new URL(""+new URL("Student-mIC0_cjU.obj",import.meta.url).href,import.meta.url).href;function n_(n){const t={Skin:n.skin,Cloth:n.cloth,Hair:n.hair,Accent:n.accent,Top:"d6d1c5",Lips:"79534f",HairLight:"30272b",Eyes:"d9c8a0",Bone:"a49b91",Metal:"766b62",Shadow:"211b23"};return Object.fromEntries(Object.entries(t).map(([e,i])=>{const s=new be({color:"#"+i,roughness:e==="Hair"?.68:.85,metalness:e==="Metal"?.35:.02,emissive:e==="Eyes"?"#382518":"#000000",emissiveIntensity:.35});return Ng(s,e),[e,s]}))}async function ec(n){if(n.id===1)return tc("hanako");if(n=e_(n),n.source!=="obj")return n.kind==="beast"||n.kind==="screen"||[30,75].includes(n.id)?Rg(n):Cg(n);const t="G"+String(n.id).padStart(3,"0");if(!li.has(t)){li.size>=12&&li.delete(li.keys().next().value);const e="../../Assets/Resources/Ghosts/"+t+".obj",i=(async()=>{if(!Ll[e])throw new Error("Missing "+t);const s=await Ll[e](),r=await fetch(s);if(!r.ok)throw new Error("Cannot load "+t);const o=new zg().parse(await r.text()),a=n_(n);return o.traverse(c=>{if(!c.isMesh)return;const l=h=>a[h.name.split("_").at(-1)]||a.Cloth;c.material=Array.isArray(c.material)?c.material.map(l):l(c.material),c.castShadow=!0,c.receiveShadow=!0,Pg(c)}),Lg(o,n),Dg(o,n),o})();li.set(t,i),i.catch(()=>li.delete(t))}return(await li.get(t)).clone(!0)}async function i_(n="student"){return tc(n)}function Lh(n){const t=n.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),i=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER);return/swiftshader|llvmpipe|software|swrast/i.test(i||"")}class s_{constructor(t){this.renderer=t,this.available=t.extensions.has("EXT_color_buffer_float"),this.size=new ht,this.available&&(this.target=new $n(1,1,{type:wi,depthBuffer:!0,stencilBuffer:!1}),this.target.samples=Math.min(2,t.capabilities.maxSamples||0),this.uniforms={image:{value:this.target.texture},pixel:{value:new ht(1,1)},time:{value:0}},this.material=new kn({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv=uv;
          gl_Position=vec4(position.xy,0.0,1.0);
        }
      `,fragmentShader:`
        uniform sampler2D image;
        uniform vec2 pixel;
        uniform float time;
        varying vec2 vUv;
        vec3 bright(vec2 uv) {
          vec3 c=texture2D(image,uv).rgb;
          float l=max(max(c.r,c.g),c.b);
          return c*smoothstep(0.9,2.3,l);
        }
        void main() {
          vec3 color=texture2D(image,vUv).rgb;
          vec2 a=pixel*2.0,b=pixel*6.0;
          vec3 halo=bright(vUv+vec2(a.x,0.0))+bright(vUv-vec2(a.x,0.0))
            +bright(vUv+vec2(0.0,a.y))+bright(vUv-vec2(0.0,a.y));
          halo+=bright(vUv+b)+bright(vUv-b)
            +bright(vUv+vec2(b.x,-b.y))+bright(vUv+vec2(-b.x,b.y));
          color+=halo*0.018;
          vec2 q=vUv-0.5;
          color*=1.0-0.13*dot(q,q);
          float grain=fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453);
          color*=1.0+(grain-0.5)*0.014;
          gl_FragColor=vec4(max(color,vec3(0.0)),1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),this.scene=new Ga,this.camera=new Za(-1,1,1,-1,0,1),this.quad=new te(new ve(2,2),this.material),this.quad.frustumCulled=!1,this.scene.add(this.quad))}render(t,e,i,s){const r=this.renderer;if(!s||!this.available){r.render(t,e);return}r.getDrawingBufferSize(this.size),(this.target.width!==this.size.x||this.target.height!==this.size.y)&&(this.target.setSize(this.size.x,this.size.y),this.uniforms.pixel.value.set(1/this.size.x,1/this.size.y)),this.uniforms.time.value=Math.floor(i*12)%1e3,r.setRenderTarget(this.target),r.render(t,e),r.setRenderTarget(null),r.render(this.scene,this.camera)}}function r_(n){if(!n.extensions.has("EXT_color_buffer_float"))return null;const t=256,e=128,i=new Uint16Array(t*e*4),s=iu.toHalfFloat,r=(l,h,d)=>Jn.smoothstep(d,l,h);for(let l=0;l<e;l++)for(let h=0;h<t;h++){const d=(h+.5)/t,f=(l+.5)/e,u=(f-.5)*Math.PI,m=Math.sin(u),v=r(.1,.95,m),g=1-r(-.95,-.25,m);let p=.035+v*.1+g*.028,b=.045+v*.12+g*.023,M=.055+v*.13+g*.019;const y=d*12%1,A=f*7%1,S=(1-r(.19,.24,Math.abs(y-.5)))*(1-r(.28,.36,Math.abs(A-.5)))*r(.42,.58,m)*(1-r(.93,1,m)),D=Math.floor(d*12)%3===0;p+=S*(D?3.2:1.65),b+=S*(D?1.9:2.25),M+=S*(D?1:2.65);const w=(1-r(.31,.36,Math.abs(d*18%1-.5)))*r(-.18,-.08,m)*(1-r(.31,.38,m));p+=w*.09,b+=w*.17,M+=w*.23;const _=(l*t+h)*4;i[_]=s(p),i[_+1]=s(b),i[_+2]=s(M),i[_+3]=s(1)}const o=new Ti(i,t,e,Ce,wi);o.mapping=Rr,o.colorSpace=yi,o.needsUpdate=!0;const a=new va(n),c=a.fromEquirectangular(o);return o.dispose(),a.dispose(),c}class o_{constructor(t,e){this.ctx=t,this.enabled=!0,this.active=!1,this.seed=71,this.floor=1,this.bus=t.createGain(),this.bus.gain.value=0,this.bus.connect(e),this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=260,this.filter.Q.value=.7,this.filter.connect(this.bus),this.voices=[43,57,69].map((i,s)=>{const r=t.createOscillator(),o=t.createGain();return r.type=s===1?"triangle":"sine",r.frequency.value=i,o.gain.value=[.11,.045,.025][s],r.connect(o),o.connect(this.filter),r.start(),{osc:r,gain:o}}),this.nextUpdate=0,this.nextBell=0}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}level(){const t=this.ctx.currentTime;this.bus.gain.setTargetAtTime(this.active&&this.enabled?.55:0,t,.25)}resume(){this.active=!0,this.nextBell=this.ctx.currentTime+3,this.level()}pause(){this.active=!1,this.level()}setEnabled(t){this.enabled=!!t,this.level()}bell(t,e,i){const s=this.ctx,r=s.currentTime,o=s.createOscillator(),a=s.createOscillator(),c=s.createGain(),l=s.createGain(),h=s.createStereoPanner?.();o.type="sine",a.type="sine",o.frequency.value=t,a.frequency.value=t*2.73,l.gain.value=.13,a.connect(l),l.connect(c),o.connect(c),c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(i,r+.035),c.gain.exponentialRampToValueAtTime(1e-4,r+2.4),h?(h.pan.value=e,c.connect(h),h.connect(this.bus)):c.connect(this.bus),o.start(r),a.start(r),o.stop(r+2.45),a.stop(r+2.45),o.onended=()=>{o.disconnect(),a.disconnect(),l.disconnect(),c.disconnect(),h?.disconnect()}}tick(t,e,i){if(!this.active||!this.enabled)return;const s=this.ctx,r=s.currentTime;if(r>=this.nextUpdate){this.nextUpdate=r+.35;const o=Math.max(t,Math.max(0,1-e/12)*.65),a=[43,40,46],c=a[Math.max(0,Math.min(2,i-1))];[c,c*1.325,c*(1.6+o*.025)].forEach((l,h)=>this.voices[h].osc.frequency.setTargetAtTime(l,r,1.1)),this.filter.frequency.setTargetAtTime(230+o*330,r,.5)}if(r>=this.nextBell){const o=[185,220,247,277,330,370];this.bell(o[Math.floor(this.random()*o.length)],this.random()*1.4-.7,.035+t*.025),this.nextBell=r+5+this.random()*8-t*2}}}class a_{constructor(){this.volume=.65,this.ctx=null,this.active=!1,this.music=!0}start(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume*.35,this.master.connect(e.destination),this.score=new o_(e,this.master),this.score.setEnabled(this.music);const i=e.sampleRate*4,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);let o=0,a=429;for(let f=0;f<i;f++){a=Math.imul(a,1664525)+1013904223>>>0;const u=a/2147483648-1,m=f/e.sampleRate;o=.96*o+.04*u;const v=Math.min(1,f/300,(i-1-f)/300);r[f]=(o*.26+Math.sin(2*Math.PI*47*m)*.05+Math.sin(2*Math.PI*63*m)*.025)*v}this.air=e.createBufferSource(),this.air.buffer=s,this.air.loop=!0,this.airGain=e.createGain(),this.airGain.gain.value=.45,this.air.connect(this.airGain),this.airGain.connect(this.master),this.air.start();const c=e.createBuffer(1,i,e.sampleRate),l=c.getChannelData(0);this.noiseBuffer=c;let h=0;for(let f=0;f<i;f++){a=Math.imul(a,1664525)+1013904223>>>0;const u=a/2147483648-1,m=f/e.sampleRate;h=.91*h+.09*u;const v=Math.min(1,f/500,(i-1-f)/500);l[f]=(u-h)*(.12+.025*Math.sin(2*Math.PI*.5*m))*v}this.rain=e.createBufferSource(),this.rain.buffer=c,this.rain.loop=!0;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=3800,this.rainGain=e.createGain(),this.rainGain.gain.value=.28,this.rain.connect(d),d.connect(this.rainGain),this.rainGain.connect(this.master),this.rain.start()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.active=!0,this.score?.resume(),this.airGain?.gain.setTargetAtTime(.45,this.ctx.currentTime,.15),this.rainGain?.gain.setTargetAtTime(.28,this.ctx.currentTime,.15)}pause(){this.active=!1,this.score?.pause(),this.ctx&&(this.airGain.gain.setTargetAtTime(.03,this.ctx.currentTime,.18),this.rainGain?.gain.setTargetAtTime(.06,this.ctx.currentTime,.18))}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ctx&&this.master.gain.setTargetAtTime(this.volume*.35,this.ctx.currentTime,.04)}setMusic(t){this.music=!!t,this.score?.setEnabled(this.music)}updateScore(t,e,i){this.score?.tick(t,e,i)}output(t,e=0){if(!this.ctx.createStereoPanner)return t.connect(this.master),()=>t.disconnect();const i=this.ctx.createStereoPanner();return i.pan.value=Math.max(-1,Math.min(1,e)),t.connect(i),i.connect(this.master),()=>{t.disconnect(),i.disconnect()}}whisper(t,e=1){if(!this.ctx||!this.active||!this.noiseBuffer)return;const i=this.ctx,s=i.currentTime,r=i.createBufferSource(),o=i.createBiquadFilter();r.buffer=this.noiseBuffer,o.type="bandpass",o.Q.value=1.8,o.frequency.setValueAtTime(680,s),o.frequency.exponentialRampToValueAtTime(1150,s+.45);const a=i.createGain(),c=.3*Math.max(.1,Math.min(1,e));a.gain.setValueAtTime(.001,s),a.gain.exponentialRampToValueAtTime(c,s+.12),a.gain.exponentialRampToValueAtTime(.001,s+.85),r.connect(o),o.connect(a);const l=this.output(a,t);r.start(s,.5,.9),r.onended=()=>{r.disconnect(),o.disconnect(),l()}}play(t,e=0,i=1){if(!this.ctx)return;const s=this.ctx,r=s.currentTime,o={step:[95,48,.16,"triangle",.35],seal:[480,710,.46,"sine",.26],fear:[83,49,.65,"triangle",.34],door:[110,42,.8,"triangle",.32],ui:[560,480,.1,"sine",.16]},[a,c,l,h,d]=o[t]||o.ui,f=s.createOscillator(),u=s.createGain();f.type=h,f.frequency.setValueAtTime(a,r),f.frequency.exponentialRampToValueAtTime(c,r+l),u.gain.setValueAtTime(.001,r),u.gain.exponentialRampToValueAtTime(Math.max(.001,d*i),r+.015),u.gain.exponentialRampToValueAtTime(.001,r+l),f.connect(u);const m=this.output(u,e);f.start(r),f.stop(r+l+.02),f.onended=()=>{f.disconnect(),m()}}}const Hn=(n,t,e)=>Math.max(t,Math.min(e,n)),_r=(n,t,e)=>new O(n,t,e);function hi(n,t){try{const e=localStorage.getItem("school-"+n);return e===null?t:Number(e)}catch{return t}}function vi(n,t){try{localStorage.setItem("school-"+n,String(t))}catch{}}const ba="school-checkpoint-v1";function Co(){try{const n=JSON.parse(localStorage.getItem(ba));return!n||!Number.isInteger(n.floor)||n.floor<1||n.floor>Qa||!Number.isInteger(n.run)||n.run<0||!Number.isFinite(n.elapsed)||n.elapsed<0?null:n}catch{return null}}function Il(n){try{n?localStorage.setItem(ba,JSON.stringify(n)):localStorage.removeItem(ba)}catch{}}function nc(){try{const n=JSON.parse(localStorage.getItem("school-journal-v1"));return Array.isArray(n)?[...new Set(n.filter(t=>Number.isInteger(t)&&t>=0&&t<9))]:[]}catch{return[]}}function c_(n){const t=nc();t.includes(n)||t.push(n);try{localStorage.setItem("school-journal-v1",JSON.stringify(t))}catch{}}class l_{constructor(t,e,i,s){this.profile=t,this.world=e,this.pos={...i},this.target={...i},this.patrol=e.nav.nodes[t.id%e.nav.nodes.length],this.rng=Ze(t.id*71),this.decision=0,this.pulse=7+t.id%5,this.lastKnown=null,this.memory=0,this.root=new he,this.root.position.set(i.x,0,i.z),s.add(this.root),this.root.add(ya()),this.model=null,ec(t).then(r=>{this.dead||(this.model=r,this.root.add(r))}).catch(console.error)}tick(t,e,i,s,r=!0,o=0,a=!0){const c=this.profile,l=this.world,h=this.pos;let d=Ke(h,e);const f=h.x-e.x,u=h.z-e.z,m=r&&l.visible(h,e)&&d<15&&(f*i.x+u*i.z)/Math.max(.01,d)>.68;if(this.pulse-=t,c.mode==="pulse"&&this.pulse<=0&&(this.pulse=7+c.id%5,r&&!m))for(let p=0;p<l.nav.nodes.length;p++){const b=l.nav.nodes[(p+c.id+Math.floor(this.rng()*l.nav.nodes.length))%l.nav.nodes.length],M=Ke(b,e);if(M>5&&M<12&&((b.x-e.x)*i.x+(b.z-e.z)*i.z)/M<.25){this.pos={...b},this.root.position.set(b.x,0,b.z);break}}const v=r&&d<c.sight*(a?1:.7)&&(c.mode==="drift"||l.visible(this.pos,e)),g=r&&o>0&&d<o;if(v||g?(this.lastKnown={...e},this.memory=v?5:3):(this.memory=Math.max(0,this.memory-t),(this.memory<=0||this.lastKnown&&Ke(this.pos,this.lastKnown)<.6)&&(this.lastKnown=null)),this.decision-=t,this.decision<=0&&(this.decision=.55,Ke(this.pos,this.patrol)<.7&&(this.patrol=l.nav.nodes[Math.floor(this.rng()*l.nav.nodes.length)]),this.target=l.next(this.pos,this.lastKnown||this.patrol)),!((c.mode==="watch"||c.mode==="still")&&m)){let p=c.speed*(c.mode==="crawl"?1.2*(s?1.12:1):c.mode==="drift"?.72:1);const b=this.target.x-this.pos.x,M=this.target.z-this.pos.z,y=Math.hypot(b,M);if(y>.025){const A=Math.min(y,p*t),S={x:this.pos.x+b/y*A,z:this.pos.z+M/y*A};l.visible(this.pos,S)&&(this.pos=S);const D=Math.atan2(b,M),w=this.root.rotation.y,_=Math.atan2(Math.sin(D-w),Math.cos(D-w));this.root.rotation.y+=_*Math.min(1,t*5)}}if(this.root.position.set(this.pos.x,0,this.pos.z),this.model){const p=performance.now()*.001;this.model.position.y=.03*Math.sin(p*3+c.id),Ch(this.model,p+c.id)}}dispose(t){this.dead=!0,t.remove(this.root)}}class h_{constructor(t,e={}){this.canvas=t,this.cb=e,this.mode="title",this.generation=0,this.keys=new Set,this.scene=new Ga,this.scene.background=new Wt(1385515),this.scene.fog=new Fa(1385515,.027),this.camera=new Oe(64,1,.055,85),this.camera.rotation.order="YXZ",this.renderer=new Mh({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.software=Lh(this.renderer),this.quality=hi("quality",this.software||matchMedia("(pointer: coarse)").matches?0:1)?1:0,this.renderScale=Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1),this.renderer.setPixelRatio(this.renderScale),this.frameAverage=16.7,this.nextPerfCheck=0,this.shadowInterval=50,this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.type=kl,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Ea,this.renderer.toneMappingExposure=1.13,this.renderer.outputColorSpace=xe,this.cinema=new s_(this.renderer),this.forceCinema=new URLSearchParams(location.search).get("effects")==="1",this.environmentTarget=null,this.updateEnvironment(),this.scene.add(new fh(11127509,5325112,1));const i=new _a(11586521,1.35);i.position.set(7,14,-16),i.target.position.set(0,0,-8),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-19,right:19,top:22,bottom:-22,near:.5,far:50}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-6e-4,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,this.scene.add(i,i.target),this.moon=i,this.torch=new af(16769457,78,21,Math.PI/5,.45,2),this.torch.castShadow=!0,this.torch.shadow.mapSize.set(512,512),this.torch.shadow.bias=-.001,this.scene.add(this.torch,this.torch.target),this.sealLight=new Er(16758108,3.2,4,2),this.sealLight.visible=!1,this.scene.add(this.sealLight),this.scene.add(this.camera),this.hand=this.makeHand(),this.camera.add(this.hand),this.student=new he,this.scene.add(this.student),this.studentShadow=ya(),this.scene.add(this.studentShadow),this.outfit=Hn(Math.round(hi("outfit",0)),0,Yn.length-1),this.setOutfit(this.outfit),this.audio=new a_,this.audio.setVolume(hi("volume",.65)),this.audio.setMusic(!!hi("music",1)),this.sensitivity=hi("sensitivity",1.7),this.agents=[],this.seals=[],this.world=null,this.titleGroup=null,this.sealGroup=null,this.locked=!1,this.drag=!1,this.last=performance.now(),this.resize=()=>{const s=innerWidth,r=innerHeight;this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()},addEventListener("resize",this.resize),this.resize(),addEventListener("keydown",s=>this.key(s,!0)),addEventListener("keyup",s=>this.key(s,!1)),addEventListener("blur",()=>{this.keys.clear(),this.mode==="playing"&&this.requestPause()}),document.addEventListener("pointerlockchange",()=>{const s=document.pointerLockElement===t;this.locked&&!s&&this.mode==="playing"&&this.requestPause(),this.locked=s}),document.addEventListener("mousemove",s=>{if(this.mode==="playing"&&(this.locked||this.drag)){const r=.00135*this.sensitivity;this.yaw-=s.movementX*r,this.pitch=Hn(this.pitch-s.movementY*r,-1.4,1.4)}}),t.addEventListener("pointerdown",s=>{this.mode==="playing"&&(this.drag=!0,s.pointerType==="mouse"&&this.lock())}),addEventListener("pointerup",()=>this.drag=!1),this.title(),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setQuality(t){this.quality=t?1:0,vi("quality",this.quality),this.updateEnvironment(),this.renderScale=Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1),this.renderer.setPixelRatio(this.renderScale),this.frameAverage=16.7,this.nextPerfCheck=0,this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.needsUpdate=!0,this.resize()}updateEnvironment(){this.quality&&(!this.software||this.forceCinema)?(this.environmentTarget??=r_(this.renderer),this.scene.environment=this.environmentTarget?.texture||null,this.scene.environmentIntensity=.28):this.scene.environment=null}restoreGraphics(){this.environmentTarget?.dispose(),this.environmentTarget=null,this.updateEnvironment(),this.renderer.shadowMap.needsUpdate=!0}setOutfit(t){this.outfit=Hn(t,0,Yn.length-1),vi("outfit",this.outfit);const e=this.outfit;i_(Yn[e].id).then(i=>{e===this.outfit&&(this.student.clear(),this.student.add(i))}).catch(console.error)}makeHand(){const t=new he,e=(f,u,m=0)=>new be({color:f,roughness:u,metalness:m}),i=e(2503738,.37,.55),s=e(9207914,.38,.62),r=e(1383971,.88),o=e(3427163,.9),a=e(13148040,.8),c=new be({color:13809802,emissive:16764556,emissiveIntensity:1.2,roughness:.25}),l=(f,u,m,v,g)=>{const p=new te(f,u);return p.position.set(m,v,g),t.add(p),p},h=(f,u,m,v,g)=>{const p=l(new Ge(f,u,m,20),v,0,0,g);return p.rotation.x=Math.PI/2,p};h(.042,.042,.25,i,0),h(.064,.044,.065,i,-.115),h(.065,.065,.025,s,-.153),h(.052,.052,.004,c,-.167),h(.048,.048,.025,r,.115);for(let f=0;f<7;f++)h(.046,.046,.007,f%3===0?s:r,-.075+f*.027);const d=(f,u,m,v)=>{const g=_r(...f),p=_r(...u),b=p.clone().sub(g),M=l(new za(m,b.length(),4,10),v,0,0,0);M.position.copy(g).addScaledVector(b,.5),M.quaternion.setFromUnitVectors(_r(0,1,0),b.normalize())};d([.075,-.1,.26],[.05,-.055,.08],.065,o),d([.048,-.055,.12],[.032,-.035,.035],.055,a);for(let f=0;f<4;f++){const u=.075-f*.041;d([.058,-.05,u],[.065,.005,u-.008],.016,a),d([.065,.005,u-.008],[.023,.037,u-.012],.014,a)}return d([0,-.057,.084],[-.046,-.018,.058],.022,a),d([-.046,-.018,.058],[-.039,.018,.015],.018,a),t.userData.lens=c,t.position.set(.34,-.3,-.63),t}clear(){this.generation++,this.renderer.shadowMap.needsUpdate=!0,this.moon.shadow.needsUpdate=!0,this.sealLight.visible=!1,this.world&&this.world.dispose(this.scene),this.world=null;for(const t of this.agents)t.dispose(this.scene);this.agents=[],this.titleGroup&&this.scene.remove(this.titleGroup),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.titleRim&&(this.scene.remove(this.titleRim),this.titleRim=null),this.titleGroup=null,this.sealGroup&&(this.scene.remove(this.sealGroup),this.sealGroup.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())})),this.sealGroup=null,this.seals=[]}title(){this.mode="title",this.hiding=!1,this.clear(),this.floor=1,this.world=new wl(this.scene,1),this.titleGroup=new he,this.scene.add(this.titleGroup),this.titleGroup.add(ya()),this.titleGroup.position.set(-1.14,0,-20),this.titleGroup.rotation.y=Math.PI;const t=new Er(16762256,15,7,2);t.position.set(-.6,2.55,-21.8),this.scene.add(t),this.titleLight=t;const e=new Er(8899039,13,6,2);e.position.set(-2.1,2.2,-18.9),this.scene.add(e),this.titleRim=e;const i=this.generation;ec(ts[0]).then(s=>{i===this.generation&&(this.titleGroup.add(s),this.renderer.shadowMap.needsUpdate=!0)}).catch(console.error),this.camera.position.set(.2,1.38,-23),this.camera.rotation.set(0,Math.PI,0),this.camera.fov=49,this.camera.updateProjectionMatrix(),this.hand.visible=!1,this.student.visible=!1,this.torch.visible=!1,this.studentShadow.visible=!1,this.audio.pause(),this.unlock()}start(t=-1,e=null){this.trial=t,this.run=e?.run??hi("runs",0),t<0&&!e&&vi("runs",this.run+1),this.floor=e?.floor||1,this.elapsed=e?.elapsed||0,this.fear=0,this.stamina=100,this.battery=100,this.flashlight=!0,this.third=!1,this.mode="playing",this.keys.clear(),this.camera.fov=65,this.camera.updateProjectionMatrix(),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.audio.start(),this.setupFloor(),this.lock()}setupFloor(){this.clear(),this.world=new wl(this.scene,this.floor),this.trial<0&&Il({floor:this.floor,run:this.run,elapsed:this.elapsed}),this.pos={...Ma},this.yaw=Math.PI,this.pitch=0,this.found=0,this.fear=0,this.hiding=!1,this.detected=0,this.hideSpot=null,this.activeNote=null;const t=nc();for(const s of this.world.notes)s.marker.visible=!t.includes(s.id);this.stepClock=0,this.warnClock=0,this.ghostClock=2,this.bob=0,this.prompt=null;const e=Y1(this.run,this.floor,ts.length,this.trial);this.sealGroup=new he,this.scene.add(this.sealGroup);for(const s of e.seals){const r=this.world.spots[s],o=new he;o.position.set(r.x,1.1,r.z),this.sealGroup.add(o);const a=new be({color:16041082,emissive:9986344,emissiveIntensity:2}),c=new te(new kr(.25),a);o.add(c);const l=new te(new Ai(.34,.017,5,24),a);l.rotation.x=Math.PI/2,o.add(l),this.seals.push({index:s,pos:r,root:o,collected:!1})}const i=Ze(1301+this.run*31+this.floor*71);for(const s of e.ghosts){let r=this.world.nav.nodes[1];for(let o=0;o<50;o++){const a=this.world.nav.nodes[Math.floor(i()*this.world.nav.nodes.length)];if(Ke(a,Ma)>14&&Math.abs(a.x)>4){r=a;break}}this.agents.push(new l_(ts[s],this.world,r,this.scene))}this.updateCamera(0,!1)}lock(){if(!matchMedia("(pointer: coarse)").matches)try{const t=this.canvas.requestPointerLock?.();t?.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock()}requestPause(t="pause"){this.mode==="playing"&&(this.mode="paused",this.keys.clear(),this.unlock(),this.audio.pause(),this.cb.pause?.(t))}resume(){this.mode="playing",this.keys.clear(),this.audio.start(),this.lock()}key(t,e){if(this.mode==="playing"){if(["Tab","Escape","Space"].includes(t.code)&&t.preventDefault(),["Tab","Escape"].includes(t.code)&&t.stopImmediatePropagation(),!e){this.keys.delete(t.code);return}this.keys.add(t.code),!t.repeat&&(t.code==="Escape"&&this.requestPause(),t.code==="Tab"&&this.requestPause("map"),t.code==="KeyF"&&this.battery>0&&!this.hiding&&(this.flashlight=!this.flashlight),t.code==="KeyV"&&(this.third=!this.third),t.code==="KeyE"&&this.interact())}}interact(){if(this.prompt==="note"&&this.activeNote){c_(this.activeNote.id),this.activeNote.marker.visible=!1,this.audio.play("ui"),this.requestPause("note");return}if(this.prompt==="hide"&&this.hideSpot&&!this.hiding){const t=this.hideSpot;this.detected=this.agents.some(e=>Ke(e.pos,this.pos)<5.5&&this.world.visible(e.pos,this.pos))?4:0,this.hiding=!0,this.hideYaw=t.side*Math.PI/2,this.yaw=this.hideYaw,this.pitch=0,this.pos={x:t.x,z:t.z},this.savedLight=this.flashlight,this.flashlight=!1,this.audio.play("door",0,.55),this.keys.clear(),this.prompt="unhide";return}if(this.prompt==="unhide"&&this.hiding){this.hiding=!1,this.detected=0,this.flashlight=this.savedLight&&this.battery>0,this.audio.play("door",0,.55),this.prompt=null;return}if(this.prompt==="exit"){if(this.audio.play("door"),this.floor===Qa||this.trial>=0){this.finish(!0);return}this.floor++,this.setupFloor(),this.cb.toast?.("Đã đến tầng "+this.floor);return}if(typeof this.prompt=="number"){const t=this.seals[this.prompt];t&&!t.collected&&(t.collected=!0,t.root.visible=!1,this.found++,this.fear=Math.max(0,this.fear-.12),this.audio.play("seal"),this.cb.toast?.("Đã thu thập ấn · "+this.found+" / "+$i))}}finish(t){this.mode="end",this.keys.clear(),this.unlock(),this.audio.pause(),t&&this.trial<0&&(vi("completed",hi("completed",0)+1),Il(null)),this.cb.end?.({won:t,floor:this.floor,elapsed:this.elapsed,trial:this.trial})}updateCamera(t,e){this.hiding&&(this.yaw=Hn(this.yaw,this.hideYaw-.65,this.hideYaw+.65),this.pitch=Hn(this.pitch,-.4,.4));const i={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},s={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)},r=_r(this.pos.x,1.55+(e?Math.sin(this.bob)*.028:0),this.pos.z);this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");const o=this.camera.getWorldDirection(new O);if(this.third&&!this.hiding){let a={x:r.x-i.x*3.05+s.x*.58,z:r.z-i.z*3.05+s.z*.58},c=1;for(;c>.08&&!this.world.visible(this.pos,a);)c-=.07,a={x:r.x+(-i.x*3.05+s.x*.58)*c,z:r.z+(-i.z*3.05+s.z*.58)*c};this.camera.position.set(a.x,r.y+.08*c,a.z)}else this.camera.position.copy(r);return this.student.visible=this.third&&!this.hiding,this.studentShadow.visible=this.student.visible,this.studentShadow.position.set(this.pos.x,.016,this.pos.z),this.student.position.set(this.pos.x,e?Math.abs(Math.sin(this.bob))*.024:0,this.pos.z),this.student.rotation.y=this.yaw+Math.PI,this.walkAmount=Jn.damp(this.walkAmount||0,e?.25:0,9,t),this.third&&!this.hiding&&Sg(this.student.children[0],this.bob||0,this.walkAmount),this.hand.visible=!this.third&&!this.hiding,this.hand.userData.lens.emissiveIntensity=this.flashlight&&this.battery>0?1.2:0,this.hand.position.y=-.3+(e?Math.sin(this.bob)*.012:0),this.torch.position.copy(r),this.torch.target.position.copy(r).addScaledVector(o,12),this.torch.visible=this.flashlight&&this.battery>0,{x:o.x,z:o.z}}update(t,e){if(this.mode==="title"){const S=innerWidth<innerHeight*.8,D=S?40:49;this.camera.fov!==D&&(this.camera.fov=D,this.camera.updateProjectionMatrix()),S?(this.camera.position.set(-1.14,1.38,-23),this.camera.lookAt(-1.14,1.3,-20)):(this.camera.position.set(.2+Math.sin(e*3e-4)*.025,1.38,-23),this.camera.lookAt(-.3,1.25,-14)),this.titleGroup&&(this.titleGroup.position.y=.006*Math.sin(e*.0018));return}if(this.mode!=="playing")return;this.elapsed+=t;const i=S=>this.keys.has(S),s={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},r={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)};let o=(i("KeyD")?1:0)-(i("KeyA")?1:0),a=(i("KeyW")?1:0)-(i("KeyS")?1:0);this.hiding&&(o=0,a=0,this.detected=Math.max(0,this.detected-t));const c=Math.hypot(o,a);c>1&&(o/=c,a/=c);const l=c>0,h=l&&(i("ShiftLeft")||i("ShiftRight"))&&this.stamina>2;this.stamina=Hn(this.stamina+(h?-25:15)*t,0,100),this.battery=Hn(this.battery+(this.flashlight?-2.1:5.5)*t,0,100),this.battery<=0&&(this.flashlight=!1);const d=(h?5.1:3.05)*t,f=(r.x*o+s.x*a)*d,u=(r.z*o+s.z*a)*d;this.world.canMove(this.pos.x+f,this.pos.z)&&(this.pos.x+=f),this.world.canMove(this.pos.x,this.pos.z+u)&&(this.pos.z+=u),l?(this.bob+=t*(h?13:9),this.stepClock-=t,this.stepClock<=0&&(this.audio.play("step"),this.stepClock=h?.32:.49)):this.stepClock=0;const m=this.updateCamera(t,l);let v=100,g=null;for(const S of this.agents)S.tick(t,this.pos,m,h,!this.hiding||this.detected>0,h?9:l?3.2:0,this.flashlight),this.world.visible(S.pos,this.pos)&&Ke(S.pos,this.pos)<v&&(v=Ke(S.pos,this.pos),g=S);const b=this.hiding&&g&&v<1.15&&g.memory>0?.65:this.hiding&&this.detected<=0?-.25:v<3.2?(1-v/3.2)*.75:-.18;this.fear=Hn(this.fear+b*t,0,1),this.warnClock-=t,this.audio.updateScore(this.fear,v,this.floor);const M=g?((g.pos.x-this.pos.x)*Math.cos(this.yaw)-(g.pos.z-this.pos.z)*Math.sin(this.yaw))/Math.max(.1,v):0;if(v<5.5&&this.warnClock<=0&&(this.audio.play("fear",M),this.warnClock=3.5),this.ghostClock-=t,g&&v<10&&this.ghostClock<=0&&(this.audio.whisper(M,1-v/13),this.ghostClock=4+g.profile.id%5),this.fear>=1){this.finish(!1);return}if(this.prompt=null,this.hiding){this.sealLight.visible=!1,this.prompt="unhide",this.cb.hud?.(this);return}let y=6;this.sealLight.visible=!1;for(const S of this.seals)!S.collected&&Ke(this.pos,S.pos)<y&&(y=Ke(this.pos,S.pos),this.sealLight.position.set(S.pos.x,1.3,S.pos.z),this.sealLight.visible=!0);let A=2.2;if(this.seals.forEach((S,D)=>{if(S.collected)return;S.root.rotation.y=e*.001*.8+D,S.root.position.y=1.1+Math.sin(e*.002+D)*.06;const w=S.pos.x-this.pos.x,_=S.pos.z-this.pos.z,x=Math.hypot(w,_);x<A&&(w*m.x+_*m.z)/Math.max(.01,x)>.45&&this.world.visible(this.pos,S.pos)&&(A=x,this.prompt=D)}),this.activeNote=null,this.prompt===null)for(const S of this.world.notes){const D=S.pos.x-this.pos.x,w=S.pos.z-this.pos.z,_=Math.hypot(D,w);if(_<1.8&&(D*m.x+w*m.z)/Math.max(.01,_)>.35&&this.world.visible(this.pos,S.pos)){this.prompt="note",this.activeNote=S;break}}if(this.hideSpot=null,this.prompt===null)for(const S of this.world.hideSpots){const D=S.x-this.pos.x,w=S.z-this.pos.z,_=Math.hypot(D,w),x=(-Math.sin(this.yaw)*D-Math.cos(this.yaw)*w)/Math.max(.01,_);if(_<1.35&&(x>.3||_<.48)&&this.world.visible(this.pos,S)){this.prompt="hide",this.hideSpot=S;break}}Ke(this.pos,yh)<2.35&&(this.prompt=this.found===$i?"exit":"need"),this.cb.hud?.(this)}frame(t){Ig(t*.001);const e=t-this.last,i=Math.min(.05,Math.max(0,e/1e3));if(this.last=t,this.mode==="playing"&&this.quality&&!this.software&&e>0&&e<500&&(this.frameAverage=this.frameAverage*.94+e*.06,t>=this.nextPerfCheck)){this.nextPerfCheck=t+3e3;const o=Math.min(devicePixelRatio,1.35),a=this.frameAverage>33?Math.max(.75,this.renderScale-.12):this.frameAverage<19?Math.min(o,this.renderScale+.08):this.renderScale;this.shadowInterval=this.frameAverage>33?110:50,Math.abs(a-this.renderScale)>.01&&(this.renderScale=a,this.renderer.setPixelRatio(a))}this.update(i,t),this.world?.tick(t*.001,this.mode==="playing"?this.pos:this.camera.position,this.agents);const s=["archive","wardrobe-screen","dialog"].some(o=>!document.getElementById(o).hidden),r=this.mode==="playing"?this.software?50:0:this.mode==="title"?s?1e3:65:300;(t-(this.renderedAt||0)>=r||this.quality&&this.renderer.shadowMap.needsUpdate)&&(this.mode==="playing"&&this.quality&&t-(this.shadowAt||0)>this.shadowInterval&&(this.renderer.shadowMap.needsUpdate=!0,this.shadowAt=t),this.cinema.render(this.scene,this.camera,t*.001,!!this.quality&&(!this.software||this.forceCinema)),this.renderedAt=t),requestAnimationFrame(this.frame)}}function d_(n){const t=document.getElementById("touch-controls"),e=document.getElementById("joystick");let i=null,s=null,r=0,o=0;const a=["KeyW","KeyS","KeyA","KeyD"];function c(){for(const h of a)n.keys.delete(h);i=null,e.firstElementChild.style.transform=""}function l(h){const d=e.getBoundingClientRect(),f=h.clientX-d.left-d.width/2,u=h.clientY-d.top-d.height/2,m=d.width*.32,v=Math.hypot(f,u),g=v>m?m/v:1;e.firstElementChild.style.transform="translate("+f*g+"px,"+u*g+"px)";for(const p of a)n.keys.delete(p);u<-m*.24&&n.keys.add("KeyW"),u>m*.24&&n.keys.add("KeyS"),f<-m*.24&&n.keys.add("KeyA"),f>m*.24&&n.keys.add("KeyD")}e.addEventListener("pointerdown",h=>{n.mode==="playing"&&(i=h.pointerId,e.setPointerCapture(h.pointerId),l(h),h.preventDefault())}),e.addEventListener("pointermove",h=>{h.pointerId===i&&l(h)});for(const h of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(h,d=>{d.pointerId===i&&c()});n.canvas.addEventListener("pointerdown",h=>{h.pointerType!=="touch"||n.mode!=="playing"||s!==null||(s=h.pointerId,r=h.clientX,o=h.clientY,n.canvas.setPointerCapture(h.pointerId))}),n.canvas.addEventListener("pointermove",h=>{h.pointerId!==s||n.mode!=="playing"||(n.yaw-=(h.clientX-r)*.004,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(h.clientY-o)*.004)),r=h.clientX,o=h.clientY)});for(const h of["pointerup","pointercancel","lostpointercapture"])n.canvas.addEventListener(h,d=>{d.pointerId===s&&(s=null)});return t.addEventListener("click",h=>{const d=h.target.closest("[data-touch]")?.dataset.touch;!d||n.mode!=="playing"||(d==="pause"&&n.requestPause(),d==="map"&&n.requestPause("map"),d==="light"&&n.battery>0&&!n.hiding&&(n.flashlight=!n.flashlight),d==="view"&&(n.third=!n.third),d==="use"&&n.interact())}),h=>{t.hidden=!h,h||(c(),s=null)}}const u_={schoolgirl:"Học sinh",crawler:"Bò thấp",robed:"Áo choàng",statue:"Tượng",screen:"Màn hình",floating:"Lơ lửng",beast:"Thú",longneck:"Cổ dài",masked:"Mặt nạ",doll:"Búp bê",shadow:"Bóng tối",aquatic:"Thủy vực",tall:"Cao lớn",winged:"Có cánh",skeletal:"Khung xương",child:"Trẻ nhỏ"},f_={watch:"Dừng khi bị quan sát",still:"Dừng khi bị quan sát",crawl:"Bò, tăng tốc khi bạn chạy",pulse:"Dịch chuyển theo chu kỳ",drift:"Di chuyển chậm, áp sát",patrol:"Tuần tra và bám theo"};class Dl{constructor(t){this.canvas=t,this.renderer=new Mh({canvas:t,antialias:!0,alpha:!0}),this.software=Lh(this.renderer),this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.software?1:1.5)),this.renderer.outputColorSpace=xe,this.renderer.toneMapping=Ea,this.renderer.toneMappingExposure=1.12,this.scene=new Ga,this.camera=new Oe(36,1,.05,60),this.scene.add(new fh(13163747,5521973,1.45));const e=new _a(16766113,2.5);e.position.set(3,5,4),this.scene.add(e);const i=new _a(8632521,3);i.position.set(-3,3,-3),this.scene.add(i);const s=new te(new Ge(.91,.96,.085,64),new be({color:3425096,roughness:.43,metalness:.35}));s.position.y=-.055,this.scene.add(s);const r=new be({color:11111005,roughness:.4,metalness:.55});for(const a of[.83,.91]){const c=new te(new Ai(a,.006,6,64),r);c.rotation.x=Math.PI/2,c.position.y=-.008,this.scene.add(c)}this.turn=new he,this.scene.add(this.turn),this.target=new O(0,1,0),this.distance=3.7,this.fit=3.7,this.active=!1,this.token=0,this.angle=0,this.drag=null,this.auto=!0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderedAt=0,t.addEventListener("pointerdown",a=>{this.drag=a.clientX,this.auto=!1,t.setPointerCapture(a.pointerId)}),t.addEventListener("pointermove",a=>{this.drag!==null&&(this.angle+=(a.clientX-this.drag)*.012,this.drag=a.clientX)});const o=()=>{this.drag=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",a=>{a.preventDefault(),this.distance=Jn.clamp(this.distance*Math.exp(a.deltaY*.001),this.fit*.65,this.fit*2)},{passive:!1}),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setModel(t){this.turn.clear(),this.turn.add(t);const e=new xn().setFromObject(t),i=e.getSize(new O);e.getCenter(this.target),this.target.y=Math.max(.4,this.target.y),this.fit=Math.max(2.3,Math.max(i.y,i.x*.8)/(2*Math.tan(Jn.degToRad(18)))*1.23),this.distance=this.fit,this.angle=0,this.auto=!0}show(t){this.active=!0;const e=++this.token;this.turn.clear(),ec(t).then(i=>{e===this.token&&this.setModel(i)}).catch(console.error)}showCharacter(t){this.active=!0,this.token++,this.setModel(tc(t))}hide(){this.active=!1,this.token++,this.turn.clear(),this.drag=null}frame(t){if(this.active&&t-this.renderedAt>(this.software?100:33)){this.renderedAt=t;const e=this.canvas,i=e.clientWidth,s=e.clientHeight;if(i&&s){(Math.abs(e.width/this.renderer.getPixelRatio()-i)>1||Math.abs(e.height/this.renderer.getPixelRatio()-s)>1)&&(this.renderer.setSize(i,s,!1),this.camera.aspect=i/s,this.camera.updateProjectionMatrix());const r=this.angle+(this.auto&&!this.reduced?Math.sin(t*37e-5)*.65:0);this.camera.position.set(this.target.x+Math.sin(r)*this.distance,this.target.y+.12,this.target.z+Math.cos(r)*this.distance),this.camera.lookAt(this.target),Ch(this.turn.children[0],t*.001),this.renderer.render(this.scene,this.camera)}}requestAnimationFrame(this.frame)}}const Ul=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");function p_(){const n=N=>document.getElementById(N),t=n("title"),e=n("hud"),i=n("dialog"),s=n("archive"),r=n("wardrobe-screen");let o="",a="",c=0,l=null,h=null,d=0,f;const u=new h_(n("world"),{pause:N=>N==="map"?C():N==="note"?z():x(),end:N=>P(N),hud:V,toast:N=>M(N)}),m=d_(u),v=n("world"),g=n("error");v.addEventListener("webglcontextlost",N=>{N.preventDefault(),g.hidden=!1,g.textContent="Đồ họa tạm ngắt. Đang chờ WebGL khôi phục…",u.mode==="playing"&&u.requestPause()}),v.addEventListener("webglcontextrestored",()=>{g.hidden=!0,u.restoreGraphics()}),n("seal-bars").innerHTML=Array.from({length:$i},()=>"<i></i>").join("");function p(){i.hidden=!0,s.hidden=!0,r.hidden=!0,h?.hide(),o=""}function b(){u.audio.play("ui")}function M(N){n("toast").textContent=N,n("toast").hidden=!1,clearTimeout(f),f=setTimeout(()=>n("toast").hidden=!0,1800)}function y(N=-1,j=null){m(!0),p(),l?.hide(),t.hidden=!0,e.hidden=!1,n("fear-vignette").style.opacity=0,u.start(N,j)}function A(){const N=Co();n("start").querySelector("span").textContent=N?"Tiếp tục · Tầng "+N.floor:"Bắt đầu ca trực",n("new-run").hidden=!N}function S(){n("hide-view").hidden=!0,m(!1),p(),l?.hide(),e.hidden=!0,t.hidden=!1,n("fear-vignette").style.opacity=0,u.title(),A()}function D(){m(!0),p(),e.hidden=!1,t.hidden=!0,u.resume()}function w(N,j,J,gt,vt=!0){o=N,i.hidden=!1,s.hidden=!0,n("dialog-kicker").textContent=j,n("dialog-title").textContent=J,n("dialog-body").innerHTML=gt,n("close").hidden=!vt}function _(N="title"){a=N,w("rules","HƯỚNG DẪN / 01","Luật chơi",'<div class="rule"><b>01</b><span>Tìm 5 ấn phát sáng trong các phòng mỗi tầng. Nhìn vào ấn và nhấn E để thu thập.</span></div><div class="rule"><b>02</b><span>Đến cổng EXIT cuối hành lang khi đủ ấn. Nhấn E để mở. Vượt 3 tầng để hoàn thành.</span></div><div class="rule"><b>03</b><span>Thực thể có thể nghe tiếng chạy và tìm đến vị trí cuối cùng phát hiện bạn. Ở gần chúng làm lo âu tăng. Đạt 100% thì ca trực kết thúc.</span></div><div class="rule"><b>04</b><span>Đến gần tủ hành lang, nhìn vào tủ và nhấn E để ẩn. Nhấn E lần nữa để ra ngoài. Thực thể ở gần có thể thấy bạn bước vào.</span></div><div class="rule"><b>05</b><span>WASD di chuyển, chuột nhìn, Shift chạy, F bật/tắt đèn pin để hồi pin, V đổi góc nhìn, Tab xem bản đồ, Esc tạm dừng. Nhấp vào cảnh để khóa chuột nếu cần.</span></div><div class="dialog-actions"><button data-action="back">Quay lại</button></div>')}function x(){n("hide-view").hidden=!0,m(!1),e.hidden=!0,w("pause","CA TRỰC / TẠM DỪNG","Tạm nghỉ",'<div class="dialog-actions stack"><button class="primary" data-action="resume">Tiếp tục <b>→</b></button><button data-action="map">Bản đồ tầng</button><button data-action="rules">Luật chơi</button></div><div class="setting"><label for="volume">Âm lượng</label><input id="volume" type="range" min="0" max="1" step=".05" value="'+u.audio.volume+'"></div><div class="setting"><label for="music">Nhạc nền</label><input id="music" type="checkbox" '+(u.audio.music?"checked":"")+'></div><div class="setting"><label for="sensitivity">Độ nhạy chuột</label><input id="sensitivity" type="range" min=".5" max="4" step=".1" value="'+u.sensitivity+'"></div><div class="setting"><label for="quality">Đồ họa</label><select id="quality"><option value="1">Cao · ánh sáng HDR</option><option value="0">Nhẹ</option></select></div><div class="dialog-actions"><button data-action="restart">Chơi lại</button><button data-action="home">Màn hình chính</button></div>'),n("quality").value=u.quality,n("quality").onchange=N=>u.setQuality(+N.target.value),n("volume").oninput=N=>{u.audio.setVolume(+N.target.value),vi("volume",+N.target.value)},n("music").onchange=N=>{u.audio.setMusic(N.target.checked),vi("music",+N.target.checked)},n("sensitivity").oninput=N=>{u.sensitivity=+N.target.value,vi("sensitivity",u.sensitivity)}}function C(){n("hide-view").hidden=!0,m(!1),e.hidden=!0,w("map","CA TRỰC / SƠ ĐỒ","Tầng "+u.floor,'<div class="rule"><b>·</b><span>Chấm vàng là ấn còn lại. Chấm xanh là vị trí của bạn.</span></div><canvas id="map-canvas" width="500" height="400"></canvas><div class="dialog-actions"><button data-action="pause">Tạm nghỉ</button><button class="primary" data-action="resume">Tiếp tục</button></div>'),R()}function z(){m(!1),e.hidden=!0,n("hide-view").hidden=!0;const N=u.activeNote;w("note","NHẬT KÝ / "+String(N.id+1).padStart(2,"0"),N.entry.title,'<p class="note-text">'+N.entry.text+'</p><div class="dialog-actions"><button class="primary" data-action="resume">Tiếp tục</button></div>')}function W(){const N=nc().sort((J,gt)=>J-gt),j=N.length?N.map(J=>'<div class="journal-entry"><h3>'+Ar[J].title+"</h3><p>"+Ar[J].text+"</p></div>").join(""):'<p class="note-text">Chưa có ghi chép. Hãy tìm những trang giấy phát sáng trong các phòng.</p>';w("journal","NHẬT KÝ / "+N.length+" TRÊN "+Ar.length,"Ghi chép ca trực",j)}function R(){const N=n("map-canvas"),j=N.getContext("2d"),J=6.6,gt=250,vt=200,Rt=kt=>gt+kt*J,ee=kt=>vt-kt*J;j.fillStyle="#111c20",j.fillRect(0,0,500,400),j.fillStyle="#435953",j.fillRect(Rt(-3),ee(26),6*J,52*J);for(const kt of ze)for(const G of[-1,1])j.fillStyle="#2c403e",j.fillRect(Rt(G<0?-13:3),ee(kt+5.8),10*J,11.6*J);j.fillStyle="#c27e56",j.fillRect(Rt(-1.5),ee(25.5),3*J,3);for(const kt of u.seals)kt.collected||(j.fillStyle="#e1b876",j.beginPath(),j.arc(Rt(kt.pos.x),ee(kt.pos.z),4,0,Math.PI*2),j.fill());j.fillStyle="#86d9c1",j.beginPath(),j.arc(Rt(u.pos.x),ee(u.pos.z),5,0,Math.PI*2),j.fill()}function P(N){m(!1),n("hide-view").hidden=!0,e.hidden=!0;const j=String(Math.floor(N.elapsed/60)).padStart(2,"0")+":"+String(Math.floor(N.elapsed%60)).padStart(2,"0");w("end","KẾT QUẢ / CA TRỰC",N.won?"Đã thoát ra":"Ca trực kết thúc",'<div class="rule"><b>·</b><span>'+(N.won?"Bạn đã mở được cổng trường.":"Nỗi sợ đã lấn át. Hãy thử lại.")+'</span></div><div class="rule"><b>·</b><span>Thời gian '+j+" · Tầng "+N.floor+'</span></div><div class="dialog-actions"><button class="primary" data-action="'+(!N.won&&N.trial<0?"retry":"restart")+'">'+(!N.won&&N.trial<0?"Chơi lại tầng":"Chơi lại")+'</button><button data-action="home">Màn hình chính</button></div>',!1)}function k(){o="wardrobe",r.hidden=!1,i.hidden=!0,d=u.outfit,h||(h=new Dl(n("wardrobe-preview"))),I()}function I(){const N=n("outfit-list");N.replaceChildren(),Yn.forEach((j,J)=>{const gt=document.createElement("button");gt.className="outfit-option"+(J===d?" active":"");const vt=document.createElement("b");vt.textContent=String(J+1).padStart(2,"0");const Rt=document.createElement("span");Rt.textContent=j.name,gt.append(vt,Rt),gt.onclick=()=>{d=J,I(),b()},N.append(gt)}),n("equip").textContent=d===u.outfit?"Đang sử dụng":"Sử dụng trang phục →",h.showCharacter(Yn[d].id)}function F(){h?.hide(),r.hidden=!0,o=""}n("wardrobe").onclick=()=>{b(),k()},n("wardrobe-close").onclick=F,n("equip").onclick=()=>{u.setOutfit(d),b(),F(),M("Đã chọn "+Yn[d].name)};function K(){o="archive",s.hidden=!1,i.hidden=!0,l||(l=new Dl(n("preview"))),n("search").value="",et(),L(c)}function Q(){l?.hide(),s.hidden=!0,o=""}function et(){const N=Ul(n("search").value.trim()),j=n("entries");j.replaceChildren();for(let J=0;J<ts.length;J++){const gt=ts[J];if(N&&!Ul(gt.name+" "+gt.description).includes(N))continue;const vt=document.createElement("button");vt.className="entry"+(J===c?" active":"");const Rt=document.createElement("b");Rt.textContent=String(gt.id).padStart(3,"0");const ee=document.createElement("span");ee.textContent=gt.name,vt.append(Rt,ee),vt.dataset.index=J,vt.onclick=()=>L(J),j.append(vt)}if(!j.children.length){const J=document.createElement("p");J.textContent="Không tìm thấy hồ sơ.",j.append(J)}}function L(N){c=N;const j=ts[N];for(const J of n("entries").querySelectorAll(".entry"))J.classList.toggle("active",+J.dataset.index===N);n("profile-id").textContent="HỒ SƠ / "+String(j.id).padStart(3,"0"),n("profile-name").textContent=j.name,n("profile-desc").textContent=j.description,n("profile-kind").textContent=u_[j.kind]||j.kind,n("profile-mode").textContent=f_[j.mode]||j.mode,l.show(j)}function V(N){n("hide-view").hidden=!N.hiding,n("floor-label").textContent="TẦNG "+String(N.floor).padStart(2,"0")+" / "+String(Qa).padStart(2,"0"),n("seal-count").textContent="Ấn thu thập "+N.found+" / "+$i,[...n("seal-bars").children].forEach((J,gt)=>J.classList.toggle("on",gt<N.found)),n("battery-label").textContent=Math.round(N.battery)+"%",n("stamina-label").textContent=Math.round(N.stamina)+"%",n("battery-bar").style.width=N.battery+"%",n("stamina-bar").style.width=N.stamina+"%",n("fear-label").textContent="LO ÂU "+Math.round(N.fear*100)+"%",n("fear-vignette").style.opacity=Math.min(.8,N.fear),n("warning").hidden=N.fear<.35;const j=n("prompt");j.hidden=N.prompt===null,N.prompt!==null&&(j.textContent=N.prompt==="exit"?"E · Mở lối thoát":N.prompt==="need"?"Cần "+($i-N.found)+" ấn nữa":N.prompt==="hide"?"E · Ẩn trong tủ":N.prompt==="unhide"?"E · Ra khỏi tủ":N.prompt==="note"?"E · Đọc ghi chép":"E · Thu thập ấn")}function it(){o==="credits"||o==="journal"?p():o==="note"?D():o==="rules"?a==="pause"?x():p():(o==="pause"||o==="map")&&D()}n("start").onclick=()=>{b(),y(-1,Co())},n("new-run").onclick=()=>{b(),y()},A(),n("rules").onclick=()=>{b(),_()},n("journal").onclick=()=>{b(),W()},n("credits").onclick=()=>{b(),w("credits","TRƯỜNG MA ÁM / TÀI NGUYÊN","Nguồn tài nguyên",'<div class="rule"><b>01</b><span>Chất liệu sàn, tường và gỗ từ <a href="https://polyhaven.com/" target="_blank" rel="noopener">Poly Haven</a>, giấy phép CC0.</span></div><div class="rule"><b>02</b><span>Đồ họa 3D dùng <a href="./licenses/three.txt" target="_blank" rel="noopener">Three.js (MIT)</a>.</span></div><div class="rule"><b>03</b><span><a href="./licenses/assets.txt" target="_blank" rel="noopener">Danh sách chất liệu và tác giả</a></span></div>')},n("gallery").onclick=()=>{b(),K()},n("archive-close").onclick=()=>{b(),Q()},n("search").oninput=et,n("trial").onclick=()=>{b(),y(c)},n("close").onclick=it,n("dialog-body").onclick=N=>{const j=N.target.closest("[data-action]")?.dataset.action;j&&(b(),j==="resume"&&D(),j==="pause"&&x(),j==="map"&&C(),j==="rules"&&_("pause"),j==="back"&&it(),j==="restart"&&y(u.trial),j==="retry"&&y(-1,Co()),j==="home"&&S())},addEventListener("keydown",N=>{u.mode!=="playing"&&(N.key==="Escape"&&(o==="archive"?Q():o==="wardrobe"?F():o&&it()),N.key==="Tab"&&o==="map"&&(N.preventDefault(),D()))})}try{p_()}catch(n){const t=document.getElementById("error");t.hidden=!1,t.textContent="Không thể khởi động đồ họa 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa.",console.error(n)}
