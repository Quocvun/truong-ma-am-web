(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ta="179",lh=0,Oa=1,hh=2,ll=1,hl=2,xn=3,On=0,Ne=1,pe=2,In=0,Ri=1,oo=2,ka=3,Fa=4,dh=5,Yn=100,uh=101,fh=102,ph=103,mh=104,gh=200,_h=201,vh=202,xh=203,ao=204,co=205,Mh=206,yh=207,bh=208,Eh=209,Sh=210,wh=211,Th=212,Ah=213,Rh=214,lo=0,ho=1,uo=2,Ui=3,fo=4,po=5,mo=6,go=7,ea=0,Ch=1,Ph=2,Un=0,Lh=1,Dh=2,Ih=3,na=4,Uh=5,Nh=6,Oh=7,dl=300,Ni=301,Oi=302,_o=303,vo=304,pr=306,bn=1e3,Jn=1001,xo=1002,Ve=1003,kh=1004,vs=1005,Je=1006,yr=1007,Zn=1008,ul=1008,ln=1009,fl=1010,pl=1011,as=1012,ia=1013,Qn=1014,an=1015,ps=1016,sa=1017,ra=1018,cs=1020,ml=35902,gl=1021,_l=1022,ze=1023,ls=1026,hs=1027,oa=1028,aa=1029,vl=1030,ca=1031,la=1033,$s=33776,Qs=33777,tr=33778,er=33779,Mo=35840,yo=35841,bo=35842,Eo=35843,So=36196,wo=37492,To=37496,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Do=37813,Io=37814,Uo=37815,No=37816,Oo=37817,ko=37818,Fo=37819,Go=37820,Bo=37821,nr=36492,zo=36494,Vo=36495,xl=36283,Ho=36284,Wo=36285,Xo=36286,Fh=3200,Gh=3201,ha=0,Bh=1,Dn="",ge="srgb",ki="srgb-linear",ar="linear",$t="srgb",ai=7680,Ga=519,zh=512,Vh=513,Hh=514,Ml=515,Wh=516,Xh=517,jh=518,qh=519,Ba=35044,za="300 es",cn=2e3,cr=2001;class zi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Va=1234567;const ns=Math.PI/180,Fi=180/Math.PI;function ii(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]).toLowerCase()}function Ht(n,t,e){return Math.max(t,Math.min(e,n))}function da(n,t){return(n%t+t)%t}function Yh(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kh(n,t,e){return n!==t?(e-n)/(t-n):0}function is(n,t,e){return(1-e)*n+e*t}function Jh(n,t,e,i){return is(n,t,1-Math.exp(-e*i))}function Zh(n,t=1){return t-Math.abs(da(n,t*2)-t)}function $h(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function td(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ed(n,t){return n+Math.random()*(t-n)}function nd(n){return n*(.5-Math.random())}function id(n){n!==void 0&&(Va=n);let t=Va+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sd(n){return n*ns}function rd(n){return n*Fi}function od(n){return(n&n-1)===0&&n!==0}function ad(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ld(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const lr={DEG2RAD:ns,RAD2DEG:Fi,generateUUID:ii,clamp:Ht,euclideanModulo:da,mapLinear:Yh,inverseLerp:Kh,lerp:is,damp:Jh,pingpong:Zh,smoothstep:$h,smootherstep:Qh,randInt:td,randFloat:ed,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:od,ceilPowerOfTwo:ad,floorPowerOfTwo:cd,setQuaternionFromProperEuler:ld,normalize:Re,denormalize:Si};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ti{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==m){let g=1-a;const p=l*f+c*u+h*m+d*_,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),T=Math.atan2(A,p*E);g=Math.sin(g*T)/A,a=Math.sin(a*T)/A}const x=a*E;if(l=l*g+f*x,c=c*g+u*x,h=h*g+m*x,d=d*g+_*x,g===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){const u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ha.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ha.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return br.copy(this).projectOnVector(t),this.sub(br)}reflect(t){return this.sub(br.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const br=new D,Ha=new ti;class Gt{constructor(t,e,i,s,r,o,a,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],_=s[0],g=s[3],p=s[6],E=s[1],M=s[4],x=s[7],A=s[2],T=s[5],P=s[8];return r[0]=o*_+a*E+l*A,r[3]=o*g+a*M+l*T,r[6]=o*p+a*x+l*P,r[1]=c*_+h*E+d*A,r[4]=c*g+h*M+d*T,r[7]=c*p+h*x+d*P,r[2]=f*_+u*E+m*A,r[5]=f*g+u*M+m*T,r[8]=f*p+u*x+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Er.makeScale(t,e)),this}rotate(t){return this.premultiply(Er.makeRotation(-t)),this}translate(t,e){return this.premultiply(Er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Er=new Gt;function yl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){const n=hr("canvas");return n.style.display="block",n}const Wa={};function Ci(n){n in Wa||(Wa[n]=!0,console.warn(n))}function dd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Xa=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const n={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$t&&(s.r=yn(s.r),s.g=yn(s.g),s.b=yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?ar:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ci("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ci("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ki]:{primaries:t,whitePoint:i,transfer:ar,toXYZ:Xa,fromXYZ:ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:i,transfer:$t,toXYZ:Xa,fromXYZ:ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),n}const qt=ud();function yn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ci;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ci===void 0&&(ci=hr("canvas")),ci.width=t.width,ci.height=t.height;const s=ci.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ci}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(yn(e[i]/255)*255):e[i]=yn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class ua{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sr(s[o].image)):r.push(Sr(s[o]))}else r=Sr(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Sr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let md=0;const wr=new D;class Se extends zi{constructor(t=Se.DEFAULT_IMAGE,e=Se.DEFAULT_MAPPING,i=Jn,s=Jn,r=Je,o=Zn,a=ze,l=ln,c=Se.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ii(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bn:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bn:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=dl;Se.DEFAULT_ANISOTROPY=1;class Qt{constructor(t=0,e=0,i=0,s=1){Qt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(u+1)/2,A=(p+1)/2,T=(h+f)/4,P=(d+_)/4,R=(m+g)/4;return M>x&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=P/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=P/r,s=R/r),this.set(i,s,r,e),this}let E=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-_)/E,this.z=(f-h)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gd extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Se(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends gd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bl extends Se{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends Se{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ze):Ze.fromBufferAttribute(r,o),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xs.copy(i.boundingBox)),xs.applyMatrix4(t.matrixWorld),this.union(xs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),Ms.subVectors(this.max,Xi),li.subVectors(t.a,Xi),hi.subVectors(t.b,Xi),di.subVectors(t.c,Xi),wn.subVectors(hi,li),Tn.subVectors(di,hi),Bn.subVectors(li,di);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Bn.z,Bn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Bn.z,0,-Bn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Bn.y,Bn.x,0];return!Tr(e,li,hi,di,Ms)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,li,hi,di,Ms))?!1:(ys.crossVectors(wn,Tn),e=[ys.x,ys.y,ys.z],Tr(e,li,hi,di,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fn=[new D,new D,new D,new D,new D,new D,new D,new D],Ze=new D,xs=new Sn,li=new D,hi=new D,di=new D,wn=new D,Tn=new D,Bn=new D,Xi=new D,Ms=new D,ys=new D,zn=new D;function Tr(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zn.fromArray(n,r);const a=s.x*Math.abs(zn.x)+s.y*Math.abs(zn.y)+s.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=i.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const vd=new Sn,ji=new D,Ar=new D;class si{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ji,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(Ar)),this.expandByPoint(ji.copy(t.center).sub(Ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pn=new D,Rr=new D,bs=new D,An=new D,Cr=new D,Es=new D,Pr=new D;class fa{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rr.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),An.copy(this.origin).sub(Rr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(bs),a=An.dot(this.direction),l=-An.dot(bs),c=An.lengthSq(),h=Math.abs(1-o*o);let d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){const _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rr).addScaledVector(bs,f),u}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,s,r){Cr.subVectors(e,t),Es.subVectors(i,t),Pr.crossVectors(Cr,Es);let o=this.direction.dot(Pr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;An.subVectors(this.origin,t);const l=a*this.direction.dot(Es.crossVectors(An,Es));if(l<0)return null;const c=a*this.direction.dot(Cr.cross(An));if(c<0||l+c>o)return null;const h=-a*An.dot(Pr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),r=1/ui.setFromMatrixColumn(t,1).length(),o=1/ui.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){const f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,Md)}lookAt(t,e,i){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Rn.crossVectors(i,Ge),Rn.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Rn.crossVectors(i,Ge)),Rn.normalize(),Ss.crossVectors(Ge,Rn),s[0]=Rn.x,s[4]=Ss.x,s[8]=Ge.x,s[1]=Rn.y,s[5]=Ss.y,s[9]=Ge.y,s[2]=Rn.z,s[6]=Ss.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],_=i[6],g=i[10],p=i[14],E=i[3],M=i[7],x=i[11],A=i[15],T=s[0],P=s[4],R=s[8],y=s[12],v=s[1],w=s[5],F=s[9],O=s[13],z=s[2],L=s[6],k=s[10],W=s[14],H=s[3],Q=s[7],ot=s[11],pt=s[15];return r[0]=o*T+a*v+l*z+c*H,r[4]=o*P+a*w+l*L+c*Q,r[8]=o*R+a*F+l*k+c*ot,r[12]=o*y+a*O+l*W+c*pt,r[1]=h*T+d*v+f*z+u*H,r[5]=h*P+d*w+f*L+u*Q,r[9]=h*R+d*F+f*k+u*ot,r[13]=h*y+d*O+f*W+u*pt,r[2]=m*T+_*v+g*z+p*H,r[6]=m*P+_*w+g*L+p*Q,r[10]=m*R+_*F+g*k+p*ot,r[14]=m*y+_*O+g*W+p*pt,r[3]=E*T+M*v+x*z+A*H,r[7]=E*P+M*w+x*L+A*Q,r[11]=E*R+M*F+x*k+A*ot,r[15]=E*y+M*O+x*W+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*d-s*c*d-r*a*f+i*c*f+s*a*u-i*l*u)+_*(+e*l*u-e*c*f+r*o*f-s*o*u+s*c*h-r*l*h)+g*(+e*c*d-e*a*u-r*o*d+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],E=d*g*c-_*f*c+_*l*u-a*g*u-d*l*p+a*f*p,M=m*f*c-h*g*c-m*l*u+o*g*u+h*l*p-o*f*p,x=h*_*c-m*d*c+m*a*u-o*_*u-h*a*p+o*d*p,A=m*d*l-h*_*l-m*a*f+o*_*f+h*a*g-o*d*g,T=e*E+i*M+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=E*P,t[1]=(_*f*r-d*g*r-_*s*u+i*g*u+d*s*p-i*f*p)*P,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*P,t[3]=(d*l*r-a*f*r-d*s*c+i*f*c+a*s*u-i*l*u)*P,t[4]=M*P,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*u+e*l*u)*P,t[8]=x*P,t[9]=(m*d*r-h*_*r-m*i*u+e*_*u+h*i*p-e*d*p)*P,t[10]=(o*_*r-m*a*r+m*i*c-e*_*c-o*i*p+e*a*p)*P,t[11]=(h*a*r-o*d*r-h*i*c+e*d*c+o*i*u-e*a*u)*P,t[12]=A*P,t[13]=(h*_*s-m*d*s+m*i*f-e*_*f-h*i*g+e*d*g)*P,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*P,t[15]=(o*d*s-h*a*s+h*i*l-e*d*l-o*i*f+e*a*f)*P,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,g=o*d,p=a*d,E=l*c,M=l*h,x=l*d,A=i.x,T=i.y,P=i.z;return s[0]=(1-(_+p))*A,s[1]=(u+x)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(u-x)*T,s[5]=(1-(f+p))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(m+M)*P,s[9]=(g-E)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ui.set(s[0],s[1],s[2]).length();const o=ui.set(s[4],s[5],s[6]).length(),a=ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$e.copy(this);const c=1/r,h=1/o,d=1/a;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=d,$e.elements[9]*=d,$e.elements[10]*=d,e.setFromRotationMatrix($e),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=cn,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===cn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===cr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=cn,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===cn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===cr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ui=new D,$e=new Jt,xd=new D(0,0,0),Md=new D(1,1,1),Rn=new D,Ss=new D,Ge=new D,qa=new Jt,Ya=new ti;class He{constructor(t=0,e=0,i=0,s=He.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ya.setFromEuler(this),this.setFromQuaternion(Ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}He.DEFAULT_ORDER="XYZ";class El{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const Ka=new D,fi=new ti,mn=new Jt,ws=new D,qi=new D,bd=new D,Ed=new ti,Ja=new D(1,0,0),Za=new D(0,1,0),$a=new D(0,0,1),Qa={type:"added"},Sd={type:"removed"},pi={type:"childadded",child:null},Lr={type:"childremoved",child:null};class le extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new D,e=new He,i=new ti,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Gt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(Ja,t)}rotateY(t){return this.rotateOnAxis(Za,t)}rotateZ(t){return this.rotateOnAxis($a,t)}translateOnAxis(t,e){return Ka.copy(t).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ja,t)}translateY(t){return this.translateOnAxis(Za,t)}translateZ(t){return this.translateOnAxis($a,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ws.copy(t):ws.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(qi,ws,this.up):mn.lookAt(ws,qi,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(mn),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qa),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qa),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}le.DEFAULT_UP=new D(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new D,gn=new D,Dr=new D,_n=new D,mi=new D,gi=new D,tc=new D,Ir=new D,Ur=new D,Nr=new D,Or=new Qt,kr=new Qt,Fr=new Qt;class nn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qe.subVectors(t,e),s.cross(Qe);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qe.subVectors(s,e),gn.subVectors(i,e),Dr.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(gn),l=Qe.dot(Dr),c=gn.dot(gn),h=gn.dot(Dr),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Or.setScalar(0),kr.setScalar(0),Fr.setScalar(0),Or.fromBufferAttribute(t,e),kr.fromBufferAttribute(t,i),Fr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Or,r.x),o.addScaledVector(kr,r.y),o.addScaledVector(Fr,r.z),o}static isFrontFacing(t,e,i,s){return Qe.subVectors(i,e),gn.subVectors(t,e),Qe.cross(gn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Qe.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return nn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;mi.subVectors(s,i),gi.subVectors(r,i),Ir.subVectors(t,i);const l=mi.dot(Ir),c=gi.dot(Ir);if(l<=0&&c<=0)return e.copy(i);Ur.subVectors(t,s);const h=mi.dot(Ur),d=gi.dot(Ur);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(mi,o);Nr.subVectors(t,r);const u=mi.dot(Nr),m=gi.dot(Nr);if(m>=0&&u<=m)return e.copy(r);const _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(gi,a);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return tc.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(tc,a);const p=1/(g+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(mi,o).addScaledVector(gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function Gr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=qt.workingColorSpace){if(t=da(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gr(o,r,t+1/3),this.g=Gr(o,r,t),this.b=Gr(o,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const i=Sl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return qt.workingToColorSpace(Ee.copy(this),t),Math.round(Ht(Ee.r*255,0,255))*65536+Math.round(Ht(Ee.g*255,0,255))*256+Math.round(Ht(Ee.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Ee.copy(this),e);const i=Ee.r,s=Ee.g,r=Ee.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=ge){qt.workingToColorSpace(Ee.copy(this),t);const e=Ee.r,i=Ee.g,s=Ee.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Ts);const i=is(Cn.h,Ts.h,e),s=is(Cn.s,Ts.s,e),r=is(Cn.l,Ts.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new kt;kt.NAMES=Sl;let wd=0;class hn extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Ri,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=co,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ao&&(i.blendSrc=this.blendSrc),this.blendDst!==co&&(i.blendDst=this.blendDst),this.blendEquation!==Yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ui&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ga&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $n extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new D,As=new gt;let Td=0;class De{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ba,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Si(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Si(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Si(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ba&&(t.usage=this.usage),t}}class wl extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Tl extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Bt extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ad=0;const je=new Jt,Br=new le,_i=new D,Be=new Sn,Yi=new Sn,Me=new D;class he extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?Tl:wl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,i){return je.makeTranslation(t,e,i),this.applyMatrix4(je),this}scale(t,e,i){return je.makeScale(t,e,i),this.applyMatrix4(je),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(Me.addVectors(Be.min,Yi.min),Be.expandByPoint(Me),Me.addVectors(Be.max,Yi.max),Be.expandByPoint(Me)):(Be.expandByPoint(Yi.min),Be.expandByPoint(Yi.max))}Be.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Me));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Me.fromBufferAttribute(a,c),l&&(_i.fromBufferAttribute(t,c),Me.add(_i)),s=Math.max(s,i.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new D,l[R]=new D;const c=new D,h=new D,d=new D,f=new gt,u=new gt,m=new gt,_=new D,g=new D;function p(R,y,v){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),d.fromBufferAttribute(i,v),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,y),m.fromBufferAttribute(r,v),h.sub(c),d.sub(c),u.sub(f),m.sub(f);const w=1/(u.x*m.y-m.x*u.y);isFinite(w)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(w),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(w),a[R].add(_),a[y].add(_),a[v].add(_),l[R].add(g),l[y].add(g),l[v].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,y=E.length;R<y;++R){const v=E[R],w=v.start,F=v.count;for(let O=w,z=w+F;O<z;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new D,x=new D,A=new D,T=new D;function P(R){A.fromBufferAttribute(s,R),T.copy(A);const y=a[R];M.copy(y),M.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(T,y);const w=x.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,w)}for(let R=0,y=E.length;R<y;++R){const v=E[R],w=v.start,F=v.count;for(let O=w,z=w+F;O<z;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)f[m++]=c[u++]}return new De(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ec=new Jt,Vn=new fa,Rs=new si,nc=new D,Cs=new D,Ps=new D,Ls=new D,zr=new D,Ds=new D,ic=new D,Is=new D;class re extends le{constructor(t=new he,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ds.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(zr.fromBufferAttribute(d,t),o?Ds.addScaledVector(zr,h):Ds.addScaledVector(zr.sub(e),h))}e.add(Ds)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(Rs.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(Rs,nc)===null||Vn.origin.distanceToSquared(nc)>(t.far-t.near)**2))&&(ec.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(ec),!(i.boundingBox!==null&&Vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=E,A=M;x<A;x+=3){const T=a.getX(x),P=a.getX(x+1),R=a.getX(x+2);s=Us(this,p,t,i,c,h,d,T,P,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const E=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=Us(this,o,t,i,c,h,d,E,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=E,A=M;x<A;x+=3){const T=x,P=x+1,R=x+2;s=Us(this,p,t,i,c,h,d,T,P,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){const E=g,M=g+1,x=g+2;s=Us(this,o,t,i,c,h,d,E,M,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Rd(n,t,e,i,s,r,o,a){let l;if(t.side===Ne?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===On,a),l===null)return null;Is.copy(a),Is.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Is);return c<e.near||c>e.far?null:{distance:c,point:Is.clone(),object:n}}function Us(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Cs),n.getVertexPosition(l,Ps),n.getVertexPosition(c,Ls);const h=Rd(n,t,e,i,Cs,Ps,Ls,ic);if(h){const d=new D;nn.getBarycoord(ic,Cs,Ps,Ls,d),s&&(h.uv=nn.getInterpolatedAttribute(s,a,l,c,d,new gt)),r&&(h.uv1=nn.getInterpolatedAttribute(r,a,l,c,d,new gt)),o&&(h.normal=nn.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};nn.getNormal(Cs,Ps,Ls,f.normal),h.face=f,h.barycoord=d}return h}class ri extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(d,2));function m(_,g,p,E,M,x,A,T,P,R,y){const v=x/P,w=A/R,F=x/2,O=A/2,z=T/2,L=P+1,k=R+1;let W=0,H=0;const Q=new D;for(let ot=0;ot<k;ot++){const pt=ot*w-O;for(let J=0;J<L;J++){const lt=J*v-F;Q[_]=lt*E,Q[g]=pt*M,Q[p]=z,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[g]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(J/P),d.push(1-ot/R),W+=1}}for(let ot=0;ot<R;ot++)for(let pt=0;pt<P;pt++){const J=f+pt+L*ot,lt=f+pt+L*(ot+1),Tt=f+(pt+1)+L*(ot+1),q=f+(pt+1)+L*ot;l.push(J,lt,q),l.push(lt,Tt,q),H+=6}a.addGroup(u,H,y),u+=H,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ce(n){const t={};for(let e=0;e<n.length;e++){const i=Gi(n[e]);for(const s in i)t[s]=i[s]}return t}function Cd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Al(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Pd={clone:Gi,merge:Ce};var Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Rl extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new D,sc=new gt,rc=new gt;class Pe extends Rl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fi*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,sc,rc),e.subVectors(rc,sc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ns*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vi=-90,xi=1;class Id extends le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pe(vi,xi,t,e);s.layers=this.layers,this.add(s);const r=new Pe(vi,xi,t,e);r.layers=this.layers,this.add(r);const o=new Pe(vi,xi,t,e);o.layers=this.layers,this.add(o);const a=new Pe(vi,xi,t,e);a.layers=this.layers,this.add(a);const l=new Pe(vi,xi,t,e);l.layers=this.layers,this.add(l);const c=new Pe(vi,xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Cl extends Se{constructor(t=[],e=Ni,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ud extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ne,blending:In});r.uniforms.tEquirect.value=e;const o=new re(s,r),a=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Je),new Id(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class ye extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class pa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pl extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ma extends Se{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ve,h=Ve,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oc extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mi=new Jt,ac=new Jt,Ns=[],cc=new Sn,Od=new Jt,Ki=new re,Ji=new si;class Ll extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mi),cc.copy(t.boundingBox).applyMatrix4(Mi),this.boundingBox.union(cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mi),Ji.copy(t.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(i),t.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mi),ac.multiplyMatrices(i,Mi),Ki.matrixWorld=ac,Ki.raycast(t,Ns);for(let o=0,a=Ns.length;o<a;o++){const l=Ns[o];l.instanceId=r,l.object=this,e.push(l)}Ns.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,oa,an));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hr=new D,kd=new D,Fd=new Gt;class jn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Hr.subVectors(i,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Hr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(Hr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new si,Gd=new gt(.5,.5),Os=new D;class ga{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],E=r[12],M=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-o,u-h,p-m,A-E).normalize(),s[1].setComponents(c+o,u+h,p+m,A+E).normalize(),s[2].setComponents(c+a,u+d,p+_,A+M).normalize(),s[3].setComponents(c-a,u-d,p-_,A-M).normalize(),i)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,u-f,p-g,A-x).normalize();else if(s[4].setComponents(c-l,u-f,p-g,A-x).normalize(),e===cn)s[5].setComponents(c+l,u+f,p+g,A+x).normalize();else if(e===cr)s[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(t){Hn.center.set(0,0,0);const e=Gd.distanceTo(t.center);return Hn.radius=.7071067811865476+e,Hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Os.x=s.normal.x>0?t.max.x:t.min.x,Os.y=s.normal.y>0?t.max.y:t.min.y,Os.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ir extends hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const dr=new D,ur=new D,lc=new Jt,Zi=new fa,ks=new si,Wr=new D,hc=new D;class Bd extends le{constructor(t=new he,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)dr.fromBufferAttribute(e,s-1),ur.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=dr.distanceTo(ur);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(s),ks.radius+=r,t.ray.intersectsSphere(ks)===!1)return;lc.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(lc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=h.getX(_),E=h.getX(_+1),M=Fs(this,t,Zi,l,p,E,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(u),p=Fs(this,t,Zi,l,_,g,m-1);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){const p=Fs(this,t,Zi,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Fs(this,t,Zi,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fs(n,t,e,i,s,r,o){const a=n.geometry.attributes.position;if(dr.fromBufferAttribute(a,s),ur.fromBufferAttribute(a,r),e.distanceSqToSegment(dr,ur,Wr,hc)>i)return;Wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wr);if(!(c<t.near||c>t.far))return{distance:c,point:hc.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const dc=new D,uc=new D;class fc extends Bd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)dc.fromBufferAttribute(e,s),uc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dc.distanceTo(uc);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wi extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pc=new Jt,jo=new fa,Gs=new si,Bs=new D;class sr extends le{constructor(t=new he,e=new wi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(s),Gs.radius+=r,t.ray.intersectsSphere(Gs)===!1)return;pc.copy(s).invert(),jo.copy(t.ray).applyMatrix4(pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){const g=c.getX(m);Bs.fromBufferAttribute(d,g),mc(Bs,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)Bs.fromBufferAttribute(d,m),mc(Bs,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mc(n,t,e,i,s,r,o){const a=jo.distanceSqToPoint(n);if(a<e){const l=new D;jo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ms extends Se{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dl extends Se{constructor(t,e,i=Qn,s,r,o,a=Ve,l=Ve,c,h=ls,d=1){if(h!==ls&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _a extends he{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,m=i*2+r,_=s+1,g=new D,p=new D;for(let E=0;E<=m;E++){let M=0,x=0,A=0,T=0;if(E<=i){const y=E/i,v=y*Math.PI/2;x=-h-t*Math.cos(v),A=t*Math.sin(v),T=-t*Math.cos(v),M=y*d}else if(E<=i+r){const y=(E-i)/r;x=-h+y*e,A=t,T=0,M=d+y*f}else{const y=(E-i-r)/i,v=y*Math.PI/2;x=h+t*Math.sin(v),A=t*Math.cos(v),T=t*Math.sin(v),M=d+f+y*d}const P=Math.max(0,Math.min(1,M/u));let R=0;E===0?R=.5/s:E===m&&(R=-.5/s);for(let y=0;y<=s;y++){const v=y/s,w=v*Math.PI*2,F=Math.sin(w),O=Math.cos(w);p.x=-A*O,p.y=x,p.z=A*F,a.push(p.x,p.y,p.z),g.set(-A*O,T,A*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(v+R,P)}if(E>0){const y=(E-1)*_;for(let v=0;v<s;v++){const w=y+v,F=y+v+1,O=E*_+v,z=E*_+v+1;o.push(w,F,O),o.push(F,z,O)}}}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _a(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Vi extends he{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const _=[],g=i/2;let p=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function E(){const x=new D,A=new D;let T=0;const P=(e-t)/i;for(let R=0;R<=r;R++){const y=[],v=R/r,w=v*(e-t)+t;for(let F=0;F<=s;F++){const O=F/s,z=O*l+a,L=Math.sin(z),k=Math.cos(z);A.x=w*L,A.y=-v*i+g,A.z=w*k,d.push(A.x,A.y,A.z),x.set(L,P,k).normalize(),f.push(x.x,x.y,x.z),u.push(O,1-v),y.push(m++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const v=_[y][R],w=_[y+1][R],F=_[y+1][R+1],O=_[y][R+1];(t>0||y!==0)&&(h.push(v,w,O),T+=3),(e>0||y!==r-1)&&(h.push(w,F,O),T+=3)}c.addGroup(p,T,0),p+=T}function M(x){const A=m,T=new gt,P=new D;let R=0;const y=x===!0?t:e,v=x===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*v,0),f.push(0,v,0),u.push(.5,.5),m++;const w=m;for(let F=0;F<=s;F++){const z=F/s*l+a,L=Math.cos(z),k=Math.sin(z);P.x=y*k,P.y=g*v,P.z=y*L,d.push(P.x,P.y,P.z),f.push(0,v,0),T.x=L*.5+.5,T.y=k*.5*v+.5,u.push(T.x,T.y),m++}for(let F=0;F<s;F++){const O=A+F,z=w+F;x===!0?h.push(z,z+1,O):h.push(z+1,z,O),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class va extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new D,x=new D,A=new D;for(let T=0;T<e.length;T+=3)u(e[T+0],M),u(e[T+1],x),u(e[T+2],A),l(M,x,A,E)}function l(E,M,x,A){const T=A+1,P=[];for(let R=0;R<=T;R++){P[R]=[];const y=E.clone().lerp(x,R/T),v=M.clone().lerp(x,R/T),w=T-R;for(let F=0;F<=w;F++)F===0&&R===T?P[R][F]=y:P[R][F]=y.clone().lerp(v,F/w)}for(let R=0;R<T;R++)for(let y=0;y<2*(T-R)-1;y++){const v=Math.floor(y/2);y%2===0?(f(P[R][v+1]),f(P[R+1][v]),f(P[R][v])):(f(P[R][v+1]),f(P[R+1][v+1]),f(P[R+1][v]))}}function c(E){const M=new D;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(E),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){const E=new D;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];const x=g(E)/2/Math.PI+.5,A=p(E)/Math.PI+.5;o.push(x,1-A)}m(),d()}function d(){for(let E=0;E<o.length;E+=6){const M=o[E+0],x=o[E+2],A=o[E+4],T=Math.max(M,x,A),P=Math.min(M,x,A);T>.9&&P<.1&&(M<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function u(E,M){const x=E*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const E=new D,M=new D,x=new D,A=new D,T=new gt,P=new gt,R=new gt;for(let y=0,v=0;y<r.length;y+=9,v+=6){E.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),T.set(o[v+0],o[v+1]),P.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),A.copy(E).add(M).add(x).divideScalar(3);const w=g(A);_(T,v+0,E,w),_(P,v+2,M,w),_(R,v+4,x,w)}}function _(E,M,x,A){A<0&&E.x===1&&(o[M]=E.x-1),x.x===0&&x.z===0&&(o[M]=A/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.vertices,t.indices,t.radius,t.details)}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,s=[],r=[],o=[],a=new D,l=new Jt;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ht(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class xa extends dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zd extends xa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ma(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const zs=new D,Xr=new Ma,jr=new Ma,qr=new Ma;class ya extends dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zs.subVectors(s[0],s[1]).add(s[0]),c=zs);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Xr.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,g),jr.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,g),qr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Xr.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),jr.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),qr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Xr.calc(l),jr.calc(l),qr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Vd(n,t){const e=1-n;return e*e*t}function Hd(n,t){return 2*(1-n)*n*t}function Wd(n,t){return n*n*t}function ss(n,t,e,i){return Vd(n,t)+Hd(n,e)+Wd(n,i)}function Xd(n,t){const e=1-n;return e*e*e*t}function jd(n,t){const e=1-n;return 3*e*e*n*t}function qd(n,t){return 3*(1-n)*n*n*t}function Yd(n,t){return n*n*n*t}function rs(n,t,e,i,s){return Xd(n,t)+jd(n,e)+qd(n,i)+Yd(n,s)}class Il extends dn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(rs(t,s.x,r.x,o.x,a.x),rs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Kd extends dn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(rs(t,s.x,r.x,o.x,a.x),rs(t,s.y,r.y,o.y,a.y),rs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ul extends dn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nl extends dn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ss(t,s.x,r.x,o.x),ss(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ol extends dn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ss(t,s.x,r.x,o.x),ss(t,s.y,r.y,o.y),ss(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kl extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(gc(a,l.x,c.x,h.x,d.x),gc(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:zd,CatmullRomCurve3:ya,CubicBezierCurve:Il,CubicBezierCurve3:Kd,EllipseCurve:xa,LineCurve:Ul,LineCurve3:Jd,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:Ol,SplineCurve:kl});class Zd extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}}class _c extends Zd{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ul(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Nl(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Il(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new kl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new xa(t,e,i,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fl extends _c{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new _c().fromJSON(s))}return this}}function $d(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Gl(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=iu(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const u=n[f],m=n[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ds(r,o,e,a,l,c,0),o}function Gl(n,t,e,i,s){let r;if(s===pu(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=vc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=vc(o/i|0,n[o],n[o+1],r);return r&&Bi(r,r.next)&&(fs(r),r=r.next),r}function ni(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Bi(e,e.next)||ce(e.prev,e,e.next)===0)){if(fs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ds(n,t,e,i,s,r,o){if(!n)return;!o&&r&&cu(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?tu(n,i,s,r):Qd(n)){t.push(l.i,n.i,c.i),fs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=eu(ni(n),t),ds(n,t,e,i,s,r,2)):o===2&&nu(n,t,e,i,s,r):ds(ni(n),t,e,i,s,r,1);break}}}function Qd(n){const t=n.prev,e=n,i=n.next;if(ce(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&ts(s,a,r,l,o,c,m.x,m.y)&&ce(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function tu(n,t,e,i){const s=n.prev,r=n,o=n.next;if(ce(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),_=Math.max(a,l,c),g=Math.max(h,d,f),p=Yo(u,m,t,e,i),E=Yo(_,g,t,e,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=p&&x&&x.z<=E;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ts(a,h,l,d,c,f,M.x,M.y)&&ce(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ts(a,h,l,d,c,f,x.x,x.y)&&ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&ts(a,h,l,d,c,f,M.x,M.y)&&ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=E;){if(x.x>=u&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ts(a,h,l,d,c,f,x.x,x.y)&&ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function eu(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Bi(i,s)&&zl(i,e,e.next,s)&&us(i,s)&&us(s,i)&&(t.push(i.i,e.i,s.i),fs(e),fs(e.next),e=n=s),e=e.next}while(e!==n);return ni(e)}function nu(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&du(o,a)){let l=Vl(o,a);o=ni(o,o.next),l=ni(l,l.next),ds(o,t,e,i,s,r,0),ds(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function iu(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Gl(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(hu(c))}s.sort(su);for(let r=0;r<s.length;r++)e=ru(s[r],e);return e}function su(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ru(n,t){const e=ou(n,t);if(!e)return t;const i=Vl(e,n);return ni(i,i.next),ni(e,e.next)}function ou(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Bi(n,e))return e;do{if(Bi(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bl(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);us(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&au(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function au(n,t){return ce(n.prev,n,t.prev)<0&&ce(t.next,n,n.next)<0}function cu(n,t,e,i){let s=n;do s.z===0&&(s.z=Yo(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,lu(s)}function lu(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Yo(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function hu(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bl(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ts(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Bl(n,t,e,i,s,r,o,a)}function du(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!uu(n,t)&&(us(n,t)&&us(t,n)&&fu(n,t)&&(ce(n.prev,n,t.prev)||ce(n,t.prev,t))||Bi(n,t)&&ce(n.prev,n,n.next)>0&&ce(t.prev,t,t.next)>0)}function ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Bi(n,t){return n.x===t.x&&n.y===t.y}function zl(n,t,e,i){const s=Hs(ce(n,t,e)),r=Hs(ce(n,t,i)),o=Hs(ce(e,i,n)),a=Hs(ce(e,i,t));return!!(s!==r&&o!==a||s===0&&Vs(n,e,t)||r===0&&Vs(n,i,t)||o===0&&Vs(e,n,i)||a===0&&Vs(e,t,i))}function Vs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Hs(n){return n>0?1:n<0?-1:0}function uu(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zl(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function us(n,t){return ce(n.prev,n,n.next)<0?ce(n,t,n.next)>=0&&ce(n,n.prev,t)>=0:ce(n,t,n.prev)<0||ce(n,n.next,t)<0}function fu(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vl(n,t){const e=Ko(n.i,n.x,n.y),i=Ko(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function vc(n,t,e,i){const s=Ko(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ko(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pu(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class mu{static triangulate(t,e,i=2){return $d(t,e,i)}}class os{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return os.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];xc(t),Mc(i,t);let o=t.length;e.forEach(xc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Mc(i,e[l]);const a=mu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function xc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ba extends va{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ba(t.radius,t.detail)}}class Ue extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const E=p*f-o;for(let M=0;M<c;M++){const x=M*d-r;m.push(x,-E,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const M=E+c*p,x=E+c*(p+1),A=E+1+c*(p+1),T=E+1+c*p;u.push(M,x,T),u.push(x,A,T)}this.setIndex(u),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ea extends he{constructor(t=new Fl([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const m=f.holes;os.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const E=m[g];os.isClockWise(E)===!0&&(m[g]=E.reverse())}const _=os.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const E=m[g];u=u.concat(E)}for(let g=0,p=u.length;g<p;g++){const E=u[g];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=_.length;g<p;g++){const E=_[g],M=E[0]+d,x=E[1]+d,A=E[2]+d;i.push(M,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return gu(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Ea(i,t.curveSegments)}}function gu(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class mr extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new D,f=new D,u=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const E=[],M=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const T=A/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(T+x,1-M),E.push(c++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const M=h[p][E+1],x=h[p][E],A=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&u.push(M,x,T),(p!==i-1||l<Math.PI)&&u.push(x,A,T)}this.setIndex(u),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gr extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,d=new D,f=new D;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){const _=m/s*r,g=u/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){const _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,E=(s+1)*u+m;o.push(_,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sa extends he{constructor(t=new Ol(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new gt;let h=new D;const d=[],f=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Bt(d,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function _(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),E(),p()}function g(M){h=t.getPointAt(M/e,h);const x=o.normals[M],A=o.binormals[M];for(let T=0;T<=s;T++){const P=T/s*Math.PI*2,R=Math.sin(P),y=-Math.cos(P);l.x=y*x.x+R*A.x,l.y=y*x.y+R*A.y,l.z=y*x.z+R*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){const A=(s+1)*(M-1)+(x-1),T=(s+1)*M+(x-1),P=(s+1)*M+x,R=(s+1)*(M-1)+x;m.push(A,T,R),m.push(T,P,R)}}function E(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)c.x=M/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sa(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Le extends hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _u extends hn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vu extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xu extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Mu{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const yu=new Mu;class wa{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}wa.DEFAULT_MATERIAL_NAME="__DEFAULT";const vn={};class bu extends Error{constructor(t,e){super(t),this.response=e}}class Eu extends wa{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=yc.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(vn[t]!==void 0){vn[t].push({onLoad:e,onProgress:i,onError:s});return}vn[t]=[],vn[t].push({onLoad:e,onProgress:i,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=vn[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,m=u!==0;let _=0;const g=new ReadableStream({start(p){E();function E(){d.read().then(({done:M,value:x})=>{if(M)p.close();else{_+=x.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:u});for(let T=0,P=h.length;T<P;T++){const R=h[T];R.onProgress&&R.onProgress(A)}p.enqueue(x),E()}},M=>{p.error(M)})}}});return new Response(g)}else throw new bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{yc.add(`file:${t}`,c);const h=vn[t];delete vn[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=vn[t];if(h===void 0)throw this.manager.itemError(t),c;delete vn[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class _r extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hl extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Yr=new Jt,bc=new D,Ec=new D;class Ta{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),Ec.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ec),e.updateMatrixWorld(),Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Su extends Ta{constructor(){super(new Pe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Fi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wu extends _r{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Su}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new Jt,$i=new D,Kr=new D;class Tu extends Ta{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),i.position.copy($i),Kr.copy(i.position),Kr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Kr),i.updateMatrixWorld(),s.makeTranslation(-$i.x,-$i.y,-$i.z),Sc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc,i.coordinateSystem,i.reversedDepth)}}class rr extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wl extends Rl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Au extends Ta{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jo extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ru extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function wc(n,t,e,i){const s=Cu(i);switch(e){case gl:return n*t;case oa:return n*t/s.components*s.byteLength;case aa:return n*t/s.components*s.byteLength;case vl:return n*t*2/s.components*s.byteLength;case ca:return n*t*2/s.components*s.byteLength;case _l:return n*t*3/s.components*s.byteLength;case ze:return n*t*4/s.components*s.byteLength;case la:return n*t*4/s.components*s.byteLength;case $s:case Qs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yo:case Eo:return Math.max(n,16)*Math.max(t,8)/4;case Mo:case bo:return Math.max(n,8)*Math.max(t,8)/2;case So:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nr:case zo:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xl:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wo:case Xo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cu(n){switch(n){case ln:case fl:return{byteLength:1,components:1};case as:case pl:case ps:return{byteLength:2,components:1};case sa:case ra:return{byteLength:2,components:4};case Qn:case ia:case an:return{byteLength:4,components:1};case ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ta}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ta);function Xl(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pu(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],_=d[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const _=d[u];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gu=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Lu,alphahash_pars_fragment:Du,alphamap_fragment:Iu,alphamap_pars_fragment:Uu,alphatest_fragment:Nu,alphatest_pars_fragment:Ou,aomap_fragment:ku,aomap_pars_fragment:Fu,batching_pars_vertex:Gu,batching_vertex:Bu,begin_vertex:zu,beginnormal_vertex:Vu,bsdfs:Hu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:ju,clipping_planes_pars_fragment:qu,clipping_planes_pars_vertex:Yu,clipping_planes_vertex:Ku,color_fragment:Ju,color_pars_fragment:Zu,color_pars_vertex:$u,color_vertex:Qu,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:af,colorspace_fragment:cf,colorspace_pars_fragment:lf,envmap_fragment:hf,envmap_common_pars_fragment:df,envmap_pars_fragment:uf,envmap_pars_vertex:ff,envmap_physical_pars_fragment:Sf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:_f,fog_pars_fragment:vf,gradientmap_pars_fragment:xf,lightmap_pars_fragment:Mf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:bf,lights_pars_begin:Ef,lights_toon_fragment:wf,lights_toon_pars_fragment:Tf,lights_phong_fragment:Af,lights_phong_pars_fragment:Rf,lights_physical_fragment:Cf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:If,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Of,logdepthbuf_vertex:kf,map_fragment:Ff,map_pars_fragment:Gf,map_particle_fragment:Bf,map_particle_pars_fragment:zf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:jf,morphtarget_pars_vertex:qf,morphtarget_vertex:Yf,normal_fragment_begin:Kf,normal_fragment_maps:Jf,normal_pars_fragment:Zf,normal_pars_vertex:$f,normal_vertex:Qf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:ap,project_vertex:cp,dithering_fragment:lp,dithering_pars_fragment:hp,roughnessmap_fragment:dp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:_p,skinning_pars_vertex:vp,skinning_vertex:xp,skinnormal_vertex:Mp,specularmap_fragment:yp,specularmap_pars_fragment:bp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Sp,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Op,depth_vert:kp,depth_frag:Fp,distanceRGBA_vert:Gp,distanceRGBA_frag:Bp,equirect_vert:zp,equirect_frag:Vp,linedashed_vert:Hp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:jp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:Kp,meshmatcap_frag:Jp,meshnormal_vert:Zp,meshnormal_frag:$p,meshphong_vert:Qp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:om,shadow_vert:am,shadow_frag:cm,sprite_vert:lm,sprite_frag:hm},ht={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},rn={basic:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new kt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new kt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([ht.points,ht.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([ht.common,ht.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([ht.sprite,ht.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ce([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ce([ht.lights,ht.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};rn.physical={uniforms:Ce([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Ws={r:0,b:0,g:0},Wn=new He,dm=new Jt;function um(n,t,e,i,s,r,o){const a=new kt(0);let l=r===!0?0:1,c,h,d=null,f=0,u=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const A=m(M);A===null?p(a,l):A&&A.isColor&&(p(A,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,x){const A=m(x);A&&(A.isCubeTexture||A.mapping===pr)?(h===void 0&&(h=new re(new ri(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Gi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wn.copy(x.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(Wn)),h.material.toneMapped=qt.getTransfer(A.colorSpace)!==$t,(d!==A||f!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,u=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new re(new Ue(2,2),new kn({name:"BackgroundMaterial",uniforms:Gi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=qt.getTransfer(A.colorSpace)!==$t,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Ws,Al(n)),i.buffers.color.setClear(Ws.r,Ws.g,Ws.b,x,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:E}}function fm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(v,w,F,O,z){let L=!1;const k=d(O,F,w);r!==k&&(r=k,c(r.object)),L=u(v,O,F,z),L&&m(v,O,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(v,w,F,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function d(v,w,F){const O=F.wireframe===!0;let z=i[v.id];z===void 0&&(z={},i[v.id]=z);let L=z[w.id];L===void 0&&(L={},z[w.id]=L);let k=L[O];return k===void 0&&(k=f(l()),L[O]=k),k}function f(v){const w=[],F=[],O=[];for(let z=0;z<e;z++)w[z]=0,F[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:F,attributeDivisors:O,object:v,attributes:{},index:null}}function u(v,w,F,O){const z=r.attributes,L=w.attributes;let k=0;const W=F.getAttributes();for(const H in W)if(W[H].location>=0){const ot=z[H];let pt=L[H];if(pt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function m(v,w,F,O){const z={},L=w.attributes;let k=0;const W=F.getAttributes();for(const H in W)if(W[H].location>=0){let ot=L[H];ot===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));const pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),z[H]=pt,k++}r.attributes=z,r.attributesNum=k,r.index=O}function _(){const v=r.newAttributes;for(let w=0,F=v.length;w<F;w++)v[w]=0}function g(v){p(v,0)}function p(v,w){const F=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;F[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),z[v]!==w&&(n.vertexAttribDivisor(v,w),z[v]=w)}function E(){const v=r.newAttributes,w=r.enabledAttributes;for(let F=0,O=w.length;F<O;F++)w[F]!==v[F]&&(n.disableVertexAttribArray(F),w[F]=0)}function M(v,w,F,O,z,L,k){k===!0?n.vertexAttribIPointer(v,w,F,z,L):n.vertexAttribPointer(v,w,F,O,z,L)}function x(v,w,F,O){_();const z=O.attributes,L=F.getAttributes(),k=w.defaultAttributeValues;for(const W in L){const H=L[W];if(H.location>=0){let Q=z[W];if(Q===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){const ot=Q.normalized,pt=Q.itemSize,J=t.get(Q);if(J===void 0)continue;const lt=J.buffer,Tt=J.type,q=J.bytesPerElement,rt=Tt===n.INT||Tt===n.UNSIGNED_INT||Q.gpuType===ia;if(Q.isInterleavedBufferAttribute){const tt=Q.data,bt=tt.stride,yt=Q.offset;if(tt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt,tt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)g(H.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Nt=0;Nt<H.locationSize;Nt++)M(H.location+Nt,pt/H.locationSize,Tt,ot,bt*q,(yt+pt/H.locationSize*Nt)*q,rt)}else{if(Q.isInstancedBufferAttribute){for(let tt=0;tt<H.locationSize;tt++)p(H.location+tt,Q.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let tt=0;tt<H.locationSize;tt++)g(H.location+tt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let tt=0;tt<H.locationSize;tt++)M(H.location+tt,pt/H.locationSize,Tt,ot,pt*q,pt/H.locationSize*tt*q,rt)}}else if(k!==void 0){const ot=k[W];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}E()}function A(){R();for(const v in i){const w=i[v];for(const F in w){const O=w[F];for(const z in O)h(O[z].object),delete O[z];delete w[F]}delete i[v]}}function T(v){if(i[v.id]===void 0)return;const w=i[v.id];for(const F in w){const O=w[F];for(const z in O)h(O[z].object),delete O[z];delete w[F]}delete i[v.id]}function P(v){for(const w in i){const F=i[w];if(F[v.id]===void 0)continue;const O=F[v.id];for(const z in O)h(O[z].object),delete O[z];delete F[v.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function pm(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,i,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*f[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==ze&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const R=P===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ln&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==an&&!R)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function gm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new jn,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const E=r?0:i,M=E*4;let x=p.clippingState||null;l.value=x,x=h(m,f,M,u);for(let A=0;A!==M;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=u+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=u;M!==_;++M,x+=4)o.copy(d[M]).applyMatrix4(E,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function _m(n){let t=new WeakMap;function e(o,a){return a===_o?o.mapping=Ni:a===vo&&(o.mapping=Oi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_o||a===vo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ud(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ti=4,Tc=[.125,.215,.35,.446,.526,.582],Kn=20,Jr=new Wl,Ac=new kt;let Zr=null,$r=0,Qr=0,to=!1;const qn=(1+Math.sqrt(5))/2,yi=1/qn,Rc=[new D(-qn,yi,0),new D(qn,yi,0),new D(-yi,0,qn),new D(yi,0,qn),new D(0,qn,-yi),new D(0,qn,yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],vm=new D;class Cc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=vm}=r;Zr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,$r,Qr),this._renderer.xr.enabled=to,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Qr=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:ps,format:ze,colorSpace:ki,depthBuffer:!1},s=Pc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xm(r)),this._blurMaterial=Mm(r,t,e)}return s}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Jr)}_sceneToCubeUV(t,e,i,s,r){const l=new Pe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Ac),d.toneMapping=Un,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new $n({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new re(new ri,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Ac),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const A=this._cubeSize;Xs(s,x*A,M>2?A:0,A,A),d.setRenderTarget(s),p&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Ni||t.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Xs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Jr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rc[(s-r-1)%Rc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new re(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Kn-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Kn;g>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kn}`);const p=[];let E=0;for(let P=0;P<Kn;++P){const R=P/_,y=Math.exp(-R*R/2);p.push(y),P===0?E+=y:P<g&&(E+=2*y)}for(let P=0;P<p.length;P++)p[P]=p[P]/E;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-i;const x=this._sizeLods[s],A=3*x*(s>M-Ti?s-M+Ti:0),T=4*(this._cubeSize-x);Xs(e,A,T,3*x,2*x),l.setRenderTarget(e),l.render(d,Jr)}}function xm(n){const t=[],e=[],i=[];let s=n;const r=n-Ti+1+Tc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ti?l=Tc[o-n+Ti-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,_=3,g=2,p=1,E=new Float32Array(_*m*u),M=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let T=0;T<u;T++){const P=T%3*2/3-1,R=T>2?0:-1,y=[P,R,0,P+2/3,R,0,P+2/3,R+1,0,P,R,0,P+2/3,R+1,0,P,R+1,0];E.set(y,_*m*T),M.set(f,g*m*T);const v=[T,T,T,T,T,T];x.set(v,p*m*T)}const A=new he;A.setAttribute("position",new De(E,_)),A.setAttribute("uv",new De(M,g)),A.setAttribute("faceIndex",new De(x,p)),t.push(A),s>Ti&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pc(n,t,e){const i=new ei(n,t,e);return i.texture.mapping=pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mm(n,t,e){const i=new Float32Array(Kn),s=new D(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Lc(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Dc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Aa(){return`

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
	`}function ym(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===_o||l===vo,h=l===Ni||l===Oi;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cc(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Cc(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ci("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Em(n,t,e,i){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],n.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,m=d.attributes.position;let _=0;if(u!==null){const E=u.array;_=u.version;for(let M=0,x=E.length;M<x;M+=3){const A=E[M+0],T=E[M+1],P=E[M+2];f.push(A,T,T,P,P,A)}}else if(m!==void 0){const E=m.array;_=m.version;for(let M=0,x=E.length/3-1;M<x;M+=3){const A=M+0,T=M+1,P=M+2;f.push(A,T,T,P,P,A)}}else return;const g=new(yl(f)?Tl:wl)(f,1);g.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Sm(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,f*o,m),e.update(u,i,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function d(f,u,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,f,0,_,0,m);let p=0;for(let E=0;E<m;E++)p+=u[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function wm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Tm(n,t,e){const i=new WeakMap,s=new Qt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*A*4*d),P=new bl(T,x,A,d);P.type=an,P.needsUpdate=!0;const R=M*4;for(let v=0;v<d;v++){const w=g[v],F=p[v],O=E[v],z=x*A*4*v;for(let L=0;L<w.count;L++){const k=L*R;u===!0&&(s.fromBufferAttribute(w,L),T[z+k+0]=s.x,T[z+k+1]=s.y,T[z+k+2]=s.z,T[z+k+3]=0),m===!0&&(s.fromBufferAttribute(F,L),T[z+k+4]=s.x,T[z+k+5]=s.y,T[z+k+6]=s.z,T[z+k+7]=0),_===!0&&(s.fromBufferAttribute(O,L),T[z+k+8]=s.x,T[z+k+9]=s.y,T[z+k+10]=s.z,T[z+k+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new gt(x,A)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Am(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const jl=new Se,Ic=new Dl(1,1),ql=new bl,Yl=new _d,Kl=new Cl,Uc=[],Nc=[],Oc=new Float32Array(16),kc=new Float32Array(9),Fc=new Float32Array(4);function Hi(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function _e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vr(n,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2fv(this.addr,t),ve(e,t)}}function Pm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;n.uniform3fv(this.addr,t),ve(e,t)}}function Lm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4fv(this.addr,t),ve(e,t)}}function Dm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,i))return;Fc.set(i),n.uniformMatrix2fv(this.addr,!1,Fc),ve(e,i)}}function Im(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,i))return;kc.set(i),n.uniformMatrix3fv(this.addr,!1,kc),ve(e,i)}}function Um(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(_e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,i))return;Oc.set(i),n.uniformMatrix4fv(this.addr,!1,Oc),ve(e,i)}}function Nm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2iv(this.addr,t),ve(e,t)}}function km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3iv(this.addr,t),ve(e,t)}}function Fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4iv(this.addr,t),ve(e,t)}}function Gm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;n.uniform2uiv(this.addr,t),ve(e,t)}}function zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;n.uniform3uiv(this.addr,t),ve(e,t)}}function Vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;n.uniform4uiv(this.addr,t),ve(e,t)}}function Hm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ic.compareFunction=Ml,r=Ic):r=jl,e.setTexture2D(t||r,s)}function Wm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yl,s)}function Xm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Kl,s)}function jm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ql,s)}function qm(n){switch(n){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Im;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Om;case 35668:case 35672:return km;case 35669:case 35673:return Fm;case 5125:return Gm;case 36294:return Bm;case 36295:return zm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return jm}}function Ym(n,t){n.uniform1fv(this.addr,t)}function Km(n,t){const e=Hi(t,this.size,2);n.uniform2fv(this.addr,e)}function Jm(n,t){const e=Hi(t,this.size,3);n.uniform3fv(this.addr,e)}function Zm(n,t){const e=Hi(t,this.size,4);n.uniform4fv(this.addr,e)}function $m(n,t){const e=Hi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qm(n,t){const e=Hi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t0(n,t){const e=Hi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e0(n,t){n.uniform1iv(this.addr,t)}function n0(n,t){n.uniform2iv(this.addr,t)}function i0(n,t){n.uniform3iv(this.addr,t)}function s0(n,t){n.uniform4iv(this.addr,t)}function r0(n,t){n.uniform1uiv(this.addr,t)}function o0(n,t){n.uniform2uiv(this.addr,t)}function a0(n,t){n.uniform3uiv(this.addr,t)}function c0(n,t){n.uniform4uiv(this.addr,t)}function l0(n,t,e){const i=this.cache,s=t.length,r=vr(e,s);_e(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jl,r[o])}function h0(n,t,e){const i=this.cache,s=t.length,r=vr(e,s);_e(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yl,r[o])}function d0(n,t,e){const i=this.cache,s=t.length,r=vr(e,s);_e(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kl,r[o])}function u0(n,t,e){const i=this.cache,s=t.length,r=vr(e,s);_e(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ql,r[o])}function f0(n){switch(n){case 5126:return Ym;case 35664:return Km;case 35665:return Jm;case 35666:return Zm;case 35674:return $m;case 35675:return Qm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return u0}}class p0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}}class m0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}}class g0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function Gc(n,t){n.seq.push(t),n.map[t.id]=t}function _0(n,t,e){const i=n.name,s=i.length;for(eo.lastIndex=0;;){const r=eo.exec(i),o=eo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gc(e,c===void 0?new p0(a,n,t):new m0(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new g0(a),Gc(e,d)),e=d}}}class or{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_0(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Bc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const v0=37297;let x0=0;function M0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const zc=new Gt;function y0(n){qt._getMatrix(zc,qt.workingColorSpace,n);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(n)){case ar:return[t,"LinearTransferOETF"];case $t:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+M0(n.getShaderSource(t),a)}else return r}function b0(n,t){const e=y0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E0(n,t){let e;switch(t){case Lh:e="Linear";break;case Dh:e="Reinhard";break;case Ih:e="Cineon";break;case na:e="ACESFilmic";break;case Nh:e="AgX";break;case Oh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const js=new D;function S0(){qt.getLuminanceCoefficients(js);const n=js.x.toFixed(4),t=js.y.toFixed(4),e=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function T0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function es(n){return n!==""}function Hc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(n){return n.replace(R0,P0)}const C0=new Map;function P0(n,t){let e=zt[t];if(e===void 0){const i=C0.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Zo(e)}const L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(n){return n.replace(L0,D0)}function D0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function I0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function U0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ni:case Oi:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function O0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ea:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function k0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function F0(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=I0(e),c=U0(e),h=N0(e),d=O0(e),f=k0(e),u=w0(e),m=T0(r),_=s.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),p.length>0&&(p+=`
`)):(g=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),p=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?zt.tonemapping_pars_fragment:"",e.toneMapping!==Un?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,b0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),o=Zo(o),o=Hc(o,e),o=Wc(o,e),a=Zo(a),a=Hc(a,e),a=Wc(a,e),o=Xc(o),a=Xc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+g+o,x=E+p+a,A=Bc(s,s.VERTEX_SHADER,M),T=Bc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(w){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(T)||"",L=F.trim(),k=O.trim(),W=z.trim();let H=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,T);else{const ot=Vc(s,A,"vertex"),pt=Vc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+ot+`
`+pt)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(Q=!1);Q&&(w.diagnostics={runnable:H,programLog:L,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(T),R=new or(s,_),y=A0(s,_)}let R;this.getUniforms=function(){return R===void 0&&P(this),R};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,v0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let G0=0;class B0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new z0(t),e.set(t,i)),i}}class z0{constructor(t){this.id=G0++,this.code=t,this.usedTimes=0}}function V0(n,t,e,i,s,r,o){const a=new El,l=new B0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,v,w,F,O){const z=F.fog,L=O.geometry,k=y.isMeshStandardMaterial?F.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),H=W&&W.mapping===pr?W.image.height:null,Q=m[y.type];y.precision!==null&&(u=s.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const ot=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,pt=ot!==void 0?ot.length:0;let J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let lt,Tt,q,rt;if(Q){const Kt=rn[Q];lt=Kt.vertexShader,Tt=Kt.fragmentShader}else lt=y.vertexShader,Tt=y.fragmentShader,l.update(y),q=l.getVertexShaderID(y),rt=l.getFragmentShaderID(y);const tt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),yt=O.isInstancedMesh===!0,Nt=O.isBatchedMesh===!0,ue=!!y.map,Xt=!!y.matcap,U=!!W,ee=!!y.aoMap,Pt=!!y.lightMap,Yt=!!y.bumpMap,Rt=!!y.normalMap,se=!!y.displacementMap,vt=!!y.emissiveMap,Vt=!!y.metalnessMap,xe=!!y.roughnessMap,fe=y.anisotropy>0,C=y.clearcoat>0,b=y.dispersion>0,V=y.iridescence>0,K=y.sheen>0,$=y.transmission>0,Y=fe&&!!y.anisotropyMap,At=C&&!!y.clearcoatMap,at=C&&!!y.clearcoatNormalMap,Et=C&&!!y.clearcoatRoughnessMap,St=V&&!!y.iridescenceMap,it=V&&!!y.iridescenceThicknessMap,ft=K&&!!y.sheenColorMap,It=K&&!!y.sheenRoughnessMap,wt=!!y.specularMap,dt=!!y.specularColorMap,Ft=!!y.specularIntensityMap,N=$&&!!y.transmissionMap,st=$&&!!y.thicknessMap,ct=!!y.gradientMap,_t=!!y.alphaMap,et=y.alphaTest>0,Z=!!y.alphaHash,Mt=!!y.extensions;let Ot=Un;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ot=n.toneMapping);const ne={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:Tt,defines:y.defines,customVertexShaderID:q,customFragmentShaderID:rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Nt,batchingColor:Nt&&O._colorsTexture!==null,instancing:yt,instancingColor:yt&&O.instanceColor!==null,instancingMorph:yt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ki,alphaToCoverage:!!y.alphaToCoverage,map:ue,matcap:Xt,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:H,aoMap:ee,lightMap:Pt,bumpMap:Yt,normalMap:Rt,displacementMap:f&&se,emissiveMap:vt,normalMapObjectSpace:Rt&&y.normalMapType===Bh,normalMapTangentSpace:Rt&&y.normalMapType===ha,metalnessMap:Vt,roughnessMap:xe,anisotropy:fe,anisotropyMap:Y,clearcoat:C,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:Et,dispersion:b,iridescence:V,iridescenceMap:St,iridescenceThicknessMap:it,sheen:K,sheenColorMap:ft,sheenRoughnessMap:It,specularMap:wt,specularColorMap:dt,specularIntensityMap:Ft,transmission:$,transmissionMap:N,thicknessMap:st,gradientMap:ct,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:et,alphaHash:Z,combine:y.combine,mapUv:ue&&_(y.map.channel),aoMapUv:ee&&_(y.aoMap.channel),lightMapUv:Pt&&_(y.lightMap.channel),bumpMapUv:Yt&&_(y.bumpMap.channel),normalMapUv:Rt&&_(y.normalMap.channel),displacementMapUv:se&&_(y.displacementMap.channel),emissiveMapUv:vt&&_(y.emissiveMap.channel),metalnessMapUv:Vt&&_(y.metalnessMap.channel),roughnessMapUv:xe&&_(y.roughnessMap.channel),anisotropyMapUv:Y&&_(y.anisotropyMap.channel),clearcoatMapUv:At&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(y.sheenRoughnessMap.channel),specularMapUv:wt&&_(y.specularMap.channel),specularColorMapUv:dt&&_(y.specularColorMap.channel),specularIntensityMapUv:Ft&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:st&&_(y.thicknessMap.channel),alphaMapUv:_t&&_(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Rt||fe),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(ue||_t),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:J,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:ue&&y.map.isVideoTexture===!0&&qt.getTransfer(y.map.colorSpace)===$t,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&qt.getTransfer(y.emissiveMap.colorSpace)===$t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pe,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const w in y.defines)v.push(w),v.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(E(v,y),M(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function E(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const v=m[y.type];let w;if(v){const F=rn[v];w=Pd.clone(F.uniforms)}else w=y.uniforms;return w}function A(y,v){let w;for(let F=0,O=h.length;F<O;F++){const z=h[F];if(z.cacheKey===v){w=z,++w.usedTimes;break}}return w===void 0&&(w=new F0(n,v,y,r),h.push(w)),w}function T(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function P(y){l.remove(y)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:R}}function H0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,f,u,m,_,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function a(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,m,_,g){const p=o(d,f,u,m,_,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||W0),i.length>1&&i.sort(f||qc),s.length>1&&s.sort(f||qc)}function h(){for(let d=t,f=n.length;d<f;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function X0(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Yc,n.set(i,[o])):s>=r.length?(o=new Yc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function j0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new kt};break;case"SpotLight":e={position:new D,direction:new D,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function q0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Y0=0;function K0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function J0(n){const t=new j0,e=q0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new Jt,o=new Jt;function a(c){let h=0,d=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,E=0,M=0,x=0,A=0,T=0,P=0;c.sort(K0);for(let y=0,v=c.length;y<v;y++){const w=c[y],F=w.color,O=w.intensity,z=w.distance,L=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=F.r*O,d+=F.g*O,f+=F.b*O;else if(w.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(w.sh.coefficients[k],O);P++}else if(w.isDirectionalLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.directionalShadow[u]=H,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=w.shadow.matrix,E++}i.directional[u]=k,u++}else if(w.isSpotLight){const k=t.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(F).multiplyScalar(O),k.distance=z,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,i.spot[_]=k;const W=w.shadow;if(w.map&&(i.spotLightMap[A]=w.map,A++,W.updateMatrices(w),w.castShadow&&T++),i.spotLightMatrix[_]=W.matrix,w.castShadow){const H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=L,x++}_++}else if(w.isRectAreaLight){const k=t.get(w);k.color.copy(F).multiplyScalar(O),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=k,g++}else if(w.isPointLight){const k=t.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){const W=w.shadow,H=e.get(w);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=w.shadow.matrix,M++}i.point[m]=k,m++}else if(w.isHemisphereLight){const k=t.get(w);k.skyColor.copy(w.color).multiplyScalar(O),k.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[p]=k,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==u||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==P)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,R.directionalLength=u,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=P,i.version=Y0++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const M=c[p];if(M.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Kc(n){const t=new J0(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z0(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Kc(n),t.set(s,[a])):r>=o.length?(a=new Kc(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function tg(n,t,e){let i=new ga;const s=new gt,r=new gt,o=new Qt,a=new vu({depthPacking:Gh}),l=new xu,c={},h=e.maxTextureSize,d={[On]:Ne,[Ne]:On,[pe]:pe},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:$0,fragmentShader:Q0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new he;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let p=this.type;this.render=function(T,P,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),F=n.state;F.setBlending(In),F.buffers.depth.getReversed()?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==xn&&this.type===xn,z=p===xn&&this.type!==xn;for(let L=0,k=T.length;L<k;L++){const W=T[L],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const Q=H.getFrameExtents();if(s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||O===!0||z===!0){const pt=this.type!==xn?{minFilter:Ve,magFilter:Ve}:{};H.map!==null&&H.map.dispose(),H.map=new ei(s.x,s.y,pt),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ot=H.getViewportCount();for(let pt=0;pt<ot;pt++){const J=H.getViewport(pt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o),H.updateMatrices(W,pt),i=H.getFrustum(),x(P,R,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===xn&&E(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,v,w)};function E(T,P){const R=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ei(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,R,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,R,u,_,null)}function M(T,P,R,y){let v=null;const w=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)v=w;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=v.uuid,O=P.uuid;let z=c[F];z===void 0&&(z={},c[F]=z);let L=z[O];L===void 0&&(L=v.clone(),z[O]=L,P.addEventListener("dispose",A)),v=L}if(v.visible=P.visible,v.wireframe=P.wireframe,y===xn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:d[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const F=n.properties.get(v);F.light=R}return v}function x(T,P,R,y,v){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===xn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const O=t.update(T),z=T.material;if(Array.isArray(z)){const L=O.groups;for(let k=0,W=L.length;k<W;k++){const H=L[k],Q=z[H.materialIndex];if(Q&&Q.visible){const ot=M(T,Q,y,v);T.onBeforeShadow(n,T,P,R,O,ot,H),n.renderBufferDirect(R,null,O,ot,T,H),T.onAfterShadow(n,T,P,R,O,ot,H)}}}else if(z.visible){const L=M(T,z,y,v);T.onBeforeShadow(n,T,P,R,O,L,null),n.renderBufferDirect(R,null,O,L,T,null),T.onAfterShadow(n,T,P,R,O,L,null)}}const F=T.children;for(let O=0,z=F.length;O<z;O++)x(F[O],P,R,y,v)}function A(T){T.target.removeEventListener("dispose",A);for(const R in c){const y=c[R],v=T.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const eg={[lo]:ho,[uo]:mo,[fo]:go,[Ui]:po,[ho]:lo,[mo]:uo,[go]:fo,[po]:Ui};function ng(n,t){function e(){let N=!1;const st=new Qt;let ct=null;const _t=new Qt(0,0,0,0);return{setMask:function(et){ct!==et&&!N&&(n.colorMask(et,et,et,et),ct=et)},setLocked:function(et){N=et},setClear:function(et,Z,Mt,Ot,ne){ne===!0&&(et*=Ot,Z*=Ot,Mt*=Ot),st.set(et,Z,Mt,Ot),_t.equals(st)===!1&&(n.clearColor(et,Z,Mt,Ot),_t.copy(st))},reset:function(){N=!1,ct=null,_t.set(-1,0,0,0)}}}function i(){let N=!1,st=!1,ct=null,_t=null,et=null;return{setReversed:function(Z){if(st!==Z){const Mt=t.get("EXT_clip_control");Z?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(Z){Z?tt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Z){ct!==Z&&!N&&(n.depthMask(Z),ct=Z)},setFunc:function(Z){if(st&&(Z=eg[Z]),_t!==Z){switch(Z){case lo:n.depthFunc(n.NEVER);break;case ho:n.depthFunc(n.ALWAYS);break;case uo:n.depthFunc(n.LESS);break;case Ui:n.depthFunc(n.LEQUAL);break;case fo:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=Z}},setLocked:function(Z){N=Z},setClear:function(Z){et!==Z&&(st&&(Z=1-Z),n.clearDepth(Z),et=Z)},reset:function(){N=!1,ct=null,_t=null,et=null,st=!1}}}function s(){let N=!1,st=null,ct=null,_t=null,et=null,Z=null,Mt=null,Ot=null,ne=null;return{setTest:function(Kt){N||(Kt?tt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!N&&(n.stencilMask(Kt),st=Kt)},setFunc:function(Kt,un,sn){(ct!==Kt||_t!==un||et!==sn)&&(n.stencilFunc(Kt,un,sn),ct=Kt,_t=un,et=sn)},setOp:function(Kt,un,sn){(Z!==Kt||Mt!==un||Ot!==sn)&&(n.stencilOp(Kt,un,sn),Z=Kt,Mt=un,Ot=sn)},setLocked:function(Kt){N=Kt},setClear:function(Kt){ne!==Kt&&(n.clearStencil(Kt),ne=Kt)},reset:function(){N=!1,st=null,ct=null,_t=null,et=null,Z=null,Mt=null,Ot=null,ne=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,E=null,M=null,x=null,A=null,T=null,P=new kt(0,0,0),R=0,y=!1,v=null,w=null,F=null,O=null,z=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,W=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=W>=2);let Q=null,ot={};const pt=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),lt=new Qt().fromArray(pt),Tt=new Qt().fromArray(J);function q(N,st,ct,_t){const et=new Uint8Array(4),Z=n.createTexture();n.bindTexture(N,Z),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ct;Mt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(st+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return Z}const rt={};rt[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Ui),Yt(!1),Rt(Oa),tt(n.CULL_FACE),ee(In);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function bt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function yt(N,st){return d[N]!==st?(n.bindFramebuffer(N,st),d[N]=st,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=st),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Nt(N,st){let ct=u,_t=!1;if(N){ct=f.get(st),ct===void 0&&(ct=[],f.set(st,ct));const et=N.textures;if(ct.length!==et.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,Mt=et.length;Z<Mt;Z++)ct[Z]=n.COLOR_ATTACHMENT0+Z;ct.length=et.length,_t=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,_t=!0);_t&&n.drawBuffers(ct)}function ue(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const Xt={[Yn]:n.FUNC_ADD,[uh]:n.FUNC_SUBTRACT,[fh]:n.FUNC_REVERSE_SUBTRACT};Xt[ph]=n.MIN,Xt[mh]=n.MAX;const U={[gh]:n.ZERO,[_h]:n.ONE,[vh]:n.SRC_COLOR,[ao]:n.SRC_ALPHA,[Sh]:n.SRC_ALPHA_SATURATE,[bh]:n.DST_COLOR,[Mh]:n.DST_ALPHA,[xh]:n.ONE_MINUS_SRC_COLOR,[co]:n.ONE_MINUS_SRC_ALPHA,[Eh]:n.ONE_MINUS_DST_COLOR,[yh]:n.ONE_MINUS_DST_ALPHA,[wh]:n.CONSTANT_COLOR,[Th]:n.ONE_MINUS_CONSTANT_COLOR,[Ah]:n.CONSTANT_ALPHA,[Rh]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(N,st,ct,_t,et,Z,Mt,Ot,ne,Kt){if(N===In){_===!0&&(bt(n.BLEND),_=!1);return}if(_===!1&&(tt(n.BLEND),_=!0),N!==dh){if(N!==g||Kt!==y){if((p!==Yn||x!==Yn)&&(n.blendEquation(n.FUNC_ADD),p=Yn,x=Yn),Kt)switch(N){case Ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFunc(n.ONE,n.ONE);break;case ka:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fa:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ka:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fa:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,M=null,A=null,T=null,P.set(0,0,0),R=0,g=N,y=Kt}return}et=et||st,Z=Z||ct,Mt=Mt||_t,(st!==p||et!==x)&&(n.blendEquationSeparate(Xt[st],Xt[et]),p=st,x=et),(ct!==E||_t!==M||Z!==A||Mt!==T)&&(n.blendFuncSeparate(U[ct],U[_t],U[Z],U[Mt]),E=ct,M=_t,A=Z,T=Mt),(Ot.equals(P)===!1||ne!==R)&&(n.blendColor(Ot.r,Ot.g,Ot.b,ne),P.copy(Ot),R=ne),g=N,y=!1}function Pt(N,st){N.side===pe?bt(n.CULL_FACE):tt(n.CULL_FACE);let ct=N.side===Ne;st&&(ct=!ct),Yt(ct),N.blending===Ri&&N.transparent===!1?ee(In):ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const _t=N.stencilWrite;a.setTest(_t),_t&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function Rt(N){N!==lh?(tt(n.CULL_FACE),N!==w&&(N===Oa?n.cullFace(n.BACK):N===hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),w=N}function se(N){N!==F&&(k&&n.lineWidth(N),F=N)}function vt(N,st,ct){N?(tt(n.POLYGON_OFFSET_FILL),(O!==st||z!==ct)&&(n.polygonOffset(st,ct),O=st,z=ct)):bt(n.POLYGON_OFFSET_FILL)}function Vt(N){N?tt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function xe(N){N===void 0&&(N=n.TEXTURE0+L-1),Q!==N&&(n.activeTexture(N),Q=N)}function fe(N,st,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+L-1:ct=Q);let _t=ot[ct];_t===void 0&&(_t={type:void 0,texture:void 0},ot[ct]=_t),(_t.type!==N||_t.texture!==st)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(N,st||rt[N]),_t.type=N,_t.texture=st)}function C(){const N=ot[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){lt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function It(N){Tt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Tt.copy(N))}function wt(N,st){let ct=c.get(st);ct===void 0&&(ct=new WeakMap,c.set(st,ct));let _t=ct.get(N);_t===void 0&&(_t=n.getUniformBlockIndex(st,N.name),ct.set(N,_t))}function dt(N,st){const _t=c.get(st).get(N);l.get(st)!==_t&&(n.uniformBlockBinding(st,_t,N.__bindingPointIndex),l.set(st,_t))}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,ot={},d={},f=new WeakMap,u=[],m=null,_=!1,g=null,p=null,E=null,M=null,x=null,A=null,T=null,P=new kt(0,0,0),R=0,y=!1,v=null,w=null,F=null,O=null,z=null,lt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:bt,bindFramebuffer:yt,drawBuffers:Nt,useProgram:ue,setBlending:ee,setMaterial:Pt,setFlipSided:Yt,setCullFace:Rt,setLineWidth:se,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:xe,bindTexture:fe,unbindTexture:C,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:St,texImage3D:it,updateUBOMapping:wt,uniformBlockBinding:dt,texStorage2D:at,texStorage3D:Et,texSubImage2D:K,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:ft,viewport:It,reset:Ft}}function ig(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return u?new OffscreenCanvas(C,b):hr("canvas")}function _(C,b,V){let K=1;const $=fe(C);if(($.width>V||$.height>V)&&(K=V/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(K*$.width),At=Math.floor(K*$.height);d===void 0&&(d=m(Y,At));const at=b?m(Y,At):d;return at.width=Y,at.height=At,at.getContext("2d").drawImage(C,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+At+")."),at}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,b,V,K,$=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=b;if(b===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),b===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),b===n.RGBA){const At=$?ar:qt.getTransfer(K);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=At===$t?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(C,b){let V;return C?b===null||b===Qn||b===cs?V=n.DEPTH24_STENCIL8:b===an?V=n.DEPTH32F_STENCIL8:b===as&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qn||b===cs?V=n.DEPTH_COMPONENT24:b===an?V=n.DEPTH_COMPONENT32F:b===as&&(V=n.DEPTH_COMPONENT16),V}function A(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==Je?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function T(C){const b=C.target;b.removeEventListener("dispose",T),R(b),b.isVideoTexture&&h.delete(b)}function P(C){const b=C.target;b.removeEventListener("dispose",P),v(b)}function R(C){const b=i.get(C);if(b.__webglInit===void 0)return;const V=C.source,K=f.get(V);if(K){const $=K[b.__cacheKey];$.usedTimes--,$.usedTimes===0&&y(C),Object.keys(K).length===0&&f.delete(V)}i.remove(C)}function y(C){const b=i.get(C);n.deleteTexture(b.__webglTexture);const V=C.source,K=f.get(V);delete K[b.__cacheKey],o.memory.textures--}function v(C){const b=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let $=0;$<b.__webglFramebuffer[K].length;$++)n.deleteFramebuffer(b.__webglFramebuffer[K][$]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let K=0,$=V.length;K<$;K++){const Y=i.get(V[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(V[K])}i.remove(C)}let w=0;function F(){w=0}function O(){const C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C}function z(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function L(C,b){const V=i.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function k(C,b){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){rt(V,C,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function W(C,b){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){rt(V,C,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function H(C,b){const V=i.get(C);if(C.version>0&&V.__version!==C.version){tt(V,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const Q={[bn]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[xo]:n.MIRRORED_REPEAT},ot={[Ve]:n.NEAREST,[kh]:n.NEAREST_MIPMAP_NEAREST,[vs]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[yr]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},pt={[zh]:n.NEVER,[qh]:n.ALWAYS,[Vh]:n.LESS,[Ml]:n.LEQUAL,[Hh]:n.EQUAL,[jh]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function J(C,b){if(b.type===an&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Je||b.magFilter===yr||b.magFilter===vs||b.magFilter===Zn||b.minFilter===Je||b.minFilter===yr||b.minFilter===vs||b.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ot[b.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ve||b.minFilter!==vs&&b.minFilter!==Zn||b.type===an&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function lt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",T));const K=b.source;let $=f.get(K);$===void 0&&($={},f.set(K,$));const Y=z(b);if(Y!==C.__cacheKey){$[Y]===void 0&&($[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),$[Y].usedTimes++;const At=$[C.__cacheKey];At!==void 0&&($[C.__cacheKey].usedTimes--,At.usedTimes===0&&y(b)),C.__cacheKey=Y,C.__webglTexture=$[Y].texture}return V}function Tt(C,b,V){return Math.floor(Math.floor(C/V)/b)}function q(C,b,V,K){const Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,K,b.data);else{Y.sort((it,ft)=>it.start-ft.start);let At=0;for(let it=1;it<Y.length;it++){const ft=Y[At],It=Y[it],wt=ft.start+ft.count,dt=Tt(It.start,b.width,4),Ft=Tt(ft.start,b.width,4);It.start<=wt+1&&dt===Ft&&Tt(It.start+It.count-1,b.width,4)===dt?ft.count=Math.max(ft.count,It.start+It.count-ft.start):(++At,Y[At]=It)}Y.length=At+1;const at=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let it=0,ft=Y.length;it<ft;it++){const It=Y[it],wt=Math.floor(It.start/4),dt=Math.ceil(It.count/4),Ft=wt%b.width,N=Math.floor(wt/b.width),st=dt,ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Ft,N,st,ct,V,K,b.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,at),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function rt(C,b,V){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);const $=lt(C,b),Y=b.source;e.bindTexture(K,C.__webglTexture,n.TEXTURE0+V);const At=i.get(Y);if(Y.version!==At.__version||$===!0){e.activeTexture(n.TEXTURE0+V);const at=qt.getPrimaries(qt.workingColorSpace),Et=b.colorSpace===Dn?null:qt.getPrimaries(b.colorSpace),St=b.colorSpace===Dn||at===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let it=_(b.image,!1,s.maxTextureSize);it=xe(b,it);const ft=r.convert(b.format,b.colorSpace),It=r.convert(b.type);let wt=M(b.internalFormat,ft,It,b.colorSpace,b.isVideoTexture);J(K,b);let dt;const Ft=b.mipmaps,N=b.isVideoTexture!==!0,st=At.__version===void 0||$===!0,ct=Y.dataReady,_t=A(b,it);if(b.isDepthTexture)wt=x(b.format===hs,b.type),st&&(N?e.texStorage2D(n.TEXTURE_2D,1,wt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,wt,it.width,it.height,0,ft,It,null));else if(b.isDataTexture)if(Ft.length>0){N&&st&&e.texStorage2D(n.TEXTURE_2D,_t,wt,Ft[0].width,Ft[0].height);for(let et=0,Z=Ft.length;et<Z;et++)dt=Ft[et],N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ft,It,dt.data):e.texImage2D(n.TEXTURE_2D,et,wt,dt.width,dt.height,0,ft,It,dt.data);b.generateMipmaps=!1}else N?(st&&e.texStorage2D(n.TEXTURE_2D,_t,wt,it.width,it.height),ct&&q(b,it,ft,It)):e.texImage2D(n.TEXTURE_2D,0,wt,it.width,it.height,0,ft,It,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,wt,Ft[0].width,Ft[0].height,it.depth);for(let et=0,Z=Ft.length;et<Z;et++)if(dt=Ft[et],b.format!==ze)if(ft!==null)if(N){if(ct)if(b.layerUpdates.size>0){const Mt=wc(dt.width,dt.height,b.format,b.type);for(const Ot of b.layerUpdates){const ne=dt.data.subarray(Ot*Mt/dt.data.BYTES_PER_ELEMENT,(Ot+1)*Mt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Ot,dt.width,dt.height,1,ft,ne)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,it.depth,ft,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,wt,dt.width,dt.height,it.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,dt.width,dt.height,it.depth,ft,It,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,wt,dt.width,dt.height,it.depth,0,ft,It,dt.data)}else{N&&st&&e.texStorage2D(n.TEXTURE_2D,_t,wt,Ft[0].width,Ft[0].height);for(let et=0,Z=Ft.length;et<Z;et++)dt=Ft[et],b.format!==ze?ft!==null?N?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ft,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt.width,dt.height,ft,It,dt.data):e.texImage2D(n.TEXTURE_2D,et,wt,dt.width,dt.height,0,ft,It,dt.data)}else if(b.isDataArrayTexture)if(N){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,wt,it.width,it.height,it.depth),ct)if(b.layerUpdates.size>0){const et=wc(it.width,it.height,b.format,b.type);for(const Z of b.layerUpdates){const Mt=it.data.subarray(Z*et/it.data.BYTES_PER_ELEMENT,(Z+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,ft,It,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,it.width,it.height,it.depth,0,ft,It,it.data);else if(b.isData3DTexture)N?(st&&e.texStorage3D(n.TEXTURE_3D,_t,wt,it.width,it.height,it.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,It,it.data)):e.texImage3D(n.TEXTURE_3D,0,wt,it.width,it.height,it.depth,0,ft,It,it.data);else if(b.isFramebufferTexture){if(st)if(N)e.texStorage2D(n.TEXTURE_2D,_t,wt,it.width,it.height);else{let et=it.width,Z=it.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,wt,et,Z,0,ft,It,null),et>>=1,Z>>=1}}else if(Ft.length>0){if(N&&st){const et=fe(Ft[0]);e.texStorage2D(n.TEXTURE_2D,_t,wt,et.width,et.height)}for(let et=0,Z=Ft.length;et<Z;et++)dt=Ft[et],N?ct&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ft,It,dt):e.texImage2D(n.TEXTURE_2D,et,wt,ft,It,dt);b.generateMipmaps=!1}else if(N){if(st){const et=fe(it);e.texStorage2D(n.TEXTURE_2D,_t,wt,et.width,et.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,It,it)}else e.texImage2D(n.TEXTURE_2D,0,wt,ft,It,it);g(b)&&p(K),At.__version=Y.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function tt(C,b,V){if(b.image.length!==6)return;const K=lt(C,b),$=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const Y=i.get($);if($.version!==Y.__version||K===!0){e.activeTexture(n.TEXTURE0+V);const At=qt.getPrimaries(qt.workingColorSpace),at=b.colorSpace===Dn?null:qt.getPrimaries(b.colorSpace),Et=b.colorSpace===Dn||At===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const St=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!St&&!it?ft[Z]=_(b.image[Z],!0,s.maxCubemapSize):ft[Z]=it?b.image[Z].image:b.image[Z],ft[Z]=xe(b,ft[Z]);const It=ft[0],wt=r.convert(b.format,b.colorSpace),dt=r.convert(b.type),Ft=M(b.internalFormat,wt,dt,b.colorSpace),N=b.isVideoTexture!==!0,st=Y.__version===void 0||K===!0,ct=$.dataReady;let _t=A(b,It);J(n.TEXTURE_CUBE_MAP,b);let et;if(St){N&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Ft,It.width,It.height);for(let Z=0;Z<6;Z++){et=ft[Z].mipmaps;for(let Mt=0;Mt<et.length;Mt++){const Ot=et[Mt];b.format!==ze?wt!==null?N?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Ft,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,Ot.width,Ot.height,wt,dt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Ft,Ot.width,Ot.height,0,wt,dt,Ot.data)}}}else{if(et=b.mipmaps,N&&st){et.length>0&&_t++;const Z=fe(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Ft,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,wt,dt,ft[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,ft[Z].width,ft[Z].height,0,wt,dt,ft[Z].data);for(let Mt=0;Mt<et.length;Mt++){const ne=et[Mt].image[Z].image;N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,ne.width,ne.height,wt,dt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Ft,ne.width,ne.height,0,wt,dt,ne.data)}}else{N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,wt,dt,ft[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,wt,dt,ft[Z]);for(let Mt=0;Mt<et.length;Mt++){const Ot=et[Mt];N?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,wt,dt,Ot.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Ft,wt,dt,Ot.image[Z])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),Y.__version=$.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function bt(C,b,V,K,$,Y){const At=r.convert(V.format,V.colorSpace),at=r.convert(V.type),Et=M(V.internalFormat,At,at,V.colorSpace),St=i.get(b),it=i.get(V);if(it.__renderTarget=b,!St.__hasExternalTextures){const ft=Math.max(1,b.width>>Y),It=Math.max(1,b.height>>Y);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,Y,Et,ft,It,b.depth,0,At,at,null):e.texImage2D($,Y,Et,ft,It,0,At,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,$,it.__webglTexture,0,se(b)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,$,it.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(C,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,$=K&&K.isDepthTexture?K.type:null,Y=x(b.stencilBuffer,$),At=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=se(b);vt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Y,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Y,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Y,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,C)}else{const K=b.textures;for(let $=0;$<K.length;$++){const Y=K[$],At=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),Et=M(Y.internalFormat,At,at,Y.colorSpace),St=se(b);V&&vt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Et,b.width,b.height):vt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Et,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Et,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);const $=K.__webglTexture,Y=se(b);if(b.depthTexture.format===ls)vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(b.depthTexture.format===hs)vt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function ue(C){const b=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const $=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),b.__depthDisposeCallback=$}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Nt(b.__webglFramebuffer[0],C):Nt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),yt(b.__webglDepthbuffer[K],C,!1);else{const $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Y)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),yt(b.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Xt(C,b,V){const K=i.get(C);b!==void 0&&bt(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ue(C)}function U(C){const b=C.texture,V=i.get(C),K=i.get(b);C.addEventListener("dispose",P);const $=C.textures,Y=C.isWebGLCubeRenderTarget===!0,At=$.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[at][Et]=n.createFramebuffer()}else V.__webglFramebuffer[at]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)V.__webglFramebuffer[at]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(At)for(let at=0,Et=$.length;at<Et;at++){const St=i.get($[at]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<$.length;at++){const Et=$[at];V.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[at]);const St=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),ft=M(Et.internalFormat,St,it,Et.colorSpace,C.isXRRenderTarget===!0),It=se(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,ft,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,V.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),J(n.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)bt(V.__webglFramebuffer[at][Et],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et);else bt(V.__webglFramebuffer[at],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(b)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,Et=$.length;at<Et;at++){const St=$[at],it=i.get(St);let ft=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),J(ft,St),bt(V.__webglFramebuffer,C,St,n.COLOR_ATTACHMENT0+at,ft,0),g(St)&&p(ft)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),J(at,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)bt(V.__webglFramebuffer[Et],C,b,n.COLOR_ATTACHMENT0,at,Et);else bt(V.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,at,0);g(b)&&p(at),e.unbindTexture()}C.depthBuffer&&ue(C)}function ee(C){const b=C.textures;for(let V=0,K=b.length;V<K;V++){const $=b[V];if(g($)){const Y=E(C),At=i.get($).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}const Pt=[],Yt=[];function Rt(C){if(C.samples>0){if(vt(C)===!1){const b=C.textures,V=C.width,K=C.height;let $=n.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(C),at=b.length>1;if(at)for(let St=0;St<b.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Et=C.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<b.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const it=i.get(b[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,V,K,0,0,V,K,$,n.NEAREST),l===!0&&(Pt.length=0,Yt.length=0,Pt.push(n.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pt.push(Y),Yt.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let St=0;St<b.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const it=i.get(b[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function se(C){return Math.min(s.maxSamples,C.samples)}function vt(C){const b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Vt(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function xe(C,b){const V=C.colorSpace,K=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==ki&&V!==Dn&&(qt.getTransfer(V)===$t?(K!==ze||$!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Xt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt}function sg(n,t){function e(i,s=Dn){let r;const o=qt.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===sa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ra)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ml)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fl)return n.BYTE;if(i===pl)return n.SHORT;if(i===as)return n.UNSIGNED_SHORT;if(i===ia)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===an)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===gl)return n.ALPHA;if(i===_l)return n.RGB;if(i===ze)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===oa)return n.RED;if(i===aa)return n.RED_INTEGER;if(i===vl)return n.RG;if(i===ca)return n.RG_INTEGER;if(i===la)return n.RGBA_INTEGER;if(i===$s||i===Qs||i===tr||i===er)if(o===$t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===bo||i===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===wo||i===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===So||i===wo)return o===$t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Do||i===Io||i===Uo||i===No||i===Oo||i===ko||i===Fo||i===Go||i===Bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ao)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Co)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Do)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ko)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Go)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return o===$t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nr||i===zo||i===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nr)return o===$t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===Ho||i===Wo||i===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Jl extends Se{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Jl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new kn({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ue(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends zi{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null;const _=new ag,g={},p=e.getContextAttributes();let E=null,M=null;const x=[],A=[],T=new gt;let P=null;const R=new Pe;R.viewport=new Qt;const y=new Pe;y.viewport=new Qt;const v=[R,y],w=new Ru;let F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=x[q];return rt===void 0&&(rt=new Vr,x[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=x[q];return rt===void 0&&(rt=new Vr,x[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=x[q];return rt===void 0&&(rt=new Vr,x[q]=rt),rt.getHandSpace()};function z(q){const rt=A.indexOf(q.inputSource);if(rt===-1)return;const tt=x[rt];tt!==void 0&&(tt.update(q.inputSource,q.frame,c||o),tt.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let q=0;q<x.length;q++){const rt=A[q];rt!==null&&(A[q]=null,x[q].disconnect(rt))}F=null,O=null,_.reset();for(const q in g)delete g[q];t.setRenderTarget(E),u=null,f=null,d=null,s=null,M=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,e)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,bt=null,yt=null;p.depth&&(yt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=p.stencil?hs:ls,bt=p.stencil?cs:Qn);const Nt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=d.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ei(f.textureWidth,f.textureHeight,{format:ze,type:ln,depthTexture:new Dl(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const tt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ei(u.framebufferWidth,u.framebufferHeight,{format:ze,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(q){for(let rt=0;rt<q.removed.length;rt++){const tt=q.removed[rt],bt=A.indexOf(tt);bt>=0&&(A[bt]=null,x[bt].disconnect(tt))}for(let rt=0;rt<q.added.length;rt++){const tt=q.added[rt];let bt=A.indexOf(tt);if(bt===-1){for(let Nt=0;Nt<x.length;Nt++)if(Nt>=A.length){A.push(tt),bt=Nt;break}else if(A[Nt]===null){A[Nt]=tt,bt=Nt;break}if(bt===-1)break}const yt=x[bt];yt&&yt.connect(tt)}}const W=new D,H=new D;function Q(q,rt,tt){W.setFromMatrixPosition(rt.matrixWorld),H.setFromMatrixPosition(tt.matrixWorld);const bt=W.distanceTo(H),yt=rt.projectionMatrix.elements,Nt=tt.projectionMatrix.elements,ue=yt[14]/(yt[10]-1),Xt=yt[14]/(yt[10]+1),U=(yt[9]+1)/yt[5],ee=(yt[9]-1)/yt[5],Pt=(yt[8]-1)/yt[0],Yt=(Nt[8]+1)/Nt[0],Rt=ue*Pt,se=ue*Yt,vt=bt/(-Pt+Yt),Vt=vt*-Pt;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Vt),q.translateZ(vt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),yt[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const xe=ue+vt,fe=Xt+vt,C=Rt-Vt,b=se+(bt-Vt),V=U*Xt/fe*xe,K=ee*Xt/fe*xe;q.projectionMatrix.makePerspective(C,b,V,K,xe,fe),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ot(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let rt=q.near,tt=q.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),w.near=y.near=R.near=rt,w.far=y.far=R.far=tt,(F!==w.near||O!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,O=w.far),w.layers.mask=q.layers.mask|6,R.layers.mask=w.layers.mask&3,y.layers.mask=w.layers.mask&5;const bt=q.parent,yt=w.cameras;ot(w,bt);for(let Nt=0;Nt<yt.length;Nt++)ot(yt[Nt],bt);yt.length===2?Q(w,R,y):w.projectionMatrix.copy(R.projectionMatrix),pt(q,w,bt)};function pt(q,rt,tt){tt===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)},this.getCameraTexture=function(q){return g[q]};let J=null;function lt(q,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){const tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let bt=!1;tt.length!==w.cameras.length&&(w.cameras.length=0,bt=!0);for(let Xt=0;Xt<tt.length;Xt++){const U=tt[Xt];let ee=null;if(u!==null)ee=u.getViewport(U);else{const Yt=d.getViewSubImage(f,U);ee=Yt.viewport,Xt===0&&(t.setRenderTargetTextures(M,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(M))}let Pt=v[Xt];Pt===void 0&&(Pt=new Pe,Pt.layers.enable(Xt),Pt.viewport=new Qt,v[Xt]=Pt),Pt.matrix.fromArray(U.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(U.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(ee.x,ee.y,ee.width,ee.height),Xt===0&&(w.matrix.copy(Pt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),bt===!0&&w.cameras.push(Pt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const Xt=d.getDepthInformation(tt[0]);Xt&&Xt.isValid&&Xt.texture&&_.init(Xt,s.renderState)}if(yt&&yt.includes("camera-access")&&(t.state.unbindTexture(),d))for(let Xt=0;Xt<tt.length;Xt++){const U=tt[Xt].camera;if(U){let ee=g[U];ee||(ee=new Jl,g[U]=ee);const Pt=d.getCameraImage(U);ee.sourceTexture=Pt}}}for(let tt=0;tt<x.length;tt++){const bt=A[tt],yt=x[tt];bt!==null&&yt!==void 0&&yt.update(bt,rt,c||o)}J&&J(q,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}const Tt=new Xl;Tt.setAnimationLoop(lt),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}}const Xn=new He,lg=new Jt;function hg(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Al(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,E,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ne&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ne&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),M=E.envMap,x=E.envMapRotation;M&&(g.envMap.value=M,Xn.copy(x),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),g.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Xn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dg(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,M){const x=M.program;i.uniformBlockBinding(E,x)}function c(E,M){let x=s[E.id];x===void 0&&(m(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",g));const A=M.program;i.updateUBOMapping(E,A);const T=t.render.frame;r[E.id]!==T&&(f(E),r[E.id]=T)}function h(E){const M=d();E.__bindingPointIndex=M;const x=n.createBuffer(),A=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const M=s[E.id],x=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,P=x.length;T<P;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,v=R.length;y<v;y++){const w=R[y];if(u(w,T,y,A)===!0){const F=w.__offset,O=Array.isArray(w.value)?w.value:[w.value];let z=0;for(let L=0;L<O.length;L++){const k=O[L],W=_(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,F+z,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,z),z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(E,M,x,A){const T=E.value,P=M+"_"+x;if(A[P]===void 0)return typeof T=="number"||typeof T=="boolean"?A[P]=T:A[P]=T.clone(),!0;{const R=A[P];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return A[P]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(E){const M=E.uniforms;let x=0;const A=16;for(let P=0,R=M.length;P<R;P++){const y=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,w=y.length;v<w;v++){const F=y[v],O=Array.isArray(F.value)?F.value:[F.value];for(let z=0,L=O.length;z<L;z++){const k=O[z],W=_(k),H=x%A,Q=H%W.boundary,ot=H+Q;x+=Q,ot!==0&&A-ot<W.storage&&(x+=A-ot),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}const T=x%A;return T>0&&(x+=A-T),E.__size=x,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function g(E){const M=E.target;M.removeEventListener("dispose",g);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Zl{constructor(t={}){const{canvas:e=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=ge;let T=0,P=0,R=null,y=-1,v=null;const w=new Qt,F=new Qt;let O=null;const z=new kt(0);let L=0,k=e.width,W=e.height,H=1,Q=null,ot=null;const pt=new Qt(0,0,k,W),J=new Qt(0,0,k,W);let lt=!1;const Tt=new ga;let q=!1,rt=!1;const tt=new Jt,bt=new D,yt=new Qt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Xt(){return R===null?H:1}let U=i;function ee(S,G){return e.getContext(S,G)}try{const S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ta}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",et,!1),U===null){const G="webgl2";if(U=ee(G,S),U===null)throw ee(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Pt,Yt,Rt,se,vt,Vt,xe,fe,C,b,V,K,$,Y,At,at,Et,St,it,ft,It,wt,dt,Ft;function N(){Pt=new bm(U),Pt.init(),wt=new sg(U,Pt),Yt=new mm(U,Pt,t,wt),Rt=new ng(U,Pt),Yt.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),se=new wm(U),vt=new H0,Vt=new ig(U,Pt,Rt,vt,Yt,wt,se),xe=new _m(x),fe=new ym(x),C=new Pu(U),dt=new fm(U,C),b=new Em(U,C,se,dt),V=new Am(U,b,C,se),it=new Tm(U,Yt,Vt),at=new gm(vt),K=new V0(x,xe,fe,Pt,Yt,dt,at),$=new hg(x,vt),Y=new X0,At=new Z0(Pt),St=new um(x,xe,fe,Rt,V,u,l),Et=new tg(x,V,Yt),Ft=new dg(U,se,Yt,Rt),ft=new pm(U,Pt,se),It=new Sm(U,Pt,se),se.programs=K.programs,x.capabilities=Yt,x.extensions=Pt,x.properties=vt,x.renderLists=Y,x.shadowMap=Et,x.state=Rt,x.info=se}N();const st=new cg(x,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(S){S!==void 0&&(H=S,this.setSize(k,W,!1))},this.getSize=function(S){return S.set(k,W)},this.setSize=function(S,G,X=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=S,W=G,e.width=Math.floor(S*H),e.height=Math.floor(G*H),X===!0&&(e.style.width=S+"px",e.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(k*H,W*H).floor()},this.setDrawingBufferSize=function(S,G,X){k=S,W=G,H=X,e.width=Math.floor(S*X),e.height=Math.floor(G*X),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(pt)},this.setViewport=function(S,G,X,j){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,G,X,j),Rt.viewport(w.copy(pt).multiplyScalar(H).round())},this.getScissor=function(S){return S.copy(J)},this.setScissor=function(S,G,X,j){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,G,X,j),Rt.scissor(F.copy(J).multiplyScalar(H).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(S){Rt.setScissorTest(lt=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,X=!0){let j=0;if(S){let B=!1;if(R!==null){const nt=R.texture.format;B=nt===la||nt===ca||nt===aa}if(B){const nt=R.texture.type,ut=nt===ln||nt===Qn||nt===as||nt===cs||nt===sa||nt===ra,xt=St.getClearColor(),mt=St.getClearAlpha(),Dt=xt.r,Ut=xt.g,Ct=xt.b;ut?(m[0]=Dt,m[1]=Ut,m[2]=Ct,m[3]=mt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Dt,_[1]=Ut,_[2]=Ct,_[3]=mt,U.clearBufferiv(U.COLOR,0,_))}else j|=U.COLOR_BUFFER_BIT}G&&(j|=U.DEPTH_BUFFER_BIT),X&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",et,!1),St.dispose(),Y.dispose(),At.dispose(),vt.dispose(),xe.dispose(),fe.dispose(),V.dispose(),dt.dispose(),Ft.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",sn),st.removeEventListener("sessionend",Pa),Fn.stop()};function ct(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const S=se.autoReset,G=Et.enabled,X=Et.autoUpdate,j=Et.needsUpdate,B=Et.type;N(),se.autoReset=S,Et.enabled=G,Et.autoUpdate=X,Et.needsUpdate=j,Et.type=B}function et(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Z(S){const G=S.target;G.removeEventListener("dispose",Z),Mt(G)}function Mt(S){Ot(S),vt.remove(S)}function Ot(S){const G=vt.get(S).programs;G!==void 0&&(G.forEach(function(X){K.releaseProgram(X)}),S.isShaderMaterial&&K.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,X,j,B,nt){G===null&&(G=Nt);const ut=B.isMesh&&B.matrixWorld.determinant()<0,xt=ih(S,G,X,j,B);Rt.setMaterial(j,ut);let mt=X.index,Dt=1;if(j.wireframe===!0){if(mt=b.getWireframeAttribute(X),mt===void 0)return;Dt=2}const Ut=X.drawRange,Ct=X.attributes.position;let Wt=Ut.start*Dt,Zt=(Ut.start+Ut.count)*Dt;nt!==null&&(Wt=Math.max(Wt,nt.start*Dt),Zt=Math.min(Zt,(nt.start+nt.count)*Dt)),mt!==null?(Wt=Math.max(Wt,0),Zt=Math.min(Zt,mt.count)):Ct!=null&&(Wt=Math.max(Wt,0),Zt=Math.min(Zt,Ct.count));const de=Zt-Wt;if(de<0||de===1/0)return;dt.setup(B,j,xt,X,mt);let ie,te=ft;if(mt!==null&&(ie=C.get(mt),te=It,te.setIndex(ie)),B.isMesh)j.wireframe===!0?(Rt.setLineWidth(j.wireframeLinewidth*Xt()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(B.isLine){let Lt=j.linewidth;Lt===void 0&&(Lt=1),Rt.setLineWidth(Lt*Xt()),B.isLineSegments?te.setMode(U.LINES):B.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else B.isPoints?te.setMode(U.POINTS):B.isSprite&&te.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Lt=B._multiDrawStarts,oe=B._multiDrawCounts,jt=B._multiDrawCount,ke=mt?C.get(mt).bytesPerElement:1,oi=vt.get(j).currentProgram.getUniforms();for(let Fe=0;Fe<jt;Fe++)oi.setValue(U,"_gl_DrawID",Fe),te.render(Lt[Fe]/ke,oe[Fe])}else if(B.isInstancedMesh)te.renderInstances(Wt,de,B.count);else if(X.isInstancedBufferGeometry){const Lt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,oe=Math.min(X.instanceCount,Lt);te.renderInstances(Wt,de,oe)}else te.render(Wt,de)};function ne(S,G,X){S.transparent===!0&&S.side===pe&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,_s(S,G,X),S.side=On,S.needsUpdate=!0,_s(S,G,X),S.side=pe):_s(S,G,X)}this.compile=function(S,G,X=null){X===null&&(X=S),p=At.get(X),p.init(G),M.push(p),X.traverseVisible(function(B){B.isLight&&B.layers.test(G.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==X&&S.traverseVisible(function(B){B.isLight&&B.layers.test(G.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const j=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const nt=B.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const xt=nt[ut];ne(xt,X,B),j.add(xt)}else ne(nt,X,B),j.add(nt)}),p=M.pop(),j},this.compileAsync=function(S,G,X=null){const j=this.compile(S,G,X);return new Promise(B=>{function nt(){if(j.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&j.delete(ut)}),j.size===0){B(S);return}setTimeout(nt,10)}Pt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Kt=null;function un(S){Kt&&Kt(S)}function sn(){Fn.stop()}function Pa(){Fn.start()}const Fn=new Xl;Fn.setAnimationLoop(un),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(S){Kt=S,st.setAnimationLoop(S),S===null?Fn.stop():Fn.start()},st.addEventListener("sessionstart",sn),st.addEventListener("sessionend",Pa),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(G),G=st.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,G,R),p=At.get(S,M.length),p.init(G),M.push(p),tt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Tt.setFromProjectionMatrix(tt,cn,G.reversedDepth),rt=this.localClippingEnabled,q=at.init(this.clippingPlanes,rt),g=Y.get(S,E.length),g.init(),E.push(g),st.enabled===!0&&st.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&xr(nt,G,-1/0,x.sortObjects)}xr(S,G,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Q,ot),ue=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ue&&St.addToRenderList(g,S),this.info.render.frame++,q===!0&&at.beginShadows();const X=p.state.shadowsArray;Et.render(X,S,G),q===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,B=g.transmissive;if(p.setupLights(),G.isArrayCamera){const nt=G.cameras;if(B.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){const mt=nt[ut];Da(j,B,S,mt)}ue&&St.render(S);for(let ut=0,xt=nt.length;ut<xt;ut++){const mt=nt[ut];La(g,S,mt,mt.viewport)}}else B.length>0&&Da(j,B,S,G),ue&&St.render(S),La(g,S,G);R!==null&&P===0&&(Vt.updateMultisampleRenderTarget(R),Vt.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(x,S,G),dt.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],q===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function xr(S,G,X,j){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Tt.intersectsSprite(S)){j&&yt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);const ut=V.update(S),xt=S.material;xt.visible&&g.push(S,ut,xt,X,yt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Tt.intersectsObject(S))){const ut=V.update(S),xt=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),yt.copy(S.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),yt.copy(ut.boundingSphere.center)),yt.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(xt)){const mt=ut.groups;for(let Dt=0,Ut=mt.length;Dt<Ut;Dt++){const Ct=mt[Dt],Wt=xt[Ct.materialIndex];Wt&&Wt.visible&&g.push(S,ut,Wt,X,yt.z,Ct)}}else xt.visible&&g.push(S,ut,xt,X,yt.z,null)}}const nt=S.children;for(let ut=0,xt=nt.length;ut<xt;ut++)xr(nt[ut],G,X,j)}function La(S,G,X,j){const B=S.opaque,nt=S.transmissive,ut=S.transparent;p.setupLightsView(X),q===!0&&at.setGlobalState(x.clippingPlanes,X),j&&Rt.viewport(w.copy(j)),B.length>0&&gs(B,G,X),nt.length>0&&gs(nt,G,X),ut.length>0&&gs(ut,G,X),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Da(S,G,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ei(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?ps:ln,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[j.id],ut=j.viewport||w;nt.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const xt=x.getRenderTarget(),mt=x.getActiveCubeFace(),Dt=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(z),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),ue&&St.render(X);const Ut=x.toneMapping;x.toneMapping=Un;const Ct=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),q===!0&&at.setGlobalState(x.clippingPlanes,j),gs(S,X,j),Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Zt=0,de=G.length;Zt<de;Zt++){const ie=G[Zt],te=ie.object,Lt=ie.geometry,oe=ie.material,jt=ie.group;if(oe.side===pe&&te.layers.test(j.layers)){const ke=oe.side;oe.side=Ne,oe.needsUpdate=!0,Ia(te,X,j,Lt,oe,jt),oe.side=ke,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt))}x.setRenderTarget(xt,mt,Dt),x.setClearColor(z,L),Ct!==void 0&&(j.viewport=Ct),x.toneMapping=Ut}function gs(S,G,X){const j=G.isScene===!0?G.overrideMaterial:null;for(let B=0,nt=S.length;B<nt;B++){const ut=S[B],xt=ut.object,mt=ut.geometry,Dt=ut.group;let Ut=ut.material;Ut.allowOverride===!0&&j!==null&&(Ut=j),xt.layers.test(X.layers)&&Ia(xt,G,X,mt,Ut,Dt)}}function Ia(S,G,X,j,B,nt){S.onBeforeRender(x,G,X,j,B,nt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,G,X,j,S,nt),B.transparent===!0&&B.side===pe&&B.forceSinglePass===!1?(B.side=Ne,B.needsUpdate=!0,x.renderBufferDirect(X,G,j,B,S,nt),B.side=On,B.needsUpdate=!0,x.renderBufferDirect(X,G,j,B,S,nt),B.side=pe):x.renderBufferDirect(X,G,j,B,S,nt),S.onAfterRender(x,G,X,j,B,nt)}function _s(S,G,X){G.isScene!==!0&&(G=Nt);const j=vt.get(S),B=p.state.lights,nt=p.state.shadowsArray,ut=B.state.version,xt=K.getParameters(S,B.state,nt,G,X),mt=K.getProgramCacheKey(xt);let Dt=j.programs;j.environment=S.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(S.isMeshStandardMaterial?fe:xe).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",Z),Dt=new Map,j.programs=Dt);let Ut=Dt.get(mt);if(Ut!==void 0){if(j.currentProgram===Ut&&j.lightsStateVersion===ut)return Na(S,xt),Ut}else xt.uniforms=K.getUniforms(S),S.onBeforeCompile(xt,x),Ut=K.acquireProgram(xt,mt),Dt.set(mt,Ut),j.uniforms=xt.uniforms;const Ct=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=at.uniform),Na(S,xt),j.needsLights=rh(S),j.lightsStateVersion=ut,j.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=Ut,j.uniformsList=null,Ut}function Ua(S){if(S.uniformsList===null){const G=S.currentProgram.getUniforms();S.uniformsList=or.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Na(S,G){const X=vt.get(S);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function ih(S,G,X,j,B){G.isScene!==!0&&(G=Nt),Vt.resetTextureUnits();const nt=G.fog,ut=j.isMeshStandardMaterial?G.environment:null,xt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ki,mt=(j.isMeshStandardMaterial?fe:xe).get(j.envMap||ut),Dt=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ut=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ct=!!X.morphAttributes.position,Wt=!!X.morphAttributes.normal,Zt=!!X.morphAttributes.color;let de=Un;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(de=x.toneMapping);const ie=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=ie!==void 0?ie.length:0,Lt=vt.get(j),oe=p.state.lights;if(q===!0&&(rt===!0||S!==v)){const we=S===v&&j.id===y;at.setState(j,S,we)}let jt=!1;j.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==oe.state.version||Lt.outputColorSpace!==xt||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==mt||j.fog===!0&&Lt.fog!==nt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Dt||Lt.vertexTangents!==Ut||Lt.morphTargets!==Ct||Lt.morphNormals!==Wt||Lt.morphColors!==Zt||Lt.toneMapping!==de||Lt.morphTargetsCount!==te)&&(jt=!0):(jt=!0,Lt.__version=j.version);let ke=Lt.currentProgram;jt===!0&&(ke=_s(j,G,B));let oi=!1,Fe=!1,Wi=!1;const ae=ke.getUniforms(),We=Lt.uniforms;if(Rt.useProgram(ke.program)&&(oi=!0,Fe=!0,Wi=!0),j.id!==y&&(y=j.id,Fe=!0),oi||v!==S){Rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ae.setValue(U,"projectionMatrix",S.projectionMatrix),ae.setValue(U,"viewMatrix",S.matrixWorldInverse);const Ie=ae.map.cameraPosition;Ie!==void 0&&Ie.setValue(U,bt.setFromMatrixPosition(S.matrixWorld)),Yt.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ae.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Fe=!0,Wi=!0)}if(B.isSkinnedMesh){ae.setOptional(U,B,"bindMatrix"),ae.setOptional(U,B,"bindMatrixInverse");const we=B.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ae.setValue(U,"boneTexture",we.boneTexture,Vt))}B.isBatchedMesh&&(ae.setOptional(U,B,"batchingTexture"),ae.setValue(U,"batchingTexture",B._matricesTexture,Vt),ae.setOptional(U,B,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",B._indirectTexture,Vt),ae.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",B._colorsTexture,Vt));const Xe=X.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&it.update(B,X,ke),(Fe||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,ae.setValue(U,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(We.envMap.value=mt,We.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(We.envMapIntensity.value=G.environmentIntensity),Fe&&(ae.setValue(U,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&sh(We,Wi),nt&&j.fog===!0&&$.refreshFogUniforms(We,nt),$.refreshMaterialUniforms(We,j,H,W,p.state.transmissionRenderTarget[S.id]),or.upload(U,Ua(Lt),We,Vt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(or.upload(U,Ua(Lt),We,Vt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ae.setValue(U,"center",B.center),ae.setValue(U,"modelViewMatrix",B.modelViewMatrix),ae.setValue(U,"normalMatrix",B.normalMatrix),ae.setValue(U,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const we=j.uniformsGroups;for(let Ie=0,Mr=we.length;Ie<Mr;Ie++){const Gn=we[Ie];Ft.update(Gn,ke),Ft.bind(Gn,ke)}}return ke}function sh(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function rh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,G,X){const j=vt.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),vt.get(S.texture).__webglTexture=G,vt.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:X,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){const X=vt.get(S);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0};const oh=U.createFramebuffer();this.setRenderTarget=function(S,G=0,X=0){R=S,T=G,P=X;let j=!0,B=null,nt=!1,ut=!1;if(S){const mt=vt.get(S);if(mt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(S);else if(mt.__hasExternalTextures)Vt.rebindTextures(S,vt.get(S.texture).__webglTexture,vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ct=S.depthTexture;if(mt.__boundDepthTexture!==Ct){if(Ct!==null&&vt.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(S)}}const Dt=S.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ut=!0);const Ut=vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[G])?B=Ut[G][X]:B=Ut[G],nt=!0):S.samples>0&&Vt.useMultisampledRTT(S)===!1?B=vt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?B=Ut[X]:B=Ut,w.copy(S.viewport),F.copy(S.scissor),O=S.scissorTest}else w.copy(pt).multiplyScalar(H).floor(),F.copy(J).multiplyScalar(H).floor(),O=lt;if(X!==0&&(B=oh),Rt.bindFramebuffer(U.FRAMEBUFFER,B)&&j&&Rt.drawBuffers(S,B),Rt.viewport(w),Rt.scissor(F),Rt.setScissorTest(O),nt){const mt=vt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,mt.__webglTexture,X)}else if(ut){const mt=G;for(let Dt=0;Dt<S.textures.length;Dt++){const Ut=vt.get(S.textures[Dt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,X,mt)}}else if(S!==null&&X!==0){const mt=vt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(S,G,X,j,B,nt,ut,xt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt){Rt.bindFramebuffer(U.FRAMEBUFFER,mt);try{const Dt=S.textures[xt],Ut=Dt.format,Ct=Dt.type;if(!Yt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-j&&X>=0&&X<=S.height-B&&(S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt),U.readPixels(G,X,j,B,wt.convert(Ut),wt.convert(Ct),nt))}finally{const Dt=R!==null?vt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,G,X,j,B,nt,ut,xt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ut!==void 0&&(mt=mt[ut]),mt)if(G>=0&&G<=S.width-j&&X>=0&&X<=S.height-B){Rt.bindFramebuffer(U.FRAMEBUFFER,mt);const Dt=S.textures[xt],Ut=Dt.format,Ct=Dt.type;if(!Yt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.bufferData(U.PIXEL_PACK_BUFFER,nt.byteLength,U.STREAM_READ),S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+xt),U.readPixels(G,X,j,B,wt.convert(Ut),wt.convert(Ct),0);const Zt=R!==null?vt.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Zt);const de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await dd(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,nt),U.deleteBuffer(Wt),U.deleteSync(de),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,X=0){const j=Math.pow(2,-X),B=Math.floor(S.image.width*j),nt=Math.floor(S.image.height*j),ut=G!==null?G.x:0,xt=G!==null?G.y:0;Vt.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,ut,xt,B,nt),Rt.unbindTexture()};const ah=U.createFramebuffer(),ch=U.createFramebuffer();this.copyTextureToTexture=function(S,G,X=null,j=null,B=0,nt=null){nt===null&&(B!==0?(Ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=B,B=0):nt=0);let ut,xt,mt,Dt,Ut,Ct,Wt,Zt,de;const ie=S.isCompressedTexture?S.mipmaps[nt]:S.image;if(X!==null)ut=X.max.x-X.min.x,xt=X.max.y-X.min.y,mt=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,Ut=X.min.y,Ct=X.isBox3?X.min.z:0;else{const Xe=Math.pow(2,-B);ut=Math.floor(ie.width*Xe),xt=Math.floor(ie.height*Xe),S.isDataArrayTexture?mt=ie.depth:S.isData3DTexture?mt=Math.floor(ie.depth*Xe):mt=1,Dt=0,Ut=0,Ct=0}j!==null?(Wt=j.x,Zt=j.y,de=j.z):(Wt=0,Zt=0,de=0);const te=wt.convert(G.format),Lt=wt.convert(G.type);let oe;G.isData3DTexture?(Vt.setTexture3D(G,0),oe=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Vt.setTexture2DArray(G,0),oe=U.TEXTURE_2D_ARRAY):(Vt.setTexture2D(G,0),oe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const jt=U.getParameter(U.UNPACK_ROW_LENGTH),ke=U.getParameter(U.UNPACK_IMAGE_HEIGHT),oi=U.getParameter(U.UNPACK_SKIP_PIXELS),Fe=U.getParameter(U.UNPACK_SKIP_ROWS),Wi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);const ae=S.isDataArrayTexture||S.isData3DTexture,We=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){const Xe=vt.get(S),we=vt.get(G),Ie=vt.get(Xe.__renderTarget),Mr=vt.get(we.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Mr.__webglFramebuffer);for(let Gn=0;Gn<mt;Gn++)ae&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.get(S).__webglTexture,B,Ct+Gn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vt.get(G).__webglTexture,nt,de+Gn)),U.blitFramebuffer(Dt,Ut,ut,xt,Wt,Zt,ut,xt,U.DEPTH_BUFFER_BIT,U.NEAREST);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||vt.has(S)){const Xe=vt.get(S),we=vt.get(G);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,ah),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ch);for(let Ie=0;Ie<mt;Ie++)ae?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.__webglTexture,B,Ct+Ie):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xe.__webglTexture,B),We?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.__webglTexture,nt,de+Ie):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,nt),B!==0?U.blitFramebuffer(Dt,Ut,ut,xt,Wt,Zt,ut,xt,U.COLOR_BUFFER_BIT,U.NEAREST):We?U.copyTexSubImage3D(oe,nt,Wt,Zt,de+Ie,Dt,Ut,ut,xt):U.copyTexSubImage2D(oe,nt,Wt,Zt,Dt,Ut,ut,xt);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else We?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(oe,nt,Wt,Zt,de,ut,xt,mt,te,Lt,ie.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(oe,nt,Wt,Zt,de,ut,xt,mt,te,ie.data):U.texSubImage3D(oe,nt,Wt,Zt,de,ut,xt,mt,te,Lt,ie):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,nt,Wt,Zt,ut,xt,te,Lt,ie.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,nt,Wt,Zt,ie.width,ie.height,te,ie.data):U.texSubImage2D(U.TEXTURE_2D,nt,Wt,Zt,ut,xt,te,Lt,ie);U.pixelStorei(U.UNPACK_ROW_LENGTH,jt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ke),U.pixelStorei(U.UNPACK_SKIP_PIXELS,oi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wi),nt===0&&G.generateMipmaps&&U.generateMipmap(oe),Rt.unbindTexture()},this.copyTextureToTexture3D=function(S,G,X=null,j=null,B=0){return Ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,G,X,j,B)},this.initRenderTarget=function(S){vt.get(S).__webglFramebuffer===void 0&&Vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Vt.setTextureCube(S,0):S.isData3DTexture?Vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Vt.setTexture2DArray(S,0):Vt.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){T=0,P=0,R=null,Rt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const on=[-18,-6,6,18],$o={x:0,z:-23},$l={x:0,z:23.6},Li=5,Ql=3,th=()=>[-1,1].flatMap(n=>on.map(t=>({x:n*10.35,z:t}))),Ke=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function Oe(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ug(n,t){const e=[...n];for(let i=e.length-1;i>0;i--){const s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}function fg(n,t,e,i=-1){const s=Oe(1301+n*31+t*71);return{seals:ug(th().map((r,o)=>o),s).slice(0,Li),ghosts:i>=0?[i]:Array.from({length:3},(r,o)=>(n*9+(t-1)*3+o)%e)}}function pg(n,t,e,i){const s=n-Math.max(i.minX,Math.min(n,i.maxX)),r=t-Math.max(i.minZ,Math.min(t,i.maxZ));return s*s+r*r<e*e}function mg(n,t,e){let i=0,s=1;for(const[r,o,a,l]of[[n.x,t.x,e.minX,e.maxX],[n.z,t.z,e.minZ,e.maxZ]]){const c=o-r;if(Math.abs(c)<1e-8){if(r<a||r>l)return!1}else{let h=(a-r)/c,d=(l-r)/c;if(h>d&&([h,d]=[d,h]),i=Math.max(i,h),s=Math.min(s,d),i>s)return!1}}return!0}function gg(){const n=[],t=[],e=r=>(n.push(r),t.push([]),n.length-1),i=(r,o)=>{t[r].push(o),t[o].push(r)};let s=e($o);for(const r of on){const o=e({x:0,z:r});i(s,o),s=o;for(const a of[-1,1]){const l=e({x:a*3.6,z:r});i(o,l);const c=e({x:a*7.2,z:r});i(l,c);const h=e({x:a*10.2,z:r});i(c,h)}}return i(s,e($l)),{nodes:n,links:t}}function _g(n,t,e,i){if(i(n,t))return t;const s=d=>{let f=-1,u=1/0;return e.nodes.forEach((m,_)=>{const g=Ke(d,m);g<u&&i(d,m)&&(u=g,f=_)}),f},r=s(n),o=s(t);if(r<0||o<0)return n;const a=e.nodes.map(()=>1/0),l=e.nodes.map(()=>-1),c=new Set;a[r]=0;for(let d=0;d<e.nodes.length;d++){let f=-1;for(let u=0;u<a.length;u++)!c.has(u)&&(f<0||a[u]<a[f])&&(f=u);if(f<0||!Number.isFinite(a[f])||f===o)break;c.add(f);for(const u of e.links[f]){const m=a[f]+Ke(e.nodes[f],e.nodes[u]);m<a[u]&&(a[u]=m,l[u]=f)}}if(r===o)return e.nodes[r];let h=o;for(;l[h]>=0&&l[h]!==r;)h=l[h];return l[h]<0?e.nodes[r]:e.nodes[h]}function Mn(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new ms(i);return s.colorSpace=ge,s.anisotropy=4,s}function vg(n){const t=["NỘI QUY THƯ VIỆN","AN TOÀN ĐIỆN","LỊCH TRỰC TẦNG","SƠ ĐỒ THOÁT HIỂM"],e=["#38554c","#70413a","#3e5260","#796242"];return Mn(256,384,(i,s,r)=>{i.fillStyle="#b7a98a",i.fillRect(0,0,s,r),i.fillStyle=e[n],i.fillRect(12,12,s-24,74),i.fillStyle="#e5d6b2",i.font="bold 15px Georgia",i.textAlign="center",i.fillText("TRƯỜNG • KHU A",s/2,35),i.font="bold 16px Arial",i.fillText(t[n],s/2,62,228),i.strokeStyle=e[n],i.lineWidth=3,i.strokeRect(15,96,s-30,229),n===3?(i.lineWidth=8,i.strokeRect(45,123,165,115),i.clearRect(65,149,52,36),i.fillStyle="#b7a98a",i.fillRect(65,149,52,36),i.strokeStyle="#426354",i.lineWidth=5,i.beginPath(),i.moveTo(84,167),i.lineTo(145,167),i.lineTo(145,218),i.stroke(),i.fillStyle="#426354",i.beginPath(),i.moveTo(134,209),i.lineTo(156,209),i.lineTo(145,228),i.fill()):(i.fillStyle=e[n],i.beginPath(),i.arc(128,165,42,0,Math.PI*2),i.fill(),i.strokeStyle="#d8c9a6",i.lineWidth=4,n===0&&(i.strokeRect(104,141,48,48),i.beginPath(),i.moveTo(128,142),i.lineTo(128,189),i.stroke()),n===1&&(i.beginPath(),i.moveTo(133,133),i.lineTo(112,169),i.lineTo(130,169),i.lineTo(121,198),i.lineTo(147,158),i.lineTo(129,158),i.stroke()),n===2&&(i.beginPath(),i.arc(128,165,26,0,Math.PI*2),i.moveTo(128,145),i.lineTo(128,165),i.lineTo(143,173),i.stroke())),i.fillStyle="#554c3c",i.textAlign="left";for(let a=0;a<6;a++)i.fillRect(31,257+a*10,9,3),i.globalAlpha=.65,i.fillRect(48,257+a*10,145-(a*29+n*13)%45,3),i.globalAlpha=1;i.font="11px Arial",i.textAlign="center",i.fillText("THÔNG BÁO  /  0"+(n+1),128,351);const o=Oe(211+n);for(let a=0;a<4800;a++)i.fillStyle=o()>.5?"rgba(50,39,27,.06)":"rgba(255,239,204,.10)",i.fillRect(o()*s,o()*r,1+o()*2,1)})}function xg(){return Mn(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,63);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)})}function Mg(){return Mn(256,256,n=>{const t=Oe(1224);for(let e=0;e<100;e++){const i=40+t()*176,s=40+t()*176,r=5+t()*27,o=n.createRadialGradient(i,s,0,i,s,r);o.addColorStop(0,"rgba(40,34,26,.12)"),o.addColorStop(1,"rgba(40,34,26,0)"),n.fillStyle=o,n.fillRect(i-r,s-r,r*2,r*2)}n.strokeStyle="rgba(36,30,24,.18)",n.lineWidth=1;for(let e=0;e<60;e++){const i=40+t()*176,s=40+t()*176;n.beginPath(),n.moveTo(i,s),n.lineTo(i+5+t()*16,s+1+t()*5),n.stroke()}})}function yg(){return Mn(256,256,n=>{const t=Oe(92);function e(i,s,r,o,a){n.beginPath(),n.moveTo(i,s);for(let l=0;l<5;l++)r+=(t()-.5)*.7,i+=Math.cos(r)*o/5,s+=Math.sin(r)*o/5,n.lineTo(i,s),a>0&&l===2&&(n.stroke(),e(i,s,r+(t()>.5?1:-1)*.8,o*.45,a-1),n.beginPath(),n.moveTo(i,s));n.stroke()}n.lineWidth=1.5,n.strokeStyle="rgba(52,43,35,.66)",e(120,12,1.5,210,3)})}function bg(){const n=Mn(128,256,(t,e,i)=>{t.fillStyle="#eee9df",t.fillRect(0,0,e,i);const s=Oe(77);for(let r=0;r<180;r++){const o=s()*e;t.strokeStyle="rgba(72,55,38,"+(.025+s()*.09)+")",t.lineWidth=.5+s(),t.beginPath(),t.moveTo(o,0),t.bezierCurveTo(o-9+s()*18,i*.35,o-8+s()*16,i*.7,o,i),t.stroke()}});return n.wrapS=n.wrapT=bn,n}function Eg(n){const t=n.block.bind(n),e=n.group,i=L=>(n.resources.push(L),L),s=(L,k,W,H)=>{const Q=new re(L,k);return Q.position.set(...W),Q.rotation.set(...H),e.add(Q),Q},r=i(bg());for(const L of["wood","dark"])n.mats[L].map=r,n.mats[L].bumpMap=r,n.mats[L].bumpScale=.018;n.mats.metal.roughness=.48,n.mats.glass.roughness=.18;const o=Array.from({length:4},(L,k)=>i(new Le({map:i(vg(k)),roughness:.94,side:pe}))),a=i(new Ue(.78,.91)),l=i(new Ue(.75,.72)),c=i(new $n({map:i(yg()),transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:pe})),h=i(new Ue(1,1)),d=i(new Le({map:i(Mg()),transparent:!0,opacity:.82,roughness:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,side:pe})),f=Oe(833+n.floor);for(const L of[-1,1]){t(L*2.52,3.5,0,.055,.055,48,"metal",!1,!1),t(L*2.41,3.52,0,.032,.032,48,"dark",!1,!1);for(let k=-23;k<=23;k+=2)t(L*2.49,3.53,k,.24,.07,.07,"trim",!1,!1),t(L*2.86,.13,k,.06,.1,.075,"trim",!1,!1);for(let k=-23;k<=23;k+=1)on.some(H=>Math.abs(k-H)<1.45)||(t(L*2.905,.49,k,.04,.78,.025,"trim",!1,!1),t(L*2.89,.16,k,.07,.07,.96,"dark",!1,!1));on.forEach((k,W)=>{s(a,o[(W+n.floor+(L>0?1:0))%4],[L*2.765,1.88,k+3.5],[0,L>0?-Math.PI/2:Math.PI/2,0]),s(l,c,[L*2.935,2.98,k-2.12],[0,L>0?-Math.PI/2:Math.PI/2,0]),s(h,d,[L*(1.2+f()*.9),.012,k+1.8],[-Math.PI/2,0,f()*Math.PI]).scale.set(1.1,2.2,1)})}for(let L=-22;L<=22;L+=4){t(0,3.62,L+1.72,5.85,.1,.11,"panel",!1,!1),t(0,3.42,L,.83,.025,.055,"metal",!1,!1);for(const k of[-.52,.52])t(k,3.44,L,.055,.04,1.31,"trim",!1,!1)}const u=i(new Le({map:i(Mn(384,96,(L,k,W)=>{L.fillStyle="#293b35",L.fillRect(0,0,k,W),L.strokeStyle="#bca578",L.lineWidth=4,L.strokeRect(5,5,k-10,W-10),L.fillStyle="#e5d4ad",L.font="bold 37px Georgia",L.textAlign="center",L.textBaseline="middle",L.fillText("KHU A  ·  TẦNG 0"+n.floor,k/2,W/2,350)})),roughness:.8,side:pe}));t(0,3.12,-15.5,2.07,.53,.12,"metal",!1,!1);for(const L of[-.77,.77])t(L,3.44,-15.5,.025,.33,.025,"metal",!1,!1);const m=i(new Ue(1.96,.45));s(m,u,[0,3.12,-15.57],[0,Math.PI,0]),s(m,u,[0,3.12,-15.43],[0,0,0]);const _=Array.from({length:3},(L,k)=>i(new Le({map:i(Mn(512,160,(W,H,Q)=>{W.fillStyle="#29483d",W.fillRect(0,0,H,Q);const ot=Oe(420+k);for(let J=0;J<3800;J++)W.fillStyle=ot()>.5?"rgba(208,218,188,.045)":"rgba(8,23,19,.07)",W.fillRect(ot()*H,ot()*Q,1+ot()*4,1+ot()*2);W.strokeStyle="#bec9a9",W.fillStyle="#c6ceb3",W.lineWidth=2,W.globalAlpha=.86,W.font="italic 24px Georgia",W.fillText(["Hình học  /  Bài 04","Vật lý  /  Bài 07","Lịch sử  /  Bài 12"][k],22,35),W.beginPath(),W.moveTo(20,44),W.lineTo(290,44),W.stroke(),W.font="italic 20px Georgia",[["a² + b² = c²","S = ½ · a · h"],["v = s / t","F = m · a"],["1945 — 1954","Ghi chú: đọc bài 12"]][k].forEach((J,lt)=>W.fillText(J,24,77+lt*33)),W.beginPath(),W.moveTo(356,125),W.lineTo(471,125),W.lineTo(403,54),W.closePath(),W.stroke(),W.font="italic 15px Georgia",W.fillText("A",397,51),W.fillText("B",343,140),W.fillText("C",471,140),W.globalAlpha=1})),roughness:.98,side:pe}))),g=i(new Ue(3.52,.96)),p=i(new Le({map:i(Mn(128,128,L=>{L.fillStyle="#53483a",L.beginPath(),L.arc(64,64,62,0,Math.PI*2),L.fill(),L.fillStyle="#d2c6a4",L.beginPath(),L.arc(64,64,55,0,Math.PI*2),L.fill(),L.strokeStyle="#39372e",L.lineWidth=3;for(let k=0;k<12;k++){const W=k*Math.PI/6;L.beginPath(),L.moveTo(64+43*Math.sin(W),64-43*Math.cos(W)),L.lineTo(64+49*Math.sin(W),64-49*Math.cos(W)),L.stroke()}L.lineWidth=4,L.beginPath(),L.moveTo(64,64),L.lineTo(42,45),L.moveTo(64,64),L.lineTo(35,78),L.stroke(),L.fillStyle="#79372e",L.beginPath(),L.arc(64,64,4,0,Math.PI*2),L.fill()})),transparent:!0,roughness:.65,side:pe})),E=i(new Ue(.56,.56));for(const L of[-1,1])on.forEach((k,W)=>{if((W+(L>0?0:2)+n.floor-1)%4<2){const Q=[0,L>0?-Math.PI/2:Math.PI/2,0];s(g,_[(W+n.floor)%3],[L*12.625,2.12,k],Q),s(E,p,[L*12.74,3.08,k+2.9],Q),t(L*12.57,1.48,k,.38,.075,3.94,"wood"),t(L*11.45,.79,k,.75,.13,1.72,"wood",!0);for(const ot of[-.27,.27])for(const pt of[-.7,.7])t(L*11.45+ot,.38,k+pt,.065,.74,.065,"metal");t(L*11.45,.88,k+.35,.37,.07,.47,"red"),t(L*11.45,.92,k+.35,.33,.025,.43,"paper")}});const M=i(Mn(256,256,(L,k,W)=>{const H=Oe(340);for(let Q=0;Q<130;Q++){const ot=H()*k,pt=H()*W,J=5+H()*28;L.strokeStyle="rgba(190,218,222,"+(.12+H()*.34)+")",L.lineWidth=.5+H()*1.2;for(const lt of[-W,0,W])L.beginPath(),L.moveTo(ot,pt+lt),L.lineTo(ot-2,pt+J+lt),L.stroke()}for(let Q=0;Q<55;Q++){const ot=H()*k,pt=H()*W,J=.8+H()*2;L.fillStyle="rgba(197,219,225,.24)",L.beginPath(),L.ellipse(ot,pt,J*.65,J,0,0,Math.PI*2),L.fill()}}));M.wrapS=M.wrapT=bn,n.rainMap=M;const x=i(new Ue(2.18,1.82)),A=i(new $n({map:M,transparent:!0,opacity:.48,depthWrite:!1,side:pe})),T=new Ll(x,A,on.length*2*3),P=new le;let R=0;for(const L of[-1,1])for(const k of on)for(let W=-1;W<=1;W++)P.position.set(L*12.852,2.22,k+W*2.65),P.rotation.set(0,L>0?-Math.PI/2:Math.PI/2,0),P.updateMatrix(),T.setMatrixAt(R++,P.matrix);T.instanceMatrix.needsUpdate=!0,e.add(T);const y=i(xg()),v=i(new Ue(2.8,2.6)),w=i(new $n({map:y,color:10671065,transparent:!0,opacity:.13,blending:oo,depthWrite:!1,side:pe}));for(let L=-22;L<=22;L+=4)s(v,w,[0,3.46,L],[Math.PI/2,0,0]);const F=i(new he),O=[];for(let L=0;L<340;L++)O.push((f()-.5)*5.1,.3+f()*3.1,(f()-.5)*47);F.setAttribute("position",new Bt(O,3));const z=i(new wi({color:13031893,map:y,size:.018,transparent:!0,opacity:.35,depthWrite:!1,sizeAttenuation:!0}));n.dust=new sr(F,z),e.add(n.dust)}function Sg(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=Oe(43);t.fillStyle="#707a76",t.fillRect(0,0,128,128);for(let s=0;s<4200;s++){const r=85+Math.floor(e()*43);t.fillStyle="rgba("+r+","+(r+5)+","+r+",.35)",t.fillRect(e()*128,e()*128,1+e()*3,1+e()*3)}t.fillStyle="#384743",t.fillRect(0,0,128,3),t.fillRect(0,0,3,128),t.fillStyle="#89908a",t.fillRect(3,3,122,1),t.fillRect(3,3,1,122);const i=new ms(n);return i.colorSpace=ge,i.wrapS=i.wrapT=bn,i.repeat.set(26,52),i.anisotropy=4,i}function wg(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=Oe(971);t.fillStyle="#e2dfd4",t.fillRect(0,0,256,256);for(let s=0;s<150;s++){const r=e()*256,o=e()*256,a=5+e()*32,l=t.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(77,69,53,.055)"),l.addColorStop(1,"rgba(77,69,53,0)"),t.fillStyle=l,t.fillRect(r-a,o-a,2*a,2*a)}for(let s=0;s<8500;s++)t.fillStyle=e()>.5?"rgba(60,54,45,.045)":"rgba(255,255,238,.10)",t.fillRect(e()*256,e()*256,1,1+e()*2);const i=new ms(n);return i.colorSpace=ge,i.wrapS=i.wrapT=bn,i.repeat.set(2,1),i}function Tg(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=Oe(122),i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"#142837"),i.addColorStop(1,"#526578"),t.fillStyle=i,t.fillRect(0,0,256,128),t.fillStyle="#a5b0a9",t.beginPath(),t.arc(180,29,12,0,Math.PI*2),t.fill();for(let r=0;r<15;r++){const o=r*19-5,a=16+e()*49;t.fillStyle=r%2?"#273944":"#22343e",t.fillRect(o,128-a,17,a),t.fillStyle="rgba(170,159,119,.5)";for(let l=0;l<4;l++)e()>.5&&t.fillRect(o+3,132-a+l*8,2,3)}const s=new ms(n);return s.colorSpace=ge,s}function Jc(n){const t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#263630",e.fillRect(0,0,256,96),e.strokeStyle="#9a8662",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle="#eee0bc",e.font="bold 38px Georgia",e.textAlign="center",e.textBaseline="middle",e.fillText(n,128,49);const i=new ms(t);return i.colorSpace=ge,i}class Zc{constructor(t,e){this.group=new ye,t.add(this.group),this.floor=e,this.solids=[],this.batches={},this.nav=gg(),this.spots=th(),this.rng=Oe(400+e),this.resources=[],this.flickers=[];const i={wall:10656387,panel:4215629,wood:7624001,dark:4470060,metal:4740950,board:3164992,glass:2309196,trim:9140314,paper:12431508,warm:15980706,cold:13034719,red:10699575,ink:2239532};this.mats={};for(const[d,f]of Object.entries(i)){const u={warm:12684109,cold:7513761,red:4396816,glass:1057586}[d];this.mats[d]=new Le({color:f,roughness:d==="glass"?.27:.83,metalness:d==="metal"?.45:.05,emissive:u||0,emissiveIntensity:u?.85:0}),this.resources.push(this.mats[d])}const s=wg(),r=Tg();e===2&&this.mats.panel.color.set(3492688),e===3&&this.mats.panel.color.set(5325887),this.mats.wall.map=s,this.mats.glass.map=r,this.mats.glass.color.set(16777215),this.resources.push(s,r);const o=Sg();this.resources.push(o);const a=new Le({map:o,roughness:.38,color:11976887,bumpMap:o,bumpScale:.022});this.resources.push(a);const l=new ri(1,1,1);this.resources.push(l),this.box=l;const c=new re(l,a);c.position.y=-.12,c.scale.set(26.4,.24,52.4),c.receiveShadow=!0,this.group.add(c),this.shell(),this.rooms(),Eg(this),this.flush();const h=this.nav;this.next=(d,f)=>_g(d,f,h,(u,m)=>this.visible(u,m))}block(t,e,i,s,r,o,a,l=!1,c=!0){const h=a+"_"+c;(this.batches[h]??=[]).push([t,e,i,s,r,o]),l&&e-r/2<1.7&&e+r/2>.1&&this.solids.push({minX:t-s/2,maxX:t+s/2,minZ:i-o/2,maxZ:i+o/2})}flush(){const t=new le;for(const[e,i]of Object.entries(this.batches)){const[s,r]=e.split("_"),o=new Ll(this.box,this.mats[s],i.length);i.forEach(([a,l,c,h,d,f],u)=>{t.position.set(a,l,c),t.scale.set(h,d,f),t.updateMatrix(),o.setMatrixAt(u,t.matrix)}),o.castShadow=r==="true",o.receiveShadow=!0,o.instanceMatrix.needsUpdate=!0,this.group.add(o)}}sign(t,e,i,s,r){const o=Jc(t),a=new Ue(1.35,.5),l=new $n({map:o,side:pe});this.resources.push(o,a,l);const c=new re(a,l);c.position.set(e,i,s),c.rotation.y=r>0?-Math.PI/2:Math.PI/2,this.group.add(c)}point(t,e,i,s,r,o){const a=new rr(s,r,o,2);return a.position.set(t,e,i),this.group.add(a),a}shell(){const t=this.block.bind(this);t(0,3.72,0,26.4,.18,52.4,"wall",!1,!1),t(0,1.8,-26,6.4,3.6,.25,"wall",!0),t(0,1.8,26,6.4,3.6,.25,"wall",!0),t(0,1.5,25.82,2.8,3,.12,"dark");for(const o of[-1.48,1.48])t(o,1.55,25.72,.17,3.1,.2,"trim");t(0,3.08,25.72,3.1,.19,.2,"trim");for(let o=-5;o<=5;o++)t(o*.23,1.5,25.68,.035,2.8,.06,"metal");t(0,3.36,25.61,1.15,.2,.1,"red");const e=Jc("EXIT"),i=new Ue(1.12,.4),s=new $n({map:e,side:pe});this.resources.push(e,i,s);const r=new re(i,s);r.position.set(0,3.13,25.59),r.rotation.y=Math.PI,this.group.add(r);for(const o of[-1,1]){t(o*13.1,1.8,0,.22,3.6,48.3,"wall",!0),t(o*12.95,.5,0,.08,1,48,"panel"),t(o*12.89,1.02,0,.08,.08,48,"trim"),t(o*3.05,1.8,-25,.2,3.6,2,"wall",!0),t(o*3.05,1.8,25,.2,3.6,2,"wall",!0),on.forEach((a,l)=>{t(o*3.05,1.8,a-3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,1.8,a+3.65,.2,3.6,4.7,"wall",!0),t(o*3.05,3.18,a,.2,.84,2.6,"wall",!0);for(const c of[-1.28,1.28])t(o*2.94,1.39,a+c,.18,2.78,.12,"wood");t(o*2.94,2.76,a,.18,.16,2.7,"wood");for(const c of[-1,1])t(o*2.92,.48,a+c*3.65,.08,.96,4.65,"panel"),t(o*2.87,1,a+c*3.65,.09,.07,4.65,"trim");this.sign("P "+(this.floor*100+l*2+(o>0?1:2)),o*2.79,3.14,a,o);for(let c=-1;c<=1;c++){const h=a+c*2.65;t(o*12.95,2.22,h,.08,2.07,2.42,"dark"),t(o*12.89,2.22,h,.06,1.86,2.22,"glass"),t(o*12.83,2.22,h,.07,.055,2.25,"trim"),t(o*12.83,2.22,h,.07,1.88,.055,"trim"),t(o*12.8,1.18,h,.38,.1,2.48,"wood")}t(o*4.1,1.34,a+1.13,1.9,2.67,.085,"wood"),t(o*4.1,1.58,a+1.07,1.48,1.78,.035,"panel"),t(o*4.76,1.13,a+1.02,.12,.08,.12,"trim"),t(o*2.7,1.18,a-3.75,.42,2.36,2.55,"metal",!0);for(let c=0;c<3;c++){const h=a-4.59+c*.84;t(o*2.46,1.18,h,.07,2.2,.79,"panel");for(let d=0;d<3;d++)t(o*2.41,1.87-d*.11,h,.028,.035,.49,"ink");t(o*2.39,1.08,h+.22,.08,.16,.045,"trim")}t(o*2.91,1.88,a+3.5,.09,1.03,.93,"dark"),t(o*2.85,1.88,a+3.5,.04,.94,.85,"trim");for(let c=0;c<3;c++)t(o*2.81,1.9+c%2*.13,a+3.1+c*.37,.025,.53,.27,"paper")});for(const a of[-24,-12,0,12,24]){t(o*8.05,1.8,a,10.1,3.6,.18,"wall",!0);for(const l of[-1,1])t(o*8.05,.48,a+l*.11,10,.96,.06,"panel")}}for(let o=-22;o<=22;o+=4){if(t(0,3.57,o,1.25,.12,1.55,"metal"),t(0,3.49,o,.95,.055,1.3,(o+22)%12===0?"warm":"cold"),(o+22)%12===0){const a=this.point(0,3.24,o,(o+22)%24===0?16762501:10145238,15,8.5);(o+22)%16===0&&this.flickers.push({light:a,base:15,phase:o})}for(const a of[-2.68,2.68])t(a,.006,o,.065,.012,3.85,"trim",!1,!1)}for(let o=0;o<45;o++)t(this.rng()*4.7-2.35,.007,this.rng()*48-24,.018,.008,.05+this.rng()*.25,"panel",!1,!1)}desk(t,e){const i=this.block.bind(this);i(t,.77,e,1.05,.13,.66,"wood",!0);for(const s of[-1,1])for(const r of[-1,1])i(t+s*.4,.38,e+r*.23,.07,.72,.07,"metal");i(t,.44,e+.6,.56,.1,.51,"wood",!0),i(t,.76,e+.82,.56,.55,.09,"wood");for(const s of[-1,1])i(t+s*.2,.23,e+.6,.065,.43,.39,"metal");this.rng()>.57&&i(t+.12,.85,e,.3,.025,.39,"paper")}shelf(t,e){const i=this.block.bind(this),s=Math.sign(t);i(t,1.2,e,.52,2.4,1.65,"dark",!0);for(let r=0;r<4;r++){i(t,.25+r*.55,e,.65,.075,1.72,"wood");for(let o=0;o<6;o++)i(t-s*.29,.48+r*.55,e-.65+o*.25,.16,.25+this.rng()*.17,.18,o%3===0?"red":"panel")}}rooms(){const t=this.block.bind(this);for(const e of[-1,1])on.forEach((i,s)=>{const r=(s+(e>0?0:2)+this.floor-1)%4;if(r<2){t(e*12.78,2.12,i,.12,1.25,3.9,"wood"),t(e*12.69,2.12,i,.06,1.06,3.65,"board");for(let o=0;o<2;o++)t(e*12.64,2.2-o*.22,i-.7,.015,.025,1.25-o*.35,"paper");for(let o=0;o<2;o++)for(const a of[-1,1])this.desk(e*(6.4+o*2.75),i+a*3.15)}else if(r===2){for(let o=-2;o<=2;o++)o!==0&&this.shelf(e*8,i+o*1.75);this.shelf(e*11.6,i+3.5)}else for(const o of[-1,1]){const a=i+o*3.4;t(e*8.5,.91,a,3.4,.13,.91,"wood",!0);for(const l of[-1.4,1.4])for(const c of[-.32,.32])t(e*8.5+l,.44,a+c,.075,.85,.075,"metal");t(e*10.9,.65,a,1.05,1.3,1.35,"panel",!0),t(e*10.9,1.34,a,1.14,.1,1.43,"dark"),t(e*10.34,.89,a,.08,.08,.37,"trim");for(let l=0;l<3;l++)t(e*(7.4+l*.51),1.04,a,.38,.1,.46,l===1?"red":"panel"),t(e*(7.4+l*.51),1.1,a,.34,.025,.42,"paper")}s===1&&this.point(e*8,3.3,i,11389379,10,8)})}tick(t){this.rainMap&&(this.rainMap.offset.y=t*.025%1),this.dust&&(this.dust.position.x=Math.sin(t*.12)*.06,this.dust.position.y=Math.sin(t*.18)*.035);for(const e of this.flickers){const i=Math.sin(t*2.1+e.phase)*.025+Math.sin(t*7.3+e.phase)*.012;e.light.intensity=e.base*(1+i)}}visible(t,e){return!this.solids.some(i=>mg(t,e,i))}canMove(t,e,i=.28){return!this.solids.some(s=>pg(t,e,i,s))}dispose(t){t.remove(this.group);for(const e of this.resources)e.dispose();this.group.traverse(e=>{e.isInstancedMesh&&e.dispose()})}}const Ag="modulepreload",Rg=function(n,t){return new URL(n,t).href},$c={},I=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=c(e.map(h=>{if(h=Rg(h,i),h in $c)return;$c[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(i)for(let m=o.length-1;m>=0;m--){const _=o[m];if(_.href===h&&(!d||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=d?"stylesheet":Ag,d||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),d)return new Promise((m,_)=>{u.addEventListener("load",m),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};function eh(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new he;let c=0;for(let h=0;h<n.length;++h){const d=n[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<n.length;++f){const u=n[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(const h in r){const d=Qc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);const m=Qc(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Qc(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new De(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const _=h.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Qi=new D;function qe(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Qi.copy(t),Qi[i]=0,Qi.normalize();const c=.5*o/(o+a),h=1-Qi.angleTo(n)/l;return Math.sign(Qi[e])===1?h*c:a/(o+a)+c+c*(1-h)}class fr extends ri{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,m=d.length/6,_=new D,g=.5/o;for(let p=0,E=0;p<d.length;p+=3,E+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[E+0]=qe(_,c,"z","y",r,i),u[E+1]=1-qe(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[E+0]=1-qe(_,c,"z","y",r,i),u[E+1]=1-qe(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[E+0]=1-qe(_,c,"x","z",r,t),u[E+1]=qe(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[E+0]=1-qe(_,c,"x","z",r,t),u[E+1]=1-qe(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[E+0]=1-qe(_,c,"x","y",r,t),u[E+1]=1-qe(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[E+0]=qe(_,c,"x","y",r,t),u[E+1]=1-qe(_,c,"y","x",r,e);break}}static fromJSON(t){return new fr(t.width,t.height,t.depth,t.segments,t.radius)}}const Nn=[{id:"student",name:"Học sinh trực đêm",description:"Áo khoác xanh, sơ mi sáng và ba lô của ca trực.",cloth:3426912,trim:10244425,hair:2629669,skin:13675155,hairLength:1},{id:"autumn",name:"Đồng phục mùa thu",description:"Áo len màu nâu hổ phách với khăn cổ đỏ trầm.",cloth:7754044,trim:11827779,hair:4534315,skin:12884865,hairLength:0},{id:"winter",name:"Đồng phục mùa đông",description:"Áo khoác xám lạnh với dải phản quang và túi đeo.",cloth:4937561,trim:7904667,hair:2239281,skin:13806998,hairLength:1}],no=new Map;function Cg(){const e=new Uint8Array(131072);for(let s=0;s<128;s++)for(let r=0;r<256;r++){const o=r+1.8*Math.sin(s*.045+r*.07),a=209+17*Math.sin(o*2.1)+12*Math.sin(o*.71)+7*Math.sin(o*4.7),l=(s*256+r)*4;e.set([a,a,a,255],l)}const i=new ma(e,256,128,ze);return i.wrapS=bn,i.generateMipmaps=!0,i.minFilter=ul,i.magFilter=Je,i.needsUpdate=!0,i}let io;const Di=(n,t,e)=>new D(n,t,e),Te=(n,t=.75,e={})=>new Le({color:n,roughness:t,side:pe,...e});let tn;function qs(){if(tn)return tn;const n=64,t=new Uint8Array(n*n*4);for(let e=0;e<n;e++)for(let i=0;i<n;i++){const s=(e*n+i)*4,r=238+(i%4<2==e%4<2?8:0)+(i*13+e*7)%5;t.set([r,r,r,255],s)}return tn=new ma(t,n,n,ze),tn.wrapS=tn.wrapT=bn,tn.repeat.set(5,5),tn.generateMipmaps=!0,tn.minFilter=ul,tn.magFilter=Je,tn.needsUpdate=!0,tn}function En(n,t,e){const i=new re(t,e);return i.castShadow=!0,i.receiveShadow=!0,n.add(i),i}function Ae(n,t,e,i){const s=En(n,new mr(1,24,16),i);return s.position.set(...t),s.scale.set(...e),s}function en(n,t,e,i,s=!1){const r=new ya(t.map(c=>Di(...c))),o=Math.max(8,t.length*4),a=6,l=new Sa(r,o,e,a,!1);if(s){const c=l.attributes.position;for(let h=0;h<=o;h++){const d=r.getPointAt(h/o),f=.18+.82*Math.pow(Math.sin(Math.PI*h/o),.45);for(let u=0;u<=a;u++){const m=h*(a+1)+u,_=Di(c.getX(m),c.getY(m),c.getZ(m)).sub(d).multiplyScalar(f).add(d);c.setXYZ(m,_.x,_.y,_.z)}}l.computeVertexNormals()}return En(n,l,i)}function Qo(n,t,e,i,s){const r=[],o=[],a=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++)if(r.push(...i(c/t,h/e)),o.push(h/e,c/t),c<t&&h<e){const d=c*(e+1)+h,f=d+e+1;a.push(d,d+1,f+1,d,f+1,f)}const l=new he;return l.setIndex(a),l.setAttribute("position",new Bt(r,3)),l.setAttribute("uv",new Bt(o,2)),l.computeVertexNormals(),En(n,l,s)}function Ys(n,t,e,i=0){const s=new ya(t.map(([r,o,a])=>Di(o,r,a)));return Qo(n,24,64,(r,o)=>{const a=s.getPoint(r),l=o*Math.PI*2+Math.PI,c=i?1+i*(1-r)*Math.cos(24*l):1;return[a.x*Math.sin(l)*c,a.y,a.z*Math.cos(l)*c]},e)}function Ln(n,t,e,i,s,r){const o=Di(...t),a=Di(...e),l=a.clone().sub(o),c=En(n,new Vi(s,i,l.length(),16,1),r);return c.position.copy(o).addScaledVector(l,.5),c.quaternion.setFromUnitVectors(Di(0,1,0),l.normalize()),c}function so(n,t,e){const i=new he;return i.setAttribute("position",new Bt(t.flat(),3)),i.setIndex(t.length===4?[0,1,2,0,2,3]:[0,1,2]),i.computeVertexNormals(),En(n,i,e)}function tl(n,t,e,i,s){const r=new Fl;r.moveTo(-t,0),r.quadraticCurveTo(-t*.15,e*1.55,t,0),r.quadraticCurveTo(t*.15,-e*1.35,-t,0);const o=En(n,new Ea(r,16),i);return o.position.z=s,o}function el(n,t,e){const i=new ye;return i.name=t,i.userData.pivot=e,n.add(i),i}function Pg(n){n.updateMatrixWorld(!0);const t=new Map,e=new Set,i=new Map;n.traverse(s=>{if(!s.isMesh)return;let r=s.parent;for(;r!==n&&!r.userData.pivot;)r=r.parent;const o=r===n?"body":r.name,a=r===n?[0,0,0]:r.userData.pivot;i.set(o,a),e.add(s.geometry);let l=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();l.applyMatrix4(s.matrixWorld),l.translate(-a[0],-a[1],-a[2]),l.attributes.normal||l.computeVertexNormals(),l.attributes.uv||l.setAttribute("uv",new De(new Float32Array(l.attributes.position.count*2),2));for(const h of Object.keys(l.attributes))["position","normal","uv","color"].includes(h)||l.deleteAttribute(h);t.has(o)||t.set(o,new Map);const c=t.get(o);c.has(s.material)||c.set(s.material,[]),c.get(s.material).push(l)}),n.clear();for(const[s,r]of t){const o=s==="body"?n:new ye;o!==n&&(o.name=s,o.position.set(...i.get(s)),n.add(o));for(const[a,l]of r){const c=eh(l,!1);if(!c)throw new Error("Character geometry could not be merged");En(o,c,a);for(const h of l)h.dispose()}}for(const s of e)s.dispose();return n}function Lg(n,t,e){if(!n)return;const i=Math.sin(t)*e;for(const s of n.children)s.name.startsWith("leg")&&(s.rotation.x=(s.name.endsWith("-1")?-1:1)*i),s.name.startsWith("arm")&&(s.rotation.x=(s.name.endsWith("-1")?1:-1)*i*.82)}function Dg(n){const t=n==="hanako",e=Nn.find(v=>v.id===n)||Nn[0],i=new ye;i.name=t?"Hanako-san":e.name;const s=Te(t?13875629:e.skin,.82),r=Te(9724765),o=Te(3154473),a=Te(t?2169636:e.hair,.42),l=Te(t?3549232:4470843,.56);io??=Cg(),a.map=io,a.bumpMap=io,a.bumpScale=.002;const c=Te(t?6891311:e.cloth,.86,{map:qs()}),h=Te(t?10501184:e.trim,.69,{map:qs()}),d=Te(14604231,.9,{map:qs()}),f=Te(12171693,.87,{map:qs()}),u=Te(2499883,.38),m=Te(1514273),_=Te(10783330,.36,{metalness:.55}),g=Te(14272693),p=Te(t?7811384:5849400,.38),E=Te(16181193,.25,{emissive:7361083,emissiveIntensity:.24});for(const v of[-1,1]){const w=v*.092,F=v*.012,O=el(i,"leg"+v,[w,.91,0]);Ae(O,[w,.039,.06+F],[.078,.038,.158],m),Ae(O,[w,.074,.06+F],[.073,.055,.146],u),en(O,[[w-.051,.095,.09+F],[w,.122,.095+F],[w+.051,.095,.09+F]],.009,u),Ln(O,[w,.12,F],[w,.52,.014],.046,.066,f),Ln(O,[w,.48,.014],[w,.91,0],.065,.082,s),Ae(O,[w,.51,.014],[.066,.065,.066],s),Ln(O,[w,.45,.014],[w,.49,.014],.068,.069,d)}Ys(i,[[.69,.3,.205],[.74,.29,.2],[.88,.22,.15],[1,.17,.12]],c,.052),Ys(i,[[.96,.188,.135],[1.015,.184,.133]],h),Ys(i,[[1,.17,.12],[1.1,.172,.117],[1.26,.205,.135],[1.35,.203,.12],[1.39,.115,.086]],t?d:c),Ln(i,[0,1.36,0],[0,1.49,0],.057,.056,s);for(const v of[-1,1]){const w=[v*.188,1.32,0],F=[v*.25,1.06,.018],O=[v*.27,.87,.075],z=el(i,"arm"+v,w);Ae(z,w,[.073,.076,.075],t?d:c),Ln(z,w,F,.074,.052,t?d:c),Ae(z,F,[.051,.053,.05],t?s:c),Ln(z,F,O,.05,.032,t?s:c),t||Ln(z,[v*.268,.9,.068],O,.042,.041,h),Ae(z,[O[0],.832,.08],[.036,.064,.025],s),Ae(z,[O[0]-v*.029,.835,.095],[.013,.039,.014],s);for(let L=0;L<4;L++){const k=O[0]+v*(L-1.5)*.014;Ln(z,[k,.809,.084],[k+v*.004,.77+Math.abs(L-1)*.008,.09],.009,.006,s)}so(i,[[v*.012,1.39,.086],[v*.119,1.37,.112],[v*.069,1.26,.146]],d),en(i,[[v*.115,1.366,.115],[v*.088,1.31,.141],[v*.069,1.26,.148]],.0025,h,!0),t?(Ae(i,[v*.043,1.305,.143],[.044,.024,.015],h).rotation.z=v*.38,so(i,[[v*.006,1.3,.15],[v*.027,1.3,.151],[v*.064,1.18,.143],[v*.039,1.2,.145]],h)):(so(i,[[v*.015,1.38,.092],[v*.095,1.36,.105],[v*.064,1.23,.139]],h),en(i,[[v*.13,1.36,-.09],[v*.16,1.36,.05],[v*.15,1.19,.125],[v*.14,1.03,.075]],.018,h))}for(let v=0;v<4;v++)Ae(i,[0,1.22-v*.065,.134-v*.003],[.012,.012,.009],_);t||(En(i,new fr(.32,.43,.19,4,.065),c).position.set(0,1.17,-.185),En(i,new fr(.25,.19,.075,3,.035),h).position.set(0,1.1,-.285),en(i,[[-.13,1.22,-.28],[-.11,1.34,-.28],[0,1.38,-.27],[.11,1.34,-.28],[.13,1.22,-.28]],.006,_),en(i,[[-.1,1.17,-.325],[0,1.19,-.326],[.1,1.17,-.325]],.005,_),en(i,[[-.055,1.38,-.2],[-.048,1.43,-.21],[.048,1.43,-.21],[.055,1.38,-.2]],.012,h),Ae(i,[.085,1.15,-.33],[.013,.025,.008],_));const M=s.clone();M.vertexColors=!0;const x=Ys(i,[[1.46,.035,.056],[1.48,.075,.095],[1.52,.114,.123],[1.59,.143,.142],[1.67,.151,.145],[1.75,.141,.137],[1.81,.103,.103],[1.84,.014,.015]],M),A=x.geometry.attributes.position,T=[],P=new kt(1,.72,.65);for(let v=0;v<A.count;v++){const w=Math.abs(A.getX(v)),F=A.getY(v),O=A.getZ(v),z=Math.exp(-Math.pow((w-.086)/.046,2)-Math.pow((F-1.605)/.035,2))*Math.max(0,O/.145)*.65,L=new kt(1,1,1).lerp(P,z);T.push(L.r,L.g,L.b)}x.geometry.setAttribute("color",new Bt(T,3));for(const v of[-1,1]){Ae(i,[v*.145,1.605,0],[.022,.04,.026],s);const w=new ye;i.add(w),w.position.set(v*.062,1.665,.132),w.rotation.y=v*.28,tl(w,.043,.022,o,.007),tl(w,.038,.0165,g,.009),Ae(w,[0,0,.012],[.016,.019,.006],p),Ae(w,[0,.001,.018],[.008,.014,.004],o),Ae(w,[-.005,.009,.022],[.004,.004,.0025],E),en(i,[[v*.023,1.701,.142],[v*.058,1.713,.137],[v*.099,1.701,.116]],.0035,a,!0),en(i,[[v*.093,1.635,.116],[v*.111,1.63,.104]],.0025,r,!0)}Ae(i,[0,1.615,.14],[.014,.022,.016],s),en(i,[[-.028,1.558,.123],[0,1.553,.133],[.028,1.558,.123]],.0045,r,!0);const R=t?1:e.hairLength;function y(v,w){const F=lr.smoothstep(Math.cos(w),.13,.85),O=1.06+R*.01+(1-R)*.39+(.65-(1-R)*.39)*F+.012*Math.sin(w*7+.5),z=1.875*(1-v)+O*v,L=Math.sqrt(Math.max(.001,1-Math.pow(Math.max(0,z-1.65)/.226,2))),k=1+Math.max(0,1.52-z)*.15;return[.173*L*k*Math.sin(w),z,.164*L*Math.cos(w)-.009-Math.max(0,1.55-z)*.28]}if(Qo(i,20,72,(v,w)=>y(1-v,w*Math.PI*2+Math.PI),a),t)for(let v=0;v<9;v++){const w=(v-4)*.025,F=.005*Math.sin(v*1.9);Qo(i,12,4,(O,z)=>{const L=.015*(.3+.7*Math.sin(Math.PI*O)),k=w+(z-.5)*L*2+.008*O*O;return[k,1.795-O*(.092+F),.105+.051*O+.009*Math.sin(Math.PI*O)-k*k*2]},a)}for(let v=0;v<38;v++){const w=(v+.3)*Math.PI*2/38,F=[];for(let O=0;O<=7;O++){const z=y(.08+O*.92/7,w+.018*Math.sin(O*.5+v));z[0]*=1.012,z[2]=z[2]*1.012,F.push(z)}en(i,F,v%4===0?.0027:.0015,v%4===0?l:a,!0)}for(const v of[-1,1])for(let w=0;w<3;w++){const F=v*(.126+w*.013);en(i,[[F,1.75,.071-w*.035],[F*1.1,1.55,.08-w*.04],[F*1.12,1.28,-.025-w*.04],[F*1.03,1.08+(R?0:.34),-.055-w*.04]],.012,w===1?l:a,!0)}return Pg(i)}function Ra(n="student"){return no.has(n)||no.set(n,Dg(n)),no.get(n).clone(!0)}function Ig(n){const t=n.geometry;if(!Array.isArray(n.material)||t.groups.length<2)return;const e=t.index?t.toNonIndexed():t,i=new Map;for(const l of e.groups){const c=n.material[l.materialIndex];!c||!l.count||(i.has(c)||i.set(c,[]),i.get(c).push(l))}if(!i.size){e!==t&&e.dispose();return}const s=[...i.values()].flat().reduce((l,c)=>l+c.count,0),r=new he;for(const[l,c]of Object.entries(e.attributes)){const h=c.itemSize,d=new c.array.constructor(s*h);let f=0;for(const u of i.values())for(const m of u)d.set(c.array.subarray(m.start*h,(m.start+m.count)*h),f*h),f+=m.count;r.setAttribute(l,new De(d,h,c.normalized))}let o=0,a=0;for(const l of i.values()){const c=l.reduce((h,d)=>h+d.count,0);r.addGroup(o,c,a++),o+=c}n.geometry=r,n.material=[...i.keys()],e!==t&&e.dispose(),t.dispose()}function Ug(n,t){const e=new Sn().setFromObject(n),i=e.getSize(new D);if(i.y<.1)return;const s=i.y,r=e.min.y,o=(e.min.x+e.max.x)/2,a=e.min.z+i.z*.79,l=(e.min.z+e.max.z)/2,c=Math.min(i.x*.5,s*.29),h=(R,y,v)=>new D(R,y,v),d=(R,y,v=0,w=0)=>new Le({color:R,roughness:y,metalness:v,emissive:w,emissiveIntensity:.4,side:pe}),f=d(11050631,.85),u=d(8417629,.42,.48),m=d(2695721,.73),_=d(parseInt(t.accent,16),.71),g=d(13019006,.39,.12,7092258),p=new Map;function E(R,y,v,w,F){const O=new Jt,z=new ti;if(F&&z.setFromEuler(new He(...F)),O.compose(h(...v),z,h(...w)),R.applyMatrix4(O),R.index){const L=R.toNonIndexed();R.dispose(),R=L}for(const L of Object.keys(R.attributes))["position","normal","uv"].includes(L)||R.deleteAttribute(L);R.attributes.normal||R.computeVertexNormals(),R.attributes.uv||R.setAttribute("uv",new De(new Float32Array(R.attributes.position.count*2),2)),p.has(y)||p.set(y,[]),p.get(y).push(R)}const M=(R,y,v,w,F,O,z)=>E(new mr(1,12,8),z,[R,y,v],[w,F,O]),x=(R,y,v,w,F=v)=>{const O=h(...R),z=h(...y),L=z.clone().sub(O),k=new ti().setFromUnitVectors(h(0,1,0),L.clone().normalize()),W=new He().setFromQuaternion(k);E(new Vi(F,v,L.length(),8),w,O.addScaledVector(L,.5).toArray(),[1,1,1],[W.x,W.y,W.z])},A=R=>r+s*R,T=R=>o+c*R;if(t.kind==="screen"){for(let R=0;R<10;R++){const y=A(.49+R*.042);x([T(-.72),y,a+.008],[T(.72),y,a+.008],s*.0015,m)}for(const R of[-1,1])x([T(R*.85),A(.42),a],[T(R*.85),A(.94),a],s*.012,u);M(T(.68),A(.39),a,s*.013,s*.013,s*.009,g)}else if(t.kind==="beast")for(const R of[-1,1]){x([T(R*.48),A(.89),l+i.z*.23],[T(R*.61),A(1.02),l+i.z*.19],s*.038,f,s*.004);for(let y=0;y<3;y++)x([T(R*(.28+y*.15)),A(.045),a],[T(R*(.29+y*.15)),A(.015),a+s*.05],s*.012,f,s*.002)}else if(t.kind==="skeletal"){for(let R=0;R<5;R++)for(const y of[-1,1]){const v=A(.53+R*.042),w=c*(.46+R*.065);x([o,v,a],[o+y*w,v-s*.023,a-s*.012],s*.009,f,s*.006)}x([o,A(.51),a],[o,A(.75),a],s*.012,u)}else if(t.kind==="masked"||t.kind==="doll")for(const R of[-1,1]){for(let y=0;y<3;y++){const v=T(R*(.18+y*.14));x([v,A(.84),a],[v+s*.009,A(.855),a],s*.003,u)}M(T(R*.62),A(.78),a,s*.013,s*.013,s*.009,_)}else{for(const y of[-1,1]){x([T(y*.5),A(.73),a],[T(y*.11),A(.64),a+s*.008],s*.006,_);for(let v=0;v<3;v++)M(T(y*.34),A(.54+v*.045),a,s*.008,s*.008,s*.006,u)}if(["robed","shadow","floating","aquatic","winged"].includes(t.kind))for(let y=0;y<7;y++){const v=T((y-3)*.22),w=.3+(t.id*17+y*13)%11*.008;x([v,A(.43),l+i.z*.27],[v+s*.009,A(w),l+i.z*.26],s*.024,_,s*.002)}if(t.kind==="schoolgirl"||t.kind==="longneck"){const y=t.id%2?1:-1;x([T(y*.44),A(.89),a],[T(y*.67),A(.88),a],s*.006,u),M(T(y*.66),A(.88),a,s*.013,s*.013,s*.008,_)}}const P=new ye;P.name="Surface details";for(const[R,y]of p){const v=eh(y,!1);if(v){const w=new re(v,R);w.castShadow=!0,P.add(w)}for(const w of y)w.dispose()}n.add(P)}const Ng=/^[og]\s*(.+)?/,Og=/^mtllib /,kg=/^usemtl /,Fg=/^usemap /,nl=/\s+/,il=new D,ro=new D,sl=new D,rl=new D,Ye=new D,Ks=new kt;function Gg(){const n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){const o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);const a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},i&&i.name&&typeof i.clone=="function"){const s=i.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseNormalIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/3)*3},parseUVIndex:function(t,e){const i=parseInt(t,10);return(i>=0?i-1:i+e/2)*2},addVertex:function(t,e,i){const s=this.vertices,r=this.object.geometry.vertices;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addVertexPoint:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){const e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,i){const s=this.normals,r=this.object.geometry.normals;r.push(s[t+0],s[t+1],s[t+2]),r.push(s[e+0],s[e+1],s[e+2]),r.push(s[i+0],s[i+1],s[i+2])},addFaceNormal:function(t,e,i){const s=this.vertices,r=this.object.geometry.normals;il.fromArray(s,t),ro.fromArray(s,e),sl.fromArray(s,i),Ye.subVectors(sl,ro),rl.subVectors(il,ro),Ye.cross(rl),Ye.normalize(),r.push(Ye.x,Ye.y,Ye.z),r.push(Ye.x,Ye.y,Ye.z),r.push(Ye.x,Ye.y,Ye.z)},addColor:function(t,e,i){const s=this.colors,r=this.object.geometry.colors;s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[i]!==void 0&&r.push(s[i+0],s[i+1],s[i+2])},addUV:function(t,e,i){const s=this.uvs,r=this.object.geometry.uvs;r.push(s[t+0],s[t+1]),r.push(s[e+0],s[e+1]),r.push(s[i+0],s[i+1])},addDefaultUV:function(){const t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){const e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,i,s,r,o,a,l,c){const h=this.vertices.length;let d=this.parseVertexIndex(t,h),f=this.parseVertexIndex(e,h),u=this.parseVertexIndex(i,h);if(this.addVertex(d,f,u),this.addColor(d,f,u),a!==void 0&&a!==""){const m=this.normals.length;d=this.parseNormalIndex(a,m),f=this.parseNormalIndex(l,m),u=this.parseNormalIndex(c,m),this.addNormal(d,f,u)}else this.addFaceNormal(d,f,u);if(s!==void 0&&s!==""){const m=this.uvs.length;d=this.parseUVIndex(s,m),f=this.parseUVIndex(r,m),u=this.parseUVIndex(o,m),this.addUV(d,f,u),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";const e=this.vertices.length;for(let i=0,s=t.length;i<s;i++){const r=this.parseVertexIndex(t[i],e);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";const i=this.vertices.length,s=this.uvs.length;for(let r=0,o=t.length;r<o;r++)this.addVertexLine(this.parseVertexIndex(t[r],i));for(let r=0,o=e.length;r<o;r++)this.addUVLine(this.parseUVIndex(e[r],s))}};return n.startObject("",!1),n}class Bg extends wa{constructor(t){super(t),this.materials=null}load(t,e,i,s){const r=this,o=new Eu(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},i,s)}setMaterials(t){return this.materials=t,this}parse(t){const e=new Gg;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));const i=t.split(`
`);let s=[];for(let a=0,l=i.length;a<l;a++){const c=i[a].trimStart();if(c.length===0)continue;const h=c.charAt(0);if(h!=="#")if(h==="v"){const d=c.split(nl);switch(d[0]){case"v":e.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(Ks.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),ge),e.colors.push(Ks.r,Ks.g,Ks.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":e.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const f=c.slice(1).trim().split(nl),u=[];for(let _=0,g=f.length;_<g;_++){const p=f[_];if(p.length>0){const E=p.split("/");u.push(E)}}const m=u[0];for(let _=1,g=u.length-1;_<g;_++){const p=u[_],E=u[_+1];e.addFace(m[0],p[0],E[0],m[1],p[1],E[1],m[2],p[2],E[2])}}else if(h==="l"){const d=c.substring(1).trim().split(" ");let f=[];const u=[];if(c.indexOf("/")===-1)f=d;else for(let m=0,_=d.length;m<_;m++){const g=d[m].split("/");g[0]!==""&&f.push(g[0]),g[1]!==""&&u.push(g[1])}e.addLineGeometry(f,u)}else if(h==="p"){const f=c.slice(1).trim().split(" ");e.addPointGeometry(f)}else if((s=Ng.exec(c))!==null){const d=(" "+s[0].slice(1).trim()).slice(1);e.startObject(d)}else if(kg.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(Og.test(c))e.materialLibraries.push(c.substring(7).trim());else if(Fg.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=c.split(" "),s.length>1){const f=s[1].trim().toLowerCase();e.object.smooth=f!=="0"&&f!=="off"}else e.object.smooth=!0;const d=e.object.currentMaterial();d&&(d.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();const r=new ye;if(r.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=e.objects.length;a<l;a++){const c=e.objects[a],h=c.geometry,d=c.materials,f=h.type==="Line",u=h.type==="Points";let m=!1;if(h.vertices.length===0)continue;const _=new he;_.setAttribute("position",new Bt(h.vertices,3)),h.normals.length>0&&_.setAttribute("normal",new Bt(h.normals,3)),h.colors.length>0&&(m=!0,_.setAttribute("color",new Bt(h.colors,3))),h.hasUVIndices===!0&&_.setAttribute("uv",new Bt(h.uvs,2));const g=[];for(let E=0,M=d.length;E<M;E++){const x=d[E],A=x.name+"_"+x.smooth+"_"+m;let T=e.materials[A];if(this.materials!==null){if(T=this.materials.create(x.name),f&&T&&!(T instanceof ir)){const P=new ir;hn.prototype.copy.call(P,T),P.color.copy(T.color),T=P}else if(u&&T&&!(T instanceof wi)){const P=new wi({size:10,sizeAttenuation:!1});hn.prototype.copy.call(P,T),P.color.copy(T.color),P.map=T.map,T=P}}T===void 0&&(f?T=new ir:u?T=new wi({size:1,sizeAttenuation:!1}):T=new _u,T.name=x.name,T.flatShading=!x.smooth,T.vertexColors=m,e.materials[A]=T),g.push(T)}let p;if(g.length>1){for(let E=0,M=d.length;E<M;E++){const x=d[E];_.addGroup(x.groupStart,x.groupCount,E)}f?p=new fc(_,g):u?p=new sr(_,g):p=new re(_,g)}else f?p=new fc(_,g[0]):u?p=new sr(_,g[0]):p=new re(_,g[0]);p.name=c.name,r.add(p)}else if(e.vertices.length>0){const a=new wi({size:1,sizeAttenuation:!1}),l=new he;l.setAttribute("position",new Bt(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(l.setAttribute("color",new Bt(e.colors,3)),a.vertexColors=!0);const c=new sr(l,a);r.add(c)}return r}}const zg=JSON.parse('[{"id":1,"name":"Hanako-san","description":"Hồn ma nhà vệ sinh","kind":"schoolgirl","mode":"watch","seed":"15051158004434730482","height":0.871,"speed":1.43,"sight":10.7,"skin":"c5b5ad","cloth":"67252b","hair":"17151b","accent":"80252c","detail":5,"crown":0,"width":1.005},{"id":2,"name":"Teke-teke","description":"Nữ sinh không chân di chuyển bằng tay","kind":"crawler","mode":"crawl","seed":"6691921891162517284","height":0.935,"speed":1.79,"sight":8.6,"skin":"9a8773","cloth":"593842","hair":"1f1418","accent":"8f2948","detail":5,"crown":3,"width":0.881},{"id":3,"name":"Aka Manto","description":"Áo choàng đỏ","kind":"robed","mode":"pulse","seed":"6073082667557499750","height":1.138,"speed":1.81,"sight":6.6,"skin":"907a73","cloth":"81282b","hair":"14161f","accent":"1c296c","detail":2,"crown":4,"width":1.024},{"id":4,"name":"Kashima Reiko","description":"Hồn ma cụt chân tìm chân","kind":"crawler","mode":"crawl","seed":"11765292025636156444","height":1.101,"speed":1.4,"sight":10,"skin":"8d8377","cloth":"182f39","hair":"0b1519","accent":"4d839a","detail":7,"crown":3,"width":1.108},{"id":5,"name":"Ninomiya Kinjiro","description":"Bức tượng biết đi","kind":"statue","mode":"watch","seed":"5730721400009867202","height":0.972,"speed":1.84,"sight":7.3,"skin":"777a72","cloth":"313447","hair":"65665f","accent":"293ca2","detail":0,"crown":0,"width":0.89},{"id":6,"name":"Sadako Yamamura","description":"Ma chui ra từ TV","kind":"screen","mode":"pulse","seed":"9230099580245089870","height":1.12,"speed":1.49,"sight":9.2,"skin":"a18b7c","cloth":"375744","hair":"252e29","accent":"3f885c","detail":3,"crown":4,"width":0.997},{"id":7,"name":"Kayako Saeki","description":"Oán hồn bò cầu thang","kind":"crawler","mode":"crawl","seed":"7182786004857163649","height":1.028,"speed":1.24,"sight":8.4,"skin":"b7a687","cloth":"312226","hair":"382e31","accent":"863b52","detail":0,"crown":3,"width":1.074},{"id":8,"name":"Toshio Saeki","description":"Cậu bé ma mèo trắng","kind":"child","mode":"patrol","seed":"11334196027317717430","height":1.049,"speed":1.56,"sight":7.3,"skin":"b1a094","cloth":"232637","hair":"0c0e16","accent":"303a70","detail":1,"crown":1,"width":1.064},{"id":9,"name":"Kuchisake-onna","description":"Mỹ nhân rạch miệng","kind":"masked","mode":"pulse","seed":"2493018999969276557","height":1.084,"speed":1.91,"sight":10.3,"skin":"998580","cloth":"283d46","hair":"181c1e","accent":"34728d","detail":1,"crown":3,"width":0.863},{"id":10,"name":"Hasshaku-sama","description":"Bà cao 8 thước","kind":"tall","mode":"drift","seed":"11051917923438657878","height":0.971,"speed":1.56,"sight":10.8,"skin":"7c6f6e","cloth":"342328","hair":"1e0f14","accent":"98415b","detail":5,"crown":3,"width":1.047},{"id":11,"name":"Kisaragi","description":"Nhà ga ma ám","kind":"shadow","mode":"crawl","seed":"3452308222386374752","height":0.953,"speed":1.35,"sight":9.4,"skin":"c7be97","cloth":"603854","hair":"2b2429","accent":"aa2f87","detail":3,"crown":1,"width":1.012},{"id":12,"name":"Kune-kune","description":"Thực thể uốn éo trên đồng","kind":"floating","mode":"crawl","seed":"16635347559915907531","height":1.038,"speed":1.98,"sight":10.5,"skin":"b4a88d","cloth":"55312f","hair":"1e1b1a","accent":"ad544e","detail":5,"crown":4,"width":1.07},{"id":13,"name":"Mary-san","description":"Búp bê gọi điện","kind":"doll","mode":"crawl","seed":"8217967189001734590","height":1.032,"speed":1.32,"sight":10.6,"skin":"9e8480","cloth":"42324e","hair":"151316","accent":"8145b0","detail":3,"crown":2,"width":0.893},{"id":14,"name":"Kokkuri-san","description":"Trò chơi gọi hồn bút/đồng xu","kind":"doll","mode":"patrol","seed":"973356089685385994","height":0.922,"speed":1.44,"sight":8.3,"skin":"ae9e94","cloth":"255c56","hair":"203634","accent":"3e9d92","detail":4,"crown":3,"width":0.938},{"id":15,"name":"Daruma-san","description":"Hồn ma bồn tắm","kind":"crawler","mode":"crawl","seed":"12227474153708172660","height":1.074,"speed":1.42,"sight":6.8,"skin":"837265","cloth":"354a53","hair":"0e191d","accent":"2a7696","detail":1,"crown":3,"width":0.916},{"id":16,"name":"Aoi Manto","description":"Áo choàng xanh","kind":"robed","mode":"pulse","seed":"13524030243066412555","height":1.057,"speed":1.4,"sight":9.7,"skin":"b1aea7","cloth":"254e77","hair":"261f24","accent":"b55f9d","detail":2,"crown":4,"width":1.005},{"id":17,"name":"Akai Heya","description":"Căn phòng đỏ","kind":"robed","mode":"crawl","seed":"17111767482382350037","height":0.946,"speed":1.67,"sight":8.2,"skin":"86726d","cloth":"762629","hair":"2c2631","accent":"9161b7","detail":7,"crown":0,"width":1.073},{"id":18,"name":"Okiku","description":"Oán hồn đếm đĩa","kind":"shadow","mode":"crawl","seed":"16989438311153382720","height":0.877,"speed":1.39,"sight":6.5,"skin":"9f8d82","cloth":"354a48","hair":"283231","accent":"439389","detail":2,"crown":0,"width":0.869},{"id":19,"name":"Oiwa","description":"Ma nữ gương mặt biến dạng","kind":"floating","mode":"crawl","seed":"6172998842437294380","height":0.966,"speed":1.92,"sight":10.8,"skin":"a39d7e","cloth":"503940","hair":"31282b","accent":"7e344a","detail":5,"crown":2,"width":1.064},{"id":20,"name":"Kiyo","description":"Người tình hóa rắn","kind":"masked","mode":"drift","seed":"14938358210955554535","height":0.975,"speed":1.7,"sight":11,"skin":"80736d","cloth":"5c3533","hair":"2f2726","accent":"914944","detail":1,"crown":0,"width":1.068},{"id":21,"name":"Yuki-onna","description":"Tuyết nữ","kind":"floating","mode":"crawl","seed":"6566633021657186818","height":0.975,"speed":1.68,"sight":6.5,"skin":"a29880","cloth":"283e48","hair":"101416","accent":"4a859e","detail":2,"crown":1,"width":1.034},{"id":22,"name":"Rokurokubi","description":"Yêu quái cổ dài","kind":"longneck","mode":"pulse","seed":"15994834153322296253","height":1.112,"speed":1.99,"sight":6.8,"skin":"c5bdb6","cloth":"21402d","hair":"19251e","accent":"2c9e5a","detail":3,"crown":1,"width":0.962},{"id":23,"name":"Futakuchi-onna","description":"Người phụ nữ hai miệng","kind":"floating","mode":"pulse","seed":"15213143849841106930","height":1.065,"speed":1.21,"sight":10,"skin":"c0b6aa","cloth":"623e29","hair":"2d2623","accent":"80492a","detail":3,"crown":1,"width":1.007},{"id":24,"name":"Hone-onna","description":"Nữ quỷ xương","kind":"skeletal","mode":"pulse","seed":"11274381269702967237","height":1.061,"speed":1.45,"sight":8.2,"skin":"ada09b","cloth":"3a5b47","hair":"0d0f0e","accent":"2d764b","detail":2,"crown":0,"width":0.967},{"id":25,"name":"Ubume","description":"Hồn ma sản phụ","kind":"masked","mode":"patrol","seed":"11296598430166782902","height":0.881,"speed":1.3,"sight":9.7,"skin":"ae968e","cloth":"5d302d","hair":"251514","accent":"9e504b","detail":2,"crown":1,"width":1.005},{"id":26,"name":"Noppera-bo","description":"Ma không mặt","kind":"masked","mode":"watch","seed":"9863267253768860742","height":1.043,"speed":1.96,"sight":9.7,"skin":"a7a086","cloth":"262c4b","hair":"080910","accent":"293679","detail":4,"crown":2,"width":1.043},{"id":27,"name":"Bakeneko","description":"Yêu mèo","kind":"beast","mode":"pulse","seed":"15928441704568518246","height":0.947,"speed":1.61,"sight":9.5,"skin":"a79b7f","cloth":"16312e","hair":"1b3330","accent":"61b3a9","detail":2,"crown":1,"width":1.014},{"id":28,"name":"Nekomata","description":"Mèo hai đuôi","kind":"beast","mode":"drift","seed":"1257318533279373294","height":1.13,"speed":1.65,"sight":10.8,"skin":"c0b199","cloth":"56384d","hair":"31252d","accent":"762a61","detail":1,"crown":3,"width":0.953},{"id":29,"name":"Kitsune","description":"Hồ ly","kind":"beast","mode":"drift","seed":"17409047715800816133","height":0.885,"speed":1.81,"sight":7,"skin":"afa38d","cloth":"234642","hair":"0c1615","accent":"64b5ab","detail":4,"crown":3,"width":0.885},{"id":30,"name":"Jorogumo","description":"Nhện tinh","kind":"masked","mode":"patrol","seed":"855768701764210267","height":1.109,"speed":1.39,"sight":10.8,"skin":"afa88a","cloth":"264f60","hair":"1a262c","accent":"508399","detail":4,"crown":4,"width":1.046},{"id":31,"name":"Gashadokuro","description":"Bộ xương khổng lồ","kind":"skeletal","mode":"pulse","seed":"7866803212345256522","height":1.093,"speed":1.29,"sight":9.7,"skin":"8a7973","cloth":"44223a","hair":"181116","accent":"782d63","detail":3,"crown":4,"width":0.958},{"id":32,"name":"Onryo","description":"Oán linh","kind":"statue","mode":"watch","seed":"888218232769615528","height":1.111,"speed":1.52,"sight":9.6,"skin":"777a72","cloth":"624c40","hair":"65665f","accent":"b88060","detail":2,"crown":0,"width":0.92},{"id":33,"name":"Yurei","description":"U linh / Hồn ma","kind":"masked","mode":"pulse","seed":"16733066098182389874","height":1.038,"speed":1.19,"sight":11,"skin":"77675d","cloth":"402029","hair":"27171c","accent":"97475f","detail":5,"crown":2,"width":0.923},{"id":34,"name":"Jibakurei","description":"Địa phược linh - ma vất vưởng một chỗ","kind":"floating","mode":"watch","seed":"10394787257418898962","height":0.881,"speed":2.01,"sight":6.3,"skin":"858071","cloth":"1e254c","hair":"1c1d24","accent":"4254ae","detail":1,"crown":2,"width":1.13},{"id":35,"name":"Ikiryo","description":"Sinh linh - hồn người sống","kind":"aquatic","mode":"drift","seed":"4610643258355029970","height":1.099,"speed":1.26,"sight":9.6,"skin":"ad9991","cloth":"5a3c45","hair":"150f11","accent":"7a3a4d","detail":6,"crown":4,"width":0.911},{"id":36,"name":"Hyakume","description":"Yêu quái trăm mắt","kind":"statue","mode":"watch","seed":"1820955659188305402","height":0.987,"speed":1.5,"sight":7.7,"skin":"777a72","cloth":"372247","hair":"65665f","accent":"714d8d","detail":5,"crown":3,"width":0.895},{"id":37,"name":"Akaname","description":"Yêu quái liếm cặn nhà tắm","kind":"statue","mode":"watch","seed":"14543101158613828651","height":0.933,"speed":1.93,"sight":10.4,"skin":"777a72","cloth":"372131","hair":"65665f","accent":"ad6097","detail":2,"crown":0,"width":0.865},{"id":38,"name":"Mokumokuren","description":"Mắt trên cửa giấy","kind":"masked","mode":"drift","seed":"220546489012196727","height":1.052,"speed":1.79,"sight":7.3,"skin":"a7a39d","cloth":"1b303a","hair":"151e21","accent":"24596f","detail":7,"crown":3,"width":1.003},{"id":39,"name":"Ittan-momen","description":"Ma mảnh vải bay","kind":"floating","mode":"pulse","seed":"150807764430201998","height":0.961,"speed":1.6,"sight":8.9,"skin":"938783","cloth":"342c18","hair":"36332c","accent":"7a683a","detail":3,"crown":1,"width":1.115},{"id":40,"name":"Nurikabe","description":"Ma bức tường vô hình","kind":"statue","mode":"watch","seed":"2285184558678207334","height":1.094,"speed":1.7,"sight":8.8,"skin":"777a72","cloth":"43374b","hair":"65665f","accent":"845ba5","detail":3,"crown":4,"width":1.03},{"id":41,"name":"Hitotsume-kozo","description":"Tiểu hòa thượng một mắt","kind":"floating","mode":"crawl","seed":"4949370766999942553","height":1.068,"speed":1.5,"sight":8.6,"skin":"a0827e","cloth":"2a603f","hair":"1a3123","accent":"2da75e","detail":1,"crown":0,"width":1.085},{"id":42,"name":"Kappa","description":"Hà bá Nhật Bản","kind":"floating","mode":"patrol","seed":"5519767684827139074","height":0.906,"speed":1.44,"sight":9.3,"skin":"766865","cloth":"5e2436","hair":"301d23","accent":"b26179","detail":3,"crown":0,"width":1.077},{"id":43,"name":"Tengu","description":"Thiên cẩu","kind":"masked","mode":"crawl","seed":"8013857389418763621","height":0.984,"speed":1.91,"sight":7.5,"skin":"c1ad8f","cloth":"242737","hair":"090a10","accent":"2f3c83","detail":1,"crown":3,"width":1.11},{"id":44,"name":"Oni","description":"Quỷ dữ Nhật Bản","kind":"shadow","mode":"drift","seed":"7009841844628172607","height":0.891,"speed":1.94,"sight":10.1,"skin":"7e7a6b","cloth":"3b3420","hair":"141311","accent":"7f6a35","detail":7,"crown":0,"width":0.882},{"id":45,"name":"Amanojaku","description":"Yêu quái làm ngược","kind":"shadow","mode":"pulse","seed":"13253200511090579107","height":1.102,"speed":1.96,"sight":6.2,"skin":"c9c4b0","cloth":"3a2e44","hair":"2a2131","accent":"772fb0","detail":6,"crown":4,"width":0.93},{"id":46,"name":"Zashiki-warashi","description":"Thần đồng trong nhà","kind":"robed","mode":"watch","seed":"8984954996608494809","height":0.945,"speed":1.81,"sight":7.8,"skin":"97857e","cloth":"293260","hair":"10121d","accent":"394170","detail":5,"crown":2,"width":1.07},{"id":47,"name":"Umibozu","description":"Quái vật biển đen","kind":"aquatic","mode":"drift","seed":"5005400913913811619","height":0.959,"speed":1.32,"sight":9.2,"skin":"af9992","cloth":"4a2d60","hair":"322e35","accent":"714e8d","detail":5,"crown":1,"width":0.976},{"id":48,"name":"Kodama","description":"Thần cây / Hồn cây","kind":"shadow","mode":"watch","seed":"3757652308292569741","height":0.951,"speed":1.21,"sight":8,"skin":"8c7e71","cloth":"3c232a","hair":"180e11","accent":"93314f","detail":6,"crown":4,"width":0.865},{"id":49,"name":"Shirime","description":"Yêu quái mắt ở mông","kind":"masked","mode":"watch","seed":"547058155059931095","height":1.001,"speed":1.95,"sight":6.6,"skin":"887b79","cloth":"361d49","hair":"23192b","accent":"653789","detail":0,"crown":0,"width":0.92},{"id":50,"name":"Kasa-obake","description":"Ma ô dù","kind":"masked","mode":"watch","seed":"3301459593700632162","height":0.897,"speed":1.63,"sight":6.6,"skin":"7b796f","cloth":"5d322f","hair":"1e1211","accent":"8f3f3a","detail":7,"crown":1,"width":1.057},{"id":51,"name":"Chochin-obake","description":"Ma đèn lồng","kind":"floating","mode":"crawl","seed":"10553593818012593458","height":1.018,"speed":1.43,"sight":6.3,"skin":"bbb5af","cloth":"26392e","hair":"07100b","accent":"3a7752","detail":4,"crown":1,"width":1.096},{"id":52,"name":"Tsukumogami","description":"Yêu quái đồ vật cũ","kind":"statue","mode":"watch","seed":"9292799689170905316","height":0.94,"speed":1.64,"sight":10.8,"skin":"777a72","cloth":"58354e","hair":"65665f","accent":"b25999","detail":4,"crown":1,"width":0.967},{"id":53,"name":"Biwa-bokuboku","description":"Ma đàn tỳ bà","kind":"masked","mode":"drift","seed":"2575448372971976745","height":1.126,"speed":1.43,"sight":6.6,"skin":"9f9180","cloth":"54313b","hair":"1f1518","accent":"9b3252","detail":2,"crown":1,"width":1.024},{"id":54,"name":"Bake-zori","description":"Ma dép rơm","kind":"shadow","mode":"watch","seed":"13750828287043527597","height":0.935,"speed":1.31,"sight":8.3,"skin":"8e8271","cloth":"3e5660","hair":"0e191e","accent":"3487aa","detail":3,"crown":1,"width":0.963},{"id":55,"name":"Kosode-no-te","description":"Bàn tay từ tay áo","kind":"shadow","mode":"patrol","seed":"17200313466465901633","height":0.884,"speed":1.7,"sight":9.6,"skin":"b5a597","cloth":"2a615b","hair":"101e1c","accent":"5db4a9","detail":2,"crown":1,"width":0.963},{"id":56,"name":"Tenome","description":"Yêu quái mắt ở lòng bàn tay","kind":"floating","mode":"crawl","seed":"3169301268816980568","height":1.121,"speed":1.27,"sight":7.2,"skin":"7b6b60","cloth":"27373e","hair":"263136","accent":"2a667f","detail":3,"crown":0,"width":1.071},{"id":57,"name":"Kubikajiri","description":"Ma cắn đầu","kind":"statue","mode":"watch","seed":"14532664644832097730","height":1.014,"speed":1.44,"sight":10.4,"skin":"777a72","cloth":"485b63","hair":"65665f","accent":"1f5971","detail":5,"crown":4,"width":1.087},{"id":58,"name":"Dodomeki","description":"Nữ quỷ trăm mắt trên tay","kind":"statue","mode":"watch","seed":"3226171363983524482","height":0.967,"speed":1.68,"sight":10.1,"skin":"777a72","cloth":"43342b","hair":"65665f","accent":"784223","detail":0,"crown":4,"width":1.116},{"id":59,"name":"Mikoshi-nyudo","description":"Hòa thượng vươn cổ cao","kind":"statue","mode":"watch","seed":"3589672803770421829","height":1.14,"speed":1.47,"sight":6.3,"skin":"777a72","cloth":"4b4024","hair":"65665f","accent":"a28b4f","detail":1,"crown":1,"width":0.943},{"id":60,"name":"Nure-onna","description":"Rắn nước mặt người","kind":"beast","mode":"crawl","seed":"18435837978764765472","height":0.984,"speed":1.34,"sight":7,"skin":"908b7b","cloth":"27504b","hair":"193431","accent":"56aca1","detail":2,"crown":1,"width":1.094},{"id":61,"name":"Iso-onna","description":"Ma nữ bờ biển","kind":"aquatic","mode":"drift","seed":"6226085410333884159","height":1.037,"speed":1.52,"sight":8.1,"skin":"bead97","cloth":"4f383f","hair":"322a2d","accent":"862542","detail":1,"crown":3,"width":1.074},{"id":62,"name":"Yama-uba","description":"Bà già ăn thịt trên núi","kind":"floating","mode":"watch","seed":"6332575745216916941","height":0.986,"speed":1.95,"sight":10.2,"skin":"9e8c7e","cloth":"37493e","hair":"1f2f26","accent":"2bb060","detail":7,"crown":3,"width":0.909},{"id":63,"name":"Taka-onna","description":"Ma nữ vươn người nhìn lầu","kind":"robed","mode":"crawl","seed":"17709479606735809556","height":0.988,"speed":1.27,"sight":10.1,"skin":"99938d","cloth":"5c4b41","hair":"1b1714","accent":"a97456","detail":1,"crown":0,"width":0.876},{"id":64,"name":"Hashihime","description":"Ma nữ giữ cầu","kind":"statue","mode":"watch","seed":"11866798615204156865","height":1.089,"speed":1.62,"sight":8.7,"skin":"777a72","cloth":"405c59","hair":"65665f","accent":"2cb7a7","detail":5,"crown":2,"width":0.995},{"id":65,"name":"Kijo","description":"Nữ quỷ","kind":"schoolgirl","mode":"crawl","seed":"4466158103231278711","height":0.903,"speed":1.72,"sight":10.5,"skin":"c8ac92","cloth":"1c3b38","hair":"1f2928","accent":"259083","detail":6,"crown":4,"width":0.868},{"id":66,"name":"Hannya","description":"Mặt nạ quỷ ghen tuông","kind":"statue","mode":"watch","seed":"8230245292661932208","height":1.13,"speed":1.21,"sight":8.2,"skin":"777a72","cloth":"60303e","hair":"65665f","accent":"8d2343","detail":7,"crown":4,"width":0.925},{"id":67,"name":"Shuten-doji","description":"Vua quỷ tửu sắc","kind":"floating","mode":"drift","seed":"13797422746642523431","height":1.053,"speed":2,"sight":9.3,"skin":"a89082","cloth":"4c2422","hair":"2d2625","accent":"7a2d28","detail":7,"crown":4,"width":1.097},{"id":68,"name":"Ibaraki-doji","description":"Quỷ hộ vệ","kind":"shadow","mode":"crawl","seed":"4537801963576615935","height":0.957,"speed":1.77,"sight":8.8,"skin":"888268","cloth":"2b3362","hair":"212437","accent":"354078","detail":7,"crown":0,"width":0.972},{"id":69,"name":"Nurarihyon","description":"Trùm bách quỷ","kind":"masked","mode":"pulse","seed":"11181618328464457698","height":1.023,"speed":2.02,"sight":6.9,"skin":"b9b1ab","cloth":"353c5e","hair":"282930","accent":"4d5892","detail":5,"crown":3,"width":0.905},{"id":70,"name":"Ushi-oni","description":"Ngưu quỷ","kind":"statue","mode":"watch","seed":"4760111860379249313","height":0.948,"speed":1.91,"sight":8.2,"skin":"777a72","cloth":"605843","hair":"65665f","accent":"a18233","detail":1,"crown":3,"width":1.078},{"id":71,"name":"Kamaitachi","description":"Chồn gió chém người","kind":"floating","mode":"patrol","seed":"11377012594234269268","height":0.915,"speed":1.25,"sight":10.9,"skin":"ac9f8a","cloth":"3c2135","hair":"30192a","accent":"b33c92","detail":3,"crown":0,"width":1.061},{"id":72,"name":"Kasha","description":"Mèo cướp xác","kind":"beast","mode":"drift","seed":"11667235112269656498","height":0.958,"speed":1.55,"sight":8.8,"skin":"998a7b","cloth":"2f625c","hair":"1f2927","accent":"2b978a","detail":7,"crown":4,"width":1.114},{"id":73,"name":"Obariyon","description":"Ma cưỡi lưng","kind":"shadow","mode":"crawl","seed":"15722400084301967362","height":1.003,"speed":1.91,"sight":7.3,"skin":"bfb8b0","cloth":"294133","hair":"0f1411","accent":"48ab6f","detail":7,"crown":2,"width":0.994},{"id":74,"name":"Satori","description":"Yêu quái đọc suy nghĩ","kind":"statue","mode":"watch","seed":"16764619799136496472","height":1.138,"speed":1.32,"sight":9,"skin":"777a72","cloth":"3e1b26","hair":"65665f","accent":"9f425e","detail":2,"crown":1,"width":1.111},{"id":75,"name":"Tsuchigumo","description":"Nhện đất khổng lồ","kind":"tall","mode":"pulse","seed":"5437240039499216076","height":1.128,"speed":1.26,"sight":10.3,"skin":"ada586","cloth":"5b2f4f","hair":"301b2a","accent":"923277","detail":5,"crown":3,"width":1.121},{"id":76,"name":"Nue","description":"Quái thú tổng hợp","kind":"beast","mode":"watch","seed":"14153204764958490951","height":1.022,"speed":1.61,"sight":10.9,"skin":"ada589","cloth":"382447","hair":"160f1c","accent":"6b4986","detail":0,"crown":2,"width":0.939},{"id":77,"name":"Boto","description":"Ma bóng nước/dưới sông","kind":"aquatic","mode":"watch","seed":"8100212884812993125","height":1.166,"speed":2.02,"sight":9.1,"skin":"c3b3a7","cloth":"5f3754","hair":"341c2d","accent":"9c5588","detail":6,"crown":2,"width":1.082},{"id":78,"name":"Ma Da","description":"Hồn ma dưới nước kéo giò","kind":"aquatic","mode":"pulse","seed":"1942060090411620993","height":0.975,"speed":1.65,"sight":8.5,"skin":"7b7663","cloth":"462725","hair":"100b0b","accent":"a8352d","detail":4,"crown":0,"width":0.962},{"id":79,"name":"Ma Xó","description":"Ma trong góc nhà","kind":"schoolgirl","mode":"pulse","seed":"3458328960382202603","height":1.087,"speed":1.81,"sight":7.6,"skin":"c8b0ad","cloth":"3a1b31","hair":"2d1f29","accent":"9c3880","detail":4,"crown":4,"width":1.06},{"id":80,"name":"Ma Lai","description":"Ma bay đầu kèm nội tạng","kind":"floating","mode":"pulse","seed":"8122382101231100278","height":1.131,"speed":2.03,"sight":9.2,"skin":"b7b3ab","cloth":"1b432b","hair":"232b26","accent":"418a5e","detail":1,"crown":1,"width":1.079},{"id":81,"name":"Ma Lon","description":"Trò chơi gọi hồn bằng lon","kind":"statue","mode":"watch","seed":"5314433093358769993","height":0.945,"speed":1.93,"sight":7.8,"skin":"777a72","cloth":"342630","hair":"65665f","accent":"b0629a","detail":2,"crown":0,"width":1.075},{"id":82,"name":"Ma Trơi","description":"Lửa ma ngoài đồng/nghĩa địa","kind":"shadow","mode":"drift","seed":"3525748020929327232","height":1.091,"speed":1.7,"sight":6.5,"skin":"c1b8af","cloth":"5e4846","hair":"100808","accent":"9d3029","detail":5,"crown":0,"width":0.952},{"id":83,"name":"Ma Giấu","description":"Ma bắt người giấu đi","kind":"floating","mode":"watch","seed":"6910362213973577233","height":1.018,"speed":1.95,"sight":10.1,"skin":"92897d","cloth":"412f4f","hair":"1d1721","accent":"742cac","detail":6,"crown":0,"width":1.079},{"id":84,"name":"Ma Đề","description":"Hồn ma đánh lạc hướng","kind":"floating","mode":"crawl","seed":"13795350095369774847","height":0.907,"speed":1.17,"sight":10.1,"skin":"978681","cloth":"331b45","hair":"110d15","accent":"693c8c","detail":1,"crown":0,"width":1.123},{"id":85,"name":"Ma Vú Dài","description":"Ma nữ ngực dài chuyên bắt trẻ","kind":"shadow","mode":"drift","seed":"2477903760861129161","height":1.039,"speed":1.62,"sight":8.7,"skin":"b3a285","cloth":"48203c","hair":"211c20","accent":"89236d","detail":3,"crown":1,"width":0.882},{"id":86,"name":"Ma Xương","description":"Ma hiện hình bộ xương","kind":"skeletal","mode":"drift","seed":"2786071878251441287","height":1.121,"speed":1.46,"sight":7.6,"skin":"8c7872","cloth":"34251d","hair":"2a231e","accent":"7a4d33","detail":2,"crown":0,"width":1.04},{"id":87,"name":"Ma Trành","description":"Hồn người bị hổ ăn thịt","kind":"schoolgirl","mode":"crawl","seed":"12627317638946603213","height":1.004,"speed":1.19,"sight":10.8,"skin":"b79893","cloth":"212d32","hair":"070d0f","accent":"3f6373","detail":3,"crown":4,"width":0.946},{"id":88,"name":"Ma Chút","description":"Ma trẻ con","kind":"statue","mode":"watch","seed":"13966577288929303745","height":1.024,"speed":1.39,"sight":10.5,"skin":"777a72","cloth":"264733","hair":"65665f","accent":"4d8e67","detail":2,"crown":1,"width":0.903},{"id":89,"name":"Ma Sông","description":"Hồn ma sông nước","kind":"aquatic","mode":"drift","seed":"6047186638418691546","height":0.953,"speed":1.38,"sight":8.2,"skin":"b0908b","cloth":"5d4638","hair":"372d28","accent":"b37756","detail":7,"crown":0,"width":0.869},{"id":90,"name":"Ma Mực","description":"Ma mực đen/hồ mực","kind":"robed","mode":"drift","seed":"13207574740221320407","height":1.008,"speed":1.21,"sight":8.4,"skin":"c9bdb6","cloth":"301e3f","hair":"2b2232","accent":"7a509a","detail":4,"crown":1,"width":1.011},{"id":91,"name":"Ma Rừng","description":"Ma trong rừng sâu","kind":"statue","mode":"watch","seed":"861654867070618476","height":0.922,"speed":2,"sight":6.7,"skin":"777a72","cloth":"422f24","hair":"65665f","accent":"a36847","detail":5,"crown":3,"width":0.979},{"id":92,"name":"Quỷ Nhập Tràng","description":"Xác chết bật dậy","kind":"masked","mode":"watch","seed":"13517979794282912734","height":0.934,"speed":1.63,"sight":10.5,"skin":"c6a5a1","cloth":"5c244c","hair":"23131f","accent":"8a3c74","detail":7,"crown":2,"width":0.941},{"id":93,"name":"Ông Ba Bị","description":"Nhân vật dọa trẻ con","kind":"shadow","mode":"pulse","seed":"17801467640142093887","height":0.9,"speed":2,"sight":10.5,"skin":"776358","cloth":"325a55","hair":"24302f","accent":"41857d","detail":7,"crown":3,"width":1.103},{"id":94,"name":"Con Ranh","description":"Vong trẻ con chết yểu","kind":"masked","mode":"patrol","seed":"12105631607459007356","height":0.941,"speed":1.76,"sight":8.1,"skin":"767369","cloth":"272e55","hair":"252731","accent":"5562aa","detail":5,"crown":1,"width":0.999},{"id":95,"name":"Cô Hồn","description":"Vong lang thang không nơi thờ","kind":"masked","mode":"pulse","seed":"3324451908840059879","height":1.161,"speed":1.67,"sight":8.2,"skin":"8c8677","cloth":"414761","hair":"15161a","accent":"35469e","detail":6,"crown":4,"width":0.878},{"id":96,"name":"Oan Hồn","description":"Linh hồn chết oan","kind":"floating","mode":"drift","seed":"5558262895011724485","height":0.969,"speed":1.45,"sight":10,"skin":"736e5b","cloth":"232c5a","hair":"131728","accent":"25389b","detail":0,"crown":0,"width":0.884},{"id":97,"name":"Độc Giác Quỷ","description":"Quỷ một sừng","kind":"masked","mode":"patrol","seed":"8824857355971097206","height":1.068,"speed":1.92,"sight":8.3,"skin":"878278","cloth":"482e36","hair":"221a1c","accent":"8c445a","detail":6,"crown":3,"width":0.96},{"id":98,"name":"Bạch Cốt Tinh","description":"Yêu tinh xương trắng","kind":"skeletal","mode":"drift","seed":"8413208728551470958","height":1.075,"speed":1.69,"sight":10.2,"skin":"aea894","cloth":"3c415d","hair":"10131e","accent":"283b9d","detail":0,"crown":2,"width":0.861},{"id":99,"name":"Hắc Bạch Vô Thường","description":"Hai sứ giả âm phủ","kind":"schoolgirl","mode":"crawl","seed":"13714673756748100465","height":1.024,"speed":1.52,"sight":10.5,"skin":"8e856f","cloth":"252839","hair":"0f0f12","accent":"5f6cad","detail":4,"crown":2,"width":0.879},{"id":100,"name":"Ngưu Đầu Mã Diện","description":"Đầu trâu mặt ngựa","kind":"masked","mode":"patrol","seed":"4011999965126496987","height":1.127,"speed":1.26,"sight":7.6,"skin":"887a76","cloth":"2b4636","hair":"0f1511","accent":"428f61","detail":4,"crown":0,"width":0.967},{"id":101,"name":"Cương Thi","description":"Xác sống nhảy","kind":"aquatic","mode":"watch","seed":"2675795928447548232","height":1.067,"speed":1.53,"sight":9.6,"skin":"76746e","cloth":"26504b","hair":"0f1111","accent":"238d80","detail":4,"crown":1,"width":0.914},{"id":102,"name":"Huyết Thi","description":"Xác sống khát máu","kind":"aquatic","mode":"patrol","seed":"11242861939462596416","height":1.098,"speed":1.81,"sight":8.4,"skin":"c3b594","cloth":"2a4c38","hair":"121814","accent":"387751","detail":7,"crown":0,"width":0.927},{"id":103,"name":"Họa Bì","description":"Yêu quái lột da người vẽ mặt","kind":"statue","mode":"watch","seed":"1955430266513656420","height":1.024,"speed":1.39,"sight":8.2,"skin":"777a72","cloth":"21274a","hair":"65665f","accent":"2b3e9d","detail":4,"crown":4,"width":1.104},{"id":104,"name":"Nhiếp Tiểu Thiến","description":"Nữ quỷ áo trắng","kind":"robed","mode":"crawl","seed":"2167234511197395901","height":1.138,"speed":1.68,"sight":8,"skin":"b69d8a","cloth":"c7c3b7","hair":"28302b","accent":"388758","detail":5,"crown":3,"width":0.936},{"id":105,"name":"Sở Nhân Mỹ","description":"Oán hồn áo xanh","kind":"schoolgirl","mode":"pulse","seed":"10412755084451028250","height":0.926,"speed":1.19,"sight":6.5,"skin":"b2aaa4","cloth":"58324d","hair":"22181f","accent":"74265e","detail":7,"crown":2,"width":1.071},{"id":106,"name":"Bút Tiên","description":"Trò chơi gọi hồn bằng bút","kind":"shadow","mode":"pulse","seed":"4668227223033684314","height":0.996,"speed":1.95,"sight":6.4,"skin":"b0a7a1","cloth":"2a593d","hair":"172d20","accent":"237443","detail":2,"crown":1,"width":0.995},{"id":107,"name":"Đĩa Tiên","description":"Trò chơi gọi hồn bằng đĩa","kind":"statue","mode":"watch","seed":"9691484199792093232","height":0.964,"speed":1.38,"sight":7.3,"skin":"777a72","cloth":"193f28","hair":"65665f","accent":"1e7a43","detail":1,"crown":2,"width":0.939},{"id":108,"name":"Điệp Tiên","description":"Hồn bướm/gọi hồn","kind":"robed","mode":"patrol","seed":"9462130302155728437","height":0.911,"speed":1.74,"sight":10.7,"skin":"856e69","cloth":"3e435d","hair":"272a34","accent":"384795","detail":7,"crown":2,"width":1.089},{"id":109,"name":"Gương Tiên","description":"Gọi hồn qua gương","kind":"shadow","mode":"pulse","seed":"60852256134489763","height":0.909,"speed":1.27,"sight":8.4,"skin":"b8a098","cloth":"5c4a40","hair":"362921","accent":"6c4c3a","detail":5,"crown":1,"width":0.92},{"id":110,"name":"Cát Cát","description":"Ma nữ gọi hồn","kind":"floating","mode":"pulse","seed":"3451085339333616917","height":1.048,"speed":2.04,"sight":7.7,"skin":"76726d","cloth":"532d49","hair":"271c24","accent":"873a71","detail":7,"crown":2,"width":0.951},{"id":111,"name":"Phi Đầu Man","description":"Ma bay đầu Trung Hoa","kind":"floating","mode":"patrol","seed":"13636585392312743619","height":1.03,"speed":1.61,"sight":10.2,"skin":"8a7572","cloth":"472e20","hair":"140f0d","accent":"ab7557","detail":5,"crown":1,"width":0.974},{"id":112,"name":"Đậu Quỷ","description":"Quỷ đậu mùa","kind":"shadow","mode":"crawl","seed":"17365648961905489718","height":1.036,"speed":1.41,"sight":8.4,"skin":"bdb08a","cloth":"4f301e","hair":"1f1915","accent":"b67450","detail":4,"crown":1,"width":1.036},{"id":113,"name":"Thủy Quỷ","description":"Quỷ nước","kind":"aquatic","mode":"crawl","seed":"17745539429861835024","height":0.908,"speed":1.43,"sight":10.2,"skin":"907d75","cloth":"3c4d55","hair":"172931","accent":"3682a2","detail":1,"crown":0,"width":0.959},{"id":114,"name":"Hỏa Quỷ","description":"Quỷ lửa","kind":"floating","mode":"patrol","seed":"14780105266577917306","height":0.956,"speed":1.93,"sight":7,"skin":"735f5b","cloth":"224554","hair":"0a0f12","accent":"1d556d","detail":4,"crown":1,"width":1.022},{"id":115,"name":"Thực Nhân Quỷ","description":"Quỷ ăn thịt người","kind":"floating","mode":"drift","seed":"7584176435765108084","height":0.883,"speed":1.49,"sight":9.1,"skin":"9e8c7b","cloth":"5e4443","hair":"1d1414","accent":"8e3a35","detail":1,"crown":2,"width":1.072},{"id":116,"name":"Vô Đầu Quỷ","description":"Quỷ không đầu","kind":"floating","mode":"pulse","seed":"5591996582647283805","height":1.099,"speed":1.32,"sight":9.3,"skin":"96867f","cloth":"322a16","hair":"312f2b","accent":"7d6d42","detail":3,"crown":4,"width":0.993},{"id":117,"name":"Hắc Sơn Lão Yêu","description":"Yêu quái núi đen","kind":"floating","mode":"crawl","seed":"14332961822240081792","height":1.161,"speed":1.86,"sight":6.7,"skin":"a89e98","cloth":"493a31","hair":"38302c","accent":"b05e2f","detail":2,"crown":2,"width":0.955},{"id":118,"name":"Lão Sơn Đạo Sĩ","description":"Đạo sĩ tà thuật","kind":"robed","mode":"crawl","seed":"3733108114795266352","height":0.91,"speed":1.74,"sight":7.6,"skin":"c7bfaf","cloth":"49233e","hair":"352631","accent":"8b4b79","detail":4,"crown":1,"width":1.108},{"id":119,"name":"Mae Nak","description":"Hồn ma người vợ chờ chồng Thái Lan","kind":"shadow","mode":"drift","seed":"11029118800229461072","height":1.005,"speed":1.93,"sight":9.4,"skin":"c5b2a9","cloth":"332721","hair":"271a13","accent":"8a5435","detail":7,"crown":4,"width":0.973},{"id":120,"name":"Krasue","description":"Ma lai Thái Lan","kind":"statue","mode":"watch","seed":"13850487096556479293","height":0.895,"speed":1.69,"sight":8,"skin":"777a72","cloth":"4a4436","hair":"65665f","accent":"a98835","detail":1,"crown":0,"width":0.933},{"id":121,"name":"Krahang","description":"Ma nam bay bằng mẹt","kind":"floating","mode":"drift","seed":"5876516816528332931","height":0.97,"speed":1.71,"sight":6.1,"skin":"9b9375","cloth":"291c34","hair":"2f2835","accent":"8758ac","detail":6,"crown":1,"width":0.95},{"id":122,"name":"Preta","description":"Quỷ đói","kind":"winged","mode":"patrol","seed":"16689588624126908703","height":1.063,"speed":1.43,"sight":9.7,"skin":"a18981","cloth":"3d2d24","hair":"16100d","accent":"8b573a","detail":0,"crown":4,"width":0.987},{"id":123,"name":"Phi Pop","description":"Ma ăn nội tạng","kind":"masked","mode":"pulse","seed":"14344091717693180061","height":0.996,"speed":2.04,"sight":8.5,"skin":"a49a8e","cloth":"553634","hair":"231a19","accent":"b74942","detail":2,"crown":3,"width":0.973},{"id":124,"name":"Phi Tai Hong","description":"Oán hồn chết đột ngột","kind":"robed","mode":"patrol","seed":"4676707767027318212","height":0.983,"speed":1.22,"sight":6.7,"skin":"c0ab95","cloth":"415e4d","hair":"1b221e","accent":"316e49","detail":3,"crown":4,"width":0.917},{"id":125,"name":"Phi Am","description":"Ma đè","kind":"schoolgirl","mode":"drift","seed":"3471041891753776548","height":1.122,"speed":1.64,"sight":7.5,"skin":"bdb9af","cloth":"273534","hair":"2a302f","accent":"2b8f83","detail":5,"crown":4,"width":0.93},{"id":126,"name":"Phi Kong Koi","description":"Ma nhảy một chân trong rừng","kind":"schoolgirl","mode":"pulse","seed":"8236853197230905738","height":0.962,"speed":1.82,"sight":7.9,"skin":"c7bcb7","cloth":"462c3f","hair":"1e181c","accent":"6c2358","detail":6,"crown":0,"width":0.943},{"id":127,"name":"Nang Tani","description":"Ma nữ cây chuối","kind":"robed","mode":"crawl","seed":"16039461303270655392","height":0.874,"speed":1.68,"sight":7.6,"skin":"928772","cloth":"1b3844","hair":"1f272a","accent":"4894b4","detail":2,"crown":0,"width":0.93},{"id":128,"name":"Nang Takhian","description":"Ma nữ cây gỗ cổ thụ","kind":"masked","mode":"drift","seed":"14366869661540921104","height":1.153,"speed":1.7,"sight":9.3,"skin":"9f9694","cloth":"4e353d","hair":"27181d","accent":"8a344e","detail":7,"crown":2,"width":0.915},{"id":129,"name":"Nang Ram","description":"Ma nữ múa Thái","kind":"shadow","mode":"pulse","seed":"10440268758308442972","height":1.147,"speed":1.77,"sight":7.2,"skin":"b1a89d","cloth":"264441","hair":"1f2d2b","accent":"539f96","detail":5,"crown":3,"width":0.896},{"id":130,"name":"Kumantong","description":"Vong nhi nuôi lấy lộc","kind":"floating","mode":"crawl","seed":"12148606814780187772","height":1.069,"speed":1.57,"sight":10.6,"skin":"857f6a","cloth":"5b4234","hair":"34261e","accent":"ad6035","detail":5,"crown":2,"width":0.877},{"id":131,"name":"Luk Thep","description":"Búp bê thần linh","kind":"doll","mode":"patrol","seed":"3057608885276875934","height":1.002,"speed":1.76,"sight":10.9,"skin":"958c72","cloth":"132932","hair":"0d161a","accent":"3c6374","detail":7,"crown":4,"width":1.011},{"id":132,"name":"Pret","description":"Ma cao lều nghều miệng nhỏ","kind":"schoolgirl","mode":"patrol","seed":"14145962901281808261","height":1.032,"speed":1.7,"sight":10.1,"skin":"837369","cloth":"331e25","hair":"150d10","accent":"8d475c","detail":6,"crown":4,"width":0.923},{"id":133,"name":"Pontianak","description":"Ma nữ sản phụ Malaysia","kind":"floating","mode":"patrol","seed":"5447634648865237657","height":1.106,"speed":2.02,"sight":8.8,"skin":"998b7a","cloth":"19333f","hair":"0d1113","accent":"397189","detail":7,"crown":2,"width":0.949},{"id":134,"name":"Kuntilanak","description":"Ma nữ sản phụ Indonesia","kind":"floating","mode":"crawl","seed":"7080510658147184056","height":0.889,"speed":2.01,"sight":10.2,"skin":"c5b4a5","cloth":"422f35","hair":"1b1416","accent":"b2365b","detail":6,"crown":4,"width":0.943},{"id":135,"name":"Pocong","description":"Ma xác quấn khăn liệm","kind":"schoolgirl","mode":"patrol","seed":"11841248077388820220","height":1.161,"speed":1.96,"sight":9.5,"skin":"937e76","cloth":"1d2341","hair":"101322","accent":"33449d","detail":6,"crown":2,"width":1.021},{"id":136,"name":"Sundel Bolong","description":"Ma nữ lưng thủng lỗ","kind":"masked","mode":"patrol","seed":"16508442487784751282","height":1.144,"speed":1.59,"sight":6.2,"skin":"7e6b66","cloth":"431f1d","hair":"361c1a","accent":"7b2e29","detail":0,"crown":2,"width":0.999},{"id":137,"name":"Tuyul","description":"Ma trẻ con ăn trộm tiền","kind":"schoolgirl","mode":"crawl","seed":"15806515600258350840","height":0.935,"speed":1.36,"sight":9.4,"skin":"a7a198","cloth":"522846","hair":"34232f","accent":"9a347e","detail":3,"crown":4,"width":0.885},{"id":138,"name":"Genderuwo","description":"Quỷ lông lá cao lớn","kind":"tall","mode":"crawl","seed":"4567195365190354495","height":1.107,"speed":1.57,"sight":6.9,"skin":"958c72","cloth":"504528","hair":"2a271f","accent":"b6933a","detail":7,"crown":3,"width":1.015},{"id":139,"name":"Wewe Gombel","description":"Ma nữ bắt cóc trẻ em","kind":"child","mode":"patrol","seed":"8955238140252373771","height":1.043,"speed":1.91,"sight":9.1,"skin":"867469","cloth":"453a1e","hair":"262218","accent":"a58940","detail":2,"crown":2,"width":0.981},{"id":140,"name":"Rangda","description":"Nữ hoàng phù thủy ác quỷ Bali","kind":"aquatic","mode":"drift","seed":"14239924698256354753","height":1.057,"speed":1.34,"sight":7.6,"skin":"735b55","cloth":"3f3249","hair":"201c23","accent":"4e2371","detail":2,"crown":0,"width":0.864},{"id":141,"name":"Leyak","description":"Phù thủy bay đầu Bali","kind":"aquatic","mode":"drift","seed":"13557308064861043146","height":1.144,"speed":1.33,"sight":9.7,"skin":"beb198","cloth":"462f57","hair":"140d1a","accent":"683392","detail":1,"crown":3,"width":1.029},{"id":142,"name":"Manananggal","description":"Ma nửa người có cánh Philippines","kind":"winged","mode":"pulse","seed":"9170281046688146297","height":0.902,"speed":1.38,"sight":7.9,"skin":"ae9b98","cloth":"132831","hair":"181b1c","accent":"468aa8","detail":3,"crown":0,"width":0.952},{"id":143,"name":"Tiyanak","description":"Quỷ đội lốt trẻ sơ sinh","kind":"winged","mode":"pulse","seed":"6330990559658160616","height":0.976,"speed":1.63,"sight":10.9,"skin":"8f7f70","cloth":"32474f","hair":"16272f","accent":"24617c","detail":7,"crown":3,"width":0.867},{"id":144,"name":"Aswang","description":"Quái vật biến hình hút máu","kind":"aquatic","mode":"patrol","seed":"4379963195884477451","height":1.107,"speed":1.96,"sight":9.6,"skin":"816963","cloth":"37251b","hair":"1e1713","accent":"ae714e","detail":5,"crown":0,"width":0.953},{"id":145,"name":"Tikbalang","description":"Quái vật đầu ngựa thân người","kind":"beast","mode":"drift","seed":"17738813051989009526","height":1.115,"speed":1.24,"sight":8.7,"skin":"89857b","cloth":"31553f","hair":"29352e","accent":"277f4a","detail":2,"crown":0,"width":0.943},{"id":146,"name":"Kapre","description":"Người khổng lồ hút xì gà trên cây","kind":"tall","mode":"pulse","seed":"3312403936124329727","height":1.074,"speed":1.7,"sight":9.7,"skin":"807970","cloth":"332a25","hair":"312924","accent":"9b603e","detail":2,"crown":2,"width":1.12},{"id":147,"name":"White Lady","description":"Quý bà áo trắng","kind":"robed","mode":"crawl","seed":"4129149550572273644","height":1.078,"speed":1.4,"sight":10.5,"skin":"9c938f","cloth":"c7c3b7","hair":"130c11","accent":"7e2666","detail":5,"crown":2,"width":0.902},{"id":148,"name":"Black Lady","description":"Quý bà áo đen","kind":"robed","mode":"crawl","seed":"12857734134629100054","height":0.884,"speed":1.74,"sight":7.4,"skin":"8e887f","cloth":"25252a","hair":"211d24","accent":"562180","detail":0,"crown":4,"width":0.874},{"id":149,"name":"Cheonyeo Gwishin","description":"Ma trinh nữ Hàn Quốc","kind":"floating","mode":"pulse","seed":"9629241986349682068","height":1.145,"speed":1.24,"sight":9,"skin":"74665f","cloth":"612f3e","hair":"1f0f14","accent":"b6637c","detail":3,"crown":1,"width":0.912},{"id":150,"name":"Dalgyal Gwishin","description":"Ma quả trứng không mặt","kind":"masked","mode":"pulse","seed":"5580909822962995021","height":0.966,"speed":1.96,"sight":10.9,"skin":"83736a","cloth":"5f4e44","hair":"372f2a","accent":"70391b","detail":0,"crown":3,"width":1.058},{"id":151,"name":"Mul Gwishin","description":"Ma nước Hàn Quốc","kind":"aquatic","mode":"drift","seed":"3945164683370748617","height":1.131,"speed":1.39,"sight":6.7,"skin":"7a776b","cloth":"5f2a27","hair":"331917","accent":"894a46","detail":1,"crown":1,"width":0.984},{"id":152,"name":"Mongdal Gwishin","description":"Ma chàng trai độc thân","kind":"robed","mode":"drift","seed":"5437195404393047894","height":0.906,"speed":1.99,"sight":7.3,"skin":"a89780","cloth":"203127","hair":"29312c","accent":"31ab62","detail":0,"crown":3,"width":1.048},{"id":153,"name":"Jangsan Beom","description":"Quái thú hổ trắng giả giọng","kind":"beast","mode":"pulse","seed":"5969352098252105221","height":1.123,"speed":1.6,"sight":9.1,"skin":"c1b0ab","cloth":"3b5662","hair":"1f2c32","accent":"2e6075","detail":7,"crown":4,"width":0.953},{"id":154,"name":"Gumiho","description":"Hồ ly chín đuôi Hàn Quốc","kind":"beast","mode":"crawl","seed":"7590872407397721425","height":1.092,"speed":1.89,"sight":7.5,"skin":"b1a298","cloth":"25362c","hair":"1b211e","accent":"47825f","detail":0,"crown":2,"width":1.032},{"id":155,"name":"Dokkaebi","description":"Yêu tinh Hàn Quốc","kind":"statue","mode":"watch","seed":"15648414508461970438","height":1.157,"speed":1.61,"sight":9.8,"skin":"777a72","cloth":"183440","hair":"65665f","accent":"305e71","detail":2,"crown":1,"width":0.961},{"id":156,"name":"Bulgasari","description":"Quái thú ăn sắt","kind":"beast","mode":"pulse","seed":"4861134445746552461","height":1.086,"speed":1.16,"sight":7.5,"skin":"86776a","cloth":"4a3534","hair":"110a0a","accent":"884f4b","detail":0,"crown":4,"width":1.05},{"id":157,"name":"Eoduksini","description":"Ma bóng tối phình to","kind":"statue","mode":"watch","seed":"17859522243889565772","height":0.949,"speed":1.72,"sight":6.5,"skin":"777a72","cloth":"403824","hair":"65665f","accent":"7a6531","detail":5,"crown":4,"width":0.921},{"id":158,"name":"Changgwi","description":"Ma trành Hàn Quốc","kind":"robed","mode":"drift","seed":"9848198934373514901","height":0.903,"speed":2.01,"sight":9.7,"skin":"ad9a95","cloth":"2e3f46","hair":"101a1f","accent":"367590","detail":7,"crown":1,"width":0.985},{"id":159,"name":"Imugi","description":"Mãng xà chưa hóa rồng","kind":"shadow","mode":"patrol","seed":"10213708618861279317","height":0.92,"speed":1.69,"sight":10.2,"skin":"997b70","cloth":"463b1f","hair":"241e10","accent":"b59a55","detail":2,"crown":0,"width":0.925},{"id":160,"name":"Bloody Mary","description":"Bà Mary đẫm máu trong gương","kind":"masked","mode":"watch","seed":"13991810628127511965","height":1.123,"speed":1.72,"sight":10.8,"skin":"ab908b","cloth":"3b4f57","hair":"1a2c33","accent":"508297","detail":5,"crown":3,"width":0.867},{"id":161,"name":"Slenderman","description":"Gã mảnh khảnh không mặt","kind":"masked","mode":"crawl","seed":"7868642910714933217","height":1.056,"speed":1.38,"sight":7.7,"skin":"87816e","cloth":"1f3729","hair":"1e2320","accent":"447d5b","detail":5,"crown":2,"width":1.008},{"id":162,"name":"Jeff the Killer","description":"Sát nhân rạch miệng mỉm cười","kind":"masked","mode":"watch","seed":"16043643399143189836","height":1.02,"speed":1.88,"sight":7.6,"skin":"bbac9d","cloth":"1c413d","hair":"111918","accent":"407871","detail":5,"crown":1,"width":1.075},{"id":163,"name":"Smile Dog","description":"Chú chó mỉm cười quái dị","kind":"beast","mode":"crawl","seed":"11885427550280336668","height":0.909,"speed":1.85,"sight":7.8,"skin":"9d857a","cloth":"3f1925","hair":"372c2f","accent":"973754","detail":4,"crown":3,"width":0.963},{"id":164,"name":"Ben Drowned","description":"Linh hồn chết đuối trong game","kind":"floating","mode":"drift","seed":"14384993697961169215","height":1.007,"speed":1.73,"sight":6.5,"skin":"857a77","cloth":"2c2134","hair":"0f0914","accent":"8040b2","detail":3,"crown":3,"width":1.058},{"id":165,"name":"Eyeless Jack","description":"Gã Jack không mắt","kind":"masked","mode":"watch","seed":"17614316312464266887","height":1.059,"speed":1.92,"sight":6.2,"skin":"b8aaa0","cloth":"553b43","hair":"342126","accent":"902847","detail":7,"crown":1,"width":1.005},{"id":166,"name":"Laughing Jack","description":"Gã hề Jack cười điên dại","kind":"schoolgirl","mode":"patrol","seed":"32555556728111183","height":1.104,"speed":1.61,"sight":10.8,"skin":"827c78","cloth":"362b24","hair":"37251a","accent":"714127","detail":0,"crown":0,"width":0.94},{"id":167,"name":"Clockwork","description":"Cô gái gắn đồng hồ vào mắt","kind":"schoolgirl","mode":"watch","seed":"4034906193814454180","height":1.079,"speed":1.94,"sight":8.5,"skin":"978986","cloth":"29533a","hair":"121d17","accent":"3ca566","detail":0,"crown":2,"width":1.078},{"id":168,"name":"Ticci Toby","description":"Sát nhân cầm rìu co giật","kind":"masked","mode":"watch","seed":"14610368786454011671","height":0.939,"speed":1.3,"sight":9.5,"skin":"8f886a","cloth":"153531","hair":"223432","accent":"4fb7aa","detail":3,"crown":4,"width":1.059},{"id":169,"name":"Masky","description":"Sát nhân đeo mặt nạ trắng","kind":"masked","mode":"watch","seed":"13439124276040257601","height":0.987,"speed":1.75,"sight":7.9,"skin":"998d74","cloth":"232c59","hair":"11131e","accent":"34438f","detail":4,"crown":1,"width":0.987},{"id":170,"name":"Hoodie","description":"Sát nhân trùm mũ vàng","kind":"statue","mode":"watch","seed":"9574754624849931811","height":0.924,"speed":1.75,"sight":9.6,"skin":"777a72","cloth":"243b2d","hair":"65665f","accent":"3a7552","detail":3,"crown":4,"width":0.976},{"id":171,"name":"Herobrine","description":"Thực thể mắt trắng trong Minecraft","kind":"robed","mode":"patrol","seed":"16970123489354778941","height":1.133,"speed":2.01,"sight":6.2,"skin":"b2aca4","cloth":"615127","hair":"1a1917","accent":"a58d50","detail":6,"crown":3,"width":1.128},{"id":172,"name":"Siren Head","description":"Quái vật đầu còi hú","kind":"statue","mode":"watch","seed":"18321667585743909298","height":1.142,"speed":1.9,"sight":6.7,"skin":"777a72","cloth":"274654","hair":"65665f","accent":"2b7392","detail":2,"crown":0,"width":1.122},{"id":173,"name":"Cartoon Cat","description":"Mèo hoạt hình quái dị","kind":"beast","mode":"patrol","seed":"15859309159857290181","height":0.975,"speed":1.87,"sight":6.4,"skin":"a2998b","cloth":"47273e","hair":"281f26","accent":"a12b80","detail":5,"crown":4,"width":0.906},{"id":174,"name":"Long Horse","description":"Ngựa cổ dài vô tận","kind":"longneck","mode":"watch","seed":"17600852227660947072","height":1.111,"speed":1.64,"sight":9.4,"skin":"947e71","cloth":"2b2231","hair":"0e0a12","accent":"8a56b2","detail":7,"crown":4,"width":1.103},{"id":175,"name":"Momo","description":"Quái vật mặt người thân chim","kind":"winged","mode":"drift","seed":"15918126994393486392","height":1.161,"speed":1.34,"sight":7.7,"skin":"96887f","cloth":"2f2239","hair":"1e1c20","accent":"5b2e7d","detail":4,"crown":3,"width":0.957},{"id":176,"name":"Annabelle","description":"Búp bê quỷ ám","kind":"doll","mode":"crawl","seed":"3921403889707441835","height":0.875,"speed":1.2,"sight":8.1,"skin":"a49a88","cloth":"583b44","hair":"211518","accent":"a43254","detail":1,"crown":1,"width":1.03},{"id":177,"name":"Chucky","description":"Búp bê sát nhân","kind":"doll","mode":"patrol","seed":"15458029245957688806","height":0.943,"speed":1.36,"sight":7.5,"skin":"b1a09c","cloth":"3c2134","hair":"22151e","accent":"862b6d","detail":5,"crown":3,"width":0.907},{"id":178,"name":"Valak","description":"Ác quỷ sơ","kind":"robed","mode":"patrol","seed":"14462467451599010498","height":1.135,"speed":1.59,"sight":10.9,"skin":"c4b3aa","cloth":"1f3740","hair":"111415","accent":"5d95ad","detail":4,"crown":1,"width":1.112},{"id":179,"name":"Pennywise","description":"Gã hề nhảy múa","kind":"robed","mode":"watch","seed":"10776535509543916886","height":1.114,"speed":1.98,"sight":7,"skin":"a88f8b","cloth":"202335","hair":"1f2235","accent":"3043a9","detail":6,"crown":4,"width":1.083},{"id":180,"name":"Freddy Krueger","description":"Ác quỷ trong giấc mơ","kind":"shadow","mode":"pulse","seed":"3856801538889492125","height":1.069,"speed":1.6,"sight":7.9,"skin":"776d66","cloth":"483023","hair":"0e0b09","accent":"6c3a1f","detail":6,"crown":3,"width":1.111},{"id":181,"name":"Jason Voorhees","description":"Sát nhân đeo mặt nạ khúc côn cầu","kind":"masked","mode":"crawl","seed":"5743936820147357501","height":0.873,"speed":1.4,"sight":9.9,"skin":"bca78c","cloth":"381a18","hair":"301f1d","accent":"6d3d3a","detail":7,"crown":4,"width":1.015},{"id":182,"name":"Michael Myers","description":"Sát nhân bóng tối Halloween","kind":"statue","mode":"watch","seed":"14766259387515260949","height":1.165,"speed":1.53,"sight":10.8,"skin":"777a72","cloth":"532331","hair":"65665f","accent":"963c57","detail":4,"crown":2,"width":0.939},{"id":183,"name":"Leatherface","description":"Gã mặt da","kind":"schoolgirl","mode":"pulse","seed":"16103416381095481435","height":0.896,"speed":1.65,"sight":6.6,"skin":"8e876b","cloth":"494232","hair":"2f2a1c","accent":"a58e55","detail":7,"crown":2,"width":0.99},{"id":184,"name":"Ghostface","description":"Sát nhân mặt nạ ma","kind":"masked","mode":"drift","seed":"2570402742411263838","height":1.052,"speed":1.72,"sight":8.6,"skin":"9c9988","cloth":"63413f","hair":"160f0f","accent":"733835","detail":1,"crown":1,"width":1.114},{"id":185,"name":"Pinhead","description":"Thủ lĩnh quỷ cắm đinh","kind":"schoolgirl","mode":"drift","seed":"8578747497585540894","height":1.045,"speed":1.71,"sight":9.4,"skin":"9e9b92","cloth":"34515e","hair":"121618","accent":"1c556d","detail":4,"crown":2,"width":1.094},{"id":186,"name":"Candyman","description":"Ma kẹo ong","kind":"masked","mode":"watch","seed":"193946926922649287","height":0.985,"speed":1.9,"sight":6,"skin":"a18e7b","cloth":"472f22","hair":"241d19","accent":"a2603b","detail":3,"crown":4,"width":0.978},{"id":187,"name":"Samara Morgan","description":"Ma nữ giếng sâu","kind":"masked","mode":"patrol","seed":"4496405545625449141","height":1.052,"speed":1.65,"sight":8.5,"skin":"8f8777","cloth":"3d5a49","hair":"1e3728","accent":"3e7955","detail":7,"crown":1,"width":0.994},{"id":188,"name":"La Llorona","description":"Người phụ nữ khóc than","kind":"statue","mode":"watch","seed":"7998593794928713045","height":0.939,"speed":1.24,"sight":10,"skin":"777a72","cloth":"552849","hair":"65665f","accent":"99357d","detail":6,"crown":4,"width":1.062},{"id":189,"name":"El Cucuy","description":"Ông kẹ Mỹ Latin","kind":"robed","mode":"watch","seed":"17647818774367102638","height":0.9,"speed":1.86,"sight":9.1,"skin":"9a9483","cloth":"5e4436","hair":"231a15","accent":"af673f","detail":0,"crown":1,"width":0.862},{"id":190,"name":"El Silbón","description":"Người đàn ông huýt sáo","kind":"statue","mode":"watch","seed":"16292787631133826324","height":1.059,"speed":1.88,"sight":9.2,"skin":"777a72","cloth":"295954","hair":"65665f","accent":"38736c","detail":5,"crown":0,"width":1.088},{"id":191,"name":"Chupacabra","description":"Quái thú hút máu dê","kind":"beast","mode":"pulse","seed":"10448400380285216301","height":1.096,"speed":1.4,"sight":6.9,"skin":"7d7561","cloth":"613c27","hair":"110c09","accent":"aa7557","detail":3,"crown":3,"width":0.87},{"id":192,"name":"Mothman","description":"Người bướm báo điềm gở","kind":"statue","mode":"watch","seed":"15993647263558031029","height":0.914,"speed":1.54,"sight":6.6,"skin":"777a72","cloth":"354248","hair":"65665f","accent":"4a798d","detail":2,"crown":0,"width":0.938},{"id":193,"name":"Jersey Devil","description":"Ác quỷ vùng Jersey","kind":"robed","mode":"watch","seed":"3698748520684949787","height":1.125,"speed":1.82,"sight":8.3,"skin":"847b7a","cloth":"2c3043","hair":"101116","accent":"3e4ea0","detail":2,"crown":1,"width":1.06},{"id":194,"name":"Wendigo","description":"Quái thú ăn thịt người mùa đông","kind":"beast","mode":"drift","seed":"13643619027017528933","height":0.89,"speed":1.3,"sight":6.2,"skin":"8d7f7c","cloth":"2a4643","hair":"18322f","accent":"58a59c","detail":6,"crown":2,"width":0.995},{"id":195,"name":"Skinwalker","description":"Phù thủy lột da biến hình","kind":"aquatic","mode":"drift","seed":"6442352493038258132","height":0.972,"speed":1.88,"sight":6.4,"skin":"937c77","cloth":"572b38","hair":"341c23","accent":"7a3a4d","detail":6,"crown":2,"width":0.991},{"id":196,"name":"Rake","description":"Sinh vật cào cấu kỳ dị","kind":"beast","mode":"drift","seed":"8103891659975912597","height":1.161,"speed":1.68,"sight":8,"skin":"968b76","cloth":"305260","hair":"121314","accent":"36728c","detail":6,"crown":0,"width":0.95},{"id":197,"name":"Banshee","description":"Nữ thần báo tử hét vang","kind":"schoolgirl","mode":"patrol","seed":"6497572235547380949","height":1.043,"speed":1.39,"sight":6.5,"skin":"958f89","cloth":"345652","hair":"091110","accent":"46a79b","detail":0,"crown":2,"width":1.083},{"id":198,"name":"Dullahan","description":"Kỵ sĩ không đầu","kind":"floating","mode":"watch","seed":"6036537808253668421","height":0.888,"speed":1.39,"sight":10.1,"skin":"8f8786","cloth":"1d3742","hair":"162228","accent":"4c8097","detail":3,"crown":0,"width":0.927},{"id":199,"name":"Poltergeist","description":"Ma phá phách đồ đạc","kind":"floating","mode":"patrol","seed":"4085492626138448453","height":1.093,"speed":1.77,"sight":10.8,"skin":"8d8776","cloth":"4c2441","hair":"291a25","accent":"9d3c82","detail":3,"crown":4,"width":1.025},{"id":200,"name":"Shadow Person","description":"Người bóng đen","kind":"robed","mode":"patrol","seed":"7074270290908658497","height":1.158,"speed":1.68,"sight":10.7,"skin":"ab9e9b","cloth":"1a3b27","hair":"111c16","accent":"2ba95e","detail":7,"crown":0,"width":0.928},{"id":201,"name":"Hat Man","description":"Gã đội mũ bóng đen","kind":"winged","mode":"watch","seed":"366147460288008941","height":1.15,"speed":1.49,"sight":7.3,"skin":"b1a4a2","cloth":"28404b","hair":"1d2b31","accent":"256e8d","detail":6,"crown":4,"width":0.995},{"id":202,"name":"Black-Eyed Kids","description":"Những đứa trẻ mắt đen","kind":"robed","mode":"watch","seed":"8132883840502143626","height":0.991,"speed":1.87,"sight":10.5,"skin":"907774","cloth":"46242e","hair":"201619","accent":"712b40","detail":7,"crown":0,"width":0.95},{"id":203,"name":"Smiling Man","description":"Gã đàn ông nhảy múa mỉm cười","kind":"masked","mode":"pulse","seed":"14358395473846159429","height":0.883,"speed":1.65,"sight":7.6,"skin":"c8bbac","cloth":"43252e","hair":"1a1315","accent":"ab516c","detail":0,"crown":0,"width":1.098},{"id":204,"name":"Babadook","description":"Quái vật sách tranh","kind":"shadow","mode":"watch","seed":"761291462625042881","height":0.963,"speed":2.03,"sight":10.7,"skin":"a5977f","cloth":"3e1b18","hair":"2b1a19","accent":"924641","detail":3,"crown":3,"width":0.929},{"id":205,"name":"Boogeyman","description":"Ông kẹ phương Tây","kind":"statue","mode":"watch","seed":"6107579254087583116","height":0.875,"speed":1.47,"sight":8.4,"skin":"777a72","cloth":"25293c","hair":"65665f","accent":"29367e","detail":5,"crown":2,"width":1.105},{"id":206,"name":"Krampus","description":"Ác quỷ Giáng sinh","kind":"floating","mode":"drift","seed":"6737418958073268461","height":1.053,"speed":1.48,"sight":9,"skin":"7c7364","cloth":"3c242c","hair":"130d0f","accent":"9c2b4d","detail":7,"crown":3,"width":1.119},{"id":207,"name":"Dracula","description":"Ma cà rồng chúa","kind":"shadow","mode":"crawl","seed":"379612045919396523","height":0.939,"speed":1.59,"sight":8.3,"skin":"b1a78e","cloth":"3f2c2b","hair":"1a1111","accent":"ad3932","detail":7,"crown":1,"width":1.096},{"id":208,"name":"Nosferatu","description":"Ma cà rồng cổ đại","kind":"longneck","mode":"drift","seed":"17295644838589657437","height":1.045,"speed":1.42,"sight":7.1,"skin":"c9afa6","cloth":"335753","hair":"0d1413","accent":"4b938a","detail":1,"crown":1,"width":1.084},{"id":209,"name":"Bathsheba","description":"Phù thủy treo cổ","kind":"aquatic","mode":"watch","seed":"12088396920183786751","height":1.084,"speed":1.68,"sight":6.8,"skin":"94877c","cloth":"3b312b","hair":"110c0a","accent":"7d4d33","detail":5,"crown":0,"width":1.081},{"id":210,"name":"Vecna","description":"Chúa tể thế giới ngược","kind":"robed","mode":"crawl","seed":"11187006875989081925","height":1.116,"speed":1.36,"sight":7.1,"skin":"b6a39f","cloth":"57313d","hair":"160a0e","accent":"782840","detail":0,"crown":2,"width":0.896},{"id":211,"name":"Art the Clown","description":"Gã hề sát nhân câm","kind":"statue","mode":"watch","seed":"3923309937806351384","height":1.003,"speed":1.73,"sight":10.4,"skin":"777a72","cloth":"233a37","hair":"65665f","accent":"447a74","detail":7,"crown":2,"width":1.032},{"id":212,"name":"Jigsaw","description":"Sát nhân trò chơi sinh tử","kind":"robed","mode":"watch","seed":"2420657976682006362","height":0.996,"speed":1.17,"sight":7.5,"skin":"797459","cloth":"181e3d","hair":"1c1e28","accent":"3144ac","detail":2,"crown":1,"width":1.076},{"id":213,"name":"Regan MacNeil","description":"Cô bé bị quỷ ám","kind":"floating","mode":"crawl","seed":"17413132955940025331","height":1.14,"speed":1.98,"sight":11,"skin":"a59885","cloth":"415e5a","hair":"243332","accent":"42b2a5","detail":7,"crown":2,"width":1.028},{"id":214,"name":"Pazuzu","description":"Ác quỷ gió Assyria","kind":"masked","mode":"drift","seed":"10266298312570333776","height":1.104,"speed":1.18,"sight":9.8,"skin":"c8ab95","cloth":"203330","hair":"1c2020","accent":"46a095","detail":5,"crown":1,"width":1.001},{"id":215,"name":"Bagul","description":"Thần ăn linh hồn trẻ em","kind":"floating","mode":"watch","seed":"17184060666553031314","height":0.908,"speed":1.35,"sight":6.4,"skin":"968b80","cloth":"363c59","hair":"090a0f","accent":"5c68a9","detail":4,"crown":1,"width":0.885},{"id":216,"name":"Red Face Demon","description":"Quỷ mặt đỏ","kind":"floating","mode":"watch","seed":"15647569689851227989","height":1.034,"speed":1.81,"sight":6.7,"skin":"9d998a","cloth":"282d46","hair":"15161a","accent":"5b69b5","detail":7,"crown":1,"width":1.086},{"id":217,"name":"Woman in Black","description":"Người phụ nữ áo đen","kind":"robed","mode":"drift","seed":"7048657345148464629","height":1.112,"speed":1.49,"sight":8.3,"skin":"9b968b","cloth":"25252a","hair":"111618","accent":"3c6373","detail":0,"crown":3,"width":1.025},{"id":218,"name":"Nun","description":"Ma sơ","kind":"robed","mode":"drift","seed":"2926582245020347212","height":1.055,"speed":1.33,"sight":10.2,"skin":"a29c8f","cloth":"29413f","hair":"0c1413","accent":"47988f","detail":0,"crown":2,"width":1.04},{"id":219,"name":"Crooked Man","description":"Ông già còng lưng","kind":"floating","mode":"pulse","seed":"18329219203065921894","height":0.879,"speed":1.97,"sight":6.4,"skin":"b5a9a5","cloth":"1f2647","hair":"080910","accent":"404a7d","detail":4,"crown":1,"width":0.994},{"id":220,"name":"Ferryman","description":"Người lái đò âm phủ","kind":"schoolgirl","mode":"patrol","seed":"3080183394930082876","height":1.107,"speed":1.48,"sight":9.2,"skin":"9a8d79","cloth":"634c40","hair":"1f1510","accent":"865a42","detail":6,"crown":2,"width":1.111}]'),Vg={items:zg},ol=Object.assign({"../../Assets/Resources/Ghosts/G001.obj":()=>I(()=>import("./G001-C9q8bZLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G002.obj":()=>I(()=>import("./G002-ComhKvcm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G003.obj":()=>I(()=>import("./G003-CCBQoc3M.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G004.obj":()=>I(()=>import("./G004-CubqztKK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G005.obj":()=>I(()=>import("./G005-CPdvZVfR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G006.obj":()=>I(()=>import("./G006-DzK7yxFj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G007.obj":()=>I(()=>import("./G007-DQnHrOY8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G008.obj":()=>I(()=>import("./G008-r3p9ixBg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G009.obj":()=>I(()=>import("./G009-CTaJ7Gj9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G010.obj":()=>I(()=>import("./G010-BDb8nt0Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G011.obj":()=>I(()=>import("./G011-C3dn-alJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G012.obj":()=>I(()=>import("./G012-Bz842eNY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G013.obj":()=>I(()=>import("./G013-C7LB9NnR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G014.obj":()=>I(()=>import("./G014-CUFP58sd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G015.obj":()=>I(()=>import("./G015-Wf7BhxRi.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G016.obj":()=>I(()=>import("./G016-DptJBgrA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G017.obj":()=>I(()=>import("./G017-BPIBCx_b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G018.obj":()=>I(()=>import("./G018-BJ-9Isdt.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G019.obj":()=>I(()=>import("./G019-D1P0HESY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G020.obj":()=>I(()=>import("./G020-BrLH3iL9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G021.obj":()=>I(()=>import("./G021-BJ_YHVfv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G022.obj":()=>I(()=>import("./G022-B7oQjSZb.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G023.obj":()=>I(()=>import("./G023-Bu249GeM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G024.obj":()=>I(()=>import("./G024-4UNWLLIk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G025.obj":()=>I(()=>import("./G025-CuOdSPVz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G026.obj":()=>I(()=>import("./G026-CcGWOoXI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G027.obj":()=>I(()=>import("./G027-D9RcCpW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G028.obj":()=>I(()=>import("./G028-BBQRwrxP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G029.obj":()=>I(()=>import("./G029-CHY_cVZ3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G030.obj":()=>I(()=>import("./G030-DAFgLKao.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G031.obj":()=>I(()=>import("./G031-CQ9e9zUk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G032.obj":()=>I(()=>import("./G032-GjLu_VJ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G033.obj":()=>I(()=>import("./G033-Csjq1NGh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G034.obj":()=>I(()=>import("./G034-DNmol9xv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G035.obj":()=>I(()=>import("./G035-BpKa0YeT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G036.obj":()=>I(()=>import("./G036-CR7CkM-Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G037.obj":()=>I(()=>import("./G037-B4aToLnn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G038.obj":()=>I(()=>import("./G038-D-ujkD7C.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G039.obj":()=>I(()=>import("./G039-sTgVlWHU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G040.obj":()=>I(()=>import("./G040-FYqK3xD6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G041.obj":()=>I(()=>import("./G041-B1DWCMqu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G042.obj":()=>I(()=>import("./G042-DXHt6hzu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G043.obj":()=>I(()=>import("./G043-D_33waOP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G044.obj":()=>I(()=>import("./G044-Cq8db7pJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G045.obj":()=>I(()=>import("./G045-CI8eify9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G046.obj":()=>I(()=>import("./G046-Dcpzzwjr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G047.obj":()=>I(()=>import("./G047-BBNkeQ6z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G048.obj":()=>I(()=>import("./G048-CRMGBjZd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G049.obj":()=>I(()=>import("./G049-DLnlREZS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G050.obj":()=>I(()=>import("./G050-C9vuf4JC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G051.obj":()=>I(()=>import("./G051-91omNmMa.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G052.obj":()=>I(()=>import("./G052-DVPuHOnM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G053.obj":()=>I(()=>import("./G053-CTWeABOn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G054.obj":()=>I(()=>import("./G054-CC1wP5oc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G055.obj":()=>I(()=>import("./G055-CjVJ8zXy.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G056.obj":()=>I(()=>import("./G056-Be2lnfwS.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G057.obj":()=>I(()=>import("./G057-m2U2DBDJ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G058.obj":()=>I(()=>import("./G058-CS8phUJe.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G059.obj":()=>I(()=>import("./G059-BF3jIkW6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G060.obj":()=>I(()=>import("./G060-BrR_O4iQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G061.obj":()=>I(()=>import("./G061-CaNY_wW_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G062.obj":()=>I(()=>import("./G062-BrSSWA3L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G063.obj":()=>I(()=>import("./G063-B3P2AJqU.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G064.obj":()=>I(()=>import("./G064-DtX5zmSI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G065.obj":()=>I(()=>import("./G065-CoR7IW6K.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G066.obj":()=>I(()=>import("./G066-DPFi1f4a.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G067.obj":()=>I(()=>import("./G067-c9EJAuJW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G068.obj":()=>I(()=>import("./G068-DEQa-aJG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G069.obj":()=>I(()=>import("./G069-CPQuiziK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G070.obj":()=>I(()=>import("./G070-CraeRutv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G071.obj":()=>I(()=>import("./G071-Bfof1GEs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G072.obj":()=>I(()=>import("./G072-iXPhUOcM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G073.obj":()=>I(()=>import("./G073-BXENyca1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G074.obj":()=>I(()=>import("./G074-VYRe8JZ2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G075.obj":()=>I(()=>import("./G075-BItUL__L.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G076.obj":()=>I(()=>import("./G076-Ch22zK2-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G077.obj":()=>I(()=>import("./G077-CyvB_ORK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G078.obj":()=>I(()=>import("./G078-BvxZMkKv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G079.obj":()=>I(()=>import("./G079-cD-wGMUn.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G080.obj":()=>I(()=>import("./G080-Bym41VJV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G081.obj":()=>I(()=>import("./G081-DjA1Z6cV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G082.obj":()=>I(()=>import("./G082-DxIwDvbr.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G083.obj":()=>I(()=>import("./G083-CNLJvKC8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G084.obj":()=>I(()=>import("./G084-BgJnP8Wm.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G085.obj":()=>I(()=>import("./G085-DkhrChfl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G086.obj":()=>I(()=>import("./G086-TPLNnGRq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G087.obj":()=>I(()=>import("./G087-NX_u7jbv.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G088.obj":()=>I(()=>import("./G088-mNr7Y5xO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G089.obj":()=>I(()=>import("./G089-DW2gaz3P.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G090.obj":()=>I(()=>import("./G090-L32NoO31.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G091.obj":()=>I(()=>import("./G091-BdjKtEN2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G092.obj":()=>I(()=>import("./G092-BAAk9VIB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G093.obj":()=>I(()=>import("./G093-DHADxHcP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G094.obj":()=>I(()=>import("./G094-DsT5PVK9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G095.obj":()=>I(()=>import("./G095-D7GMuCgH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G096.obj":()=>I(()=>import("./G096-CvqL0eqM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G097.obj":()=>I(()=>import("./G097-DL3aCk8Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G098.obj":()=>I(()=>import("./G098-041nGckV.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G099.obj":()=>I(()=>import("./G099-3SodxjhX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G100.obj":()=>I(()=>import("./G100-DcVgV2Tu.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G101.obj":()=>I(()=>import("./G101-Cg0erGF2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G102.obj":()=>I(()=>import("./G102-CUvtfTY4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G103.obj":()=>I(()=>import("./G103-CqHY0IyW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G104.obj":()=>I(()=>import("./G104-CQ2izn57.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G105.obj":()=>I(()=>import("./G105-BufBsxc-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G106.obj":()=>I(()=>import("./G106-tGZjMOdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G107.obj":()=>I(()=>import("./G107-CKLieTz1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G108.obj":()=>I(()=>import("./G108-DhpKe8Og.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G109.obj":()=>I(()=>import("./G109-h9uMNw4j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G110.obj":()=>I(()=>import("./G110-CvByoF42.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G111.obj":()=>I(()=>import("./G111-CbbPfXph.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G112.obj":()=>I(()=>import("./G112-BI7Id0_O.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G113.obj":()=>I(()=>import("./G113-BrMXZm7b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G114.obj":()=>I(()=>import("./G114-DLanEUBp.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G115.obj":()=>I(()=>import("./G115-CDNZvvb6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G116.obj":()=>I(()=>import("./G116-B9Px3ASO.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G117.obj":()=>I(()=>import("./G117-CZBBs5iM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G118.obj":()=>I(()=>import("./G118-BIoc6hTQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G119.obj":()=>I(()=>import("./G119-CwPcFM_X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G120.obj":()=>I(()=>import("./G120-RsO7_xyX.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G121.obj":()=>I(()=>import("./G121-DULD4jvB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G122.obj":()=>I(()=>import("./G122-BPWrjTPj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G123.obj":()=>I(()=>import("./G123-1XPf_VT-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G124.obj":()=>I(()=>import("./G124-CF6A1zfC.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G125.obj":()=>I(()=>import("./G125-BJxiXTkj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G126.obj":()=>I(()=>import("./G126-B9ZzkqB7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G127.obj":()=>I(()=>import("./G127-B_pB1SEl.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G128.obj":()=>I(()=>import("./G128-qOg3Dero.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G129.obj":()=>I(()=>import("./G129-C6Hb2Pn5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G130.obj":()=>I(()=>import("./G130-B1RntoO1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G131.obj":()=>I(()=>import("./G131-Dcw7WYo4.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G132.obj":()=>I(()=>import("./G132-DfRor6lR.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G133.obj":()=>I(()=>import("./G133-VuWzgJOY.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G134.obj":()=>I(()=>import("./G134-D2jqT9Sc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G135.obj":()=>I(()=>import("./G135-BJnWBlwA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G136.obj":()=>I(()=>import("./G136-BV65aWRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G137.obj":()=>I(()=>import("./G137-TrTYOaek.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G138.obj":()=>I(()=>import("./G138-B3xknM0X.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G139.obj":()=>I(()=>import("./G139-BOVeKoZj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G140.obj":()=>I(()=>import("./G140-CDQCc9M8.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G141.obj":()=>I(()=>import("./G141-B3Bj3jOD.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G142.obj":()=>I(()=>import("./G142-fSnLiI2S.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G143.obj":()=>I(()=>import("./G143-B7L0DP6I.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G144.obj":()=>I(()=>import("./G144-CS64EON6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G145.obj":()=>I(()=>import("./G145-BmffH5aq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G146.obj":()=>I(()=>import("./G146-Cuh5aT0Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G147.obj":()=>I(()=>import("./G147-D2E8s9HG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G148.obj":()=>I(()=>import("./G148-NN3w4FDz.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G149.obj":()=>I(()=>import("./G149-DRjWze_o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G150.obj":()=>I(()=>import("./G150-BpOLpC9F.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G151.obj":()=>I(()=>import("./G151-Dw8YxJ2o.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G152.obj":()=>I(()=>import("./G152-Bv59yfkx.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G153.obj":()=>I(()=>import("./G153-CKighyZc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G154.obj":()=>I(()=>import("./G154-CdIOMaO9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G155.obj":()=>I(()=>import("./G155-hcI-jTz0.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G156.obj":()=>I(()=>import("./G156-DlyfkBft.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G157.obj":()=>I(()=>import("./G157-D31JPxve.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G158.obj":()=>I(()=>import("./G158-CvKqeI2Z.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G159.obj":()=>I(()=>import("./G159-B_7sXsJf.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G160.obj":()=>I(()=>import("./G160-CWixjVLT.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G161.obj":()=>I(()=>import("./G161-Cq7aNbu-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G162.obj":()=>I(()=>import("./G162-DokxeEUc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G163.obj":()=>I(()=>import("./G163-BaNXF0KP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G164.obj":()=>I(()=>import("./G164-_tewHZwW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G165.obj":()=>I(()=>import("./G165-Bw5RZIz9.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G166.obj":()=>I(()=>import("./G166-DvAMtAlg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G167.obj":()=>I(()=>import("./G167-3vcpI0d2.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G168.obj":()=>I(()=>import("./G168-xLc7prpK.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G169.obj":()=>I(()=>import("./G169-Bto6d7M3.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G170.obj":()=>I(()=>import("./G170-CiIZ_TFd.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G171.obj":()=>I(()=>import("./G171-Cl4rNhzB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G172.obj":()=>I(()=>import("./G172-BiSOxvHQ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G173.obj":()=>I(()=>import("./G173-CXpqZzu_.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G174.obj":()=>I(()=>import("./G174-BBs-E7_q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G175.obj":()=>I(()=>import("./G175-Bcc_LA0-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G176.obj":()=>I(()=>import("./G176-5KPwQDoI.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G177.obj":()=>I(()=>import("./G177-D4vqv91B.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G178.obj":()=>I(()=>import("./G178-CKSdDfGP.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G179.obj":()=>I(()=>import("./G179-t_QNo8Th.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G180.obj":()=>I(()=>import("./G180-DogiqJ0j.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G181.obj":()=>I(()=>import("./G181-DzniELhh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G182.obj":()=>I(()=>import("./G182-C-0Iw_lk.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G183.obj":()=>I(()=>import("./G183-C3HSdeJH.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G184.obj":()=>I(()=>import("./G184-DZVENAdN.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G185.obj":()=>I(()=>import("./G185-D4AdlmRG.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G186.obj":()=>I(()=>import("./G186-Cg33dbIh.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G187.obj":()=>I(()=>import("./G187-Nc9po9gW.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G188.obj":()=>I(()=>import("./G188-Af8nNAQ6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G189.obj":()=>I(()=>import("./G189-DXVUYUM-.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G190.obj":()=>I(()=>import("./G190-BQi78HQA.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G191.obj":()=>I(()=>import("./G191-BQbMpkoj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G192.obj":()=>I(()=>import("./G192-CqbQZ4fw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G193.obj":()=>I(()=>import("./G193-DjdJ03Bs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G194.obj":()=>I(()=>import("./G194-D91Vg0Zs.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G195.obj":()=>I(()=>import("./G195-B8I4OeLc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G196.obj":()=>I(()=>import("./G196-BxYMJyiZ.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G197.obj":()=>I(()=>import("./G197-Ci2SxjM1.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G198.obj":()=>I(()=>import("./G198-C6-HHDM6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G199.obj":()=>I(()=>import("./G199-BkilWcBo.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G200.obj":()=>I(()=>import("./G200-P34stwwq.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G201.obj":()=>I(()=>import("./G201-e2ge0vD5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G202.obj":()=>I(()=>import("./G202-BW7QBvE6.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G203.obj":()=>I(()=>import("./G203-CZt9tiNj.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G204.obj":()=>I(()=>import("./G204-DpWr2Tut.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G205.obj":()=>I(()=>import("./G205-CU62uS3T.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G206.obj":()=>I(()=>import("./G206-DuZupjo5.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G207.obj":()=>I(()=>import("./G207-y6QzuJq7.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G208.obj":()=>I(()=>import("./G208-CZjsMkoB.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G209.obj":()=>I(()=>import("./G209-C9nJO1Bw.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G210.obj":()=>I(()=>import("./G210-fpcs6j-p.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G211.obj":()=>I(()=>import("./G211-GlK2xH8b.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G212.obj":()=>I(()=>import("./G212-yxg__m86.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G213.obj":()=>I(()=>import("./G213-CSwijJSM.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G214.obj":()=>I(()=>import("./G214-qvX_qN9l.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G215.obj":()=>I(()=>import("./G215-DBeHdO9Q.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G216.obj":()=>I(()=>import("./G216-BNJa6BCc.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G217.obj":()=>I(()=>import("./G217-BVScR25N.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G218.obj":()=>I(()=>import("./G218-Cb7e--vg.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G219.obj":()=>I(()=>import("./G219-CXze8f-A.js"),[],import.meta.url).then(n=>n.default),"../../Assets/Resources/Ghosts/G220.obj":()=>I(()=>import("./G220-D0GeBthJ.js"),[],import.meta.url).then(n=>n.default)}),Js=new Map,Ii=Vg.items;new URL(""+new URL("Student-mIC0_cjU.obj",import.meta.url).href,import.meta.url).href;function Hg(n){const t={Skin:n.skin,Cloth:n.cloth,Hair:n.hair,Accent:n.accent,Top:"d6d1c5",Lips:"79534f",HairLight:"30272b",Eyes:"d9c8a0",Bone:"a49b91",Metal:"766b62",Shadow:"211b23"};return Object.fromEntries(Object.entries(t).map(([e,i])=>[e,new Le({color:"#"+i,roughness:e==="Hair"?.68:.85,metalness:e==="Metal"?.35:.02,emissive:e==="Eyes"?"#382518":"#000000",emissiveIntensity:.35})]))}async function Ca(n){if(n.id===1)return Ra("hanako");const t="G"+String(n.id).padStart(3,"0");if(!Js.has(t)){const e="../../Assets/Resources/Ghosts/"+t+".obj",i=(async()=>{if(!ol[e])throw new Error("Missing "+t);const s=await ol[e](),r=await fetch(s);if(!r.ok)throw new Error("Cannot load "+t);const o=new Bg().parse(await r.text()),a=Hg(n);return o.traverse(l=>{if(!l.isMesh)return;const c=h=>a[h.name.split("_").at(-1)]||a.Cloth;l.material=Array.isArray(l.material)?l.material.map(c):c(l.material),l.castShadow=!0,l.receiveShadow=!0,Ig(l)}),Ug(o,n),o})();Js.set(t,i),i.catch(()=>Js.delete(t))}return(await Js.get(t)).clone(!0)}async function Wg(n="student"){return Ra(n)}function nh(n){const t=n.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),i=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER);return/swiftshader|llvmpipe|software|swrast/i.test(i||"")}class Xg{constructor(){this.volume=.65,this.ctx=null,this.active=!1}start(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume*.35,this.master.connect(e.destination);const i=e.sampleRate*4,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);let o=0,a=429;for(let f=0;f<i;f++){a=Math.imul(a,1664525)+1013904223>>>0;const u=a/2147483648-1,m=f/e.sampleRate;o=.96*o+.04*u;const _=Math.min(1,f/300,(i-1-f)/300);r[f]=(o*.26+Math.sin(2*Math.PI*47*m)*.05+Math.sin(2*Math.PI*63*m)*.025)*_}this.air=e.createBufferSource(),this.air.buffer=s,this.air.loop=!0,this.airGain=e.createGain(),this.airGain.gain.value=.45,this.air.connect(this.airGain),this.airGain.connect(this.master),this.air.start();const l=e.createBuffer(1,i,e.sampleRate),c=l.getChannelData(0);let h=0;for(let f=0;f<i;f++){a=Math.imul(a,1664525)+1013904223>>>0;const u=a/2147483648-1,m=f/e.sampleRate;h=.91*h+.09*u;const _=Math.min(1,f/500,(i-1-f)/500);c[f]=(u-h)*(.12+.025*Math.sin(2*Math.PI*.5*m))*_}this.rain=e.createBufferSource(),this.rain.buffer=l,this.rain.loop=!0;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=3800,this.rainGain=e.createGain(),this.rainGain.gain.value=.28,this.rain.connect(d),d.connect(this.rainGain),this.rainGain.connect(this.master),this.rain.start()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.active=!0,this.airGain?.gain.setTargetAtTime(.45,this.ctx.currentTime,.15),this.rainGain?.gain.setTargetAtTime(.28,this.ctx.currentTime,.15)}pause(){this.active=!1,this.ctx&&(this.airGain.gain.setTargetAtTime(.03,this.ctx.currentTime,.18),this.rainGain?.gain.setTargetAtTime(.06,this.ctx.currentTime,.18))}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.ctx&&this.master.gain.setTargetAtTime(this.volume*.35,this.ctx.currentTime,.04)}play(t){if(!this.ctx)return;const e=this.ctx,i=e.currentTime,s={step:[95,48,.16,"triangle",.35],seal:[480,710,.46,"sine",.26],fear:[83,49,.65,"triangle",.34],door:[110,42,.8,"triangle",.32],ui:[560,480,.1,"sine",.16]},[r,o,a,l,c]=s[t]||s.ui,h=e.createOscillator(),d=e.createGain();h.type=l,h.frequency.setValueAtTime(r,i),h.frequency.exponentialRampToValueAtTime(o,i+a),d.gain.setValueAtTime(.001,i),d.gain.exponentialRampToValueAtTime(c,i+.015),d.gain.exponentialRampToValueAtTime(.001,i+a),h.connect(d),d.connect(this.master),h.start(i),h.stop(i+a+.02),h.onended=()=>{h.disconnect(),d.disconnect()}}}const bi=(n,t,e)=>Math.max(t,Math.min(e,n)),Zs=(n,t,e)=>new D(n,t,e);function Ei(n,t){try{const e=localStorage.getItem("school-"+n);return e===null?t:Number(e)}catch{return t}}function Ai(n,t){try{localStorage.setItem("school-"+n,String(t))}catch{}}class jg{constructor(t,e,i,s){this.profile=t,this.world=e,this.pos={...i},this.target={...i},this.patrol=e.nav.nodes[t.id%e.nav.nodes.length],this.rng=Oe(t.id*71),this.decision=0,this.pulse=7+t.id%5,this.root=new ye,this.root.position.set(i.x,0,i.z),s.add(this.root),this.model=null,Ca(t).then(r=>{this.dead||(this.model=r,this.root.add(r))}).catch(console.error)}tick(t,e,i,s){const r=this.profile,o=this.world,a=this.pos;let l=Ke(a,e);const c=a.x-e.x,h=a.z-e.z,d=o.visible(a,e)&&l<15&&(c*i.x+h*i.z)/Math.max(.01,l)>.68;if(this.pulse-=t,r.mode==="pulse"&&this.pulse<=0&&(this.pulse=7+r.id%5,!d))for(let f=0;f<o.nav.nodes.length;f++){const u=o.nav.nodes[(f+r.id+Math.floor(this.rng()*o.nav.nodes.length))%o.nav.nodes.length],m=Ke(u,e);if(m>5&&m<12&&((u.x-e.x)*i.x+(u.z-e.z)*i.z)/m<.25){this.pos={...u},this.root.position.set(u.x,0,u.z);break}}if(this.decision-=t,this.decision<=0){this.decision=.55;let f=o.visible(this.pos,e)&&Ke(this.pos,e)<r.sight;r.mode==="drift"&&(f=Ke(this.pos,e)<r.sight*.75),Ke(this.pos,this.patrol)<.7&&(this.patrol=o.nav.nodes[Math.floor(this.rng()*o.nav.nodes.length)]),this.target=o.next(this.pos,f?e:this.patrol)}if(!((r.mode==="watch"||r.mode==="still")&&d)){let f=r.speed*(r.mode==="crawl"?1.2*(s?1.12:1):r.mode==="drift"?.72:1);const u=this.target.x-this.pos.x,m=this.target.z-this.pos.z,_=Math.hypot(u,m);if(_>.025){const g=Math.min(_,f*t),p={x:this.pos.x+u/_*g,z:this.pos.z+m/_*g};o.visible(this.pos,p)&&(this.pos=p);const E=Math.atan2(u,m),M=this.root.rotation.y,x=Math.atan2(Math.sin(E-M),Math.cos(E-M));this.root.rotation.y+=x*Math.min(1,t*5)}}this.root.position.set(this.pos.x,0,this.pos.z),this.model&&(this.model.position.y=.03*Math.sin(performance.now()*.003+r.id))}dispose(t){this.dead=!0,t.remove(this.root)}}class qg{constructor(t,e={}){this.canvas=t,this.cb=e,this.mode="title",this.generation=0,this.keys=new Set,this.scene=new Pl,this.scene.background=new kt(1385515),this.scene.fog=new pa(1385515,.027),this.camera=new Pe(64,1,.055,85),this.camera.rotation.order="YXZ",this.renderer=new Zl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.software=nh(this.renderer),this.quality=Ei("quality",this.software||matchMedia("(pointer: coarse)").matches?0:1)?1:0,this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1)),this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.type=hl,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=na,this.renderer.toneMappingExposure=1.13,this.renderer.outputColorSpace=ge,this.scene.add(new Hl(11127509,5325112,1));const i=new Jo(11586521,1.35);i.position.set(7,14,-16),i.target.position.set(0,0,-8),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-19,right:19,top:22,bottom:-22,near:.5,far:50}),i.shadow.camera.updateProjectionMatrix(),i.shadow.bias=-6e-4,i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,this.scene.add(i,i.target),this.moon=i,this.torch=new wu(16769457,78,21,Math.PI/5,.45,2),this.torch.castShadow=!0,this.torch.shadow.mapSize.set(512,512),this.torch.shadow.bias=-.001,this.scene.add(this.torch,this.torch.target),this.sealLight=new rr(16758108,3.2,4,2),this.sealLight.visible=!1,this.scene.add(this.sealLight),this.scene.add(this.camera),this.hand=this.makeHand(),this.camera.add(this.hand),this.student=new ye,this.scene.add(this.student),this.outfit=bi(Math.round(Ei("outfit",0)),0,Nn.length-1),this.setOutfit(this.outfit),this.audio=new Xg,this.audio.setVolume(Ei("volume",.65)),this.sensitivity=Ei("sensitivity",1.7),this.agents=[],this.seals=[],this.world=null,this.titleGroup=null,this.sealGroup=null,this.locked=!1,this.drag=!1,this.last=performance.now(),this.resize=()=>{const s=innerWidth,r=innerHeight;this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix()},addEventListener("resize",this.resize),this.resize(),addEventListener("keydown",s=>this.key(s,!0)),addEventListener("keyup",s=>this.key(s,!1)),addEventListener("blur",()=>{this.keys.clear(),this.mode==="playing"&&this.requestPause()}),document.addEventListener("pointerlockchange",()=>{const s=document.pointerLockElement===t;this.locked&&!s&&this.mode==="playing"&&this.requestPause(),this.locked=s}),document.addEventListener("mousemove",s=>{if(this.mode==="playing"&&(this.locked||this.drag)){const r=.00135*this.sensitivity;this.yaw-=s.movementX*r,this.pitch=bi(this.pitch-s.movementY*r,-1.4,1.4)}}),t.addEventListener("pointerdown",s=>{this.mode==="playing"&&(this.drag=!0,s.pointerType==="mouse"&&this.lock())}),addEventListener("pointerup",()=>this.drag=!1),this.title(),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setQuality(t){this.quality=t?1:0,Ai("quality",this.quality),this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.software?this.quality?1:.85:this.quality?1.35:1)),this.renderer.shadowMap.enabled=!!this.quality,this.renderer.shadowMap.needsUpdate=!0,this.resize()}setOutfit(t){this.outfit=bi(t,0,Nn.length-1),Ai("outfit",this.outfit);const e=this.outfit;Wg(Nn[e].id).then(i=>{e===this.outfit&&(this.student.clear(),this.student.add(i))}).catch(console.error)}makeHand(){const t=new ye,e=(f,u,m=0)=>new Le({color:f,roughness:u,metalness:m}),i=e(2503738,.37,.55),s=e(9207914,.38,.62),r=e(1383971,.88),o=e(3427163,.9),a=e(13148040,.8),l=new Le({color:13809802,emissive:16764556,emissiveIntensity:1.2,roughness:.25}),c=(f,u,m,_,g)=>{const p=new re(f,u);return p.position.set(m,_,g),t.add(p),p},h=(f,u,m,_,g)=>{const p=c(new Vi(f,u,m,20),_,0,0,g);return p.rotation.x=Math.PI/2,p};h(.042,.042,.25,i,0),h(.064,.044,.065,i,-.115),h(.065,.065,.025,s,-.153),h(.052,.052,.004,l,-.167),h(.048,.048,.025,r,.115);for(let f=0;f<7;f++)h(.046,.046,.007,f%3===0?s:r,-.075+f*.027);const d=(f,u,m,_)=>{const g=Zs(...f),p=Zs(...u),E=p.clone().sub(g),M=c(new _a(m,E.length(),4,10),_,0,0,0);M.position.copy(g).addScaledVector(E,.5),M.quaternion.setFromUnitVectors(Zs(0,1,0),E.normalize())};d([.075,-.1,.26],[.05,-.055,.08],.065,o),d([.048,-.055,.12],[.032,-.035,.035],.055,a);for(let f=0;f<4;f++){const u=.075-f*.041;d([.058,-.05,u],[.065,.005,u-.008],.016,a),d([.065,.005,u-.008],[.023,.037,u-.012],.014,a)}return d([0,-.057,.084],[-.046,-.018,.058],.022,a),d([-.046,-.018,.058],[-.039,.018,.015],.018,a),t.userData.lens=l,t.position.set(.34,-.3,-.63),t}clear(){this.generation++,this.renderer.shadowMap.needsUpdate=!0,this.moon.shadow.needsUpdate=!0,this.sealLight.visible=!1,this.world&&this.world.dispose(this.scene),this.world=null;for(const t of this.agents)t.dispose(this.scene);this.agents=[],this.titleGroup&&this.scene.remove(this.titleGroup),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.titleRim&&(this.scene.remove(this.titleRim),this.titleRim=null),this.titleGroup=null,this.sealGroup&&(this.scene.remove(this.sealGroup),this.sealGroup.traverse(t=>{t.isMesh&&(t.geometry.dispose(),t.material.dispose())})),this.sealGroup=null,this.seals=[]}title(){this.mode="title",this.clear(),this.floor=1,this.world=new Zc(this.scene,1),this.titleGroup=new ye,this.scene.add(this.titleGroup),this.titleGroup.position.set(-1.14,0,-20),this.titleGroup.rotation.y=Math.PI;const t=new rr(16762256,15,7,2);t.position.set(-.6,2.55,-21.8),this.scene.add(t),this.titleLight=t;const e=new rr(8899039,13,6,2);e.position.set(-2.1,2.2,-18.9),this.scene.add(e),this.titleRim=e;const i=this.generation;Ca(Ii[0]).then(s=>{i===this.generation&&(this.titleGroup.add(s),this.renderer.shadowMap.needsUpdate=!0)}).catch(console.error),this.camera.position.set(.2,1.38,-23),this.camera.rotation.set(0,Math.PI,0),this.camera.fov=49,this.camera.updateProjectionMatrix(),this.hand.visible=!1,this.student.visible=!1,this.torch.visible=!1,this.audio.pause(),this.unlock()}start(t=-1){this.trial=t,this.run=Ei("runs",0),Ai("runs",this.run+1),this.floor=1,this.elapsed=0,this.fear=0,this.stamina=100,this.battery=100,this.flashlight=!0,this.third=!1,this.mode="playing",this.keys.clear(),this.camera.fov=65,this.camera.updateProjectionMatrix(),this.titleLight&&(this.scene.remove(this.titleLight),this.titleLight=null),this.audio.start(),this.setupFloor(),this.lock()}setupFloor(){this.clear(),this.world=new Zc(this.scene,this.floor),this.pos={...$o},this.yaw=Math.PI,this.pitch=0,this.found=0,this.fear=0,this.stepClock=0,this.warnClock=0,this.bob=0,this.prompt=null;const t=fg(this.run,this.floor,Ii.length,this.trial);this.sealGroup=new ye,this.scene.add(this.sealGroup);for(const i of t.seals){const s=this.world.spots[i],r=new ye;r.position.set(s.x,1.1,s.z),this.sealGroup.add(r);const o=new Le({color:16041082,emissive:9986344,emissiveIntensity:2}),a=new re(new ba(.25),o);r.add(a);const l=new re(new gr(.34,.017,5,24),o);l.rotation.x=Math.PI/2,r.add(l),this.seals.push({index:i,pos:s,root:r,collected:!1})}const e=Oe(1301+this.run*31+this.floor*71);for(const i of t.ghosts){let s=this.world.nav.nodes[1];for(let r=0;r<50;r++){const o=this.world.nav.nodes[Math.floor(e()*this.world.nav.nodes.length)];if(Ke(o,$o)>14&&Math.abs(o.x)>4){s=o;break}}this.agents.push(new jg(Ii[i],this.world,s,this.scene))}this.updateCamera(0,!1)}lock(){if(!matchMedia("(pointer: coarse)").matches)try{const t=this.canvas.requestPointerLock?.();t?.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement===this.canvas&&document.exitPointerLock()}requestPause(t="pause"){this.mode==="playing"&&(this.mode="paused",this.keys.clear(),this.unlock(),this.audio.pause(),this.cb.pause?.(t))}resume(){this.mode="playing",this.keys.clear(),this.audio.start(),this.lock()}key(t,e){if(this.mode==="playing"){if(["Tab","Escape","Space"].includes(t.code)&&t.preventDefault(),["Tab","Escape"].includes(t.code)&&t.stopImmediatePropagation(),!e){this.keys.delete(t.code);return}this.keys.add(t.code),!t.repeat&&(t.code==="Escape"&&this.requestPause(),t.code==="Tab"&&this.requestPause("map"),t.code==="KeyF"&&this.battery>0&&(this.flashlight=!this.flashlight),t.code==="KeyV"&&(this.third=!this.third),t.code==="KeyE"&&this.interact())}}interact(){if(this.prompt==="exit"){if(this.audio.play("door"),this.floor===Ql||this.trial>=0){this.finish(!0);return}this.floor++,this.setupFloor(),this.cb.toast?.("Đã đến tầng "+this.floor);return}if(typeof this.prompt=="number"){const t=this.seals[this.prompt];t&&!t.collected&&(t.collected=!0,t.root.visible=!1,this.found++,this.fear=Math.max(0,this.fear-.12),this.audio.play("seal"),this.cb.toast?.("Đã thu thập ấn · "+this.found+" / "+Li))}}finish(t){this.mode="end",this.keys.clear(),this.unlock(),this.audio.pause(),t&&Ai("completed",Ei("completed",0)+1),this.cb.end?.({won:t,floor:this.floor,elapsed:this.elapsed,trial:this.trial})}updateCamera(t,e){const i={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},s={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)},r=Zs(this.pos.x,1.55+(e?Math.sin(this.bob)*.028:0),this.pos.z);this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ");const o=this.camera.getWorldDirection(new D);if(this.third){let a={x:r.x-i.x*3.05+s.x*.58,z:r.z-i.z*3.05+s.z*.58},l=1;for(;l>.08&&!this.world.visible(this.pos,a);)l-=.07,a={x:r.x+(-i.x*3.05+s.x*.58)*l,z:r.z+(-i.z*3.05+s.z*.58)*l};this.camera.position.set(a.x,r.y+.08*l,a.z)}else this.camera.position.copy(r);return this.student.visible=this.third,this.student.position.set(this.pos.x,e?Math.abs(Math.sin(this.bob))*.024:0,this.pos.z),this.student.rotation.y=this.yaw+Math.PI,this.walkAmount=lr.damp(this.walkAmount||0,e?.25:0,9,t),this.third&&Lg(this.student.children[0],this.bob||0,this.walkAmount),this.hand.visible=!this.third,this.hand.userData.lens.emissiveIntensity=this.flashlight&&this.battery>0?1.2:0,this.hand.position.y=-.3+(e?Math.sin(this.bob)*.012:0),this.torch.position.copy(r),this.torch.target.position.copy(r).addScaledVector(o,12),this.torch.visible=this.flashlight&&this.battery>0,{x:o.x,z:o.z}}update(t,e){if(this.mode==="title"){const M=innerWidth<innerHeight*.8,x=M?40:49;this.camera.fov!==x&&(this.camera.fov=x,this.camera.updateProjectionMatrix()),M?(this.camera.position.set(-1.14,1.38,-23),this.camera.lookAt(-1.14,1.3,-20)):(this.camera.position.set(.2+Math.sin(e*3e-4)*.025,1.38,-23),this.camera.lookAt(-.3,1.25,-14)),this.titleGroup&&(this.titleGroup.position.y=.006*Math.sin(e*.0018));return}if(this.mode!=="playing")return;this.elapsed+=t;const i=M=>this.keys.has(M),s={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)},r={x:Math.cos(this.yaw),z:-Math.sin(this.yaw)};let o=(i("KeyD")?1:0)-(i("KeyA")?1:0),a=(i("KeyW")?1:0)-(i("KeyS")?1:0);const l=Math.hypot(o,a);l>1&&(o/=l,a/=l);const c=l>0,h=c&&(i("ShiftLeft")||i("ShiftRight"))&&this.stamina>2;this.stamina=bi(this.stamina+(h?-25:15)*t,0,100),this.battery=bi(this.battery+(this.flashlight?-2.1:5.5)*t,0,100),this.battery<=0&&(this.flashlight=!1);const d=(h?5.1:3.05)*t,f=(r.x*o+s.x*a)*d,u=(r.z*o+s.z*a)*d;this.world.canMove(this.pos.x+f,this.pos.z)&&(this.pos.x+=f),this.world.canMove(this.pos.x,this.pos.z+u)&&(this.pos.z+=u),c?(this.bob+=t*(h?13:9),this.stepClock-=t,this.stepClock<=0&&(this.audio.play("step"),this.stepClock=h?.32:.49)):this.stepClock=0;const m=this.updateCamera(t,c);let _=100;for(const M of this.agents)M.tick(t,this.pos,m,h),this.world.visible(M.pos,this.pos)&&(_=Math.min(_,Ke(M.pos,this.pos)));const g=_<3.2?(1-_/3.2)*.75:-.18;if(this.fear=bi(this.fear+g*t,0,1),this.warnClock-=t,_<5.5&&this.warnClock<=0&&(this.audio.play("fear"),this.warnClock=3.5),this.fear>=1){this.finish(!1);return}this.prompt=null;let p=6;this.sealLight.visible=!1;for(const M of this.seals)!M.collected&&Ke(this.pos,M.pos)<p&&(p=Ke(this.pos,M.pos),this.sealLight.position.set(M.pos.x,1.3,M.pos.z),this.sealLight.visible=!0);let E=2.2;this.seals.forEach((M,x)=>{if(M.collected)return;M.root.rotation.y=e*.001*.8+x,M.root.position.y=1.1+Math.sin(e*.002+x)*.06;const A=M.pos.x-this.pos.x,T=M.pos.z-this.pos.z,P=Math.hypot(A,T);P<E&&(A*m.x+T*m.z)/Math.max(.01,P)>.45&&this.world.visible(this.pos,M.pos)&&(E=P,this.prompt=x)}),Ke(this.pos,$l)<2.35&&(this.prompt=this.found===Li?"exit":"need"),this.cb.hud?.(this)}frame(t){const e=Math.min(.05,Math.max(0,(t-this.last)/1e3));this.last=t,this.update(e,t),this.world?.tick(t*.001);const i=["archive","wardrobe-screen","dialog"].some(r=>!document.getElementById(r).hidden),s=this.mode==="playing"?this.software?50:0:this.mode==="title"?i?1e3:65:300;(t-(this.renderedAt||0)>=s||this.quality&&this.renderer.shadowMap.needsUpdate)&&(this.mode==="playing"&&this.quality&&t-(this.shadowAt||0)>50&&(this.renderer.shadowMap.needsUpdate=!0,this.shadowAt=t),this.renderer.render(this.scene,this.camera),this.renderedAt=t),requestAnimationFrame(this.frame)}}function Yg(n){const t=document.getElementById("touch-controls"),e=document.getElementById("joystick");let i=null,s=null,r=0,o=0;const a=["KeyW","KeyS","KeyA","KeyD"];function l(){for(const h of a)n.keys.delete(h);i=null,e.firstElementChild.style.transform=""}function c(h){const d=e.getBoundingClientRect(),f=h.clientX-d.left-d.width/2,u=h.clientY-d.top-d.height/2,m=d.width*.32,_=Math.hypot(f,u),g=_>m?m/_:1;e.firstElementChild.style.transform="translate("+f*g+"px,"+u*g+"px)";for(const p of a)n.keys.delete(p);u<-m*.24&&n.keys.add("KeyW"),u>m*.24&&n.keys.add("KeyS"),f<-m*.24&&n.keys.add("KeyA"),f>m*.24&&n.keys.add("KeyD")}e.addEventListener("pointerdown",h=>{n.mode==="playing"&&(i=h.pointerId,e.setPointerCapture(h.pointerId),c(h),h.preventDefault())}),e.addEventListener("pointermove",h=>{h.pointerId===i&&c(h)});for(const h of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(h,d=>{d.pointerId===i&&l()});n.canvas.addEventListener("pointerdown",h=>{h.pointerType!=="touch"||n.mode!=="playing"||s!==null||(s=h.pointerId,r=h.clientX,o=h.clientY,n.canvas.setPointerCapture(h.pointerId))}),n.canvas.addEventListener("pointermove",h=>{h.pointerId!==s||n.mode!=="playing"||(n.yaw-=(h.clientX-r)*.004,n.pitch=Math.max(-1.4,Math.min(1.4,n.pitch-(h.clientY-o)*.004)),r=h.clientX,o=h.clientY)});for(const h of["pointerup","pointercancel","lostpointercapture"])n.canvas.addEventListener(h,d=>{d.pointerId===s&&(s=null)});return t.addEventListener("click",h=>{const d=h.target.closest("[data-touch]")?.dataset.touch;!d||n.mode!=="playing"||(d==="pause"&&n.requestPause(),d==="map"&&n.requestPause("map"),d==="light"&&n.battery>0&&(n.flashlight=!n.flashlight),d==="view"&&(n.third=!n.third),d==="use"&&n.interact())}),h=>{t.hidden=!h,h||(l(),s=null)}}const Kg={schoolgirl:"Học sinh",crawler:"Bò thấp",robed:"Áo choàng",statue:"Tượng",screen:"Màn hình",floating:"Lơ lửng",beast:"Thú",longneck:"Cổ dài",masked:"Mặt nạ",doll:"Búp bê",shadow:"Bóng tối",aquatic:"Thủy vực",tall:"Cao lớn",winged:"Có cánh",skeletal:"Khung xương",child:"Trẻ nhỏ"},Jg={watch:"Dừng khi bị quan sát",still:"Dừng khi bị quan sát",crawl:"Bò, tăng tốc khi bạn chạy",pulse:"Dịch chuyển theo chu kỳ",drift:"Di chuyển chậm, áp sát",patrol:"Tuần tra và bám theo"};class al{constructor(t){this.canvas=t,this.renderer=new Zl({canvas:t,antialias:!0,alpha:!0}),this.software=nh(this.renderer),this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.software?1:1.5)),this.renderer.outputColorSpace=ge,this.renderer.toneMapping=na,this.renderer.toneMappingExposure=1.12,this.scene=new Pl,this.camera=new Pe(36,1,.05,60),this.scene.add(new Hl(13163747,5521973,1.45));const e=new Jo(16766113,2.5);e.position.set(3,5,4),this.scene.add(e);const i=new Jo(8632521,3);i.position.set(-3,3,-3),this.scene.add(i);const s=new re(new Vi(.91,.96,.085,64),new Le({color:3425096,roughness:.43,metalness:.35}));s.position.y=-.055,this.scene.add(s);const r=new Le({color:11111005,roughness:.4,metalness:.55});for(const a of[.83,.91]){const l=new re(new gr(a,.006,6,64),r);l.rotation.x=Math.PI/2,l.position.y=-.008,this.scene.add(l)}this.turn=new ye,this.scene.add(this.turn),this.target=new D(0,1,0),this.distance=3.7,this.fit=3.7,this.active=!1,this.token=0,this.angle=0,this.drag=null,this.auto=!0,this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderedAt=0,t.addEventListener("pointerdown",a=>{this.drag=a.clientX,this.auto=!1,t.setPointerCapture(a.pointerId)}),t.addEventListener("pointermove",a=>{this.drag!==null&&(this.angle+=(a.clientX-this.drag)*.012,this.drag=a.clientX)});const o=()=>{this.drag=null};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",a=>{a.preventDefault(),this.distance=lr.clamp(this.distance*Math.exp(a.deltaY*.001),this.fit*.65,this.fit*2)},{passive:!1}),this.frame=this.frame.bind(this),requestAnimationFrame(this.frame)}setModel(t){this.turn.clear(),this.turn.add(t);const e=new Sn().setFromObject(t),i=e.getSize(new D);e.getCenter(this.target),this.target.y=Math.max(.4,this.target.y),this.fit=Math.max(2.3,Math.max(i.y,i.x*.8)/(2*Math.tan(lr.degToRad(18)))*1.23),this.distance=this.fit,this.angle=0,this.auto=!0}show(t){this.active=!0;const e=++this.token;this.turn.clear(),Ca(t).then(i=>{e===this.token&&this.setModel(i)}).catch(console.error)}showCharacter(t){this.active=!0,this.token++,this.setModel(Ra(t))}hide(){this.active=!1,this.token++,this.turn.clear(),this.drag=null}frame(t){if(this.active&&t-this.renderedAt>(this.software?100:33)){this.renderedAt=t;const e=this.canvas,i=e.clientWidth,s=e.clientHeight;if(i&&s){(Math.abs(e.width/this.renderer.getPixelRatio()-i)>1||Math.abs(e.height/this.renderer.getPixelRatio()-s)>1)&&(this.renderer.setSize(i,s,!1),this.camera.aspect=i/s,this.camera.updateProjectionMatrix());const r=this.angle+(this.auto&&!this.reduced?Math.sin(t*37e-5)*.65:0);this.camera.position.set(this.target.x+Math.sin(r)*this.distance,this.target.y+.12,this.target.z+Math.cos(r)*this.distance),this.camera.lookAt(this.target),this.renderer.render(this.scene,this.camera)}}requestAnimationFrame(this.frame)}}const cl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");function Zg(){const n=J=>document.getElementById(J),t=n("title"),e=n("hud"),i=n("dialog"),s=n("archive"),r=n("wardrobe-screen");let o="",a="",l=0,c=null,h=null,d=0,f;const u=new qg(n("world"),{pause:J=>J==="map"?v():y(),end:J=>F(J),hud:ot,toast:J=>M(J)}),m=Yg(u),_=n("world"),g=n("error");_.addEventListener("webglcontextlost",J=>{J.preventDefault(),g.hidden=!1,g.textContent="Đồ họa tạm ngắt. Đang chờ WebGL khôi phục…",u.mode==="playing"&&u.requestPause()}),_.addEventListener("webglcontextrestored",()=>{g.hidden=!0,u.renderer.shadowMap.needsUpdate=!0}),n("seal-bars").innerHTML=Array.from({length:Li},()=>"<i></i>").join("");function p(){i.hidden=!0,s.hidden=!0,r.hidden=!0,h?.hide(),o=""}function E(){u.audio.play("ui")}function M(J){n("toast").textContent=J,n("toast").hidden=!1,clearTimeout(f),f=setTimeout(()=>n("toast").hidden=!0,1800)}function x(J=-1){m(!0),p(),c?.hide(),t.hidden=!0,e.hidden=!1,n("fear-vignette").style.opacity=0,u.start(J)}function A(){m(!1),p(),c?.hide(),e.hidden=!0,t.hidden=!1,n("fear-vignette").style.opacity=0,u.title()}function T(){m(!0),p(),e.hidden=!1,t.hidden=!0,u.resume()}function P(J,lt,Tt,q,rt=!0){o=J,i.hidden=!1,s.hidden=!0,n("dialog-kicker").textContent=lt,n("dialog-title").textContent=Tt,n("dialog-body").innerHTML=q,n("close").hidden=!rt}function R(J="title"){a=J,P("rules","HƯỚNG DẪN / 01","Luật chơi",'<div class="rule"><b>01</b><span>Tìm 5 ấn phát sáng trong các phòng mỗi tầng. Nhìn vào ấn và nhấn E để thu thập.</span></div><div class="rule"><b>02</b><span>Đến cổng EXIT cuối hành lang khi đủ ấn. Nhấn E để mở. Vượt 3 tầng để hoàn thành.</span></div><div class="rule"><b>03</b><span>Tránh các thực thể. Ở gần chúng làm lo âu tăng. Đạt 100% thì ca trực kết thúc.</span></div><div class="rule"><b>04</b><span>WASD di chuyển, chuột nhìn, Shift chạy, F bật/tắt đèn pin để hồi pin, V đổi góc nhìn, Tab xem bản đồ, Esc tạm dừng. Nhấp vào cảnh để khóa chuột nếu cần.</span></div><div class="dialog-actions"><button data-action="back">Quay lại</button></div>')}function y(){m(!1),e.hidden=!0,P("pause","CA TRỰC / TẠM DỪNG","Tạm nghỉ",'<div class="dialog-actions stack"><button class="primary" data-action="resume">Tiếp tục <b>→</b></button><button data-action="map">Bản đồ tầng</button><button data-action="rules">Luật chơi</button></div><div class="setting"><label for="volume">Âm lượng</label><input id="volume" type="range" min="0" max="1" step=".05" value="'+u.audio.volume+'"></div><div class="setting"><label for="sensitivity">Độ nhạy chuột</label><input id="sensitivity" type="range" min=".5" max="4" step=".1" value="'+u.sensitivity+'"></div><div class="setting"><label for="quality">Đồ họa</label><select id="quality"><option value="1">Cao · bóng đổ</option><option value="0">Nhẹ</option></select></div><div class="dialog-actions"><button data-action="restart">Chơi lại</button><button data-action="home">Màn hình chính</button></div>'),n("quality").value=u.quality,n("quality").onchange=J=>u.setQuality(+J.target.value),n("volume").oninput=J=>{u.audio.setVolume(+J.target.value),Ai("volume",+J.target.value)},n("sensitivity").oninput=J=>{u.sensitivity=+J.target.value,Ai("sensitivity",u.sensitivity)}}function v(){m(!1),e.hidden=!0,P("map","CA TRỰC / SƠ ĐỒ","Tầng "+u.floor,'<div class="rule"><b>·</b><span>Chấm vàng là ấn còn lại. Chấm xanh là vị trí của bạn.</span></div><canvas id="map-canvas" width="500" height="400"></canvas><div class="dialog-actions"><button data-action="pause">Tạm nghỉ</button><button class="primary" data-action="resume">Tiếp tục</button></div>'),w()}function w(){const J=n("map-canvas"),lt=J.getContext("2d"),Tt=6.6,q=250,rt=200,tt=yt=>q+yt*Tt,bt=yt=>rt-yt*Tt;lt.fillStyle="#111c20",lt.fillRect(0,0,500,400),lt.fillStyle="#435953",lt.fillRect(tt(-3),bt(26),6*Tt,52*Tt);for(const yt of on)for(const Nt of[-1,1])lt.fillStyle="#2c403e",lt.fillRect(tt(Nt<0?-13:3),bt(yt+5.8),10*Tt,11.6*Tt);lt.fillStyle="#c27e56",lt.fillRect(tt(-1.5),bt(25.5),3*Tt,3);for(const yt of u.seals)yt.collected||(lt.fillStyle="#e1b876",lt.beginPath(),lt.arc(tt(yt.pos.x),bt(yt.pos.z),4,0,Math.PI*2),lt.fill());lt.fillStyle="#86d9c1",lt.beginPath(),lt.arc(tt(u.pos.x),bt(u.pos.z),5,0,Math.PI*2),lt.fill()}function F(J){m(!1),e.hidden=!0;const lt=String(Math.floor(J.elapsed/60)).padStart(2,"0")+":"+String(Math.floor(J.elapsed%60)).padStart(2,"0");P("end","KẾT QUẢ / CA TRỰC",J.won?"Đã thoát ra":"Ca trực kết thúc",'<div class="rule"><b>·</b><span>'+(J.won?"Bạn đã mở được cổng trường.":"Nỗi sợ đã lấn át. Hãy thử lại.")+'</span></div><div class="rule"><b>·</b><span>Thời gian '+lt+" · Tầng "+J.floor+'</span></div><div class="dialog-actions"><button class="primary" data-action="restart">Chơi lại</button><button data-action="home">Màn hình chính</button></div>',!1)}function O(){o="wardrobe",r.hidden=!1,i.hidden=!0,d=u.outfit,h||(h=new al(n("wardrobe-preview"))),z()}function z(){const J=n("outfit-list");J.replaceChildren(),Nn.forEach((lt,Tt)=>{const q=document.createElement("button");q.className="outfit-option"+(Tt===d?" active":"");const rt=document.createElement("b");rt.textContent=String(Tt+1).padStart(2,"0");const tt=document.createElement("span");tt.textContent=lt.name,q.append(rt,tt),q.onclick=()=>{d=Tt,z(),E()},J.append(q)}),n("equip").textContent=d===u.outfit?"Đang sử dụng":"Sử dụng trang phục →",h.showCharacter(Nn[d].id)}function L(){h?.hide(),r.hidden=!0,o=""}n("wardrobe").onclick=()=>{E(),O()},n("wardrobe-close").onclick=L,n("equip").onclick=()=>{u.setOutfit(d),E(),L(),M("Đã chọn "+Nn[d].name)};function k(){o="archive",s.hidden=!1,i.hidden=!0,c||(c=new al(n("preview"))),n("search").value="",H(),Q(l)}function W(){c?.hide(),s.hidden=!0,o=""}function H(){const J=cl(n("search").value.trim()),lt=n("entries");lt.replaceChildren();for(let Tt=0;Tt<Ii.length;Tt++){const q=Ii[Tt];if(J&&!cl(q.name+" "+q.description).includes(J))continue;const rt=document.createElement("button");rt.className="entry"+(Tt===l?" active":"");const tt=document.createElement("b");tt.textContent=String(q.id).padStart(3,"0");const bt=document.createElement("span");bt.textContent=q.name,rt.append(tt,bt),rt.dataset.index=Tt,rt.onclick=()=>Q(Tt),lt.append(rt)}if(!lt.children.length){const Tt=document.createElement("p");Tt.textContent="Không tìm thấy hồ sơ.",lt.append(Tt)}}function Q(J){l=J;const lt=Ii[J];for(const Tt of n("entries").querySelectorAll(".entry"))Tt.classList.toggle("active",+Tt.dataset.index===J);n("profile-id").textContent="HỒ SƠ / "+String(lt.id).padStart(3,"0"),n("profile-name").textContent=lt.name,n("profile-desc").textContent=lt.description,n("profile-kind").textContent=Kg[lt.kind]||lt.kind,n("profile-mode").textContent=Jg[lt.mode]||lt.mode,c.show(lt)}function ot(J){n("floor-label").textContent="TẦNG "+String(J.floor).padStart(2,"0")+" / "+String(Ql).padStart(2,"0"),n("seal-count").textContent="Ấn thu thập "+J.found+" / "+Li,[...n("seal-bars").children].forEach((Tt,q)=>Tt.classList.toggle("on",q<J.found)),n("battery-label").textContent=Math.round(J.battery)+"%",n("stamina-label").textContent=Math.round(J.stamina)+"%",n("battery-bar").style.width=J.battery+"%",n("stamina-bar").style.width=J.stamina+"%",n("fear-label").textContent="LO ÂU "+Math.round(J.fear*100)+"%",n("fear-vignette").style.opacity=Math.min(.8,J.fear),n("warning").hidden=J.fear<.35;const lt=n("prompt");lt.hidden=J.prompt===null,J.prompt!==null&&(lt.textContent=J.prompt==="exit"?"E · Mở lối thoát":J.prompt==="need"?"Cần "+(Li-J.found)+" ấn nữa":"E · Thu thập ấn")}function pt(){o==="rules"?a==="pause"?y():p():(o==="pause"||o==="map")&&T()}n("start").onclick=()=>{E(),x()},n("rules").onclick=()=>{E(),R()},n("gallery").onclick=()=>{E(),k()},n("archive-close").onclick=()=>{E(),W()},n("search").oninput=H,n("trial").onclick=()=>{E(),x(l)},n("close").onclick=pt,n("dialog-body").onclick=J=>{const lt=J.target.closest("[data-action]")?.dataset.action;lt&&(E(),lt==="resume"&&T(),lt==="pause"&&y(),lt==="map"&&v(),lt==="rules"&&R("pause"),lt==="back"&&pt(),lt==="restart"&&x(u.trial),lt==="home"&&A())},addEventListener("keydown",J=>{u.mode!=="playing"&&(J.key==="Escape"&&(o==="archive"?W():o==="wardrobe"?L():o&&pt()),J.key==="Tab"&&o==="map"&&(J.preventDefault(),T()))})}try{Zg()}catch(n){const t=document.getElementById("error");t.hidden=!1,t.textContent="Không thể khởi động đồ họa 3D. Hãy dùng trình duyệt có WebGL 2 và bật tăng tốc đồ họa.",console.error(n)}
