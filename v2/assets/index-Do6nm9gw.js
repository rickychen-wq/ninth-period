var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1006,o=1008,s=1009,c=1012,l=1014,u=1015,d=1016,f=1017,p=1018,m=1020,h=1023,g=1026,_=1027,v=1028,y=1029,b=1030,x=1031,S=1033,C=2300,w=2301,T=2302,E=2303,D=2400,O=2401,ee=2402,k=`srgb`,A=`srgb-linear`,te=`linear`,j=`srgb`,M=7680,ne=35044,re=2e3;function ie(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function N(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ae(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function oe(){let e=ae(`canvas`);return e.style.display=`block`,e}var se={};function ce(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function le(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function P(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function F(...e){e=le(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ue(...e){let t=e.join(` `);t in se||(se[t]=!0,P(...e))}function de(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var fe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},me=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),he=Math.PI/180,ge=180/Math.PI;function _e(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(me[e&255]+me[e>>8&255]+me[e>>16&255]+me[e>>24&255]+`-`+me[t&255]+me[t>>8&255]+`-`+me[t>>16&15|64]+me[t>>24&255]+`-`+me[n&63|128]+me[n>>8&255]+`-`+me[n>>16&255]+me[n>>24&255]+me[r&255]+me[r>>8&255]+me[r>>16&255]+me[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function ve(e,t){return(e%t+t)%t}function ye(e,t,n){return(1-n)*e+n*t}function be(e){return 2**Math.floor(Math.log2(e))}function xe(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Se(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xe(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ce(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xe(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var L=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},we=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:P(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ee.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ee.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Te.copy(this).projectOnVector(e),this.sub(Te)}reflect(e){return this.sub(Te.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Te=new R,Ee=new we,z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ue(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(et.makeScale(e,t)),this}rotate(e){return ue(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(et.makeRotation(-e)),this}translate(e,t){return ue(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(et.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},et=new z,tt=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nt=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rt=function(){let e={enabled:!0,workingColorSpace:A,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=it(e.r),e.g=it(e.g),e.b=it(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=at(e.r),e.g=at(e.g),e.b=at(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?te:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[A]:{primaries:t,whitePoint:r,transfer:te,toXYZ:tt,fromXYZ:nt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:j,toXYZ:tt,fromXYZ:nt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),e}();function it(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function at(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ot,st=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ot===void 0&&(ot=ae(`canvas`)),ot.width=e.width,ot.height=e.height;let t=ot.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ot}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ae(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=it(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(it(t[e]/255)*255):t[e]=it(t[e]);return{data:t,width:e.width,height:e.height}}return P(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ct=0,lt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ct++}),this.uuid=_e(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ut(r[t].image)):e.push(ut(r[t]))}else e=ut(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ut(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?st.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(P(`Texture: Unable to serialize Texture.`),{})}var dt=0,B=new R,ft=class r extends pe{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,c=t,l=a,u=o,d=h,f=s,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dt++}),this.uuid=_e(),this.name=``,this.source=new lt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(B).x}get height(){return this.source.getSize(B).y}get depth(){return this.source.getSize(B).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){P(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ft.DEFAULT_IMAGE=null,ft.DEFAULT_MAPPING=300,ft.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=I(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mt=class extends pe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:a,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ft({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:a,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ht=class extends mt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gt=class extends ft{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},V=class extends ft{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_t=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vt.setFromMatrixColumn(e,0).length(),i=1/vt.setFromMatrixColumn(e,1).length(),a=1/vt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yt,e,bt)}lookAt(e,t,n){let r=this.elements;return Ct.subVectors(e,t),Ct.lengthSq()===0&&(Ct.z=1),Ct.normalize(),xt.crossVectors(n,Ct),xt.lengthSq()===0&&(Math.abs(n.z)===1?Ct.x+=1e-4:Ct.z+=1e-4,Ct.normalize(),xt.crossVectors(n,Ct)),xt.normalize(),St.crossVectors(Ct,xt),r[0]=xt.x,r[4]=St.x,r[8]=Ct.x,r[1]=xt.y,r[5]=St.y,r[9]=Ct.y,r[2]=xt.z,r[6]=St.z,r[10]=Ct.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vt.set(r[0],r[1],r[2]).length(),o=vt.set(r[4],r[5],r[6]).length(),s=vt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),H.copy(this);let c=1/a,l=1/o,u=1/s;return H.elements[0]*=c,H.elements[1]*=c,H.elements[2]*=c,H.elements[4]*=l,H.elements[5]*=l,H.elements[6]*=l,H.elements[8]*=u,H.elements[9]*=u,H.elements[10]*=u,t.setFromRotationMatrix(H),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=re,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vt=new R,H=new _t,yt=new R(0,0,0),bt=new R(1,1,1),xt=new R,St=new R,Ct=new R,wt=new _t,Tt=new we,Et=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:P(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tt.setFromEuler(this),this.setFromQuaternion(Tt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Et.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new R,rn=new we,an=new _t,on=new R,sn=new R,cn=new R,ln=new we,un=new R(1,0,0),dn=new R(0,1,0),fn=new R(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=!0,vn=!0,yn=class e extends pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=_e(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new Et,r=new we,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _t},normalMatrix:{value:new z}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=_n,this.matrixWorldAutoUpdate=vn,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(F(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):F(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ue(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_n}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ue(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_n=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ue(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ue(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vn=e}};yn.DEFAULT_UP=new R(0,1,0);var bn=class extends yn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xn={type:`move`},Sn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wn={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function En(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var er=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=k){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rt.workingColorSpace){if(e=ve(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=En(i,r,e+1/3),this.g=En(i,r,e),this.b=En(i,r,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=k){function n(t){t!==void 0&&parseFloat(t)<1&&P(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:P(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);P(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=k){let n=Cn[e.toLowerCase()];return n===void 0?P(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=it(e.r),this.g=it(e.g),this.b=it(e.b),this}copyLinearToSRGB(e){return this.r=at(e.r),this.g=at(e.g),this.b=at(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=k){return rt.workingToColorSpace(tr.copy(this),e),Math.round(I(tr.r*255,0,255))*65536+Math.round(I(tr.g*255,0,255))*256+Math.round(I(tr.b*255,0,255))}getHexString(e=k){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(tr.copy(this),t);let n=tr.r,r=tr.g,i=tr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(tr.copy(this),t),e.r=tr.r,e.g=tr.g,e.b=tr.b,e}getStyle(e=k){rt.workingToColorSpace(tr.copy(this),e);let t=tr.r,n=tr.g,r=tr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Tn),wn.s===0&&(wn.h=Tn.h),Tn.s===0&&(Tn.h=wn.h);let n=ye(wn.h,Tn.h,t),r=ye(wn.s,Tn.s,t),i=ye(wn.l,Tn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tr=new er;er.NAMES=Cn;var nr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new er(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},rr=class extends yn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Et,this.environmentIntensity=1,this.environmentRotation=new Et,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=new R,ar=new R,or=new R,sr=new R,cr=new R,lr=new R,ur=new R,dr=new R,fr=new R,pr=new R,mr=new pt,hr=new pt,gr=new pt,_r=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ir.subVectors(e,t),r.cross(ir);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ir.subVectors(r,t),ar.subVectors(n,t),or.subVectors(e,t);let a=ir.dot(ir),o=ir.dot(ar),s=ir.dot(or),c=ar.dot(ar),l=ar.dot(or),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sr)!==null&&sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sr.x),s.addScaledVector(a,sr.y),s.addScaledVector(o,sr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return mr.setScalar(0),hr.setScalar(0),gr.setScalar(0),mr.fromBufferAttribute(e,t),hr.fromBufferAttribute(e,n),gr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(mr,i.x),a.addScaledVector(hr,i.y),a.addScaledVector(gr,i.z),a}static isFrontFacing(e,t,n,r){return ir.subVectors(n,t),ar.subVectors(e,t),ir.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ir.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),ir.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;cr.subVectors(r,n),lr.subVectors(i,n),dr.subVectors(e,n);let s=cr.dot(dr),c=lr.dot(dr);if(s<=0&&c<=0)return t.copy(n);fr.subVectors(e,r);let l=cr.dot(fr),u=lr.dot(fr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(cr,a);pr.subVectors(e,i);let f=cr.dot(pr),p=lr.dot(pr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(lr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ur.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ur,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(cr,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vr=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(br.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(br.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=br.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,br):br.fromBufferAttribute(r,t),br.applyMatrix4(e.matrixWorld),this.expandByPoint(br);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,br),br.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ti),ni.subVectors(this.max,ti),Sr.subVectors(e.a,ti),Cr.subVectors(e.b,ti),wr.subVectors(e.c,ti),!oi(ai,Sr,Cr,wr,ni)))return!1;Tr.subVectors(Cr,Sr),Er.subVectors(wr,Cr),ei.subVectors(Sr,wr);let t=[0,-Tr.z,Tr.y,0,-Er.z,Er.y,0,-ei.z,ei.y,Tr.z,0,-Tr.x,Er.z,0,-Er.x,ei.z,0,-ei.x,-Tr.y,Tr.x,0,-Er.y,Er.x,0,-ei.y,ei.x,0];return oi(t,Sr,Cr,wr,ni)?(ri.crossVectors(Tr,Er),t=[ri.x,ri.y,ri.z],oi(t,Sr,Cr,wr,ni)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,br).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(br).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yr=[new R,new R,new R,new R,new R,new R,new R,new R],br=new R,xr=new vr,Sr=new R,Cr=new R,wr=new R,Tr=new R,Er=new R,ei=new R,ti=new R,ni=new R,ri=new R,ii=new R,ai=[1,0,0,0,1,0,0,0,1];function oi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ii.fromArray(e,a);let o=i.x*Math.abs(ii.x)+i.y*Math.abs(ii.y)+i.z*Math.abs(ii.z),s=t.dot(ii),c=n.dot(ii),l=r.dot(ii);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var si=new R,ci=new L,li=0,ui=class extends pe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:li++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ne,this.updateRanges=[],this.gpuType=u,this.version=0,this._normalizationScale=e===void 0?void 0:xe(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXY(t,ci.x,ci.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix3(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Se(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ce(e,this.array):Math.round(e*t)}},di=class extends ui{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fi=class extends ui{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pi=class extends ui{constructor(e,t,n){super(new Float32Array(e),t,n)}},mi=new vr,hi=new R,gi=new R,_i=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hi.subVectors(e,this.center);let t=hi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(hi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hi.copy(e.center).add(gi)),this.expandByPoint(hi.copy(e.center).sub(gi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vi=0,yi=new _t,bi=new yn,xi=new R,Si=new vr,Ci=new vr,wi=new R,Ti=new R,Ei=new R,ea=class e extends pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vi++}),this.uuid=_e(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ie(e)?fi:di)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return bi.lookAt(e),bi.updateMatrix(),this.applyMatrix4(bi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new pi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&P(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Si.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(this.boundingBox.min,Si.min),Ei.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ti),this.boundingBox.expandByPoint(Ei)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&F(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)F(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Ti.addVectors(Si.min,Ci.min),Ei.addVectors(Si.max,Ci.max),Si.expandByPoint(Ti),Si.expandByPoint(Ei)):(Si.expandByPoint(Ci.min),Si.expandByPoint(Ci.max))}Si.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wi.fromBufferAttribute(a,t),o&&(xi.fromBufferAttribute(e,t),wi.add(xi)),r=Math.max(r,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&F(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){F(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ui(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ui(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ui(a,r,i)}if(this.index===null)return P(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ne,this.updateRanges=[],this.version=0,this.uuid=_e()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=na(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=na(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function na(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=_e()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ra=new R,ia=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:xe(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix4(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyNormalMatrix(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.transformDirection(e),this.setXYZ(t,ra.x,ra.y,ra.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ce(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ui(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ce(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Se(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ce(e,this.data.array):Math.round(e*t)}},aa=new R,oa=new R,sa=new z,ca=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=aa.subVectors(n,t).cross(oa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(aa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sa.getNormalMatrix(e),r=this.coplanarPoint(aa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},la=0,ua=class extends pe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=_e(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new er(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=M,this.stencilZFail=M,this.stencilZPass=M,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){P(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?P(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new er().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ca().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},da=class extends ua{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new er(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa,pa=new R,ma=new R,ha=new R,ga=new L,_a=new L,va=new _t,ya=new R,ba=new R,xa=new R,Sa=new L,Ca=new L,wa=new L,Ta=class extends yn{constructor(e=new da){if(super(),this.isSprite=!0,this.type=`Sprite`,fa===void 0){fa=new ea;let e=new ta(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);fa.setIndex([0,1,2,0,2,3]),fa.setAttribute(`position`,new ia(e,3,0,!1)),fa.setAttribute(`uv`,new ia(e,2,3,!1))}this.geometry=fa,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&F(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ma.setFromMatrixScale(this.matrixWorld),va.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ha.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ea(ya.set(-.5,-.5,0),ha,a,ma,r,i),Ea(ba.set(.5,-.5,0),ha,a,ma,r,i),Ea(xa.set(.5,.5,0),ha,a,ma,r,i),Sa.set(0,0),Ca.set(1,0),wa.set(1,1);let o=e.ray.intersectTriangle(ya,ba,xa,!1,pa);if(o===null&&(Ea(ba.set(-.5,.5,0),ha,a,ma,r,i),Ca.set(0,1),(o=e.ray.intersectTriangle(ya,xa,ba,!1,pa))===null))return;let s=e.ray.origin.distanceTo(pa);s<e.near||s>e.far||t.push({distance:s,point:pa.clone(),uv:_r.getInterpolation(pa,ya,ba,xa,Sa,Ca,wa,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ea(e,t,n,r,i,a){ga.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?_a.copy(ga):(_a.x=a*ga.x-i*ga.y,_a.y=i*ga.x+a*ga.y),e.copy(t),e.x+=_a.x,e.y+=_a.y,e.applyMatrix4(va)}var eo=new R,to=new R,no=new R,ro=new R,io=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eo.copy(this.origin).addScaledVector(this.direction,t),eo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){to.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(to);let i=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=ro.dot(this.direction),s=-ro.dot(no),c=ro.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(to).addScaledVector(no,d),f}intersectSphere(e,t){if(e.radius<0)return null;eo.subVectors(e.center,this.origin);let n=eo.dot(this.direction),r=eo.dot(eo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*k,oe=ee-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,P=ie*ce-N*se,F=ae*N-oe*ie;if(r){if(le<0||P<0||F<0)return null}else if((le<0||P<0||F<0)&&(le>0||P>0||F>0))return null;let ue=le+P+F;if(ue===0)return null;let de=re*(le*D+P*k+F*j);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ao=class extends ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new er(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oo=new _t,so=new io,co=new _i,lo=new R,uo=new R,fo=new R,po=new R,mo=new R,ho=new R,go=new R,_o=new L,vo=new L,yo=new L,bo=new pt,xo=new pt,So=new R,Co=new R,wo=class extends yn{constructor(e=new ea,t=new ao){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){xo.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(bo.fromBufferAttribute(a[e],t),o?xo.addScaledVector(bo,r):xo.addScaledVector(bo.sub(n),r))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(i),so.copy(e.ray).recast(e.near),co.containsPoint(so.origin)===!1&&(so.intersectSphere(co,lo)===null||so.origin.distanceToSquared(lo)>(e.far-e.near)**2)||(oo.copy(i).invert(),so.copy(e.ray).applyMatrix4(oo),(n.boundingBox===null||so.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,so)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Eo(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Eo(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Eo(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Eo(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function To(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Co.copy(s),Co.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Co);return c<n.near||c>n.far?null:{distance:c,point:Co.clone(),object:e}}function Eo(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uo),e.getVertexAttribute(`position`,c,fo),e.getVertexAttribute(`position`,l,po);let u=To(e,t,n,r,uo,fo,po,So);if(u){let t=new R;_r.getBarycoord(So,uo,fo,po,t),i&&(e.getVertexAttribute(`uv`,s,_o),e.getVertexAttribute(`uv`,c,vo),e.getVertexAttribute(`uv`,l,yo),u.uv=new L().addScaledVector(_o,t.x).addScaledVector(vo,t.y).addScaledVector(yo,t.z)),a&&(e.getVertexAttribute(`uv1`,s,_o),e.getVertexAttribute(`uv1`,c,vo),e.getVertexAttribute(`uv1`,l,yo),u.uv1=new L().addScaledVector(_o,t.x).addScaledVector(vo,t.y).addScaledVector(yo,t.z)),o&&(e.getVertexAttribute(`normal`,s,mo),e.getVertexAttribute(`normal`,c,ho),e.getVertexAttribute(`normal`,l,go),u.normal=new R().addScaledVector(mo,t.x).addScaledVector(ho,t.y).addScaledVector(go,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};_r.getNormal(uo,fo,po,n.normal),u.face=n,u.barycoord=t}return u}var es=new pt,ts=new pt,ns=new pt,rs=new pt,is=new pt,as=new R,os=new _i,ss=new _t,cs=new io,ls=class extends wo{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vr),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,as),this.boundingBox.expandByPoint(as)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _i),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,as),this.boundingSphere.expandByPoint(as)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(r),e.ray.intersectsSphere(os)!==!1&&(ss.copy(r).invert(),cs.copy(e.ray).applyMatrix4(ss),this.boundingBox===null||cs.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cs))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(is.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,is),n.x=is.x,n.y=is.y,n.z=is.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():P(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ts.fromBufferAttribute(r.attributes.skinIndex,e),ns.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(es.copy(t),t.set(0,0,0,0)):(es.set(t.x,t.y,t.z,1),t.set(0,0,0)),es.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ns.getComponent(e);if(r!==0){let i=ts.getComponent(e);rs.copy(es).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rs,r)}}return t.isVector4&&(t.w=es.w),t.applyMatrix4(this.bindMatrixInverse)}},us=class extends yn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ds=class extends ft{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fs=new _t,ps=new _t,ms=class e{constructor(e=[],t=[]){this.uuid=_e(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){P(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new _t;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ps;fs.multiplyMatrices(i,t[r]),fs.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ds(t,e,e,h,u);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(P(`Skeleton: No bone found with UUID:`,r),i=new us),this.bones.push(i),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hs=class extends ui{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new _t,_s=new _t,vs=[],ys=new vr,bs=new _t,xs=new wo,Ss=new _i,Cs=class extends wo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ys.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(ys)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ss.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gs),_s.multiplyMatrices(n,gs),xs.matrixWorld=_s,xs.raycast(e,vs);for(let e=0,n=vs.length;e<n;e++){let n=vs[e];n.instanceId=i,n.object=this,t.push(n)}vs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(r*this.count),r,this.count,v,u));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new _i,Ts=new L(.5,.5),Es=new R,ec=class{constructor(e=new ca,t=new ca,n=new ca,r=new ca,i=new ca,a=new ca){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=re,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476+Ts.distanceTo(e.center),ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new _t,nc=class e{constructor(){this.coordinateSystem=re,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ec),n[e].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rc=class extends ua{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new er(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ic=new R,ac=new R,oc=new _t,sc=new io,cc=new _i,lc=new R,uc=new R,dc=class extends yn{constructor(e=new ea,t=new rc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ic.fromBufferAttribute(t,e-1),ac.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ic.distanceTo(ac);e.setAttribute(`lineDistance`,new pi(n,1))}else P(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(r),cc.radius+=i,e.ray.intersectsSphere(cc)===!1)return;oc.copy(r).invert(),sc.copy(e.ray).applyMatrix4(oc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fc(this,e,sc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fc(this,e,sc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fc(this,e,sc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fc(this,e,sc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ic.fromBufferAttribute(s,i),ac.fromBufferAttribute(s,a),n.distanceSqToSegment(ic,ac,lc,uc)>r)return;lc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(lc);if(!(c<t.near||c>t.far))return{distance:c,point:uc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pc=new R,mc=new R,hc=class extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pc.distanceTo(mc);e.setAttribute(`lineDistance`,new pi(n,1))}else P(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gc=class extends ua{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new er(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_c=new _t,vc=new io,yc=new _i,bc=new R,xc=class extends yn{constructor(e=new ea,t=new gc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bc.fromBufferAttribute(l,n),Sc(bc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bc.fromBufferAttribute(l,a),Sc(bc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sc(e,t,n,r,i,a,o){let s=vc.distanceSqToPoint(e);if(s<n){let n=new R;vc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends ft{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends ft{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tc=class extends ft{constructor(e,t,n=l,i,a,o,s=r,c=r,u,d=g,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,c,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ec=class extends Tc{constructor(e,t=l,n=301,i,a,o=r,s=r,c,u=g){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tl=class e extends ea{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new pi(c,3)),this.setAttribute(`normal`,new pi(l,3)),this.setAttribute(`uv`,new pi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nl=class e extends ea{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new pi(a,3)),this.setAttribute(`normal`,new pi(o,3)),this.setAttribute(`uv`,new pi(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rl=class e extends ea{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new pi(u,3)),this.setAttribute(`normal`,new pi(d,3)),this.setAttribute(`uv`,new pi(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},il=class e extends ea{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new pi(p,3)),this.setAttribute(`normal`,new pi(m,3)),this.setAttribute(`uv`,new pi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},al=class e extends ea{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new pi(p,3)),this.setAttribute(`normal`,new pi(m,3)),this.setAttribute(`uv`,new pi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ol(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cl(i))i.isRenderTargetTexture?(P(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sl(e){let t={};for(let n=0;n<e.length;n++){let r=ol(e[n]);for(let e in r)t[e]=r[e]}return t}function cl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ll(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ul(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rt.workingColorSpace}var dl={clone:ol,merge:sl},fl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ml=class extends ua{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fl,this.fragmentShader=pl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ol(e.uniforms),this.uniformsGroups=ll(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new er().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends ml{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gl=class extends ua{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new er(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new er(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Et,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sl=class extends xl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:D,endingEnd:D}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case O:i=e,o=2*t-n;break;case ee:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case O:a=e,s=2*n-t;break;case ee:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wl=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends xl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tu(n,t,g,y,r);i[p]=El(x,o,_,b,m)}return i}};function El(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=El(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bl(e.settings)&&(n.settings={inTangents:yl(e.settings.inTangents,Array),outTangents:yl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case C:t=this.InterpolantFactoryMethodDiscrete;break;case w:t=this.InterpolantFactoryMethodLinear;break;case T:t=this.InterpolantFactoryMethodSmooth;break;case E:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return P(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return C;case this.InterpolantFactoryMethodLinear:return w;case this.InterpolantFactoryMethodSmooth:return T;case this.InterpolantFactoryMethodBezier:return E}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bl(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bl(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(F(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(F(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){F(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){F(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&N(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){F(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===T,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ru(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function iu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nu.prototype.ValueTypeName=``,nu.prototype.TimeBufferType=Float32Array,nu.prototype.ValueBufferType=Float32Array,nu.prototype.DefaultInterpolation=w;var au=class extends nu{constructor(e,t,n){super(e,t,n)}};au.prototype.ValueTypeName=`bool`,au.prototype.ValueBufferType=Array,au.prototype.DefaultInterpolation=C,au.prototype.InterpolantFactoryMethodLinear=void 0,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`color`;var su=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};su.prototype.ValueTypeName=`number`;var cu=class extends xl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)we.slerpFlat(i,0,a,c-o,a,c,s);return i}},lu=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cu(this.times,this.values,this.getValueSize(),e)}};lu.prototype.ValueTypeName=`quaternion`,lu.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends nu{constructor(e,t,n){super(e,t,n)}};uu.prototype.ValueTypeName=`string`,uu.prototype.ValueBufferType=Array,uu.prototype.DefaultInterpolation=C,uu.prototype.InterpolantFactoryMethodLinear=void 0,uu.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends nu{constructor(e,t,n,r){super(e,t,n,r)}};du.prototype.ValueTypeName=`vector`;var fu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var mu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hu=class{constructor(e){this.manager=e===void 0?mu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gu=new WeakMap,_u=class extends hu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=gu.get(a);e===void 0&&(e=[],gu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ae(`img`);function s(){l(),t&&t(this);let n=gu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}gu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),fu.remove(`image:${e}`);let n=gu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}gu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},vu=class extends hu{constructor(e){super(e)}load(e,t,n,r){let i=new ft,a=new _u(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},yu=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new er(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bu=new _t,xu=new R,Su=new R,Cu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=s,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),Su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=new R,Tu=new we,Eu=new R,ed=class extends yn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=re,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wu,Tu,Eu),Eu.x===1&&Eu.y===1&&Eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Tu,Eu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wu,Tu,Eu),Eu.x===1&&Eu.y===1&&Eu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Tu,Eu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},td=new R,nd=new L,rd=new L,id=class extends ed{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ge*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(he*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ge*2*Math.atan(Math.tan(he*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){td.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(td.x,td.y).multiplyScalar(-e/td.z),td.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(td.x,td.y).multiplyScalar(-e/td.z)}getViewSize(e,t){return this.getViewBounds(e,nd,rd),t.subVectors(rd,nd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(he*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ad=class extends Cu{constructor(){super(new id(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ge*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},od=class extends yu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sd=class extends Cu{constructor(){super(new id(90,1,.5,500)),this.isPointLightShadow=!0}},cd=class extends yu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ld=class extends ed{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ud=-90,dd=1,fd=class extends yn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new id(ud,dd,e,t);r.layers=this.layers,this.add(r);let i=new id(ud,dd,e,t);i.layers=this.layers,this.add(i);let a=new id(ud,dd,e,t);a.layers=this.layers,this.add(a);let o=new id(ud,dd,e,t);o.layers=this.layers,this.add(o);let s=new id(ud,dd,e,t);s.layers=this.layers,this.add(s);let c=new id(ud,dd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pd=class extends id{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},md=RegExp(`[\\[\\]\\.:\\/]`,`g`),hd=`[^\\[\\]\\.:\\/]`,gd=`((?:WC+[\\/:])*)`.replace(`WC`,hd),_d=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hd),vd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hd),yd=RegExp(`^`+gd+`([^\\[\\]:\\/]+)?`+_d+vd+`$`),bd=[`material`,`materials`,`bones`,`map`],xd=[`__proto__`,`constructor`,`prototype`],Sd=class{constructor(e,t,n){let r=n||Cd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(md,``)}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);bd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){P(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(xd.includes(r)||xd.includes(n.objectIndex)||xd.includes(i)||xd.includes(a)){F(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){F(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){F(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){F(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){F(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){F(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){F(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){F(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){F(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){F(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cd.Composite=Sd,Cd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cd.prototype.GetterByBindingType=[Cd.prototype._getValue_direct,Cd.prototype._getValue_array,Cd.prototype._getValue_arrayElement,Cd.prototype._getValue_toArray],Cd.prototype.SetterByBindingTypeAndVersioning=[[Cd.prototype._setValue_direct,Cd.prototype._setValue_direct_setNeedsUpdate,Cd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_array,Cd.prototype._setValue_array_setNeedsUpdate,Cd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_arrayElement,Cd.prototype._setValue_arrayElement_setNeedsUpdate,Cd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cd.prototype._setValue_fromArray,Cd.prototype._setValue_fromArray_setNeedsUpdate,Cd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function wd(e,t,n,r){let i=Td(r);switch(n){case 1021:return e*t;case v:case y:return e*t/i.components*i.byteLength;case b:case x:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case h:case S:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Td(e){switch(e){case s:case 1010:return{byteLength:1,components:1};case c:case 1011:case d:return{byteLength:2,components:1};case f:case p:return{byteLength:2,components:4};case l:case 1013:case u:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?P(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Ed(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ef(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var tf={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},nf=class extends ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tl(5,5,5),i=new ml({name:`CubemapFromEquirect`,uniforms:ol(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let o=new wo(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=a),new fd(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fd(1,10,null),this._boxMesh=new wo(new tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function af(e,t,n){return new nf(e,{minFilter:o,generateMipmaps:t,type:d,colorSpace:A,depthBuffer:n})}function of(e,t,n){return new ml({name:e,uniforms:t,vertexShader:tf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sf(e){return of(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cf(e){return of(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lf=256,uf=256,df=512,ff=class{constructor(e){this._cubeMapGenerator=new rf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,o=Math.min(Math.max(be(6/i),16),lf),s=Math.min(2*o,uf),c=2/s,l=2/o,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=af(o,!1,!1),n.texture.minFilter=a);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pf());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(be(n),uf),df);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pf(){return of(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var U={common:{diffuse:{value:new er(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new er(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new er(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new er(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},mf={basic:{uniforms:sl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:tf.meshbasic_vert,fragmentShader:tf.meshbasic_frag},lambert:{uniforms:sl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new er(0)},envMapIntensity:{value:1}}]),vertexShader:tf.meshlambert_vert,fragmentShader:tf.meshlambert_frag},phong:{uniforms:sl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new er(0)},specular:{value:new er(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tf.meshphong_vert,fragmentShader:tf.meshphong_frag},standard:{uniforms:sl([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new er(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tf.meshphysical_vert,fragmentShader:tf.meshphysical_frag},toon:{uniforms:sl([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new er(0)}}]),vertexShader:tf.meshtoon_vert,fragmentShader:tf.meshtoon_frag},matcap:{uniforms:sl([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:tf.meshmatcap_vert,fragmentShader:tf.meshmatcap_frag},points:{uniforms:sl([U.points,U.fog]),vertexShader:tf.points_vert,fragmentShader:tf.points_frag},dashed:{uniforms:sl([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tf.linedashed_vert,fragmentShader:tf.linedashed_frag},depth:{uniforms:sl([U.common,U.displacementmap]),vertexShader:tf.depth_vert,fragmentShader:tf.depth_frag},normal:{uniforms:sl([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:tf.meshnormal_vert,fragmentShader:tf.meshnormal_frag},sprite:{uniforms:sl([U.sprite,U.fog]),vertexShader:tf.sprite_vert,fragmentShader:tf.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tf.background_vert,fragmentShader:tf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:tf.backgroundCube_vert,fragmentShader:tf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tf.cube_vert,fragmentShader:tf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tf.equirect_vert,fragmentShader:tf.equirect_frag},distance:{uniforms:sl([U.common,U.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tf.distance_vert,fragmentShader:tf.distance_frag},shadow:{uniforms:sl([U.lights,U.fog,{color:{value:new er(0)},opacity:{value:1}}]),vertexShader:tf.shadow_vert,fragmentShader:tf.shadow_frag}};mf.physical={uniforms:sl([mf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new er(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new er(0)},specularColor:{value:new er(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:tf.meshphysical_vert,fragmentShader:tf.meshphysical_frag};var hf={r:0,b:0,g:0},gf=new _t,_f=new z;_f.set(-1,0,0,0,1,0,0,0,1);function vf(e,t,n,r,i,a){let o=new er(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ff(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(hf,ul(e)),n.buffers.color.setClear(hf.r,hf.g,hf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new wo(new tl(1,1,1),new ml({name:`BackgroundCubeMaterial`,uniforms:ol(mf.backgroundCube.uniforms),vertexShader:mf.backgroundCube.vertexShader,fragmentShader:mf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_f),l.material.toneMapped=rt.getTransfer(i.colorSpace)!==j,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wo(new il(2,2),new ml({name:`BackgroundMaterial`,uniforms:ol(mf.background.uniforms),vertexShader:mf.background.vertexShader,fragmentShader:mf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rt.getTransfer(i.colorSpace)!==j,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function bf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(P(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&P(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&P(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ca,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cf=256,wf=3,Tf=20,Ef=256,ep=16,tp=3,np=new R,rp=new er,ip=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=np}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rp));let h=new fd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cf,be(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-wf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ap(),this._integrationMaterial=op());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ep);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ef*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ap(){return of(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function op(){return of(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sp(){return of(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new nf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ip(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function lp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function up(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fi:di)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function dp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:F(`WebGLInfo: Unknown draw mode:`,r)}}}}function pp(e,t,n){let r=new WeakMap,i=new pt;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l===void 0?0:l.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new gt(g,m,h,d);_.type=u,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new L(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}}}function mp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var hp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gp(e,t,n,r,i,a){let o=new ht(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ea;u.setAttribute(`position`,new pi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new pi([0,2,0,0,2,0],2));let f=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new wo(u,f),h=new ld(-1,1,1,-1,0,1),g=null,v=null,y=!1,b,x=null,S=[],C=!1,w=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new ht(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}),c=new ht(t,n,{type:d,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tc(t,n),a===!0&&(l.format=_,l.type=m)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e){e.toneMapping=b,y=!0;let t=performance.now(),n=(t-w)/1e3;w=t;let r=o,i=s;for(let t=0;t<S.length;t++){let a=S[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(g!==e.outputColorSpace||v!==e.toneMapping){g=e.outputColorSpace,v=e.toneMapping,f.defines={},rt.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=hp[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(x),e.render(p,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var _p=new ft,vp=new Tc(1,1),yp=new Ec(1),bp=new gt,xp=new V,Sp=new Cc,Cp=[],wp=[],Tp=new Float32Array(16),Ep=new Float32Array(9),em=new Float32Array(4);function tm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Cp[i];if(a===void 0&&(a=new Float32Array(i),Cp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function im(e,t){let n=wp[t];n===void 0&&(n=new Int32Array(t),wp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function am(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2fv(this.addr,t),rm(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nm(n,t))return;e.uniform3fv(this.addr,t),rm(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4fv(this.addr,t),rm(n,t)}}function lm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;em.set(r),e.uniformMatrix2fv(this.addr,!1,em),rm(n,r)}}function um(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;Ep.set(r),e.uniformMatrix3fv(this.addr,!1,Ep),rm(n,r)}}function dm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;Tp.set(r),e.uniformMatrix4fv(this.addr,!1,Tp),rm(n,r)}}function fm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2iv(this.addr,t),rm(n,t)}}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nm(n,t))return;e.uniform3iv(this.addr,t),rm(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4iv(this.addr,t),rm(n,t)}}function gm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2uiv(this.addr,t),rm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nm(n,t))return;e.uniform3uiv(this.addr,t),rm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4uiv(this.addr,t),rm(n,t)}}function bm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?bm(vp):_p,n.setTexture2D(t||a,i)}function Sm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xp,i)}function Cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?bm(yp):Sp,n.setTextureCube(t||a,i)}function wm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bp,i)}function Tm(e){switch(e){case 5126:return am;case 35664:return om;case 35665:return sm;case 35666:return cm;case 35674:return lm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return hm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return wm}}function Em(e,t){e.uniform1fv(this.addr,t)}function eh(e,t){let n=tm(t,this.size,2);e.uniform2fv(this.addr,n)}function th(e,t){let n=tm(t,this.size,3);e.uniform3fv(this.addr,n)}function nh(e,t){let n=tm(t,this.size,4);e.uniform4fv(this.addr,n)}function rh(e,t){let n=tm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ih(e,t){let n=tm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ah(e,t){let n=tm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function oh(e,t){e.uniform1iv(this.addr,t)}function sh(e,t){e.uniform2iv(this.addr,t)}function ch(e,t){e.uniform3iv(this.addr,t)}function lh(e,t){e.uniform4iv(this.addr,t)}function uh(e,t){e.uniform1uiv(this.addr,t)}function dh(e,t){e.uniform2uiv(this.addr,t)}function fh(e,t){e.uniform3uiv(this.addr,t)}function ph(e,t){e.uniform4uiv(this.addr,t)}function mh(e,t,n){let r=this.cache,i=t.length,a=im(n,i),o;nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bm(vp):_p;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hh(e,t,n){let r=this.cache,i=t.length,a=im(n,i);nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xp,a[e])}function gh(e,t,n){let r=this.cache,i=t.length,a=im(n,i),o;nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?bm(yp):Sp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _h(e,t,n){let r=this.cache,i=t.length,a=im(n,i);nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bp,a[e])}function vh(e){switch(e){case 5126:return Em;case 35664:return eh;case 35665:return th;case 35666:return nh;case 35674:return rh;case 35675:return ih;case 35676:return ah;case 5124:case 35670:return oh;case 35667:case 35671:return sh;case 35668:case 35672:return ch;case 35669:case 35673:return lh;case 5125:return uh;case 36294:return dh;case 36295:return fh;case 36296:return ph;case 35678:case 36198:case 36298:case 36306:case 35682:return mh;case 35679:case 36299:case 36307:return hh;case 35680:case 36300:case 36308:case 36293:return gh;case 36289:case 36303:case 36311:case 36292:return _h}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tm(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vh(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Ch(e,t){e.seq.push(t),e.map[t.id]=t}function wh(e,t,n){let r=e.name,i=r.length;for(Sh.lastIndex=0;;){let a=Sh.exec(r),o=Sh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ch(n,l===void 0?new yh(s,e,t):new bh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xh(s),Ch(n,e)),n=e}}}var Th=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Eh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var eg=37297,tg=0;function ng(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var rg=new z;function ig(e){rt._getMatrix(rg,rt.workingColorSpace,e);let t=`mat3( ${rg.elements.map(e=>e.toFixed(4))} )`;switch(rt.getTransfer(e)){case te:return[t,`LinearTransferOETF`];case j:return[t,`sRGBTransferOETF`];default:return P(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ag(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ng(e.getShaderSource(t),r)}return i}var og={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sg=new R;function cg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function lg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ug(e){return e!==``}function dg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function mg(e){return e.replace(pg,hg)}function hg(e,t){let n=tf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mg(n)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(e){return e.replace(gg,vg)}function vg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function yg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var bg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},xg={302:`ENVMAP_MODE_REFRACTION`},Sg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Cg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return bg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:xg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Sg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ug).join(`
`),p=cg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ug).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ug).join(`
`)).length>0&&(g+=`
`)):(h=[yg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ug).join(`
`),g=[yg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=og[t];return n===void 0?(P(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tf.colorspace_pars_fragment,function(e,t){let n=ig(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rt.getLuminanceCoefficients(sg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sg.x.toFixed(4)}, ${sg.y.toFixed(4)}, ${sg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ug).join(`
`)),o=mg(o),o=dg(o,n),o=fg(o,n),s=mg(s),s=dg(s,n),s=fg(s,n),o=_g(o),s=_g(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Eh(i,i.VERTEX_SHADER,v),x=Eh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ag(i,b,`vertex`),n=ag(i,x,`fragment`);F(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):P(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Th(i,m),w=lg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,eg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var wg=0,Tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eg(e),t.set(e,n)),n}},Eg=class{constructor(e){this.id=wg++,this.code=e,this.usedTimes=0}};function e_(e,t,n,r,i,a){let o=new en,s=new Tg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&P(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,F=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,I=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,Ce=me&&!!i.diffuseRoughnessMap,L=_e&&!!i.iridescenceMap,we=_e&&!!i.iridescenceThicknessMap,R=I&&!!i.sheenColorMap,Te=I&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,z=!!i.specularColorMap,et=!!i.specularIntensityMap,tt=ve&&!!i.transmissionMap,nt=ve&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ut.length-1:null,envMapSize:N?ut[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:F,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:me,diffuseRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:L,iridescenceThicknessMap:we,sheen:I,sheenColorMap:R,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:z,specularIntensityMap:et,transmission:ve,transmissionMap:tt,thicknessMap:nt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:F&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:R&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:et&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:F&&i.emissiveMap.isVideoTexture===!0&&rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mf[t];n=dl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Cg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function t_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function n_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||n_),r.length>1&&r.sort(t||r_),i.length>1&&i.sort(t||r_)}}}function a_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new i_,e.set(t,[i])):n>=r.length?(i=new i_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function o_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new er};break;case`SpotLight`:n={position:new R,direction:new R,color:new er,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new er,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new er,groundColor:new er};break;case`RectAreaLight`:n={color:new er,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function s_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var c_=0;function l_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u_(e){let t=new o_,n=s_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new _t,o=new _t;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d_(e){let t=new u_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d_(e),t.set(n,[a])):r>=i.length?(a=new d_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],g_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],__=new _t,v_=new R,y_=new R;function b_(e,t,n){let i=new ec,o=new L,s=new L,c=new pt,f=new _l,p=new vl,m={},h=n.maxTextureSize,_={0:1,1:0,2:2},v=new ml({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),y=v.clone();y.defines.HORIZONTAL_PASS=1;let x=new ea;x.setAttribute(`position`,new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new wo(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(P(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let y=w!==this.type;y&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){P(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>h||o.y>h)&&(o.x>h&&(s.x=Math.floor(h/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>h&&(s.y=Math.floor(h/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||y===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){P(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new ht(o.x,o.y,{format:b,type:d,minFilter:a,magFilter:a,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new Tc(o.x,o.y,u),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=g,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new nf(o.x),_.map.depthTexture=new Ec(o.x,l)):(_.map=new ht(o.x,o.y),_.map.depthTexture=new Tc(o.x,o.y,l)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=g,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=a,_.map.depthTexture.magFilter=a):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v_.setFromMatrixPosition(m.matrixWorld),e.position.copy(v_),y_.copy(e.position),y_.add(h_[t]),e.up.copy(g_[t]),e.lookAt(y_),e.updateMatrixWorld(),n.makeTranslation(-v_.x,-v_.y,-v_.z),__.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(__,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(c)}i=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,y.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),n.mapPass===null?n.mapPass=new ht(o.x,o.y,{format:b,type:d}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),y.uniforms.shadow_pass.value=n.mapPass.texture,y.uniforms.resolution.value.set(n.map.width,n.map.height),y.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,y,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,a,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x_(e,t){let n=new function(){let t=!1,n=new pt,r=null,i=new pt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new er(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new pt().fromArray(ne),N=new pt().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),pe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let P={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:F(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:F(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:F(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:F(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(P[r],P[i],P[o],P[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){F(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){F(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new er(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S_(s,c,l,u,d,f,p){let m=c.has(`WEBGL_multisampled_render_to_texture`)?c.get(`WEBGL_multisampled_render_to_texture`):null,h=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),g=new L,v=new WeakMap,y=new Set,b,x=new WeakMap,S=new Set,C=new FinalizationRegistry(e=>S.delete(e)),w=!1;try{w=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function T(e,t){return w?new OffscreenCanvas(e,t):ae(`canvas`)}function E(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=T(n,a));let o=t?T(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),P(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&P(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.type===1015&&(c.has(`OES_texture_float_linear`)===!1||c.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function O(e){s.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?s.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(s[e]!==void 0)return s[e];P(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=c.get(`EXT_texture_norm16`))||P(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===s.RED&&(n===s.FLOAT&&(l=s.R32F),n===s.HALF_FLOAT&&(l=s.R16F),n===s.UNSIGNED_BYTE&&(l=s.R8),n===s.UNSIGNED_SHORT&&o&&(l=o.R16_EXT),n===s.SHORT&&o&&(l=o.R16_SNORM_EXT)),t===s.RED_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.R8UI),n===s.UNSIGNED_SHORT&&(l=s.R16UI),n===s.UNSIGNED_INT&&(l=s.R32UI),n===s.BYTE&&(l=s.R8I),n===s.SHORT&&(l=s.R16I),n===s.INT&&(l=s.R32I)),t===s.RG&&(n===s.FLOAT&&(l=s.RG32F),n===s.HALF_FLOAT&&(l=s.RG16F),n===s.UNSIGNED_BYTE&&(l=s.RG8),n===s.UNSIGNED_SHORT&&o&&(l=o.RG16_EXT),n===s.SHORT&&o&&(l=o.RG16_SNORM_EXT)),t===s.RG_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RG8UI),n===s.UNSIGNED_SHORT&&(l=s.RG16UI),n===s.UNSIGNED_INT&&(l=s.RG32UI),n===s.BYTE&&(l=s.RG8I),n===s.SHORT&&(l=s.RG16I),n===s.INT&&(l=s.RG32I)),t===s.RGB_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGB8UI),n===s.UNSIGNED_SHORT&&(l=s.RGB16UI),n===s.UNSIGNED_INT&&(l=s.RGB32UI),n===s.BYTE&&(l=s.RGB8I),n===s.SHORT&&(l=s.RGB16I),n===s.INT&&(l=s.RGB32I)),t===s.RGBA_INTEGER&&(n===s.UNSIGNED_BYTE&&(l=s.RGBA8UI),n===s.UNSIGNED_SHORT&&(l=s.RGBA16UI),n===s.UNSIGNED_INT&&(l=s.RGBA32UI),n===s.BYTE&&(l=s.RGBA8I),n===s.SHORT&&(l=s.RGBA16I),n===s.INT&&(l=s.RGBA32I)),t===s.RGB&&(n===s.UNSIGNED_SHORT&&o&&(l=o.RGB16_EXT),n===s.SHORT&&o&&(l=o.RGB16_SNORM_EXT),n===s.UNSIGNED_INT_5_9_9_9_REV&&(l=s.RGB9_E5),n===s.UNSIGNED_INT_10F_11F_11F_REV&&(l=s.R11F_G11F_B10F)),t===s.RGBA){let e=a?te:rt.getTransfer(i);n===s.FLOAT&&(l=s.RGBA32F),n===s.HALF_FLOAT&&(l=s.RGBA16F),n===s.UNSIGNED_BYTE&&(l=e===`srgb`?s.SRGB8_ALPHA8:s.RGBA8),n===s.UNSIGNED_SHORT&&o&&(l=o.RGBA16_EXT),n===s.SHORT&&o&&(l=o.RGBA16_SNORM_EXT),n===s.UNSIGNED_SHORT_4_4_4_4&&(l=s.RGBA4),n===s.UNSIGNED_SHORT_5_5_5_1&&(l=s.RGB5_A1)}return(l===s.R16F||l===s.R32F||l===s.RG16F||l===s.RG32F||l===s.RGBA16F||l===s.RGBA32F)&&c.get(`EXT_color_buffer_float`),l}function A(e,t){let n;return e?t===null||t===1014||t===1020?n=s.DEPTH24_STENCIL8:t===1015?n=s.DEPTH32F_STENCIL8:t===1012&&(n=s.DEPTH24_STENCIL8,P(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=s.DEPTH_COMPONENT24:t===1015?n=s.DEPTH_COMPONENT32F:t===1012&&(n=s.DEPTH_COMPONENT16),n}function j(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);u.get(e).__ref=t,S.add(t),C.register(e,t,t)}function ne(e){let t=u.get(e).__ref;t!==void 0&&(S.delete(t),C.unregister(t))}function re(e){N(e.target)}function ie(e){oe(e.target)}function N(e){e.removeEventListener(`dispose`,re),ne(e),se(e),e.isVideoTexture&&v.delete(e),e.isHTMLTexture&&y.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),ne(e),le(e)}function se(e){let t=u.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&x.delete(n)}u.remove(e)}function ce(e){let t=u.get(e);s.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],p.memory.textures--}function le(e){let t=u.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&N(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)s.deleteFramebuffer(t.__webglFramebuffer[e][n]);else s.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)s.deleteFramebuffer(t.__webglFramebuffer[e]);else s.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&s.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&s.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&s.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&s.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=u.get(r[e]);t.__webglTexture&&(s.deleteTexture(t.__webglTexture),p.memory.textures--),u.remove(r[e])}u.remove(e)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(e,t){let n=u.get(e);if(e.isVideoTexture&&function(e){let t=p.render.frame;v.get(e)!==t&&(v.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)P(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)P(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);l.bindTexture(s.TEXTURE_2D,n.__webglTexture,s.TEXTURE0+t)}function me(e,t){let n=u.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):l.bindTexture(s.TEXTURE_CUBE_MAP,n.__webglTexture,s.TEXTURE0+t)}let he={[e]:s.REPEAT,[t]:s.CLAMP_TO_EDGE,[n]:s.MIRRORED_REPEAT},ge={[r]:s.NEAREST,[i]:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,[a]:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,[o]:s.LINEAR_MIPMAP_LINEAR},_e={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function I(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&c.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&ue(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),s.texParameteri(e,s.TEXTURE_WRAP_S,he[t.wrapS]),s.texParameteri(e,s.TEXTURE_WRAP_T,he[t.wrapT]),(e===s.TEXTURE_3D||e===s.TEXTURE_2D_ARRAY)&&s.texParameteri(e,s.TEXTURE_WRAP_R,he[t.wrapR]),s.texParameteri(e,s.TEXTURE_MAG_FILTER,ge[n]),s.texParameteri(e,s.TEXTURE_MIN_FILTER,ge[a]),t.compareFunction&&(s.texParameteri(e,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(e,s.TEXTURE_COMPARE_FUNC,_e[t.compareFunction])),c.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&c.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||u.get(t).__currentAnisotropy){let n=c.get(`EXT_texture_filter_anisotropic`);s.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,d.getMaxAnisotropy())),u.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),M(t));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=fe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:s.createTexture(),usedTimes:0},p.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)l.texSubImage2D(s.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(s.UNPACK_ROW_LENGTH),c=l.getParameter(s.UNPACK_SKIP_PIXELS),u=l.getParameter(s.UNPACK_SKIP_ROWS);l.pixelStorei(s.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),c=Math.ceil(a.count/4),u=o%t.width,d=Math.floor(o/t.width),f=c;l.pixelStorei(s.UNPACK_SKIP_PIXELS,u),l.pixelStorei(s.UNPACK_SKIP_ROWS,d),l.texSubImage2D(s.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(s.UNPACK_ROW_LENGTH,o),l.pixelStorei(s.UNPACK_SKIP_PIXELS,c),l.pixelStorei(s.UNPACK_SKIP_ROWS,u)}}function xe(e,t,n){let r=s.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=s.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=s.TEXTURE_3D);let i=ve(e,t),a=t.source;l.bindTexture(r,e.__webglTexture,s.TEXTURE0+n);let o=u.get(a);if(a.version!==o.__version||i===!0){if(l.activeTexture(s.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=rt.getPrimaries(rt.workingColorSpace),n=t.colorSpace===``?null:rt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment);let c=E(t.image,!1,d.maxTextureSize);c=tt(t,c);let u=f.convert(t.format,t.colorSpace),p=f.convert(t.type),m=k(t.internalFormat,u,p,t.normalized,t.colorSpace,t.isVideoTexture);I(r,t);let h,g=t.mipmaps,v=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(t,c);if(t.isDepthTexture)m=A(t.format===_,t.type),b&&(v?l.texStorage2D(s.TEXTURE_2D,1,m,c.width,c.height):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,null));else if(t.isDataTexture){if(g.length>0){v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data);t.generateMipmaps=!1}else v?(b&&l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height),x&&be(t,c,u,p)):l.texImage2D(s.TEXTURE_2D,0,m,c.width,c.height,0,u,p,c.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){v&&b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,g[0].width,g[0].height,c.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(u!==null){if(v){if(x){if(t.layerUpdates.size>0){let n=wd(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,u,t)}}else l.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,h.data)}}else l.compressedTexImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,h.data,0,0)}else P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?x&&l.texSubImage3D(s.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,c.depth,u,p,h.data):l.texImage3D(s.TEXTURE_2D_ARRAY,e,m,h.width,h.height,c.depth,0,u,p,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{v&&b&&l.texStorage2D(s.TEXTURE_2D,S,m,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,p,h.data):l.texImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,u,p,h.data):u===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?x&&l.compressedTexSubImage2D(s.TEXTURE_2D,e,0,0,h.width,h.height,u,h.data):l.compressedTexImage2D(s.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(v){if(b&&l.texStorage3D(s.TEXTURE_2D_ARRAY,S,m,c.width,c.height,c.depth),x){if(t.layerUpdates.size>0){let e=wd(c.width,c.height,t.format,t.type);for(let n of t.layerUpdates){let t=c.data.subarray(n*e/c.data.BYTES_PER_ELEMENT,(n+1)*e/c.data.BYTES_PER_ELEMENT);l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,n,c.width,c.height,1,u,p,t)}t.clearLayerUpdates()}else l.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)}}else l.texImage3D(s.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,u,p,c.data)}else if(t.isData3DTexture)v?(b&&l.texStorage3D(s.TEXTURE_3D,S,m,c.width,c.height,c.depth),x&&l.texSubImage3D(s.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,u,p,c.data)):l.texImage3D(s.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,u,p,c.data);else if(t.isFramebufferTexture){if(b){if(v)l.texStorage2D(s.TEXTURE_2D,S,m,c.width,c.height);else{let e=c.width,t=c.height;for(let n=0;n<S;n++)l.texImage2D(s.TEXTURE_2D,n,m,e,t,0,u,p,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof s.texElementSubImage2D==`function`){let n=s.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==n){n.appendChild(c),y.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of y)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(b||e.__width!==i||e.__height!==a)&&(l.texImage2D(s.TEXTURE_2D,0,s.RGBA8,i,a,0,s.RGBA,s.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,c,{width:i,height:a}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&b){let e=nt(g[0]);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],v?x&&l.texSubImage2D(s.TEXTURE_2D,e,0,0,u,p,h):l.texImage2D(s.TEXTURE_2D,e,m,u,p,h);t.generateMipmaps=!1}else if(v){if(b){let e=nt(c);l.texStorage2D(s.TEXTURE_2D,S,m,e.width,e.height)}x&&l.texSubImage2D(s.TEXTURE_2D,0,0,0,u,p,c)}else l.texImage2D(s.TEXTURE_2D,0,m,u,p,c);D(t)&&t.mipmapsAutoUpdate===!0&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;l.bindTexture(s.TEXTURE_CUBE_MAP,e.__webglTexture,s.TEXTURE0+n);let a=u.get(i);if(i.version!==a.__version||r===!0){l.activeTexture(s.TEXTURE0+n);let e=rt.getPrimaries(rt.workingColorSpace),o=t.colorSpace===``?null:rt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===o?s.NONE:s.BROWSER_DEFAULT_WEBGL;l.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(s.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!u&&!p?m[e]=E(t.image[e],!0,d.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=tt(t,m[e]);let h=m[0],g=f.convert(t.format,t.colorSpace),v=f.convert(t.type),y=k(t.internalFormat,g,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=j(t,h),w;if(I(s.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(y=A(t.format===_,t.type),x){if(b)l.texStorage2D(s.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,g,v,null)}}else if(u){b&&x&&l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,v,r.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,g,v,r.data):g===null?P(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&l.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):l.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=nt(m[0]);l.texStorage2D(s.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,v,m[e].data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,g,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,v,n.data):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,g,v,n.data)}}else{b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,v,m[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,g,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&l.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,v,n.image[e]):l.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,g,v,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&O(s.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=f.convert(n.format,n.colorSpace),c=f.convert(n.type),d=k(n.internalFormat,o,c,n.normalized,n.colorSpace),p=u.get(t),h=u.get(n);if(h.__renderTarget=t,!p.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===s.TEXTURE_3D||i===s.TEXTURE_2D_ARRAY?l.texImage3D(i,a,d,e,n,t.depth,0,o,c,null):l.texImage2D(i,a,d,e,n,0,o,c,null)}l.bindFramebuffer(s.FRAMEBUFFER,e),et(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r,i,h.__webglTexture,0,z(t)):(i===s.TEXTURE_2D||i>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,r,i,h.__webglTexture,a),l.bindFramebuffer(s.FRAMEBUFFER,null)}function we(e,t,n){if(s.bindRenderbuffer(s.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=A(t.stencilBuffer,i),o=t.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;et(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,z(t),a,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,z(t),a,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,a,t.width,t.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o,s.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=f.convert(i.format,i.colorSpace),o=f.convert(i.type),c=k(i.internalFormat,a,o,i.normalized,i.colorSpace);et(t)?m.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,z(t),c,t.width,t.height):n?s.renderbufferStorageMultisample(s.RENDERBUFFER,z(t),c,t.width,t.height):s.renderbufferStorage(s.RENDERBUFFER,c,t.width,t.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function R(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(l.bindFramebuffer(s.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=u.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?me(t.depthTexture,0):pe(t.depthTexture,0);let o=i.__webglTexture,c=z(t),d=r?s.TEXTURE_CUBE_MAP_POSITIVE_X+n:s.TEXTURE_2D,f=t.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)et(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else if(t.depthTexture.format===1027)et(t)?m.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,f,d,o,0,c):s.framebufferTexture2D(s.FRAMEBUFFER,f,d,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=u.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)R(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?R(t.__webglFramebuffer[0],e,0):R(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=s.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];s.bindRenderbuffer(s.RENDERBUFFER,i),s.framebufferRenderbuffer(s.FRAMEBUFFER,r,s.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer[0]):l.bindFramebuffer(s.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=s.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,r),s.framebufferRenderbuffer(s.FRAMEBUFFER,n,s.RENDERBUFFER,r)}l.bindFramebuffer(s.FRAMEBUFFER,null)}let Ee=[];function z(e){return Math.min(d.maxSamples,e.samples)}function et(e){let t=u.get(e);return e.samples>0&&c.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&P(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):F(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(g.width=e.naturalWidth||e.width,g.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(g.width=e.displayWidth,g.height=e.displayHeight):(g.width=e.width,g.height=e.height),g}this.allocateTextureUnit=function(){let e=de;return e>=d.maxTextures&&P(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+d.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),l.bindTexture(s.TEXTURE_2D_ARRAY,n.__webglTexture,s.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=u.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):l.bindTexture(s.TEXTURE_3D,n.__webglTexture,s.TEXTURE0+t)},this.setTextureCube=me,this.rebindTextures=function(e,t,n){let r=u.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=u.get(e),r=u.get(t);e.addEventListener(`dispose`,ie),M(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=s.createTexture()),r.__version=t.version,p.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=s.createFramebuffer()}else n.__webglFramebuffer[e]=s.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=s.createFramebuffer()}else n.__webglFramebuffer=s.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=u.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=s.createTexture(),p.memory.textures++)}if(e.samples>0&&et(e)===!1){n.__webglMultisampledFramebuffer=s.createFramebuffer(),n.__webglColorRenderbuffer=[],l.bindFramebuffer(s.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=f.convert(r.format,r.colorSpace),o=f.convert(r.type),c=k(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=z(e);s.renderbufferStorageMultisample(s.RENDERBUFFER,l,c,e.width,e.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+t,s.RENDERBUFFER,n.__webglColorRenderbuffer[t])}s.bindRenderbuffer(s.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=s.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),l.bindFramebuffer(s.FRAMEBUFFER,null)}}if(a){l.bindTexture(s.TEXTURE_CUBE_MAP,r.__webglTexture),I(s.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?O(s.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=u.get(r),o=s.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(o,a.__webglTexture),I(o,r),Ce(n.__webglFramebuffer,e,r,s.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}l.unbindTexture()}else{let i=s.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),l.bindTexture(i,r.__webglTexture),I(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,s.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,s.COLOR_ATTACHMENT0,i,0);D(t)?O(i):t.mipmaps.length>0&&s.texParameteri(i,s.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),l.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=u.get(r).__webglTexture;l.bindTexture(t,n),O(t),l.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(et(e)===!1){let t=e.textures,n=e.width,r=e.height,i=s.COLOR_BUFFER_BIT,a=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o=u.get(e),c=t.length>1;if(c)for(let e=0;e<t.length;e++)l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,null),l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,null,0);l.bindFramebuffer(s.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let l=0;l<t.length;l++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=s.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=s.STENCIL_BUFFER_BIT)),c){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o.__webglColorRenderbuffer[l]);let e=u.get(t[l]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0)}s.blitFramebuffer(0,0,n,r,0,0,n,r,i,s.NEAREST),h===!0&&(Ee.length=0,Ee.push(s.COLOR_ATTACHMENT0+l),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(l.bindFramebuffer(s.READ_FRAMEBUFFER,null),l.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),c)for(let e=0;e<t.length;e++){l.bindFramebuffer(s.FRAMEBUFFER,o.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=u.get(t[e]).__webglTexture;l.bindFramebuffer(s.FRAMEBUFFER,o.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+e,s.TEXTURE_2D,n,0)}l.bindFramebuffer(s.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&h){let t=e.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=et,this.dispose=function(){for(let e of S){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):N(t))}S.clear(),y.clear()}}function C_(e,t){return{convert:function(n,r=``){let i,a=rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,E_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ml({vertexShader:w_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wo(new il(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e1=class extends pe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,u=null,d=null,f=null,p=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new E_,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new L,ee=null,k=null,A=new id;A.viewport=new pt;let te=new id;te.viewport=new pt;let j=[A,te],M=new pd,ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new Sn,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new Sn,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new Sn,E[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ne=null,re=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,p=null,f=null,r=null,T=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&P(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?v:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if((r=d)!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),C.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?_:g,a=C.stencil?m:l);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),p=f.createProjectionLayer(c),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new ht(p.textureWidth,p.textureHeight,{format:h,type:s,depthTexture:new Tc(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new ht(v.framebufferWidth,v.framebufferHeight,{format:h,type:s,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ge*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(p!==null||v!==null)return c},this.setFoveation=function(e){c=e,p!==null&&(p.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)},this.getCameraTexture=function(e){return S[e]};let ce=null,le=new Ed;le.setAnimationLoop(function(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=j[n];o===void 0&&(o=new id,o.layers.enable(n),o.viewport=new pt,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new el,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},t1=new _t,n1=new z;n1.set(-1,0,0,0,1,0,0,0,1);function r1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(n1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ul(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function i1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?P(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):P(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),o1=null;function s1(){return o1===null&&(o1=new ds(a1,16,16,b,d),o1.name=`DFG_LUT`,o1.minFilter=a,o1.magFilter=a,o1.wrapS=t,o1.wrapT=t,o1.generateMipmaps=!1,o1.needsUpdate=!0),o1}var c1=class{constructor(e={}){let{canvas:t=oe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:C=s}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=a;let T=C,E=new Set([S,x,y]),D=new Set([s,l,c,m,f,p]),O=new Uint32Array(4),ee=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},te=null,j=null,M=[],ne=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,se=null,le=null,ue=null,fe=null;this._outputColorSpace=k;let pe=0,me=0,he=null,ge=-1,_e=null,I=new pt,ve=new pt,ye=null,be=new er(0),xe=0,Se=t.width,Ce=t.height,L=1,we=null,Te=null,Ee=new pt(0,0,Se,Ce),z=new pt(0,0,Se,Ce),et=!1,tt=new ec,nt=new nc,it=!1,at=!1,ot=new _t,st=new R,ct=new pt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return he===null?L:1}let B=n;function ft(e,n){return t.getContext(e,n)}let mt,gt,V,vt,H,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:v};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),B===null){let t=`webgl2`;if((B=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),F(`WebGLRenderer: `+e.message),e}function dn(){mt=new lp(B),mt.init(),cn=new C_(B,mt),gt=new xf(B,mt,e,cn),V=new x_(B,mt),gt.reversedDepthBuffer&&b&&V.buffers.depth.setReversed(!0),le=B.createFramebuffer(),ue=B.createFramebuffer(),fe=B.createFramebuffer(),vt=new fp(B),H=new t_,yt=new S_(B,mt,V,H,gt,cn,vt),bt=new cp(N),xt=new ef(B),ln=new yf(B,xt),St=new up(B,xt,vt,ln),Ct=new mp(B,St,xt,ln,vt),an=new pp(B,gt,yt),tn=new Sf(H),wt=new e_(N,bt,mt,gt,ln,tn),Tt=new r1(N,H),Et=new a_,en=new f_(mt),rn=new vf(N,bt,V,Ct,w,h),nn=new b_(N,Ct,gt),un=new i1(B,vt,gt,V),on=new bf(B,mt,vt),sn=new dp(B,mt,vt),vt.programs=wt.programs,N.capabilities=gt,N.extensions=mt,N.properties=H,N.renderLists=Et,N.shadowMap=nn,N.state=V,N.info=vt}T!==1009&&(ie=new gp(T,t.width,t.height,u,r,i));let fn=new e1(N,B);this.xr=fn,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){fn.isPresenting?P(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*L,Ce*L).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)F(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){P(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),V.viewport(I.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),V.scissor(ve.copy(z).multiplyScalar(dt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){V.setScissorTest(et=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(he!==null){let t=he.texture.format;e=E.has(t)}if(e){let e=he.texture.type,t=D.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,B.clearBufferuiv(B.COLOR,0,O)):(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,B.clearBufferiv(B.COLOR,0,ee))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),ie!==null&&ie.dispose(),rn.dispose(),Et.dispose(),en.dispose(),yt.dispose(),H.dispose(),bt.dispose(),Ct.dispose(),St.dispose(),ln.dispose(),un.dispose(),wt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,yn),fn.removeEventListener(`sessionend`,bn),xn.stop()};function pn(e){e.preventDefault(),ce(`WebGLRenderer: Context Lost.`),ae=!0}function mn(){ce(`WebGLRenderer: Context Restored.`),ae=!1;let e=vt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),vt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function hn(e){F(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gn(e){let t=e.target;t.removeEventListener(`dispose`,gn),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=or(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=St.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=xt.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*dt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _n(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=en.get(n),j.init(t),ne.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=tn.init(this.clippingPlanes,at))===!0&&tn.setGlobalState(this.clippingPlanes,t),se!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_n(o,n,t,e),r.add(o)}else _n(i,n,t,e),r.add(i)}}),j=ne.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vn=null;function yn(){xn.stop()}function bn(){xn.start()}let xn=new Ed;xn.setAnimationLoop(function(e){vn&&vn(e)}),typeof self<`u`&&xn.setContext(self),this.setAnimationLoop=function(e){vn=e,fn.setAnimationLoop(e),e===null?xn.stop():xn.start()},fn.addEventListener(`sessionstart`,yn),fn.addEventListener(`sessionend`,bn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){F(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;se!==null&&se.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ie!==null&&(he===null||n)&&ie.begin(N,he);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,he),j=en.get(e,ne.length),j.init(t),j.state.textureUnits=yt.getTextureUnits(),ne.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(ot,re,t.reversedDepth),at=this.localClippingEnabled,it=tn.init(this.clippingPlanes,at),te=Et.get(e,M.length),te.init(),M.push(te),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Sn(e,t,-1/0,N.sortObjects)}Sn(e,t,0,N.sortObjects),te.finish(),se!==null&&se.updateLights(j.state.lightsArray),N.sortObjects===!0&&te.sort(we,Te),(ut=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(te,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),it===!0&&tn.endShadows(),(r&&ie.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Cn(te,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&rn.render(e),Cn(te,e,t)}he!==null&&me===0&&(yt.updateMultisampleRenderTarget(he),yt.updateRenderTargetMipmap(he)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),ge=-1,_e=null,ne.pop(),ne.length>0?(j=ne[ne.length-1],yt.setTextureUnits(j.state.textureUnits),it===!0&&tn.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,M.pop(),te=M.length>0?M[M.length-1]:null,se!==null&&se.renderEnd()};function Sn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Ct.update(e),a=e.material;a.visible&&te.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&te.push(e,i,c,n,ct.z,s,t)}}else a.visible&&te.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Sn(i[e],t,n,r)}function Cn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&tn.setGlobalState(N.clippingPlanes,n),r&&V.viewport(I.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ht(1,1,{generateMipmaps:!0,type:e?d:s,minFilter:o,samples:Math.max(4,gt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],c=r.viewport||I;a.setSize(c.z*N.transmissionResolutionScale,c.w*N.transmissionResolutionScale);let l=N.getRenderTarget(),u=N.getActiveCubeFace(),f=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(be),(xe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ut&&rn.render(n);let p=N.toneMapping;N.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&tn.setGlobalState(N.clippingPlanes,r),Tn(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}N.setRenderTarget(l,u,f),N.setClearColor(be,xe),m!==void 0&&(r.viewport=m),N.toneMapping=p}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=lt);let r=H.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=wt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,N),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Th.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e,t,n,r,i){t.isScene!==!0&&(t=lt),yt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=he===null?N.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=bt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=j.state.lights;if(it===!0&&(at===!0||e!==_e)){let t=e===_e&&r.id===ge;tn.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tn.numPlanes||v.numIntersection!==tn.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tr(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?rr(r,t,i,s,h):nr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(V.useProgram(S.program)&&(T=w=C=!0),r.id!==ge&&(ge=r.id,w=!0),C||_e!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,st.setFromMatrixPosition(e.matrixWorld)),gt.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),_e!==e&&(_e=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,yt),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,yt),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,yt),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,yt)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,yt),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,yt),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,yt));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=s1()),w){if(E.setValue(B,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&sr(D,T),a&&r.fog===!0&&Tt.refreshFogUniforms(D,a),Tt.refreshMaterialUniforms(D,r,L,Ce,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=A,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution,D.probesIntensity.value=e.intensity}Th.upload(B,ir(v),D,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Th.upload(B,ir(v),D,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return pe},this.getActiveMipmapLevel=function(){return me},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){he=e,pe=t,me=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,V.viewport(I),V.scissor(ve),V.setScissorTest(ye),ge=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else I.copy(Ee).multiplyScalar(L).round(),ve.copy(z).multiplyScalar(L).round(),ye=et;if(n!==0&&(r=le),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(I),V.scissor(ve),V.setScissorTest(ye),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ge=-1};function cr(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=gt.textureFormatReadable(e.format),t.__typeReadable=gt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){F(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{V.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=V.getBoundFramebuffer(B.READ_FRAMEBUFFER);V.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await de(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),V.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,ue),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,fe);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){pe=0,me=0,he=null,V.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return re}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}},l1={w:innerWidth,h:innerHeight,rot:!1,want:!1,fns:[],on(e){this.fns.push(e)},map(e,t){return this.rot?[t,innerWidth-e]:[e,t]},frac(e,t,n){let r=e.getBoundingClientRect();return this.rot?(n-r.top)/r.height:(t-r.left)/r.width}},u1=navigator.standalone===!0||!document.fullscreenElement&&matchMedia(`(display-mode: standalone),(display-mode: fullscreen)`).matches,d1=null,f1=``,p1=()=>{let e=innerHeight;if(navigator.standalone!==!0||!document.body)return e;d1||(d1=document.createElement(`div`),d1.style.cssText=`position:fixed;left:0;top:0;width:0;height:100vh;visibility:hidden;pointer-events:none`,document.body.append(d1));let t=d1.offsetHeight;return t>e&&t-e<70&&t<=Math.max(screen.width,screen.height)?t:e};function m1(e){let t=document.documentElement,n=innerWidth,r=p1(),i=l1.want&&r>n&&matchMedia(`(pointer:coarse)`).matches,a=l1.rot,o=[n,r,i].join();if(o!==f1||e===!0){f1=o,l1.rot=i,l1.w=i?r:n,l1.h=i?n:r,t.classList.toggle(`app`,navigator.standalone===!0),t.classList.toggle(`rot`,i),t.classList.toggle(`low`,l1.h<500),t.classList.toggle(`sho`,l1.h<366),t.classList.toggle(`nar`,l1.h<500&&l1.w<640),t.classList.toggle(`tall`,l1.h>l1.w);for(let[e,i]of[[`--pw`,n],[`--ph`,r],[`--w`,l1.w],[`--h`,l1.h]])t.style.setProperty(e,i+`px`);for(let e of l1.fns)e(a!==i)}}var h1=()=>{for(let e of[60,350,900,1700])setTimeout(m1,e)};addEventListener(`resize`,m1),addEventListener(`orientationchange`,h1),addEventListener(`pageshow`,h1),document.addEventListener(`visibilitychange`,()=>{document.hidden||h1()});async function g1(e){if(l1.want=e,e)try{let e=document.documentElement.requestFullscreen?.({navigationUI:`hide`});e&&await e.catch(()=>{}),await screen.orientation?.lock?.(`landscape`).catch(()=>{})}catch{}else try{navigator.keyboard?.unlock?.(),screen.orientation?.unlock?.(),document.fullscreenElement&&await document.exitFullscreen().catch(()=>{})}catch{}m1()}var _1=/Mac/.test(navigator.platform||``),v1=()=>_1||!!(navigator.keyboard?.lock&&(document.fullscreenElement||matchMedia(`(display-mode: fullscreen),(display-mode: standalone)`).matches));async function y1(e){try{e?(document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await navigator.keyboard?.lock?.([`Escape`])):(navigator.keyboard?.unlock?.(),document.fullscreenElement&&await document.exitFullscreen())}catch{}}m1();var W=e=>document.querySelector(e),b1=e=>[...document.querySelectorAll(e)],x1=[2,0,1],S1={key:`<circle cx="8" cy="15" r="3.500"/><path d="M10.600 12.400 19 4M16 7l2.500 2.500M13.500 9.500l1.800 1.800"/>`,fuse:`<rect x="6.500" y="9" width="11" height="6" rx="1.500"/><path d="M2.500 12h4M17.500 12h4M10 12h4"/>`,cutter:`<path d="M8 3l4 7 4-7M12 10l-4.500 11M12 10l4.500 11"/><circle cx="12" cy="10" r="1.300"/>`,battery:`<rect x="3" y="8" width="16" height="8" rx="2"/><path d="M21.500 11v2M9 10l-2 2.200h3L8 14.500"/>`,charm:`<rect x="7" y="7" width="10" height="13" rx="2"/><path d="M12 7c-2.500-1.500-2-4 0-4s2.500 2.500 0 4M10 11h4M12 11v5M10 13.500h4"/>`,ext:`<path d="M9 9h6v10.500a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 19.500zM12 9V5M9.500 5h5M14.500 5l4 2.500M9 13h6"/>`,clock:`<circle cx="12" cy="13" r="7"/><path d="M12 9.500V13l2.500 1.500M4 5.500 7 3M20 5.500 17 3"/>`,fuel:`<path d="M6.500 8h7.500l4 3.500v7.500a1.800 1.800 0 0 1-1.800 1.800H6.300A1.800 1.800 0 0 1 4.500 19v-9a2 2 0 0 1 2-2zM7.500 8V4.500h5.500V8M8.200 12.500l5.600 5M13.800 12.500l-5.600 5"/>`,bkey:`<path d="M5 12.500h9l-1.200-2V7.800a3.300 3.300 0 0 0-6.600 0v2.700zM8.500 14.800h2M19 9v9.500M19 18.500h-3M19 15.800h-2.300"/><circle cx="19" cy="6.800" r="2.200"/>`,drink:`<path d="M7.500 6h9v12.700a1.800 1.800 0 0 1-1.800 1.800H9.300a1.800 1.800 0 0 1-1.800-1.800zM7.500 6l1-2.500h7l1 2.500M12.700 9l-2.500 4.200h3.600L11.300 17.400"/>`,salt:`<path d="M8.700 7.500h6.600c2.400 2.800 3.700 5.600 3.700 8.300a4.200 4.200 0 0 1-4.200 4.200H9.200A4.200 4.200 0 0 1 5 15.800c0-2.700 1.300-5.500 3.700-8.300zM8.700 7.500 7.500 4h9l-1.200 3.500M9.600 12.300v.01M13.800 11.800v.01M11.700 14.700v.01M15 15.300v.01M8.900 16.500v.01M12.900 17.400v.01"/>`},C1=e=>`<svg viewBox="0 0 24 24">${S1[e]}</svg>`,w1=class{constructor(){this.el={hud:W(`#hud`),dot:W(`.dot`),ring:W(`.ring`),rc:b1(`.ring circle`)[1],pill:W(`.pill`),toast:W(`.toast`),goal:W(`.goal span`),lk:b1(`.lk i`),stk:W(`.stk`),eye:W(`.eye`),bell:W(`.bell`),bt:W(`.bell em`),arc:W(`.arc`),arci:W(`.arc i`),inv:W(`.inv`),joy:W(`.joy`),knob:W(`.joy i`),sub:W(`.sub1`),bA:W(`#bA`),bB:W(`#bB`),bC:W(`#bC`),bL:W(`#bL`),bR:W(`#bR`),bRc:b1(`#bR circle`)[1]},this.tq=[],this.cache={},this.mp=null,l1.on(()=>{this.mp&&(this.mapSize(),this.fit())})}pc(e){document.body.classList.toggle(`pc`,e)}scr(e,t=!0){W(`#`+e).classList.toggle(`on`,t)}joy(){let e=this.el.joy,t=this.el.knob;return{show:(t,n)=>{e.style.left=t+`px`,e.style.top=n+`px`,e.classList.add(`on`)},move:(n,r,i)=>{t.style.transform=`translate(${n}px,${r}px)`,e.classList.toggle(`run`,i)},hide:()=>{e.classList.remove(`on`,`run`),t.style.transform=``}}}load(e,t){for(let t of b1(`.bar i`))t.style.width=(e*100).toFixed(1)+`%`;e>=1&&(W(`#turn .bar`).style.opacity=0),t&&(W(`#load p`).textContent=t)}seg(e,t,n){let r=W(e),i=[...r.querySelectorAll(`button`)],a=r.querySelector(`i`);a.style.width=`calc((100% - 6px)/${i.length})`;let o=(e,t)=>{i.forEach((t,n)=>{let r=t.dataset.v===e;t.classList.toggle(`on`,r),r&&(a.style.transform=`translateX(${n*100}%)`)}),t&&n&&n(e)};return i.forEach(e=>e.onclick=()=>o(e.dataset.v,1)),o(t),o}range(e,t,n){let r=W(e),i=+r.dataset.min,a=+r.dataset.max,o=t,s=()=>{r.style.setProperty(`--v`,(o-i)/(a-i)),r.setAttribute(`aria-valuenow`,Math.round(o))};s();let c=e=>{o=Math.round(i+(a-i)*Math.max(0,Math.min(1,l1.frac(r,e.clientX,e.clientY)))),s(),n(o)};return r.onpointerdown=e=>{r.setPointerCapture(e.pointerId),c(e),r.onpointermove=c},r.onpointerup=r.onpointercancel=()=>{r.onpointermove=null},r.onkeydown=e=>{let t={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];t&&(o=Math.max(i,Math.min(a,o+t*(a-i)/20)),s(),n(o),e.preventDefault())},e=>{o=e,s()}}prompt(e,t){let n=e?e+ +!!t:``;if(this.cache.p===n)return;this.cache.p=n;let r=this.el;if(r.dot.classList.toggle(`on`,!!e),r.pill.classList.toggle(`on`,!!e),r.bA.classList.toggle(`on`,!!e),e){if(r.pill.textContent=``,document.body.classList.contains(`pc`)){let e=document.createElement(`kbd`);e.textContent=t?`按住 E`:`E`,r.pill.append(e)}else t&&(e=`按住　`+e);r.pill.append(e)}}ring(e){let t=e>0;t!==this.cache.r&&(this.cache.r=t,this.el.ring.classList.toggle(`on`,t)),t&&(this.el.rc.style.strokeDashoffset=157*(1-Math.min(1,e)))}toast(e,t=3.4,n){if(n){let r=this.tq.findIndex(e=>!e[2]);r<0?this.tq.push([e,t,n]):this.tq.splice(r,0,[e,t,n])}else this.tq.push([e,t,n]);if(this.tq.length>3){let e=this.tq.findIndex(e=>!e[2]);this.tq.splice(e<0?1:e,1)}this.tb?n&&!this.tr&&(this.tr=1,clearTimeout(this.tt),this.el.toast.classList.remove(`on`),this.tt=setTimeout(()=>this.nextT(),180)):this.nextT()}nextT(){let e=this.tq.shift(),t=this.el.toast;e?(this.tb=1,this.tr=+!!e[2],t.textContent=e[0],t.classList.toggle(`r`,!!e[2]),t.classList.add(`on`),clearTimeout(this.tt),this.tt=setTimeout(()=>{t.classList.remove(`on`),this.tt=setTimeout(()=>this.nextT(),420)},e[1]*1e3)):this.tb=this.tr=0}clear(){this.tq.length=0,clearTimeout(this.tt),this.tb=this.tr=0,this.el.toast.classList.remove(`on`),this.el.bell.classList.remove(`on`),this.cache.b=null,this.sub(``),this.prompt(``),this.ring(0)}goal(e,t,n=0,r=0){let i=n+`/`+r;if(this.cache.st!==i){this.cache.st=i;let e=this.el.stk;e.textContent=``;for(let t=0;t<r;t++){let r=document.createElement(`i`);t<n&&(r.className=`x`),e.append(r)}}this.cache.g!==e&&(this.cache.g=e,this.el.goal.textContent=e),t.forEach((e,t)=>this.el.lk[t]&&this.el.lk[t].classList.toggle(`on`,!!e)),this.cache.ln!==t.length&&(this.cache.ln=t.length,this.el.lk.forEach((e,n)=>{e.style.display=n<t.length?``:`none`}))}inv(e,t){let n={};e.forEach(e=>(n[e.kind]||=[]).push(e));let r=JSON.stringify(Object.entries(n).map(([e,t])=>[e,t.length]));if(this.cache.i===r)return;this.cache.i=r;let i=this.el.inv,a=this.brk&&!n.charm?(this.kinds||[]).indexOf(`charm`):-1;this.brk=0,i.textContent=``;for(let e in n){let r=document.createElement(`button`);if(r.className=`it gl`+([`battery`,`clock`,`ext`,`fuel`,`drink`,`salt`].includes(e)?` use`:``)+((this.kinds||[]).includes(e)?` old`:``),r.innerHTML=C1(e),n[e].length>1){let t=document.createElement(`sup`);t.textContent=n[e].length,r.append(t)}r.onclick=n=>{n.stopPropagation(),t(e)},r.addEventListener(`touchstart`,e=>e.stopPropagation(),{passive:!0}),i.append(r)}if(this.kinds=Object.keys(n),a>=0){let e=document.createElement(`div`);e.className=`it gl brk`,e.innerHTML=C1(`charm`)+C1(`charm`),i.insertBefore(e,i.children[a]||null),setTimeout(()=>e.remove(),1200)}}arc(e,t){this.cache.a!==t&&(this.cache.a=t,this.el.arc.classList.toggle(`on`,t)),t&&(this.el.arci.style.transform=`scaleX(${Math.max(0,e).toFixed(3)})`,this.el.arci.style.background=e<.25?`#ff453a`:`#fff`)}run(e,t,n,r,i){let a=this.el,o=`${+!!e}${+!!t}${+!!r}${+(n<.25)}${+!!i}`;this.cache.rn!==o&&(this.cache.rn=o,a.bR.classList.toggle(`off`,!e),a.bR.classList.toggle(`on`,!!t),a.bR.classList.toggle(`tired`,!!r),a.bR.classList.toggle(`lowst`,n<.25),a.bR.classList.toggle(`hot`,!!i));let s=Math.round(n*100);this.cache.rv!==s&&(this.cache.rv=s,a.bRc.style.strokeDashoffset=(100-s)*1.98)}eye(e){let t=Math.min(1,e*1.25).toFixed(2);this.cache.e!==t&&(this.cache.e=t,this.el.eye.style.opacity=t,this.el.eye.style.transform=`scaleY(${(.35+.65*Math.min(1,e)).toFixed(2)})`,this.el.eye.style.color=e>.95?`#f00`:``)}bell(e,t=`放學鐘在響`,n=`推開大門`){let r=e!==null;if(r&&this.cache.bl!==t){this.cache.bl=t;let e=this.el.bell;e.querySelector(`b`).textContent=t,e.querySelector(`span`).textContent=n}if(this.cache.b!==r&&(this.cache.b=r,W(`#map`).classList.toggle(`bl`,r),this.el.bell.classList.toggle(`on`,r)),r){let t=Math.ceil(e)+``;this.el.bt.textContent!==t&&(this.el.bt.textContent=t)}}sub(e,t){let n=this.el.sub;clearTimeout(this.st),e?(n.textContent=e,n.classList.add(`on`),t&&(this.st=setTimeout(()=>n.classList.remove(`on`),t*1e3))):n.classList.remove(`on`)}tog(e,t){this.el[e].classList.toggle(`on`,t)}breath(e){this.cache.br!==e&&(this.cache.br=e,this.el.bB.classList.toggle(`on2`,e),this.el.hud.classList.toggle(`hiding`,e),this.el.bC.style.display=this.el.bL.style.display=this.el.bR.style.display=e?`none`:``)}tapOff(e,t,n){let r=1,i=W(`#`+e),a=()=>{r=0,this.off=null,this.scr(e,!1),i.removeEventListener(`pointerdown`,o),removeEventListener(`keydown`,o)},o=e=>{e.preventDefault(),e.stopPropagation(),a(),n&&n()};this.off=a,setTimeout(()=>{r&&(i.addEventListener(`pointerdown`,o),addEventListener(`keydown`,o))},t)}shut(){this.off&&this.off(),this.mapOff(),this.scr(`pause`,!1)}note(e,t){W(`#note .pn`).textContent=e,this.scr(`note`),this.tapOff(`note`,350,t)}map(e){let t=W(`#map`),n=W(`#mfl`).querySelector(`i`);t.classList.toggle(`one`,!!e.one),t.classList.toggle(`flat`,!!e.flat),W(`#map .dy`).textContent=``,this.mp={o:e,f:e.lay,at:e.lay,k:1,el:{},mk:``},n.style.transition=`none`,this.mfl=this.seg(`#mfl`,String(e.lay),e=>this.plan(+e)),n.offsetWidth,n.style.transition=``,this.info(e.info),this.plan(e.lay,1),this.scr(`map`),this.el.hud.classList.add(`mapon`),this.mapSize(),this.fit(),this.mapAt(e)}mapOff(){this.mp&&(this.mp=null,this.scr(`map`,!1),this.el.hud.classList.remove(`mapon`))}mapSize(){this.mp.k=W(`#map .fp`).clientWidth/37.2}mapNew(e){let t=this.mp;t&&(t.o={...t.o,...e},this.plan(t.f,1),this.info(e.info),this.fit(),t.last&&this.mapAt(t.last))}mapStep(e){let t=this.mp,n=t&&!t.o.one?x1.indexOf(t.f)+e:-1;n>=0&&n<3&&this.mfl(String(x1[n]),1)}plan(e,t){let n=this.mp,r=x1.indexOf(e)-x1.indexOf(n.f);if(!r&&!t)return;n.f=e;let i=W(`#map svg.pl`),a=e*100,o=n.o.rooms.filter(t=>t.f===e),s=(e,t,n)=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let e in t)r.setAttribute(e,t[e]);return n!==void 0&&(r.textContent=n),i.append(r),r},c=e=>e.id.startsWith(`stairs`);i.textContent=``,n.r={},n.on=void 0;for(let e of o)n.r[e.id]=s(`rect`,{x:e.x0-a+.08,y:e.z0+.08,width:e.x1-e.x0-.16,height:e.z1-e.z0-.16,rx:.55,class:e.cor?`c`:c(e)?`s`:``});for(let e of o)if(!e.cor){let t=(e.x0+e.x1)/2-a,n=(e.z0+e.z1)/2;s(`text`,{x:t,y:n-(e.n?.8:0),class:c(e)?`s`:``},e.short),e.n&&s(`text`,{x:t,y:n+1.15,class:`n`},`缺席 `+e.n)}e||s(`text`,{x:18,y:30.55,class:`g`},`大門`),r&&(n.last&&this.mapAt(n.last),W(`#map .fp`).animate?.([{opacity:0,transform:`translateY(${r>0?-9:9}px)`},{opacity:1,transform:`none`}],{duration:340,easing:`cubic-bezier(.22,1,.36,1)`}))}mapAt(e){let t=this.mp;if(!t)return;t.last=e;let n=W(`#map .dy`),r=e=>e>150?2:+(e>50);if(e.lay!==t.at){let n=t.at;if(t.at=e.lay,t.f===n){this.mfl(String(e.lay),1);return}}if(t.on!==e.rm){t.on=e.rm;for(let n in t.r)t.r[n].classList.toggle(`on`,n===e.rm)}let i=(e,i,a,o,s,c=``)=>{let l=t.el[e];l||(l=t.el[e]=document.createElement(`i`),l.className=i,l.innerHTML=s,n.append(l)),l.t=t.fr;let u=r(a)===t.f;return l.style.opacity=+!!u,u&&(l.style.transform=`translate(${((a-t.f*100+.6)*t.k).toFixed(2)}px,${((o+.6)*t.k).toFixed(2)}px)${c}`),l};t.fr=(t.fr||0)+1,(e.pings||[]).forEach((e,t)=>i(`p`+t+(e.r?`r`:``),`pi`+(e.r?` r`:``),e.x,e.z,``));for(let t of e.mates||[]){let e=i(`m`+t.s,`md`,t.x,t.z,`<b></b>`);e.n!==t.n&&(e.n=t.n,e.firstChild.textContent=t.n,e.style.setProperty(`--c`,t.c))}i(`me`,`ma`,e.x,e.z,`<svg viewBox="-1.100 -1.100 2.200 2.200"><path d="M0-.95 .72.75 0 .35-.72.75z"/></svg>`,` rotate(${(-e.yaw).toFixed(3)}rad)`);for(let e in t.el)t.el[e].t!==t.fr&&(t.el[e].remove(),delete t.el[e]);let a=e.lay+`:`+(e.mates||[]).map(e=>r(e.x));if(t.mk!==a){t.mk=a;for(let t of b1(`#mfl button`)){let n=+t.dataset.v;t.classList.toggle(`own`,n===e.lay),t.classList.toggle(`has`,(e.mates||[]).some(e=>r(e.x)===n))}}}info(e){let t=W(`#map .tx`),n=(e,t,n,r)=>{let i=document.createElement(t);return n&&(i.className=n),r&&(i.textContent=r),e.append(i),i};if(t.textContent=``,typeof e.gate==`string`)n(t,`p`,``,e.gate);else{let r=n(t,`p`,`gt`);for(let[t,i]of e.gate)n(r,`span`,t?`on`:``,i.replace(/，/g,`，​`))}if(e.order){let r=n(t,`p`,`od`);n(r,`b`,``,`巡堂順序`),n(r,`span`,``,e.order)}if(e.wall.length){let r=n(t,`p`);n(r,`b`,``,`牢房牆上寫著`);for(let t of e.wall)n(r,`span`,``,t)}}fit(){let e=W(`#map .tx`),t=l1.h<500?13.5:15,n=()=>e.style.fontSize=t+`px`;for(n();t>9.5&&e.scrollHeight>e.clientHeight+1;)t-=.5,n()}pad(e,t){let n=b1(`#pad .dsp b`),r=W(`#pad .ks`),i=``,a=()=>n.forEach((e,t)=>e.textContent=i[t]||`·`);a(),r.textContent=``;let o=()=>{this.off=null,this.scr(`pad`,!1),removeEventListener(`keydown`,l)},s=()=>{o(),e(null)},c=n=>{if(n===`×`)return s();if(n===`⌫`)return i=i.slice(0,-1),t(),a();i.length>3||(i+=n,t(),a(),i.length===4&&setTimeout(()=>{if(e(i))o();else{let e=W(`#pad .pn`);e.classList.remove(`no`),e.offsetWidth,e.classList.add(`no`),i=``,a()}},260))},l=e=>{/^Digit|^Numpad\d/.test(e.code)?c(e.code.slice(-1)):e.code===`Backspace`?c(`⌫`):e.code===`Escape`&&(e.preventDefault(),s())};for(let e of[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`×`,`0`,`⌫`]){let t=document.createElement(`button`);t.textContent=e,t.onclick=()=>c(e),r.append(t)}addEventListener(`keydown`,l),this.off=o,this.scr(`pad`)}over(e){let t=W(`#over`);t.className=`scr`+(e.win?` win`:``)+(e.end?` end`:``),W(`#over .st`).textContent=e.title,W(`#ag`).textContent=e.co?`回房間`:`再來一次`,W(`#hm`).textContent=e.co?`離開`:`回主選單`;let n=W(`#over .cn`);n.textContent=``;for(let t=0;t<(e.max||0);t++){let r=document.createElement(`i`);t<e.n&&(r.className=`x`),n.append(r)}W(`#over p`).textContent=(e.text||``).replace(/ /g,`\xA0`);let r=W(`#over .seatmap`);r.textContent=``;for(let t of e.seats||[]){let n=document.createElement(`b`);n.textContent=t,t===e.me&&(n.className=`me`),r.append(n)}t.offsetWidth,t.classList.add(`on`)}co(e){let t=W(`#hud .mt`);t.textContent=``,this.mc={},document.body.classList.toggle(`co`,!!e);for(let n of e||[]){let e=document.createElement(`div`);e.className=`mc`,e.innerHTML=`<i></i><b></b><span></span>`,e.style.setProperty(`--c`,n.el.style.getPropertyValue(`--c`)),e.children[1].textContent=n.n,t.append(e),this.mc[n.s]={d:e,w:``}}}mate(e,t,n){let r=this.mc[e],i=t+n;r&&r.w!==i&&(r.w=i,r.d.className=`mc `+n+(t?` s`:``),r.d.children[2].textContent=t)}wait(e,t){let n=e+t;this.cache.wt!==n&&(this.cache.wt=n,W(`#wait p`).textContent=e,W(`#wait em`).textContent=t,W(`#wait small`).textContent=t===``?`大門還開著`:`秒後大門會鎖上`)}say(e,t=2.6){let n=W(`#say`);n.textContent=e,n.classList.add(`on`),clearTimeout(this.sy),this.sy=setTimeout(()=>n.classList.remove(`on`),t*1e3)}},T1=class{constructor(e,t){this.el=e,this.joy=t,this.on=!1,this.mx=this.my=0,this.run=!1,this.lx=this.ly=0,this.hold=!1,this.breath=!1,this.q=[],this.keys={},this.sens=1,this.inv=1,this.touch=matchMedia(`(pointer:coarse)`).matches,this.locked=!1,this.mv=null,this.lk=null,this.rb=null,this.latch=0,this.busy=()=>!1,this.onlock=null;let n=e=>{if(this.on){e.preventDefault(),this.touch=!0;for(let n of e.changedTouches){let[e,r]=l1.map(n.clientX,n.clientY);e<l1.w*.42&&!this.mv?(this.mv={id:n.identifier,x:e,y:r},t.show(e,r)):this.lk||={id:n.identifier,x:e,y:r,x0:e,y0:r,t:performance.now(),far:0}}}},r=e=>{if(this.on){e.preventDefault();for(let n of e.changedTouches){let[e,r]=l1.map(n.clientX,n.clientY);if(this.mv&&n.identifier===this.mv.id){let n=e-this.mv.x,i=r-this.mv.y,a=Math.hypot(n,i),o=Math.min(a,46)/(a||1);if(t.move(n*Math.min(1,51.52/(a||1)),i*Math.min(1,51.52/(a||1)),this.run),n*=o/46,i*=o/46,Math.hypot(n,i)<.14&&(n=i=0),this.mx=n,this.my=i,a>78.2){let n=(a-78.2)/a;this.mv.x+=(e-this.mv.x)*n,this.mv.y+=(r-this.mv.y)*n,t.show(this.mv.x,this.mv.y,1)}}this.lk&&n.identifier===this.lk.id&&this.look(this.lk,e,r)}}},i=e=>{for(let n of e.changedTouches)this.mv&&n.identifier===this.mv.id&&(this.mv=null,this.mx=this.my=0,this.rb||this.runOff(),t.hide()),this.lk&&n.identifier===this.lk.id&&(this.on&&this.lk.far<12&&performance.now()-this.lk.t<260&&this.q.push(`tap`),this.lk=null)};e.addEventListener(`touchstart`,n,{passive:!1}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i),e.addEventListener(`touchcancel`,i),e.addEventListener(`mousedown`,e=>{!this.on||this.touch&&e.sourceCapabilities?.firesTouchEvents||(this.locked?e.button===0&&(this.q.push(`act`),this.hold=!0):(this.drag={x:e.clientX,y:e.clientY},this.lock(),this.onlock&&this.onlock()))}),addEventListener(`mouseup`,()=>{this.drag=null,this.keys.KeyE||(this.hold=!1)}),addEventListener(`mousemove`,e=>{if(!this.on)return;let t=0,n=0;if(this.locked){if(t=e.movementX,n=e.movementY,Math.abs(t)>260||Math.abs(n)>260)return}else if(this.drag)t=e.clientX-this.drag.x,n=e.clientY-this.drag.y,this.drag={x:e.clientX,y:e.clientY};else return;this.lx-=t*.0021*this.sens,this.ly-=n*.0021*this.sens*this.inv}),document.addEventListener(`pointerlockchange`,()=>{let t=this.locked;this.locked=document.pointerLockElement===e,t&&!this.locked&&this.on&&!this.releasing&&this.q.push(`pause`),this.releasing=!1}),addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey||e.code===`AltLeft`||e.code===`F10`)&&this.busy()&&!/INPUT|TEXTAREA/.test(e.target?.tagName||``)&&e.preventDefault()},!0),addEventListener(`wheel`,e=>{(e.ctrlKey||e.metaKey)&&this.busy()&&e.preventDefault()},{passive:!1}),addEventListener(`keydown`,e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.repeat){this.on&&e.preventDefault();return}if(this.keys[e.code]=1,!this.on)return;let t={KeyE:`act`,KeyF:`light`,KeyC:`crouch`,ControlLeft:v1()?`crouch`:`ctrl`,Escape:`pause`,KeyP:`pause`,KeyM:`map`,Tab:`map`,KeyQ:`shout`,Digit1:`i0`,Digit2:`i1`,Digit3:`i2`,Digit4:`i3`}[e.code];t&&(this.q.push(t),e.preventDefault()),e.code===`KeyE`&&(this.hold=!0),e.code===`Space`&&(this.breath=!0,e.preventDefault()),this.kb()}),addEventListener(`keyup`,e=>{this.keys[e.code]=0,e.code===`KeyE`&&(this.hold=!1),e.code===`Space`&&(this.breath=!1),this.kb()}),addEventListener(`blur`,()=>{this.keys={},this.hold=this.breath=!1,this.kb()})}look(e,t,n){let r=t-e.x,i=n-e.y;e.x=t,e.y=n,e.far=Math.max(e.far,Math.hypot(t-e.x0,n-e.y0));let a=.0062*this.sens*(1+Math.min(1.1,Math.hypot(r,i)/26));this.lx-=r*a,this.ly-=i*a*.82*this.inv}runKey(e){let t=e=>[...e.changedTouches].find(e=>this.rb&&e.identifier===this.rb.id),n=e=>{if(!t(e))return;let n=this.rb,r=e.type===`touchend`&&n.far<14&&performance.now()-n.t<260;this.rb=null,this.latch=r&&!n.was?performance.now():0,this.run=!!this.latch};e.addEventListener(`touchstart`,e=>{if(e.preventDefault(),e.stopPropagation(),!this.on||this.rb)return;this.touch=!0;let t=e.changedTouches[0],[n,r]=l1.map(t.clientX,t.clientY);this.rb={id:t.identifier,x:n,y:r,x0:n,y0:r,t:performance.now(),far:0,was:!!this.latch},this.run=!0;try{navigator.vibrate&&navigator.vibrate(12)}catch{}},{passive:!1}),e.addEventListener(`touchmove`,e=>{e.preventDefault();let n=t(e);if(!n||!this.on)return;let[r,i]=l1.map(n.clientX,n.clientY);this.look(this.rb,r,i)},{passive:!1}),e.addEventListener(`touchend`,n),e.addEventListener(`touchcancel`,n)}runOff(){this.latch=0,!this.rb&&this.touch&&(this.run=!1)}kb(){if(this.mv)return;let e=this.keys,t=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),n=(e.KeyS||e.ArrowDown?1:0)-(e.KeyW||e.ArrowUp?1:0),r=Math.hypot(t,n)||1;this.mx=t/r,this.my=n/r,!this.rb&&!this.latch&&(this.run=!!(e.ShiftLeft||e.ShiftRight))}lock(){if(!this.touch)try{let e=this.el.requestPointerLock({unadjustedMovement:!1});e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){this.locked&&(this.releasing=!0,document.exitPointerLock())}set(e){this.on=e,e||(this.mv=this.lk=this.rb=null,this.latch=0,this.mx=this.my=0,this.run=this.hold=this.breath=!1,this.joy.hide(),this.q.length=0,this.keys={},this.unlock()),this.lx=this.ly=0}take(){this.latch&&!this.mv&&!this.rb&&performance.now()-this.latch>1500&&this.runOff();let e=[this.lx,this.ly,this.q.splice(0)];return this.lx=this.ly=0,e}},E1={names:`alarm.bang.bargate.bat_in.bell.bellr.binlid.boil.breath.buzz.cab.can_drop.carton.celldoor.chain.chalk.charm.chase.closet0.closet1.cloth.code_no.code_ok.crawl.creak.cutting.dcrack.door0.door1.drag0.drag1.drag2.drag_cab.dragbody.drawer.drink.drip.drone.dropin.dscream.dstep0.dstep1.dstep2.fdrawer.fuse.g_come.g_found.g_here.g_laugh.g_leave.g_n43.g_see.g_still.gasp.gate.gate2.gen.genstart.growl.hatch.heart.heel0.heel1.heel2.hit.key.knock.ladder.latch.locked.p_battery.p_bkey.p_charm.p_clock.p_cutter.p_drink.p_ext.p_fuel.p_fuse.p_key.p_salt.pa_absent.pa_end.pa_n13.pa_n43.pa_n7.pa_see.pa_start.pant.paper0.paper1.piano.piano1.ping.pour.power.rain.ratchet.rummage.salt.saltburn.scare.scratch.scream1.scream2.scream3.sdoor0.sdoor1.shutter.slam.splash0.splash1.splash2.spotted.spray.stall0.stall1.steam.step0.step1.step2.step3.sting.strain.swell.tap0.tap1.tap2.thunder1.thunder2.torch.unlock.whisper`.split(`.`),loops:{buzz:4,alarm:3,rain:8,drone:20,chase:8,bellr:3,gen:4.6,boil:6}},e0=new Set(`heel0.heel1.heel2.drag0.drag1.drag2.whisper.growl.spotted.knock.g_laugh.g_found.g_still.g_come.g_here.g_n43.g_leave.g_see.chalk.slam.piano.piano1.dstep0.dstep1.dstep2.dcrack.dscream.splash0.splash1.splash2.door0.door1.sdoor0.sdoor1.creak.bang`.split(`.`)),t0=e=>e?.catch?.(()=>{}),n0=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||``)&&navigator.maxTouchPoints>1,r0=class{constructor(){this.b={},this.vol=.9,this.occ=()=>0,this.px=this.pz=0,this.lps=new Set,this.halt=this.on=!1,this.bad=n0,this.slow=!1,this.fail=0,this.nt=-1e9,this.make(),this.watch()}make(){let e=window.AudioContext||window.webkitAudioContext,t=this.c=new e({latencyHint:`interactive`});this.out=t.createGain(),this.lim=t.createDynamicsCompressor(),this.lim.threshold.value=-9,this.lim.ratio.value=12,this.lim.attack.value=.002,this.lim.release.value=.18,this.duck=t.createGain(),this.world=t.createGain(),this.world.connect(this.duck),this.duck.connect(this.out),this.out.connect(this.lim),this.lim.connect(t.destination),this.out.gain.value=this.vol,t.onstatechange=()=>{t===this.c&&t.state===`interrupted`&&performance.now()-this.nt>1200&&(this.bad=!0)}}get names(){return E1.names}async decode(e,t){for(let n=0;n<2;n++){if(this.b[e]=await new Promise((e,r)=>{let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,a=(this.dc||=new i(1,1,Math.max(44100,this.c.sampleRate))).decodeAudioData(n?t:t.slice(0),e,r);a&&a.catch&&a.catch(r)}).catch(()=>null),this.b[e])return;this.dc=null,await new Promise(e=>setTimeout(e,250))}}renew(){let e=this.c;this.bad=this.slow=!1,this.fail++,this.nt=performance.now();try{e.onstatechange=null,t0(e.close())}catch{}try{navigator.audioSession&&(navigator.audioSession.type=`auto`)}catch{}this.sess(),this.make();for(let e of this.lps)e.run()}sess(){try{if(navigator.audioSession){navigator.audioSession.type!==`playback`&&(navigator.audioSession.type=`playback`);return}}catch{}if(n0)try{if(!this.sil){let e=4410,t=new DataView(new ArrayBuffer(4454)),n=(e,n)=>[...n].forEach((n,r)=>t.setUint8(e+r,n.charCodeAt(0)));n(0,`RIFF`),t.setUint32(4,4446,!0),n(8,`WAVEfmt `),t.setUint32(16,16,!0),t.setUint16(20,1,!0),t.setUint16(22,1,!0),t.setUint32(24,8820,!0),t.setUint32(28,8820,!0),t.setUint16(32,1,!0),t.setUint16(34,8,!0),n(36,`data`),t.setUint32(40,e,!0);for(let n=0;n<e;n++)t.setUint8(44+n,128);let r=this.sil=new Audio(URL.createObjectURL(new Blob([t],{type:`audio/wav`})));r.loop=!0,r.setAttribute(`playsinline`,``),r.disableRemotePlayback=!0}t0(this.sil.play())}catch{}}arm(e){let t=new Map,n={capture:!0,passive:!0},r=!0;addEventListener(`touchstart`,e=>{for(let n of e.changedTouches)t.set(n.identifier,[n.clientX,n.clientY])},n),addEventListener(`touchcancel`,e=>{for(let n of e.changedTouches)t.delete(n.identifier)},n),addEventListener(`touchend`,e=>{r=!1;for(let n of e.changedTouches){let e=t.get(n.identifier);t.delete(n.identifier),e&&Math.hypot(n.clientX-e[0],n.clientY-e[1])<14&&(r=!0)}},n);let i=t=>{this.unlock(t.type!==`touchend`||r),e()};for(let e of[`touchend`,`click`,`mousedown`,`keydown`])addEventListener(e,i,n),addEventListener(e,i,{passive:!0})}unlock(e=!0){if(this.halt)return;this.on=!0;let t=this.c;if(t.state===`closed`||(this.bad||this.slow)&&e&&performance.now()-this.nt>1500*2**Math.min(4,this.fail))this.renew();else if(this.sess(),t.state===`running`)return;this.wake()}wake(){let e=this.c,t=e.currentTime;e.state!==`running`&&t0(e.resume());try{let t=e.createBufferSource();t.buffer=e.createBuffer(1,1,22050),t.connect(e.destination),t.start(0)}catch{}clearTimeout(this.wt),this.wt=setTimeout(()=>{e!==this.c||this.halt||document.hidden||(e.state===`running`&&e.currentTime>t?this.fail=0:this.slow=!0)},900)}watch(){let e=null,t=0,n=0;setInterval(()=>{let r=this.c,i=r.currentTime,a=performance.now();!this.on||this.halt||document.hidden?e=null:r.state===`running`?e!==null&&a-t<700||(e===null||i!==e?(e!==null&&(n=this.fail=0,this.slow=!1),e=i,t=a):(e=null,n++?this.bad=!0:(t0(r.suspend()),setTimeout(()=>{r===this.c&&!this.halt&&t0(r.resume())},250)))):(e=null,t0(r.resume()))},1e3);let r=()=>{this.stale(),this.sil?.pause()};document.addEventListener(`visibilitychange`,()=>{document.hidden&&r()}),addEventListener(`pagehide`,r)}volume(e){this.vol=e,this.out.gain.setTargetAtTime(e,this.c.currentTime,.05)}pause(e){this.halt=e,e?(this.stale(),t0(this.c.suspend())):this.on&&this.wake()}stale(){n0&&(this.bad=!0)}node(e){let t=this.c,n=t.createGain();n.gain.value=e.vol??1;let r=n;if(e.lp||e.pos){let i=t.createBiquadFilter();i.type=`lowpass`,i.frequency.value=e.lp||18e3,n.connect(i),r=i,n.f=i}if(e.pos){let i=t.createPanner();if(i.panningModel=e0.has(e.name)?`HRTF`:`equalpower`,i.distanceModel=`inverse`,i.refDistance=e.ref??1.6,i.rolloffFactor=e.roll??1.15,i.maxDistance=60,this.setPos(i,e.pos),r.connect(i),r=i,n.p=i,!e.noocc){let t=this.occ(e.pos.sx??e.pos.x,e.pos.sz??e.pos.z);n.f.frequency.value=[16e3,1500,620,380][t],n.gain.value*=[1,.75,.55,.6][t]}}return r.connect(e.dry?this.out:this.world),n}setPos(e,t){let n=t.y??1.2,r=this.c.currentTime;e.positionX?(e.positionX.setTargetAtTime(t.x,r,.02),e.positionY.setTargetAtTime(n,r,.02),e.positionZ.setTargetAtTime(t.z,r,.02)):e.setPosition(t.x,n,t.z)}play(e,t={}){let n=this.b[e];if(!n)return null;let r=this.c.createBufferSource();r.buffer=n,r.playbackRate.value=t.rate??1;let i=this.node({...t,name:e});return t.pos&&!(t.pos.y>-9)&&(t.pos.y=1.2),r.connect(i),r.start(this.c.currentTime+(t.delay||0)),r.onended=()=>{try{i.disconnect(),i.p&&i.p.disconnect()}catch{}},r.g=i,r}loop(e,t={}){let n=this.b[e];if(!n)return{set(){},rate(){},pos(){},stop(){},lp(){}};let r=E1.loops[e]||n.duration,i={v:0,r:t.rate??1,f:t.lp||18e3,p:t.pos},a=()=>this.c.currentTime;return i.run=()=>{let o=i.s=this.c.createBufferSource();o.buffer=n,o.loop=!0,E1.loops[e]&&(o.loopStart=.15,o.loopEnd=.15+r),o.playbackRate.value=i.r,i.g=this.node({...t,pos:i.p,vol:0,lp:i.f,name:e,noocc:1}),o.connect(i.g),o.start(),i.v&&i.g.gain.setTargetAtTime(i.v,a(),.25)},i.set=(e,t=.3)=>{Math.abs(e-i.v)<.002||(i.v=e,i.g.gain.setTargetAtTime(e,a(),t))},i.rate=e=>{i.r=e,i.s.playbackRate.setTargetAtTime(e,a(),.1)},i.lp=(e,t=.2)=>{i.f=e,i.g.f&&i.g.f.frequency.setTargetAtTime(e,a(),t)},i.pos=e=>{i.p=e,i.g.p&&this.setPos(i.g.p,e)},i.stop=(e=.3)=>{i.set(0,e),this.lps.delete(i);try{i.s.stop(a()+e*6)}catch{}},this.lps.add(i),i.run(),i.set(t.vol??1,.4),i}listen(e,t,n,r,i){let a=this.c.listener;this.c.currentTime;let o=-Math.sin(r)*Math.cos(i),s=Math.sin(i),c=-Math.cos(r)*Math.cos(i),l=Math.sin(r)*Math.sin(i),u=Math.cos(i),d=Math.cos(r)*Math.sin(i);this.px=e,this.pz=n,a.positionX?(a.positionX.value=e,a.positionY.value=t,a.positionZ.value=n,a.forwardX.value=o,a.forwardY.value=s,a.forwardZ.value=c,a.upX.value=l,a.upY.value=u,a.upZ.value=d):(a.setPosition(e,t,n),a.setOrientation(o,s,c,l,u,d))}dip(e,t=.05,n=1.5){let r=this.duck.gain,i=this.c.currentTime;r.cancelScheduledValues(i),r.setTargetAtTime(e,i,t),r.setTargetAtTime(1,i+n,.8)}},i0=(e,t)=>e+Math.floor(Math.random()*t),a0=class e extends wo{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new er(8355711):new er(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new ca,f=new R,p=new R,m=new R,h=new _t,g=new R(0,0,-1),_=new pt,v=new R,y=new R,b=new pt,x=new _t,S=new ht(a,o,{samples:l,type:d}),C=new ml({name:c.name===void 0?`unspecified`:c.name,uniforms:dl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),f.set(0,0,1),f.applyMatrix4(h),v.subVectors(p,m),v.dot(f)>0&&this.forceUpdate===!1)return;v.reflect(f).negate(),v.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),y.subVectors(p,g),y.reflect(f).negate(),y.add(p),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(f),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(f,p),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(b)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let d=n.viewport;d!==void 0&&e.state.viewport(d),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};a0.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function o0(e,t){for(let n in e){let r=e[n],i=r.userData.near||=r.geometry,a=t&&i.userData.far||i;r.geometry!==a&&(r.geometry=a)}}function s0(e){let t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=4+t,i=(t,[n,i,a],o,s)=>{let c=new t(e,r+n,o*s),l=new Float32Array(o*s);for(let e=0;e<o;e++)for(let t=0;t<s;t++)l[e*s+t]=i[t]+c[e*s+t]*a[t];return l},a={meta:n,geo:{}};for(let t of n.meshes){let n=new ea,o=t.count;if(n.setAttribute(`position`,new ui(i(Uint16Array,t.p,o,3),3)),t.n!==void 0&&n.setAttribute(`normal`,new ui(new Int8Array(e,r+t.n,o*3),3,!0)),t.uv&&n.setAttribute(`uv`,new ui(i(Uint16Array,t.uv,o,2),2)),t.uv1&&n.setAttribute(`uv1`,new ui(i(Uint16Array,t.uv1,o,2),2)),t.c){let i=new ta(new Uint8Array(e,r+t.c[0],o*4),4);n.setAttribute(`color`,new ia(i,3,0,!0)),n.setAttribute(`ao1`,new ia(i,1,3,!0))}if(t.sk&&(n.setAttribute(`skinIndex`,new ui(new Uint8Array(e,r+t.sk[0],o*4),4)),n.setAttribute(`skinWeight`,new ui(new Uint8Array(e,r+t.sk[1],o*4),4,!0))),t.mo){n.morphTargetsRelative=!0,n.morphAttributes.position=[],n.morphAttributes.normal=[],n.userData.morphs=Object.keys(t.mo);for(let i of n.userData.morphs){let[a,s,c]=t.mo[i],l=new Int16Array(e,r+a,o*3),u=new Int8Array(e,r+c,o*3);n.morphAttributes.position.push(new ui(Float32Array.from(l,e=>e*s),3)),n.morphAttributes.normal.push(new ui(Float32Array.from(u,e=>e/63),3))}}let s=t.i[2]===2?new Uint16Array(e,r+t.i[0],t.i[1]):new Uint32Array(e,r+t.i[0],t.i[1]);if(n.setIndex(new ui(s,1)),n.userData.info=t,a.geo[t.name]=n,t.l){let i=new ea;i.attributes=n.attributes,i.morphAttributes=n.morphAttributes,i.morphTargetsRelative=n.morphTargetsRelative,i.userData=n.userData,i.setIndex(new ui(new Uint16Array(e,r+t.l[0],t.l[1]),1)),n.userData.far=i}}return a}var c0={uStat:{value:new er(1,1,1)},uLamp:{value:new er(0,0,0)},uLM2:{value:null},uMoon:{value:new er(.24,.34,.56)},uGh:{value:new pt(0,0,0,0)},uGhY:{value:0},uProbe:{value:null},uProbeBox:{value:new pt(0,0,1,1)},uTime:{value:0},uAmb:{value:0},uTn:{value:0},uTp:{value:[0,1,2].map(()=>new pt)},uTd:{value:[0,1,2].map(()=>new pt(0,0,1,0))}};{let e=`getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay )`,t=tf;t.lights_pars_begin.includes(e)?t.lights_pars_begin=t.lights_pars_begin.replace(e,`( pow2( saturate( 1.0 - pow4( lightDistance / spotLight.distance ) ) ) / ( pow( lightDistance, spotLight.decay ) + .34 ) )`):console.warn(`spot falloff not patched`)}var l0=`uniform sampler2D uProbe,uLM2; uniform vec4 uProbeBox,uGh; uniform vec3 uStat,uLamp,uMoon; uniform float uAmb,uGhY; varying vec3 vWP; varying vec3 vWN;
#ifdef USE_AO1
varying float vAO;
#endif
float ghDim(){ float d=distance(vWP.xz,uGh.xy)+4.*max(0.,abs(vWP.y-uGhY-1.4)-1.7); return 1.-uGh.z*(1.-smoothstep(1.2,6.5,d))*uGh.w; }
vec3 bakedLight(vec3 e,vec2 l){ l*=l*l; return (e*e*e*uStat*4.0+l.x*uLamp*4.0)*ghDim()+l.y*uMoon*4.0; } // l.x：復電後的日光燈，l.y：月光
vec3 probeAt(vec2 q,float f){ float x=(q.x+f)/3.; return bakedLight(texture2D(uProbe,vec2(x,q.y*.5)).rgb,texture2D(uProbe,vec2(x,.5+q.y*.5)).rg); } // 三層樓的光並排放在同一張圖：地下室、一樓、二樓
vec3 probeLight(){ vec2 q=clamp(vWP.xz*uProbeBox.zw,vec2(.004),vec2(.996)); float h=(vWP.y+3.5)/3.3,f=clamp(floor(h),0.,2.); vec3 c=probeAt(q,f); if(vWP.z<4.7&&vWP.x>18.&&vWP.x<21.5){ float t=fract(h); if(t>.25&&f<1.5) c=mix(c,probeAt(q,f+1.),smoothstep(.25,.9,t)); } return c*(.66+.34*clamp(vWN.y,-1.,1.))+vec3(uAmb); }
uniform int uTn; uniform vec4 uTp[3],uTd[3];
vec3 mateLight(){ vec3 s=vec3(0.),n=normalize(vWN); for(int i=0;i<3;i++){ if(i>=uTn) break; vec3 d=vWP-uTp[i].xyz; float L=length(d),c=dot(d,uTd[i].xyz)/max(L,.001); if(c<.72||uTp[i].w<.01) continue; float k=smoothstep(.72,.965,c); s+=vec3(1.,.93,.82)*(uTp[i].w*(k*k*.8+.2*k)*smoothstep(uTd[i].w+.7,uTd[i].w,L)/(.5+L*L*.16)*clamp(-dot(n,d)/max(L,.001)*.9+.1,0.,1.)); } return s; }`;function u0(e={}){let{map:t,nr:n,lightMap:r,probe:i=!0,rough:a=1,normalScale:o=1,alphaTest:s=0,side:c=0,color:l=0xffffff,vertexColors:u=!1,sss:d=0,wet:f=0,emissive:p=0,emissiveMap:m=null,emissiveIntensity:h=1,name:g=``,world:_=0,transparent:v=!1,opacity:y=1,metal:b=0,ao:x=!1,knee:S=0,a2c:C=0,hair:w=0,dk:T=0,spec:E=1,tint:D=null,lm2:O=null,sway:ee=null,scroll:k=null}=e,A=new gl({map:t,normalMap:n||null,roughness:a,metalness:b,color:l,side:c,alphaTest:s,vertexColors:u,emissive:p,emissiveMap:m,emissiveIntensity:h,lightMap:r||null,transparent:v,opacity:y});A.name=g,x&&(A.defines={...A.defines,USE_AO1:1}),A.normalScale.set(o,o);let te=!r&&i;return C&&(A.alphaToCoverage=!0),A.onBeforeCompile=e=>{Object.assign(e.uniforms,c0),O&&(e.uniforms.uLM2={value:O}),A.userData.shader=e,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vWN;
#ifdef USE_AO1
attribute float ao1; varying float vAO;
#endif`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
      { vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp_=instanceMatrix*wp_;
      #endif
      #ifdef USE_AO1
      vAO=ao1;
      #endif
      vWP=(modelMatrix*wp_).xyz; vWN=inverseTransformDirection(transformedNormal,viewMatrix); }`),ee&&(e.uniforms.uSway=ee,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec4 uSway[2]; uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      { vec4 w_=modelMatrix*vec4(position,1.); float k_=smoothstep(2.0,.35,position.y); transformed.z+=(sin(uTime*.9+w_.x*1.7+w_.z*2.3)*.030+sin(uTime*1.7+w_.x*4.1)*.010)*k_; for(int i=0;i<2;i++){ vec2 d_=w_.xz-uSway[i].xz; float r_=length(d_*vec2(1.,.9)); if(abs(w_.y-uSway[i].y-1.)<1.6) transformed.z+=(d_.y>=0.?1.:-1.)*uSway[i].w*smoothstep(.95,.10,r_)*.62*(.35+.65*k_); } }`));let t=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+l0);n&&(t=t.replace(`#include <roughnessmap_fragment>`,`vec3 nrTex=texture2D(normalMap,vNormalMapUv).xyz; float roughnessFactor=clamp(roughness*nrTex.b,.05,1.);`).replace(`#include <normal_fragment_maps>`,tf.normal_fragment_maps.replace(`vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;`,`vec3 mapN; mapN.xy=nrTex.xy*2.0-1.0; mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));`))),t=t.replace(`#include <lights_fragment_maps>`,`
      #ifdef USE_LIGHTMAP
        irradiance += bakedLight(texture2D(lightMap,vLightMapUv).rgb,texture2D(uLM2,vLightMapUv).rg)+vec3(uAmb);
      #endif
      ${te?`irradiance += probeLight();`:``}
      irradiance += mateLight();
      #ifdef USE_AO1
        float ao_=clamp(vAO,0.,1.); irradiance*=ao_; reflectedLight.directDiffuse*=mix(1.,ao_,.55); reflectedLight.directSpecular*=ao_; /* 很細的三角形邊緣，內插會算到範圍外面，不夾住會變成一顆亮點 */
      #endif`),t=t.replace(`#include <lights_fragment_maps>`,``),d&&(t=t.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      { float w=pow(1.-saturate(dot(geometryNormal,geometryViewDir)),2.5); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.34,.07,.05)*w*${d.toFixed(2)}*(reflectedLight.directDiffuse.g+.02); }`)),(T||E!==1)&&(t=t.replace(`#include <aomap_fragment>`,`reflectedLight.directSpecular*=${E.toFixed(3)}${T?`*smoothstep(.003,.055,diffuseColor.g)`:``};
#include <aomap_fragment>`)),u&&(t=t.replace(`#include <color_fragment>`,`diffuseColor*=clamp(vColor,0.,1.);`)),D&&(e.uniforms.uTint={value:D},t=t.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb*=mix(uTint,vec3(1.),smoothstep(.3,.7,diffuseColor.a)); diffuseColor.a=1.;`)),C===2&&(t=t.replace(`#include <alphatest_fragment>`,`
      #ifdef ALPHA_TO_COVERAGE
        diffuseColor.a=clamp((diffuseColor.a-.09)*1.55,0.,1.); if(diffuseColor.a<.06) discard;
      #else
        if(diffuseColor.a<alphaTest) discard;
      #endif`)),S&&(t=t.replace(`#include <opaque_fragment>`,`{ float L_=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)), o_=max(L_-${S.toFixed(3)},0.); outgoingLight*=(L_-o_+o_/(1.+o_*3.0))/max(L_,1e-4); }
      #include <opaque_fragment>`)),w&&(t=t.replace(`#include <lights_physical_pars_fragment>`,`vec3 hairT;
`+tf.lights_physical_pars_fragment.replace(`reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;`,`
        { vec3 hv=normalize(directLight.direction+geometryViewDir); float sh=material.diffuseContribution.g*26.; vec3 t1=normalize(hairT+geometryNormal*(sh*.16-.02)), t2=normalize(hairT+geometryNormal*(sh*.12-.16)); float a1=dot(t1,hv), a2=dot(t2,hv), w=smoothstep(-.15,.55,dot(geometryNormal,directLight.direction)); reflectedLight.directSpecular += directLight.color*w*(vec3(.80,.86,1.)*pow(sqrt(max(0.,1.-a1*a1)),190.)*.052*sh*sh+vec3(1.,.93,.86)*pow(sqrt(max(0.,1.-a2*a2)),30.)*.0075*sh); }`)),t=t.replace(`#include <lights_fragment_begin>`,`hairT=normalize(vHT);
#include <lights_fragment_begin>`).replace(`#include <common>`,`#include <common>
varying vec3 vHT;`),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 strand; varying vec3 vHT;`).replace(`#include <defaultnormal_vertex>`,`vec3 hT_=strand;
#ifdef USE_SKINNING
hT_=(skinMatrix*vec4(hT_,0.)).xyz;
#endif
vHT=normalMatrix*hT_;
#include <defaultnormal_vertex>`)),e.fragmentShader=t},A.customProgramCacheKey=()=>[!!n,te,u,!!r,d,x,S,C,w,T,E,!!D,!!ee].join(),A}function d0(t,n){let r=new bn,i={},a={},o={},s={},c=(t,n=4)=>(t&&!t.userData.r&&(t.wrapS=t.wrapT=e,t.anisotropy=n,t.needsUpdate=!0,t.userData.r=1),t),l=new Set([`decal`,`decal2`,`glass`,`frost`,`emit`,`emit2`,`moon`]),u=[`floor`,`wall`,`ceil`,`wood`,`metal`,`tile`,`ground`,`conc`,`brick`,`parquet`],d=(e,t=-1)=>{let r=t>=0,i=(r?`L`+t:`P`)+e;if(o[i])return o[i];let a,s=e.endsWith(`2`)?n.atlas2:n.atlas;for(let e of u)c(n[e],8),c(n[e+`_n`],4);return e===`glass`||e===`frost`?(a=u0({map:n.glass,transparent:!0,side:2,rough:e===`frost`?.55:.1,spec:.22,color:e===`frost`?9149083:4608591,opacity:e===`frost`?1.9:.62,name:i}),a.depthWrite=!1,a.forceSinglePass=!0):n[e]&&u.includes(e)?a=u0({map:n[e],nr:n[e+`_n`],lightMap:r?n[`light`+t]:null,lm2:r?n[`lamp`+t]:null,vertexColors:!0,ao:!0,name:i}):e===`decal`||e===`decal2`?(a=u0({map:s,transparent:!0,vertexColors:!0,ao:!0,rough:.6,name:i}),a.depthWrite=!1,a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2):a=e===`emit`||e===`emit2`?function(e){let t=new ao({map:e,vertexColors:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,c0),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uGh; uniform vec3 uStat; uniform float uGhY; varying vec3 vWP;`).replace(`#include <opaque_fragment>`,`float d_=distance(vWP.xz,uGh.xy)+4.*max(0.,abs(vWP.y-uGhY-1.4)-1.7); outgoingLight*=uStat*2.6*(1.-uGh.z*(1.-smoothstep(1.2,6.5,d_))*uGh.w);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>`glow`,t}(s):e===`moon`?function(e){let t=new ao({map:e,color:new er(1.25,1.3,1.4)});return t.name=`moon`,t}(n.atlas2):u0({map:s,vertexColors:!0,ao:!0,rough:.72,name:i}),o[i]=a},f=e=>{let t=s0(e),o=[];for(let e of[0,1,2,3])n[`light`+e]&&n[`light`+e].channel!==1&&(n[`light`+e].channel=1,n[`light`+e].flipY=!0,n[`light`+e].needsUpdate=!0);Object.assign(s,t.meta);for(let e in t.geo){let[n,s,c]=e.split(`|`),u=c.replace(`~`,``),f=t.geo[e];if(n===`D`){(a[s]||=[]).push([u,f]);continue}let p=n[0]===`L`,m=new wo(f,d(u,p?+n[1]:-1));m.name=e,m.receiveShadow=!u.startsWith(`emit`)&&u!==`moon`,m.castShadow=p?[`wall`,`tile`,`conc`,`brick`].includes(u):!l.has(u)&&s!==`sky`,[`glass`,`frost`].includes(u)&&(m.renderOrder=3),u.startsWith(`decal`)&&(m.renderOrder=1),f.computeBoundingSphere(),m.matrixAutoUpdate=!1,(i[s]||=[]).push(m),r.add(m),o.push(m)}return o};return f(t),{group:r,rooms:i,make:(e,t=!0)=>{let n=new bn;n.userData.tag=e;for(let[r,i]of a[e]){let e=new wo(i,d(r));e.castShadow=t,e.receiveShadow=!0,n.add(e)}return n},mats:o,meta:s,get:d,add:f}}function f0(e){let t=e.attributes.position,n=e.attributes.uv,r=e.index,i=new Float32Array(t.count*3);for(let e=0;e<r.count;e+=3){let a=r.getX(e),o=r.getX(e+1),s=r.getX(e+2),c=n.getX(o)-n.getX(a),l=n.getY(o)-n.getY(a),u=n.getX(s)-n.getX(a),d=c*(n.getY(s)-n.getY(a))-u*l;if(Math.abs(d)<1e-12)continue;let f=Math.sign(d),p=[0,0,0];for(let e=0;e<3;e++){let n=t.getComponent(o,e)-t.getComponent(a,e),r=t.getComponent(s,e)-t.getComponent(a,e);p[e]=f*(c*r-u*n)}let m=Math.hypot(...p)||1;for(let e of[a,o,s])for(let t=0;t<3;t++)i[e*3+t]+=p[t]/m}e.setAttribute(`strand`,new ui(i,3))}function p0(e,t){let n=s0(e),r=n.meta,i=new bn,a=[],o={};for(let[e,t,n,s,c]of r.bones){let l=new us;if(l.name=e,l.userData.rest=new R(n,s,c),a.push(l),o[e]=l,t<0)l.position.set(n,s,c),i.add(l);else{let e=r.bones[t];l.position.set(n-e[2],s-e[3],c-e[4]),a[t].add(l)}l.userData.pos0=l.position.clone()}i.updateMatrixWorld(!0);let s=new ms(a),c={skin:u0({map:t.g_h,nr:t.g_hn,normalScale:1,sss:.55,knee:.2,dk:1,name:`ghostSkin`}),cloth:u0({map:t.g_b,nr:t.g_bn,side:2,alphaTest:.5,a2c:1,knee:.2,name:`ghostCloth`}),hair:u0({map:t.g_hair,side:2,alphaTest:.32,a2c:2,rough:.6,hair:1,name:`ghostHair`})};c.eyes=u0({map:t.g_h,rough:.06,name:`ghostEye`,emissive:0xffffff,emissiveMap:t.g_h,emissiveIntensity:0});let l={},u={face:c.skin,hands:c.skin,cloth:c.cloth,hair:c.hair,eyes:c.eyes};for(let e in n.geo){let r=new ls(n.geo[e],u[e]);r.bind(s,new _t),r.frustumCulled=!1,r.castShadow=e!==`eyes`,r.receiveShadow=!0,l[e]=r,i.add(r),e===`hair`&&f0(n.geo[e]),e===`hair`&&(r.customDepthMaterial=new _l({map:t.g_hair,alphaTest:.85,side:2}))}return{group:i,by:o,bones:a,meshes:l,mats:c,meta:r,skeleton:s}}var m0=(e=0,t=0,n=0)=>new R(e,t,n),h0=()=>new we,g0=(e,t,n)=>Math.max(t,Math.min(n,e)),_0=(e,t,n)=>e+(t-e)*n,v0=(e,t,n)=>{let r=g0((n-e)/(t-e),0,1);return r*r*(3-2*r)},y0=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),b0=new Et;new _t;var x0=m0(),S0=m0(),C0=m0(),w0=m0(),T0=h0(),E0=h0(),ev=(e,t=0)=>Math.sin(e*1.7+t*5.1)*.5+Math.sin(e*3.13+t*2.3)*.3+Math.sin(e*7.7+t*9.7)*.2,tv=(e,t,n,r=`YXZ`)=>h0().setFromEuler(b0.set(e,t,n,r)),nv=(e,t)=>{let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-t.dot(n)).normalize(),i=m0().crossVectors(n,r);return new _t().makeBasis(i,n,r)},rv=[`scare`,`lunge`,`shriek`,`low`,`near`],iv={bend:.08,gait:0,reach:0,jaw:0,grin:0,neck:0,drop:0,claw:.3,owl:.4,lean:0,shake:.12,sway:.6,cr:0,dn:.2,lo:0,bw:0},av={bow:{...iv,bend:.16,bw:1,claw:.06,owl:0,shake:.02,sway:.3,dn:0},idle:{...iv},walk:{...iv,bend:.15,drop:.02,owl:.8,dn:.26},alert:{...iv,bend:-.02,grin:.8,neck:.1,claw:.5,owl:1,shake:.1,dn:.08},chase:{...iv,bend:.4,reach:.1,jaw:.62,grin:.6,neck:.1,drop:.06,claw:.55,owl:0,shake:.3,sway:.5,dn:.1},crawl:{...iv,bend:.1,jaw:.62,neck:.2,claw:1,owl:.5,shake:.4,sway:0,cr:1,dn:0},leer:{...iv,bend:.24,reach:1,grin:1,neck:.3,claw:.15,owl:.8,lean:1,dn:.14},lunge:{...iv,bend:.36,reach:1,jaw:1,neck:.6,claw:.45,owl:0,lean:1,shake:.3,dn:0},peek:{...iv,bend:.7,reach:.25,grin:1,neck:.6,drop:.12,claw:.6,owl:.8,lean:1,shake:.15,dn:.06},bang:{...iv,bend:.22,reach:1,jaw:.5,drop:.03,claw:.1,owl:.2,shake:.5,sway:.3,dn:.05},lean:{...iv,bend:.85,reach:.1,grin:.9,neck:.6,drop:.1,claw:.5,owl:.6,lean:1,dn:.1},stun:{...iv,bend:-.1,reach:1,jaw:.8,drop:.05,claw:.7,owl:0,shake:.8,dn:.1},scare:{...iv,bend:.5,reach:1,jaw:1,neck:.4,drop:.04,claw:.8,owl:0,lean:1,shake:.1,dn:0},near:{...iv,bend:.42,grin:1,claw:.3,owl:0,shake:.03,dn:-.1},lowpeek:{...iv,bend:.1,grin:1,neck:.4,claw:1,owl:.8,lean:1,sway:0,cr:1,dn:-.12,lo:1},low:{...iv,bend:.1,reach:1,jaw:1,neck:.4,claw:1,owl:0,lean:1,shake:.1,sway:0,cr:1,dn:0},shriek:{...iv,bend:.14,reach:.25,jaw:1,neck:.3,claw:.8,owl:0,shake:.3,sway:.3,dn:0},stare:{...iv,bend:.06,grin:.9,claw:.3,owl:1,shake:.02,dn:.12},drag:{...iv,bend:.9,reach:1,grin:.9,neck:.3,drop:.1,claw:.05,owl:.2,lean:1,dn:.05}},ov=m0(),sv=m0(),cv=m0(),lv=h0();function uv(e,t,n,r){if(sv.copy(e).addScaledVector(n,-n.dot(e)),cv.copy(t).addScaledVector(n,-n.dot(t)),sv.length()<.15||cv.length()<.15)return T0.setFromUnitVectors(e,t);sv.normalize(),cv.normalize();let i=Math.acos(g0(sv.dot(cv),-1,1)),a=Math.sign(C0.crossVectors(sv,cv).dot(n))||1;return i=i>2&&a!==r?r*(Math.PI*2-i):a*i,lv.setFromAxisAngle(n,i),sv.copy(e).applyQuaternion(lv),T0.setFromUnitVectors(sv,t).multiply(lv)}var dv=class{constructor(e){this.g=e,this.b=e.by,this.R={};for(let t of e.bones)this.R[t.name]=t.userData.rest;this.G={},this.P={};for(let t of e.bones)this.G[t.name]=h0(),this.P[t.name]=t.userData.rest.clone();this.t=Math.random()*50,this.ph=0,this.p={...iv},this.s={...this.p},this.lx=this.ly=this.roll=0,this.tw={t:2,v:0,d:0},this.hold=0,this.steps=[];let t=this.R,n=(e,n)=>t[e].distanceTo(t[n]);this.len={th:n(`thighL`,`shinL`),sh:n(`shinL`,`footL`),ua:n(`uparmL`,`loarmL`),la:n(`loarmL`,`handL`)},this.ank={L:t.footL.y,R:t.footR.y-(e.meta.groundR||0)},this.hair=(e.hairNames||[`hFL`,`hFR`,`hL`,`hR`,`hBL`,`hBR`]).map((n,r)=>{let i=[0,1,2].map(e=>t[n+e].clone());return i.push(m0(...e.meta.hairTips[r])),{n,r:i,p:i.map(e=>e.clone()),v:i.map(()=>m0()),l:[0,1,2].map(e=>i[e].distanceTo(i[e+1]))}}),this.basisCache={};let r=e.meshes.face;this.mi={scream:r.geometry.userData.morphs.indexOf(e.hairNames?`fear`:`scream`),grin:r.geometry.userData.morphs.indexOf(e.hairNames?`blink`:`grin`)},this.first=!0,this.headWorld=m0()}local(e,t,n){let r=this.b[e],i=this.G;i[e].copy(t),r.quaternion.copy(i[n]).invert().multiply(t)}fk(e,t,n){let r=this.G,i=this.P,a=this.b[e];a.quaternion.copy(n),r[e].copy(r[t]).multiply(n),i[e].copy(a.position).applyQuaternion(r[t]).add(i[t])}ik(e,t,n,r,i,a,o,s){let c=this.G,l=this.P,u=this.R;l[e].copy(this.b[e].position).applyQuaternion(c[r]).add(l[r]);let d=l[e],f=x0.copy(i).sub(d),p=f.length(),m=(o+s)*.999;p>m&&(f.multiplyScalar(m/p),p=m),p<.05&&(p=.05);let h=f.clone().normalize(),g=g0((o*o+p*p-s*s)/(2*o*p),-1,1),_=Math.sqrt(1-g*g),v=a.clone().addScaledVector(h,-a.dot(h)).normalize(),y=d.clone().addScaledVector(h,g*o).addScaledVector(v,_*o),b=d.clone().add(f),x=e,S=this.basisCache[x]||=[nv(u[t].clone().sub(u[e]),e[0]===`t`?m0(0,0,1):m0(0,0,-1)).transpose(),nv(u[n].clone().sub(u[t]),e[0]===`t`?m0(0,0,1):m0(0,0,-1)).transpose()];T0.setFromRotationMatrix(nv(y.clone().sub(d),v).multiply(S[0])),this.local(e,T0,r),l[t].copy(y),T0.setFromRotationMatrix(nv(b.clone().sub(y),v).multiply(S[1])),this.local(t,T0,e),l[n].copy(b)}update(e,t){let n=this.g,r=this.G,i=this.P,a=this.R,o=this.b,s=this.s,c=this.len,l=c.ua+c.la;this.t+=e;let u=this.t,d=av[t.mode]?t.mode:`idle`,f=t.speed||0,p=av[d];for(let n in p)s[n]=y0(s[n],t.over&&t.over[n]!==void 0?t.over[n]:n===`jaw`&&t.jaw!==void 0?t.jaw:p[n],rv.includes(d)?n===`jaw`?t.jawK||15:26:n===`jaw`?8:n===`cr`?6.5:5,e);if(this.first)for(let e in p)s[e]=t.over&&t.over[e]!==void 0?t.over[e]:e===`jaw`?0:p[e];let m=s.cr,h=v0(1.7,2.7,f)*(1-m),g=_0(_0(1.24,2.25,h),1.7,m),_=_0(_0(.62,.46,h),.52,m),v=v0(.02,.5,f),y=this.ph;this.ph+=(t.back?-1:1)*f*e/g;let b=e=>e-Math.floor(e);if(f>.05){let e=e=>t.back?b(this.ph+e)>b(y+e):b(this.ph+e)<b(y+e);m>.5?(e(0)||e(.5))&&this.steps.push(`tap`):(e(0)&&this.steps.push(`heel`),e(.5)&&this.steps.push(`drag`))}let x=this.tw;x.t-=e,x.t<0&&(x.t=3.5+Math.random()*6,x.v=(Math.random()<.5?-1:1)*(.1+Math.random()*.14),x.d=.08+Math.random()*.16),x.d-=e;let S=x.d>0?x.v:x.v*=Math.exp(-e*6),C=this.ph*6.2832,w=Math.cos(C)*v*(1-m),T=Math.sin(C)*v,E=a.hips.y+.008-.03*v-s.drop+w*.034+Math.cos(C*2)*.014*v-h*.06,D=.6-s.lo*.2+Math.sin(C*2)*.035*v;o.hips.position.set(a.hips.x-T*.045*(1-h*.4),_0(E,D,m)-(t.gnd?.05:0),a.hips.z-s.lean*.12-m*.3),i.hips.copy(o.hips.position),r.hips.copy(tv(_0(.06+h*.14,1.3+s.lo*.22,m),-T*_0(.14,.2,m),T*_0(.08,.16,m)+w*.04)),o.hips.quaternion.copy(r.hips);let O=Math.sin(u*1.9)*.02,ee=s.bend*(1-m)+m*.1,k=.07*(1-m)*s.sway;this.fk(`spine1`,`hips`,tv(ee*.42+O,T*.08,-T*.06+k)),this.fk(`spine2`,`spine1`,tv(ee*.4+ev(u*.9,1)*.025*s.shake,T*.12+ev(u*.7,2)*.06,-T*.06+ev(u*.8,3)*.04+k*.6)),this.fk(`spine3`,`spine2`,tv(ee*.36-m*.22,T*.12,S*.05+ev(u*.6,7)*.02-k*.9));let A=1+s.neck*.16;for(let e of[`neck2`,`neck3`,`head`])o[e].position.copy(o[e].userData.pos0).multiplyScalar(A);this.fk(`neck1`,`spine3`,tv(ee*.16+.04-m*.55+s.bw*.24,0,S*.06)),this.fk(`neck2`,`neck1`,tv(-ee*.12-m*.45+s.bw*.26,0,S*.06)),this.fk(`neck3`,`neck2`,tv(-ee*.14-m*.3+s.bw*.24,0,S*.06)),t.head&&s.lean>.02&&this.ccd(t.head,s.lean),this.look(e,t,!1,S);for(let e of[`L`,`R`]){let a=e===`L`?1:-1;this.fk(`clav`+e,`spine3`,tv(0,-s.reach*.25*a,a*(-.1+s.reach*.1)+(e===`R`?.06:0)*(1-s.reach)));let f=w0.copy(o[`uparm`+e].position).applyQuaternion(r[`clav`+e]).add(i[`clav`+e]).clone(),p=Math.sin(C+(e===`L`?0:Math.PI))*v,y=m0(f.x+a*(.03+.008*ev(u,a+3)+h*.05),f.y-l*.985+.02*ev(u*.7,a),f.z+.035+p*_0(.16,.2,h)-h*.16+(e===`R`?.02:0)),x=.045*s.shake,S=m0(a*(.17+.06*ev(u*2.2,a+1))+x*ev(u*9,a),f.y-.06+.12*ev(u*1.7,a+5)+p*.12,f.z+l*.86+x*ev(u*8,a+9)),w;if(d===`bang`){let t=b(u*2.17+(e===`L`?.5:0)),n=t<.62?v0(0,.62,t):1-v0(.62,.74,t);S.set(a*.17,f.y+.06+n*.34,f.z+.4-n*.3)}else d===`stun`?S.set(a*.1+.03*ev(u*9,a),i.head.y-.02+.04*ev(u*8,a+2),i.head.z+.17):d===`shriek`&&S.set(a*(.62+.05*ev(u*7,a)),f.y+.1+.1*ev(u*6,a+1),f.z+.36);t.hands&&t.hands[e]&&S.copy(n.group.worldToLocal(S0.copy(t.hands[e]))),w=y.lerp(S,g0(s.reach+(t.hands&&t.hands[e]?+(d===`drag`):0),0,1));let T=t.hands&&t.hands[e]&&d===`low`?0:m;if(T>.01){let n=b(this.ph+(e===`L`?0:.5)),r=_*g/2,o,s=0;if(n<_)o=r-n/_*2*r;else{let e=(n-_)/(1-_);o=-r+2*r*v0(0,1,e),s=Math.sin(e*3.1416)*.17}w.lerp(C0.set(a*.33+.03*ev(u,a),.085+s*v,i.spine3.z+.2+o*v*.82),T),t.gnd&&T>.4&&(w.y+=t.gnd(w.x,w.z))}let E=m0(a*.75,-.35-s.reach*.4,-1+s.reach*.7).lerp(C0.set(+a,1.05,-.45),T).normalize();if(this.ik(`uparm`+e,`loarm`+e,`hand`+e,`clav`+e,w,E,c.ua,c.la),T>.01){let t=tv(1.15,a*.35,0);T0.copy(r[`loarm`+e]).multiply(tv(-.35*s.reach,a*.1,a*.12)).slerp(t,T),this.local(`hand`+e,T0,`loarm`+e)}else{let t=tv(-.35*s.reach+.14*ev(u*2.6,a+2)*s.shake,a*.1,a*(.12+.25*s.reach)+.12*ev(u*3.1,a));this.fk(`hand`+e,`loarm`+e,t)}i[`hand`+e].copy(o[`hand`+e].position).applyQuaternion(r[`loarm`+e]).add(i[`loarm`+e]);for(let t=1;t<=5;t++)for(let n=1;n<=3;n++){let r=`f`+t+n+e,i=ev(u*(1.3+t*.37),t*3+n+a)*(.1+.2*s.shake),c=this.curl(r,e,t),l=_0(t===1?.1:n===1?_0(.16,-.2,s.claw):_0(.24,.56,s.claw),t===1?.1:n===1?-.28:.34,m);o[r].quaternion.setFromAxisAngle(c,l+i),n===1&&t>1&&o[r].quaternion.multiply(E0.setFromAxisAngle(C0.set(0,1,0),a*(t-3.4)*-.13*Math.max(s.claw,m)))}}for(let e of[`L`,`R`]){let n=e===`L`?1:-1,r=b(this.ph+(e===`R`?0:.5)),i=_*g/2,l,u=0,d=0;if(r<_)l=i-r/_*2*i,d=e===`R`?0:v0(.6,1,r/_)*.3;else{let t=(r-_)/(1-_);l=-i+2*i*v0(0,1,t),u=Math.sin(t*Math.PI)*(e===`R`?.11+h*.12:.022+h*.13+m*.1),d=e===`R`?Math.sin(t*3.14)*.25-.1*t:.62*Math.sin(t*3.14*.9+.2)}l*=v,u*=v,d*=v*(1-m*.5);let f=m0(n*(.115-h*.03)+o.hips.position.x*.3,this.ank[e]+u+Math.max(0,d)*.06,a.hips.z-.02+l+(e===`L`?-.05:.03)*(1-v));m>.01&&f.lerp(C0.set(n*_0(.36,.3,s.lo),this.ank[e]+u+.02,o.hips.position.z-_0(.14,.6,s.lo)+l*.8),m),t.gnd&&(f.y+=t.gnd(f.x,f.z)),this.ik(`thigh`+e,`shin`+e,`foot`+e,`hips`,f,m0(n*.14,.1,1).lerp(C0.set(n*1.15,.62,.45),m),c.th,c.sh),T0.copy(tv(d+m*.25,n*_0(e===`L`?.42:.12,.75,m),e===`L`?.1*n:0)),this.local(`foot`+e,T0,`shin`+e),o[`toe`+e].quaternion.setFromAxisAngle(C0.set(1,0,0),-Math.max(0,d)*.8)}this.finish(e,t)}headTo(e){let t=x0.copy(e).sub(this.headWorld),n=this.g.group;n.position.add(t);for(let e of this.hair)for(let n of e.p)n.add(t);n.updateMatrixWorld(!0),this.headWorld.setFromMatrixPosition(this.b.head.matrixWorld)}curl(e,t,n){return(this.cx||={})[e]||=(()=>{let e=this.R,r=e[`f`+n+`1`+t],i=e[`f`+n+`3`+t].clone().sub(r).normalize(),a=m0().crossVectors(e[`f51`+t].clone().sub(e[`f21`+t]),e[`f31`+t].clone().sub(e[`hand`+t])).normalize();return t===`R`&&a.negate(),a.y<0&&a.negate(),m0().crossVectors(a,i).normalize().negate()})()}ccd(e,t){let n=this.G,r=this.P,i=this.b,a=this.g.group.worldToLocal(e.clone()),o=[`spine1`,`spine2`,`spine3`,`neck1`,`neck2`,`neck3`],s={spine1:`hips`,spine2:`spine1`,spine3:`spine2`,neck1:`spine3`,neck2:`neck1`,neck3:`neck2`},c=()=>{for(let e of o)n[e].copy(n[s[e]]).multiply(i[e].quaternion),r[e].copy(i[e].position).applyQuaternion(n[s[e]]).add(r[s[e]]);r.head.copy(i.head.position).applyQuaternion(n.neck3).add(r.neck3)};c();let l=o.map(e=>i[e].quaternion.clone());for(let e=0;e<7;e++)for(let e=o.length-1;e>=0;e--){let t=o[e];x0.copy(r.head).sub(r[t]).normalize(),S0.copy(a).sub(r[t]).normalize(),T0.setFromUnitVectors(x0,S0),E0.identity().slerp(T0,.45),E0.multiply(n[t]),i[t].quaternion.copy(T0.copy(n[s[t]]).invert().multiply(E0));let u=l[e].angleTo(i[t].quaternion),d=e<3?.75:.8;u>d&&i[t].quaternion.copy(T0.copy(l[e]).slerp(i[t].quaternion,d/u)),c()}t<1&&(o.forEach((e,n)=>i[e].quaternion.copy(l[n].slerp(i[e].quaternion,t))),c())}look(e,t,n,r=this.tw.v){let i=this.G,a=this.P,o=this.b,s=this.s;n||a.head.copy(o.head.position).applyQuaternion(i.neck3).add(a.neck3);let c=0,l=0,u=0;if(t.look){x0.copy(t.look),this.g.group.worldToLocal(x0).sub(a.head),c=Math.atan2(x0.x,x0.z),l=-Math.atan2(x0.y-.03,Math.hypot(x0.x,x0.z)),Math.abs(c)>2.2&&this.lx*c<0&&Math.abs(this.lx)>.8&&(c=Math.sign(this.lx)*Math.abs(c));let e=1.25+s.owl*1.6;u=+(Math.abs(c)<e+.4),c=g0(c,-e,e),l=g0(l,-1.1,1.2)}u||(c=ev(this.t*.45,4)*(t.scan?1.1:.35),l=.12+ev(this.t*.5,6)*.12);let d=rv.includes(t.mode)?30:[`chase`,`crawl`].includes(t.mode)?12:t.mode===`alert`?16:u?3.2:2.2;this.lx=y0(this.lx,c,d,e),this.ly=y0(this.ly,l,d,e);let f=ev(this.t*.3,8)*.045+r*.55+(t.roll??([`lean`,`leer`,`peek`,`lowpeek`].includes(t.mode)?.1+Math.sin(this.t*.55)*.05:t.mode===`stare`?.1:t.mode===`drag`?.14:0));if(this.roll=y0(this.roll,f,t.rollK||6,e),T0.copy(tv(this.ly*(1-s.bw*.8)+(u?s.dn:0)+s.bw*.98,this.lx*(1-s.bw*.9),this.roll*(1-s.bw*.6))),n)this.local(`head`,T0,`neck3`);else{for(let[e,t,n]of[[`neck2`,`neck1`,.22],[`neck3`,`neck2`,.34]]){let r=tv(0,this.lx*n,0);o[e].quaternion.multiply(r),i[e].copy(i[t]).multiply(o[e].quaternion),a[e].copy(o[e].position).applyQuaternion(i[t]).add(a[t])}a.head.copy(o.head.position).applyQuaternion(i.neck3).add(a.neck3),this.local(`head`,T0,`neck3`)}}finish(e,t){let n=this.g,r=this.G,i=this.P,a=this.b,o=this.s,s=n.meshes.face.morphTargetInfluences;s[this.mi.scream]=o.jaw,s[this.mi.grin]=o.grin*(1-g0(o.jaw,0,1));for(let o of[`eyeL`,`eyeR`]){let s=0,c=0;t.look?(i[o].copy(a[o].position).applyQuaternion(r.head).add(i.head),x0.copy(t.look),n.group.worldToLocal(x0).sub(i[o]).applyQuaternion(T0.copy(r.head).invert()),s=g0(Math.atan2(x0.x,x0.z),-.55,.55),c=g0(-Math.atan2(x0.y,Math.hypot(x0.x,x0.z)),-.42,.4)):s=ev(this.t*2,3)*.25,this[`e`+o]=this[`e`+o]||[0,0];let l=this[`e`+o];l[0]=y0(l[0],s,25,e),l[1]=y0(l[1],c,25,e),a[o].quaternion.copy(tv(l[1],l[0],0))}this.hairSim(Math.min(e,.04),t),n.group.updateMatrixWorld(!0),this.headWorld.setFromMatrixPosition(a.head.matrixWorld)}hairSim(e,t){let n=this.g,r=this.G,i=this.P;this.b;let a=n.group.matrixWorld,o=n.group.getWorldQuaternion(h0()),s=o.clone().multiply(r.head);n.group.updateMatrixWorld(!0);let c=i.head.clone().applyMatrix4(a),l=this.R,u=n.group.scale.x,d=i.spine3.clone().add(i.neck1).multiplyScalar(.5).applyMatrix4(a),f=i.neck2.clone().applyMatrix4(a);if(m0(0,0,1).applyQuaternion(o),t.up){let e=o.clone().invert();ov.set(1,0,0).applyQuaternion(r.head),this.hair.forEach((t,n)=>{let i=`head`;for(let a=0;a<3;a++){let o=t.n+a;uv(t.r[a+1].clone().sub(t.r[a]).normalize().applyQuaternion(r.head),m0(Math.sin(this.t*1.3+n*1.7)*.035*(a+1),-1,Math.sin(this.t*1.1+n*2.3)*.03*(a+1)).normalize().applyQuaternion(e),ov,t.n[1]===`F`?-1:1).multiply(r.head),this.local(o,T0,i),i=o}}),this.first=!1}else{for(let i of this.hair){let a=i.r[0].clone().sub(l.head).multiplyScalar(u).applyQuaternion(s).add(c);if(this.first||i.p[0].distanceToSquared(a)>1)for(let e=0;e<4;e++)i.p[e].copy(i.r[e]).sub(l.head).multiplyScalar(u).applyQuaternion(s).add(c),t.up&&e&&i.p[e].copy(i.p[e-1]).add(S0.set(i.p[e].x-i.p[e-1].x,0,i.p[e].z-i.p[e-1].z).multiplyScalar(.3)).add(S0.set(0,-i.l[e-1],0)),i.v[e].set(0,0,0);let p=i.p.map(e=>e.clone());i.p[0].copy(a);for(let n=1;n<4;n++){i.v[n].y-=9.8*e,i.v[n].multiplyScalar(Math.exp(-e*3.2)),i.p[n].addScaledVector(i.v[n],e);let r=i.r[n].clone().sub(l.head).multiplyScalar(u).applyQuaternion(s).add(c);i.p[n].lerp(r,1-Math.exp(-e*[0,9,3.5,1.4][n]*(t.up?.08:1)))}for(let e=0;e<3;e++)for(let e=1;e<4;e++){let r=x0.copy(i.p[e]).sub(i.p[e-1]),a=r.length()||1e-4;i.p[e].copy(i.p[e-1]).addScaledVector(r,i.l[e-1]*u/a);for(let[r,a]of t.up?[[c,.098]]:n.hairNames?[[c,.094],[f,.068],[d,.112]]:[[c,.1],[f,.074],[d,.15]]){S0.copy(i.p[e]).sub(r);let t=S0.y;if(r!==c&&Math.abs(t)>.2)continue;r!==c&&(S0.y=0);let n=S0.length();n<a*u&&n>1e-4&&(S0.multiplyScalar(a*u/n),i.p[e].x=r.x+S0.x,i.p[e].z=r.z+S0.z,r===c&&(i.p[e].y=r.y+S0.y))}}for(let t=1;t<4;t++)i.v[t].copy(i.p[t]).sub(p[t]).multiplyScalar(1/e).clampLength(0,9);let m=o.clone().invert(),h=`head`;for(let e=0;e<3;e++){let t=i.n+e;uv(i.r[e+1].clone().sub(i.r[e]).normalize().applyQuaternion(r.head),i.p[e+1].clone().sub(i.p[e]).normalize().applyQuaternion(m),ov.set(1,0,0).applyQuaternion(r.head),i.n[1]===`F`?-1:1).multiply(r.head),this.local(t,T0,h),h=t}}this.first=!1}}},fv=[0xf2efe6,0xe9b83a,5221998,0xd8553f];function pv(e,t){let n=s0(e),r={};for(let e of[`boy`,`girl`]){f0(n.geo[e+`|hair`]);let i=e[0];r[e]={skin:u0({map:t[`k${i}_h`],nr:t[`k${i}_hn`],sss:.8,knee:.3,name:`kidSkin`}),hair:u0({map:t.g_hair,side:2,alphaTest:.32,a2c:2,rough:.6,hair:1,name:`kidHair`}),eyes:u0({map:t[`k${i}_h`],rough:.06,name:`kidEye`}),cloth:e=>u0({map:t[`k${i}_b`],nr:t[`k${i}_bn`],side:2,knee:.3,tint:new er(e),name:`kidCloth`})}}return(e,t=0)=>{let i=n.meta.kids[e],a=new bn,o=[],s={},c={},l=r[e];for(let[e,t,n,r,c]of i.bones){let l=new us;if(l.name=e,l.userData.rest=new R(n,r,c),o.push(l),s[e]=l,t<0)l.position.set(n,r,c),a.add(l);else{let e=i.bones[t];l.position.set(n-e[2],r-e[3],c-e[4]),o[t].add(l)}l.userData.pos0=l.position.clone()}a.updateMatrixWorld(!0);let u=new ms(o),d={face:l.skin,hands:l.skin,cloth:l.cloth(fv[t%4]),hair:l.hair,eyes:l.eyes};for(let t in d){let r=new ls(n.geo[e+`|`+t],d[t]);r.bind(u,new _t),r.frustumCulled=!1,r.castShadow=t!==`eyes`,r.receiveShadow=!0,c[t]=r,a.add(r)}return{group:a,by:s,bones:o,meshes:c,mats:d,meta:i,skeleton:u,kind:e,hairNames:e===`girl`?[`hPT`]:[]}}}var mv=(e,t,n)=>Math.max(t,Math.min(n,e)),hv=(e,t,n)=>e+(t-e)*n,gv=(e,t,n)=>{let r=mv((n-e)/(t-e),0,1);return r*r*(3-2*r)},_v=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),vv=e=>e-Math.floor(e),yv=m0(),bv=m0(),xv=m0(),Sv=new we,Cv=new we,wv=new _t,Tv={cr:0,cw:0,ly:0,sit:0,hug:0,fear:0,prone:0},Ev={stand:Tv,crouch:{...Tv,cr:1},crawl:{...Tv,cw:1},closet:{...Tv,hug:1,fear:.25,cr:.1},stall:{...Tv,sit:1,hug:.8,fear:.25},shower:{...Tv,hug:.9,fear:.25},under:{...Tv,prone:1,fear:.2},seat:{...Tv,sit:1},drag:{...Tv,ly:1,fear:.55},scared:{...Tv,hug:1,fear:1,cr:.45}},ey=class extends dv{constructor(e){super(e),this.k={...Tv},this.sp=0,this.torch=0,this.act=0,this.bl=2,this.t=Math.random()*30,this.tx=this.ty=0;let t=this.R,n=m0().copy(t.f31R).add(t.f41R).multiplyScalar(.5).sub(t.handR).normalize(),r=m0().copy(t.f21R).sub(t.f51R);r.addScaledVector(n,-r.dot(n)).normalize(),this.gm=new _t().makeBasis(n,r,m0().crossVectors(n,r)).transpose()}grip(e,t){wv.makeBasis(t,e,xv.crossVectors(t,e)).multiply(this.gm),Sv.setFromRotationMatrix(wv)}update(e,t){let n=this.G,r=this.P,i=this.R,a=this.b,o=this.k,s=this.len,c=s.ua+s.la,l=s.th+s.sh,u=this.t+=e,d=Ev[t.mode]||Tv;this.g.kind;for(let n in o){let r=n===`fear`?Math.max(d[n],t.fear||0):d[n];o[n]=this.first?r:_v(o[n],r,n===`fear`?6:7,e)}let f=t.speed||0,p=f<0?-1:1;this.sp=this.first?Math.abs(f):_v(this.sp,Math.abs(f),9,e);let m=this.sp,h=o.cw,g=o.cr,_=gv(2.5,3.6,m)*(1-h)*(1-g),v=gv(.05,.8,m),y=hv(hv(hv(1.42,2.45,_),.92,g),.95,h),b=hv(hv(.6,.38,_),.58,h),x=this.ph;if(this.ph+=p*m*e/y,m>.1)for(let e of[0,.5])(p>0?vv(this.ph+e)<vv(x+e):vv(this.ph+e)>vv(x+e))&&this.steps.push(h>.5?`crawl`:_>.5?`run`:`walk`);this.torch=_v(this.torch,+!!t.torch,8,e),this.act=_v(this.act,t.act||0,12,e);let S=this.ph*6.2832,C=Math.sin(S)*v,w=Math.cos(S*2)*v,T=Math.sin(u*(_>.5?5:1.7))*.012,E=o.sit,D=o.ly,O=o.prone,ee=(1-h)*(1-D)*(1-O),k=ev(u*.28,3)*(1-v)*ee*(1-E),A=i.hips.y+.004-.022*v-g*l*.4-_*.045+w*hv(.012,.026,_);A=hv(A,.47,E),A=hv(A,.5+w*.012,h),A=hv(A,.135,D),A=hv(A,.115,O),t.gnd&&(A-=.045),a.hips.position.set(i.hips.x+C*-.018*ee+k*.02,A,i.hips.z-g*.1-h*.25-_*.02),r.hips.copy(a.hips.position);let te=hv(hv(hv(.02+_*.16+g*.3-E*.05,1.38,h),-1.5,D),1.52,O);n.hips.copy(tv(te,-C*hv(.07,.13,_)*ee,C*.035+k*.05)),a.hips.quaternion.copy(n.hips);let j=hv(_*.13+g*.34+o.hug*.12+o.fear*.1+E*.1,0,Math.max(h,D,O));this.fk(`spine1`,`hips`,tv(j*.34+T*.5,C*.05,k*-.04)),this.fk(`spine2`,`spine1`,tv(j*.36+T,C*.08,k*-.03)),this.fk(`spine3`,`spine2`,tv(j*.3-h*.1-O*.28,C*.09,0)),this.fk(`neck1`,`spine3`,tv(-h*.45-O*.4+D*.3,0,0)),this.fk(`neck2`,`neck1`,tv(-h*.25-O*.25+D*.15,0,0)),this.fk(`neck3`,`neck2`,tv(-h*.2-O*.2+D*.1,0,0)),r.head.copy(a.head.position).applyQuaternion(n.neck3).add(r.neck3);let M=mv(t.yaw||0,-1.2,1.2),ne=mv(-(t.pitch||0),-.9,.9);t.look&&(xv.copy(t.look),this.g.group.worldToLocal(xv).sub(r.head),M=mv(Math.atan2(xv.x,xv.z),-1.2,1.2),ne=mv(-Math.atan2(xv.y-.04,Math.hypot(xv.x,xv.z)),-.8,.8)),this.lx=this.first?M:_v(this.lx,M+(t.look?0:ev(u*.33,4)*.1*(1-v)),11,e),this.ly=this.first?ne:_v(this.ly,ne+(t.look?0:ev(u*.41,6)*.04),11,e);for(let[e,t,i]of[[`neck2`,`neck1`,.2],[`neck3`,`neck2`,.3]])a[e].quaternion.multiply(tv(0,this.lx*i,0)),n[e].copy(n[t]).multiply(a[e].quaternion),r[e].copy(a[e].position).applyQuaternion(n[t]).add(r[t]);r.head.copy(a.head.position).applyQuaternion(n.neck3).add(r.neck3),Sv.copy(tv(this.ly+w*.008,this.lx,k*.05)),D>.02&&Sv.slerp(Cv.copy(n.neck3).multiply(tv(.25,this.lx*.5,0)),D),this.local(`head`,Sv,`neck3`);for(let e of[`L`,`R`]){let i=e===`L`?1:-1,l=Math.sin(S+(e===`L`?Math.PI:0))*v;this.fk(`clav`+e,`spine3`,tv(0,0,i*(-.09-_*.02+o.hug*.05)));let d=bv.copy(a[`uparm`+e].position).applyQuaternion(n[`clav`+e]).add(r[`clav`+e]).clone(),f=m0(d.x+i*(.045+.02*g),d.y-c*.975,d.z+.035+l*hv(.17,0,_));if(f.lerp(yv.set(d.x+i*-.02-i*l*.05,d.y-.27+l*.1,d.z+.12+l*.3),_),f.lerp(yv.set(d.x+i*.04,d.y-c*.72,d.z+.3+l*.08),g*(1-_)),f.lerp(yv.set(i*.13,a.hips.position.y+.13,a.hips.position.z+.34),E*(1-o.hug)),f.lerp(yv.set(i*.035,d.y-.1+T,d.z+.2),o.hug),h>.01||O>.01){let t=vv(this.ph+(e===`L`?0:.5)),n=b*y/2,a,o=0;if(t<b)a=n-t/b*2*n;else{let e=(t-b)/(1-b);a=-n+2*n*gv(0,1,e),o=Math.sin(e*3.1416)*.1}f.lerp(yv.set(i*.19,.075+o*v,r.spine3.z+.14+a*v*.8),h),f.lerp(yv.set(i*.17,.045,d.z+.12),O)}D>.01&&f.lerp(yv.set(i*(.42+.04*ev(u*1.3,i)),.05,d.z-.3+.05*ev(u,i+3)),D);let p=e===`R`?this.torch*(1-h)*(1-O)*(1-D):0;if(p>.01){let e=this.ty=t.aim?t.aim[1]:ne*.85+.04,n=this.tx=t.aim?t.aim[0]:this.lx*.9;f.lerp(yv.set(d.x*.62+Math.sin(n)*.2,d.y-.2-Math.sin(e)*.2+w*.008,d.z+.1+Math.cos(e)*.2),p)}e===`L`&&this.act>.01&&f.lerp(yv.set(.02,r.head.y-.3-Math.sin(ne)*.45,d.z+.52),this.act);let m=m0(i*.55,-.35,-1).lerp(yv.set(i*.7,-1,-.25),o.hug).lerp(yv.set(+i,.55,-.5),Math.max(h,O)).lerp(yv.set(i*.6,-.2,.9),D).lerp(yv.set(-.42,-1,-.3),p).normalize();this.ik(`uparm`+e,`loarm`+e,`hand`+e,`clav`+e,f,m,s.ua,s.la);let x=Math.max(h,O);if(x>.01)Sv.copy(n[`loarm`+e]).slerp(tv(1.25,i*.25,0),x),this.local(`hand`+e,Sv,`loarm`+e);else if(p>.01){let t=yv.set(Math.sin(this.tx)*Math.cos(this.ty),-Math.sin(this.ty),Math.cos(this.tx)*Math.cos(this.ty)),r=bv.set(.9,.1,-.1).addScaledVector(t,-bv.dot(t)).normalize();this.grip(t,r),Cv.copy(n[`loarm`+e]).multiply(tv(0,0,i*.1)),Sv.slerp(Cv,1-p),this.local(`hand`+e,Sv,`loarm`+e)}else this.fk(`hand`+e,`loarm`+e,tv(e===`R`?0:-this.act*.5,0,i*hv(.1,-.15,_)));r[`hand`+e].copy(a[`hand`+e].position).applyQuaternion(n[`loarm`+e]).add(r[`loarm`+e]);let C=e===`R`?this.torch:0,ee=Math.max(_*.75,o.hug*.55);for(let t=1;t<=5;t++)for(let n=1;n<=3;n++){let r=`f`+t+n+e,i=hv(hv(hv(t===1?.12:n===1?.22:.3,t===1?.35:.95,ee),t===1?.45:1.12,C),t===1?.05:.04,x)+ev(u*(.6+t*.2),t+n)*.03;a[r].quaternion.setFromAxisAngle(this.curl(r,e,t),i)}}for(let e of[`L`,`R`]){let n=e===`L`?1:-1,r=vv(this.ph+(e===`R`?0:.5)),o=b*y/2,c,u=0,d=0;if(r<b){let e=r/b;c=o-e*2*o,d=hv(-.3*(1-gv(0,.18,e)),0,0)+gv(.62,1,e)*hv(.55,.75,_)}else{let e=(r-b)/(1-b);c=-o+2*o*gv(0,1,e),u=Math.sin(e*Math.PI)*hv(.075,.27,_)+Math.max(0,Math.sin(e*Math.PI*1.5))*.04*_,d=hv(hv(.55,.95,_),-.28,gv(.12,.85,e))}c*=v,u*=v,d*=v*(1-h)*(1-g*.5);let f=a.hips.position,p=m0(n*hv(hv(.088,.055,_),.13,g)+f.x*.2,this.ank[e]+u+Math.max(0,d)*.075,i.hips.z-.015+c+n*.018*(1-v)),m=m0(n*hv(.06,.28,g),.1,1);E>.01&&p.lerp(yv.set(n*.1,this.ank[e],f.z+.4),E),h>.01&&(p.lerp(yv.set(n*.13,.1+u*.3,f.z-.36+c*.7),h),m.lerp(yv.set(n*.15,-.6,1),h)),D>.01&&(p.lerp(yv.set(n*.1,.16+(t.lift||0)*.16,f.z+l*.96),D),m.lerp(yv.set(n*.1,1,.2),D)),O>.01&&(p.lerp(yv.set(n*.12,.07,f.z-l*.97),O),m.lerp(yv.set(n*.1,-1,0),O)),t.gnd&&(p.y+=t.gnd(p.x,p.z)),this.ik(`thigh`+e,`shin`+e,`foot`+e,`hips`,p,m.normalize(),s.th,s.sh),Sv.copy(tv(d,n*.1,0)),h>.01&&Sv.slerp(tv(1.25,0,0),h),D>.01&&Sv.slerp(tv(-1.1,n*.3,0),D),O>.01&&Sv.slerp(tv(1.5,0,0),O),this.local(`foot`+e,Sv,`shin`+e),a[`toe`+e].quaternion.setFromAxisAngle(yv.set(1,0,0),-mv(d,0,.8)*.75-h*.5)}this.bl-=e,this.bl<-.16&&(this.bl=1.6+Math.random()*3.8);let re=this.bl<0?Math.sin(mv(-this.bl/.16,0,1)*Math.PI):0,ie=this.g.meshes.face.morphTargetInfluences;ie[this.mi.scream]=o.fear*.55,ie[this.mi.grin]=t.dead?1:re*(1-o.fear*.5);for(let e of[`eyeL`,`eyeR`]){let i=ev(u*.8,2)*.1,o=ev(u*.7,5)*.05;t.look&&(r[e].copy(a[e].position).applyQuaternion(n.head).add(r.head),xv.copy(t.look),this.g.group.worldToLocal(xv).sub(r[e]).applyQuaternion(Sv.copy(n.head).invert()),i=mv(Math.atan2(xv.x,xv.z),-.45,.45),o=mv(-Math.atan2(xv.y,Math.hypot(xv.x,xv.z)),-.3,.3)),a[e].quaternion.copy(tv(o,i,0))}this.hair.length&&this.hairSim(Math.min(e,.04),t),this.first=!1,this.g.group.updateMatrixWorld(!0),this.headWorld.setFromMatrixPosition(a.head.matrixWorld)}},ty=`varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }`,ny=class{constructor(e){this.r=e;let t=e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`);this.type=t?d:s,this.cam=new ld(-1,1,1,-1,0,1),this.q=new wo(new il(2,2)),this.s=new rr,this.s.add(this.q),this.q.frustumCulled=!1;let n=(e,t)=>new ml({vertexShader:ty,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1});this.mDown=n(`varying vec2 u; uniform sampler2D t; uniform vec2 px; uniform float th; void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i-(i/2)*2)*2.-1.,float(i/2)*2.-1.); c+=min(texture2D(t,u+o*px).rgb,vec3(12.)); } c*=.25; float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(th,th+.9,l),1.); }`,{t:{value:null},px:{value:new L},th:{value:.55}}),this.mBlur=n(`varying vec2 u; uniform sampler2D t; uniform vec2 d; void main(){ vec3 c=texture2D(t,u).rgb*.227; c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316; c+=(texture2D(t,u+d*3.231).rgb+texture2D(t,u-d*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }`,{t:{value:null},d:{value:new L}}),this.u={t:{value:null},b:{value:null},time:{value:0},asp:{value:1},expo:{value:3.5},gam:{value:1},vig:{value:.9},ca:{value:.0012},grain:{value:.042},sat:{value:.86},fear:{value:0},black:{value:1},white:{value:0},red:{value:0},beat:{value:0},vein:{value:0},shock:{value:0},blur:{value:0},slit:{value:0},lid:{value:0},px:{value:new L}},this.mOut=n(`varying vec2 u; uniform sampler2D t,b; uniform float time,asp,expo,gam,vig,ca,grain,sat,fear,black,white,red,beat,vein,shock,blur,lid; uniform vec2 px;
      float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 S(vec2 p){ return texture2D(t,clamp(p,vec2(.001),vec2(.999))).rgb; }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); }
      void main(){ vec2 p=u, c=u-.5; float r2=dot(c*vec2(min(asp,1.4),1.),c*vec2(min(asp,1.4),1.));
        p=.5+c*(1.+r2*(-.06));
        vec2 d=c*(ca+fear*.0035+beat*.004+shock*.010)*(.4+r2*3.); vec3 col=vec3(S(p+d).r,S(p).g,S(p-d).b);
        if(blur>.001){ vec3 a=col; for(int i=1;i<7;i++){ float k=float(i)/7.; a+=S(p-c*k*blur*.22); } col=a/7.; }
        col+=texture2D(b,p).rgb*.55; col*=expo; col=aces(col); float l=dot(col,vec3(.299,.587,.114)); col=mix(vec3(l),col,sat-fear*.25); col=mix(col,col*vec3(.90,1.0,1.06),.6*(1.-l));
        col*=1.-smoothstep(.12,.78-fear*.16,r2*vig*1.25); col=mix(col,col*vec3(1.25,.35,.3)+vec3(.10,0.,0.)*r2*2.,red);
        if(shock>.004){ float k=dot(col,vec3(.333)); col=mix(col,mix(vec3(k),col,.35)*(.72+.9*smoothstep(.12,.6,k)),shock*.55); }
        if(vein>.004||beat>.004){ float e=length(c*vec2(1.,.86))*1.42, w=smoothstep(.98-.40*vein-.10*beat,1.14,e+.05*sin(time*.7)); vec2 a=vec2(atan(c.y,c.x)*5.2,e*3.4-time*.02); float v=1.-abs(n2(a*1.7+n2(a*3.1)*1.6)*2.-1.); v=pow(v,9.)*smoothstep(.62-.22*vein,1.02,e); col*=1.-w*(.62+.3*beat); col=mix(col,vec3(.055,.0,.002),clamp(v*vein*1.15,0.,.92)); col=mix(col,col*vec3(1.,.22,.2),w*beat); col+=vec3(.20,.0,.004)*w*beat*.6; }
        col=pow(max(col,0.),vec3(1./(2.2*gam))); float g=h(gl_FragCoord.xy+fract(time)*vec2(913.,517.))-.5; col+=g*grain*(1.15-.6*l)*(1.+fear*.5); if(lid>.001){ float e=abs(u.y-.5)*2.+pow(abs(c.x)*1.6,2.)*.35*lid; col*=1.-smoothstep(1.-lid,1.02-lid*.97,e); }
        col=mix(col,vec3(.93,.97,1.),white); gl_FragColor=vec4(col*(1.-black),1.); }`,this.u)}size(e,t,n,r){let i=Math.max(2,Math.round(e*n)),a=Math.max(2,Math.round(t*n));if(this.r.setPixelRatio(1),this.r.setSize(i,a,!1),this.a&&this.W===i&&this.H===a&&this.sm===r)return;for(let e of[`a`,`b1`,`b2`])this[e]&&this[e].dispose();this.W=i,this.H=a,this.sm=r,this.a=new ht(i,a,{type:this.type,samples:r,depthBuffer:!0,stencilBuffer:!1});let o={type:this.type,depthBuffer:!1},s=Math.max(2,i>>2),c=Math.max(2,a>>2);this.b1=new ht(s,c,o),this.b2=new ht(s,c,o),this.u.asp.value=i/a,this.u.px.value.set(1/i,1/a)}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}render(e,t,n=!0){let r=this.r;if(r.setRenderTarget(this.a),r.clear(),r.render(e,t),n){this.mDown.uniforms.t.value=this.a.texture,this.mDown.uniforms.px.value.set(1/this.W,1/this.H),this.pass(this.mDown,this.b1);for(let e of[1,2.2])this.mBlur.uniforms.t.value=this.b1.texture,this.mBlur.uniforms.d.value.set(e/this.b1.width,0),this.pass(this.mBlur,this.b2),this.mBlur.uniforms.t.value=this.b2.texture,this.mBlur.uniforms.d.value.set(0,e/this.b1.height),this.pass(this.mBlur,this.b1)}else r.setRenderTarget(this.b1),r.clear();this.u.t.value=this.a.texture,this.u.b.value=this.b1.texture,this.pass(this.mOut,null)}},ry=[[`A`,1.15,1.17,3.5,`十二月二十一日

她今天又把同一個名字點了三次。

班上沒有這個人。`],[`clinic`,13.6,.8,25.35,`給撿到的人：

不動的東西，她看不清楚。

躲起來以後不要動，
她靠近的時候不要呼吸。`],[`music`,34.9,1.25,11.75,`我數過了，
全班四十二人。

點名簿上
有四十三個名字。`],[`office`,6.05,.8,26.25,`巡堂注意事項

放學以後還在走廊上的學生，
老師會親自去找。

聽到高跟鞋的聲音就先走，
看到她才跑就太慢了。`],[`power`,32.72,.8,.52,`工友交接

往地下室的鐵門用鏈子鎖住了，
油壓剪在器材室。

發電機沒油，
汽油桶在倉庫的鐵籠裡。`,`工友交接

總電源箱缺兩根保險絲。

合上總開關的聲音很大，
整層樓都聽得到。
合上之後馬上離開這裡。`],[`dorm`,19.45,.8,13,`牆角的洞她鑽不過去。

可是她會繞過來。

過去以後不要停下來等。`],[`file`,24.4,.8,16.36,`懲處紀錄

警告、小過、大過、退學。

被退學的學生，
沒有一個人走出校門。`],[`pipe`,16.76,.97,11,`她追來的時候把門關上。

撞門的聲音停下來，
就是門要開了。`],[`toilet`,3.12,.872,14.6,`鏡子裡多一個人的時候，
不用理她。

她低著頭沒關係。

不要一直看到她抬頭。`],[`gen`,204.25,.915,25.32,`發電機操作

一、倒汽油
二、裝兩根保險絲
三、合上總開關

往二樓的鐵捲門會自己升起來。
聲音很大，合上之後馬上離開。`],[`shel`,216.05,.775,14.45,`避難演習紀錄

進來一百二十人。

出去的時候，
點到一百二十一人。`],[`pump`,231.9,.97,1.35,`管道間的蓋子從下面推得開。

爬梯在避難室，靠左邊。

提著東西爬不了。`],[`bio`,127.05,.895,2.35,`鑰匙我藏在模型的肚子裡，
沒有人敢去拿。

拿了以後不要背對它。

它怕鹽。`],[`aff`,108.6,.8,24.66,`放學鐘

鐘一響，校門的電鎖就會放開。
鐘停了，門會再鎖上。

鑰匙請生物老師保管。`],[`prin`,102.36,.8,16.18,`那個學生每天晚上
都在敲放學鐘。

一直敲到第九節。

我把校門鎖上了。`],[`lib`,107.6,.78,3.32,`樓梯一直走不完的時候，
停下來，
回頭看一次，
再往下走。`]],iy=[`陳怡君`,`林志豪`,`黃雅婷`,`張家瑋`,`李佳穎`,`吳宗翰`,`劉欣怡`,`蔡承恩`,`許家豪`,`鄭雅文`,`謝明哲`,`洪詩涵`,`郭俊宏`,`曾郁婷`],ay={A:`甲班`,B:`乙班`,C:`丙班`,lab:`理化`,stairs:`樓梯`,power:`工友室`,toilet:`廁所`,storage:`器材室`,music:`音樂教室`,office:`辦公室`,clinic:`保健室`,hall:`川堂`,radio:`廣播室`,cell1:``,cell:`禁閉室`,cell3:``,pipe:`管道間`,dorm:`寢室`,bath:`浴室`,file:`檔案室`,lib:`圖書室`,D:`丁班`,stairs2:`樓梯`,bio:`生物教室`,prep:`標本室`,wc2:`廁所`,prin:`校長室`,aud:`禮堂`,art:`美術教室`,aff:`教務處`,laun:`洗衣間`,cage:`倉庫`,stairsB:`樓梯`,boil:`鍋爐間`,pump:`抽水機`,shel:`防空避難室`,old:`舊禁閉室`,gen:`發電機房`},oy={key:`器材室鑰匙。器材室在一樓西側走廊`,fuse:`保險絲。地下室的發電機要用`,cutter:`油壓剪。鏈子都剪得斷，往地下室的鐵門也是`,battery:`電池。點下面的圖示就能換上`,charm:`護身符。被抓到的時候會替你擋一次`,clock:`鬧鐘。放在地上，過幾秒會響，可以把她引開`,ext:`滅火器。她靠近的時候對著她噴，她會停下來`,fuel:`汽油桶。提著不能跑，點圖示可以先放下`,bkey:`鐘控鑰匙。教務處的放學鐘要用`,drink:`運動飲料。喝了有一陣子跑不累`,salt:`鹽米。撒在地上，她踩到會退開`},sy={key:`器材室的鑰匙，在一樓西側走廊`,fuse:`保險絲，拿去地下室的發電機房`,cutter:`油壓剪，鏈子都剪得斷`,charm:`護身符，被抓到的時候會替你擋一次`,bkey:`放學鐘的鑰匙，鐘在二樓教務處`},cy={...oy,key:`器材室鑰匙。器材室在西側走廊`,fuse:`保險絲。總電源箱在工友室，北側走廊最東邊`,cutter:`油壓剪。大門的鐵鍊可以剪了`},ly={...sy,key:`器材室的鑰匙，在西側走廊`,fuse:`保險絲，拿去工友室的總電源箱`,cutter:`油壓剪，可以剪斷大門的鐵鍊`},uy=(e,t)=>(t.floors===1?cy:oy)[e],dy=(e,t)=>(t.floors===1?ly:sy)[e],fy=(e,t)=>(t.floors===1&&ry[e][5]||ry[e][4]).replace(`兩根`,py[t.need]+`根`),py=[`零`,`一`,`兩`,`三`,`四`],my=e=>({fuse:`需要${py[e.need]}根保險絲，還差 ${e.need-e.fuses} 根`,fuel:`發電機沒有油。汽油在倉庫的鐵籠裡`,cutter:`要有工具才剪得斷。器材室也許有`,power:e.floors===1?`沒有電。總電源箱在工友室`:`沒有電。發電機在地下室`,code:`還有密碼鎖。密碼跟四個班的黑板有關`,chain:`鐵鍊還鎖著`,bell:`電鎖沒有放開。放學鐘響的時候才推得動`,bkey:`鎖住了。鑰匙不在這裡`,hands:`提著汽油桶爬不了，先放下來`,hatch:`蓋子從下面卡住了`,radio:`還要等一下才能再用`,ext2:`一次只能帶一支`}),hy={口頭警告:`這次先放過你。`,警告:`不准離開禁閉室。`,小過:`她開始不高興了。`,大過:`再一次，就會被退學。`},gy=2.12,_y=.96,vy={x0:0,z0:0,x1:36,z1:30},yy=[0,3.3,-3.3],by=[`一樓`,`二樓`,`地下室`],xy=1.65,Sy=.165,G=e=>e>150?2:+(e>50),Cy=[1,-1,0],wy=[2,0,-1],Ty=e=>e-100*G(e),Ey={x0:18,x1:21.5,mid:19.75,zl:1.9,zf:4.6},e2=(e,t)=>{let n=Ty(e);return t<4.735&&n>Ey.x0&&n<Ey.x1};function t2(e,t){let n=e-200;return n>Ey.x0&&n<Ey.mid&&t<4.6&&e>200?3.1-1.65*Math.min(1,(4.6-t)/2.7):9}function n2(e,t){if(t>=4.735)return 0;let n=G(e),r=e-n*100;if(r<=Ey.x0||r>=Ey.x1)return 0;let i=Math.min(1,(4.735-t)/2.7);return r>=Ey.mid?xy*i:n===2?0:-1.65*i}function r2(e,t){if(t>=4.6)return 0;let n=G(e),r=e-n*100;if(r<=Ey.x0||r>=Ey.x1)return 0;let i=Math.min(10,Math.ceil((4.6-t)/.3));return r>=Ey.mid?Sy*i:n===2?0:-.165*i}var i2={A:{x0:0,z0:0,x1:9,z1:7,h:2.9,name:`一年甲班`},B:{x0:9,z0:0,x1:18,z1:7,h:2.9,name:`一年乙班`},stairs:{x0:18,z0:0,x1:21.5,z1:7,h:2.9,name:`樓梯間`},lab:{x0:21.5,z0:0,x1:31,z1:7,h:2.9,name:`理化教室`},power:{x0:31,z0:0,x1:36,z1:7,h:2.8,name:`工友室`},toilet:{x0:0,z0:10,x1:7,z1:15,h:2.7,name:`廁所`},storage:{x0:0,z0:15,x1:7,z1:20,h:2.7,name:`器材室`},music:{x0:29,z0:10,x1:36,z1:20,h:2.95,name:`音樂教室`},office:{x0:0,z0:23,x1:9,z1:30,h:2.8,name:`教師辦公室`},clinic:{x0:9,z0:23,x1:14.5,z1:30,h:2.7,name:`保健室`},hall:{x0:14.5,z0:23,x1:21.5,z1:30,h:2.95,name:`川堂`},radio:{x0:21.5,z0:23,x1:27,z1:30,h:2.7,name:`廣播室`},C:{x0:27,z0:23,x1:36,z1:30,h:2.9,name:`一年丙班`},corN:{x0:0,z0:7,x1:36,z1:9,h:2.5,name:`北側走廊`,cor:1},corS:{x0:0,z0:21,x1:36,z1:23,h:2.5,name:`南側走廊`,cor:1},corW:{x0:7,z0:9,x1:9,z1:21,h:2.5,name:`西側走廊`,cor:1},corE:{x0:27,z0:9,x1:29,z1:21,h:2.5,name:`東側走廊`,cor:1},well:{x0:17.1,z0:14.1,x1:18.9,z1:15.9,h:7.2,name:`天井`,cor:1},corX:{x0:9,z0:14.1,x1:17.1,z1:15.9,h:2.42,name:`禁閉走廊`,cor:1},corXe:{x0:18.9,z0:14.1,x1:27,z1:15.9,h:2.42,name:`禁閉走廊`,cor:1},corY:{x0:17.1,z0:9,x1:18.9,z1:14.1,h:2.42,name:`中間走廊`,cor:1},corYs:{x0:17.1,z0:15.9,x1:18.9,z1:21,h:2.42,name:`中間走廊`,cor:1},cell1:{x0:9,z0:11.3,x1:11.7,z1:14.1,h:2.42,name:`禁閉室一`,cell:1},cell:{x0:11.7,z0:11.3,x1:14.4,z1:14.1,h:2.42,name:`禁閉室`,cell:1},cell3:{x0:14.4,z0:11.3,x1:17.1,z1:14.1,h:2.42,name:`禁閉室三`,cell:1},pipe:{x0:9,z0:9,x1:17.1,z1:11.3,h:2.6,name:`管道間`},dorm:{x0:18.9,z0:9,x1:27,z1:14.1,h:2.6,name:`寢室`},bath:{x0:9,z0:15.9,x1:17.1,z1:21,h:2.6,name:`浴室`},file:{x0:18.9,z0:15.9,x1:27,z1:21,h:2.7,name:`檔案室`}},a2={lib:{x0:0,z0:0,x1:9,z1:7,h:2.9,name:`圖書室`},D:{x0:9,z0:0,x1:18,z1:7,h:2.9,name:`一年丁班`},stairs2:{x0:18,z0:0,x1:21.5,z1:7,h:2.9,name:`二樓樓梯間`},bio:{x0:21.5,z0:0,x1:31,z1:7,h:2.9,name:`生物教室`},prep:{x0:31,z0:0,x1:36,z1:7,h:2.8,name:`標本室`},wc2:{x0:0,z0:9,x1:7,z1:14,h:2.7,name:`二樓廁所`},prin:{x0:0,z0:14,x1:7,z1:19,h:2.8,name:`校長室`},aud:{x0:9,z0:9,x1:27,z1:19,h:3.9,name:`禮堂`},art:{x0:29,z0:9,x1:36,z1:21,h:2.95,name:`美術教室`},aff:{x0:0,z0:21,x1:12,z1:28,h:2.8,name:`教務處`},uN:{x0:0,z0:7,x1:36,z1:9,h:2.6,name:`二樓北側走廊`,cor:1},uW:{x0:7,z0:9,x1:9,z1:19,h:2.6,name:`二樓西側走廊`,cor:1},uE:{x0:27,z0:9,x1:29,z1:19,h:2.6,name:`二樓東側走廊`,cor:1},uS:{x0:0,z0:19,x1:29,z1:21,h:2.6,name:`二樓南側走廊`,cor:1}},o2={laun:{x0:0,z0:0,x1:9,z1:7,h:2.6,name:`洗衣間`},cage:{x0:9,z0:0,x1:18,z1:7,h:2.6,name:`倉庫`},stairsB:{x0:18,z0:0,x1:21.5,z1:7,h:2.7,name:`地下室樓梯間`},boil:{x0:21.5,z0:0,x1:31,z1:7,h:2.9,name:`鍋爐間`},pump:{x0:31,z0:0,x1:36,z1:7,h:2.6,name:`抽水機房`},shel:{x0:8.7,z0:8.7,x1:27.3,z1:17,h:2.3,name:`防空避難室`},old:{x0:29,z0:8.7,x1:36,z1:17,h:2.4,name:`舊禁閉室`},gen:{x0:0,z0:18.7,x1:9,z1:26,h:2.9,name:`發電機房`},bN:{x0:0,z0:7,x1:36,z1:8.7,h:2.25,name:`地下室走道`,cor:1},bW:{x0:7,z0:8.7,x1:8.7,z1:17,h:2.25,name:`地下室走道`,cor:1},bE:{x0:27.3,z0:8.7,x1:29,z1:17,h:2.25,name:`地下室走道`,cor:1},bS:{x0:0,z0:17,x1:36,z1:18.7,h:2.25,name:`淹水的走道`,cor:1}};for(let e in i2)i2[e].f=0;for(let[e,t]of[[1,a2],[2,o2]])for(let n in t){let r=t[n];i2[n]={...r,x0:r.x0+e*100,x1:r.x1+e*100,f:e}}var s2=[[],[],[]];for(let e in i2)s2[i2[e].f].push([e,i2[e]]);function c2(e,t){for(let[n,r]of s2[G(e)])if(e>=r.x0&&e<r.x1&&t>=r.z0&&t<r.z1)return n;return null}var l2=[{x0:200,x1:236,z0:17,z1:18.7},{x0:231,x1:236,z0:0,z1:7}],u2=(e,t)=>e>150&&l2.some(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1),d2=[],f2=[],p2=[],m2=[],h2=[],g2=[],_2=[],v2=[],y2=[],b2=[],x2=[],S2=1,C2=2.25,w2=0,T2=0,E2=e=>{T2=e,w2=e*100};function K(e,t,n,r,i=[],a={}){e===`x`?(n+=w2,r+=w2,i=i.map(e=>({...e,a:e.a+w2,b:e.b+w2}))):t+=w2;let o=a.h??3.2,s=a.t??.2,c=a.mat||`wall`,l={...a.side?{side:a.side}:{},...a.st?{st:1}:{}},u=(n,r,i,a)=>{r-n<.001||a-i<.001||d2.push({...e===`x`?{x0:n,x1:r,z0:t-s/2,z1:t+s/2,y0:i,y1:a,mat:c,ax:`x`}:{x0:t-s/2,x1:t+s/2,z0:n,z1:r,y0:i,y1:a,mat:c,ax:`z`},f:T2,...l})},d=n;for(let n of[...i].sort((e,t)=>e.a-t.a)){if(u(d,n.a,0,o),d=n.b,n.k===`gap`){n.y1&&u(n.a,n.b,n.y1,o);continue}if(n.k===`bars`){m2.push({axis:e,at:t,a:n.a,b:n.b,y0:0,y1:n.y1??2.42,f:T2,mesh:n.mesh||0});continue}if(n.k===`hole`){u(n.a,n.b,_y,o);let r=(n.a+n.b)/2,i=.62,a=e===`x`;h2.push({id:n.id,axis:e,at:t,a:n.a,b:n.b,p:a?[r,t-i]:[t-i,r],q:a?[r,t+i]:[t+i,r],block:n.block||null});continue}if(n.k===`door`){let r=n.look===`bars`;r?m2.push({axis:e,at:t,a:n.a,b:n.b,y0:gy,y1:n.y1??2.42,f:T2,mesh:n.mesh||0}):n.free||u(n.a,n.b,gy,o),f2.push({id:n.id,axis:e,at:t,a:n.a,b:n.b,side:n.side??1,dir:n.dir??1,sl:n.sl??.955,room:n.room,locked:n.locked||0,look:n.look||`wood`,thru:r||n.thru?1:0,open:n.open||0,f:T2,...n.swing?{swing:n.swing}:{}});continue}let r=n.y0??S2,i=n.y1??C2;u(n.a,n.b,0,r),u(n.a,n.b,i,o),p2.push({axis:e,at:t,a:n.a,b:n.b,y0:r,y1:i,out:!!n.out,n:n.n||Math.max(2,Math.round((n.b-n.a)/.8)),bars:!!n.out,frost:!!n.frost,cage:n.cage||0,f:T2,moon:n.moon||0})}u(d,r,0,o)}var q=(e,t,n,r={})=>({k:`door`,a:e,b:e+1,id:t,room:n,...r}),e4=(e,t,n)=>({k:`gap`,a:e,b:t,y1:n}),t4=(e,t,n={})=>({k:`win`,a:e,b:t,...n}),n4=(e,t)=>({k:`bars`,a:e,b:t}),r4=(e,t,n={})=>({k:`hole`,a:e,b:e+.8,id:t,...n}),i4=(e,t,n,r={})=>[{...n4(e-.9,e-.5),y1:r.y1},q(e-.5,t,n,{look:`bars`,...r}),{...n4(e+.5,e+.9),y1:r.y1}];K(`x`,0,0,36,[t4(.9,2.9,{out:1,y0:.9,y1:2.4}),t4(3.5,5.5,{out:1,y0:.9,y1:2.4}),t4(6.1,8.1,{out:1,y0:.9,y1:2.4}),t4(9.9,11.9,{out:1,y0:.9,y1:2.4}),t4(12.5,14.5,{out:1,y0:.9,y1:2.4}),t4(15.1,17.1,{out:1,y0:.9,y1:2.4}),t4(22.4,24.6,{out:1,y0:.9,y1:2.4}),t4(25.2,27.4,{out:1,y0:.9,y1:2.4}),t4(28,30.2,{out:1,y0:.9,y1:2.4}),t4(33,34.2,{out:1,y0:1.7,y1:2.4})]),K(`x`,30,0,36,[t4(.9,2.9,{out:1,y0:.9,y1:2.4}),t4(3.5,5.5,{out:1,y0:.9,y1:2.4}),t4(6.1,8.1,{out:1,y0:.9,y1:2.4}),t4(10.6,12.9,{out:1,y0:.9,y1:2.4}),{k:`gap`,a:16,b:20,y1:2.6},t4(23.2,25.2,{out:1,y0:1.2,y1:2.3}),t4(27.9,29.9,{out:1,y0:.9,y1:2.4}),t4(30.5,32.5,{out:1,y0:.9,y1:2.4}),t4(33.1,35.1,{out:1,y0:.9,y1:2.4})]),K(`z`,0,0,30,[t4(7.4,8.6,{out:1,y0:1,y1:2.2}),t4(11.8,13.4,{out:1,y0:1.8,y1:2.4,frost:1}),t4(21.4,22.6,{out:1,y0:1,y1:2.2})]),K(`z`,36,0,30,[t4(7.4,8.6,{out:1,y0:1,y1:2.2}),t4(11,13,{out:1,y0:.9,y1:2.4}),t4(14,16,{out:1,y0:.9,y1:2.4}),t4(17,19,{out:1,y0:.9,y1:2.4}),t4(21.4,22.6,{out:1,y0:1,y1:2.2})]),K(`x`,7,0,36,[q(.75,`A1`,`A`,{side:-1}),t4(2.3,4.3),t4(4.7,6.7),q(7.4,`A2`,`A`,{side:-1,dir:-1}),q(9.75,`B1`,`B`,{side:-1}),t4(11.3,13.3),t4(13.7,15.7),q(16.4,`B2`,`B`,{side:-1,dir:-1}),{k:`gap`,a:18.4,b:21.1,y1:2.3},q(22.2,`L1`,`lab`,{side:-1}),t4(23.8,26),t4(26.6,28.8),q(29.4,`L2`,`lab`,{side:-1,dir:-1}),q(33,`P1`,`power`,{side:-1,look:`steel`})]);for(let e of[9,18,21.5,31])K(`z`,e,0,7);K(`z`,19.75,1.9,4.6,[],{t:.14,st:1}),K(`x`,4.6,18.1,21.4,[q(18.12,`SB`,`stairs`,{b:19.67,look:`gate2`,thru:1,locked:5,swing:1,free:1}),q(19.83,`SU`,`stairs`,{b:21.38,look:`shutter`,locked:4,free:1})],{t:.1}),K(`x`,23,0,36,[q(.9,`O1`,`office`),t4(2.6,4.4),t4(4.8,6.6),q(7.2,`O2`,`office`,{dir:-1}),q(11.2,`N1`,`clinic`),{k:`gap`,a:15.6,b:20.4,y1:2.3},q(23.6,`R1`,`radio`,{look:`steel`}),q(27.75,`C2`,`C`),t4(29.3,31.3),t4(31.7,33.7),q(34.3,`C1`,`C`,{dir:-1})]);for(let e of[9,14.5,21.5,27])K(`z`,e,23,30);K(`x`,9,0,7),K(`x`,21,0,7),K(`x`,10,0,7),K(`x`,15,0,7),K(`x`,20,0,7),K(`z`,7,9,21,[q(11.6,`T1`,`toilet`,{side:-1}),q(17,`S1`,`storage`,{side:-1,locked:1,look:`steel`})]),K(`x`,9,29,36),K(`x`,21,29,36),K(`x`,10,29,36),K(`x`,20,29,36),K(`z`,29,9,21,[q(10.7,`M1`,`music`),t4(12.3,14.3),t4(15.2,17.2),q(18.2,`M2`,`music`,{dir:-1})]),K(`x`,9,9,27,[q(15.4,`K1`,`pipe`,{look:`steel`,dir:-1}),...i4(18,`G1`,`corY`,{side:-1}),q(20,`D1`,`dorm`,{dir:-1})]),K(`x`,21,9,27,[q(15.2,`H2`,`bath`,{side:-1,dir:-1}),...i4(18,`G2`,`corY`,{dir:-1}),q(20,`F2`,`file`,{side:-1,dir:-1})]),K(`z`,9,9,21,[r4(9.95,`W1`),...i4(15,`G3`,`corX`,{side:-1}),r4(18.6,`W2`)]),K(`z`,27,9,21,[r4(11.1,`E1`),...i4(15,`G4`,`corX`,{dir:-1}),r4(18.8,`E2`)]),K(`x`,14.1,9,17.1,[n4(9.1,9.9),q(9.9,`Z1`,`cell1`,{look:`bars`,locked:3}),n4(10.9,11.6),n4(11.8,12.55),q(12.55,`Z2`,`cell`,{look:`bars`,locked:2}),n4(13.55,14.3),n4(14.5,15.25),q(15.25,`Z3`,`cell3`,{look:`bars`}),n4(16.25,17)]),K(`x`,14.1,18.9,27,[{k:`win`,a:19.95,b:21.15,y0:1.05,y1:1.95,cage:1},q(24.6,`D2`,`dorm`,{side:-1})]),K(`x`,15.9,9,17.1,[q(10,`H1`,`bath`,{dir:-1,sl:.89})]),K(`x`,15.9,18.9,27,[q(21.6,`F1`,`file`)]),K(`z`,17.1,9,14.1),K(`z`,17.1,15.9,21),K(`z`,18.9,9,14.1,[r4(11.35,`Y1`)]),K(`z`,18.9,15.9,21,[r4(17.7,`Y2`)]),K(`x`,11.3,9,17.1,[r4(13.35,`X1`,{block:`cab`})]),K(`z`,11.7,11.3,14.1),K(`z`,14.4,11.3,14.1);var a4={desk:[.62,.76,.42],chair:[.4,.82,.4],tdesk:[1.25,.78,.62],podium:[.7,1.08,.5],closet:[.95,1.95,.55],locker:[.9,1.9,.5],cab:[.9,.95,.42],shelf:[1.6,1.95,.42],bench:[2.2,.88,.8],bed:[.95,.62,2],piano:[1.5,1.22,.62],stall:[1,2,1.45],sink:[2.4,.86,.5],bin:[.36,.55,.36],box:[.55,.42,.42],filecab:[.48,1.32,.6],fusebox:[.9,1.5,.22],generator:[1.9,1.25,.9],console:[2.2,.95,.8],trophy:[2.2,1.95,.45],mirror:[1.5,2.05,.1],tank:[1.35,2,.95],bunk:[.95,1.72,1.85],cbed:[.82,.5,1.88],shower:[1.1,2,1.2],rack:[1.9,1.98,.52],squat:[.42,.22,.62],bucket:[.3,.34,.3],valve:[.4,1.5,.3],vending:[1,1.85,.75],extinguisher:[.3,.8,.2],mannequin:[.5,1.75,.4],barricade:[3.1,2.4,1.4],sofa:[1.7,.8,.75],scale:[.35,1.3,.45],gate:[4,2.6,.14],curtain:[.06,2.1,2.1],stand:[.4,1.1,.3],mat:[1.9,.45,1.1],bench2:[1.6,.45,.4],stool:[.34,.5,.34],bshelf:[1.8,2.1,.52],rtable:[1.8,.76,.9],skeleton:[.5,1.8,.5],jshelf:[1.6,1.98,.42],easel:[.62,1.5,.6],bust:[.42,1.62,.42],ghosty:[.62,1.78,.62],frow:[3,.86,.46],stage:[3.3,.92,9.8],pit:[1.1,.3,1.1],bellbox:[.74,1.1,.2],plinth:[1,.5,1],dollbase:[.62,.18,.62],washer:[.72,1,.72],boiler:[2.5,2.3,1.5],pillar:[.46,2.3,.46],crate:[.8,.7,.62],sandbag:[1.7,.78,.5],pumpm:[1.3,.95,.8],ladder:[.5,2.3,.16],bigsink:[1.6,.9,.6],cart:[.7,.8,1.1],wbench:[1.8,.9,.7]},o4=0;function J(e,t,n,r=0,i={}){let a={id:o4++,type:e,x:t+w2,z:n,rot:r,...T2?{f:T2}:{},...i};return g2.push(a),a}var s4=(e,t,n=0)=>{let r=e.rot*Math.PI/2;return[e.x+Math.sin(r)*t+Math.cos(r)*n,e.z+Math.cos(r)*t-Math.sin(r)*n]};function c4(e,t,n,r,i={}){let a=i.at?[i.at[0]+w2,i.at[1]]:s4(n,i.exit??.85);_2.push({id:e,kind:t,x:n.x,z:n.z,rot:n.rot,room:r,ex:a[0],ez:a[1],prop:n.id})}function Y(e,t,n,r,i={}){v2.push({id:e,kind:t,x:n.x,z:n.z,rot:n.rot,room:r,prop:n.id,...i})}function l4(e,t,n){let r={...i2[e],x0:i2[e].x0-w2,x1:i2[e].x1-w2},i=t===`W`,a=i?r.x0:r.x1,o=i?1:-1,s=r.z0===0,c=e=>a+o*e,l=i?1:3,u=i?3:1;x2.push({id:e,axis:`z`,x:c(.115)+w2,z:(r.z0+r.z1)/2,w:3.8,h:1.25,y:1.55,face:i?1:-1}),J(`podium`,c(1.15),(r.z0+r.z1)/2,l);let d=J(`tdesk`,c(1.05),s?1.15:r.z1-1.15,l);Y(e+`t`,`tdesk`,d,e);let f=J(`closet`,c(8.36),s?.5:r.z1-.5,s?0:2);c4(`h`+e,`closet`,f,e),J(`bin`,c(7.66),s?.3:r.z1-.3,0);let p=0;for(let t=0;t<4;t++)for(let a=0;a<5;a++){let s=c(2.75+t*1.32),d=r.z0+.75+a*1.25,f=e+ ++p;if((n+p*7)%11==0)continue;let m=Math.sin(p*12.9+n)*.05,h=Math.sin(p*78.2+n)*.02;J(`desk`,s+m,d+h,u,{a:Math.sin(p*3.7+n)*.06}),(n+p*5)%13!=0&&(J(`chair`,s+o*.48+m,d+h*.5,l,{a:Math.sin(p*9.1+n)*.12}),b2.push({id:f,no:p,room:e,x:s+o*.46+w2,z:d,yaw:i?Math.PI/2:-Math.PI/2,ax:s+o*.46+w2,az:d+(a<4?.625:-.625)}))}let m=J(`cab`,c(8.68),r.z0+3.5,u);Y(e+`c`,`cab`,m,e)}l4(`A`,`W`,1),l4(`B`,`W`,4),l4(`C`,`E`,8),c4(`hS`,`closet`,J(`locker`,9.08,7.37,0),`corN`),Y(`sb`,`box`,J(`box`,21.08,6.6,0),`stairs`),x2.push({id:`lab`,axis:`z`,x:21.615,z:3.5,w:3.4,h:1.25,y:1.55,face:1,plain:1}),J(`bench`,24.4,2.2,0),J(`bench`,27.6,2.2,0),J(`bench`,24.4,4.9,0),J(`bench`,27.6,4.9,0);for(let[e,t]of[[23.7,3],[25,3.05],[27.1,3],[28.2,3.1],[23.9,5.7],[27.9,5.72]])J(`stool`,e,t,0);Y(`Lt`,`tdesk`,J(`tdesk`,22.7,1,1),`lab`),J(`shelf`,30.68,2.1,3),Y(`Lc`,`cab`,J(`cab`,30.68,3.6,3),`lab`),c4(`hL`,`closet`,J(`closet`,30.6,5.2,3),`lab`),J(`mannequin`,30.45,.55,3,{id2:`man`}),J(`cbed`,35.42,1.3,0),Y(`Pt`,`tdesk`,J(`tdesk`,32.35,.5,0),`power`),J(`chair`,32.7,1.25,2,{a:.3}),J(`shelf`,35.68,4.9,3),c4(`hP`,`closet`,J(`locker`,31.4,3.2,1),`power`),Y(`Pb`,`box`,J(`box`,34.9,6.55,2),`power`),Y(`Pc`,`cab`,J(`cab`,31.35,4.9,1),`power`),J(`bucket`,34.2,.45,0);for(let e=0;e<3;e++)c4(`hT`+(e+1),`stall`,J(`stall`,.95+e*1.12,10.83,0,{n:e}),`toilet`,{exit:1.15});J(`sink`,2.3,14.62,2),J(`bin`,4.2,14.6,2),Y(`Tb`,`bin`,g2[g2.length-1],`toilet`),x2.push({id:`tmirror`,axis:`x`,x:2.3,z:14.885,w:2.3,h:.9,y:1.6,face:-1,mirror:1}),J(`cab`,5.9,14.65,2),Y(`Tc`,`cab`,g2[g2.length-1],`toilet`),J(`shelf`,.4,16.4,1),J(`shelf`,.4,18.3,1),J(`mat`,2.6,19.2,0),J(`mat`,2.6,19.2,0,{y:.45,a:.08,nocol:1}),c4(`hG`,`closet`,J(`locker`,5.2,15.4,0),`storage`),Y(`Gb`,`box`,J(`box`,4.9,19.5,2),`storage`),J(`box`,5.6,19.5,2),x2.push({id:`M`,axis:`x`,x:32.5,z:10.115,w:3.8,h:1.25,y:1.55,face:1}),J(`piano`,34.9,11.4,3),J(`stool`,34.1,11.4,3),J(`podium`,31.3,11.3,0),c4(`hM`,`closet`,J(`closet`,35.36,19.6,2),`music`),Y(`Mc`,`cab`,J(`cab`,33.6,19.68,2),`music`),Y(`Mt`,`cab`,J(`cab`,35.68,14.4,3),`music`);{let e=0;for(let t=0;t<4;t++)for(let n=0;n<4;n++){e++;let r=30.75+n*1.15,i=13.5+t*1.2;e!==7&&e!==12&&(J(`chair`,r,i,2,{a:Math.sin(e*5.3)*.15}),b2.push({id:`M`+e,no:e,room:`M`,x:r,z:i-.02,yaw:0,ax:r+.575,az:i}))}}J(`stand`,33.2,12.6,0),J(`stand`,32.2,12.55,0);for(let[e,[t,n,r]]of[[2.6,25.6,0],[3.95,25.6,0],[2.6,26.3,2],[3.95,26.3,2],[6.7,26,3],[6.05,26,1]].entries()){let i=J(`tdesk`,t,n,(r+2)%4);(e===0||e===3||e===4)&&Y(`Ot`+e,`tdesk`,i,`office`),e===1&&c4(`hO`,`under`,i,`office`)}for(let[e,t,n]of[[2.7,24.85,0],[2.5,27.05,2],[7.5,26.1,3],[5.25,25.8,1]])J(`chair`,e,t,n,{a:.2});Y(`Of1`,`filecab`,J(`filecab`,.42,28.2,1),`office`),Y(`Of2`,`filecab`,J(`filecab`,.42,28.75,1),`office`),J(`shelf`,8.68,28.6,3),J(`sofa`,4.4,29.4,2),x2.push({id:`memo`,axis:`z`,x:8.885,z:25.6,w:2.4,h:1.2,y:1.55,face:-1,white:1}),c4(`hN`,`under`,J(`bed`,10.12,28.6,1),`clinic`,{exit:1.4}),J(`bed`,10.12,26.3,1),J(`curtain`,10.3,27.45,1,{nocol:1}),Y(`Nc`,`cab`,J(`cab`,14.18,28.4,3),`clinic`),Y(`Nt`,`tdesk`,J(`tdesk`,13.6,25.2,3),`clinic`),J(`chair`,12.75,25.2,1,{a:.3}),J(`scale`,14.1,27,3),J(`gate`,18,29.98,2),J(`mirror`,14.67,26.2,1),J(`trophy`,21.17,25.6,3),J(`bench2`,21.2,28.2,3),J(`extinguisher`,14.72,24.1,1,{ext:1}),Y(`Hb`,`box`,J(`box`,15,29.4,1),`hall`),c4(`hR`,`under`,J(`console`,24.6,29.3,2),`radio`,{exit:.95}),J(`chair`,24.2,28.35,0,{a:.4}),J(`shelf`,21.88,27.2,1),Y(`Rc`,`cab`,J(`cab`,21.88,25.4,1),`radio`),Y(`Rf`,`filecab`,J(`filecab`,26.6,25.2,3),`radio`),c4(`hW`,`closet`,J(`locker`,.36,22,1),`corS`),c4(`hE`,`closet`,J(`locker`,35.64,8.2,3),`corN`),J(`vending`,28.51,15.1,3),J(`bench2`,13,22.72,2),J(`bench2`,24.5,7.3,0),J(`bin`,8.72,20.7,0),J(`extinguisher`,21.3,7.22,0,{ext:1}),J(`box`,28.6,20.3,0),Y(`Eb`,`box`,g2[g2.length-1],`corE`),J(`extinguisher`,7.2,13.6,1,{ext:1}),J(`cbed`,12.2,12.98,0),J(`bucket`,14.08,13.75,0),J(`cbed`,9.55,12.35,0),J(`bucket`,11.3,11.7,0),c4(`hZ`,`under`,J(`cbed`,16.55,12.4,0),`cell3`,{at:[16.5,13.7]}),Y(`Zb`,`box`,J(`box`,14.85,11.72,0),`cell3`),J(`squat`,11.32,13.6,2),J(`squat`,14.82,13.4,1),J(`tank`,10.75,9.62,0),J(`tank`,12.2,9.62,0),J(`valve`,9.3,9.32,1),c4(`hK`,`closet`,J(`locker`,13.65,9.38,0),`pipe`),Y(`Kc`,`cab`,J(`cab`,16.76,10.64,3),`pipe`),J(`bunk`,22.6,10.05,0,{n:0}),c4(`hD1`,`under`,J(`bunk`,24.2,10.05,0,{n:1}),`dorm`,{exit:1.35}),J(`bunk`,25.85,10.05,0,{n:2}),J(`bunk`,21.95,13.05,2,{n:3}),c4(`hD2`,`under`,J(`bunk`,23.5,13.05,2,{n:4}),`dorm`,{exit:1.35}),c4(`hD3`,`closet`,J(`locker`,26.63,12.75,3),`dorm`),Y(`DMc`,`cab`,J(`cab`,19.33,10,1),`dorm`),Y(`DMt`,`tdesk`,J(`tdesk`,19.45,13.25,1),`dorm`);for(let e=0;e<4;e++){let t=J(`shower`,12.35+e*1.14,16.62,0,{n:e});(e===1||e===3)&&c4(`hB`+e,`shower`,t,`bath`,{exit:1.05})}J(`sink`,11.6,20.62,2),Y(`Wc`,`cab`,J(`cab`,16.77,18.7,3),`bath`),J(`bin`,13.5,20.65,2),Y(`Wb`,`bin`,g2[g2.length-1],`bath`),J(`bench2`,14.2,19,0),J(`rack`,22.5,18.45,1,{n:0}),J(`rack`,24.05,18.45,1,{n:1}),J(`rack`,25.6,18.45,1,{n:2}),Y(`Ff`,`filecab`,J(`filecab`,26.6,16.45,3),`file`),J(`filecab`,26.6,16.98,3),Y(`Ft`,`tdesk`,J(`tdesk`,24.7,16.36,0),`file`),c4(`hF`,`closet`,J(`closet`,25.5,20.6,2),`file`),Y(`Fb`,`box`,J(`box`,19.4,16.4,0),`file`);var u4=(e,t,n,r,i)=>y2.push({id:e,x:t+w2,y:n,z:r,room:i});u4(`sA`,4.07,.77,1.95,`A`),u4(`sB`,14.39,.77,4.5,`B`),u4(`sC`,31.93,.77,27.5,`C`),u4(`sL1`,24,.89,2.2,`lab`),u4(`sL2`,28.1,.89,4.9,`lab`),u4(`sM`,34.9,1.23,11,`music`),u4(`sO`,6.7,.79,25.7,`office`),u4(`sN`,10.2,.64,26,`clinic`),u4(`sR`,25.2,.96,29.3,`radio`),u4(`sH`,21.2,.46,28,`hall`),u4(`sD`,21.95,.53,12.75,`dorm`),u4(`sF`,24.4,.79,16.42,`file`),u4(`sW`,14,.46,19,`bath`),u4(`sK`,16.76,.97,10.5,`pipe`),u4(`sT`,1.5,.87,14.6,`toilet`),u4(`sE`,24.7,.46,7.32,`corN`),u4(`sP`,32.05,.79,.55,`power`),E2(1);var d4=(e,t,n={})=>t4(e,t,{out:1,moon:1,y0:.9,y1:2.4,...n});K(`x`,0,0,36,[d4(.8,2.6),d4(3.4,5.2),d4(5.9,7.7),d4(9.9,11.9),d4(12.5,14.5),d4(15.1,17.1),d4(22.4,24.6),d4(25.2,27.4),d4(29.2,30.6),d4(32.6,34.6)]),K(`z`,0,0,28,[d4(7.4,8.6,{y0:1}),d4(10.2,11.8,{y0:1.8,frost:1}),d4(15.6,17.6),d4(19.4,20.6,{y0:1}),d4(23.6,26)]),K(`z`,36,0,21,[d4(7.4,8.6,{y0:1}),d4(10.6,12.8),d4(13.8,16),d4(17,19.2)]),K(`x`,21,0,36,[q(1.4,`UF1`,`aff`),t4(3.2,5.2),t4(5.6,7.6),q(9.6,`UF2`,`aff`,{dir:-1}),d4(12.8,14.8),d4(15.8,17.8),d4(18.8,20.8),d4(21.8,23.8),d4(24.8,26.8),d4(30.4,32.4),d4(33,35)]),K(`x`,28,0,12,[d4(1,3),d4(4,6),d4(7,9)]),K(`z`,12,21,28),K(`x`,7,0,36,[q(1.2,`UL1`,`lib`,{side:-1}),t4(3.2,5.6),q(7.2,`UL2`,`lib`,{side:-1,dir:-1}),q(9.75,`UD1`,`D`,{side:-1}),t4(11.3,13.3),t4(13.7,15.7),q(16.4,`UD2`,`D`,{side:-1,dir:-1}),e4(18.4,21.1,2.3),q(22.2,`UB1`,`bio`,{side:-1}),t4(23.8,26),t4(26.6,28.8),q(29.4,`UB2`,`bio`,{side:-1,dir:-1}),q(33,`UP1`,`prep`,{side:-1})]),K(`z`,9,0,7,[r4(5.85,`UH1`)]),K(`z`,18,0,7),K(`z`,21.5,0,7),K(`z`,31,0,7,[q(3,`UP2`,`prep`)]),K(`z`,19.75,1.9,4.6,[],{t:.14,st:1}),K(`z`,19.8,0,1.9,[],{t:.1,st:1,side:1}),K(`x`,9,0,7),K(`x`,9,9,27,[q(10.6,`UA1`,`aud`),q(20.6,`UA2`,`aud`,{dir:-1})],{h:4.1}),K(`x`,9,29,36),K(`z`,7,9,19,[q(11.2,`UT1`,`wc2`,{side:-1}),q(16.2,`UQ1`,`prin`,{side:-1})]),K(`x`,14,0,7,[r4(5.6,`UH2`)]),K(`x`,19,0,7),K(`z`,9,9,19,[],{h:4.1}),K(`z`,27,9,19,[],{h:4.1}),K(`x`,19,9,27,[q(14.5,`UA3`,`aud`,{side:-1})],{h:4.1}),K(`z`,29,9,21,[q(10.7,`UR1`,`art`),t4(12.3,14.3),t4(15.2,17.2),q(18,`UR2`,`art`,{dir:-1})]);for(let e of[2.15,3.85,5.55])for(let t of[2.12,3.94])J(`bshelf`,e,t,1,{n:Math.round(e*3+t)});J(`rtable`,7.7,2.9,1);for(let[e,t,n]of[[6.98,2.4,1],[6.98,3.4,1],[8.42,2.5,3]])J(`chair`,e,t,n,{a:.15});Y(`ULt`,`tdesk`,J(`tdesk`,.46,5.35,1),`lib`),c4(`hUL`,`closet`,J(`closet`,8.38,.42,0),`lib`),Y(`ULc`,`cab`,J(`cab`,.34,1.5,1),`lib`),Y(`ULb`,`box`,J(`box`,5.75,.42,0),`lib`),l4(`D`,`W`,6),x2.push({id:`bio`,axis:`z`,x:21.615+w2,z:3.5,w:3.4,h:1.25,y:1.55,face:1,plain:1}),J(`bench`,24.4,2.3,0,{n:7}),J(`bench`,27.4,2.3,0,{n:8}),J(`bench`,24.4,4.9,0,{n:9}),J(`bench`,27.4,4.9,0,{n:10});for(let[e,t]of[[23.7,3.1],[25,3.15],[26.9,3.1],[28,3.2],[23.9,5.7],[27.7,5.72]])J(`stool`,e,t,0);Y(`UBt`,`tdesk`,J(`tdesk`,22.7,1,1),`bio`),J(`dollbase`,28.9,.62,0),J(`skeleton`,30.55,.5,3),c4(`hUI`,`closet`,J(`closet`,30.6,5.75,3),`bio`),Y(`UBc`,`cab`,J(`cab`,30.7,2.1,3),`bio`),J(`jshelf`,33.6,.34,0,{n:0}),J(`jshelf`,35.68,2.6,3,{n:1}),J(`jshelf`,35.68,4.5,3,{n:2}),J(`jshelf`,33.35,3.3,1,{n:3}),c4(`hUP`,`closet`,J(`locker`,31.4,6.1,1),`prep`),Y(`UPb`,`box`,J(`box`,35.5,6.5,3),`prep`),Y(`UPc`,`cab`,J(`cab`,31.66,.34,0),`prep`);for(let e=0;e<3;e++)c4(`hUT`+(e+1),`stall`,J(`stall`,.95+e*1.12,9.83,0,{n:e+3}),`wc2`,{exit:1.15});J(`sink`,2.3,13.62,2),x2.push({id:`umirror`,axis:`x`,x:2.3+w2,z:13.885,w:2.3,h:.9,y:1.6,face:-1,mirror:1}),J(`bin`,4.2,13.6,2),Y(`UTb`,`bin`,g2[g2.length-1],`wc2`),J(`pit`,4.9,11.7,0),c4(`hUQ`,`under`,J(`tdesk`,2.3,16.5,3),`prin`),J(`chair`,1.35,17.35,1,{a:.4}),J(`trophy`,3.3,14.36,0),J(`sofa`,4.9,18.5,2),Y(`UQf`,`filecab`,J(`filecab`,.42,18.5,1),`prin`),Y(`UQc`,`cab`,J(`cab`,.34,14.95,1),`prin`);for(let e of[12.6,13.7,14.8,17.2,18.3,19.4])for(let t of[11.7,16.3])J(`frow`,e,t,1,{n:Math.round(e*7+t)});{let e=J(`stage`,25.22,14,0);c4(`hUA`,`under`,{x:24.35+w2,z:14,rot:3,id:e.id},`aud`,{exit:1.35}),J(`piano`,25.9,10.9,3,{y:.92,nocol:1})}c4(`hUB`,`closet`,J(`locker`,9.36,17.9,1),`aud`),Y(`UAb`,`box`,J(`box`,22.9,18.6,2),`aud`),Y(`UAc`,`cab`,J(`cab`,9.34,13.2,1),`aud`),J(`stand`,23.1,12.3,1),J(`plinth`,32.5,14.7,0),J(`ghosty`,32.5,14.7,0,{y:.5,n:9,nocol:1});for(let[e,t,n]of[[31.1,13.3,.8],[33.9,13.2,-.8],[31,16.3,2.3],[34,16.2,-2.3],[32.5,17.1,3.1]])J(`easel`,e,t,0,{a:n,n:Math.round(e+t)});for(let[e,[t,n]]of[[35.45,9.6],[34.6,9.5],[35.4,10.6],[33.7,9.55],[35.45,20.3],[34.5,20.45],[32.9,20.5]].entries())J(e%3==1?`bust`:`ghosty`,t,n,e%4,{n:e});c4(`hUR`,`closet`,J(`closet`,30.3,20.55,2),`art`),Y(`URc`,`cab`,J(`cab`,35.7,18,3),`art`),Y(`URb`,`box`,J(`box`,30.2,9.5,0),`art`),J(`rtable`,34.9,14.8,1),x2.push({id:`art`,axis:`z`,x:29.115+w2,z:20.1,w:1,h:.8,y:1.6,face:1,plain:1});for(let[e,[t,n,r]]of[[4.2,24.2,2],[5.55,24.2,2],[4.2,24.9,0],[5.55,24.9,0],[8.6,24.9,1],[9.25,24.9,3]].entries()){let i=J(`tdesk`,t,n,r);(e===0||e===3||e===5)&&Y(`UFt`+e,`tdesk`,i,`aff`),e===2&&c4(`hUF`,`under`,i,`aff`)}for(let[e,t,n]of[[4.3,23.45,0],[5.6,25.7,2],[7.85,24.8,1]])J(`chair`,e,t,n,{a:.25});x2.push({id:`order`,axis:`z`,x:11.885+w2,z:24.6,w:2.4,h:1.2,y:1.55,face:-1,white:1}),J(`bellbox`,.2,26.9,1),c4(`hUG`,`closet`,J(`closet`,11.35,27.55,2),`aff`),Y(`UFf`,`filecab`,J(`filecab`,11.58,22.1,3),`aff`),J(`filecab`,11.58,22.65,3),Y(`UFc`,`cab`,J(`cab`,.34,22.3,1),`aff`),J(`shelf`,9.8,27.68,2),c4(`hUN`,`closet`,J(`locker`,35.64,8.2,3),`uN`),c4(`hUM`,`closet`,J(`locker`,28.64,20.4,3),`uS`),J(`bench2`,14.4,20.72,2),J(`bench2`,22.6,20.72,2),J(`bench2`,25,7.3,0),J(`extinguisher`,21.3,7.22,0,{ext:1}),J(`extinguisher`,7.2,14.7,1,{ext:1}),J(`bin`,8.72,18.6,0),J(`trophy`,13.6,8.76,2),u4(`sUL`,7.7,.78,2.4,`lib`),u4(`sUD`,13.07,.77,4.5,`D`),u4(`sUI1`,24.1,.89,2.3,`bio`),u4(`sUI2`,27.9,.89,4.9,`bio`),u4(`sUQ`,2.35,.79,16.85,`prin`),u4(`sUS`,23.8,.94,11.6,`aud`),u4(`sUR`,34.9,.78,14.3,`art`),u4(`sUF`,5.6,.79,24.95,`aff`),u4(`sUW`,1.5,.87,13.6,`wc2`),u4(`sUU`,22.4,.46,20.7,`uS`),E2(2),K(`x`,0,0,36),K(`z`,0,0,26),K(`z`,36,0,18.7),K(`x`,26,0,9),K(`z`,9,18.7,26),K(`x`,18.7,0,36,[q(1.8,`BG1`,`gen`,{look:`steel`}),r4(7.3,`BH2`)]),K(`x`,7,0,36,[q(1.6,`BL1`,`laun`,{side:-1}),q(6.8,`BL2`,`laun`,{side:-1,dir:-1}),q(10.2,`BC1`,`cage`,{side:-1}),q(16.4,`BC2`,`cage`,{side:-1,dir:-1}),q(19.25,`BS1`,`stairsB`,{side:-1,look:`steel`}),q(22.4,`BB1`,`boil`,{side:-1,look:`steel`}),q(29.3,`BB2`,`boil`,{side:-1,dir:-1,look:`steel`}),q(33,`BP1`,`pump`,{side:-1,look:`steel`})]),K(`z`,9,0,7),K(`z`,18,0,7),K(`z`,21.5,0,7),K(`z`,31,0,7,[r4(5.2,`BH1`)]),K(`z`,19.75,1.9,4.6,[],{t:.14,st:1}),K(`z`,19.7,0,1.9,[],{t:.1,st:1,side:-1}),K(`x`,8.7,0,36,[e4(7.1,8.6,2.1),e4(13.2,14.4,2.05),e4(22.6,23.8,2.05),e4(27.4,28.9,2.1)]),K(`x`,17,0,36,[e4(7.1,8.6,2.1),e4(17.4,18.6,2.05),e4(27.4,28.9,2.1)]),K(`z`,7,8.7,17),K(`z`,8.7,8.7,17,[e4(12.4,13.6,2.05)]),K(`z`,27.3,8.7,17,[e4(14.8,16,2.05)]),K(`z`,29,8.7,17,[...i4(11.2,`BO1`,`old`,{y1:2.4})]),K(`z`,33.2,8.7,17,[{...n4(8.8,9.6),y1:2.4},q(9.6,`BO2`,`old`,{look:`bars`,y1:2.4}),{...n4(10.6,11.35),y1:2.4},{...n4(11.55,12.3),y1:2.4},q(12.3,`BO3`,`old`,{look:`bars`,locked:3,y1:2.4}),{...n4(13.3,14.05),y1:2.4},{...n4(14.25,15),y1:2.4},q(15,`BO4`,`old`,{look:`bars`,y1:2.4}),{...n4(16,16.9),y1:2.4}]),K(`x`,11.45,33.3,36,[],{t:.16}),K(`x`,14.15,33.3,36,[],{t:.16}),K(`x`,3.4,12,16,[{...n4(12,13.4),y1:2.3,mesh:1},q(13.4,`BX1`,`cage`,{look:`bars`,locked:5,y1:2.3}),{...n4(14.4,16),y1:2.3,mesh:1}]),K(`z`,12,.1,3.4,[{...n4(.1,3.4),y1:2.3,mesh:1}]),K(`z`,16,.1,3.4,[{...n4(.1,3.4),y1:2.3,mesh:1}]),J(`rack`,10,2.3,1,{n:4}),J(`rack`,12.4,1.2,1,{n:5}),J(`crate`,14.2,.46,0,{n:1}),J(`crate`,17.35,4.7,1,{n:2}),J(`crate`,17.3,3.75,0,{n:3}),J(`crate`,11,.5,0,{n:4}),c4(`hBC`,`closet`,J(`locker`,17.3,.4,0),`cage`,{at:[17.4,1.35]}),Y(`BCb`,`box`,J(`box`,9.5,4.6,1),`cage`),Y(`BCx`,`box`,J(`box`,15.6,2.85,2),`cage`),Y(`BCc`,`cab`,J(`cab`,13.4,6.65,2),`cage`),J(`desk`,15,6.5,2),J(`desk`,15.05,6.45,2,{y:.76,a:.5,nocol:1});for(let e=0;e<6;e++)J(`washer`,.62+e*.8,.47,0,{n:e});J(`bigsink`,6.5,.42,0),c4(`hBL`,`closet`,J(`locker`,8.62,1.2,3),`laun`),Y(`BLc`,`cab`,J(`cab`,.34,3.4,1),`laun`),Y(`BLb`,`box`,J(`box`,8.6,5,3),`laun`),J(`cart`,5.3,6.1,1);var f4=[];for(let[e,t]of[[2,[1.9,3.7,5.5]],[3.35,[2.6,4.4,6.2]],[4.7,[1.9,3.7,6.6]]])for(let n of t)f4.push({id:f4.length,x:n+w2,z:e,w:1.62});J(`boiler`,24,1.15,0,{n:0}),J(`boiler`,27.4,1.15,0,{n:1}),J(`tank`,30.2,.85,0),c4(`hBB`,`closet`,J(`locker`,21.98,4.9,1),`boil`),J(`valve`,30.6,3.9,3),Y(`BBb`,`box`,J(`box`,26,6.55,2),`boil`),Y(`BBt`,`cab`,J(`cab`,25.9,4.1,0),`boil`),J(`cart`,27.6,4.3,0),J(`pumpm`,34.6,1.2,0),J(`pumpm`,34.6,3,0),J(`valve`,31.5,.5,0),c4(`hBP`,`closet`,J(`locker`,35.62,5.3,3),`pump`),Y(`BPc`,`cab`,J(`cab`,31.9,1.6,1),`pump`);for(let e of[11.5,14.9,18.3,21.7,25.1])for(let t of[11.2,14.4])J(`pillar`,e,t,0);J(`ladder`,11.5,11.55,0);{let e=[[9.95,9.55,1,0],[9.95,10.6,1,0],[16.4,9.75,0,1],[17.55,9.75,0,0],[19.1,9.75,0,0],[20.2,9.75,0,1],[9.95,15,1,0],[9.95,16.1,1,1],[25,9.75,0,0],[26.2,9.75,0,1],[26.05,12.6,3,0]],t=0;for(let[n,[r,i,a,o]]of e.entries()){let e=J(`bunk`,r,i,a,{n:n+5});o&&++t&&c4(`hBS`+t,`under`,e,`shel`,{exit:(a%2,1.35)})}}for(let[e,t,n]of[[13.4,16.6,2],[22.6,16.6,2],[13.2,12.8,0],[20,12.8,0],[23.4,12.8,1]])J(`bench2`,e,t,n);J(`sandbag`,16.3,16.6,0),J(`sandbag`,19.7,16.6,0),J(`sandbag`,12.3,9.15,0),J(`sandbag`,21.6,9.15,0),J(`crate`,14.9,10.55,0,{n:5}),J(`crate`,21.7,13.7,0,{n:6}),Y(`BSb`,`box`,J(`box`,18.3,13.85,0),`shel`),Y(`BSc`,`cab`,J(`cab`,24.9,16.65,2),`shel`),J(`rtable`,16.6,14.4,0),J(`cbed`,35.5,9.9,0),J(`bucket`,33.6,11.1,0),J(`cbed`,35.5,12.75,0),c4(`hBO`,`under`,J(`cbed`,35.5,15.3,0),`old`,{at:[34.65,15.6]}),J(`squat`,33.6,14.6,0),Y(`BOb`,`box`,J(`box`,34.4,9.1,0),`old`),J(`tdesk`,29.5,14.6,1),Y(`BOt`,`tdesk`,g2[g2.length-1],`old`),J(`chair`,30.3,14.7,3,{a:.3}),Y(`BOc`,`cab`,J(`cab`,30.5,16.65,2),`old`),J(`generator`,4.3,22.4,0),J(`fusebox`,5.5,18.92,0),c4(`hBG`,`closet`,J(`locker`,.37,20.4,1),`gen`),J(`tank`,1.1,25.1,2),J(`shelf`,8.68,21.6,3),Y(`BGc`,`cab`,J(`cab`,8.67,23.4,3),`gen`),Y(`BGb`,`box`,J(`box`,8.5,25.5,3),`gen`),J(`wbench`,4.6,25.5,2),J(`valve`,2.6,25.75,2),J(`crate`,18.55,.55,0,{n:7}),Y(`Bsb`,`box`,J(`box`,19.2,.4,0),`stairsB`),J(`cart`,18.6,1.7,0),c4(`hBN`,`closet`,J(`locker`,35.64,7.85,3),`bN`),J(`extinguisher`,12.2,7.22,0,{ext:1}),J(`box`,.5,8.3,1),Y(`BNb`,`box`,g2[g2.length-1],`bN`),J(`crate`,35.4,17.6,1,{n:8}),J(`bucket`,27.6,16.4,0),u4(`sBL`,6.4,.92,.42,`laun`),u4(`sBB`,26.05,.97,4.1,`boil`),u4(`sBP`,34.4,.97,3,`pump`),u4(`sBS1`,16.9,.78,14.4,`shel`),u4(`sBS2`,23.4,.46,13.1,`shel`),u4(`sBO`,29.45,.79,14.3,`old`),u4(`sBG`,5.1,.92,25.45,`gen`),u4(`sBC`,15.1,.78,6.45,`cage`),E2(0);for(let e of y2){let t=g2.find(t=>{if(t.nocol)return!1;let[n,,r]=h4(t.type,t.rot);return Math.abs(e.x-t.x)<n/2&&Math.abs(e.z-t.z)<r/2});e.prop=t?t.id:-1}var p4=[[21.3,.32,7.27,`corN`],[7.27,.32,13.6,`corW`],[14.77,.32,24.1,`hall`],[121.3,.32,7.27,`uN`],[107.27,.32,14.7,`uW`],[212.2,.32,7.27,`bN`]],X={fuse:{x:205.5,y:1.35,z:19.05,fx:205.5,fz:19.75,rot:0},fuse1:{x:35.65,y:1.35,z:3.15,fx:35,fz:3.15,rot:3},pile:{x:19.75,z:5.42},tank:{x:204.05,y:1.12,z:22.4,fx:204.1,fz:23.25},fuel:{x:215.2,y:0,z:1},bell:{x:100.3,y:1.35,z:26.9,fx:101,fz:26.9},doll:{x:128.9,z:.62,yaw:0},ladder:{x:11.5,z:10.72,bx:211.5,bz:11.95},drop:{x:104.9,z:11.7,bx:4.9,bz:12.3},gate:{x:18,y:1.2,z:29.85},keypad:{x:20.35,y:1.35,z:29.87},cutter:{x:2.2,y:1.45,z:15.16},radio:{x:24.6,y:1,z:29.2},spawn:{x:13,z:12.7,yaw:Math.PI},bed:{x:12.25,z:12.55},wake:{x:13,z:12.7,yaw:Math.PI},block:{x:13.75,z:11.62,dx:-.92},scrib:{x:14.29,z:12.75},visit:{x:13.05,z:14.72},ghost0:{x:20.5,z:15}},m4=[{x0:18.05,x1:21.45,z0:4.6,z1:6.08},{x0:35.6,x1:36,z0:2.45,z1:3.62}];function h4(e,t){let[n,r,i]=a4[e];return t%2?[i,r,n]:[n,r,i]}var g4=[];for(let e of d2)g4.push({x0:e.x0,x1:e.x1,y0:e.y0,y1:e.y1,z0:e.z0,z1:e.z1,w:1,...e.side?{side:e.side}:{}});for(let e of f4)g4.push({x0:e.x-e.w/2,x1:e.x+e.w/2,y0:.22,y1:2.02,z0:e.z-.02,z1:e.z+.02,soft:1});for(let e of m2){let t=e.axis===`x`,n=.04;g4.push({x0:t?e.a:e.at-n,x1:t?e.b:e.at+n,y0:e.y0,y1:e.y1,z0:t?e.at-n:e.a,z1:t?e.at+n:e.b,w:1,thru:1})}for(let e of g2){if(e.nocol)continue;let[t,n,r]=h4(e.type,e.rot);if(e.type===`shower`){let{x:t,z:n}=e;g4.push({x0:t-.57,x1:t-.53,z0:n-.6,z1:n+.6,y0:0,y1:2},{x0:t+.53,x1:t+.57,z0:n-.6,z1:n+.6,y0:0,y1:2},{x0:t-.55,x1:t+.55,z0:n+.56,z1:n+.6,y0:0,y1:2,p:e.id})}else if(e.type===`stall`){let t=e.x,n=e.z;g4.push({x0:t-.56,x1:t-.52,z0:n-.73,z1:n+.73,y0:0,y1:2},{x0:t+.52,x1:t+.56,z0:n-.73,z1:n+.73,y0:0,y1:2},{x0:t-.56,x1:t+.56,z0:n+.69,z1:n+.75,y0:0,y1:2,p:e.id})}else g4.push({x0:e.x-t/2,x1:e.x+t/2,z0:e.z-r/2,z1:e.z+r/2,y0:0,y1:n,p:e.id})}g4.push({x0:216.04,x1:216.88,z0:.77,z1:2.75,y0:0,y1:1.52});var _4=(e,t)=>t.map(([t,n])=>[t+e*100,n]),v4=[[[2,8],[6.2,8],[11,8],[16,8],[21.4,8],[26,8],[30.8,8],[34.4,8],[2,22],[6.4,22],[11,22],[18,22],[24,22],[29.6,22],[34,22],[8,11.4],[8,15],[8,19],[27.9,11.6],[27.7,16.6],[28,19.6],[11,15],[14.2,15],[18,15],[21.6,15],[25,15],[18,11.4],[18,18.8]],_4(1,[[2,8],[6.2,8],[11,8],[16,8],[21.4,8],[26,8],[30.8,8],[34.4,8],[8,11],[8,15],[8,18.4],[28,11],[28,15],[28,18],[3,20],[8,20],[13,20],[18,20],[23,20],[27.4,20]]),_4(2,[[2.4,7.85],[7.8,7.85],[13.8,7.85],[20,7.85],[23.2,7.85],[28.1,7.85],[33.6,7.85],[7.85,12.8],[28.15,12],[28.15,15.6],[2.5,17.85],[8,17.85],[13,17.85],[18,17.85],[23,17.85],[28.1,17.85],[33.6,17.85]])],y4=[[[19.8,5.8],[18,26.5],[2,5.2],[8,4.8],[11,5.2],[17,4.8],[22.6,3.4],[29.4,3.6],[33.6,4.2],[4.5,13.1],[30.2,12.2],[32.3,18.9],[1.4,25.6],[7.4,28],[12.2,26],[23.6,26.2],[28.4,24.6],[34.8,26.4],[10.2,10.6],[15.6,10.5],[20.2,11.6],[25.2,11.55],[10.4,18.4],[15.4,18.6],[21,17.6],[23.3,20.1]],_4(1,[[1.3,6.1],[4.7,5.9],[4.7,.7],[11,5.2],[17,4.8],[22.6,3.5],[29.4,4],[32.3,5],[34.6,3.4],[3.4,12.2],[4.6,16.4],[10.8,14],[16,14],[21.8,14],[21.8,10],[11,18.3],[30.4,14.8],[32.6,18.6],[7,22.4],[2.2,26.4],[10.2,26]]),_4(2,[[1.2,6.2],[4.2,5.9],[10.9,5.4],[14.2,4.8],[22.9,4.2],[28.6,5.4],[33.1,4.2],[12.9,13.2],[16.6,12.8],[20,11.3],[23.4,11.2],[18,15.6],[26.2,15.4],[31,10.4],[31.6,15.4],[2.4,20.6],[6.8,24.2]])],b4=[...v4.flat(),...y4.flat()],x4=v4.flat().length,S4=b4.map(e=>G(e[0])),C4=.25,w4=Math.round(vy.x1/C4),T4=Math.round(vy.z1/C4),E4=w4*T4,e3=E4*3,t3=.25,n3=Ey.mid,r3=Ey.zl,i3=Math.round(n3/C4),a3=new Uint8Array(e3),o3=new Int8Array(e3).fill(-1),s3=new Uint8Array(e3),c3=(e,t)=>{let n=G(e);return Math.min(w4-1,Math.max(0,Math.floor((e-n*100)/C4)))+w4*Math.min(T4-1,Math.max(0,Math.floor(t/C4)))+n*E4},l3=e=>(e%w4+.5)*C4+100*Math.floor(e/E4),u3=e=>(Math.floor(e%E4/w4)+.5)*C4,d3=[[],[],[]],f3=[[],[],[]];for(let e of g4)d3[G(e.x0)].push(e.w?{...e,y0:e.y0===0?-9:e.y0,y1:e.y1>3.1?9:e.y1}:e);f2.forEach((e,t)=>f3[e.f].push(t));for(let e=E4;e<e3;e++)c2(l3(e),u3(e))||(a3[e]=1);for(let e of g4){if(e.y0>1.2||e.y1<.25||e.soft)continue;let t=G(e.x0),n=t*100,r=e.x0-n,i=e.x1-n;for(let n=Math.max(0,Math.floor((e.z0-t3)/C4));n<=Math.min(T4-1,Math.floor((e.z1+t3)/C4));n++)for(let a=Math.max(0,Math.floor((r-t3)/C4));a<=Math.min(w4-1,Math.floor((i+t3)/C4));a++){let o=(a+.5)*C4,s=(n+.5)*C4;if(e.side&&e.side>0!=o>n3)continue;let c=Math.max(r-o,0,o-i),l=Math.max(e.z0-s,0,s-e.z1);c*c+l*l<t3*t3&&(a3[a+n*w4+t*E4]=1)}}f2.forEach((e,t)=>{let n=e.axis===`x`,r=e.f*100;n?e.a:e.a+r,n?e.b:e.b+r;let i=n?e.a-r:e.at-r-.5,a=n?e.b-r:e.at-r+.5,o=n?e.at-.5:e.a,s=n?e.at+.5:e.b;for(let r=Math.floor(o/C4);r<=Math.ceil(s/C4);r++)for(let o=Math.floor(i/C4);o<=Math.ceil(a/C4);o++){if(o<0||r<0||o>=w4||r>=T4)continue;let i=o+r*w4+e.f*E4,a=l3(i),s=u3(i),c=n?a:s,l=n?s:a;Math.abs(l-e.at)<.36&&c>e.a+.24&&c<e.b-.24&&(a3[i]=0,Math.abs(l-e.at)<.2&&(o3[i]=t))}});for(let e=0;e<e3;e++){let t=0,n=Math.floor(e/E4)*E4,r=e%w4,i=Math.floor(e%E4/w4);for(let e=-2;e<=2;e++)for(let a=-2;a<=2;a++){let o=r+a,s=i+e;(o<0||s<0||o>=w4||s>=T4||a3[o+s*w4+n])&&t++}s3[e]=t}function p3(e,t,n){let r=Math.floor(e/E4),i=e%w4,a=Math.floor(e%E4/w4),o=i+t,s=a+n;if(o<0||s<0||o>=w4||s>=T4)return-1;if(t&&(a+.5)*.25<r3&&i<i3!=o<i3){if(n)return-1;let e=o<i3?Cy[r]:wy[r];return e<0?-1:o+s*w4+e*E4}return o+s*w4+r*E4}var m3=new Float32Array(e3),h3=new Int32Array(e3),g3=new Int32Array(e3),_3=new Int32Array(e3),v3=0,y3=[],b3=new Float32Array(e3);function x3(e){y3.push(e);let t=y3.length-1;for(;t;){let e=t-1>>1;if(b3[y3[e]]<=b3[y3[t]])break;[y3[e],y3[t]]=[y3[t],y3[e]],t=e}}function S3(){let e=y3[0],t=y3.pop();if(y3.length){y3[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=y3.length||(t+1<y3.length&&b3[y3[t+1]]<b3[y3[t]]&&t++,b3[y3[e]]<=b3[y3[t]]))break;[y3[e],y3[t]]=[y3[t],y3[e]],e=t}}return e}function C3(e,t,n=8){let r=c3(e,t);if(!a3[r])return r;let i=-1,a=1e9,o=Math.floor(r/E4)*E4,s=r%w4,c=Math.floor(r%E4/w4);for(let r=-n;r<=n;r++)for(let l=-n;l<=n;l++){let n=s+l,u=c+r;if(n<0||u<0||n>=w4||u>=T4)continue;let d=n+u*w4+o;if(a3[d])continue;let f=(l3(d)-e)**2+(u3(d)-t)**2;f<a&&(a=f,i=d)}return i}var w3=[1,2,0],T3=(e,t,n,r)=>{let i=Math.abs(e-n),a=Math.abs(t-r);return i+a-.586*Math.min(i,a)},E3=i3-.5,e6=4;function t6(e,t,n,r,i=()=>1){let a=C3(e,t),o=C3(n,r);if(a<0||o<0)return null;if(a===o)return[[n,r]];v3++,y3.length=0;let s=o%w4,c=Math.floor(o%E4/w4),l=Math.floor(o/E4),u=T3(E3,e6,s,c),d=e=>{let t=Math.floor(e/E4),n=e%w4,r=Math.floor(e%E4/w4);return t===l?T3(n,r,s,c):Math.max(0,T3(n,r,E3,e6)+u-6+(Math.abs(w3[t]-w3[l])-1)*22)};for(m3[a]=0,g3[a]=v3,b3[a]=d(a),h3[a]=-1,x3(a);y3.length;){let e=S3();if(_3[e]!==v3){if(_3[e]=v3,e===o)break;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){if(!n&&!t)continue;let r=p3(e,n,t);if(r<0||a3[r]||_3[r]===v3||n&&t&&(a3[e+n]||a3[e+t*w4]))continue;let a=(n&&t?1.414:1)*(1+s3[r]*.05),o=o3[r];if(o>=0&&o3[e]!==o){let e=i(o);if(e===1/0)continue;a+=e}else if(o>=0&&i(o)===1/0)continue;let s=m3[e]+a;(g3[r]!==v3||s<m3[r])&&(g3[r]=v3,m3[r]=s,h3[r]=e,b3[r]=s+d(r),x3(r))}}}if(_3[o]!==v3)return null;let f=[];for(let e=o;e>=0;e=h3[e])f.push(e);f.reverse();let p=[],m=0;for(;m<f.length-1;){let e=Math.min(f.length-1,m+40);for(;e>m+1&&!a6(f[m],f[e]);)e--;p.push([l3(f[e]),u3(f[e]),o3[f[e]]]),m=e}if(!a3[c3(n,r)]){let e=p[p.length-1];e&&G(e[0])===G(n)&&(e[0]=n,e[1]=r)}return p}var n6=(e,t,n,r)=>Math.hypot(Ty(e)-Ty(n),t-r),r6=(e,t,n)=>{let r=0;for(let i of e)r+=n6(i[0],i[1],t,n),[t,n]=i;return r},i6=(e,t,n,r)=>e<n3!=n<n3&&t+(r-t)*(n3-e)/(n-e)<r3+.05;function a6(e,t){let n=Math.floor(e/E4);if(n!==Math.floor(t/E4))return!1;let r=l3(e),i=u3(e),a=l3(t),o=u3(t),s=n*100;if(i6(r-s,i,a-s,o))return!1;let c=Math.ceil(Math.hypot(a-r,o-i)/(C4*.4));for(let e=1;e<c;e++){let t=c3(r+(a-r)*e/c,i+(o-i)*e/c);if(a3[t]||s3[t]>9)return!1}return!0}var o6=(e,t,n)=>t<Ey.zf&&e>Ey.x0&&e<Ey.x1&&e>=n3===n?Math.hypot(e-n3,t-1.3):Math.hypot(e-(n?20.6:18.9),t-4.7)+3.6;function s6(e,t){let n=G(e.x),r=G(t.x),i=e.x-t.x-(n-r)*100,a=e.z-t.z,o=Math.hypot(i,a);if(n===r)return o;let s=Math.abs(w3[n]-w3[r]),c=w3[n]<w3[r],l=c?e:t,u=c?t:e,d=Ty(l.x),f=Ty(u.x);return s===1&&u6(d,l.z,f,u.z)?o:Math.min(o6(d,l.z,!0)+o6(f,u.z,!1)+(s-1)*9,o+13*s)}var c6=(e,t)=>t<Ey.zf&&e>=n3&&e<Ey.x1,l6=(e,t)=>t<Ey.zf&&e<=n3&&e>Ey.x0;function u6(e,t,n,r){if(!c6(e,t)||!l6(n,r))return!1;let i=(e-n3)/Math.max(1e-6,e-n);return t+(r-t)*i<r3}var d6=d3.map(e=>e.filter(e=>e.y1>.5&&!e.thru)),f6=d3.map(e=>e.filter(e=>e.y1>.5&&!e.soft));function p6(e,t,n,r,i,a,o,s=-1,c=!1){let l=G(e),u=G(r);if(n<4.735&&(t+=n2(e,n)),a<4.735&&(i+=n2(r,a)),l===u)return Math.min(n,a)<r3+.1&&i6(e-l*100,n,r-u*100,a)?!1:m6(l,e,t,n,r,i,a,o,s,c);let d=w3[l]<w3[u];if(Math.abs(w3[l]-w3[u])!==1)return!1;let f=e-l*100,p=r-u*100;if(d?!u6(f,n,p,a):!u6(p,a,f,n))return!1;let m=(n3-f)/(p-f),h=n+(a-n)*m,g=yy[l]+t+(yy[u]+i-yy[l]-t)*m;return m6(l,e,t,n,l*100+n3,g-yy[l],h,o,s,c)&&m6(u,u*100+n3,g-yy[u],h,r,i,a,o,s,c)}function m6(e,t,n,r,i,a,o,s,c,l){let u=i-t,d=a-n,f=o-r,p=1/(u||1e-9),m=1/(d||1e-9),h=1/(f||1e-9),g=Math.min(t,i),_=Math.max(t,i),v=Math.min(r,o),y=Math.max(r,o),b=(e,i,a,o,s,c)=>{let l=0,u=1,d=(e-t)*p,f=(i-t)*p;return d>f&&([d,f]=[f,d]),d>l&&(l=d),f<u&&(u=f),l>u||(d=(a-n)*m,f=(o-n)*m,d>f&&([d,f]=[f,d]),d>l&&(l=d),f<u&&(u=f),l>u)?!1:(d=(s-r)*h,f=(c-r)*h,d>f&&([d,f]=[f,d]),d>l&&(l=d),f<u&&(u=f),l<=u)};for(let n of l?f6[e]:d6[e])if(!(n.x1<g||n.x0>_||n.z1<v||n.z0>y||c>=0&&n.p===c)&&!(n.side&&n.side>0!=(t+i)/2-e*100>n3)&&b(n.x0,n.x1,n.y0,n.y1,n.z0,n.z1))return!1;for(let t of f3[e]){if(f2[t].thru&&!l||s(t))continue;let e=f2[t];if(e.axis===`x`?b(e.a,e.b,0,2.12,e.at-.05,e.at+.05):b(e.at-.05,e.at+.05,0,2.12,e.a,e.b))return!1}return!0}var h6=[],g6={gate:0},_6=g2.find(e=>e.type===`gate`).id,v6=(e,t,n=.16)=>d3[G(e)].some(r=>r.y0>.5&&r.y0<1.5&&!r.soft&&e>r.x0-n&&e<r.x1+n&&t>r.z0-n&&t<r.z1+n);function y6(e,t,n,r=1.6){let i=G(e.x),a=i*100,o=d3[i],s=e.x-a>n3;for(let a=0;a<3;a++){let a=!1,c=(n,r,i,o)=>{let s=Math.max(n,Math.min(e.x,r)),c=Math.max(i,Math.min(e.z,o)),l=e.x-s,u=e.z-c,d=l*l+u*u;if(!(d>=t*t)){if(d<1e-9){let a=e.x-n,s=r-e.x,c=e.z-i,l=o-e.z,u=Math.min(a,s,c,l);u===a?e.x=n-t:u===s?e.x=r+t:e.z=u===c?i-t:o+t}else{let n=Math.sqrt(d),r=(t-n)/n;e.x+=l*r,e.z+=u*r}a=!0}};for(let n of o)n.y0>r||n.y1<.25||n.soft||n.side&&n.side>0!==s||g6.gate&&n.p===_6||n.x1<e.x-t||n.x0>e.x+t||n.z1<e.z-t||n.z0>e.z+t||c(n.x0,n.x1,n.z0,n.z1);for(let e of h6)c(e.x0,e.x1,e.z0,e.z1);for(let e of f3[i]){if(n(e))continue;let t=f2[e];t.axis===`x`?c(t.a,t.b,t.at-.06,t.at+.06):c(t.at-.06,t.at+.06,t.a,t.b)}if(!a)break}return e.x=Math.max(a+.2,Math.min(a+vy.x1-.2,e.x)),e.z=Math.max(.2,Math.min(vy.z1+6,e.z)),e}function b6(e,t,n){let r=G(t),i=r*100,a=t-i,o=e.x-i;if(e.z>r3||a<Ey.x0||a>Ey.x1||a<n3==o<n3)return-1;let s=n??(o<n3?Cy[r]:wy[r]);return s<0?(e.x=i+(a<n3?n3-.02:n3+.02),-1):(e.x=o+s*100,s)}function x6(e,t,n,r,i,a,o,s){let c=G(e);n<4.735&&(t+=n2(e,n));let l=n<4.735?n2(e,n):0,u=i<0?Math.min(o,-(t-l)/i):i>0?Math.min(o,((i2[c2(e,n)]?.h??3.2)+Math.max(0,l)-t)/i):o,d=1/(r||1e-9),f=1/(i||1e-9),p=1/(a||1e-9),m=(r,i,a,o,s,c)=>{let l=(r-e)*d,u=(i-e)*d;l>u&&([l,u]=[u,l]);let m=(a-t)*f,h=(o-t)*f;m>h&&([m,h]=[h,m]);let g=(s-n)*p,_=(c-n)*p;g>_&&([g,_]=[_,g]);let v=Math.max(l,m,g);return v<=Math.min(u,h,_)&&v>.02?v:1e9};for(let e of d3[c]){let t=m(e.x0,e.x1,e.y0,e.y1,e.z0,e.z1);t<u&&(u=t)}for(let e of f3[c]){if(s(e))continue;let t=f2[e],n=t.axis===`x`?m(t.a,t.b,0,2.12,t.at-.05,t.at+.05):m(t.at-.05,t.at+.05,0,2.12,t.a,t.b);n<u&&(u=n)}return u}var S6=(e,t,n,r)=>{let i=c2(e,t),a=c2(n,r);return i===a||!!(i&&a&&C6(i)&&C6(a)&&G(e)===G(n))},C6=e=>i2[e].cor||i2[e].cell,w6={vending:[4,4,236,440],gate:[248,4,380,380],hands:[636,4,320,320],leak:[964,4,160,320],breaker:[1132,4,200,300],missing:[1340,4,210,286],rules:[1558,4,210,286],plate:[4,452,380,285],eye:[392,452,200,280],board:[600,452,760,250],bulletin:[1368,452,500,250],white:[4,745,480,240],p_run:[492,745,170,238],p_light:[670,745,170,238],p_bell:[848,745,170,238],por0:[1026,745,180,230],por1:[1214,745,180,230],por2:[1402,745,180,230],por3:[1590,745,180,230],note0:[1778,745,180,230],note1:[1776,4,180,230],note2:[4,993,180,230],note3:[192,993,180,230],grime:[380,993,230,230],table:[618,993,300,220],scrA:[926,993,440,212],claw:[1374,993,240,208],clock:[1622,993,200,200],card:[1830,993,200,200],sheet:[4,1231,200,200],blue:[212,1231,200,200],brown:[420,1231,200,200],matt:[628,1231,200,200],tally:[836,1231,400,191],scrB:[1244,1231,340,187],smear:[1592,1231,340,170],l_volt:[1876,452,160,160],console:[4,1439,512,160],files:[524,1439,440,129],books:[972,1439,512,128],motto:[1492,1439,420,112],exit:[4,1607,256,112],l_ward:[268,1607,320,84],s_B:[596,1607,240,72],s_C:[844,1607,240,72],s_lab:[1092,1607,240,72],s_power:[1340,1607,240,72],s_toilet:[1588,1607,240,72],s_storage:[4,1727,240,72],s_music:[252,1727,240,72],s_office:[500,1727,240,72],s_clinic:[748,1727,240,72],s_radio:[996,1727,240,72],s_hall:[1244,1727,240,72],s_stairs:[1492,1727,240,72],keys:[4,1807,560,72],s_cell:[1740,1727,240,72],s_pipe:[572,1807,240,72],s_dorm:[820,1807,240,72],s_bath:[1068,1807,240,72],s_file:[1316,1807,240,72],s_A:[1564,1807,200,60],l_mirror:[4,1887,300,60],l_broom:[312,1887,160,48],w:[480,1887,24,24],k:[512,1887,24,24],cardin:[6,1960,220,84]},T6={A:[`A`,`corN`,`pipe`,`corW`,`corS`,`office`,`corX`,`toilet`],B:[`B`,`corY`,`corN`,`pipe`,`corYs`,`well`,`corW`,`toilet`,`dorm`,`corS`,`hall`,`corXe`,`cell`,`corX`,`corE`],stairs:[`stairs`,`corN`,`dorm`,`corY`,`pipe`,`well`,`corYs`,`corS`,`hall`,`corXe`,`corX`,`corE`,`ST`,`cell`],lab:[`lab`,`corN`,`dorm`,`corE`,`corS`,`corY`,`corXe`,`C`,`music`,`pipe`],power:[`power`,`corN`,`corE`],toilet:[`toilet`,`A`,`B`,`corW`,`corX`,`corN`,`pipe`,`bath`,`hall`,`corS`],storage:[`storage`,`corW`,`bath`,`cell1`,`corX`,`corS`,`office`,`corN`],music:[`music`,`lab`,`corE`,`corN`,`dorm`,`corXe`,`corW`,`well`,`corX`,`corS`,`file`,`corY`,`C`,`cell3`,`cell`,`corYs`],office:[`office`,`A`,`corS`,`corW`,`corN`,`bath`,`cell1`,`corX`,`storage`,`cell`],clinic:[`clinic`,`corS`,`bath`,`corW`,`corYs`],hall:[`hall`,`B`,`stairs`,`toilet`,`corYs`,`corS`,`corY`,`well`,`bath`,`file`,`corXe`,`corN`,`corX`,`cell1`,`corE`,`cell3`,`corW`,`out`,`ST`],radio:[`radio`,`corS`,`corE`,`corYs`,`file`],C:[`C`,`lab`,`music`,`corS`,`corE`,`corN`,`corXe`,`file`],corN:[`corN`,`A`,`B`,`stairs`,`lab`,`power`,`toilet`,`music`,`office`,`hall`,`C`,`corE`,`dorm`,`pipe`,`corY`,`corW`,`corXe`,`corS`,`corX`,`well`,`corYs`,`cell`,`storage`,`ST`],corS:`corS.A.B.stairs.lab.toilet.storage.music.office.clinic.hall.radio.C.corN.corW.corYs.file.bath.corX.corE.corY.well.cell1.corXe.cell3.cell.out.ST.pipe`.split(`.`),corW:[`corW`,`A`,`B`,`toilet`,`storage`,`music`,`office`,`clinic`,`hall`,`corN`,`corS`,`cell1`,`corX`,`bath`,`cell`,`well`,`pipe`,`corXe`,`cell3`,`corY`,`corE`,`corYs`],corE:[`corE`,`stairs`,`lab`,`power`,`music`,`hall`,`radio`,`C`,`corN`,`corS`,`corW`,`dorm`,`corY`,`corX`,`corXe`,`well`,`file`,`cell1`,`cell3`,`corYs`,`cell`,`ST`,`B`],well:[`well`,`B`,`stairs`,`music`,`hall`,`corN`,`corS`,`corW`,`corE`,`corX`,`corYs`,`corY`,`corXe`,`file`,`cell3`,`dorm`,`cell`,`cell1`,`bath`,`ST`],corX:[`corX`,`A`,`stairs`,`toilet`,`storage`,`music`,`office`,`hall`,`corN`,`corS`,`corW`,`corE`,`well`,`corXe`,`corY`,`cell3`,`corYs`,`cell1`,`cell`,`bath`,`pipe`,`dorm`,`B`,`file`,`ST`],corXe:[`corXe`,`B`,`stairs`,`lab`,`music`,`hall`,`C`,`corN`,`corS`,`corW`,`corE`,`well`,`corX`,`corYs`,`corY`,`file`,`dorm`,`cell3`,`cell`,`cell1`,`bath`,`ST`],corY:[`corY`,`B`,`stairs`,`lab`,`music`,`hall`,`corN`,`corS`,`corW`,`corE`,`well`,`corX`,`corXe`,`dorm`,`corYs`,`file`,`ST`],corYs:[`corYs`,`B`,`stairs`,`music`,`clinic`,`hall`,`radio`,`corN`,`corS`,`corW`,`corE`,`well`,`corX`,`corXe`,`corY`,`cell3`,`file`,`cell`,`dorm`,`cell1`,`out`,`ST`],cell1:[`cell1`,`storage`,`office`,`hall`,`corS`,`corW`,`corE`,`well`,`corX`,`corXe`,`corYs`,`bath`],cell:[`cell`,`B`,`music`,`corN`,`corW`,`corE`,`well`,`corX`,`corXe`,`corYs`,`pipe`,`bath`,`corS`,`file`,`stairs`,`office`,`ST`],cell3:[`cell3`,`music`,`hall`,`corS`,`corW`,`corE`,`well`,`corX`,`corXe`,`corYs`,`file`,`bath`],pipe:[`pipe`,`A`,`B`,`stairs`,`toilet`,`corN`,`corW`,`corX`,`cell`,`lab`,`bath`,`ST`,`corS`],dorm:[`dorm`,`B`,`stairs`,`lab`,`music`,`corN`,`corE`,`well`,`corX`,`corXe`,`corY`,`corYs`,`file`,`ST`],bath:[`bath`,`toilet`,`storage`,`office`,`clinic`,`hall`,`corS`,`corW`,`well`,`corX`,`corXe`,`cell1`,`cell`,`cell3`,`pipe`],file:[`file`,`music`,`hall`,`radio`,`C`,`corS`,`corE`,`well`,`corX`,`corXe`,`corY`,`corYs`,`cell`,`cell3`,`dorm`],lib:[`lib`,`uN`,`uW`,`D`,`uS`,`aud`,`aff`,`wc2`],D:[`D`,`lib`,`uN`,`aud`,`uW`,`wc2`,`uS`,`prin`],stairs2:[`stairs2`,`uN`,`aud`,`uE`,`uW`,`ST`],bio:[`bio`,`uN`,`prep`,`uE`,`aud`,`uS`,`art`],prep:[`prep`,`bio`,`uN`,`aud`,`uE`],wc2:[`wc2`,`lib`,`D`,`uW`,`prin`,`uN`,`uS`],prin:[`prin`,`D`,`wc2`,`uW`,`uS`,`aff`,`uN`],aud:[`aud`,`lib`,`D`,`stairs2`,`bio`,`prep`,`uS`,`uN`,`aff`,`ST`],art:[`art`,`bio`,`uE`,`uS`,`uN`],aff:[`aff`,`lib`,`prin`,`aud`,`uS`,`uW`,`uN`],uN:[`uN`,`lib`,`D`,`stairs2`,`bio`,`prep`,`wc2`,`prin`,`aud`,`art`,`aff`,`uW`,`uE`,`uS`,`ST`],uW:[`uW`,`lib`,`D`,`stairs2`,`wc2`,`prin`,`aff`,`uN`,`uS`,`ST`],uE:[`uE`,`stairs2`,`bio`,`prep`,`art`,`uN`,`uS`,`ST`],uS:[`uS`,`lib`,`D`,`bio`,`wc2`,`prin`,`aud`,`art`,`aff`,`uN`,`uW`,`uE`],laun:[`laun`,`bN`,`bW`,`bS`,`gen`,`shel`],cage:[`cage`,`bN`,`shel`,`bW`,`bE`],stairsB:[`stairsB`,`bN`,`shel`,`ST`],boil:[`boil`,`bN`,`pump`,`shel`,`bE`,`bS`],pump:[`pump`,`boil`,`bN`,`bE`],shel:[`shel`,`laun`,`cage`,`stairsB`,`boil`,`bN`,`bS`,`bW`,`bE`,`old`,`gen`,`ST`],old:[`old`,`shel`,`bE`,`bN`,`bS`],gen:[`gen`,`laun`,`bW`,`bS`,`bN`,`shel`],bN:[`bN`,`laun`,`cage`,`stairsB`,`boil`,`pump`,`shel`,`old`,`gen`,`bS`,`bW`,`bE`,`ST`],bW:[`bW`,`laun`,`cage`,`shel`,`gen`,`bN`,`bS`,`bE`],bE:[`bE`,`boil`,`pump`,`shel`,`old`,`bN`,`bW`,`bS`,`cage`],bS:[`bS`,`laun`,`boil`,`shel`,`old`,`gen`,`bN`,`bW`,`bE`],"stairs+":[`stairs`,`corN`,`dorm`,`corY`,`pipe`,`well`,`corYs`,`corS`,`hall`,`corXe`,`corX`,`corE`,`ST`,`stairs2`,`uN`,`cell`],"stairs-":[`stairs`,`corN`,`dorm`,`corY`,`pipe`,`well`,`corYs`,`corS`,`hall`,`corXe`,`corX`,`corE`,`ST`,`stairsB`,`bN`,`cell`],"stairs2+":[`stairs2`,`uN`,`aud`,`uE`,`uW`,`ST`],"stairs2-":[`stairs2`,`uN`,`aud`,`uE`,`uW`,`ST`,`stairs`,`corN`],"stairsB+":[`stairsB`,`bN`,`shel`,`ST`,`stairs`,`corN`],"stairsB-":[`stairsB`,`bN`,`shel`,`ST`]},E6=(e=0,t=0,n=0)=>new R(e,t,n),eb=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),tb=(e,t,n)=>Math.max(t,Math.min(n,e)),nb=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),rb=(e,t,n)=>e+(t-e)*n,ib=e=>Math.atan2(Math.sin(e),Math.cos(e)),Z=(e,t,n)=>{let r=tb((n-e)/(t-e),0,1);return r*r*(3-2*r)},ab=(e,t)=>yy[G(e)]+n2(e,t),ob=Ty,sb=(e,t,n,r=new R)=>r.set(ob(e),ab(e,n)+t,n),cb={x:0,z:0},lb=[1,2,0],ub=(e,t)=>t<9&&ob(e)>17&&ob(e)<22.6,Q=(e,t,n)=>{let r=sb(e,t,n),i=G(cb.x),a=G(e);return r.sx=e,r.sz=n,i!==a&&!(ub(e,n)&&ub(cb.x,cb.z))&&(r.y+=(lb[a]-lb[i])*5),r},db=class{constructor(e,t){let n=s0(e).geo.doll,r=this.m=new wo(n,u0({map:t.doll,nr:t.doll_n,side:2,rough:.62,spec:.75,vertexColors:!0,name:`doll`}));r.castShadow=r.receiveShadow=!0,r.morphTargetInfluences=[0,0,0,0,0],r.frustumCulled=!1,r.visible=!1,r.rotation.order=`YXZ`,this.pose=0,this.k=0,this.reset()}reset(){let e=X.doll;this.p={x:e.x,z:e.z,yaw:e.yaw||0},this.set(0),this.un=0,this.hold=0,this.place()}set(e){this.pose=e;for(let t=0;t<5;t++)this.m.morphTargetInfluences[t]=+(t===e-1)}get home(){let e=X.doll;return Math.hypot(this.p.x-e.x,this.p.z-e.z)<.1}place(){let e=this.p;sb(e.x,0,e.z,this.m.position),this.home?this.m.position.y+=.075:e2(e.x,e.z)&&(this.m.position.y+=r2(e.x,e.z)-n2(e.x,e.z)),this.m.rotation.y=e.yaw}tick(e,t,n,r){if(!t)return;if(t.st===2){this.pose!==5&&(!n||this.fall)&&(this.set(5),this.fall=0,this.p={x:t.x,z:t.z,yaw:t.yaw},this.place());return}if(n){this.un=0;return}let i=Math.hypot(this.p.x-t.x,this.p.z-t.z),a=Math.abs(ib(this.p.yaw-t.yaw));if(t.st===0)(this.pose||i>.05)&&this.reset();else if(!(i<.02&&a<.05&&this.pose!==5)){if(this.un+=i,this.p={x:t.x,z:t.z,yaw:t.yaw+eb(-.1,.1)},this.un>.5||this.pose===5||this.pose===0){this.un=0;let e=r<2.6?[2,4,4]:r<6?[2,1,3]:[1,1,3,2],t;do t=e[Math.random()*e.length|0];while(t===this.pose&&e.some(e=>e!==t));this.set(t)}this.place()}}},fb=(e=0,t=0,n=0)=>new R(e,t,n),pb=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),mb=(e,t,n)=>Math.max(t,Math.min(n,e)),hb=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),gb=(e,t,n)=>e+(t-e)*n,_b={A:`一年甲班`,B:`一年乙班`,C:`一年丙班`,D:`一年丁班`,M:`一年丁班`},vb={A:`甲班`,B:`乙班`,C:`丙班`,D:`丁班`,M:`丁班`},yb=e=>yy[G(e)],bb=`"NP Hand","Kaiti TC","BiauKai","DFKai-SB",cursive`,xb=class{constructor(e,t,n){this.opt=n;let r=this.r=new c1({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});r.outputColorSpace=A,r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.type=1,r.info.autoReset=!1,this.post=new ny(r),this.A=t;let i=t.tex;for(let e in i)/^(light|lamp)\d/.test(e)||(i[e].anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy()));i.probe.flipY=!1,i.probe.needsUpdate=!0,c0.uProbe.value=i.probe,c0.uProbeBox.value.set(0,0,1/36,1/30),c0.uAmb.value=.013,this.flash=0,this.lampV=0,this.stat=1,this.statT=1,this.gh={k:0,f:1};let a=this.scene=new rr;a.background=new er(197636),a.fog=new nr(329221,.04);let o=this.W=d0(t.f0,i);a.add(o.group),this.cam=new id(70,1,.045,90),this.cam.rotation.order=`YXZ`,a.add(this.cam),this.g=p0(t.ghost,i),this.g.group.scale.setScalar(1.06),a.add(this.g.group),this.anim=new dv(this.g),this.g.group.visible=!1,this.t=0,this.mkKid=pv(t.kids,i),this.kids={},this.setKid(n.who),this.lay=0,this.up=[1,0,0],this.lights(),this.doors(),this.furn(),this.items(),this.boards(),this.weather(),this.extras(),this.more(),this.notes(),this.puffs(),this.reg(),this.scale=1,this.ft=16,this.resize(),l1.on(()=>this.resize())}lights(){let e=this.scene,t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=n.createRadialGradient(128,128,0,128,128,128);[[0,1],[.14,.97],[.3,.72],[.42,.54],[.5,.42],[.58,.25],[.72,.15],[.88,.07],[1,0]].forEach(([e,t])=>r.addColorStop(e,`rgb(${t*255},${t*250},${t*238})`)),n.fillStyle=r,n.fillRect(0,0,256,256),n.filter=`blur(5px)`,n.globalAlpha=.07;for(let e=0;e<40;e++)n.fillStyle=e%3?`#000`:`#fff`,n.beginPath(),n.arc(pb(256),pb(256),pb(6,26),0,7),n.fill();n.filter=`none`;let i=new wc(t);i.colorSpace=k;let a=this.spot=new od(0xfff0d9,0,30,.74,.35,1.35);a.map=i,a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=.1,a.shadow.camera.far=20,a.shadow.bias=-52e-5,a.shadow.normalBias=.055,a.shadow.radius=2.4,e.add(a,a.target),this.bounce=new cd(0xffe2bd,0,7,1.6),this.sl=new cd(0xffe9d0,0,3.2,1.5),e.add(this.bounce,this.sl),this.lit=0,this.expo=4,this.dirS=fb(0,0,-1),this.flick=1;let o=this.hand=new bn,s=this.W.make(`it_torch`,!1),c=this.W.make(`it_hand`,!1);o.add(s,c),o.traverse(e=>{if(e.isMesh){let t=e.material;e.material=u0({map:t.map,nr:t.normalMap,vertexColors:!0,ao:!0,rough:t.roughness,knee:.1,name:`hand`})}}),this.cam.add(o),o.scale.setScalar(1),this.handOff=0,o.traverse(e=>{e.frustumCulled=!1}),this.lens=new wo(new nl(.026,18).rotateY(Math.PI),new ao({color:0xfff4dc})),this.lens.position.z=-.1505,o.add(this.lens)}doors(){this.dm=f2.map(e=>{let t=this.W.make({steel:`dyn_dsteel`,bars:`dyn_dbar`,gate2:`dyn_gate2`,shutter:`dyn_shutter`}[e.look]||`dyn_dwood`),n=100*e.f,r=e.axis===`x`,i=(e.a+e.b)/2-(r?n:0),a=e.at-(r?0:n),o=e.side*.152,s=yy[e.f];this.scene.add(t);let c={m:t,d:e,c:i,at:a,X:r,v:0,vel:0};return e.look===`gate2`?(t.position.set(e.a-n+.015,s,a),c.set=(e,n)=>{t.rotation.y=-e*1.52,t.position.z=a+n*.4}):e.look===`shutter`?(t.position.set(i,s+2.62,a),c.set=(e,n)=>{this.roll(t,e*2.54),t.position.z=a+n*.3}):(r?t.position.set(i,s,a+o):t.position.set(a+o,s,i),r||(t.rotation.y=Math.PI/2),c.set=(n,s)=>{let c=i+e.dir*e.sl*n;r?(t.position.x=c,t.position.z=a+o+s):(t.position.z=c,t.position.x=a+o+s),t.rotation.x=r?s*.25:0}),c})}roll(e,t){for(let n of e.children){let e=n.geometry,r=e.attributes.position,i=e.userData.y0||=Float32Array.from({length:r.count},(e,t)=>r.getY(t));for(let e=0;e<r.count;e++)r.setY(e,Math.min(-.005,i[e]+t));r.needsUpdate=!0}}mode1(e){let t=e?X.fuse1:X.fuse,n=t.rot*Math.PI/2;this.one=e,this.fg.position.set(ob(t.x),yb(t.x),t.z),this.fg.rotation.y=n;for(let e of this.dy)(e.o===this.lever||this.fuseM.includes(e.o))&&(e.x=ob(t.x)+Math.sin(n)*.3,e.z=t.z+Math.cos(n)*.3,e.rm=c2(t.fx,t.fz));for(let t of this.m1||[])t.userData.on=e,t.visible=!1;this.cd=0}addMini(e){this.W.add(e);let t=X.fuse1,n=X.pile;this.m1=[[`dyn_pile`,n.x,n.z,0,`stairs`,26],[`dyn_fbox`,t.x+.13,t.z,t.rot,`power`,14]].map(([e,t,n,r,i,a])=>{let o=this.W.make(e);return o.position.set(t,0,n),o.rotation.y=r*Math.PI/2,o.userData.own=1,o.visible=!1,this.scene.add(o),this.dy.push({o,x:t,z:n,far:a,rm:i}),(this.wq||=[]).push(...o.children),o}),this.mode1(!!this.one)}prop(e){return g2.find(t=>t.id===e)}setKid(e,t=0){e=e===`girl`?`girl`:`boy`,this.kd&&(this.kd.g.group.visible=!1);let n=e+t,r=this.kids[n];r||=this.kids[n]=this.newKid(e,t),this.kd=r;for(let e in r.g.meshes)r.g.meshes[e].visible=!0;return r.a.first=!0,r.by=void 0,r}newKid(e,t){let n=this.mkKid(e,t),r=this.W.make(`it_torch`);this.glowT||=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,246,226,1)`),n.addColorStop(.1,`rgba(255,240,212,.42)`),n.addColorStop(.26,`rgba(255,236,204,.07)`),n.addColorStop(.55,`rgba(255,230,190,.012)`),n.addColorStop(1,`rgba(255,226,180,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new wc(e)})();let i=new Ta(new da({map:this.glowT,blending:2,depthWrite:!1,transparent:!0,fog:!1}));return i.position.z=-.162,i.scale.setScalar(.3),i.material.color.setScalar(.6),r.add(i),n.group.add(r),r.visible=!1,n.group.visible=!1,this.scene.add(n.group),{g:n,a:new ey(n),t:r,glow:i,kind:e,color:t}}kidTorch(e,t){let n=e.t;if(n.visible=e.a.torch>.3,e.glow.visible=!!t,!n.visible)return;let r=e.g.by,i=e.g.group;Cb.set(0,0,0);for(let e of[`f22R`,`f32R`,`f21R`,`f31R`,`f41R`])Cb.add(r[e].getWorldPosition(wb));i.worldToLocal(Cb.multiplyScalar(.2)),n.position.copy(Cb),n.rotation.set(-e.a.ty,e.a.tx+Math.PI,0,`YXZ`)}selfTick(e,t,n){let r=this.kd,i=r.g.group;if(!this.mir.some(e=>e.on)){r.by=void 0;return}let a=t.yaw+Math.PI;r.by===void 0&&(r.by=a,r.a.first=!0);let o=Math.atan2(Math.sin(a-r.by),Math.cos(a-r.by));r.by+=o*(1-Math.exp(-e*(Math.abs(o)>.6?9:4)));let s=-Math.sin(t.yaw),c=-Math.cos(t.yaw),l=t.vx*s+t.vz*c,u=Math.hypot(t.vx,t.vz);sb(t.x,0,t.z,i.position),i.position.x-=s*.05,i.position.z-=c*.05,i.rotation.y=r.by,r.a.update(e,{mode:t.cr>.5?`crouch`:`stand`,speed:Math.abs(l)>u*.4?Math.sign(l)*u:u,yaw:Math.atan2(Math.sin(a-r.by),Math.cos(a-r.by)),pitch:t.pitch,torch:n.light,fear:n.fear||0}),this.kidTorch(r,n.light),r.a.steps.length=0}room(e,t,n,r,i,a){let o=e.rot*Math.PI/2,s=Math.cos(o),c=Math.sin(o),l=g4.filter(t=>t.p!==e.id&&t.y1>a+.02&&Math.abs((t.x0+t.x1)/2-e.x)<(t.x1-t.x0)/2+1.2&&Math.abs((t.z0+t.z1)/2-e.z)<(t.z1-t.z0)/2+1.2);for(let a=i;a>1.2;a-=.03)if(![.45,.75,1].some(i=>[-.012,.032].some(o=>{let u=r*t-r*Math.cos(a)*t*i+r*Math.sin(a)*o,d=n+Math.sin(a)*t*i+Math.cos(a)*o,f=e.x+u*s+d*c,p=e.z-u*c+d*s;return l.some(e=>f>e.x0&&f<e.x1&&p>e.z0&&p<e.z1)})))return a;return 1.2}furn(){let e=this.scene,t=this.W;this.hm={},this.bm={};let n=t=>{let n=new bn;return n.position.set(ob(t.x),yb(t.x),t.z),n.rotation.y=t.rot*Math.PI/2,e.add(n),n},r=(e,n,r,i,a,o,s)=>[-1,1].map(c=>{let l=t.make(n);return l.position.set(c*r,i,a),l.scale.x=-c,e.add(l),{l,s:c,a:this.room(o,r,a,c,s,i)}});for(let e of _2){let i=this.prop(e.prop),a=n(i),o={g:a,v:0,t:0};if(e.kind===`closet`){let e=i.type===`closet`,t=r(a,e?`dyn_leafC`:`dyn_leafL`,e?.4722:.4472,.07,e?.275:.25,i,1.72);o.set=e=>t.forEach(({l:t,s:n,a:r})=>t.rotation.y=n*Sb(e,n)*r)}else if(e.kind===`stall`){let e=t.make(`dyn_dstall`);e.position.set(-.35,.15,.71),a.add(e),o.rest=i.n===2?.04:.55+i.n*.2,o.v=o.t=o.rest,o.set=t=>e.rotation.y=-t*1.5}else if(e.kind===`shower`){let e=t.make(`dyn_curtain`,!1);e.position.set(0,0,.57),a.add(e),o.rest=.55,o.v=o.t=o.rest,o.set=t=>{e.scale.x=1-t*.72,e.position.x=-t*.37}}else o.set=()=>{};o.set(o.v),this.hm[e.id]=o}this.block=t.make(`dyn_block`),this.block.position.set(X.block.x,0,X.block.z),this.block.rotation.y=0,e.add(this.block),this.blockV=0,this.scribC=document.createElement(`canvas`),this.scribC.width=640,this.scribC.height=300,this.scribT=new wc(this.scribC),this.scribT.colorSpace=k,this.scribT.anisotropy=4;let i=u0({map:this.scribT,transparent:!0,rough:.95,name:`scrib`,emissive:0xffffff,emissiveMap:this.scribT,emissiveIntensity:.03});i.depthWrite=!1,i.polygonOffset=!0,i.polygonOffsetFactor=-3,i.polygonOffsetUnits=-3;let a=this.scribM=new wo(new il(1.92,.9),i);a.position.set(X.scrib.x,1.5,X.scrib.z),a.rotation.y=-Math.PI/2,a.renderOrder=2,e.add(a);for(let e of v2){let i=this.prop(e.prop),a=n(i),o={g:a,v:0,t:0,in:new bn};if(e.kind===`tdesk`){let e=t.make(`dyn_drawer`);e.position.set(-.38,.575,.262),a.add(e),e.add(o.in),o.in.position.set(0,-.058,-.1),o.set=t=>e.position.z=.262+t*.27}else if(e.kind===`cab`){let e=r(a,`dyn_leafB`,.447,.07,.205,i,1.8);a.add(o.in),o.in.position.set(0,.507,.05),o.set=t=>e.forEach(({l:e,s:n,a:r})=>e.rotation.y=n*Sb(t,n)*r)}else if(e.kind===`filecab`){let e=t.make(`dyn_fdrawer`);e.position.set(0,.805,.286),a.add(e),e.add(o.in),o.in.position.set(0,-.112,-.13),o.set=t=>e.position.z=.286+t*.34}else if(e.kind===`box`){let e=[1,-1].map(e=>{let n=new bn,r=t.make(`dyn_flap`);return n.position.set(0,.402,e*.2),n.rotation.y=e>0?Math.PI:0,n.add(r),a.add(n),r});a.add(o.in),o.in.position.set(0,.23,0),o.set=t=>e.forEach(e=>e.rotation.x=-t*2)}else{let e=t.make(`dyn_binlid`);e.position.set(0,.517,-.178),a.add(e),a.add(o.in),o.in.position.set(0,.44,0),o.set=t=>e.rotation.x=-t*1.42}o.set(0),this.bm[e.id]=o}}items(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,250,235,1)`),n.addColorStop(.12,`rgba(255,240,210,.7)`),n.addColorStop(.4,`rgba(255,230,190,.12)`),n.addColorStop(1,`rgba(255,230,190,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),t.globalCompositeOperation=`lighter`;for(let[e,n]of[[64,1.6],[1.6,64]])t.fillStyle=`rgba(255,245,220,.5)`,t.fillRect(32-e/2,32-n/2,e,n);this.glT=new wc(e),this.im={};let r=this.scene,i=this.W,a=(e,t,n,a,o=0,s=0)=>{let c=i.make(e);return c.position.set(t,n,a),c.rotation.set(s,o,0),r.add(c),c},o=X,s=this.fg=new bn;r.add(s),this.lever=a(`it_lever`,.27,.98,-.035),this.fuseM=[0,1,2,3].map(e=>{let t=a(`it_fuse`,.27,1.195+e*.13,-.035);return t.scale.setScalar(1.5),t.visible=!1,t}),s.add(this.lever,...this.fuseM),this.chain=a(`it_chain`,18,1.24,29.8),this.chain.scale.setScalar(1.5),this.lockM=a(`it_lock`,18,1.05,29.78,Math.PI),this.lockM.scale.setScalar(1.6),this.kp=a(`it_keypad`,o.keypad.x,o.keypad.y,o.keypad.z,Math.PI),this.kp.scale.setScalar(1.35),this.led=new wo(new il(.12,.035),new ao({color:0})),this.led.position.set(o.keypad.x,o.keypad.y+.088,o.keypad.z-.032),this.led.rotation.y=Math.PI,r.add(this.led),this.gate=[-1,1].map(e=>{let t=i.make(`dyn_gate`);return t.position.set(18+e*1.92,0,29.95),t.rotation.y=e>0?Math.PI:0,r.add(t),{q:t,s:e}})}setItems(e){for(let e in this.im)this.im[e].m.removeFromParent();this.im={};for(let t of e){let e=this.W.make(`it_`+t.kind),n={key:1.5,fuse:1.6,battery:2.4,charm:1.45,clock:1.35,cutter:1,ext:1.15,fuel:1,bkey:1.35,drink:1.25,salt:1.2}[t.kind],r=new Ta(new da({map:this.glT,blending:2,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));if(e.scale.setScalar(n),r.scale.setScalar(.16/n),r.position.y={ext:.3,fuel:.37,drink:.13,salt:.12}[t.kind]??.045,e.add(r),e.rotation.y=pb(6.28),t.box)this.bm[t.box].in.add(e);else if(t.spot){let n=y2.find(e=>e.id===t.spot);sb(n.x,n.y+.002,n.z,e.position),this.scene.add(e)}else t.kind===`bkey`?(sb(X.doll.x+.015,1.195,X.doll.z+.128,e.position),e.rotation.set(1.45,0,-1.15),this.scene.add(e)):t.pos?(sb(t.pos[0],t.pos[1]+(t.kind===`ext`?.28:0),t.pos[2],e.position),t.kind===`ext`&&(e.rotation.y={corW:Math.PI/2,hall:Math.PI/2,uW:Math.PI/2}[t.room]||0),this.scene.add(e)):(e.position.set(X.cutter.x,X.cutter.y+.25,X.cutter.z+.03),e.rotation.set(Math.PI/2,0,0),this.scene.add(e));this.im[t.id]={m:e,sp:r,it:t,ph:pb(6),rm:t.room,px:t.pos?.[0],pz:t.pos?.[2]}}}itemPos(e,t){return this.im[e].m.getWorldPosition(t)}boards(){this.bd={};for(let e of x2){if(e.mirror)continue;let t=document.createElement(`canvas`);t.width=e.white?768:e.w<1.5?640:1024,t.height=e.white?384:e.w<1.5?512:336;let n=new wc(t);n.colorSpace=k,n.anisotropy=4;let r=new wo(new il(e.w,e.h),u0({map:n,rough:e.white?.7:.85,name:`board`}));sb(e.x,e.y,e.z,r.position),r.rotation.y=e.axis===`z`?e.face*Math.PI/2:e.face>0?0:Math.PI,r.receiveShadow=!0,this.scene.add(r),this.bd[e.id]={c:t,t:n,b:e,m:r,x:t.getContext(`2d`)}}}chalk(e,t,n=`rgba(236,238,228,.9)`){let r=this.bd[e],{x:i,c:a}=r,o=a.width,s=a.height,[c,l,u,d]=w6[r.b.white?`white`:`board`];i.globalCompositeOperation=`source-over`,i.globalAlpha=1,i.drawImage(this.A.tex.atlas.image,c,l,u,d,0,0,o,s);let f=document.createElement(`canvas`);f.width=o,f.height=s;let p=f.getContext(`2d`);if(p.fillStyle=p.strokeStyle=n,p.lineCap=`round`,p.textBaseline=`middle`,t(p,o,s),!r.b.white){p.globalCompositeOperation=`destination-out`;for(let e=0;e<5200;e++)p.globalAlpha=pb(.25,.9),p.fillRect(pb(o),pb(s),pb(1,3.2),pb(1,2.2))}i.globalAlpha=.96,i.drawImage(f,0,0),r.t.needsUpdate=!0}setBoards(e,t){let n=(e,t=``)=>`${t} ${e}px ${bb}`,r=e.floors===1;for(let t of[`A`,`B`,`C`,r?`M`:`D`])this.chalk(t,(r,i,a)=>{r.font=n(34),r.textAlign=`left`,r.fillText(`十二月二十二日　星期二`,40,40),r.textAlign=`right`,r.fillText(_b[t],i-40,40),r.textAlign=`center`,r.font=n(60),r.fillText(`今日缺席`,i*.36,a*.55),r.font=n(150),r.fillStyle=t===`C`?`rgba(246,214,120,.95)`:`rgba(240,242,232,.96)`,r.fillText(e.absent[t],i*.6,a*.55),r.font=n(60),r.fillStyle=`rgba(236,238,228,.9)`,r.fillText(`人`,i*.72,a*.56),r.lineWidth=4,r.beginPath(),r.ellipse(i*.6,a*.55,82,84,.1,.3,6.7),r.stroke(),r.font=n(28),r.textAlign=`right`,r.fillText({A:`作業：課文抄三遍`,B:`明天小考`,C:`鐘響不要回頭`,D:`值日生：四十三號`,M:`值日生：四十三號`}[t],i-40,a-34)});r?this.chalk(`memo`,(t,r,i)=>{t.font=n(46),t.textAlign=`center`,t.fillText(`大門密碼＝各班缺席人數`,r/2,72),t.font=n(36),t.fillText(`照巡堂的順序排`,r/2,136),t.font=n(64),t.fillStyle=`rgba(176,28,22,.95)`,t.fillText(e.order.map(e=>vb[e][0]).join(` → `),r/2,236),t.font=n(30),t.fillStyle=`rgba(30,40,70,.85)`,t.fillText(`丁班第九節在音樂教室`,r/2,326)},`rgba(26,40,84,.92)`):this.chalk(`M`,(e,t,r)=>{e.lineWidth=2,e.globalAlpha=.55;for(let n=0;n<5;n++)e.beginPath(),e.moveTo(50,46+n*13),e.lineTo(t-50,46+n*13),e.stroke();e.globalAlpha=1;for(let[t,n]of[2,0,1,4,2,0,1,4].entries()){let r=180+t*96,i=98-n*13;e.beginPath(),e.ellipse(r,i,10,7,-.3,0,7),e.fill(),e.fillRect(r+8,i-44,2.4,44)}e.textAlign=`center`,e.font=n(66),e.fillText(`放學鐘響，校門才會開`,t/2,r*.6),e.font=n(40),e.fillStyle=`rgba(246,214,120,.95)`,e.fillText(`鐘在二樓教務處`,t/2,r*.84)}),r||this.chalk(`memo`,(e,t,r)=>{e.font=n(46),e.textAlign=`center`,e.fillText(`大門密碼＝各班缺席人數`,t/2,78),e.font=n(42),e.fillText(`四個班，照巡堂的順序排`,t/2,158),e.font=n(40),e.fillStyle=`rgba(176,28,22,.95)`,e.fillText(`順序寫在二樓教務處`,t/2,238),e.font=n(30),e.fillStyle=`rgba(30,40,70,.85)`,e.fillText(`甲乙丙在一樓，丁班搬到二樓了`,t/2,316)},`rgba(26,40,84,.92)`),this.chalk(`order`,(t,r,i)=>{t.font=n(44),t.textAlign=`center`,t.fillText(`第九節巡堂順序`,r/2,78),t.font=n(84),t.fillStyle=`rgba(176,28,22,.95)`,t.fillText(e.order.map(e=>vb[e][0]).join(` → `),r/2,206),t.font=n(32),t.fillStyle=`rgba(30,40,70,.85)`,t.fillText(`放學鐘敲了就不能停`,r/2,316)},`rgba(26,40,84,.92)`),this.chalk(`bio`,(e,t,r)=>{e.font=n(52),e.textAlign=`left`,e.fillText(`看著它，它就不會動`,60,96),e.font=n(40),e.fillText(`鑰匙放在它的肚子裡`,60,176),e.font=n(40),e.fillStyle=`rgba(246,214,120,.95)`,e.fillText(`拿的時候不要轉頭`,60,256),e.strokeStyle=`rgba(236,238,228,.9)`,e.lineWidth=5;let i=t*.82;e.beginPath(),e.arc(i,78,30,0,7),e.stroke();for(let[t,n,r,a]of[[i,108,i,206],[i,130,i-52,176],[i,130,i+54,96],[i,206,i-34,288],[i,206,i+40,284]])e.beginPath(),e.moveTo(t,n),e.lineTo(r,a),e.stroke()}),this.chalk(`art`,(e,t,r)=>{e.textAlign=`center`,e.font=n(104),e.fillText(`鹽`,t*.5,r*.34),e.font=n(64),e.fillText(`撒在地上`,t*.5,r*.62),e.fillText(`牠們過不來`,t*.5,r*.84)}),this.chalk(`lab`,(e,t,r)=>{e.font=n(50),e.textAlign=`left`,e.fillText(`人眼在黑暗中`,60,90),e.fillText(`只看得到會動的東西`,60,160),e.font=n(74),e.fillText(`她也是`,60,256),e.lineWidth=5,e.beginPath(),e.ellipse(t*.78,r*.5,120,62,0,0,7),e.stroke(),e.beginPath(),e.arc(t*.78,r*.5,20,0,7),e.fill()})}weather(){let e=this.scene,t=this.wu={t:c0.uTime,f:{value:0},m:{value:1}},n=new wo(new al(70,24,14),new ml({side:1,depthWrite:!1,fog:!1,uniforms:t,vertexShader:`varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 p; uniform float t,f; float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5); } float n(vec2 q){ vec2 i=floor(q),u=fract(q); u=u*u*(3.-2.*u); return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+1.),u.x),u.y); } void main(){ vec3 d=normalize(p); vec2 q=d.xz/(.28+max(d.y,.02))*1.6+t*.02; float c=n(q)*.5+n(q*2.1)*.3+n(q*4.3)*.2; vec3 k=mix(vec3(.010,.016,.026),vec3(.036,.050,.072),smoothstep(.3,.85,c)); k*=.55+.45*smoothstep(-.05,.5,d.y); float z=smoothstep(.90,.975,d.y); if(z>0.){ vec2 e=q*9.+vec2(t*.05,0.); float b=n(e)*.5+n(e*2.1+3.)*.3+n(e*4.7)*.2; k=mix(k,mix(vec3(.018,.026,.042),vec3(.120,.155,.215),smoothstep(.28,.78,b)),z); } k+=vec3(.55,.68,.95)*f*(.25+c*c*1.6); gl_FragColor=vec4(k,1.); }`}));n.position.set(18,0,15),e.add(n),this.sky=n;let r=new Float32Array(3120),i=new Float32Array(1040);for(let e=0;e<520;e++){let t=e>46,n=t?pb(11,25):pb(17.3,18.7),a=t?pb(30.4,42):pb(14.3,15.7),o=pb(7);r.set([n,o,a,n,o,a],e*6),i.set([0,1],e*2)}let a=new ea;a.setAttribute(`position`,new ui(r,3)),a.setAttribute(`e`,new ui(i,1));let o=this.rain=new hc(a,new ml({transparent:!0,depthWrite:!1,blending:2,uniforms:t,vertexShader:`attribute float e; uniform float t; varying float a; void main(){ vec3 p=position; float s=10.+fract(p.x*7.3)*4.; p.y=mod(p.y-t*s,7.); p.y+=e*(.30+.25*fract(p.z*5.1)); p.x+=e*.03; vec4 v=modelViewMatrix*vec4(p,1.); a=e*smoothstep(24.,5.,-v.z)*smoothstep(1.2,5.,-v.z); gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform float f; varying float a; void main(){ gl_FragColor=vec4(vec3(.42,.52,.66)*(.085+f*.85)*a,1.); }`}));o.frustumCulled=!1,e.add(o);let s=new Float32Array(720);for(let e=0;e<720;e++)s[e]=pb(1);let c=new ea;c.setAttribute(`position`,new ui(s,3)),this.du={t:c0.uTime,c:{value:fb()},d:{value:fb()},o:{value:fb()},k:{value:0},s:{value:1}};let l=new xc(c,new ml({transparent:!0,depthWrite:!1,blending:2,uniforms:this.du,vertexShader:`uniform float t,k,s; uniform vec3 c,d,o; varying float a; void main(){ vec3 p=position*7.; p+=vec3(sin(t*.13+position.y*40.)*.5,-t*.035,cos(t*.11+position.x*40.)*.5); p=mod(p-c+3.5,7.)-3.5+c; vec3 q=p-o; float z=dot(q,d); float r=length(q-d*z); a=k*smoothstep(.62*z,.10*z,r)*smoothstep(.25,.7,z)*smoothstep(4.6,1.6,z)*(.35+.65*fract(position.z*91.)); vec4 v=modelViewMatrix*vec4(p,1.); gl_PointSize=s*(1.2+fract(position.x*57.)*2.4)/max(.4,-v.z)*3.; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying float a; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.93,.80)*a*.55*smoothstep(.5,.05,r),1.); }`}));l.frustumCulled=!1,e.add(l)}extras(){let e=this.scene,t=this.W;this.man=t.make(`it_man`),this.man.position.set(30.42,0,.62),this.man.rotation.y=-Math.PI/2+.3,e.add(this.man),this.fans=[];for(let[n,r]of[[2.6,3.5],[6.6,3.5],[11.6,3.5],[15.6,3.5],[29.4,26.5],[33.4,26.5],[111.6,3.5],[115.6,3.5]]){let i=t.make(`dyn_fan`,!1);sb(n,2.56,r,i.position),e.add(i),this.fans.push(i),i.userData.sx=n}let n=t.make(`it_stuB`).children[0],r=t.make(`it_stuH`).children[0];this.stB=new Cs(n.geometry,n.material,20),this.stH=new Cs(r.geometry,r.material,20);for(let t of[this.stB,this.stH])t.visible=!1,t.frustumCulled=!1,t.castShadow=!1,e.add(t);let i=t.make(`dyn_tube`).children[0].geometry,a=new ao({color:0xffffff}),o=new _t;this.tubes=[0,1,2].map(n=>{let r=t.meta.lamps.filter(e=>e.on&&(e.y>3.3?1:e.y<0?2:0)===n),s=new Cs(i,a,Math.max(1,r.length));return s.count=r.length,r.forEach((e,t)=>{o.makeRotationY(e.ax===`x`?0:Math.PI/2).setPosition(e.x,e.y-.005,e.z),s.setMatrixAt(t,o),s.setColorAt(t,new er(0,0,0))}),s.frustumCulled=!1,e.add(s),{T:s,l:r.map(()=>({v:0,n:pb(5),f:1}))}}),this.eyes=[];let s=new ao({color:328450}),c=new nl(.0085,10).rotateY(-Math.PI/2);for(let t=0;t<4;t++)for(let n of[.356,.539]){let r=new wo(c,s);r.position.set(35.889,2.6012,11.6+t*2.1+(n-.5)*.5),r.userData.p=r.position.clone(),e.add(r),this.eyes.push(r)}let l=matchMedia(`(pointer:coarse)`).matches?512:768;this.mir=[];for(let[t,n,r,i,a,o,s]of[[14.725,1.05,26.2,1.32,1.82,Math.PI/2,`hall`],[2.3,1.6,14.883,2.3,.9,Math.PI,`toilet`],[2.3,4.9,13.883,2.3,.9,Math.PI,`wc2`]]){let c=new a0(new il(i,a),{textureWidth:l,textureHeight:Math.round(l*Math.min(1.4,a/i)),color:9081743,clipBias:.003});c.position.set(t,n,r),c.rotation.y=o,e.add(c);let u=c.onBeforeRender,d={m:c,room:s,x:t,z:r,w:i,h:a,y:n,nx:Math.sin(o),nz:Math.cos(o),ghost:!1,on:!1,lp:fb(),li:0};c.onBeforeRender=(...e)=>{if(!d.on)return;let t=this.g.group,n=t.visible,r=this.hand.visible,i=this.sl,a=this.kd.g.group,o=a.visible;this.hand.visible=!1,a.visible=this.selfOn!==!1;let s=null;d.ghost&&(t.visible=!0,d.li&&(s=[i.intensity,i.position.x,i.position.y,i.position.z],i.intensity=d.li,i.position.copy(d.lp),i.color.setRGB(.7,.84,1),i.updateMatrixWorld())),u.apply(c,e),s&&(i.intensity=s[0],i.position.set(s[1],s[2],s[3]),i.updateMatrixWorld()),t.visible=n,a.visible=o,this.hand.visible=r},c.visible=!1,this.mir.push(d)}}addFloor(e,t){let n=this.A.tex,r=this.wq||=[];for(let t of e===1?[`parquet`,`parquet_n`,`light1`,`lamp1`]:[`light2`,`lamp2`])t[0]===`p`&&(n[t].anisotropy=Math.min(4,this.r.capabilities.getMaxAnisotropy()));let i=this.W.add(t);for(let t of e===1?[`parquet`,`parquet_n`,`light1`,`lamp1`]:[`light2`,`lamp2`])r.push(n[t]);r.push(...i),this.up[e]=1,this.lr=void 0}warm(){let e=this.wq;if(!e||!e.length)return;if(e[0].isTexture){this.r.initTexture(e.shift());return}let t=this.wS||=new rr,n=this.wM||=new ao,r=this.wC||=new ld(-1,1,1,-1,0,1),i=this.wR||=new ht(4,4);for(let r of e.splice(0,4)){let e=new wo(r.geometry,n);e.frustumCulled=!1,t.add(e);let i=r.material,a=this.wK||=new Set;if(i&&!a.has(i)){a.add(i);let e=r.visible;r.visible=!0;try{this.r.compile(r,this.cam,this.scene)}catch{}r.visible=e}}let a=this.r.getRenderTarget();this.r.setRenderTarget(i),this.r.render(t,r),this.r.setRenderTarget(a),t.clear(),e.length||(i.dispose(),this.wR=null)}more(){let t=this.scene,n=this.W,r=X,i=e=>(e.userData.own=1,e),a=(e,r,i,a,o=1)=>{let s=n.make(e);return sb(r,i,a,s.position),s.scale.setScalar(o),t.add(s),s};this.mo=[],this.sway={value:[new pt,new pt]};let o=n.make(`dyn_sheet`).children.map(e=>[e.geometry,u0({map:e.material.map,vertexColors:!0,ao:!0,rough:.95,sway:this.sway,name:`sheet`})]);for(let e of f4){let n=new bn;for(let[e,t]of o){let r=new wo(e,t);r.castShadow=r.receiveShadow=!0,n.add(r)}sb(e.x,0,e.z,n.position),t.add(n),this.mo.push([n,e.x,e.z,16])}{let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`),i=r.createImageData(128,128),a=(e,t)=>{let n=0;for(let[r,i,a,o]of[[1,2,.3,1],[3,-1,1.7,.8],[-2,3,4.1,.7],[5,3,2.2,.4],[4,-5,.9,.4],[-7,2,3.3,.25]])n+=Math.sin((r*e+i*t)*6.2832+a)*o;return n};for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=t/128,r=e/128,o=1/128,s=(a(n+o,r)-a(n-o,r))*.55,c=(a(n,r+o)-a(n,r-o))*.55,l=(e*128+t)*4;i.data[l]=128+s*127,i.data[l+1]=128+c*127,i.data[l+2]=255,i.data[l+3]=255}r.putImageData(i,0,0);let o=this.wn=new wc(n);o.wrapS=o.wrapT=e,o.colorSpace=``;let s=this.wm=u0({map:null,nr:o,color:724749,rough:.09,spec:2.2,transparent:!0,opacity:.8,normalScale:.35,name:`water`});s.depthWrite=!1,s.map=this.white||=(()=>{let e=document.createElement(`canvas`);e.width=e.height=4;let t=e.getContext(`2d`);return t.fillStyle=`#fff`,t.fillRect(0,0,4,4),new wc(e)})();for(let e of l2){let n=e.x1-e.x0,r=e.z1-e.z0,i=new il(n,r).rotateX(-Math.PI/2),a=i.attributes.uv;for(let e=0;e<4;e++)a.setXY(e,a.getX(e)*n/1.7,a.getY(e)*r/1.7);let o=new wo(i,s);sb((e.x0+e.x1)/2,.075,(e.z0+e.z1)/2,o.position),o.receiveShadow=!0,o.renderOrder=2,o.userData.r=e,t.add(o),(this.wa||=[]).push(o)}}{let e=document.createElement(`canvas`);e.width=e.height=128;let n=e.getContext(`2d`);for(let[e,t,r]of[[52,.55,5],[38,.35,4],[22,.2,3]])n.strokeStyle=`rgba(210,225,230,${t})`,n.lineWidth=r,n.filter=`blur(2px)`,n.beginPath(),n.arc(64,64,e,0,7),n.stroke();let r=new wc(e),i=new il(1,1).rotateX(-Math.PI/2);this.rp=Array.from({length:10},()=>{let e=new wo(i,new ao({map:r,transparent:!0,depthWrite:!1,blending:2,opacity:0,fog:!1}));return e.visible=!1,e.renderOrder=4,t.add(e),{m:e,t:9}}),this.rpi=0}this.sa=Array.from({length:8},()=>{let e=n.make(`it_pile`,!1);return e.visible=!1,t.add(e),e}),this.ch2=[[`SB`,19.6,4.665],[`BX1`,214.36,3.455]].map(([e,t,n])=>{let r=i(a(`it_chain`,t,1.24,n,1.05)),o=i(a(`it_lock`,t+.01,1.07,n+.035,1.5));return r.rotation.x=-.12,this.mo.push([r,t,n+.4,14],[o,t,n+.4,14]),{a:r,b:o,k:f2.findIndex(t=>t.id===e)}});{let e=new bn,r=g2.find(e=>e.type===`bellbox`);sb(r.x,0,r.z,e.position),e.rotation.y=r.rot*Math.PI/2,this.bsw=n.make(`dyn_bellsw`),this.bsw.position.set(-.087,1.072,.083),this.bsk=n.make(`it_bkey`),this.bsk.position.set(.171,1.104,.15),this.bsk.rotation.set(0,Math.PI/2,Math.PI/2,`YXZ`),this.bsk.scale.setScalar(.8),e.add(this.bsw,this.bsk),t.add(e),this.mo.push([e,r.x+.3,r.z,14]),this.bsr=0}{let e=i(new bn),n=new wo(new il(.74,.74).rotateX(-Math.PI/2),new ao({color:65793})),a=new wo(new tl(.74,.02,.74),this.hatM=u0({map:this.A.tex.metal,nr:this.A.tex.metal_n,color:7039844,name:`hatch`}));n.position.y=.046,a.position.set(.78,.035,.12),a.rotation.set(0,.22,.02),a.castShadow=a.receiveShadow=!0,e.add(n,a);for(let t of[-1,1]){let n=new wo(new rl(.018,.018,.1,7),this.hatM);n.position.set(t*.21,.06,.24),e.add(n)}sb(r.ladder.x,0,r.ladder.z,e.position),t.add(e),this.hat=e,this.mo.push([e,r.ladder.x,r.ladder.z,12])}{let e=this.can=n.make(`it_fuel`,!1);e.traverse(e=>{if(e.isMesh){let t=e.material;e.material=u0({map:t.map,nr:t.normalMap,vertexColors:!0,ao:!0,rough:t.roughness,knee:.1,name:`hand`}),e.frustumCulled=!1}}),e.visible=!1,e.rotation.set(.1,.55,.05),this.cam.add(e),this.canV=0}this.spl=0}setDoll(e){let t=this.A.tex;t.doll.anisotropy=4,this.doll=new db(e,t),this.scene.add(this.doll.m),(this.wq||=[]).push(t.doll,t.doll_n,this.doll.m);try{this.doll.m.visible=!0,this.r.compile(this.doll.m,this.cam,this.scene)}catch{}this.doll.m.visible=!1}bolt(e){this.bt=e?[[0,1.6],[.3,1.2],[1,1]]:[[0,3.6],[.07,1.1],[.17,3.1],[.27,1.7],[.85,1]],this.btT=0}ripple(e,t,n=1){let r=this.rp[this.rpi=(this.rpi+1)%this.rp.length];r.t=0,r.k=n,sb(e,.085,t,r.m.position),r.m.visible=!0}moreTick(e,t,n){if(this.bt){for(this.btT+=e;this.bt.length&&this.bt[0][0]<=this.btT;)this.mkT=this.bt.shift()[1];this.bt.length||(this.bt=null)}this.mk=hb(this.mk??1,this.mkT??1,24,e),c0.uMoon.value.setRGB(.24,.34,.56).multiplyScalar(this.mk);{let e=this.W.mats.Pmoon;e&&e.color.setRGB(1.25,1.3,1.4).multiplyScalar(.45+.55*this.mk)}let r=this.t,i=this.vis,a=e=>!i||i.has(e);this.wn.offset.set(r*.011,r*.007);for(let e of this.wa)e.visible=this.lay===2&&!this.shaft&&(e.userData.r.z1<10?a(`pump`):a(`bS`));for(let t of this.rp)if(t.m.visible){if(t.t+=e,t.t>1.5){t.m.visible=!1;continue}t.m.scale.setScalar(.15+t.t*1.25*t.k),t.m.material.opacity=.2*t.k*(1-t.t/1.5)**2*(.25+this.lit)}if(this.rain.visible=this.sky.visible=this.lay===0&&!this.shaft,!t)return;if(this.lay===2){let e=this.cam.position,t=this.gh;this.sway.value[0].set(e.x,yy[2],e.z,1),this.sway.value[1].set(t.x||0,t.y??0,t.z||0,+(t.k>.05))}this.sa.forEach((e,n)=>{let r=t.salts[n];e.visible=!!r&&G(r.x)===this.lay,r&&e.userData.id!==r.id&&(e.userData.id=r.id,sb(r.x,.004,r.z,e.position),e.rotation.y=r.id*1.7)});for(let e of this.ch2){let n=t.doors[e.k].k===5;for(let t of[e.a,e.b])t.userData.on=n,t.visible=n&&!t.userData.far}this.hat.userData.on=!!t.up,this.hat.visible=!!t.up&&!this.hat.userData.far;let o=+(t.bell>0);this.bsr=hb(this.bsr,o,9,e),this.bsw.rotation.z=-this.bsr*1.9,this.bsk.visible=!!t.bk||o>0||t.open,this.canV=hb(this.canV,+!!n.fuel,9,e);let s=this.can;if(s.visible=this.canV>.03,s.visible){let e=n.bob||0,t=Math.min(2.2,this.cam.aspect);s.position.set(-.17-.085*t,-.56-(1-this.canV)*.5+Math.abs(Math.cos(e*.5))*.01,-.62),s.rotation.z=.05+Math.sin(e*.5)*.025}}notes(){let e=document.createElement(`canvas`);e.width=128,e.height=168;let t=e.getContext(`2d`);t.fillStyle=`#cfc7ad`,t.fillRect(0,0,128,168);for(let e=0;e<260;e++)t.fillStyle=`rgba(90,70,40,${pb(.02,.08)})`,t.beginPath(),t.arc(pb(128),pb(168),pb(1,9),0,7),t.fill();t.strokeStyle=`rgba(70,90,120,.35)`,t.lineWidth=1;for(let e=26;e<160;e+=13)t.beginPath(),t.moveTo(8,e),t.lineTo(120,e),t.stroke();t.strokeStyle=`rgba(24,22,30,.8)`,t.lineWidth=1.5;for(let e=24;e<128;e+=13){let n=12,r=pb(60,114);for(t.beginPath();n<r;){let r=pb(4,9);t.moveTo(n,e-pb(1,7)),t.lineTo(n+r,e-pb(0,6)),t.moveTo(n+r*.5,e-8),t.lineTo(n+r*.4,e-1),n+=r+2.5}t.stroke()}let n=new wc(e);n.colorSpace=k;let r=u0({map:n,rough:.9,name:`note`}),i=new il(.17,.225).rotateX(-Math.PI/2);this.nt=ry.map((e,t)=>{let n=new wo(i,r);sb(e[1],e[2]+.006,e[3],n.position),n.rotation.y=Math.sin(t*7.3)*.5,n.receiveShadow=!0,this.scene.add(n);let a=new Ta(new da({map:this.glT,blending:2,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return a.scale.setScalar(.13),a.position.y=.03,n.add(a),{q:n,sp:a,ph:t*1.7}})}puffs(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);for(let e=0;e<46;e++){let e=pb(6.28),n=pb(34),r=64+Math.cos(e)*n,i=64+Math.sin(e)*n,a=pb(12,28),o=t.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,`rgba(255,255,255,.13)`),o.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=o,t.fillRect(0,0,128,128)}let n=new wc(e);this.pf=[];for(let e=0;e<30;e++){let e=new Ta(new da({map:n,transparent:!0,depthWrite:!1,opacity:0,color:3422263,fog:!1}));e.visible=!1,this.scene.add(e),this.pf.push({s:e,t:9,v:fb()})}}puff(e,t,n){let r=Math.hypot(t.x-e.x,t.z-e.z)||1,i=n?(t.x-e.x)/r:-Math.sin(e.yaw),a=n?(t.z-e.z)/r:-Math.cos(e.yaw);this.pf.forEach((t,n)=>{t.t=-n*.022,sb(e.x,1.25,e.z,t.s.position),t.s.position.x+=i*.5,t.s.position.z+=a*.5;let r=pb(2.4,5.2);t.v.set(i*r+pb(-.8,.8),pb(-.2,.7),a*r+pb(-.8,.8)),t.r=pb(6.28)})}puffTick(e){for(let t of this.pf)t.t>2.6?t.s.visible=!1:(t.t+=e,t.t<0||(t.s.visible=!0,t.v.multiplyScalar(Math.exp(-e*2.6)),t.s.position.addScaledVector(t.v,e),t.s.scale.setScalar(.3+t.t*1.05),t.s.material.rotation=t.r+t.t*.3,t.s.material.opacity=.46*Math.min(1,t.t*8)*(1-t.t/2.6)**1.4*(.35+.65*this.stat)))}students(e,t,n){if(this.stB.visible=this.stH.visible=!!n,!n)return;let r=new _t,i=new we,a=new Et,o=fb(1,1,1),s=b2.filter(n=>n.room===e&&Math.hypot(ob(n.x)-t.x,n.z-t.z)>1.05).slice(0,20);s.forEach((e,n)=>{let s=e.yaw+Math.PI;i.setFromEuler(a.set(0,s,0)),r.compose(sb(e.x,0,e.z),i,o),this.stB.setMatrixAt(n,r);let c=fb(0,1.075,.058).applyQuaternion(i).add(sb(e.x,0,e.z));i.setFromEuler(a.set(0,Math.atan2(t.x-c.x,t.z-c.z),(n*7%5-2)*.07)),r.compose(c,i,o),this.stH.setMatrixAt(n,r)}),this.stB.count=this.stH.count=s.length,this.stB.instanceMatrix.needsUpdate=this.stH.instanceMatrix.needsUpdate=!0}resize(){let e=l1.w,t=l1.h,n=Math.min(devicePixelRatio||1,2),r=this.opt.q,i=this.mob=matchMedia(`(pointer:coarse)`).matches,a=r===`low`?.8:r===`high`?Math.min(n,1.75):Math.min(n,i?1.35:1.25);this.maxS=a,this.scale=Math.min(this.scale||a,a),r!==`auto`&&(this.scale=a);let o=e/t;this.cam.aspect=o,this.baseFov=o>1?66:mb(2*Math.atan(Math.tan(.5)/o)*57.3,66,84),this.post.size(e,t,this.scale,r===`low`||i?2:4),this.du&&(this.du.s.value=this.post.H/700);let s=r===`low`?512:1024;this.spot.shadow.mapSize.x!==s&&(this.spot.shadow.mapSize.set(s,s),this.spot.shadow.map?.dispose(),this.spot.shadow.map=null)}adapt(e){this.opt.q!==`auto`||e>200||(this.ft=this.ft*.95+e*.05,this.an=(this.an||0)+1,this.an<90||(this.ft>31&&this.scale<=.56&&(this.shI=4),this.ft>25&&this.scale>.55?(this.scale=Math.max(.55,this.scale-.12),this.an=0,this.post.size(l1.w,l1.h,this.scale,this.post.sm)):this.ft<14.5&&this.scale<this.maxS&&this.an>420&&(this.scale=Math.min(this.maxS,this.scale+.08),this.an=0,this.post.size(l1.w,l1.h,this.scale,this.post.sm)),this.du.s.value=this.post.H/700))}frame(e,t){this.t+=e;let n=this.t,r=this.cam,i=t.state,a=this.lay=t.lay??0,o=100*a,s=r.position.x+o,c=r.position.z,l=r.position.y-ab(s,c);c0.uTime.value=n;let u=this.flash;this.stat=hb(this.stat,this.statT*(t.stat??1),34,e),c0.uStat.value.setScalar(this.stat*(1+u*(this.opt.soft?.7:2.2)));let d=this.gh;if(c0.uGh.value.set(d.x||0,d.z||0,d.k,d.f),c0.uGhY.value=d.y||0,this.wu.f.value=u*(this.opt.soft?.3:1),this.scene.fog.color.setRGB(.0085,.0095,.0085).multiplyScalar(.5+.5*this.stat),this.scene.background.copy(this.scene.fog.color),i){i.doors.forEach((t,r)=>{let i=this.dm[r];if(i.v===t.o&&!i.hit&&i.ok)return;let a=i.d.look===`shutter`?.42:i.d.look===`gate2`?1.1:i.slam?9:2.6;i.v+=mb(t.o-i.v,-e*a,e*a),Math.abs(t.o-i.v)<.001&&(i.slam=0,i.v=t.o),i.hit>.01?i.hit*=Math.exp(-e*7):i.hit=0,i.set(i.v*i.v*(3-2*i.v),i.hit?Math.sin(n*70)*i.hit*.028:0),i.ok=1});for(let t in this.bm){let n=this.bm[t];n.t=i.boxes[t].o,n.v!==n.t&&(n.v+=mb(n.t-n.v,-e*3,e*3),n.set(n.v*n.v*(3-2*n.v)))}for(let t in this.hm){let n=this.hm[t];Math.abs(n.v-n.t)>.001&&(n.v+=mb(n.t-n.v,-e*(n.sp||3.4),e*(n.sp||3.4)),n.set(n.v))}this.fuseM.forEach((e,t)=>{e.userData.own=1,e.userData.on=i.fuses>t,e.visible=i.fuses>t&&!e.userData.far}),this.lever.rotation.x=hb(this.lever.rotation.x,i.power?1.9:0,8,e),this.chain.visible=this.lockM.visible=!!i.chain&&!this.chain.userData.far,this.led.material.color.setHex(i.power?i.lock?n%1<.5?9047818:2753538:1622112:0);let t=i.gate;if(this.blockV!==i.block){this.blockV+=mb((i.block||0)-this.blockV,-e*1.3,e*1.3);let t=this.blockV;this.block.position.x=X.block.x+X.block.dx*t*t*(3-2*t)}this.gate.forEach(({q:e,s:n})=>{e.rotation.y=(n>0?Math.PI:0)+n*t**1.6*1.25})}for(let e in this.im){let t=this.im[e];if(t.it.by){t.m.visible=!1;continue}t.it.fix===`floor`&&(t.px!==t.it.pos[0]||t.pz!==t.it.pos[2])&&(t.px=t.it.pos[0],t.pz=t.it.pos[2],t.rm=c2(t.px,t.pz)||t.it.room,sb(t.px,0,t.pz,t.m.position),t.m.rotation.set(0,pb(6.28),0),this.cd=0);let i=t.it.box?this.bm[t.it.box].v>.3:!t.far;if(t.m.visible=i,i){let e=t.m.getWorldPosition(Cb).distanceTo(r.position),i=Math.max(0,Math.sin(n*1.6+t.ph))**6;t.sp.material.opacity=e<7?i*.8*mb(1.4-e/7,0,1):0,t.sp.material.rotation=n*.3}}for(let e of this.nt){let t=e.q.position.distanceTo(r.position),i=Math.max(0,Math.sin(n*1.3+e.ph))**8;e.q.visible=t<9,e.sp.material.opacity=t<6?i*.6:0}this.puffTick(e);let f=i&&i.power?1:0,p=this.alarm=hb(this.alarm||0,i&&i.bell>0?1:0,3,e),m=.5-.5*Math.cos(n*(this.opt.soft?2.2:4.6)),h=0,g=0;this.tubes.forEach((n,r)=>{if(r!==a&&!this.shaft){n.T.visible=!1;return}n.T.visible=!0;let i=0;n.l.forEach((r,a)=>{r.n-=e,r.n<0&&(r.n=pb()<.3?pb(.03,.16):pb(.6,6),r.f=pb()<.35?pb(0,.5):1),r.v=hb(r.v,f*r.f*(t.dim??1)*gb(1,.12+.88*m,p),28,e),i+=r.v,n.T.setColorAt(a,Eb.setRGB(r.v*gb(2.6,2.4,p),r.v*gb(2.7,.16,p),r.v*gb(2.4,.1,p)))}),(i>.001||n.on)&&(n.T.instanceColor.needsUpdate=!0),n.on=i>.001,h+=i,g+=n.l.length}),g&&(h>.001||this.lampV>.001)&&(this.lampV=h/g),c0.uLamp.value.setRGB(gb(.4,.62,p),gb(.405,.05,p),gb(.335,.032,p)).multiplyScalar(this.lampV*this.lampV*1.15);for(let n of this.fans)n.rotation.y+=e*(.12+f*3.2*(t.dim??1));for(let e of this.eyes){let t=e.userData.p,n=Cb.copy(r.position).sub(t);e.position.set(t.x,t.y+mb(n.y/6,-.6,.5)*.008,t.z+mb(n.z/3,-1,1)*.0105)}let _=Tb.set(0,0,-1).applyQuaternion(r.quaternion);this.dirS.lerp(_,1-Math.exp(-e*13)).normalize(),this.lit=hb(this.lit,+!!t.light,26,e);let v=t.open||(()=>1),y=x6(s,l,c,this.dirS.x,this.dirS.y,this.dirS.z,16,v),b=this.gDist(this.pane(y,s,l));this.expo=hb(this.expo,mb(b,.5,12),7,e);let x=this.flick,S=this.spot;{let t=this.dirS,n=Math.hypot(t.x,t.z)||1,r=-t.z/n,i=t.x/n,a=(e,a)=>x6(s,l-.18,c,r*e+t.x/n*a,0,i*e+t.z/n*a,1.2,v);this.lk=hb(this.lk??1,mb((Math.min(a(1,0),a(.8,.6),a(.45,.89)*.8)-.24)/.5,0,1),9,e)}let C=Math.min(gb(0,.4,this.lk),Math.max(-.05,y-.45));S.position.copy(r.position).add(wb.set(r.aspect<1?.075:gb(.06,.17,this.lk),-.2,-.12).applyQuaternion(r.quaternion)).addScaledVector(this.dirS,C),S.target.position.copy(S.position).addScaledVector(this.dirS,5),S.intensity=this.lit*x*(.42+this.expo**1.36*1.95)*(t.lowbat?.55:1),this.r.shadowMap.autoUpdate=!1,this.fc=(this.fc||0)+1,this.lit>.01&&this.fc%(this.shI||(this.mob?2:1))===0&&(this.r.shadowMap.needsUpdate=!0),this.bounce.position.copy(r.position).addScaledVector(this.dirS,Math.max(.2,b-.55)),this.bounce.intensity=this.lit*x*mb(1.9-b*.13,.4,1.8)*.3,this.rim?(this.bounce.position.copy(this.rim.p),this.bounce.intensity=this.rim.i,this.bounce.color.setRGB(.42,.6,1)):this.rim===null&&(this.bounce.color.set(0xffe2bd),this.rim=void 0),this.du.c.value.copy(r.position),this.du.o.value.copy(S.position),this.du.d.value.copy(this.dirS),this.du.k.value=this.lit*x,this.handOff=hb(this.handOff,t.light&&!t.hidden?0:1,9,e);let w=this.hand;if(w.visible=this.handOff<.97,w.visible){let e=t.bob||0,n=t.sway??1,i=r.aspect<1?.07:.165;w.position.set(i+Math.sin(e*.5)*.006*n+this.dirS.x*0,-.165-this.handOff*.28+Math.abs(Math.cos(e*.5))*.007*n-(r.aspect<1?.05:0),-.4),e8.copy(r.quaternion).invert();let a=wb.copy(this.dirS).applyQuaternion(e8);w.rotation.set(+a.y+.05,+-a.x+.1,0),this.lens.visible=this.lit>.1;let o=gb(.26,1,this.lk??1);(this.hm_||=(()=>{let e=new Set;return w.traverse(t=>t.isMesh&&t!==this.lens&&e.add(t.material)),[...e]})()).forEach(e=>e.color.setScalar(o))}let T=t.room;for(let e of this.mir)e.on=e.m.visible=(T===e.room||e.room===`hall`&&T===`corS`)&&Math.hypot(r.position.x-e.x,r.position.z-e.z)<8.5;this.cull(T),this.cullDyn(e),this.moreTick(e,i,t)}pane(e,t,n){let r=this.cam.position,i=this.dirS,a=e;for(let o of p2){if(o.out||o.f!==this.lay)continue;let s=o.axis===`x`,c=s?i.z:i.x;if(Math.abs(c)<.05)continue;let l=(o.at-(s?r.z:t))/c;if(l<.05||l>Math.min(a,3))continue;let u=s?t+i.x*l:r.z+i.z*l,d=n+i.y*l;u>o.a&&u<o.b&&d>o.y0&&d<o.y1&&(a=l+(e-l)*mb(l/3,.12,1))}return a}gDist(e){if(!this.g.group.visible)return e;let t=this.anim.headWorld,n=this.cam.position,r=t.x-n.x,i=Math.min(0,t.y-.5-n.y)*.3,a=t.z-n.z,o=Math.hypot(r,a);if(o>e+.6||o<.05)return e;let s=(r*this.dirS.x+i*this.dirS.y+a*this.dirS.z)/o;return s>.84?e+(Math.max(.45,o)-e)*mb((s-.84)/.09,0,1):e}aura(e,t,n=1){let r=this.sl,i=this.g.group;if(!e)return;let a=this.anim.headWorld,o=this.cam.position,s=a.distanceTo(o);r.color.setRGB(.62,.78,1),r.position.copy(a).lerp(o,Math.min(.5,.42/Math.max(.5,s))),r.position.y-=.06,r.intensity=hb(r.intensity,i.visible?.17*n*mb(1.5-s/11,0,1):0,n>2?30:6,t),this.g.mats.eyes.emissiveIntensity=mb((s-2.2)/5,0,1)*.55}reg(){this.dy=[];let e=(e,t,n,r=15)=>this.dy.push({o:e,x:ob(t),z:n,far:r,rm:c2(t,n)||`hall`});for(let t of _2)e(this.hm[t.id].g,t.x,t.z,17);for(let t of v2)e(this.bm[t.id].g,t.x,t.z);for(let t of this.fans)e(t,t.userData.sx,t.position.z);for(let t in this.bd){let n=this.bd[t].b;e(this.bd[t].m,n.x+(n.axis===`z`?n.face*.3:0),n.z+(n.axis===`x`?n.face*.3:0),24)}for(let{m:t,d:n,X:r}of this.dm){let i=(n.a+n.b)/2;e(t,r?i:n.at+n.side*.2,r?n.at+(n.look===`shutter`||n.look===`gate2`?.3:n.side*.2):i,30)}e(this.lever,X.fuse.x,X.fuse.z+.3,14);for(let t of this.fuseM)e(t,X.fuse.x,X.fuse.z+.3,14);for(let t of[this.chain,this.lockM,this.kp])e(t,t.position.x,t.position.z-.5,14);e(this.block,this.block.position.x,this.block.position.z,12),e(this.scribM,this.scribM.position.x-.3,this.scribM.position.z,12);for(let t of this.eyes)e(t,t.position.x-.3,t.position.z,9);for(let[t,n,r,i]of this.mo)e(t,n,r,i)}cullDyn(e){if(this.cd=(this.cd||0)-e,this.cd>0)return;this.cd=.2;let t=this.cam.position,n=this.vis;for(let e of this.dy){let r=Math.hypot(e.x-t.x,e.z-t.z)<e.far&&(!n||n.has(e.rm));e.o===this.chain||e.o===this.lockM||e.o.userData.own?(e.o.userData.far=!r,e.o.userData.own&&(e.o.visible=r&&e.o.userData.on!==!1)):e.o.visible=r}for(let e in this.im){let r=this.im[e];if((r.it.spot||r.it.pos)&&!r.it.by){let e=r.m.position;r.far=Math.hypot(e.x-t.x,e.z-t.z)>13||!!n&&!n.has(r.rm)}}}cull(e){if(e===this.lr)return;this.lr=e;let t=T6[e];this.vis=t?new Set(t):null,this.shaft=!!e&&e.startsWith(`stairs`),this.cd=0;for(let e in this.W.rooms){let n=!t||this.vis.has(e);for(let t of this.W.rooms[e])t.visible=n}}scrib(e,t){let n=this.scribC,r=n.getContext(`2d`);r.clearRect(0,0,n.width,n.height),r.textBaseline=`middle`,e.slice(-4).forEach((e,n,i)=>{let a=!t&&n<i.length-1;r.save(),r.translate(30,42+n*70),r.rotate(n%2?.012:-.018),r.font=`${a?40:50}px ${bb}`,r.fillStyle=r.strokeStyle=a?`rgba(168,160,142,.62)`:`rgba(226,218,196,.95)`,r.lineWidth=1.4,r.fillText(e,0,0),r.strokeText(e,0,0),r.restore()}),r.globalCompositeOperation=`destination-out`;for(let e=0;e<2600;e++)r.globalAlpha=pb(.2,.8),r.fillRect(pb(n.width),pb(n.height),pb(1,3),pb(1,2.4));r.globalAlpha=1,r.globalCompositeOperation=`source-over`,this.scribT.needsUpdate=!0}render(){this.warm(),this.r.info.reset(),this.post.u.time.value=this.t%100,this.post.render(this.scene,this.cam,this.opt.q!==`low`)}},Sb=(e,t)=>mb(t>0?e*1.12:e*1.12-.12,0,1),Cb=fb(),wb=fb(),Tb=fb(),Eb=new er,e8=new we,t8={empty:{name:`空校`,ghost:0,saw:.08,chase:[2.2,2.5],patrol:1.15,hear:.75,see:.78,react:1.4,strikes:6,door:[2,2.7],trail:1,check:.35,stun:6.5,far:1.25,cut:0,lurk:0,doll:[0,60],final:150,rk:99,fake:0},easy:{name:`簡單`,saw:.3,chase:[2.35,2.7],patrol:1.25,hear:1,see:1,react:1,strikes:5,door:[1.35,1.9],trail:1.2,check:.5,stun:5,far:1,cut:.25,lurk:.22,doll:[1.6,42],final:90,rk:8,fake:.35},normal:{name:`中等`,saw:.5,chase:[2.45,2.95],patrol:1.35,hear:1.12,see:1.1,react:.82,strikes:4,door:[1.1,1.55],trail:1.6,check:.62,stun:4.2,far:.9,cut:.45,lurk:.35,doll:[2,32],final:78,rk:6.5,fake:.6},hard:{name:`困難`,saw:.7,chase:[2.7,3.3],patrol:1.5,hear:1.25,see:1.2,react:.65,strikes:3,door:[.85,1.25],trail:2.1,check:.75,stun:3.6,far:.8,cut:.65,lurk:.45,doll:[2.4,24],final:68,rk:5,fake:.8}},n8=[,,{v:.08,p:.08,h:.11,r:.06,d:.07,s:2,f:.14},{v:.16,p:.18,h:.26,r:.15,d:.18,s:2,f:.33},{v:.18,p:.22,h:.28,r:.18,d:.21,s:2,f:.39}],r8=3.5,i8=(e,t)=>{if(t<2)return e;let n=n8[t],r=e.strikes>2?1:.2;return{...e,chase:e.chase.map(e=>Math.min(r8,e+n.v*r)),patrol:e.patrol*(1+n.p*r),hear:e.hear*(1+n.h*r),react:e.react*(1-n.r*r),door:e.door.map(e=>e*(1-n.d*r)),strikes:e.strikes+n.s+(e.strikes>2?0:1),far:e.far*(1-n.f*(r+1)/2)}},a8=[2,2,3,3,4],o8=[[0,0],[.55,-.38],[-.05,.62],[.45,.36]],s8={7:[`口頭警告`,`口頭警告`,`警告`,`小過`,`小過`,`大過`,`退學`],6:[`口頭警告`,`警告`,`小過`,`小過`,`大過`,`退學`],5:[`警告`,`小過`,`小過`,`大過`,`退學`],4:[`警告`,`小過`,`大過`,`退學`],3:[`小過`,`大過`,`退學`],2:[`大過`,`退學`]},c8={key:`器材室鑰匙`,cutter:`油壓剪`,fuse:`保險絲`,battery:`電池`,charm:`護身符`,clock:`鬧鐘`,ext:`滅火器`,fuel:`汽油桶`,bkey:`鐘控鑰匙`,drink:`運動飲料`,salt:`鹽米`},l8=[`key`,`fuse`,`cutter`,`fuel`,`bkey`],u8=2.35,d8=3.9,f8=1.05,p8=2.5,m8=6.5;function h8(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var g8=s6,_8=(e,t)=>Ty(e.x)-Ty(t.x),v8=(e,t,n)=>Math.max(t,Math.min(n,e)),y8=e=>Math.atan2(Math.sin(e),Math.cos(e)),b8=Object.fromEntries(f2.map((e,t)=>[e.id,t])),x8=Object.fromEntries(_2.map(e=>[e.id,e])),S8=Object.fromEntries(h2.map(e=>[e.id,e])),C8=X;S8.LD={id:`LD`,p:[C8.ladder.x,C8.ladder.z],q:[C8.ladder.bx,C8.ladder.bz],ladder:1},S8.DR={id:`DR`,p:[C8.drop.x+.95,C8.drop.z],q:[C8.drop.bx,C8.drop.bz],drop:1};var w8=b4.findIndex(e=>e[0]===19.8&&e[1]===5.8),T8=i2.cell,E8=Math.PI,ex=(e,t)=>e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z1,tx=class{constructor({seed:e=1,diff:t=`normal`,floors:n=3,players:r=[{id:`me`,name:`你`}],ghost:i=!0}={}){let a=this.n=r.length;this.co=a>1,this.R=h8(e),this.d=i8(t8[t],a),this.ev=[],this.ghostOn=i&&this.d.ghost!==0;let o=this.mini=n===1,s=this.R,c=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(s()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},l=[`A`,`B`,`C`,o?`M`:`D`],u={};for(let e of l)u[e]=1+Math.floor(s()*9);let d=c([...l]),f=this.s={t:0,seed:e,diff:t,floors:n,phase:`play`,doors:f2.map(e=>({o:e.open||0,k:o&&(e.id===`SB`||e.id===`SU`)?3:e.locked||0})),boxes:{},items:[],absent:u,order:d,code:d.map(e=>u[e]).join(``),fuses:0,need:a8[a],strikes:0,power:0,fuel:+!!o,bk:0,bell:0,up:0,chain:1,lock:1,doll:{st:0,x:C8.doll.x,z:C8.doll.z,yaw:C8.doll.yaw,t:0},salts:[],gate:0,block:0,jam:0,open:0,exit:0,free:0,scrib:[],players:{},anger:0,ghost:{x:9.4,z:15,yaw:Math.PI/2,st:`visit`,v:0,look:null,on:0,m:0,lean:0,peek:null,crawl:0,act:0,scan:0}};for(let e of v2)f.boxes[e.id]={o:0};for(let e of c([`G1`,`G2`,`G3`,`G4`]).slice(0,2))f.doors[b8[e]].o=1;let p=c([...v2.map(e=>({box:e.id,room:e.room})),...y2.map(e=>({spot:e.id,room:e.room}))]),m=new Set,h=new Set([`B`]),g=(e,t,n=!0)=>{let r=p.find(e=>!m.has(e)&&t(e)&&(!n||!h.has(e.room)))||p.find(e=>!m.has(e)&&t(e));m.add(r),n&&h.add(r.room);let i={id:e+f.items.length,kind:e,box:r.box||null,spot:r.spot||null,room:r.room,by:null};return f.items.push(i),i},_=e=>i2[e.room].f,v=e=>e.room!==`storage`&&e.box!==`BCx`&&!_(e),y=e=>t=>_(t)===e&&t.box!==`BCx`;g(`key`,v);for(let e=0;e<f.need;e++)g(`fuse`,o?e=>v(e)&&e.room!==`power`:e%2?y(2):v);if(f.items.push({id:`cutter`,kind:`cutter`,fix:`cutter`,room:`storage`,by:null}),o||f.items.push({id:`fuel`,kind:`fuel`,fix:`fuel`,pos:[C8.fuel.x,0,C8.fuel.z],room:`cage`,by:null},{id:`bkey`,kind:`bkey`,fix:`doll`,pos:[C8.doll.x,1.2,C8.doll.z+.1],room:`bio`,by:null}),m.add(p.find(e=>e.box===`Bt`)),f.items.push({id:`charm0`,kind:`charm`,box:`Bt`,spot:null,room:`B`,by:null}),o){g(`charm`,v,!1),g(`clock`,v,!1),g(`clock`,v,!1);for(let e=0;e<3+a;e++)g(`battery`,v,!1)}else{g(`charm`,y(s()<.5?1:2),!1),g(`clock`,v,!1),g(`clock`,y(s()<.5?1:2),!1);for(let e=0;e<5+a;e++)g(`battery`,y([0,2,1][e%3]),!1);for(let e=0;e<3+ +(a>2);e++)g(`drink`,y([0,2,1][e%3]),!1),g(`salt`,y([0,1,2][e%3]),!1)}if(p4.forEach((e,t)=>o&&G(e[0])||f.items.push({id:`ext`+t,kind:`ext`,fix:`ext`,pos:e.slice(0,3),room:e[3],by:null})),r.forEach((e,t)=>{let n=X.spawn;f.players[e.id]={id:e.id,name:e.name,who:e.who,n:t,x:n.x+o8[t][0],z:n.z+o8[t][1],yaw:n.yaw,pitch:0,cr:0,run:0,mv:0,light:0,bat:1,hide:null,hold:0,breath:1,st:1,alive:1,strikes:0,safe:0,inv:[],still:0,crawl:0,risk:0,out:0,away:0}}),this.d.ghost!==0)for(let e of Object.values(f.players)){let t={id:`amu`+e.n,kind:`charm`,box:null,spot:null,room:`cell`,by:e.id};f.items.push(t),e.inv.push({id:t.id,kind:t.kind})}if(this.g={path:null,pi:0,wait:0,meter:0,seen:null,lost:0,last:null,chaseT:0,doorT:0,bang:0,wp:-1,repath:0,spd:0,calm:0,visited:[],sq:[],hideTgt:null,un:0,vs:0,vt:0,first:1,leerT:0,grab:0},this.nt={},this.open=e=>this.s.doors[e].o,this.doorCost=e=>{let t=this.s.doors[e];return t.k?1/0:t.o?.2:3},this.hint(),this.d.ghost===0)for(let e=0;e<f.need;e++)this.hint()}emit(e,t={}){let n={type:e,...t};this.an&&(n.an=this.an),this.ev.push(n)}drain(){let e=this.ev;return this.ev=[],e}P(){return Object.values(this.s.players).filter(e=>e.alive&&!e.away)}locked(e){return ex(e,T8)&&this.s.doors[b8.Z2].k>0}hint(){let e=this.s,t=e=>i2[e].name,n=e.items.filter(e=>!e.by&&[`key`,`fuse`].includes(e.kind)&&!e.told),r;if(n.length){let e=n[0];e.told=1,r=`${e.kind===`key`?`鑰匙`:`保險絲`}在${t(e.room)}`}else{let t=this.mini?[`她聽得到你跑步`,`門關起來 她要撞`,`黑板上有缺席人數`,`順序寫在辦公室`,`拿滅火器噴她`,`洞她鑽不過去`]:[`她聽得到你跑步`,`門關起來 她要撞`,`汽油在地下室的鐵籠`,`黑板上有缺席人數`,`順序寫在二樓教務處`,`不要讓模型離開視線`,`鹽 她不敢踩`,`洞她鑽不過去`];r=t[e.scrib.filter(e=>t.includes(e)).length%t.length]}e.scrib.push(r),this.emit(`scrib`,{t:r})}input(e,t){let n=this.s.players[e];if(n&&n.alive){if(n.hide){let e=Math.abs(y8((t.yaw??n.yaw)-n.yaw))+Math.abs((t.pitch??n.pitch)-n.pitch);n.still+=e}for(let e of[`yaw`,`pitch`,`light`,`hold`,`cr`,`run`,`mv`,`bat`,`st`])t[e]!==void 0&&(n[e]=t[e]);!n.hide&&t.x!==void 0&&(n.x=t.x,n.z=t.z)}}itemAt(e,t){return this.s.items.find(n=>n[e]===t&&!n.by)}act(e,t){let n=this.s,r=n.players[e];if(t.t===`respawn`&&r)return this.respawn(e);if(!r||!r.alive||n.phase!==`play`)return!1;let i=e=>r.inv.findIndex(t=>t.kind===e),a=r.cr?.4:1,o=t=>{t.by=e,t.box=t.spot=t.fix=null,r.inv.push({id:t.id,kind:t.kind}),this.emit(`take`,{pid:e,kind:t.kind,item:t.id})};switch(t.t){case`door`:{let o=b8[t.id],s=n.doors[o],c=f2[o],l=(c.a+c.b)/2;if(s.k===1){let n=i(`key`);return n<0?(this.emit(`locked`,{id:t.id,pid:e}),this.noise(r.x,r.z,4,e),!1):(r.inv.splice(n,1),s.k=0,this.emit(`unlock`,{id:t.id,pid:e}),!0)}return s.k===5?i(`cutter`)<0?(this.emit(`locked`,{id:t.id,pid:e,cell:5}),this.noise(r.x,r.z,5,e),!1):(s.k=0,s.o=1,n.anger+=.25,this.emit(`cut`,{id:t.id,pid:e}),this.noise(r.x,r.z,13,e),!0):s.k===4?(this.emit(`locked`,{id:t.id,pid:e,cell:4}),this.noise(r.x,r.z,7,e),!1):c.look===`shutter`?!1:s.k===3||s.k===2&&r.z<14.1?(this.emit(`locked`,{id:t.id,pid:e,cell:s.k}),this.noise(r.x,r.z,5,e),!1):(s.k===2&&(s.k=0,this.emit(`unlatch`,{id:t.id,pid:e})),t.o!==void 0&&t.o===s.o||(s.o=+!s.o,this.emit(`door`,{id:t.id,o:s.o,by:e,soft:r.cr}),this.noise(c.axis===`x`?l:c.at,c.axis===`x`?c.at:l,(c.thru?8:6)*a,e)),!0)}case`box`:{let i=n.boxes[t.id];if(i.o)return!1;i.o=1;let o=this.itemAt(`box`,t.id);return this.emit(`box`,{id:t.id,pid:e,item:o?o.id:null}),this.noise(r.x,r.z,3.6*a,e),!0}case`take`:{let a=n.items.find(e=>e.id===t.id);return!a||a.by?!1:a.kind===`ext`&&i(`ext`)>=0?(this.emit(`need`,{pid:e,k:`ext2`}),!1):(o(a),a.kind===`fuel`&&this.noise(r.x,r.z,5,e),a.kind===`bkey`&&(n.anger+=.5,this.d.doll[0]&&(n.doll.st=1,n.doll.t=3.2,this.emit(`dollwake`,{pid:e}))),!0)}case`drop`:return this.drop(r,e);case`hide`:{if(r.hide)return!1;let i=x8[t.id];return!this.P().some(e=>e.hide===t.id)&&(r.hide=t.id,r.x=i.x,r.z=i.z,r.still=0,r.light=0,r.risk=0,this.g.seen===e&&(n.ghost.st===`chase`?this.g.lost<this.d.saw||this.g.omni>0&&this.g.lost<.6:this.g.meter>.6&&this.g.lost<.15)&&(this.g.hideTgt={pid:e,hid:t.id}),this.emit(`hide`,{pid:e,id:t.id,seen:+!!this.g.hideTgt}),!0)}case`unhide`:{if(!r.hide)return!1;let t=x8[r.hide];return r.hide=null,r.x=t.ex,r.z=t.ez,this.emit(`unhide`,{pid:e,id:t.id}),this.noise(r.x,r.z,2.6*a,e),!0}case`block`:return!n.block&&(n.block=1,this.emit(`block`,{pid:e}),this.noise(r.x,r.z,n.jam?12:6,e),n.jam=0,!0);case`ping`:return r.pg>n.t?!1:(r.pg=n.t+2,this.emit(`ping`,{pid:e,k:t.k,w:t.w,x:t.x,y:t.y,z:t.z}),this.noise(r.x,r.z,t.k===`ghost`?7:4.5,e),!0);case`piano`:return this.emit(`piano`,{pid:e}),this.noise(34.5,11.4,14,e),!0;case`crawl`:{let a=S8[t.id];if(!a||r.hide||r.crawl>0||a.block&&!n.block)return!1;if((a.ladder||a.drop)&&i(`fuel`)>=0)return this.emit(`need`,{pid:e,k:`hands`}),!1;let o=Math.hypot(r.x-a.p[0],r.z-a.p[1])<Math.hypot(r.x-a.q[0],r.z-a.q[1])?0:1;if(a.drop&&o)return!1;if(a.ladder&&!o&&!n.up)return this.emit(`need`,{pid:e,k:`hatch`}),!1;a.ladder&&(n.up=1),r.crawl=a.ladder?1.7:1.15,a.drop&&this.noise(a.q[0],a.q[1],15,e),this.emit(`crawl`,{pid:e,id:t.id,from:o,to:o?a.p:a.q}),this.noise(r.x,r.z,2.4,e);let s=this.g;if(s.seen===e&&n.ghost.st===`chase`&&s.lost<.8)s.last={x:(o?a.p:a.q)[0],z:(o?a.p:a.q)[1]},s.know=2.6;else if(n.ghost.st===`visit`&&!s.first&&s.vs===2){let e=a.block?[15.9,10.4]:o?a.p:a.q;n.ghost.lean=0,s.last={x:e[0],z:e[1]},s.linger=3,this.go(`investigate`,e[0],e[1])}return!0}case`fuse`:{let t=i(`fuse`);return t<0||n.fuses>=n.need?(this.emit(`need`,{pid:e,k:`fuse`}),!1):(r.inv.splice(t,1),n.fuses++,n.anger+=.4,this.emit(`fuse`,{pid:e,n:n.fuses}),this.noise(r.x,r.z,6,e),!0)}case`pour`:{let t=i(`fuel`);return t<0||n.fuel?(this.emit(`need`,{pid:e,k:`fuel`}),!1):(r.inv.splice(t,1),n.fuel=1,n.anger+=.3,this.emit(`pour`,{pid:e}),this.noise(r.x,r.z,6,e),!0)}case`lever`:{if(n.fuses<n.need||!n.fuel||n.power)return this.emit(`need`,{pid:e,k:n.fuses<n.need?`fuse`:`fuel`}),!1;n.power=1,n.anger++;let t=n.doors[b8.SU];return t.k=0,t.o=1,this.emit(`power`,{pid:e}),this.noise(r.x,r.z,48,e),!0}case`chain`:return i(`cutter`)<0||!n.chain?(this.emit(`need`,{pid:e,k:`cutter`}),!1):(n.chain=0,n.anger++,this.emit(`chain`,{pid:e}),this.noise(18,29,22,e),!0);case`code`:return n.power?t.v===n.code?(n.lock=0,n.anger++,this.emit(`code`,{pid:e,ok:1}),!0):(this.emit(`code`,{pid:e,ok:0}),this.noise(r.x,r.z,20,e),!1):(this.emit(`need`,{pid:e,k:`power`}),!1);case`gate`:{if(n.open)return!1;let t=this.need_();return t?(this.emit(`need`,{pid:e,k:t}),!1):(r.pull=.25,!0)}case`bell`:{if(n.bell>0||n.open)return!1;let t=n.power?!n.bk&&i(`bkey`)<0?`bkey`:null:`power`;if(t)return this.emit(`need`,{pid:e,k:t}),!1;let a=i(`bkey`);return a>=0&&(r.inv.splice(a,1),n.bk=1),n.bell=this.d.final,n.anger+=n.rung?.3:1.4,n.rung=1,this.g.rush=1.2,this.emit(`bellring`,{pid:e,t:n.bell}),this.rally(r),!0}case`drink`:{let t=i(`drink`);return t<0?!1:(r.inv.splice(t,1),this.emit(`drink`,{pid:e}),!0)}case`salt`:{let t=i(`salt`);return t<0?!1:(r.inv.splice(t,1),n.salts.push({id:this.sn=(this.sn||0)+1,x:r.x-Math.sin(r.yaw)*.55,z:r.z-Math.cos(r.yaw)*.55}),this.emit(`saltset`,{pid:e}),!0)}case`clock`:{let t=i(`clock`);if(t<0)return!1;r.inv.splice(t,1);let a={x:r.x,z:r.z,t:7};return(n.clocks||=[]).push(a),this.emit(`clockset`,{pid:e,x:r.x,z:r.z}),!0}case`battery`:{let t=i(`battery`);return t<0?!1:(r.inv.splice(t,1),r.bat=1,this.emit(`battery`,{pid:e}),!0)}case`ext`:{let t=i(`ext`);if(t<0)return!1;r.inv.splice(t,1);let a=n.ghost,o=g8(a,r),s=Math.abs(y8(Math.atan2(_8(a,r),a.z-r.z)-(r.yaw+Math.PI))),c=a.on&&![`gone`,`catch`,`visit`].includes(a.st)&&o<4.2&&s<.8&&p6(r.x,1.4,r.z,a.x,1.5,a.z,this.open);return this.emit(`ext`,{pid:e,hit:+!!c}),c?this.stun(this.d.stun,`search`,r):this.noise(r.x,r.z,9,e),!0}case`radio`:{if(!n.power||(n.radioT||0)>n.t)return this.emit(`need`,{pid:e,k:n.power?`radio`:`power`}),!1;n.radioT=n.t+75;let t=[[4.5,3.4],[32,15],[26,3.5]].sort((e,t)=>Math.hypot(t[0]-r.x,t[1]-r.z)-Math.hypot(e[0]-r.x,e[1]-r.z))[0];return n.radioP=t,this.emit(`radio`,{pid:e,x:t[0],z:t[1]}),this.lure(t[0],t[1],9),!0}}}stun(e,t,n){let r=this.s.ghost,i=this.g;r.st=`stun`,i.st=0,i.stunT=e,i.then=t,i.meter=0,i.hideTgt=null,i.omni=i.know=0,i.doorT=0,r.act=r.lean=0,r.peek=null,i.last=n?{x:n.x,z:n.z}:i.last}need_(){let e=this.s;return e.chain?`chain`:e.power?e.lock?`code`:this.mini||e.bell>0||e.open?null:`bell`:`power`}okL(e){return!e||!this.mini&&(e===1?!!this.s.power:!this.s.doors[b8.SB].k)}drop(e,t){let n=this.s,r=e.inv.findIndex(e=>e.kind===`fuel`);if(r<0)return!1;let i=n.items.find(t=>t.id===e.inv[r].id),a=C3(e.x-Math.sin(e.yaw)*.4,e.z-Math.cos(e.yaw)*.4);return e.inv.splice(r,1),i.by=null,i.fix=`floor`,i.pos=[+l3(a).toFixed(2),0,+u3(a).toFixed(2)],i.room=c2(i.pos[0],i.pos[2])||i.room,this.emit(`drop`,{pid:t,item:i.id,pos:i.pos}),this.noise(e.x,e.z,7,t),!0}rally(e){let t=this.s.ghost,n=this.g;this.ghostOn&&![`catch`,`visit`].includes(t.st)&&(t.st!==`chase`&&(!t.on||g8(t,e)>26)&&(this.spawnFar(e,11),t.on=1),n.rushT=5,t.st!==`chase`&&(n.last={x:e.x,z:e.z},n.sq=[],t.st=`patrol`,this.go(`investigate`,e.x,e.z),n.linger=.6))}lure(e,t,n=5){let r=this.s.ghost,i=this.g;[`chase`,`catch`,`visit`,`gone`,`stun`,`peek`].includes(r.st)||(i.last={x:e,z:t},i.sq=[],this.go(`investigate`,e,t),i.linger=n)}noise(e,t,n,r){let i=this.s.ghost,a=this.g;if(this.emit(`noise`,{x:e,z:t,r:n,src:r}),!this.ghostOn||[`chase`,`catch`,`visit`,`gone`,`stun`,`peek`].includes(i.st))return;let o=g8(i,{x:e,z:t});if(o>n*this.d.hear*(p6(i.x,1.8,i.z,e,1.2,t,this.open)?1:.68))return;let s=this.s.players[r];if(s&&this.locked(s))return;let c=Math.min(4,o*.13),l=this.R()*6.28;a.last=this.at_(e,e+Math.cos(l)*c,t+Math.sin(l)*c),a.src=r,a.sq=[],a.linger=2.6,i.st!==`investigate`&&this.emit(`heard`,{x:i.x,z:i.z,pid:r}),this.go(`investigate`,a.last.x,a.last.z)}at_(e,t,n){let r=100*G(e);return{x:v8(t,r+1,r+35),z:v8(n,1,29)}}go(e,t,n){let r=this.s.ghost,i=this.g;r.st!==e&&(r.st=e,i.st=0,r.scan=0,e!==`chase`&&(r.crawl=0)),t!==void 0&&(i.path=t6(r.x,r.z,t,n,this.doorCost),i.pi=0,i.tx=t,i.tz=n)}sees(e){let t=this.s.ghost,n=this.g;if(e.safe>0||this.locked(e)||e.hide&&!(n.hideTgt&&n.hideTgt.pid===e.id)||e.crawl>.3)return 0;let r=g8(t,e),i=this.d,a=e.cr?.82:1.55,o=Math.abs(y8(Math.atan2(_8(e,t),e.z-t.z)-t.yaw)),s=t.st===`chase`,c=e.light&&e.bat>0,l=(c?16:e.cr?5.2:9)*i.see*(this.s.power?1.15:1);return s||e.mv||c||(l*=.6),s&&(l=22),r>l||o>(s?2.2:r<2.2?1.9:1.08)||!p6(t.x,1.9,t.z,e.x,a,e.z,this.open)?0:r<2.4?5:v8(1.9-r/l*1.5,.32,2)}watched(e){let t=this.s.ghost;if(!t.on)return!1;let n=g8(t,e);return n>20?!1:(-Math.sin(e.yaw)*_8(t,e)-Math.cos(e.yaw)*(t.z-e.z))/(n||1)>.55&&p6(e.x,1.55,e.z,t.x,1.6,t.z,this.open)}step(e){let t=this.s;if(t.phase===`play`){t.t+=e;for(let n of this.P()){if(n.safe=Math.max(0,n.safe-e),n.crawl=Math.max(0,n.crawl-e),n.pull>0&&t.open&&(n.pull=0),n.pull>0&&!t.open&&(n.pull-=e,t.gate=Math.min(1,t.gate+e/(6.5*(1+.45*(this.n-1)))),this.nt.g=(this.nt.g||0)-e,this.nt.g<=0&&(this.nt.g=1.2,this.noise(18,29,40,n.id)),t.gate>=1)){if(!this.co){t.phase=`won`,this.emit(`won`,{pid:n.id});return}t.open=1,t.exit=Math.max(25,t.bell),t.anger+=1,this.emit(`gateopen`,{pid:n.id})}if(n.light&&(n.bat=Math.max(0,n.bat-e/300)),n.hide)n.breath=v8(n.breath+(n.hold?-e/(t.ghost.st===`peek`&&t.ghost.peek===n.hide?13:10):e/4),0,1),n.hold&&n.breath<=0&&(n.hold=0,this.emit(`gasp`,{pid:n.id}),t.ghost.st===`peek`&&t.ghost.peek===n.hide?n.risk+=.6:this.noise(n.x,n.z,4.5,n.id));else if(n.breath=1,n.mv&&(this.nt[n.id]=(this.nt[n.id]||0)-e,this.nt[n.id]<=0)){this.nt[n.id]=n.run?.34:.55;let e=u2(n.x,n.z)?1.75:1;this.quietNoise(n,(n.cr?1:n.run?10:n.inv.some(e=>e.kind===`fuel`)?5:3.6)*e)}!t.free&&!ex(n,T8)&&(t.free=1)}if(t.gate>0&&t.gate<1&&!this.P().some(e=>e.pull>0)&&(t.gate=Math.max(0,t.gate-e*.06)),t.bell>0&&!t.open&&(t.bell=Math.max(0,t.bell-e),!t.bell)){t.gate=0;for(let e of this.P())e.pull=0;this.emit(`bellend`)}if(!(t.open&&this.leaving(e))){for(let n of t.clocks||[]){let t=n.t;n.t-=e,t>0&&n.t<=0&&(this.emit(`clockring`,{x:n.x,z:n.z}),this.lure(n.x,n.z,7))}t.clocks&&=t.clocks.filter(e=>e.t>-8),this.ghostOn&&(this.ghost(e),this.dollStep(e),this.saltStep(),this.co&&this.fake(e))}}}leaving(e){let t=this.s;for(let e of this.P())e.z>30.15&&e.x<50&&(e.alive=0,e.out=1,e.hide=null,this.emit(`out`,{pid:e.id}));t.exit=Math.max(.001,t.exit-e);let n=Object.values(t.players);if(n.filter(e=>!e.out&&!e.away).length&&t.exit>.01)return!1;t.phase=`won`;let r=n.filter(e=>e.out).map(e=>e.id);return r.length?(this.emit(`won`,{out:r,left:n.filter(e=>!e.out).map(e=>e.id)}),!0):(t.phase=`lost`,this.emit(`lost`,{late:1}),!0)}quietNoise(e,t){let n=this.ev.length;this.noise(e.x,e.z,t,e.id),this.ev[n]&&this.ev[n].type===`noise`&&this.ev.splice(n,1)}spawnFar(e,t=14){let n=this.s.ghost,r=this.P(),i=G(e.x),a=([e,n])=>r.every(r=>g8(r,{x:e,z:n})>t&&!p6(r.x,1.55,r.z,e,1.5,n,this.open)),o=b4.slice(0,x4).filter((e,t)=>S4[t]===i),s=this.R,c=i&&s()<.5?[[21.4,8],[16,8]].filter(a):[];c.length||(c=o.filter(a)),!c.length&&i&&(c=[[21.4,8],[16,8],[26,8]].filter(a));let l=t=>g8(e,{x:t[0],z:t[1]}),u=c.length?c[Math.floor(s()*c.length)]:o.sort((e,t)=>l(t)-l(e))[0];n.x=u[0],n.z=u[1]}vanish(e=6){let t=this.s.ghost,n=this.g;t.st=`gone`,t.on=0,n.back=e,n.meter=0,n.seen=null,n.hideTgt=null,n.path=null,n.omni=n.know=0,t.crawl=t.lean=t.act=0,t.peek=null,this.emit(`vanish`,{x:t.x,z:t.z})}caught(e,t){let n=this.s,r=n.ghost,i=e.inv.findIndex(e=>e.kind===`charm`);if(i>=0){if(e.inv.splice(i,1),e.safe=4,e.hide){let t=x8[e.hide];e.hide=null,e.x=t.ex,e.z=t.ez}this.emit(`charm`,{pid:e.id,x:e.x,z:e.z}),this.stun(1.6,`vanish`);return}let a=Math.abs(y8(Math.atan2(_8(r,e),r.z-e.z)-(e.yaw+Math.PI))),o=e.hide&&x8[e.hide].kind;if(t||=o?o===`under`?`under`:`pull`:a>1.7?`back`:r.crawl?`crawl`:this.R()<.34?`drop`:`front`,this.drop(e,e.id),e.strikes++,n.strikes++,e.alive=0,e.pull=0,r.st=`catch`,this.g.st=0,this.co&&(r.cv=e.id,r.tow=0,e.hide)){let t=x8[e.hide];e.x=t.ex,e.z=t.ez}let s=n.strikes>=this.d.strikes;this.emit(`caught`,{pid:e.id,n:n.strikes,max:this.d.strikes,last:s,hid:e.hide,how:t,x:e.x,z:e.z}),e.hide=null,s&&(n.phase=`lost`,this.emit(`lost`,{pid:e.id}))}respawn(e){let t=this.s,n=t.players[e],r=X.wake;if(t.strikes>=this.d.strikes||n.alive||n.out)return!1;n.alive=1,n.x=r.x+o8[n.n][0],n.z=r.z+o8[n.n][1],n.yaw=r.yaw,n.pitch=0,n.safe=3,n.breath=1,n.cr=0,n.crawl=0,n.risk=0,n.bat=Math.max(n.bat,.5);let i=t.doors[b8.Z2];return i.o=0,i.k=2,this.hint(),this.co?(t.block&&(t.block=0,t.jam=1),t.ghost.cv===e&&(t.ghost.cv=null,t.ghost.tow=0,this.vanish(5))):(t.ghost.x=33,t.ghost.z=8,this.vanish(9)),this.g.calm=1,this.g.un=0,this.g.leerT=t.t+60,this.emit(`respawn`,{pid:e,x:n.x,z:n.z,yaw:n.yaw}),!0}carry(e){let t=this.s,n=t.ghost,r=this.g,i=t.players[n.cv];if(!i)return this.vanish(6);if(r.st<1.5)this.turn(Math.atan2(_8(i,n),i.z-n.z),8,e);else{n.tow||(n.tow=1,r.spd=0,r.path=t6(n.x,n.z,X.visit.x,X.visit.z,this.doorCost),r.pi=0,this.emit(`tow`,{pid:i.id})),this.move(e,1.75);{let e=_8(i,n),t=i.z-n.z,r=Math.min(1,1.3/(Math.hypot(e,t)||1));i.x=n.x+e*r,i.z=n.z+t*r}if(r.st>5.4){let e=n.cv;n.cv=null,n.tow=0,this.emit(`taken`,{pid:e,x:n.x,z:n.z}),this.vanish(8-this.n+this.R()*3)}}}move(e,t){let n=this.s,r=n.ghost,i=this.g,a=r.st===`chase`;if(!i.path||i.pi>=i.path.length)return i.spd=Math.max(0,i.spd-e*6),r.v=i.spd,!0;if(i.doorT>0)return i.doorT-=e,i.bang-=e,r.v=i.spd=0,a&&i.bang<=0&&i.doorT>.15&&(i.bang=.46,this.emit(`bang`,{id:f2[i.door].id})),n.doors[i.door].o&&(i.doorT=0),i.doorT<=0&&(r.act=0,n.doors[i.door].o||(n.doors[i.door].o=1,this.emit(`door`,{id:f2[i.door].id,o:1,by:`ghost`,slam:a}))),!1;let[o,s]=i.path[i.pi],c=_8({x:o},r),l=s-r.z,u=Math.hypot(c,l);if(G(o)===G(r.x))for(let e of[.4,.8]){let t=o3[c3(r.x+c/(u||1)*e,r.z+l/(u||1)*e)];if(t>=0&&!n.doors[t].o)return n.doors[t].k?(i.path=null,!0):(i.door=t,i.doorT=a?this.d.door[+!!f2[t].thru]:.7,i.bang=0,r.act=a?2:1,!1)}i.spd+=v8(t-i.spd,-e*7,e*4.5);let d=i.spd*e;if(u<=d+.02)r.x=o,r.z=s,i.pi++;else{let e=r.x;r.x+=c/u*d,r.z+=l/u*d,b6(r,e)}return u>.02&&(r.yaw+=v8(y8(Math.atan2(c,l)-r.yaw),-e*5.5,e*5.5)),r.v=i.spd,i.pi>=i.path.length}turn(e,t,n){let r=this.s.ghost;return r.yaw+=v8(y8(e-r.yaw),-n*t,n*t),Math.abs(y8(e-r.yaw))}visit(e){let t=this.s,n=t.ghost,r=this.g,i=X.visit;if(r.vs===0){if(t.t<4.2)return;n.on=1,n.x=9.6,n.z=15,n.yaw=Math.PI/2,r.vs=1,this.go(`visit`,i.x,i.z),this.emit(`visit`,{first:r.first})}else if(r.vs===1)this.move(e,r.first?1:rx(this).patrol)&&this.turn(E8,2.4,e)<.12&&(r.vs=2,r.vt=0,n.lean=2,this.emit(`peekcell`,{first:r.first}));else if(r.vs===2){if(n.v=0,this.turn(E8,3,e),r.vt+=e,n.lean===2&&r.vt>1.1&&!this.P().some(e=>this.locked(e))){n.lean=0,r.vs=0,r.first=0,r.leerT=t.t+60,r.linger=3,this.emit(`escaped`,{});let e=C3(13.75,10.55);this.go(`investigate`,l3(e),u3(e));return}n.lean===2&&r.vt>(r.first?4.6:3)&&(n.lean=3,this.emit(`lunge`,{first:r.first})),r.vt>(r.first?6.2:4.6)&&(n.lean=0,r.vs=3,r.vt=0,this.emit(`leave`,{first:r.first}))}else if(r.vs===3&&(r.vt+=e,r.vt>.9)){r.leerT=t.t+75,r.visited=[21,22,23],r.calm=0;let e=r.first;r.first=0,r.vs=0,this.go(`patrol`,...e?[25,15]:[18,11.4]),r.wait=.6,r.un=20}}ghost(e){let t=this.s,n=t.ghost,r=this.g,i=this.d,a=this.P(),o=t.bell>0||t.open;r.st=(r.st||0)+e,n.look=null;let s=(1+t.anger*.018)*(o?1.05:1),c=null,l=1e9;for(let e of a){let t=g8(n,e);t<l&&(l=t,c=e)}if(n.st===`visit`)return this.visit(e);if(n.st===`gone`){r.back-=e,r.back<=0&&c&&(this.spawnFar(c),n.on=1,r.wait=.6,r.path=null,this.go(`patrol`));return}if(n.st===`catch`){n.v=0,this.co&&this.carry(e);return}if(n.st===`stun`){n.v=0,r.st>r.stunT&&(r.then===`vanish`?this.vanish(10):(r.omni=0,this.startSearch(!0)));return}if(n.st===`peek`)return this.peek(e);r.un=c&&this.watched(c)?0:r.un+e;let u=null,d=0;for(let e of a){let t=this.sees(e)*(n.st===`chase`&&e.id===r.seen?1.8:1);t>d&&(d=t,u=e)}if(u&&n.st===`chase`&&u.id!==r.seen&&this.emit(`turn`,{pid:u.id,from:r.seen}),u){let t=n.st===`chase`?9:1.45/i.react;r.meter=Math.min(1,r.meter+d*t*e),r.seen=u.id,r.last={x:u.x,z:u.z,vx:G(r.px??0)===G(u.x)?u.x-(r.px??u.x):0,vz:u.z-(r.pz??u.z)},n.look=u.id,r.lost=0}else r.meter=Math.max(0,r.meter-e*(n.st===`chase`?0:.35)),r.lost+=e;if(u&&(r.px=u.x,r.pz=u.z),n.m=r.meter,r.omni=Math.max(0,(r.omni||0)-e),r.know=Math.max(0,(r.know||0)-e),n.st!==`chase`){for(let o of a)if(o.hide){let a=x8[o.hide],s=Math.hypot(a.ex-n.x,a.ez-n.z);if(s<2.6&&!o.hold&&!(t.t<o.clr)){if(o.risk=(o.risk||0)+e/(2.3*i.react)*(1.25-s/4),o.risk>.3&&!o.warn&&(o.warn=1,this.emit(`sniff`,{pid:o.id})),o.risk>=1){o.risk=0,r.sq=[{hid:o.hide}],r.path=t6(n.x,n.z,a.ex,a.ez,this.doorCost),r.pi=0,r.wait=.1,r.sniffed=1,this.go(`search`),r.path=t6(n.x,n.z,a.ex,a.ez,this.doorCost);return}}else o.risk=Math.max(0,(o.risk||0)-e*.3),o.risk||(o.warn=0)}}if(o&&[`patrol`,`search`,`investigate`].includes(n.st)&&(r.rushT=(r.rushT||0)-e)<=0){let e=a.filter(e=>!this.locked(e));if(e.length){let t=e[Math.floor(this.R()*e.length)];r.rushT=this.d.rk+this.R()*3,r.sq=[],r.last={x:t.x,z:t.z},r.linger=.8,this.go(`investigate`,t.x,t.z)}}if(n.st!==`chase`&&r.meter>=1&&(r.chaseT=0,r.cutT=0,r.cutD=0,this.go(`chase`),r.repath=0,r.spd=0,r.freeze=.95*i.react,r.know=0,n.crawl=t.anger>=3?1:+(t.anger>=1&&this.R()<.5),this.emit(`spotted`,{pid:r.seen,crawl:n.crawl})),n.st===`patrol`&&c&&this.locked(c)&&l<6.5&&t.t>r.leerT&&p6(n.x,1.8,n.z,c.x,1.3,c.z,this.open))r.vs=1,this.go(`visit`,X.visit.x,X.visit.z);else switch(n.st){case`chase`:{r.chaseT+=e;let a=t.players[r.seen];if(!a||!a.alive||a.away){this.emit(`lost_sight`,{pid:r.seen}),this.go(`patrol`),r.path=null;break}if(r.freeze>0){r.freeze-=e,n.v=0,this.turn(Math.atan2(_8(a,n),a.z-n.z),9,e);break}let o=r.lost<.05||r.omni>0,c=r.hideTgt&&x8[r.hideTgt.hid];(r.omni>0||r.know>0)&&!a.hide&&(r.last={x:a.x,z:a.z}),c&&a.hide!==r.hideTgt.hid&&(r.hideTgt=null);let l=c?{x:c.ex,z:c.ez}:(r.lost<i.trail||o||r.know>0)&&!a.hide?{x:a.x,z:a.z}:r.last||a;if(r.lost<.05)r.cutD=0,r.cutT=0;else if(!r.cutD&&r.lost>.3&&!c&&!a.hide){r.cutD=1;let e=this.R()<i.cut&&this.cutoff(a);e&&(r.cutT=5,r.cutP=e,r.repath=0,r.know=0)}if(r.cutT>0&&(r.cutT-=e,l=r.cutP,Math.hypot(n.x-l.x,n.z-l.z)<.5&&(r.cutT=0,r.last={x:a.x,z:a.z},r.lost=Math.min(r.lost,1))),r.repath-=e,r.repath<=0&&!(r.doorT>0)&&(r.repath=.22,r.path=t6(n.x,n.z,l.x,l.z,this.doorCost),r.pi=0,!r.path)){if(this.locked(a)){r.vs=1,r.meter=0,this.emit(`lost_sight`,{pid:a.id}),this.go(`visit`,X.visit.x,X.visit.z);break}r.path=null}let u=Math.min(r8,Math.min(i.chase[1],i.chase[0]+r.chaseT*.05)*s*(n.crawl?1.05:1)),d=this.move(e,u),f=g8(n,a);if(c&&Math.hypot(n.x-c.ex,n.z-c.ez)<.75){this.caught(a);break}if(!a.hide&&f<1&&a.safe<=0&&a.crawl<.4&&p6(n.x,1.2,n.z,a.x,1,a.z,this.open,-1,!0)){if(r.grab+=e,r.grab>.16+(a.lag||0)){r.grab=0,this.caught(a);break}}else r.grab=0;!c&&r.lost>i.trail+.3&&!r.omni&&!r.know&&!(r.cutT>0)&&!(r.doorT>0)&&(d||r.lost>6.5)&&(r.meter=.3,this.emit(`lost_sight`,{pid:a.id}),this.startSearch());break}case`investigate`:{let t=this.move(e,(o?2.4:1.75)*s);r.meter>.25&&(n.v=0),t&&(n.scan=1,r.linger=(r.linger??3)-e,r.linger<=0&&(n.scan=0,this.startSearch(!0)));break}case`search`:if(this.move(e,1.5*s)&&(n.scan=1,r.wait-=e,r.wait<=0)){n.scan=0;let e=r.sq.shift();if(!e){r.path=null,r.calm=1,r.sniffed=0,this.go(`patrol`);break}if(e.hid){let t=x8[e.hid];if(Math.hypot(n.x-t.ex,n.z-t.ez)>1.3){r.path=t6(n.x,n.z,t.ex,t.ez,this.doorCost),r.pi=0,r.wait=.15,r.path&&r.sq.unshift(e);break}n.st=`peek`,r.st=0,n.peek=e.hid,r.pk=0;for(let t of a)t.hide===e.hid&&(t.still=t.risk=0);this.emit(`peek`,{id:e.hid,pid:a.find(t=>t.hide===e.hid)?.id})}else r.path=t6(n.x,n.z,e.x,e.z,this.doorCost),r.pi=0,r.wait=r.sq[0]&&r.sq[0].hid?.35:1+this.R()*1.3}break;case`patrol`:if(r.meter>.22&&u){n.v=0,this.turn(Math.atan2(_8(u,n),u.z-n.z),2.4,e);break}this.move(e,i.patrol*s)&&(n.scan=1,r.wait-=e,r.wait<=0&&(n.scan=0,r.wait=.7+this.R()*2,this.nextWp(c)))}}peek(e){let t=this.s,n=t.ghost,r=this.g,i=x8[n.peek],a=this.P().find(e=>e.hide===n.peek);if(n.v=0,r.pk+=e,this.turn(Math.atan2(i.x-n.x,i.z-n.z),6,e),a&&r.pk>1&&(a.hold?a.risk=Math.max(0,a.risk-e*.2):a.risk+=e/(.85*this.d.react),a.still>1.5&&(a.risk=1),a.risk>=1))n.peek=null,this.caught(a);else if(r.pk>3.6){let e=n.peek;n.peek=null,r.sniffed=0,this.emit(`missed`,{id:e,pid:a?a.id:null}),a?(a.risk=0,a.warn=0,a.clr=t.t+9,r.sq=[],r.calm=1,r.path=null,this.go(`patrol`),r.wait=.2):(n.st=`search`,r.st=0,r.path=null,r.wait=.3)}}startSearch(e){let t=this.g,n=this.s.ghost,r=t.last||n,i=(e,t)=>this.at_(r.x,e,t),a=v8((r.vx||0)*60,-3,3),o=v8((r.vz||0)*60,-3,3);t.sq=[];let s=_2.filter(e=>Math.hypot(e.ex-r.x,e.ez-r.z)<7&&t6(n.x,n.z,e.ex,e.ez,this.doorCost)).sort((e,t)=>Math.hypot(e.ex-r.x,e.ez-r.z)-Math.hypot(t.ex-r.x,t.ez-r.z));e||t.sq.push(i(r.x+a,r.z+o));for(let n of s.slice(0,2))this.R()<this.d.check*(e?.4:1)?t.sq.push({x:n.ex,z:n.ez},{hid:n.id}):t.sq.push({x:n.ex,z:n.ez});{let e=this.R()*6.28,n=2.5+this.R()*4;t.sq.push(i(r.x+Math.cos(e)*n,r.z+Math.sin(e)*n))}t.wait=.7,t.hideTgt=null,t.path=null,this.go(`search`)}nextWp(e){this.co&&(e=this.loner()||e);let t=this.g,n=this.s.ghost,r=t.calm;t.calm=0;let i=e?r?21:v8(16-t.un*.2,4.5,16)*this.d.far:10,a=null,o=1e9;if(!r&&e&&this.R()<this.d.lurk){let r=this.hot();if(r&&g8(e,r)>6&&g8(n,r)<45){let e=null,n=9;if(b4.forEach(([i,a],o)=>{let s=g8(r,{x:i,z:a});s<n&&o!==t.wp&&(n=s,e=o)}),e!==null&&(t.wp=e,this.go(`patrol`,...b4[e]),t.path)){t.wait=4+this.R()*5;return}}}b4.forEach(([r,s],c)=>{if(c===t.wp||t.visited.includes(c)||!this.okL(S4[c])||this.mini&&c===w8)return;let l={x:r,z:s},u=e?g8(e,l):10,d=g8(n,l),f=c<x4,p=Math.abs(u-i)+d*.3+this.R()*6+(f?0:3.5)-(t.un>28&&f&&e&&u>4&&u<15&&p6(e.x,1.55,e.z,r,1.6,s,this.open)?9:0);p<o&&(o=p,a=c)}),t.wp=a,t.visited.push(a),t.visited.length>6&&t.visited.shift(),this.go(`patrol`,...b4[a]),t.path||(t.wait=0)}hot(){let e=this.s,t=C8;return this.mini?e.power?{x:18,z:25}:{x:t.fuse1.fx,z:t.fuse1.fz}:e.bell>0||e.open?{x:18,z:25}:e.power?e.items.find(e=>e.kind===`bkey`).by?{x:105,z:20}:{x:126,z:8}:e.doors[b8.SB].k?{x:8,z:17.5}:e.fuel||e.items.find(e=>e.kind===`fuel`).by?{x:t.tank.fx,z:20.6}:{x:213.8,z:7.85}}cutoff(e){let t=this.s.ghost,n=c2(e.x,e.z),r=nx[n];if(!r||r.length<2||i2[n].cor||c2(t.x,t.z)===n)return null;let i=r.map(e=>({c:e,d:Math.hypot(t.x-e.x,t.z-e.z)})).sort((e,t)=>e.d-t.d),a=null,o=12;for(let{c:e}of i.slice(1)){if(this.s.doors[e.k].k)continue;let r=t6(t.x,t.z,e.x,e.z,e=>e===i[0].c.k?1/0:this.doorCost(e));if(!r)continue;let s=r6(r,t.x,t.z);s<o&&!r.some(([e,t])=>c2(e,t)===n)&&(o=s,a={x:e.x,z:e.z})}return a}loner(){let e=this.P().filter(e=>!this.locked(e)),t=null,n=-1;for(let r of e){let i=14;for(let t of e)t!==r&&(i=Math.min(i,g8(r,t)));let a=i+this.R()*7;a>n&&(n=a,t=r)}return t}sawDoll(e){let t=this.s.doll,n=g8(t,e);if(e.hide||n>17)return!1;if(n<.7)return!0;let r=_8(t,e),i=t.z-e.z;return(-Math.sin(e.yaw)*r-Math.cos(e.yaw)*i)/(Math.hypot(r,i)||1)>.5&&(n<7||this.s.power||e.light&&e.bat>0)&&(p6(e.x,e.cr?.8:1.55,e.z,t.x,1.5,t.z,this.open)||p6(e.x,e.cr?.8:1.55,e.z,t.x,.8,t.z,this.open))}dollStep(e){let t=this.s,n=t.doll,r=this.q||={path:null,pi:0,re:0,dr:-1,dt:0,w:0,seen:0},i=this.d.doll[0];if(n.v=0,!n.st||!i)return;if(n.st===2){n.t-=e,n.t<=0&&(n.st=1,n.t=1.6,r.path=null,this.emit(`dollup`));return}if(n.t>0){n.t-=e;return}let a=this.P().filter(e=>!this.locked(e));if(!a.length)return;if(a.some(e=>e.seesDoll||this.sawDoll(e))){r.seen=.22;return}if(r.seen>0){r.seen-=e;return}let o=null,s=1e9;for(let e of a){let t=g8(n,e)+(e.hide?7:0)+(e.id===r.id?-2:0);t<s&&(s=t,o=e)}r.id=o.id;let c=o.hide&&x8[o.hide],l=c?c.ex:o.x,u=c?c.ez:o.z;if(s=g8(n,o),!c&&s<.95&&o.safe<=0&&o.crawl<.4&&p6(n.x,1.2,n.z,o.x,1,o.z,this.open,-1,!0)){n.st=2,n.t=this.d.doll[1],n.yaw=Math.atan2(_8(o,n),o.z-n.z),o.safe=Math.max(o.safe,1.3),t.anger+=.15,this.emit(`dollgrab`,{pid:o.id}),this.noise(o.x,o.z,40,o.id);return}if(c&&Math.hypot(n.x-l,n.z-u)<.45){n.yaw=Math.atan2(c.x-n.x,c.z-n.z),r.w+=e,r.w>11&&(r.w=0,n.st=2,n.t=7);return}if(r.re-=e,r.re<=0&&(r.re=.55,r.path=t6(n.x,n.z,l,u,this.doorCost),r.pi=0),!r.path||r.pi>=r.path.length)return;if(r.dt>0){r.dt-=e,r.dt<=0&&!t.doors[r.dr].o&&!t.doors[r.dr].k&&(t.doors[r.dr].o=1,this.emit(`door`,{id:f2[r.dr].id,o:1,by:`doll`}));return}let[d,f]=r.path[r.pi],p=_8({x:d},n),m=f-n.z,h=Math.hypot(p,m);if(G(d)===G(n.x)){let e=o3[c3(n.x+p/(h||1)*.5,n.z+m/(h||1)*.5)];if(e>=0&&!t.doors[e].o){if(t.doors[e].k){r.path=null;return}r.dr=e,r.dt=1.5;return}}if(t2(n.x+p/(h||1)*.25,n.z+m/(h||1)*.25)<2){r.path=null;return}let g=i*(t.bell>0||t.open?1.12:1)*e;if(h<=g+.02)n.x=d,n.z=f,r.pi++;else{let e=n.x;n.x+=p/h*g,n.z+=m/h*g,b6(n,e)}h>.02&&(n.yaw+=v8(y8(Math.atan2(p,m)-n.yaw),-e*8,e*8)),n.v=i}saltStep(){let e=this.s,t=e.ghost,n=e.doll;for(let r=e.salts.length-1;r>=0;r--){let i=e.salts[r];t.on&&![`catch`,`visit`,`gone`,`stun`].includes(t.st)&&g8(t,i)<.85?(e.salts.splice(r,1),this.emit(`salted`,{x:i.x,z:i.z}),this.stun(2.3,`vanish`)):n.st===1&&g8(n,i)<.7&&(e.salts.splice(r,1),this.emit(`salted`,{x:i.x,z:i.z,doll:1}),n.st=2,n.t=this.d.doll[1])}}fake(e){let t=this.s,n=this.g,r=t.ghost;if(n.fk=(n.fk??150+this.R()*80)-e,n.fk>0||(n.fk=100+this.R()*110,this.R()>this.d.fake||t.bell>0||t.open||![`patrol`,`gone`,`search`].includes(r.st)))return;let i=this.P().filter(e=>!this.locked(e)&&!e.hide),a=this.loner();if(i.length<2||!a)return;let o=i.filter(e=>e!==a&&g8(e,a)>11&&!p6(a.x,1.5,a.z,e.x,1.5,e.z,this.open));if(!o.length)return;let s=o[Math.floor(this.R()*o.length)],c=G(a.x),l=b4.filter((e,t)=>{let n=g8(a,{x:e[0],z:e[1]});return t<x4&&S4[t]===c&&n>7&&n<17&&g8(s,{x:e[0],z:e[1]})>8&&!p6(a.x,1.5,a.z,e[0],1.5,e[1],this.open)});if(!l.length)return;let u=l[Math.floor(this.R()*l.length)];this.emit(`ping`,{pid:s.id,k:`here`,w:`來我這裡`,x:u[0],y:1.3,z:u[1],fake:1});let d=b4.filter((e,t)=>S4[t]===c&&Math.hypot(e[0]-u[0],e[1]-u[1])>2&&Math.hypot(e[0]-u[0],e[1]-u[1])<9&&!p6(a.x,1.5,a.z,e[0],1.5,e[1],this.open))[0];d&&((r.st===`gone`||g8(r,{x:d[0],z:d[1]})>24)&&(r.x=d[0],r.z=d[1],r.on=1),r.st=`patrol`,n.last={x:u[0],z:u[1]},n.sq=[],this.go(`patrol`,...d),n.wait=9)}},nx={};f2.forEach((e,t)=>{if([`gate2`,`shutter`].includes(e.look))return;let n=(e.a+e.b)/2,r=[-1,1].map(t=>e.axis===`x`?[n,e.at+t*.85]:[e.at+t*.85,n]),i=r.map(e=>c2(...e));i.forEach((e,n)=>{e&&i[1-n]&&(nx[e]||=[]).push({k:t,x:r[1-n][0],z:r[1-n][1]})})});var rx=e=>e.d,ix=Object.fromEntries(_2.map(e=>[e.id,e])),ax=Object.fromEntries(f2.map((e,t)=>[e.id,t])),ox=E6(),sx=E6(),cx=E6(),lx=E6(),ux={L:E6(),R:E6()},dx=E6(0,1,0),fx={front:.42,back:1.3,crawl:.4,drop:1.25,pull:.95,under:1.05},px={front:.62,back:.7,crawl:1.1,drop:.85,pull:.62,under:.8},mx=.34,hx=.46,gx=E6(),_x=E6(),vx=E6(),yx=E6(),bx={spotted(e,t){let n=this.snd,r=this.sim.s;this.cameo=null,this.stat.chase++,n.play(`spotted`,{vol:1.1,pos:t,ref:6}),n.play(`hit`,{vol:.8,dry:1}),this.lp.chase.set(.66,.15),n.dip(.6,.05,1.2),this.fovK=-9,this.post.blur.value=.55,this.shock=.55,this.surge(`hit`),this.p.st=Math.max(this.p.st,.7),this.p.tired=0;try{navigator.vibrate&&navigator.vibrate([30,40,90])}catch{}this.tip(`spot`,`快跑！轉彎甩開她，把門關上，再躲起來`,4,1),this.later(1.2,()=>{r.ghost.st===`chase`&&n.play(`g_found`,{vol:.9,pos:Q(r.ghost.x,1.8,r.ghost.z),ref:3})})},fx(e){let t=this.post,n=this.sim.s.ghost,r=this.me,i=this.p,a=n.on?s6(n,i):99,o=this.opt.soft;if(this.beat=nb(this.beat||0,0,5.5,e),this.shock=nb(this.shock||0,0,3.2,e),t.gam.value=this.opt.gam/100,this.cut){t.shock.value=o?0:this.shock;return}let s=n.on&&n.st===`chase`&&this.hunted();this.vein=nb(this.vein||0,s?tb(1.15-a/9,.15,1):n.st===`peek`&&r.hide===n.peek?.5:0,s?3:1.2,e),t.fear.value=this.fear,t.beat.value=this.beat*this.fear*(o?.5:1),t.vein.value=this.vein,t.shock.value=o?0:this.shock,t.white.value=nb(t.white.value,0,3.4,e),t.red.value=nb(t.red.value,0,5,e),t.blur.value=nb(t.blur.value,0,6,e),t.vig.value=.9+(i.cr?.1:0)+(r.hide?.35:0);let c=1;a<8&&Math.random()<.1*(1.3-a/8)&&(this.fkT=eb(.03,.15)),this.fkT>0&&(this.fkT-=e,c=eb(.05,.7)),r.bat<.12&&Math.random()<.06&&(c=.3),this.v.flick=c,this.dim=nb(this.dim,a<7?Math.random()<.5?.25:.7:1,18,e),!this.win&&!this.dg&&this.v.aura(1,e,this.cameo&&this.cameo.dark?0:this.cameo&&this.cameo.mode===`shriek`?4:n.lean===3?3.2:n.lean===2?1.6:n.st===`peek`?.8:1)},lunge(e){let t=this.snd,n=this.p,r=this.sim.s,i=Math.hypot(r.ghost.x-n.x,14.1-n.z);t.dip(0,.01,.5),this.surge(`hit`),t.play(`bang`,{vol:1.3,pos:E6(r.ghost.x,1.4,14.1),ref:5}),t.play(`scream2`,{vol:i<4?1.05:.8,dry:1}),this.v.dm[ax.Z2].hit=1.4,this.fovK=-10,this.post.blur.value=.6,this.shock=.8,this.fear=1,this.beat=1;try{navigator.vibrate&&navigator.vibrate([60,30,200])}catch{}i<1.6&&!this.me.hide&&(n.vz-=3.2)},catch(e){let t=this.sim.s.ghost,n=this.p,r=this.cam,i=e.how;this.stat.caught++,this.cameo=null,this.cr=null,this.stuT=0,this.inp.set(!1),this.ui.clear(),this.ui.el.hud.classList.remove(`on`),this.mute(!1),this.padOn&&=(this.ui.scr(`pad`,!1),0),this.ui.shut(),this.co&&this.mode!==`play`&&(this.mode=`play`);let a=ob(t.x)-r.position.x,o=t.z-r.position.z,s=Math.hypot(a,o)||1;if(this.dg=null,e.hid){let t=ix[e.hid].rot*Math.PI/2;a=Math.sin(t),o=Math.cos(t),s=1}this.cut={t:0,tt:0,ph:0,e,how:i,dx:a/s,dz:o/s,y:r.position.y,x:r.position.x,z:r.position.z,yaw:n.yaw,pit:n.pitch,fy:ab(n.x,n.z),room:c2(n.x,n.z)},this.ui.bell(null),this.lp.chase.set(0,.03),this.lp.drone.set(0,.05),this.snd.dip(0,.01,3.2),this.skip=0;let c=this.snd;this.pw=[],this.v.gh.k=0,i===`back`?(c.play(`whisper`,{vol:.9,pos:E6(r.position.x-this.cut.dx*.3,r.position.y,r.position.z-this.cut.dz*.3),ref:1,noocc:1}),c.play(`breath`,{vol:.9,dry:1})):i===`drop`?(c.play(`creak`,{vol:.9,dry:1}),c.play(`drip`,{vol:.7,dry:1,delay:.4})):i===`pull`?c.play(`creak`,{vol:1,dry:1,rate:.85}):i===`under`?(c.play(`heel0`,{vol:1,dry:1}),c.play(`breath`,{vol:.9,dry:1,delay:.35})):i===`crawl`&&c.play(`tap0`,{vol:1,dry:1}),(i===`front`||i===`crawl`)&&(this.v.statT=this.v.stat=0),this.v.anim.first=!0},bang(){let e=this.cut,t=this.snd;t.play(`hit`,{vol:1.25,dry:1}),t.play(`scare`,{vol:.8,dry:1,rate:.92}),t.play(e.how===`crawl`||e.how===`under`?`g_here`:Math.random()<.5?`g_found`:`g_see`,{vol:.8,dry:1,delay:.16,rate:.86}),this.post.blur.value=.55;try{navigator.vibrate&&navigator.vibrate([70,40,120])}catch{}if(this.v.statT=this.v.stat=.1,e.how===`pull`){let t=this.v.hm[e.e.hid];t.t=t.v=1,t.set(1)}},yell(){let e=this.snd,t=this.cut.how;e.play(t===`back`?`scream3`:Math.random()<.5?`scream1`:`scream2`,{vol:1.3,dry:1,rate:eb(.95,1.04)}),e.play(`hit`,{vol:.7,dry:1,rate:.8});try{navigator.vibrate&&navigator.vibrate(420)}catch{}},cutTick(e){let t=this.cut,n=this.cam,r=this.v.g.group,i=this.v.anim,a=this.post,o=t.how;if(t.t+=e,t.tt+=e,t.ph===0&&(this.prelude(e),t.t>=fx[o]&&(t.ph=1,t.t=0,this.bang(),i.first=!0,t.cx=n.position.x,t.cz=n.position.z,t.cy=n.position.y,t.r0=[n.rotation.x,n.rotation.y])),t.ph===1){let s=t.t,c=px[o],l=o===`drop`?-1:1,u=Math.max(0,s-c),d=Z(0,mx,u),f=tb((u-mx*.62)/hx,0,1),p=f*f*(3-2*f),m=n.position;u>0&&!t.y2&&(t.y2=1,this.yell());let h=t.fy,g=o===`crawl`?rb(t.cy,h+1.42,Z(0,c,s)):o===`drop`?h+1.52:Math.max(o===`under`?h+.2:h+1.12,t.cy);if(o===`pull`){let e=Z(0,.3,s)*.16;m.x=t.cx+t.dx*e,m.z=t.cz+t.dz*e}m.y=nb(m.y,g,14,e);let _=rb(rb(.41,.325,Z(0,c,s)),.25,d)-.205*p,v=o===`crawl`?rb(-.62,0,Z(.1,c*.86,s)):0,y=cx.set(-t.dz,0,t.dx),b={front:.1,back:-.13,crawl:.05,drop:.1,pull:.12,under:1.05}[o]*Z(o===`under`?-.3:.12,c,s);i.update(e,{mode:`near`,look:yx.copy(m).addScaledVector(dx,v*.3),speed:0,jaw:0,roll:b,rollK:5,up:o===`drop`,over:{jaw:1.06*d+.16*p,grin:1-d,reach:0,dn:-.1+.16*d,cr:o===`under`?1:o===`crawl`?1-Z(.05,c*.8,s):0,bend:o===`back`?.3:.44},jawK:60}),r.visible=!0,r.rotation.set(0,Math.atan2(-t.dx,-t.dz),o===`drop`?Math.PI:0,`YXZ`),r.updateMatrixWorld(!0);let x=t.how===`under`?0:1;gx.set(m.x+t.dx*(_+.105),m.y+v-l*.012*x+l*.05*d*x+l*.072*p*x,m.z+t.dz*(_+.105)),o===`under`&&gx.addScaledVector(y,-.055*d-.04*p).addScaledVector(dx,.026*d+.03*p),i.headTo(gx);let S=ox.copy(i.headWorld).sub(m);S.y+=l*(.012-.05*d-.072*p)*x,o===`under`&&S.addScaledVector(y,.055*d+.04*p).addScaledVector(dx,-.026*d-.03*p),S.addScaledVector(sx.set(t.dx,0,t.dz),-.1);let C=Math.atan2(-S.x,-S.z),w=tb(Math.atan2(S.y,Math.hypot(S.x,S.z)),-1.1,.9),T=1-Math.exp(-e*(s<.12?60:16));this.p.yaw+=ib(C-this.p.yaw)*T,this.p.pitch+=(w-this.p.pitch)*T,n.rotation.set(this.p.pitch,this.p.yaw,0),n.fov=rb(50,60,Math.exp(-s*13))-3*d+10*p,n.updateProjectionMatrix();let E=this.v.sl;_x.copy(m).addScaledVector(y,.2).addScaledVector(dx,l*.17),E.position.copy(_x),E.color.setRGB(.88,.95,1),E.intensity=(.3+.34*Math.exp(-s*9))*(1-.55*p)*(1-.12*d),this.v.rim={p:vx.copy(i.headWorld).addScaledVector(sx,.42).addScaledVector(y,-.36).addScaledVector(dx,l*.34),i:.55},a.red.value=0,a.white.value=0,a.blur.value=Math.max(nb(a.blur.value,0,14,e),p*.7),a.fear.value=.15,a.vein.value=.12,a.beat.value=0,a.vig.value=1+.5*p,p>.2&&(this.black=this.blackT=Z(.3,.74,p)),u>=.6708000000000001&&this.afterScare()}else t.ph===2?this.dragTick(e):t.ph===3&&t.t>(t.done?1.6:this.skip?.7:2.3)&&this.backInCell()},prelude(e){let t=this.cut,n=this.cam,r=this.v.g.group,i=this.v.anim,a=t.t,o=a/fx[t.how],s=cx.set(Math.cos(t.yaw),0,-Math.sin(t.yaw)),c=sx.set(-Math.sin(t.yaw),0,-Math.cos(t.yaw)),l=this.v.sl;if(this.post.vein.value=0,this.post.fear.value=.5*o,t.how===`back`){let u=Z(.04,.42,o),d=Z(.66,1,o),f=Math.atan2(-t.dx,-t.dz),p=t.yaw+ib(f-t.yaw)*d,m=Math.sin(t.yaw),h=Math.cos(t.yaw);r.visible=!0,r.rotation.set(0,Math.atan2(c.x,c.z),0),t.po||(t.po=1,r.position.set(t.x+m*.74,t.fy,t.z+h*.74));let g=ux.R.set(t.x,t.y,t.z).addScaledVector(c,rb(-.1,.17,u)).addScaledVector(s,rb(.42,.19,u)).add(ox.set(0,rb(.05,-.17,u)-.008*Math.sin(a*3),0)),_=ux.L.set(t.x,t.y-.62,t.z).addScaledVector(c,-.42).addScaledVector(s,-.26);i.update(e,{mode:`near`,look:yx.set(t.x,t.y,t.z),speed:0,hands:{L:_,R:g},over:{reach:1,claw:.12,bend:.3}}),i.headTo(gx.set(t.x+m*.54,t.y-.012,t.z+h*.54)),l.position.set(t.x,t.y,t.z).addScaledVector(c,-.02).add(ox.set(0,.22,0)),l.color.setRGB(.86,.94,1),l.intensity=.2*u*(1-d),this.v.statT=.42*(1-d),n.rotation.set(rb(t.pit,-.06,Z(0,.4,o)),p,0),this.p.yaw=p,this.p.pitch=n.rotation.x}else if(t.how===`drop`){let a=Z(.3,.98,o);t.dx=c.x,t.dz=c.z,r.visible=o>.25,r.rotation.set(0,Math.atan2(-t.dx,-t.dz),Math.PI,`YXZ`),i.update(e,{mode:`near`,look:n.position,speed:0,up:1,over:{bend:.3,reach:0}}),i.headTo(gx.set(n.position.x+t.dx*.6,t.fy+rb(3.05,2.12,a),n.position.z+t.dz*.6)),n.rotation.set(rb(t.pit,.16,Z(.05,.5,o)),t.yaw,0),this.p.pitch=n.rotation.x,this.p.yaw=t.yaw,this.v.statT=.32,l.position.copy(n.position).addScaledVector(c,.1).add(ox.set(0,.3,0)),l.color.setRGB(.8,.92,1),l.intensity=.16*a}else if(t.how===`pull`||t.how===`under`){let a=ix[t.e.hid].rot*Math.PI/2,s=Math.sin(a),c=Math.cos(a),u=t.how===`under`,d=u?1.02:rb(.98,.8,o),f=Z(.1,.85,o);if(r.visible=!0,r.rotation.set(0,a+Math.PI,0),i.update(e,{mode:`near`,look:n.position,speed:0,roll:u?1.05*f:.08,rollK:6,over:{bend:u?rb(.3,1.2,f):.3,cr:u?f:0,reach:0}}),i.headTo(gx.set(n.position.x+s*d,u?rb(t.fy+1.45,n.position.y+.05,f):n.position.y+.1,n.position.z+c*d)),!u){let e=this.v.hm[t.e.hid];e.t=e.v=Z(.12,1,o)*.82,e.set(e.v)}l.position.copy(n.position).add(ox.set(s*.22+c*.12,u?.1:.16,c*.22-s*.12)),l.color.setRGB(.8,.9,1),l.intensity=.13*Z(.15,.7,o),n.rotation.set(t.pit*(1-o),t.yaw,0),this.v.statT=rb(.5,.14,o)}else r.visible=!1,n.rotation.set(t.pit*(1-Z(0,.8,o)),t.yaw,0),l.intensity=0},afterScare(){let e=this.cut,t=this.v.g.group,n=this.post;e.ph=e.e.last?9:2,e.t=0,this.black=this.blackT=1,t.visible=!1,t.rotation.set(0,0,0),t.position.y=0,this.v.sl.intensity=0,this.v.rim=null;for(let e of[`red`,`blur`,`white`,`fear`,`vein`,`beat`,`shock`])n[e].value=0;this.shock=this.fear=this.vein=0,this.v.students(null,null,!1),this.v.statT=1,this.v.anim.first=!0,e.e.last?(this.v.statT=1,this.later(.9,()=>this.snd.play(`pa_absent`,{vol:.8,dry:1})),this.later(.6,()=>this.end(!1)),this.later(.5,()=>{this.cut=null,t.visible=!1})):this.skip=0},dragTick(e){let t=this.cut,n=this.cam,r=this.v.g.group,i=this.v.anim,a=t.t-.55;if(this.skip&&t.t>.25&&(t.t=99),a<0)return;t.dr||(t.dr=1,this.fade(0,1.5),this.snd.play(`dragbody`,{vol:.95,dry:1}),this.lp.drone.set(.3,1),this.surge(`flick`),t.near=Math.random()<.6?2.7:99);let o=1.42,s=21.4-a*o,c=15.02+Math.sin(a*.9)*.05,l=this.v.sl;a>t.near&&!t.n1&&(t.n1=1,this.pw=[[0,0],[.42,1]],this.pwT=0,this.later(.42,()=>{this.cut===t&&(t.n2=1,this.snd.play(`scream3`,{vol:.75,dry:1}),this.shock=.35)}));let u=t.n1&&!t.n2,d=t.n2?.38:rb(1.24,1.02,Z(0,2.4,a)),f=t.n2?.62:rb(1.16,.94,Z(0,2.4,a)),p=this.v.kd,m=p.g.group;n.position.set(s,.5+Math.sin(a*5.2)*.006,c);let h=lx.set(s-d,f,c+Math.sin(a*.8)*.04);if(n.fov=72,n.updateProjectionMatrix(),this.p.x=s,this.p.z=c,t.kick=(t.kick||0)+e,!t.body){t.body=1,t.an=[E6(),E6()];for(let e of[`face`,`hair`,`eyes`])p.g.meshes[e].visible=!1;p.t.visible=!1,p.a.first=!0}m.visible=!u,m.rotation.set(0,-Math.PI/2,0),m.position.set(s-.7,0,c),p.a.update(e,{mode:`drag`,speed:0,lift:.75+.1*Math.sin(a*4.1),kick:Math.max(0,Math.sin(a*2.3))**6}),m.position.x+=s+.05-p.a.headWorld.x,m.updateMatrixWorld(!0);for(let[e,n]of[[1,`footL`],[0,`footR`]])t.an[e].setFromMatrixPosition(p.g.by[n].matrixWorld).add(ox.set(.05,.05,0));r.visible=!u,r.position.set(s-d-.52,0,c),r.rotation.set(0,Math.PI/2,0),i.update(e,{mode:t.n2?`scare`:`drag`,back:1,look:n.position,head:h,speed:o*.9,hands:t.n2?{L:ux.L.set(s-.3,.06,c-.34),R:ux.R.set(s-.3,.06,c+.34)}:{L:ux.L.copy(t.an[0]),R:ux.R.copy(t.an[1])}});let g=i.headWorld,_=Math.atan2(g.y-.05-n.position.y,Math.hypot(g.x-s,g.z-c));t.pt=t.pt===void 0?_:nb(t.pt,_,t.n2?16:5,e),n.rotation.set(t.n2?t.pt*.8:t.pt*.62-.1,Math.PI/2+Math.sin(a*.8)*.03,0);for(let e of i.steps.splice(0))this.snd.play(i0(e===`heel`?`heel`:`drag`,3),{vol:.6,dry:1,rate:eb(.92,1.05)});if(this.v.gh={x:s-1.2,z:c,k:.5,f:Math.random()<.12?.95:.3},this.post.vein.value=.4,this.post.fear.value=.55,this.post.vig.value=1.1,l.position.set(rb(g.x,s,.55),g.y-.16,g.z+.1),l.color.setRGB(.74,.87,1),l.intensity=u?0:(t.n2?.3:.26)*(Math.random()<.08?.3:1),Math.random()<e*.4&&!t.n1&&this.surge(`flick`),a>3.9000000000000004&&!t.f2&&(t.f2=1,this.fade(1,2.6)),a>4.4||t.t>50){t.ph=3,t.t=0,r.visible=!1,this.bodyOff(),i.first=!0,this.black=this.blackT=1,this.v.gh.k=0,this.v.sl.intensity=0,this.post.vein.value=this.post.fear.value=0,this.snd.play(`celldoor`,{vol:1.1,dry:1}),this.snd.play(`latch`,{vol:.7,dry:1,delay:.55});let e=t.e.n,n=t.e.max,a=(s8[n]||[])[e-1]||`警告`;this.later(.25,()=>{this.cut===t&&this.ui.over({title:a,n:e,max:n,text:n-e===1?`再一次就會被退學。`:hy[a]||`你被關回禁閉室。`})})}},bodyOff(){let e=this.v.kd;e.g.group.visible=!1;for(let t in e.g.meshes)e.g.meshes[t].visible=!0;e.a.first=!0},backInCell(){let e=this.cut;e.done=1,e.t=0,this.ui.scr(`over`,!1),this.sim.act(this.id,{t:`respawn`})},woke(e){let t=this.cam,n=this.p,r=this.me;this.cut&&(this.bodyOff(),this.v.g.group.visible=!1,this.v.sl.intensity=0,this.v.rim=null,this.v.anim.first=!0),this.co&&this.blockAt(0),Object.assign(n,{x:r.x,z:r.z,yaw:r.yaw,pitch:0,vx:0,vz:0,cr:0,light:0,st:1,tired:0,eh:.72}),this.ui.tog(`bC`,0),this.ui.tog(`bL`,0),this.cut=null,this.gx=void 0,this.lp.drone.set(.42,2),t.fov=this.fov=this.v.baseFov,t.updateProjectionMatrix(),this.fovK=0;for(let e in this.v.hm){let t=this.v.hm[e];t.t=t.rest||0,t.sp=3.4}this.wake={t:1.1,on:1},this.fade(0,.9),this.lid=1,this.later(2.6,()=>{this.mode===`play`&&(this.inp.set(!0),this.inp.lock(),this.ui.el.hud.classList.add(`on`),this.ui.toast(this.co?`櫃子被推回來卡住了。等隊友從外面拉開門閂，會快很多`:`你又被關回來了。牆上多了一行字`,this.co?4.6:3.6))})},cameoTick(e){let t=this.cameo,n=this.v,r=n.g.group,i=this.cam;if(t.mir)this.girl(e,t);else{if(t.t-=e,t.a=(t.a||0)+e,t.path){let n=Math.hypot(t.path[0]-t.x,t.path[1]-t.z),r=Math.min(n,t.v*e);n>.05?(t.x+=(t.path[0]-t.x)/n*r,t.z+=(t.path[1]-t.z)/n*r,t.yaw=Math.atan2(t.path[0]-t.x,t.path[1]-t.z)):t.t=0}r.visible=t.always||n.stat>.22,sb(t.x,t.y||0,t.z,r.position),r.rotation.set(0,t.yaw??Math.atan2(i.position.x-ob(t.x),i.position.z-t.z),0),n.gh.x=r.position.x,n.gh.z=t.z,n.gh.y=r.position.y,n.anim.update(e,{mode:t.mode||`stare`,look:t.look||(t.path?null:i.position),speed:t.path?t.v:0});for(let e of n.anim.steps.splice(0))t.path&&this.snd.play(i0(e===`tap`?`tap`:`heel`,3),{pos:Q(t.x,.1,t.z),vol:1,ref:3.4});t.t<=0&&(this.cameo=null,n.anim.first=!0,r.visible=!1,t.end&&t.end())}},director(e){if(this.tour)return;let t=this.sim.s,n=t.ghost,r=this.p,i=this.snd,a=this.sc,o=this.me,s=c2(r.x,r.z),c=n.on?s6(n,r):99,l=t.free&&![`chase`,`peek`,`visit`,`stun`,`catch`].includes(n.st)&&!(t.bell>0)&&!t.open&&c>7.5&&!o.hide&&!this.cameo&&!this.cr&&!this.dg&&!e2(r.x,r.z);if(this.mannequin(e,s),this.mirror(e,s),a.next-=e*(l?1:.15),a.next>0||!l)return;let u=-Math.sin(r.yaw),d=-Math.cos(r.yaw),f=[],p=[`A`,`B`,`C`,`D`,`music`].includes(s),m=!n.on||c>13,h=s&&i2[s].cor,g=this.open;if(m&&h)for(let[e,t]of b4.slice(0,x4)){let n=e-r.x,a=t-r.z,o=Math.hypot(n,a);if(o>5.5&&o<15&&(n*u+a*d)/o>.84&&p6(r.x,1.5,r.z,e,1.6,t,g)){f.push([`stand`,()=>{this.pw=this.opt.soft?[[0,.1],[.5,1],[1.5,.1],[1.9,1]]:[[0,.2],[.05,.9],[.09,0],[.55,1],[1.35,0],[1.42,.5],[1.46,0],[1.75,1]],this.pwT=0,this.later(.3,()=>{this.cameo={x:e,z:t,t:1.28,mode:`stare`,always:0}}),this.later(.56,()=>i.play(`sting`,{vol:.85,dry:1}))}]);break}}if(m&&h)for(let[e,t,n,a]of xx)for(let[o,s,c,l]of[[e,t,n,a],[n,a,e,t]]){let e=(o+c)/2,t=(s+l)/2,n=e-r.x,a=t-r.z,p=Math.hypot(n,a);if(p<5||p>13||(n*u+a*d)/p<.86||!p6(r.x,1.5,r.z,e,.8,t,g)||p6(r.x,1.5,r.z,o,.8,s,g)||p6(r.x,1.5,r.z,c,.8,l,g))continue;let m=()=>{this.surge(`flick`),this.cameo={x:o,z:s,path:[c,l],v:6.2,t:1.6,mode:`crawl`,always:1},i.play(`g_laugh`,{vol:.6,pos:Q(e,1,t),ref:4,delay:.35})};f.push([`dash`,m],[`dash`,m]);break}if(m&&p&&s!==`music`){let e=i2[s],t=e.z0===0?7.75:22.25,n=tb(r.x+eb(-1.5,1.5),e.x0+2.6,e.x1-2.6);(n-r.x)*u+(t-r.z)*d>.6&&f.push([`window`,()=>{this.surge(`out`),this.later(.85,()=>{this.cameo={x:n,z:t,t:.9,mode:`stare`,always:1},i.play(`sting`,{vol:.85,dry:1})}),this.later(1.55,()=>this.surge(`flick`))}])}p&&f.push([`students`,()=>{this.stuR=s===`music`?`M`:s,this.pw=[[0,0],[.5,1],[1.25,0],[1.6,1]],this.pwT=0,this.later(.4,()=>{this.stuT=.95,i.play(`swell`,{vol:.7,dry:1,rate:1.6})})}]),f.push([`breath`,()=>{let e=Math.random()<.5?1:-1;i.play(`breath`,{vol:.9,pos:Q(r.x-u*.4+d*e*.4,1.6,r.z-d*.4-u*e*.4),ref:1}),this.beat=1}]);let _=f2.map((e,t)=>[e,t]).filter(([e,n])=>{let i=(e.a+e.b)/2,a=e.axis===`x`?i:e.at,o=e.axis===`x`?e.at:i,s=Math.hypot(a-r.x,o-r.z);return t.doors[n].o&&s>2.2&&s<9&&(a-r.x)*u+(o-r.z)*d<.5})[0];_&&!this.co&&f.push([`slam`,()=>{t.doors[_[1]].o=0,this.on({type:`door`,id:_[0].id,slam:1,o:0})}]),[`corE`,`corN`,`corS`].includes(s)&&f.push([`piano`,()=>i.play(`piano`,{vol:.9,pos:Q(34.8,1,11.4),ref:6})]),[`toilet`,`corW`].includes(s)&&f.push([`knock`,()=>{i.play(`knock`,{vol:1,pos:Q(3.2,1,10.9),ref:2.6}),this.later(2.2,()=>{let e=this.v.hm.hT3;e.t=.6,e.sp=.5,i.play(`creak`,{vol:.9,pos:Q(3.2,1,11.5)})})}]),s===`laun`&&f.push(...this.sheetScare(u,d)),(s===`bS`||s===`pump`)&&f.push(...this.wadeScare(s,u,d)),s===`aud`&&m&&f.push(...this.stageScare(u,d)),this.lay===1&&m&&f.push(...this.boltScare(u,d)),s===`boil`&&f.push([`steam`,()=>{i.play(`steam`,{vol:1,pos:Q(225.4,1.6,2.2),ref:3}),this.surge(`flick`),this.shock=.2}]),[`uW`,`uN`,`wc2`].includes(s)&&f.push([`knock2`,()=>{i.play(`knock`,{vol:1,pos:Q(103.2,1,9.9),ref:2.6}),this.later(2.2,()=>{let e=this.v.hm.hUT3;e.t=.6,e.sp=.5,i.play(`creak`,{vol:.9,pos:Q(103.2,1,10.5)})})}]),[`bN`,`bE`,`old`].includes(s)&&f.push([`oldcell`,()=>{i.play(`bargate`,{vol:.8,pos:Q(233.2,1,12.8),ref:3,rate:.8}),this.later(1.4,()=>i.play(`scratch`,{vol:.9,pos:Q(234.2,1,12.9),ref:2.4}))}]),[`bio`,`prep`,`uN`].includes(s)&&!t.doll.st&&f.push([`joint`,()=>i.play(`dcrack`,{vol:.7,pos:Q(t.doll.x,1.5,t.doll.z),ref:2.4})]),[`corX`,`cell3`,`well`].includes(s)&&f.push([`cellknock`,()=>{i.play(`knock`,{vol:1,pos:Q(10.2,1,13),ref:3}),this.later(1.6,()=>i.play(`scratch`,{vol:.9,pos:Q(10.2,1,13.4),ref:2.4}))}]),(p||s===`lab`)&&f.push([`chalk`,()=>{let e={A:`A`,B:`B`,C:`C`,D:`D`,music:`M`,lab:`lab`}[s],t=this.v.bd[e].b;i.play(`chalk`,{vol:.9,pos:Q(t.x,1.6,t.z),ref:2}),this.scrawl(e,[this.name+`
坐好`,`你遲到了`,`回頭`,`第九節
還沒下課`][Math.random()*4|0])}]),f.push([`pa`,()=>{i.play([`pa_n7`,`pa_n13`,`pa_see`][Math.random()*3|0],{vol:.55,dry:1})}]),m&&t.t>90&&f.push([`dark`,()=>{i.play(`fuse`,{vol:.8,dry:1}),this.surge(`long`),this.later(1.2,()=>i.play(`breath`,{vol:.8,dry:1})),this.later(2.1,()=>{let e=this.p,n=-Math.sin(e.yaw),r=-Math.cos(e.yaw),a=e.x+n*2.3,o=e.z+r*2.3;this.mode!==`play`||this.cut||this.me.hide||this.cr||t.ghost.st===`chase`||!p6(e.x,1.5,e.z,a,1.5,o,g)||e2(a,o)||a3[c3(a,o)]||(this.cameo={x:a,z:o,t:.62,always:1,mode:`shriek`},i.play(`scream3`,{vol:.8,dry:1}),i.play(`hit`,{vol:.7,dry:1}),this.fear=1,this.beat=1,this.fovK=-7,this.shock=.5,this.later(.5,()=>this.surge(`flick`)))})}]);let v=f.filter(e=>e[1]&&e[0]!==a.last&&!(a.seen[e[0]]>t.t-130)),y=v.length?v:f.filter(e=>e[1]&&e[0]!==a.last),b=y[Math.random()*y.length|0];b?(a.last=b[0],a.seen[b[0]]=t.t,a.next=eb(20,38),b[1]()):a.next=8},scrawl(e,t){let n=this.v.bd[e],{x:r,c:i}=n;r.save(),r.fillStyle=`rgba(214,58,46,.92)`,r.textAlign=`center`,r.textBaseline=`middle`;let a=t.split(`
`);r.translate(i.width*.24,i.height*.56),r.rotate(-.07),a.forEach((e,t)=>{r.font=`${e.length>4?74:96}px "NP Hand","Kaiti TC","BiauKai",cursive`,r.fillText(e,0,(t-(a.length-1)/2)*96)}),r.restore(),n.t.needsUpdate=!0},sheetScare(e,t){let n=this.p,r=f4.filter(r=>{let i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a);return o>1.7&&o<5&&(i*e+a*t)/o>.72&&Math.abs(a)>1.1});if(!r.length)return[];let i=r[Math.random()*r.length|0],a=Math.sign(i.z-n.z),o=i.z+a*.6,s=i.x+eb(-.3,.3);if(a3[c3(s,o)])return[];let c=()=>{this.surge(`flick`),this.later(.34,()=>{this.cameo={x:s,z:o,t:2.6,mode:`idle`,always:1,dark:1,yaw:a>0?Math.PI:0,end:()=>this.surge(`flick`)},this.snd.play(`g_still`,{vol:.55,pos:Q(s,1.5,o),ref:1.6})})};return[[`sheet`,c],[`sheet`,c]]},wadeScare(e,t,n){let r=this.p,i=e===`bS`,a=i?Math.sign(t)||1:0,o=i?r.x+a*8.5:233.4,s=i?17.85:r.z>3.5?.9:6.2;i&&(o=tb(o,200.8,235.2));let c=Math.hypot(o-r.x,s-r.z);if(c<4.4)return[];let l=()=>{let e=Math.floor((c-1.1)/.68);this.beat=1;for(let t=0;t<=e;t++)this.later(.3+t*.52,()=>{let n=t*.68/c,i=o+(r.x-o)*Math.min(n,.86),a=s+(r.z-s)*Math.min(n,.86)+(t%2?.12:-.12);this.lay===2&&!this.cut&&u2(i,a)&&(this.v.ripple(i,a,1.5),this.snd.play(i0(`splash`,3),{vol:.95,pos:Q(i,.1,a),ref:2.4,rate:eb(.78,.9)}),t===e&&this.later(.7,()=>{this.snd.play(`breath`,{vol:.8,dry:1}),this.surge(`flick`)}))})};return[[`wade`,l],[`wade`,l]]},boltScare(e,t){let n=this.p,r=[];for(let i of p2){if(!i.moon||i.frost||i.f!==1)continue;let a=(i.a+i.b)/2,o=i.axis===`x`;for(let s of[-1,1]){let c=o?a:i.at+s*.66,l=o?i.at+s*.66:a,u=c-n.x,d=l-n.z,f=Math.hypot(u,d);f<3.2||f>13||(u*e+d*t)/f<.8||!c2(c,l)||a3[c3(c,l)]||!p6(n.x,1.5,n.z,c,1.6,l,this.open)||r.push([c,l])}}if(!r.length)return[];let[i,a]=r[Math.random()*r.length|0],o=()=>{this.v.bolt(this.opt.soft),this.bo=eb(30,60),this.cameo={x:i,z:a,t:.82,mode:`stare`,always:1},this.snd.play(`thunder1`,{vol:.95,dry:1,delay:.12}),this.snd.play(`sting`,{vol:.7,dry:1,delay:.1}),this.beat=1};return[[`bolt`,o],[`bolt`,o]]},stageScare(e,t){let n=this.p,r=124.6,i=tb(n.z,11.4,16.6),a=r-n.x,o=i-n.z,s=Math.hypot(a,o);return s<5||s>16||(a*e+o*t)/s<.7?[]:[[`stage`,()=>{this.surge(`out`),this.later(.9,()=>{this.cameo={x:r,z:i,y:.92,t:1.7,mode:`stare`,always:1,end:()=>this.surge(`flick`)},this.snd.play(`sting`,{vol:.85,dry:1})})}]]},mannequin(e,t){if(this.lay)return;let n=this.sc,r=this.v.man,i=this.p,a=this.sim.s,o=Math.hypot(r.position.x-i.x,r.position.z-i.z),s=this.seenBy(r.position.x,r.position.z,1.5);if(s&&o<11&&(n.manSeen=1,n.man===2&&o<8&&(n.man=3,this.snd.play(`sting`,{vol:.7,dry:1}),n.manT=5)),t===`lab`&&(n.lab=1),n.manT-=e,!s&&n.lab&&t!==`lab`&&n.manT<=0&&a.ghost.st!==`chase`&&a.t>70){let e=-Math.sin(i.yaw),t=-Math.cos(i.yaw);if(n.man===3){n.man=0,n.manT=eb(70,120),r.position.set(30.42,0,.62);return}for(let a=0;a<12;a++){let a=eb(6.28),o=eb(3.4,6.5),s=i.x+Math.cos(a)*o,c=i.z+Math.sin(a)*o;if(!(s<.6||c<.6||s>35.4||c>29.4||a3[c3(s,c)]||s3[c3(s,c)]>5||o3[c3(s,c)]>=0)&&!((s-i.x)*e+(c-i.z)*t>-.6)&&p6(i.x,1.5,i.z,s,1.5,c,this.open)){r.position.set(s,0,c),r.rotation.y=Math.atan2(i.x-s,i.z-c),n.man=2,n.manT=9;break}}n.man!==2&&(n.manT=1.5)}},mirror(e){let t=this.sc,n=this.p,r=this.sim.s,i=r.ghost,a=this.me,o=this.cameo;for(let e of this.v.mir)e.ghost&&(!o||o.mir!==e&&o.old!==e)&&(e.ghost=!1,e.li=0);if(o)return;let s=i.on&&(i.st===`chase`||s6(i,n)<10);for(let i of this.v.mir){if(!i.on){i.arm=0;continue}let o=i.x-ob(n.x),c=i.z-n.z,l=Math.hypot(o,c),u=(-Math.sin(n.yaw)*o-Math.cos(n.yaw)*c)/(l||1);if(i.arm||(i.arm=1,i.go=!(t.mirT>r.t)&&Math.random()<(t.mirN?.62:1)?t.mirN&&Math.random()<.22?2:1:0),!(!i.go||s||a.hide||this.cr)){if(i.go===1){let e=-o*i.nz+c*i.nx;if(-o*i.nx-c*i.nz>2.7||Math.abs(e)>i.w/2+.5)continue;let n=Math.abs(e)>.16?Math.sign(e):Math.random()<.5?1:-1,a=this.beside(i,n),s=()=>{if(this.cameo||!i.on)return;let[e,a]=this.beside(i,n);t.mirN++,t.mirT=r.t+eb(55,95),t.next=Math.max(t.next,10),i.ghost=!0,i.li=.001,this.v.anim.first=!0,this.v.g.group.visible=!1,this.cameo={mir:i,x:e,z:a,s:n,t:60,seen:0,off:0,up:0}};i.go=0,this.mirSee(i,a[0],a[1],1.4)?(this.surge(`flick`),this.later(.24,s)):s()}else if(l<3.4&&u>.86){if((t.mir+=e)>1.7){t.mir=0,i.go=0,t.mirN++,t.mirT=r.t+eb(60,100),i.ghost=!0;let e=-o/l,a=-c/l,s=Math.random()<.5?.4:-.4,u=n.x+e*.58+a*s,d=n.z+a*.58-e*s,f=this.cam.position,p=i.room===`hall`;this.cameo={old:i,x:u,z:d,t:1.15,mode:`near`,always:0,yaw:Math.atan2(-e,-a),look:E6(p?2*i.x-f.x:f.x,f.y,p?f.z:2*i.z-f.z),end:()=>{i.ghost=!1}},this.snd.play(`swell`,{vol:.7,dry:1,rate:2}),this.later(.75,()=>this.snd.play(`sting`,{vol:.75,dry:1})),this.later(1.12,()=>{i.ghost=!1,this.fkT=.3})}}else t.mir=Math.max(0,t.mir-e*.5)}}},beside(e,t){let n=ob(this.p.x),r=this.p.z,i=tb((n-e.x)*e.nx+(r-e.z)*e.nz-.06,.92,2.1),a=(n-e.x)*e.nz-(r-e.z)*e.nx+t*-.57;return[e.x+e.nx*i+e.nz*a,e.z+e.nz*i-e.nx*a]},mirSee(e,t,n,r){let i=this.cam.position,a=ab(this.p.x,this.p.z)+r,o=(i.x-e.x)*e.nx+(i.z-e.z)*e.nz,s=(t-e.x)*e.nx+(n-e.z)*e.nz;if(o<.1||s<.05)return!1;let c=o/(o+s),l=i.x+(t-2*s*e.nx-i.x)*c,u=i.z+(n-2*s*e.nz-i.z)*c,d=i.y+(a-i.y)*c;return Math.abs((l-e.x)*e.nz-(u-e.z)*e.nx)>e.w/2-.03||Math.abs(d-e.y)>e.h/2+.05?!1:ox.set(l,d,u).sub(i).normalize().dot(sx.set(0,0,-1).applyQuaternion(this.cam.quaternion))>.74&&o<6},girl(e,t){let n=this.v,r=t.mir,i=n.g.group,a=n.anim,o=this.cam.position,s=this.p,c=this.sim.s.ghost,l=this.snd,u=ab(s.x,s.z),d=()=>{r.ghost=!1,r.li=0,i.visible=!1,a.first=!0,this.cameo=null,t.hush&&this.lp.drone.set(.42,2)};if(t.t-=e,!r.on||t.t<0||this.me.hide||this.cr||c.on&&(c.st===`chase`||s6(c,s)<7.5))return d();let f=Math.hypot(ob(s.x)-t.x,s.z-t.z),p=this.mirSee(r,t.x,t.z,1.4)&&n.stat>.3;if(f<.34||f>3)return d();if(!t.seen&&!p&&([t.x,t.z]=this.beside(r,t.s)),p)t.seen+=e,t.off=0,t.seen>.2&&!t.hush&&(t.hush=1,l.dip(.25,.5,2.6),this.lp.drone.set(.1,.8)),t.seen>1.6&&!t.br&&(t.br=1,this.beat=1,l.play(`breath`,{vol:.5,pos:E6(t.x,u+1.5,t.z),ref:1,noocc:1,rate:.84})),t.seen>4.8&&(t.up+=e);else if(t.seen>.4&&(t.off+=e)>(t.up?.15:.55))return d();let m=Z(0,2.1,t.up),h=(o.x-r.x)*r.nx+(o.z-r.z)*r.nz,g=Math.atan2(-r.nx,-r.nz);i.visible=!1,i.position.set(t.x,u,t.z),i.rotation.set(0,g+.1*t.s,0),n.gh.k=nb(n.gh.k,0,4,e),a.update(e,{mode:`bow`,speed:0,look:t.up>.3?ox.set(o.x-2*h*r.nx,o.y,o.z-2*h*r.nz):null,over:{bw:1-m,grin:m*.9,sway:.3*(1-m)}}),a.steps.length=0;let _=a.headWorld;r.lp.set(_.x-r.nx*.42-r.nz*.3*t.s,_.y+.34,_.z-r.nz*.42+r.nx*.3*t.s),r.li=nb(r.li,.15+.1*m,1.6,e),t.up>2.5&&(l.play(`sting`,{vol:.7,dry:1}),this.surge(`out`),this.fear=Math.max(this.fear,.8),this.beat=1,d())}},xx=[[105.2,8,110.8,8],[125.2,8,130.8,8],[105.2,20,110.8,20],[205.2,7.85,210.6,7.85],[225.2,7.85,231,7.85],[205.2,17.85,210.6,17.85],[225.2,17.85,231,17.85],[18,12.2,18,17.8],[16.2,15,19.8,15],[8,12.2,8,17.8],[28,12.2,28,17.8],[15.4,8,20.6,8],[15.4,22,20.6,22],[5.2,8,10.8,8],[5.2,22,10.8,22],[25.2,8,30.8,8],[25.2,22,30.8,22]],Sx=Object.fromEntries(_2.map(e=>[e.id,e])),Cx={closet:`closet`,stall:`stall`,shower:`shower`,under:`under`},wx=e=>`#`+fv[e%4].toString(16).padStart(6,`0`),Tx=E6(),Ex=E6(),e5=E6(),t5=E6(),n5=new we,r5=E6(0,0,1),i5=e=>({closet:.02,stall:-.18,shower:-.12,under:.1+([`bunk`,`cbed`].includes(g2[e.prop].type)?.42:.25)})[e.kind],a5=class{constructor(e){this.g=e,this.v=e.v,this.l=[],this.pool={},this.el=W(`#nt`),this.pg=[],this.fr=0}beam(){this.bmG||=new rl(.62,.02,1,26,1,!0).translate(0,.5,0).rotateX(Math.PI/2);let e=new wo(this.bmG,new ml({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{k:{value:0}},vertexShader:`varying float u,e; void main(){ u=position.z; vec4 v=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); e=abs(dot(n,normalize(-v.xyz))); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying float u,e; uniform float k; void main(){ float a=pow(clamp(1.-u,0.,1.),2.2)*smoothstep(0.,.04,u)*pow(clamp(e,.001,1.),2.4); gl_FragColor=vec4(vec3(1.,.93,.80)*a*k,1.); }`}));return e.frustumCulled=!1,e.visible=!1,e.renderOrder=4,this.v.scene.add(e),e}make(e,t){let n=e+t,r=this.pool[n];r||(r=this.pool[n]=this.v.newKid(e,t-1),r.beam=this.beam()),r.a.first=!0,r.g.group.visible=!1,o0(r.g.meshes,!1);for(let e in r.g.meshes)r.g.meshes[e].visible=!0;return r}set(e){this.clear();for(let t of e){let e=document.createElement(`div`);e.className=`nm`,e.innerHTML=`<i></i><b></b><span></span>`,e.style.setProperty(`--c`,wx(t.s-1)),e.children[1].textContent=t.n,this.el.append(e),this.l.push({...t,id:`p`+t.s,k:this.make(t.w,t.s),x:0,z:0,yaw:0,pitch:0,sp:0,vx:0,vz:0,stp:0,hT:9,el:e,on:0,fk:1,o:-1})}try{for(let e of this.l)e.k.beam.visible=!0,this.v.r.compile(e.k.beam,this.v.cam,this.v.scene),e.k.beam.visible=!1}catch{}}clear(){for(let e of this.l)e.k.g.group.visible=e.k.beam.visible=!1,e.el.remove();this.l=[];for(let e of this.pg)e.el.remove();this.pg=[],c0.uTn.value=0}get(e){return this.l.find(t=>t.id===e)}name(e){return e===this.g.id?this.g.name:this.get(e)?.n||`隊友`}head(e){let t=this.get(e);return t?t.hd||=E6():null}line(e){for(let e of this.ln||[])e.k.g.group.visible=e.k.beam.visible=!1;this.ln=e&&e.map((e,t)=>{let n=(this.ln||[]).find(t=>t.s===e.s&&t.w===e.w);return n?{...n,i:t}:{...e,i:t,k:this.make(e.w,e.s),t:0,lk:eb(2,5)}}),e||(c0.uTn.value=0)}lineTick(e,t,n){if(!this.ln)return;let r=this.v.cam.position,i=n?[[2.25,.2],[2.95,-.46],[3.55,.1]]:[[1.95,.5],[2.7,-.5],[3.3,.42]],a=0;for(let n of this.ln){let o=n.k,s=o.g.group,[c,l]=i[n.i%3];n.t+=e,n.lk-=e,n.lk<-2.4&&(n.lk=eb(3,8));let u=r.x+c,d=15+l,f=Math.atan2(r.x-u,r.z-d),p=t<.5||n.lk<0;s.visible=!0,s.position.set(u,0,d),s.rotation.set(0,f+(n.i%2?.35:-.4),0),o.a.update(e,{mode:`stand`,speed:0,torch:1,fear:p?.4:.1,look:p?null:r,yaw:p?(n.i%2?-1:1)*.9:0,aim:[n.i%2?-.1:.1,.62]}),o.a.steps.length=0,this.v.kidTorch(o,1);let m=o.beam;m.visible=!1;let h=o.t.getWorldPosition(Tx),g=e5.set(0,0,-1).applyQuaternion(o.t.getWorldQuaternion(n5)),_=t>.5?Math.min(1,n.t*1.5):t>0?.4:0;o.glow.material.opacity=_,c0.uTp.value[a].set(h.x+g.x*.17,h.y+g.y*.17,h.z+g.z*.17,1.5*_),c0.uTd.value[a].set(g.x,g.y,g.z,4),a++}c0.uTn.value=a}hidden(){for(let e of this.l)e.k.g.group.visible=e.k.beam.visible=!1,this.tag(e,0);c0.uTn.value=0}tick(e){let t=this.g,n=t.co,r=this.v,i=t.sim.s,a=i.ghost,o=r.cam,s=o.position,c=t.snd,l=r.mir.some(e=>e.on);if(this.fr++,t.cut||t.win){this.hidden();return}o.getWorldDirection(t5);let u=0,d=Math.cos(Math.min(1.35,(o.fov*Math.max(1,o.aspect)*.5+12)/57.3));for(let o of this.l){let f=i.players[o.id],p=n.mt[o.s],m=o.k,h=m.g.group,g=a.st===`catch`&&a.cv===o.id&&a.on,_=f.hide&&Sx[f.hide];if(!p||!p.ok&&!o.seen||f.out||!f.alive&&!g){h.visible=m.beam.visible=!1,this.tag(o,0),o.on=0,o.dead=1;continue}o.seen=1,o.hw!==f.hide&&(o.hw=f.hide,o.hT=0),o.hT+=e;let v=p.x,y=p.z,b=p.f&32?`crawl`:p.f&1||t2(p.x,p.z)<1.8?`crouch`:`stand`,x=p.yaw+Math.PI,S=null,C=!0;if(_){if(b=Cx[_.kind],v=_.x,y=_.z,S=_.rot*Math.PI/2,_.kind===`closet`&&(C=o.hT<.55||r.hm[_.id].v>.08),o.hT<.42){b=_.kind===`under`?`crouch`:`stand`;let e=S,t=Z(0,.42,o.hT),n=_.kind===`under`?1.1:.75;v=_.x+Math.sin(e)*n*(1-t),y=_.z+Math.cos(e)*n*(1-t)}}else(t.mode===`intro`||i.t<4&&!i.free)&&(b=`scared`);if(g){if(b=a.tow?`drag`:`scared`,a.tow){let e=a.x,t=a.z,n=Math.atan2(f.x-e,f.z-t);v=e+Math.sin(n)*.98,y=t+Math.cos(n)*.98,S=n+Math.PI}else v=f.x,y=f.z,S=Math.atan2(a.x-f.x,a.z-f.z)}G(v)!==G(o.x)&&Math.hypot(ob(v)-ob(o.x),y-o.z)<2.2&&(o.x=ob(o.x)+100*G(v));let w=o.dead||Math.hypot(v-o.x,y-o.z)>2.2;o.dead=0;let T=o.x,E=o.z;if(w)o.x=v,o.z=y,o.vx=o.vz=0,o.by=S??x,m.a.first=!0,o.dy=p.yaw,o.dp=p.pitch;else{let t=1-Math.exp(-e*(g?24:20));o.x+=(v-o.x)*t,o.z+=(y-o.z)*t,o.vx=nb(o.vx,(o.x-T)/Math.max(e,.001),14,e),o.vz=nb(o.vz,(o.z-E)/Math.max(e,.001),14,e)}o.dy+=ib(p.yaw-o.dy)*(1-Math.exp(-e*15)),o.dp=nb(o.dp,p.pitch,15,e);{let t=ib((S??x)-o.by);o.by+=t*(1-Math.exp(-e*(S===null?Math.abs(t)>.6?9:4:9)))}let D=Math.hypot(o.vx,o.vz),O=Math.sin(o.by),ee=Math.cos(o.by),k=o.vx*O+o.vz*ee,A=ob(o.x),te=t.near3(o.x,o.z);{let t=ab(o.x,o.z);o.wy=w||Math.abs(t-o.wy)>1.2?t:nb(o.wy,t,18,e)}let j=o.wy,M=te?Math.hypot(A-s.x,o.z-s.z):99,ne=c2(o.x,o.z)||`hall`,re=te&&(!r.vis||r.vis.has(ne)),ie=((A-s.x)*t5.x+(o.z-s.z)*t5.z)/(M||1)>d*Math.hypot(t5.x,t5.z)||M<2.4||l;o.d=M;let N=p.f&8&&!_&&!g?1:0;if(!_&&!g&&D>.25){o.stp+=Math.hypot(o.x-T,o.z-E);let e=p.f&2;if(o.stp>(e?1.12:p.f&1?.62:.78)){o.stp=0;let n=u2(o.x,o.z);s6(o,t.p)<15&&c.play(p.f&32?`crawl`:n?i0(`splash`,3):i0(`step`,4),{vol:e?.62:p.f&1?.1:.32,rate:eb(.86,.98),pos:Q(o.x,.1,o.z),ref:1.7}),n&&r.ripple(o.x,o.z,e?1.2:.8)}}h.visible=C&&re&&ie&&M<27&&(M>.33||!!_),h.position.set(A,j,o.z),h.rotation.set(0,o.by,0);let ae=o.hd||=E6();if(ae.set(A,j+(_?_.kind===`under`?.3:1.35:g&&a.tow?.3:p.f&1?.95:1.5),o.z),h.visible){let n=M>(o.fr?4.6:5.6);o.fr!==n&&(o.fr=n,o0(m.g.meshes,n));let r=M>16?3:M>9?2:1;if(o.ac=(o.ac||0)+e,m.a.first||this.fr%r===o.s%r){let e=a.st===`chase`&&a.tg===o.id;m.a.update(o.ac,{mode:b,speed:g?0:Math.abs(k)>D*.4?Math.sign(k)*D:D,yaw:ib(x-o.by),pitch:o.dp,torch:N,fear:_||e||g?.75:t.mode===`intro`?.6:0,lift:g&&a.tow?.8:0,look:g&&!a.tow?sb(a.x,1.6,a.z):null,gnd:v7(o.x,A,o.z,j,o.by)}),o.ac=0,m.a.steps.length=0}if(_&&o.hT>.42){let e=_.rot*Math.PI/2,t=i5(_),n=m.a.headWorld;h.position.x+=ob(_.x)+Math.sin(e)*t-n.x,h.position.z+=_.z+Math.cos(e)*t-n.z,h.updateMatrixWorld(!0)}this.v.kidTorch(m,N);{let e=!g&&!_&&f.inv.some(e=>e.kind===`fuel`);e&&!m.can&&(m.can=this.v.W.make(`it_fuel`,!1),h.add(m.can)),m.can&&(m.can.visible=e,e&&(m.g.by.f21L.getWorldPosition(Ex),h.worldToLocal(Ex),m.can.position.set(Ex.x+.02,Ex.y-.37,Ex.z),m.can.rotation.y=1.45))}ae.copy(m.a.headWorld),_&&o.hT>.42&&ae.set(h.position.x,ae.y,h.position.z);let i=M<7&&!_;if(o.sh!==i){o.sh=i;for(let e in m.g.meshes)e!==`eyes`&&(m.g.meshes[e].castShadow=i)}}if(m.beam.visible=!1,N&&M<26){let n=Math.cos(o.dp),i=e5.set(-Math.sin(o.dy)*n,Math.sin(o.dp),-Math.cos(o.dy)*n);h.visible&&m.t.visible?m.t.getWorldPosition(Tx).addScaledVector(i,.17):Tx.set(A+i.x*.4,j+(p.f&1?.75:1.22),o.z+i.z*.4);let c=o.x-A,l=x6(Tx.x+c,Tx.y-ab(Tx.x+c,Tx.z),Tx.z,i.x,i.y,i.z,15,t.open);a.on&&s6(a,o)<7&&Math.random()<.12&&(o.fk=eb(.1,.7)),o.fk=nb(o.fk,1,9,e);let d=c2(Tx.x+c+i.x*l*.8,Tx.z+i.z*l*.8)||ne;if(u<3&&(re||!r.vis||r.vis.has(d))&&(c0.uTp.value[u].set(Tx.x,Tx.y,Tx.z,2.6*o.fk),c0.uTd.value[u].set(i.x,i.y,i.z,l+.25),u++),h.visible||re){let e=m.beam,t=Math.min(4.6,l);e.visible=!0,e.position.copy(Tx),e.quaternion.setFromUnitVectors(r5,i),e.scale.set(t*.62,t*.62,t);let n=Ex.copy(s).sub(Tx).normalize().dot(i);e.material.uniforms.k.value=.05*o.fk*(1+1.2*tb(n,0,1)),m.glow.material.opacity=o.fk*(.35+2.2*tb(n,0,1)**6),m.glow.scale.setScalar(.3+.55*tb(n,0,1)**8)}}this.tag(o,1,f,p)}c0.uTn.value=u,this.spread(),this.pings(e)}spread(){let e=this.l.filter(e=>e.o>.1&&e.sx!==void 0).sort((e,t)=>t.sy-e.sy);e.forEach((t,n)=>{let r=t.sy;for(let i of e.slice(0,n))Math.abs(i.sx-t.sx)<74&&Math.abs(i.fy-r)<18&&(r=i.fy-18);t.up=nb(t.up||0,r-t.sy,10,.03),t.fy=r});for(let e of this.l)if(e.sx!==void 0&&e.o>0){let t=`translate3d(${e.sx.toFixed(1)}px,${(e.sy+(e.up||0)).toFixed(1)}px,0) translate(-50%,-100%)`;e.tr!==t&&(e.el.style.transform=e.tr=t)}}at(e,t){Tx.copy(e).project(this.v.cam);let n=Tx.z>1,r=Tx.x,i=Tx.y;if(n&&(r=-r,i=-i),t&&(n||Math.abs(r)>.9||Math.abs(i)>.8)){let e=Math.max(Math.abs(r)/.9,Math.abs(i)/.8,.001);r/=e,i/=e}else if(n||Math.abs(r)>1.15||Math.abs(i)>1.15)return null;return r=(r*.5+.5)*l1.w,i=(.5-i*.5)*l1.h,t?[tb(r,78,l1.w-88),tb(i,96,l1.h-24)]:[r,i]}tag(e,t,n,r){let i=0,a=null;if(t&&!n.out&&(Ex.copy(e.hd),Ex.y+=n.hide?.25:.3,a=this.at(Ex))){let t=this.g.E,n=e.d<16&&p6(t.x,t.y,t.z,e.x,Math.max(.6,e.hd.y-e.wy),e.z,this.g.open);e.lo=nb(e.lo||0,+!!n,6,.03),i=rb(.34,.95,e.lo)*tb(1.6-Math.min(e.d,Ex.distanceTo(this.v.cam.position))/22,0,1)}let o=e.el;if(a&&(e.sx=a[0],e.sy=a[1]),i=Math.round(i*20)/20,e.o!==i&&(o.style.opacity=e.o=i),!t)return;let s=n.away?`不在`:r.sil>1800?`連線不穩`:G(n.x)===this.g.lay?n.hide?`躲著`:``:by[G(n.x)];e.w!==s&&(e.w=s,o.children[2].textContent=s)}ping(e){let t=this.pg.find(t=>t.id===e.pid);t&&(t.el.remove(),this.pg.splice(this.pg.indexOf(t),1));let n=document.createElement(`div`);n.className=`pg`+(e.k===`ghost`?` r`:``),n.innerHTML=`<i><svg viewBox="0 0 24 24"></svg></i><b></b><span></span>`,n.querySelector(`svg`).innerHTML={ghost:`<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="2.600"/>`,help:`<path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2.500"/>`,here:`<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>`,item:`<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>`}[e.k]||``,n.style.setProperty(`--c`,wx(e.pid[1]-1)),n.children[1].textContent=e.pid===this.g.id?e.w:`${this.name(e.pid)}：${e.w}`,this.el.append(n),n.offsetWidth,n.classList.add(`on`),this.pg.push({id:e.pid,k:e.k,x:e.x,z:e.z,p:sb(e.x,(e.y??1.2)+({ghost:.52,here:.55,help:.5,item:.12}[e.k]||0),e.z),t:7,el:n})}pings(e){let t=this.v.cam.position;for(let n=this.pg.length-1;n>=0;n--){let r=this.pg[n];if(r.t-=e,r.t<.35&&r.el.classList.remove(`on`),r.t<=0){r.el.remove(),this.pg.splice(n,1);continue}let i=this.at(r.p,1),a=Math.round(r.p.distanceTo(t));r.el.style.transform=`translate3d(${i[0].toFixed(1)}px,${i[1].toFixed(1)}px,0) translate(-50%,-100%)`;let o=G(r.x),s=o===this.g.lay?a>1?a+` 公尺`:``:by[o];r.dt!==s&&(r.el.children[2].textContent=r.dt=s)}}},o5=Object.fromEntries(_2.map(e=>[e.id,e])),s5=X.block,c5=[`零`,`一`,`兩`,`三`,`四`],l5=E6(),u5=E6(),d5=E6(),f5=E6(),p5=e=>e.length<2?e.join(``):e.slice(0,-1).join(`、`)+`和`+e.at(-1),m5={hunted(){let e=this.sim.s.ghost.tg;return!this.co||!e||e===this.id},inCell(){return!!this.co&&Object.values(this.sim.s.players).some(e=>e!==this.me&&e.alive&&!e.away&&this.sim.locked(e))},swap(e){this.sim=e,this.me=e.s.players[this.id]},blockAt(e){let t=e?s5.dx:0;this.bk.x0=s5.x-.45+t,this.bk.x1=s5.x+.45+t},coTick(e){let t=this.co,n=this.sim.s;t.note=this.mode===`note`||this.mode===`pause`,this.mode===`play`&&!this.win?this.control(e):this.me.alive&&!this.win&&this.sim.input(this.id,{mv:0,run:0,hold:0,cr:this.p.cr,light:this.me.hide?0:this.p.light,yaw:this.p.yaw,pitch:this.p.pitch});let r=this.freezeSim?[]:t.step(Math.min(e,.05),this.mode!==`intro`);g6.gate=n.open;for(let e of r)if(this.on(e),!this.co)return;this.mode===`play`&&n.open&&n.phase===`play`&&this.me.alive&&!this.win&&!this.cut&&this.p.z>30.12&&(this.me.x=this.p.x,this.me.z=31,this.startWin()),this.wait&&this.waitTick(e),this.backing&&(this.backT+=e)>8&&(this.backing=0,this.onGone&&this.onGone())},apart(e){let t=this.p,n=this.sim.s;for(let r of this.mates.l){let i=n.players[r.id];if(!i.alive||i.out||i.hide||!r.seen)continue;let a=t.x-r.x,o=t.z-r.z,s=Math.hypot(a,o);if(s>.56)continue;s<.02&&(a=r.s>this.co.me?.02:-.02,o=.01,s=.022);let c=Math.min(1.1,(.56-s)*6)*Math.min(e,.05)/s;t.x+=a*c,t.z+=o*c}},coBack(){this.sq=null,this.wake.on=0,this.lid=void 0,this.post.lid.value=0,this.mode=`play`,this.fade(0,.8),this.inp.set(!0),this.inp.lock(),this.ui.el.hud.classList.add(`on`),this.backing=1,this.backT=0},coSync(){let e=this.sim.s,t=this.p,n=this.me;this.v.scrib(e.scrib,this.tour),this.blockAt(e.block),this.backing&&(this.backing=0,Object.assign(t,{x:n.x,z:n.z,yaw:n.yaw,pitch:0,light:0,cr:0}),n.out&&this.waitOut()),n.alive||n.out||this.cut||e.phase!==`play`||this.sim.act(this.id,{t:`respawn`})},mateOn(e,t){let n=this.snd,r=this.ui,i=this.sim.s,a=i.ghost,o=this.p,s=e.pid,c=s===this.id,l=s&&i.players[s],u=s?this.mates.name(s):``,d=(e=1.2)=>Q(l.x,e,l.z),f=l?s6(l,o):99,p=a.on?s6(a,o):99,m=this.sim.locked(this.me);switch(e.type){case`sync`:return this.coSync(),!0;case`hideseen`:return r.toast(`她看到你躲進來了`,2,1),!0;case`ping`:if(this.mates.ping(e),n.play(`ping`,{vol:c?.5:1,dry:1,rate:e.k===`ghost`?.72:1}),!c)try{navigator.vibrate&&navigator.vibrate(e.k===`ghost`?[25,40,25]:18)}catch{}return!0;case`away`:return r.toast(e.q?`${u}離開了`:`${u}斷線了，先等他回來`,3),!0;case`back`:return r.toast(`${u}回來了`,2.2),!0;case`hand`:return r.toast(`${this.mates.name(e.from)}不在，身上的${p5(e.kinds.map(e=>c8[e]))}先給${c?`你`:u}`,4.4),!0;case`visit`:case`peekcell`:case`leave`:return!m;case`lunge`:return!m&&(n.play(`bang`,{vol:1,pos:Q(13.05,1.4,14.1),ref:3}),!0);case`escaped`:return this.escT>i.t-20||(this.escT=i.t,!1);case`gateopen`:n.play(`gate`,{vol:1,pos:Q(18,1.2,29.8),ref:5}),this.surge(`hit`),r.toast(`大門開了，快跑出去`,4,1);try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch{}return!0;case`out`:return c||r.toast(`${u}跑出去了`,2.6),!0;case`won`:return this.wonE=e,this.wait?this.end(!0):this.win||this.shutOut(),!0;case`lost`:return this.lostE=e,c||this.coLost(),!0;case`taken`:return(p<14||f<14)&&this.surge(`out`),!0;case`tow`:return c||n.play(`dragbody`,{vol:.8,pos:d(.2),ref:2.6}),!0;case`turn`:return c?(this.lp.chase.set(.66,.3),n.play(`hit`,{vol:.7,dry:1}),this.shock=.4,r.toast(`她換追你了`,2.4,1)):(this.lp.chase.set(.14,.8),r.toast(`她改追${u}`,2.4,1)),!0;case`unhide`:c&&e.no&&r.toast(`有人先躲進去了`,2);break;case`respawn`:this.blockAt(0)}if(!s||c)return!1;let h=(e,t={})=>n.play(e,{vol:.7,pos:d(),ref:2,...t});switch(e.type){case`need`:case`battery`:case`sniff`:return!0;case`drink`:return h(`drink`,{vol:.5}),!0;case`saltset`:return h(`salt`,{vol:.6}),!0;case`drop`:return h(`can_drop`,{vol:.9}),!0;case`dollwake`:return n.play(`dcrack`,{vol:.9,pos:Q(i.doll.x,1.6,i.doll.z),ref:2.4}),this.later(1.2,()=>this.tip(`doll`,`${u}拿走了模型肚子裡的鑰匙，它會動了`,4,1)),!0;case`pour`:return r.toast(i.fuses<i.need?`${u}把汽油倒進去了，還差${c5[i.need-i.fuses]}根保險絲`:`發電機有油了，去合上總開關`,3),!0;case`cut`:return h(`chain`,{vol:1,ref:4}),n.play(e.id===`SB`?`gate2`:`bargate`,{vol:.9,pos:d(),ref:3,delay:.6}),r.toast(e.id===`SB`?`${u}剪斷鏈子了，往地下室的門開了`:`${u}剪開鐵籠了`,3),!0;case`bellring`:n.play(`bell`,{vol:.9,dry:1}),this.surge(`hit`),this.shock=.4,this.lp.chase.set(.34,1),r.toast(`${u}敲了放學鐘，${Math.round(e.t)} 秒內到一樓大門`,4.6,1);try{navigator.vibrate&&navigator.vibrate([80,60,80,60,160])}catch{}return!0;case`dollgrab`:return f<24&&n.play(`dscream`,{vol:1,pos:d(1.6),ref:5}),r.toast(`${u}被人體模型抱住了`,2.8,1),!0;case`locked`:return h(`locked`,{vol:.5}),!0;case`box`:return h(C5(e.id),{vol:.7}),!0;case`crawl`:return h(`crawl`,{vol:.5}),!0;case`unlock`:return h(`unlock`),r.toast(`${u}打開了器材室`,2.6),!0;case`unlatch`:return n.play(`latch`,{vol:.9,pos:Q(13.05,1.1,14.1),ref:3}),m&&r.toast(`${u}來放你出去了`,2.8),!0;case`block`:return n.play(`drag_cab`,{vol:.8,pos:Q(s5.x,.8,s5.z),ref:2.4}),this.blockAt(1),!0;case`take`:return h(`p_`+e.kind,{vol:.8}),[`key`,`fuse`,`cutter`,`fuel`,`bkey`].includes(e.kind)&&r.toast(`${u}拿到${c8[e.kind]}`,2.6),!0;case`fuse`:return h(`fuse`,{vol:.9,ref:3}),f<14&&this.surge(`flick`),r.toast(e.n<i.need?`${u}裝上保險絲，還差${c5[i.need-e.n]}根`:i.fuel?`保險絲齊了，去合上總開關`:`保險絲齊了，還差汽油`,3),!0;case`code`:return!e.ok&&(n.play(`code_no`,{vol:.8,pos:Q(20.35,1.35,29.8),ref:3}),r.toast(`${u}按錯密碼，聲音傳出去了`,2.8,1),!0);case`clockset`:return this.clockM(e),!0;case`gasp`:return h(`gasp`,{ref:1.6}),!0;case`radio`:return n.play(`pa_start`,{vol:.55,pos:Q(e.x,2.4,e.z),ref:6}),!0;case`heard`:return p<12&&n.play(`growl`,{vol:.5,pos:t,rate:.8}),!0;case`hide`:case`unhide`:{let t=o5[e.id],r=this.v.hm[e.id],i=t.kind===`shower`,a=T5(t),o=()=>Q(t.x,1.1,t.z);n.play(a[0],{vol:.75,pos:o(),ref:1.8}),r.t=1,r.sp=5.4;let s=e.type===`unhide`;return a[1]&&this.later(s?.9:.56,()=>n.play(a[1],{vol:.65,pos:o(),ref:1.8})),this.later(s?.7:.46,()=>{r.sp=3.2,r.t=(s||t.kind===`stall`||i)&&r.rest||0}),!0}case`ext`:return n.play(`spray`,{vol:1,pos:d(),ref:3}),this.v.puff({x:l.x,z:l.z,yaw:l.yaw},a,e.hit),e.hit&&(n.play(`spotted`,{vol:.9,pos:t,rate:1.3,ref:4}),this.lp.chase.set(0,.5),r.toast(`${u}噴到她了，快跑`,2.6,1)),!0;case`spotted`:return n.play(`spotted`,{vol:.75,pos:t,ref:4.5}),r.toast(`她在追${u}`,2.8,1),this.lp.chase.set(.14,.8),p<9&&(this.surge(`flick`),this.shock=.25),!0;case`lost_sight`:return this.lp.chase.set(0,1.6),r.toast(`${u}甩開她了`,2.2),!0;case`peek`:return n.play(`scratch`,{vol:.7,pos:t,ref:1.6}),!0;case`missed`:return!0;case`charm`:return n.play(`charm`,{vol:.9,pos:d(),ref:3}),f<12&&this.surge(`hit`),r.toast(`${u}的護身符碎掉了`,3,1),!0;case`caught`:return n.play(`scream1`,{vol:.9,pos:d(1.4),ref:6}),f<13&&(this.surge(`hit`),this.shock=.4),this.lp.chase.set(0,.5),e.last||r.toast(`${u}被她抓走了`,3.2,1),!0;case`respawn`:return n.play(`celldoor`,{vol:.9,pos:Q(13.05,1.1,14.1),ref:3}),m||r.toast(`${u}被關回禁閉室，去外面拉開門閂`,4),!0}return!1},towView(e){let t=this.sim.s,n=t.ghost,r=this.v,i=r.g.group,a=r.anim,o=t.players[n.cv],s=this.mates.get(n.cv),c=s&&s.k,l=c&&c.g.group.visible,u=ob(o.x),d=this.gw,f=Math.atan2(u-this.gx,o.z-this.gz),p=Math.sin(f),m=Math.cos(f);i.rotation.set(0,f,0);let h=this.mates.head(n.cv)||f5.set(u,d+1.4,o.z);n.tow?(l?(u5.setFromMatrixPosition(c.g.by.footL.matrixWorld),d5.setFromMatrixPosition(c.g.by.footR.matrixWorld)):(u5.set(this.gx+p*.3-m*.12,d+.3,this.gz+m*.3+p*.12),d5.set(this.gx+p*.3+m*.12,d+.3,this.gz+m*.3-p*.12)),a.update(e,{mode:`drag`,back:1,look:h,head:l5.set(this.gx+p*.5,d+1.06,this.gz+m*.5),speed:(n.v||0)*.9,hands:{L:d5,R:u5}})):a.update(e,{mode:`shriek`,look:h,speed:0,hands:{L:u5.set(u-p*.1+m*.24,d+1.34,o.z-m*.1-p*.24),R:d5.set(u-p*.1-m*.24,d+1.34,o.z-m*.1+p*.24)},over:{reach:1}}),r.gh.x=this.gx,r.gh.z=this.gz,r.gh.y=d,r.gh.k=.8,r.gh.f=eb(.3,.7);for(let e of a.steps.splice(0))this.snd.play(i0(e===`heel`?`heel`:`drag`,3),{pos:Q(n.x,.1,n.z),vol:.8,ref:2.6})},shout(){let e=this.sim.s,t=e.ghost,n=this.me,r=this.p;if(!n.alive||this.cut||this.win)return;let i=s6(t,r),a=this.focus,o;o=t.on&&t.st!==`gone`&&(i<22&&this.seenBy(t.x,t.z,1.5)||t.st===`chase`&&this.hunted()&&i<14)?{k:`ghost`,w:`她在這`,x:t.x,y:1.5,z:t.z}:this.sim.locked(n)&&e.t>14?{k:`help`,w:`來放我出去`,x:13.05,y:1.2,z:14.1}:a&&a.key&&a.key[0]===`i`&&this.v.im[a.key.slice(1)]?{k:`item`,w:`這裡有${c8[this.v.im[a.key.slice(1)].it.kind]}`,x:a.x,y:a.y+.1,z:a.z}:{k:`here`,w:`來我這裡`,x:r.x,y:1.3,z:r.z},this.sim.act(this.id,{t:`ping`,...o})!==!1&&(this.tips.ping=1,o.k===`ghost`&&this.tip(`png`,`隊友看得到記號，但是她也聽到你了`,3,1))},coHud(){let e=this.sim.s,t=e.ghost;for(let n of this.mates.l){let r=e.players[n.id],i=r.out?[`出去了`,`g`]:r.away?[this.co.left?.[n.s]?`離開了`:`斷線`,`d`]:r.alive?t.on&&t.st===`chase`&&t.tg===n.id?[`她在追`,`r`]:this.sim.locked(r)?[`關在牢裡`,`y`]:r.hide?[`躲著`,``]:G(r.x)===this.lay?[``,``]:[by[G(r.x)],``]:[`被抓走了`,`r`];this.ui.mate(n.s,i[0],i[1])}},coMap(){let e=this.sim.s;return{mates:this.mates.l.filter(t=>{let n=e.players[t.id];return n.alive&&!n.out&&!n.away}).map(t=>({x:t.x||e.players[t.id].x,z:t.z||e.players[t.id].z,c:wx(t.s-1),n:t.n,s:t.s})),pings:this.mates.pg.map(e=>({x:e.x,z:e.z,r:e.k===`ghost`})),me:wx(this.co.me-1)}},waitOut(){this.wait={t:0},this.mode=`out`,this.black=this.blackT=1,this.inp.set(!1),this.ui.el.hud.classList.remove(`on`),this.lp.drone.set(.2,1),this.lp.rain.set(.35,1),this.lp.chase.set(0,.5),this.ui.scr(`wait`),this.waitTick(0)},waitTick(e){let t=this.sim.s,n=this.wait;n.t+=e;let r=Object.values(t.players).filter(e=>e!==this.me&&!e.out&&!e.away).map(e=>this.mates.name(e.id));this.ui.wait(r.length?`${p5(r)}還在裡面`:`大家都出來了`,t.exit>0?Math.ceil(t.exit):``),this.black=this.blackT=1},dropCut(){if(!this.cut)return;this.cut=null,this.bodyOff();let e=this.v;e.g.group.visible=!1,e.sl.intensity=0,e.rim=null,e.anim.first=!0,this.ui.scr(`over`,!1),this.black=this.blackT=1},shutOut(){this.dropCut(),this.ui.shut(),this.mode=`gone`,this.inp.set(!1),this.snd.play(`slam`,{vol:1.2,pos:Q(18,1.2,29.8),ref:6}),this.snd.play(`latch`,{vol:1,dry:1,delay:.5}),this.lp.chase.set(0,.3),this.surge(`long`),this.ui.toast(`大門鎖上了`,2.4,1),this.later(1.5,()=>this.fade(1,1)),this.later(3,()=>this.end(!0))},coLost(){this.dropCut(),this.ui.shut(),this.mode=`gone`,this.inp.set(!1),this.lp.chase.set(0,.3),this.surge(`long`),this.snd.play(`g_laugh`,{vol:.8,dry:1,delay:.5}),this.later(1.2,()=>this.fade(1,.9)),this.later(3,()=>this.end(!1))},coEnd(e){let t=this.sim.s,n=this.co,r=`${Math.floor(t.t/60)} 分 ${Math.floor(t.t%60)} 秒`,i=e=>this.mates.name(e),a=Object.keys(t.players);this.dropCut(),this.mode=`over`,this.wait=this.win=null,this.inp.set(!1),this.ui.scr(`wait`,!1),this.ui.el.hud.classList.remove(`on`),this.mates.hidden(),this.black=this.blackT=1,this.lp.chase.set(0,.6),this.lp.buzz.set(0),this.lp.drone.set(.25,1);let o=this.tour?``:`。被抓次數：${a.map(e=>`${i(e)} ${t.players[e].strikes}`).join(`、`)}`;if(e){let e=this.wonE||{out:a.filter(e=>t.players[e].out),left:[]},n=e.left.filter(e=>!t.players[e].out),s=e.out.includes(this.id);this.ui.over({win:1,end:1,co:1,title:s?`放學了`:`留校察看`,text:`${p5(e.out.map(i))}走出了校門。${n.length?`
${p5(n.map(i))}沒有趕上，大門又鎖上了。`:`
沒有人被留下來。`}
${t.floors===1?`一層樓`:`三層樓`}，${t8[t.diff].name}，${r}${o}`}),s||this.later(1.6,()=>this.snd.play(`g_come`,{vol:.8,dry:1}))}else{let e=this.lostE?.pid;this.ui.over({end:1,co:1,title:`退學`,n:this.sim.d.strikes,max:this.sim.d.strikes,text:`${e?`最後一個叉是${i(e)}的。`:``}全班一起退學。
你們在學校待了 ${r}${o}`})}n.end(),this.onEnd&&this.onEnd()}},h5=Object.fromEntries(_2.map(e=>[e.id,e])),g5=Object.fromEntries(f2.map((e,t)=>[e.id,t])),_5=Object.fromEntries(h2.map(e=>[e.id,e]));_5.LD={id:`LD`,p:[X.ladder.x,X.ladder.z],q:[X.ladder.bx,X.ladder.bz],ladder:1},_5.DR={id:`DR`,p:[X.drop.x+.95,X.drop.z],q:[X.drop.bx,X.drop.bz],drop:1};var v5=X.block,y5=1.75;g5.SB,g5.SU;var b5=()=>document.body.classList.contains(`pc`),x5={tdesk:`drawer`,filecab:`fdrawer`,cab:`cab`,box:`carton`,bin:`binlid`},S5={bk:[`strain`,.8],tk:[`pour`,.8],fz:[`ratchet`,.7],bl:[`ratchet`,.7],rd:[`torch`,.6],drp:[`cloth`,.5],cut:[`cutting`,.8],key:[`p_key`,.4]},C5=e=>x5[v2.find(t=>t.id===e).kind],w5=(e,t)=>e.look===`bars`?`bargate`:e.look===`gate2`?`gate2`:(e.look===`steel`?`sdoor`:`door`)+ +!t,T5=e=>({closet:[`closet0`,`closet1`],stall:[`stall0`,`stall1`],shower:[`cloth`],under:[`crawl`]})[e.kind],E5=E6(),e7=E6(),t7=new we,n7=class{constructor(e,t,n,r,i){Object.assign(this,{v:e,snd:t,ui:n,inp:r,opt:i}),this.mode=`off`,this.cam=e.cam,this.post=e.post.u,this.t=0,this.black=1,this.blackT=1,this.blackK=1.6,this.pw=[],this.lat=[],t.occ=(e,t)=>this.sim?this.occ(e,t):0,this.id=`me`,this.co=null,this.lay=0,this.E=E6(),this.mates=new a5(this)}get sway(){return{off:0,low:.28,full:1}[this.opt.sway]??.28}get tour(){return!!this.sim&&this.sim.d.ghost===0}get mini(){return!!this.sim&&this.sim.mini}get fz(){return this.mini?X.fuse1:X.fuse}open=e=>this.sim.s.doors[e].o;occ(e,t){let n=this.p;return!n||Math.hypot(n.x-e,n.z-t)<1.2||p6(n.x,1.6,n.z,e,1.6,t,this.open)?0:G(n.x)===G(e)?S6(n.x,n.z,e,t)?1:2:3}eye(){let e=this.cam.position,t=e.x+100*this.lay;return this.E.set(t,e.y-ab(t,e.z),e.z)}near3(e,t){let n=this.p;return G(e)===G(n.x)||_7(e,t)&&_7(n.x,n.z)}loops(){let e=this.snd;this.lp||={drone:e.loop(`drone`,{vol:0,dry:1}),rain:e.loop(`rain`,{vol:0}),chase:e.loop(`chase`,{vol:0,dry:1}),buzz:e.loop(`buzz`,{vol:0})}}mute(e){this.ui.el.hud.classList.toggle(`mute`,e)}fade(e,t=1.6){this.blackT=e,this.blackK=t}later(e,t){this.lat.push({t:e,f:t})}seq(e){this.sq=e.map(([e,t])=>({t:e,f:t})),this.sqT=0}tip(e,t,n=4.2,r){this.tips[e]||(this.tips[e]=1,this.ui.toast(t,n,r))}menu(){this.co=null,this.id=`me`,this.mates.clear(),this.gFar=!1,o0(this.v.g.meshes,!1),g6.gate=0,this.sim=new tx({seed:7,ghost:!1});let e=this.sim.s;e.doors.forEach((e,t)=>e.o=+!![`G4`,`Z3`,`H1`].includes(f2[t].id)),this.p={x:10.2,z:15},this.lay=0,cb.x=10.2,cb.z=15,this.me=null,this.ambOff(),this.v.setItems([]),this.v.mode1(!1),this.v.setBoards(e,``),this.v.scrib([]),this.mode=`menu`,this.mt=0,this.mg={d:15,n:5,lk:0},this.v.setKid(this.opt.who),this.fade(0,.8),this.ui.el.hud.classList.remove(`on`),this.v.students(null,null,!1),this.resetFx(),this.v.doll&&(this.v.doll.m.visible=!1),this.lp&&(this.lp.chase.set(0),this.lp.drone.set(.55),this.lp.rain.set(.1),this.lp.buzz.set(.05))}menuTick(e){this.mt+=e;let t=this.mt,n=this.cam,r=this.mg,i=this.v.g.group;n.fov=this.v.baseFov*.86,n.updateProjectionMatrix(),n.position.set(9.75+Math.sin(t*.11)*.12,1.4,15.12+Math.sin(t*.17)*.05),n.rotation.set(-.02,-Math.PI/2+.04+Math.sin(t*.13)*.035,0),r.n-=e;let a=1;r.n<.55&&r.n>0&&(a=Math.random()<.55?.05:.9),r.n<.28&&(a=0),r.n<=0&&(r.sw&&=(this.v.setKid(this.opt.who,this.v.kd.color),0),r.d=r.keep?r.d:r.d<4?99:r.d>50?15:Math.max(1.3,r.d-eb(3,4.5)),r.keep=0,r.n=eb(3.2,7),r.d<5&&this.lp&&this.snd.play(`sting`,{vol:.22,rate:.8})),i.visible=r.d<50,i.position.set(9.75+r.d,0,15.02),i.rotation.set(0,-Math.PI/2,0),this.v.gh={x:i.position.x,z:15,k:r.d<50?.5:0,f:.5},this.v.anim.update(e,{mode:r.d<7?`stare`:`idle`,speed:0,look:n.position}),this.v.aura(1,e),this.v.frame(e,{state:this.sim.s,light:0,hidden:1,stat:a,room:`corX`,open:()=>1}),this.menuKid(e,a),this.mates.lineTick(e,a,document.documentElement.classList.contains(`low`))}menuKid(e,t){let n=this.mg,r=this.v,i=this.cam;n.sw&&t===0&&(r.setKid(this.opt.who,r.kd.color),n.sw=0);let a=r.kd,o=a.g.group,s=document.documentElement.classList.contains(`low`),c=s?1.62:1.46,l=Math.tan(i.fov*Math.PI/360)*c,u=i.position.x+c,d=i.position.z+l*i.aspect*(this.mates.ln?.length?s?-.34:-.56:s?-.21:-.52);t<.5&&(n.lk=1.9),n.lk-=e;let f=n.lk>0&&n.lk<1.6;o.visible=!0,o.position.set(u,0,Math.max(14.42,d));let p=Math.atan2(i.position.x-o.position.x,i.position.z-o.position.z);o.rotation.y=p+.34,a.a.update(e,{mode:`stand`,speed:0,torch:1,fear:f?.5:.12,look:f?null:i.position,yaw:f?1.15:0,aim:[.12,.5]}),r.kidTorch(a,1);let m=a.t,h=m.getWorldPosition(E5),g=e7.set(0,0,-1).applyQuaternion(m.getWorldQuaternion(t7)),_=t>.5?1:t>0?.4:0;r.spot.position.copy(h).addScaledVector(g,.16),r.spot.target.position.copy(h).addScaledVector(g,3),r.spot.intensity=2.6*_,r.r.shadowMap.needsUpdate=!0,a.glow.material.opacity=_,r.bounce.position.copy(h).addScaledVector(g,1),r.bounce.position.y=Math.max(.35,r.bounce.position.y),r.bounce.color.set(0xffe2bd),r.bounce.intensity=.62*_,r.du.o.value.copy(r.spot.position),r.du.d.value.copy(g),r.du.k.value=_}who(e){this.opt.who=e,this.mode===`menu`?(this.mg.sw=1,this.mg.n=Math.min(this.mg.n,.5),this.mg.keep=1,this.lp&&this.snd.play(`torch`,{vol:.4})):this.v.setKid(e)}start({name:e,diff:t,floors:n,seed:r,coop:i=null,back:a=!1}){let o=this.co=i;this.id=o?o.id:`me`;let s=(this.sim=o?o.sim:new tx({seed:r??Math.random()*1e9|0,diff:t,floors:n,players:[{id:`me`,name:e}]})).s,c=X.spawn;o&&(o.onSwap=e=>this.swap(e)),this.name=e,this.me=s.players[this.id],this.mates.set(o?o.pl.filter(e=>e.s!==o.me):[]),g6.gate=0,this.wait=this.wonE=null,this.p={x:this.me.x,z:this.me.z,yaw:c.yaw,pitch:0,vx:0,vz:0,bob:0,stp:0,st:1,tired:0,cr:0,light:0,eh:1.58},this.mode=`intro`,this.cut=this.win=this.cameo=this.cr=null,this.out=this.gs=0,this.lat=[],this.sc={next:34,last:``,man:0,manT:0,seen:{},mir:0,mirT:8,mirN:0},this.fear=0,this.tips={},this.focus=null,this.hold=0,this.stat={caught:0,chase:0,got:0},this.seenGate=0,this.known={},this.kt={},this.stuT=0,this.v.man.position.set(30.42,0,.62),this.v.man.rotation.y=-Math.PI/2+.3,this.wake={t:0,on:0},this.gx=void 0,this.padOn=0,this.spd=0,this.tr=null,this.cam.rotation.z=0,this.lay=G(this.p.x),this.stuck=this.boost=0,this.lp3={n:0,done:0},this.v.doll?.reset(),this.ambOff(),h6.length=0,this.bk={x0:v5.x-.45,x1:v5.x+.45,z0:v5.z-.21,z1:v5.z+.21},h6.push(this.bk),this.mini&&h6.push(...m4),this.v.mode1(this.mini),this.v.blockV=0,this.v.block.position.x=v5.x,this.v.setItems(s.items),this.v.setBoards(s,e),this.v.scrib(s.scrib,this.tour);for(let e in this.v.hm){let t=this.v.hm[e];t.t=t.v=t.rest||0,t.set(t.v)}for(let e in this.v.bm){let t=this.v.bm[e];t.v=0,t.set(0)}this.v.dm.forEach((e,t)=>{e.v=s.doors[t].o,e.hit=0,e.ok=0}),this.v.students(null,null,!1),this.v.g.group.visible=!1,this.v.setKid(this.opt.who,o?o.me-1:0),this.v.anim.first=!0,this.resetFx(),this.ui.clear(),this.ui.co(o?this.mates.l:null),this.ui.scr(`over`,!1),this.loops(),this.lp.drone.set(this.tour?.2:.42,2),this.lp.rain.set(.05,2),this.lp.chase.set(0),this.lp.buzz.set(0),this.black=this.blackT=1,this.inp.set(!1),this.ui.el.hud.classList.remove(`on`),this.mute(!1),this.ui.inv([],()=>{}),this.ui.breath(!1);let l=this.ui,u=this.snd;this.seq([[.4,()=>u.play(`pa_end`,{vol:.4,dry:1})],[1.6,()=>l.sub(`第八節下課以後，你被留校察看。`,2.9)],[5,()=>l.sub(`醒來的時候，門從外面鎖上了。`,2.7)],[5.9,()=>{u.play(`celldoor`,{vol:.8,dry:1})}],[6.7,()=>{this.fade(0,1.1),this.lid=1,this.wake={t:0,on:1}}],...this.tour?[]:[[7.9,()=>l.sub(`口袋裡還有一個護身符。`,2)]],[10.6,()=>{this.mode=`play`,this.inp.set(!0),this.inp.lock(),l.el.hud.classList.add(`on`)}],[11,()=>l.toast(b5()?`WASD 走路，Shift 跑，C 蹲下，F 手電筒，E 互動`:`左邊拖曳走路，右邊拖曳轉頭。她來了就按跑步鍵`,4.6)],...this.tour?[[16.4,()=>l.toast(`這裡沒有鬼，慢慢逛。東西放在哪，牆上都寫了`,4)]]:[],...o?[[15.6,()=>this.tip(`ping`,b5()?`按 Q 可以喊隊友，她也聽得到`:`右邊的喇叭可以喊隊友，她也聽得到`,4.4)]]:[]]),a&&this.coBack()}resetFx(){let e=this.post;for(let t of[`red`,`white`,`blur`,`lid`,`fear`,`beat`,`vein`,`shock`])e[t]&&(e[t].value=0);this.v.sl.intensity=0,this.v.gh={x:0,z:0,k:0,f:1},this.v.stat=this.v.statT=1,this.pw=[],this.dim=1,this.lid=void 0,this.fovK=0,this.v.rim=null,this.v.g.group.rotation.set(0,0,0),this.v.g.group.position.y=0}end(e){if(this.co)return this.coEnd(e);this.mode=`over`,this.inp.set(!1),this.ui.el.hud.classList.remove(`on`),this.lp.chase.set(0,.6),this.lp.buzz.set(0);let t=this.sim.s,n=`${Math.floor(t.t/60)} 分 ${Math.floor(t.t%60)} 秒`;if(e&&this.tour)this.lp.drone.set(.15,1),this.ui.over({win:1,end:1,title:`放學了`,text:`整間學校逛完了，花了 ${n}。
路都認得了，可以換有鬼的試試看。`});else if(e){this.lp.drone.set(.25,1);let e=this.opt.best3||={},r=t.floors+t.diff,i=e[r],a=!i||t.t<i;a&&(e[r]=Math.round(t.t),this.onSave&&this.onSave());let o=[...iy];o.splice(12,0,this.name),this.ui.over({win:1,end:1,title:`放學了`,text:`你走出校門，沒有回頭。
隔天早上，一年乙班的座位表多了一個名字。
${t.floors===1?`一層樓`:`三層樓`}，${t8[t.diff].name}，${n}
被抓 ${this.stat.caught} 次，甩開她 ${this.stat.got} 次${a&&i?`
這是你最快的一次`:``}`,seats:o.slice(0,15),me:this.name}),this.later(3.6,()=>this.snd.play(`pa_n43`,{vol:.8,dry:1})),this.later(5.8,()=>this.snd.say(this.name))}else this.ui.over({end:1,title:`退學`,n:this.sim.d.strikes,max:this.sim.d.strikes,text:`點名簿上，「${this.name}」後面全是叉。
你在學校待了 ${n}，甩開她 ${this.stat.got} 次`}),this.later(1.6,()=>this.snd.play(`g_laugh`,{vol:.7,dry:1}));this.onEnd&&this.onEnd()}pause(e){e&&this.mode===`play`&&!this.cut?(this.mode=`pause`,this.ui.mapOff(),this.inp.set(!1),this.co||this.snd.pause(!0),this.ui.scr(`pause`),this.mute(!0)):!e&&this.mode===`pause`&&(this.mode=`play`,this.inp.set(!0),this.inp.lock(),this.co||this.snd.pause(!1),this.ui.scr(`pause`,!1),this.mute(!1))}tick(e){if(this.t+=e,this.black+=tb(this.blackT-this.black,-e*this.blackK,e*this.blackK*2.2),this.post.black.value=this.black,this.sq)for(this.sqT+=e;this.sq.length&&this.sq[0].t<=this.sqT;)this.sq.shift().f();for(let t=this.lat.length-1;t>=0;t--){let n=this.lat[t];n.t-=e,n.t<=0&&(this.lat.splice(t,1),n.f())}if(this.power(e),this.mode===`menu`||this.mode===`off`){this.mode===`menu`&&this.menuTick(e);return}if(this.mode===`pause`&&!this.co){this.v.frame(0,this.fo||{state:this.sim.s,room:`cell`});return}let t=this.sim.s,n=this.p,r=this.me;if(this.co)this.coTick(e);else if(this.mode===`play`){this.control(e),this.freezeSim||this.sim.step(Math.min(e,.05));for(let e of this.sim.drain())this.on(e)}this.sim&&(this.lid!==void 0&&(this.lid=Math.max(0,this.lid-e*.55),this.post.lid.value=this.lid>0?this.lid*.96+Math.max(0,Math.sin(this.lid*9))*.12*this.lid:0,this.lid||=void 0),this.lay=G(n.x),cb.x=n.x,cb.z=n.z,this.camera(e),this.eye(),this.ghostView(e),this.dollView(e),this.cut&&this.cutTick(e),this.win&&this.winTick(e),this.co&&this.mates.tick(e),this.mode===`play`&&!this.cut&&!this.win&&(this.director(e),this.hud(e),this.learn(e)),this.mapTick(e),this.sound(e),this.fx(e),this.fo={state:t,light:n.light&&r.bat>0&&!this.cut&&!r.hide&&!this.cr&&!this.dg,lowbat:r.bat<.12,hidden:!!r.hide||!!this.cr,dim:this.dim,stat:this.statK??1,room:this.zone(),lay:this.lay,fuel:!this.cut&&!r.hide&&r.inv.some(e=>e.kind===`fuel`),bob:n.bob*(.4+.6*this.sway),sway:this.sway,open:this.open},this.v.selfOn=!r.hide&&!this.cut&&r.alive!==!1,this.v.selfTick(e,n,{light:this.fo.light,fear:tb(this.fear*.9,0,1)}),this.v.frame(e,this.fo),this.v.up[this.lay]?this.lw&&(this.lw=0,g7(this).sub(``)):(this.post.black.value=1,this.lw||(this.lw=1,g7(this).sub(`正在載入這一層`))))}zone(){let e=this.E,t=c2(e.x,e.z)||(this.p.z>29?`hall`:c2(this.p.x,this.p.z))||`hall`;return e2(e.x,e.z)?t+(ob(e.x)>=Ey.mid?`+`:`-`):t}power(e){let t=this.pw;if(t.length)for(this.pwT=(this.pwT||0)+e;t.length&&t[0][0]<=this.pwT;)this.v.statT=t.shift()[1]}surge(e=`flick`,t){let n=this.opt.soft,r={flick:n?[[0,.45],[.5,1]]:[[0,.1],[.06,1.15],[.11,.2],[.17,.9],[.22,.05],[.34,1]],out:n?[[0,.12],[.9,1]]:[[0,.3],[.05,1.2],[.09,0],[.95,.5],[1,.1],[1.05,1]],long:n?[[0,.1],[2.4,1]]:[[0,.2],[.05,1.1],[.09,0],[2.2,.6],[2.25,.05],[2.4,1]],hit:n?[[0,.3],[.6,1]]:[[0,1.5],[.05,0],[.12,1.3],[.17,0],[.3,.7],[.36,.1],[.5,1]]}[e];return this.pw=r.map(e=>[...e]),this.pwT=0,t&&this.later(r[r.length-1][0],t),r[r.length-1][0]}control(e){let t=this.inp,n=this.p,r=this.me,i=this.sim,[a,o,s]=t.take(),c=this.focus&&t.touch?.8:1;n.yaw+=a*c,n.pitch=tb(n.pitch+o*c,-1.35,1.3);let l=r.hide&&h5[r.hide];if(l){let e=l.rot*Math.PI/2+Math.PI,t={closet:.55,stall:.7,shower:.75,under:.85}[l.kind];if(n.yaw=e+tb(ib(n.yaw-e),-t,t),n.pitch=tb(n.pitch,-.55,.4),n.vx=n.vz=0,n.x=r.x,n.z=r.z,l.kind===`under`){let e=l.rot*Math.PI/2,t=g2[l.prop].type===`bunk`||g2[l.prop].type===`cbed`?.42:.25;n.x+=Math.sin(e)*t,n.z+=Math.cos(e)*t}}for(let e of s)if(e===`crouch`)this.crouch();else if(e===`ctrl`){let e=performance.now();e-this.ctT<15e3||(this.ctT=e,this.ui.toast(`蹲下按 C。Ctrl 加 W 會關掉網頁`,3.4,1))}else if(e===`light`)this.torch();else if(e===`shout`)this.co&&this.shout();else if(e===`pause`){this.pause(!0),this.onPause&&this.onPause();return}else if(e===`map`)this.openMap();else if(e===`act`||e===`tap`)this.act(e);else if(e[0]===`i`){let t=(this.ui.kinds||[])[+e[1]];t&&this.use(t)}if(this.cr)this.crawl(e),this.interactOff();else{if(!l&&r.alive){let a=i.s,o=r.inv.some(e=>e.kind===`fuel`),s=u2(n.x,n.z),c=t.mx,l=t.my,u=Math.hypot(c,l);t.run&&t.touch&&(u>.1?(c/=u,l/=u,u=1):t.rb&&(c=0,l=-1,u=1));let d=t.run&&u>.5&&l<.45&&!o;o&&t.run&&u>.5&&this.tip(`heavy`,`提著汽油桶跑不動。點下面的圖示可以先放下來`,4),d&&n.cr&&!v6(n.x,n.z)&&(n.cr=0,this.ui.tog(`bC`,0));let f=d&&!n.cr,p=(f?n.tired?p8:d8:n.cr?f8:o?y5:u8)*(s?.8:1)*Math.min(1,u)*(l>.4?.82:1)*(r.pull>0||this.stuck>0?0:1),m=Math.sin(n.yaw),h=Math.cos(n.yaw),g=u?(c*h+l*m)/u*p:0,_=u?(-c*m+l*h)/u*p:0;n.vx=nb(n.vx,g,u?11:13,e),n.vz=nb(n.vz,_,u?11:13,e);let v=n.x,y=n.z;if(n.x+=n.vx*e,n.z+=n.vz*e,this.landing(v),this.co){let t=n.x;this.apart(e),b6(n,t)}{let e=n.x;y6(n,.24,this.open,n.cr?.9:1.6),b6(n,e)}(i.s.gate<1||this.co&&!i.s.open)&&(n.z=Math.min(n.z,n.x>15.9&&n.x<20.1?29.62:29.7));let b=Math.min(.5,Math.hypot(ob(n.x)-ob(v),n.z-y));this.spd=b/Math.max(e,.001),n.st=tb(n.st+(f&&this.spd>1?n.tired||this.boost>0?0:-e/7*(a.bell>0||a.open?.55:1):e/(this.spd>.3?m8*1.4:m8)),0,1),n.st<=0&&!n.tired&&(n.tired=1,t.runOff(),this.snd.play(`pant`,{vol:.8,dry:1}),this.later(2.1,()=>this.snd.play(`pant`,{vol:.55,dry:1}))),n.tired&&n.st>.32&&(n.tired=0),n.tired&&!f&&(n.st=Math.min(1,n.st+e/m8*.3)),n.bob+=b*(f?5.4:6.6),n.stp+=b;let x=f?1.12:n.cr?.62:.82;n.stp>x&&(n.stp=0,s?(this.snd.play(i0(`splash`,3),{vol:f?.75:n.cr?.16:.42,rate:eb(.92,1.1),dry:1}),this.v.ripple(n.x,n.z,f?1.2:.8)):this.snd.play(i0(`step`,4),{vol:f?.62:n.cr?.1:.3,rate:eb(.92,1.1)*(o?.9:1),dry:1})),this.stuck=Math.max(0,this.stuck-e),this.boost=Math.max(0,this.boost-e),i.input(this.id,{x:n.x,z:n.z,yaw:n.yaw,pitch:n.pitch,cr:n.cr,run:+!!f,mv:+(this.spd>.35),light:n.light,hold:0})}else this.spd=0,i.input(this.id,{yaw:n.yaw,pitch:n.pitch,light:l?0:n.light,hold:t.breath&&r.breath>.02?1:0,mv:0,run:0});n.eh=nb(n.eh,l?i7(l):n.cr?v6(n.x,n.z,.36)?.58:.84:1.58,7.5,e);{let e=t2(n.x,n.z)-.17;n.eh>e&&(n.eh=e)}this.interact(e)}}landing(e){let t=this.p,n=this.lp3,r=G(e),i=ob(e),a=t.x-r*100;if(n.n>0&&r===1&&i<Ey.mid&&a>=Ey.mid&&t.z<Ey.zl){if(n.look){n.n=0,n.done=1,this.snd.play(`sting`,{vol:.35,dry:1,rate:.7}),b6(t,e);return}b6(t,e,1),t.x=Math.max(t.x,120.1),n.n--,n.k=(n.k||0)+1,n.n||(n.done=1),this.pw=[[0,0],[.16,.2],[.22,0],[.34,1]],this.pwT=0,this.v.stat=this.v.statT=0,this.fkT=.2,this.snd.play(`creak`,{vol:.5,dry:1,rate:.7}),n.k===1?this.later(4.2,()=>this.ui.toast(`剛剛不是走過了嗎`,2.6)):this.later(4.2,()=>this.ui.toast(`又是二樓`,2.4,1))}else b6(t,e)}loopTick(){let e=this.lp3,t=this.sim.s,n=this.p;if(this.tour||e.done)return;let r=c2(n.x,n.z)===`stairs2`;if(e.n)t.ghost.st===`chase`&&this.hunted()?(e.n=0,e.done=1):e.k>0&&e2(n.x,n.z)&&ob(n.x)<Ey.mid?(e.y0===null&&(e.y0=n.yaw),Math.abs(ib(n.yaw-e.y0))>2.3&&(e.look=1)):e.y0=null;else{if(r&&n.z>4.7&&!e.in){e.in=1;let r=t.bell>0?.75:t.bk||Object.values(t.players).some(e=>e.inv.some(e=>e.kind===`bkey`))?.6:t.power&&t.t>200?.18:0;t.ghost.st!==`chase`&&Math.random()<r&&(e.n=t.bell>0?1:2,e.k=0),e.y0=n.yaw,e.look=0}r||(e.in=0)}}climb(e){let t=this.cr,n=this.p,r=t.D?1.1:1.7,i=t.D?.36:.82;t.t+=e;let a=t.t,o=tb(a/i,0,1),s=tb((a-i)/(r-i),0,1);a<i?(n.x=nb(n.x,t.a[0],14,e),n.z=nb(n.z,t.a[1],14,e),n.eh=t.up?1.58+Z(0,1,o)*1.25+Math.abs(Math.sin(o*9.4))*.05:t.D?1.58-o*o*1.9:1.58-Z(0,1,o)*1.5,n.pitch=nb(n.pitch,t.up?.75:-.75,6,e)):(t.sw||(t.sw=1,n.x=t.b[0],n.z=t.b[1],t.D&&(this.snd.play(`dropin`,{vol:1,dry:1}),this.post.blur.value=.4,this.shock=.3)),n.eh=t.up?.1+Z(0,1,s)*1.48:t.D?.62+Z(.1,1,s)*.96:2.4-Z(0,1,s)*.82,n.pitch=nb(n.pitch,0,5,e)),this.black=this.blackT=a<i?Z(.45,.95,o):1-Z(.05,.6,s),n.yaw+=ib(t.yaw-n.yaw)*(1-Math.exp(-e*7)),this.sim.input(this.id,{x:n.x,z:n.z,yaw:n.yaw,pitch:n.pitch,cr:1,run:0,mv:1,light:n.light,hold:0}),a>=r&&(this.black=this.blackT=0,n.x=t.b[0],n.z=t.b[1],n.vx=n.vz=0,n.eh=1.58,this.cr=null,n.cr=0,this.ui.tog(`bC`,0))}crawl(e){if(this.cr.L||this.cr.D)return this.climb(e);let t=this.cr,n=this.p;t.t+=e;let r=tb(t.t/1.12,0,1),i=Z(0,.3,r),a=Z(.22,.92,r),o=r<.26?t.x+(t.a[0]-t.x)*i:t.a[0]+(t.b[0]-t.a[0])*a,s=r<.26?t.z+(t.a[1]-t.z)*i:t.a[1]+(t.b[1]-t.a[1])*a;n.x=nb(n.x,o,22,e),n.z=nb(n.z,s,22,e),n.eh=1.58-1.17*Z(0,.3,r)+1.17*Z(.82,1.12,r)*.55,n.yaw+=ib(t.yaw-n.yaw)*(1-Math.exp(-e*11)),n.pitch=nb(n.pitch,-.12,8,e),this.sim.input(this.id,{x:n.x,z:n.z,yaw:n.yaw,pitch:n.pitch,cr:1,run:0,mv:1,light:n.light,hold:0}),r>=1&&(n.x=t.b[0],n.z=t.b[1],n.vx=n.vz=0,this.cr=null,n.cr=0,this.ui.tog(`bC`,0))}crouch(){let e=this.p;this.me.hide||this.cr||e.cr&&v6(e.x,e.z)||(e.cr=+!e.cr,this.ui.tog(`bC`,e.cr))}torch(){let e=this.p;this.me.hide||(!e.light&&this.me.bat<=0?(this.ui.toast(`沒電了，要找電池`,2.6),this.snd.play(`torch`,{vol:.7,rate:.8,dry:1})):(e.light=+!e.light,this.ui.tog(`bL`,e.light),this.snd.play(`torch`,{vol:.85,rate:e.light?1:.92,dry:1})))}use(e){if(this.me.inv.filter(t=>t.kind===e).length&&this.me.alive&&!this.cr){if(e===`battery`){if(this.me.bat>.85)return this.ui.toast(`手電筒還很亮，先留著`,2.4);this.sim.act(this.id,{t:`battery`})}else if(e===`clock`){if(this.me.hide)return;this.sim.act(this.id,{t:`clock`}),this.ui.toast(`鬧鐘放好了，七秒後會響`,3)}else if(e===`fuel`){if(this.me.hide)return;this.sim.act(this.id,{t:`drop`})}else if(e===`drink`){if(this.p.st>.9&&!(this.sim.s.bell>0))return this.ui.toast(`還不累，先留著`,2.4);this.sim.act(this.id,{t:`drink`})}else if(e===`salt`){if(this.me.hide)return;this.sim.act(this.id,{t:`salt`})}else if(e===`ext`){if(this.me.hide)return;let e=this.sim.s.ghost;if(!e.on||s6(e,this.p)>6)return this.ui.toast(this.tour?`有鬼的時候才用得到，等她靠近再噴`:`等她靠近再噴，只能用一次`,2.6);this.sim.act(this.id,{t:`ext`})}else this.ui.toast(dy(e,this.sim.s),3.2)}}targets(){let e=this.sim.s,t=this.p,n=this.me,r=[],i=e=>n.inv.some(t=>t.kind===e),a=(e,n,i,a,o,s,c={})=>{Math.abs(n-t.x)<2.6&&Math.abs(a-t.z)<2.6&&r.push({key:e,x:n,y:i,z:a,label:o,act:s,pr:0,...c})},o=e=>()=>this.sim.act(this.id,e),s=(t,r)=>this.co&&Object.values(e.players).some(e=>e!==n&&e.alive&&!e.away&&e[t]===r),c=X,l=e.ghost,u=this.mini,d=this.fz,f=d.rot*Math.PI/2,p=(e,t)=>d.x+Math.cos(f)*e+Math.sin(f)*t,m=(e,t)=>d.z-Math.sin(f)*e+Math.cos(f)*t;if(n.hide)return[{key:`out`,self:1,label:`出來`,act:o({t:`unhide`})}];if(i(`ext`)&&l.on&&l.st===`chase`){let e=ob(l.x)-ob(t.x),n=s6(l,t),r=(-Math.sin(t.yaw)*e-Math.cos(t.yaw)*(l.z-t.z))/(Math.hypot(e,l.z-t.z)||1);if(n<4&&r>.72&&p6(t.x,1.4,t.z,l.x,1.5,l.z,this.open))return[{key:`spray`,self:1,label:`噴她`,act:o({t:`ext`})}]}for(let t in this.v.im){let n=this.v.im[t];if(n.it.by||n.it.box&&!e.boxes[n.it.box].o)continue;let r=i2[n.rm]?.f??0;if(r!==this.lay)continue;this.v.itemPos(t,a7);let i=n.it.kind===`bkey`,s=n.it.kind===`fuel`;a(`i`+t,a7.x+100*r,a7.y+.03-yy[r]+(s?.3:0),a7.z,i?`拿出肚子裡的鑰匙`:s?`提起汽油桶`:`拿`+c8[n.it.kind],o({t:`take`,id:t}),{pr:.5,hold:i?1.5:s?.5:0,...i?{sp:[.8,1.6]}:s?{sp:[.05,.6]}:{},skip:n.it.box?v2.find(e=>e.id===n.it.box).prop:n.it.spot?y2.find(e=>e.id===n.it.spot).prop:-1})}for(let n of v2)if(!e.boxes[n.id].o&&(n.kind===`box`||n.kind===`bin`||(t.x-n.x)*Math.sin(n.rot*Math.PI/2)+(t.z-n.z)*Math.cos(n.rot*Math.PI/2)>.05)){let e=n.rot*Math.PI/2,t={tdesk:.58,cab:.55,filecab:.8,box:.4,bin:.5}[n.kind],r={tdesk:.3,cab:.2,filecab:.28,box:0,bin:0}[n.kind],i=n.kind===`tdesk`?-.38:0;a(`b`+n.id,n.x+Math.sin(e)*r+Math.cos(e)*i,t,n.z+Math.cos(e)*r-Math.sin(e)*i,{tdesk:`打開抽屜`,cab:`打開櫃子`,filecab:`拉開抽屜`,box:`打開紙箱`,bin:`翻垃圾桶`}[n.kind],o({t:`box`,id:n.id}),{pr:.25,skip:n.prop,sp:{tdesk:[.3,.78],cab:[.15,.95],filecab:[.2,1.3],box:[.1,.45],bin:[.2,.55]}[n.kind]})}for(let e of _2){let t=e.rot*Math.PI/2,n=g2[e.prop].type,r={closet:.3,stall:.7,shower:.6,under:e.id===`hN`||n===`bunk`||n===`cbed`?.9:.35}[e.kind],i=l.st===`chase`;s(`hide`,e.id)||a(`h`+e.id,e.x+Math.sin(t)*r,{closet:1.15,stall:1.1,shower:1.1,under:.42}[e.kind],e.z+Math.cos(t)*r,e.kind===`under`?`躲到底下`:e.kind===`shower`?`躲到簾子後面`:`躲進去`,o({t:`hide`,id:e.id}),{skip:e.prop,pr:i?.8:.05,sp:e.kind===`under`?[.15,.7]:[.3,1.85]})}for(let n of h2)if(!n.block||e.block){for(let e of[n.p,n.q])if(Math.hypot(e[0]-t.x,e[1]-t.z)<1.5&&(n.axis===`x`?(t.z-n.at)*(e[1]-n.at)>0:(t.x-n.at)*(e[0]-n.at)>0)){let e=(n.a+n.b)/2;a(`o`+n.id,n.axis===`x`?e:n.at,.5,n.axis===`x`?n.at:e,`鑽過去`,o({t:`crawl`,id:n.id}),{pr:.28,max:1.7,ho:1,sp:[.1,.95]})}}if(e.block||a(`bk`,v5.x-.1,.7,v5.z+.2,e.jam?`櫃子卡住了，用力推`:`推開櫃子`,o({t:`block`}),{hold:e.jam?6.5:1.2,pr:.3,sp:[.1,.95]}),!u){let t=_5.LD,n=this.lay===0,r=n?t.p:[t.q[0],X.ladder.bz-.38];this.lay===1?a(`drp`,X.drop.x,.2,X.drop.z,`從破洞跳下去`,o({t:`crawl`,id:`DR`}),{pr:.2,hold:.6,max:1.75,ho:1,sp:[.02,.5]}):a(`lad`,r[0],n?.1:1.3,r[1],n?e.up?`爬下去`:`蓋子卡住了`:`爬上去`,o({t:`crawl`,id:`LD`}),{pr:.22,max:1.5,ho:1,...n?{sp:[.02,.5]}:{sp:[.3,2.1]}})}let h=l.st===`chase`;return f2.forEach((n,r)=>{let s=e.doors[r],c=n.axis===`x`,l=n.look===`gate2`&&s.o,u=l?n.a+.1:(n.a+n.b)/2+(s.o?n.dir*.52:0),d=s.k===2;s.k===3||n.look===`shutter`&&s.o||a(`d`+n.id,c?u:n.at,1.1,c?n.at+(l?.8:0):u,s.k===4?`鐵捲門沒有電`:s.k===5?i(`cutter`)?`剪斷鏈子`:`鏈子鎖住了`:d?t.z>14.1?this.inCell()?`拉開門閂，放他們出來`:`拉開門閂`:`從外面鎖住了`:s.k?i(`key`)?`用鑰匙開門`:`鎖住了`:s.o?`關門`:`開門`,o({t:`door`,id:n.id}),{hold:s.k===1&&i(`key`)?.9:s.k===5&&i(`cutter`)?2:0,door:1,sp:[.3,1.95],back:h&&s.o&&Math.hypot((c?(n.a+n.b)/2:n.at)-t.x,(c?n.at:(n.a+n.b)/2)-t.z)<1.5?1:0})}),e.power||(a(`fz`,p(.27,.06),1.36,m(.27,.06),e.fuses<e.need?i(`fuse`)?`裝上保險絲`:`缺保險絲 ${e.fuses}/${e.need}`:e.fuel?`合上總開關`:`發電機還沒有油`,e.fuses<e.need?o({t:`fuse`}):o({t:`lever`}),{hold:i(`fuse`)||e.fuses>=e.need&&e.fuel?1.1:0,pr:.3,sp:[.9,1.8],skip:u?-1:m7}),e.fuel||a(`tk`,c.tank.x,.95,c.tank.z+.42,i(`fuel`)?`把汽油倒進去`:`發電機沒有油`,o({t:`pour`}),{hold:i(`fuel`)?3.2:0,pr:.3,sp:[.4,1.3],skip:p7})),u||e.bell>0||e.open||a(`bl`,c.bell.x,1.12,c.bell.z,e.power?e.bk||i(`bkey`)?`敲放學鐘`:`要鑰匙才能敲`:`放學鐘沒有電`,o({t:`bell`}),{hold:e.power&&(e.bk||i(`bkey`))?1.6:0,pr:.3,sp:[.8,1.8],skip:h7}),e.chain?a(`ch`,18,1.2,29.75,i(`cutter`)?`剪斷鐵鍊`:`鐵鍊鎖住了`,o({t:`chain`}),{hold:i(`cutter`)?2.2:0,pr:.3}):e.lock||e.open||!e.power&&u||(e.bell>0||u?a(`gt`,18,1.2,29.75,this.co?`推開大門，一起推比較快`:`推開大門`,o({t:`gate`}),{cont:1,pr:.3}):a(`gt`,18,1.2,29.75,`電鎖沒有放開`,o({t:`gate`}),{pr:.3})),e.lock&&a(`kp`,c.keypad.x,c.keypad.y,c.keypad.z,e.power?`輸入密碼`:`密碼鎖沒有電`,()=>this.keypad(),{pr:.4}),a(`rd`,24.3,.95,29.1,e.power?(e.radioT||0)>e.t?`廣播器還在回電`:this.tour?`按下廣播`:`廣播，把她引開`:`廣播器沒有電`,o({t:`radio`}),{pr:.15,hold:e.power&&!((e.radioT||0)>e.t)?.8:0,skip:h5.hR.prop}),ry.forEach((e,t)=>a(`n`+t,e[1],e[2],e[3],`看紙條`,()=>this.read(t),{pr:.3,note:1})),a(`pn`,34.62,.8,11.4,`彈一下`,o({t:`piano`}),{skip:f7}),r}interactOff(){this.focus=null,this.hold=0,this.ui.prompt(``),this.ui.ring(0)}interact(e){let t=this.inp,n=this.p,r=this.sim.s,i=null,a=1e9,o=n.eh,s=-Math.sin(n.yaw)*Math.cos(n.pitch),c=Math.sin(n.pitch),l=-Math.cos(n.yaw)*Math.cos(n.pitch),u=t.touch?.6:.42;if(r.ghost.st===`visit`&&r.ghost.lean&&(!this.co||this.sim.locked(this.me))||r.ghost.st===`peek`&&this.me.hide===r.ghost.peek)this.interactOff();else{for(let e of this.targets()){if(e.self){i=e;break}let t=e.x-n.x,r=e.z-n.z,d=Math.hypot(t,r),f=e.sp?tb(o+Math.tan(n.pitch)*d,e.sp[0],e.sp[1]):e.y,p=f-o,m=Math.hypot(d,p);if(d>(e.max||1.95))continue;let h=Math.acos(tb((t*s+p*c+r*l)/(m||1),-1,1)),g=e.door?u+(d<.9?.5:.1):e.ho?u+.45+0:u+(d<.8?.35:0)+(e.sp&&d<.55?.3:0),_=0;if(h>g){if(!e.back)continue;_=2.2}let v=_?_+d:h+m*.16-e.pr;v>a||(e.door||e.ho||p6(n.x,o,n.z,e.x-t/(m||1)*.12,f,e.z-r/(m||1)*.12,this.open,e.skip??-1))&&(a=v,i=e)}if((i&&i.key)!==(this.focus&&this.focus.key)&&(this.hold=0),this.focus=i,this.ui.prompt(i?i.label:``,i&&(i.hold||i.cont)),i&&i.cont)t.hold&&(i.act(),r.gate>0&&!this.gs&&(this.gs=1,this.snd.play(`gate`,{vol:.9,pos:E6(18,1.2,29.8)}),this.later(3.4,()=>{this.gs=0}))),this.ui.ring(r.gate);else if(i&&i.hold){if(t.hold&&this.armed){if(!this.hold){let e=i.key,t=S5[e]||(e===`ch`||e===`dSB`||e===`dBX1`?S5.cut:e[0]===`d`?S5.key:[`rummage`,.6]);this.hs=this.snd.play(t[0],{vol:t[1],dry:1})}this.hold+=e,this.ui.ring(this.hold/i.hold),this.hold>=i.hold&&(this.hold=0,this.armed=0,this.hs=null,this.ui.ring(0),i.act())}else{if(this.hold&&this.hs){let e=this.hs.g?.gain,t=this.snd.c.currentTime;try{e.setTargetAtTime(0,t,.05),this.hs.stop(t+.3)}catch{}this.hs=null}this.hold=0,this.ui.ring(0)}}else this.ui.ring(0)}}act(e){let t=this.focus;this.armed=1,t&&!t.cont&&(t.hold?e===`tap`&&this.tip(`hold`,`這個要按住不放`,2.6):t.act())}resume(){this.mode=`play`,this.mute(!1),this.inp.set(!0),this.inp.lock()}read(e){this.mode=`note`,this.inp.set(!1),this.mute(!0),this.snd.play(`paper0`,{vol:.8,dry:1}),this.ui.note(fy(e,this.sim.s),()=>{this.mode===`note`&&this.resume()}),this.noteLive=1}openMap(){if(this.ui.mp){this.shutMap();return}if(this.mode!==`play`||this.cut||this.padOn||this.win)return;this.snd.play(`paper1`,{vol:.8,dry:1});let e=this.mapInfo();this.mapT=0,this.mapK=JSON.stringify(e),this.ui.map({...e,...this.mapPos(),flat:this.v.mob&&this.v.scale<.9})}shutMap(e){this.ui.mp&&(this.ui.mapOff(),e||this.snd.play(`paper0`,{vol:.5,dry:1}))}mapPos(){let e=this.p,t=c2(e.x,e.z);return{lay:this.lay,x:e.x,z:e.z,yaw:e.yaw,rm:t&&!i2[t].cor?t:null,...this.co?this.coMap():{}}}mapInfo(){let e=this.sim.s,t=this.known,n=this.mini,r={gate:this.seenGate?[[!e.chain,e.chain?`鐵鍊還鎖著`:`鐵鍊剪斷了`],[e.power,e.power?`電源恢復了`:`電源還沒開，保險絲 ${e.fuses}/${e.need}${n?`，裝在工友室`:e.fuel?`，有油了`:`，還沒加油`}`],[!e.lock,e.lock?`密碼還沒解開`:`密碼解開了`],...n?[]:[[e.open||e.bell>0,e.open||e.bell>0?`電鎖放開了`:`電鎖要等放學鐘`]]]:`先找到大門。大門在${n?``:`一樓`}南側的川堂。`,order:t.order?e.order.map(e=>({A:`甲`,B:`乙`,C:`丙`,D:`丁`,M:`丁`})[e]).join(` → `):``,wall:e.scrib.slice(-3)};return{rooms:Object.entries(i2).map(([n,r])=>({...r,id:n,short:ay[n]??``,n:n===`music`?t.M&&e.absent.M:t[n]&&e.absent[n]})),one:n,info:r}}mapTick(e){if(this.ui.mp){if(this.mode!==`play`||this.cut||this.win||this.padOn)this.shutMap(1);else if(this.ui.mapAt(this.mapPos()),(this.mapT+=e)>.3){this.mapT=0;let e=this.mapInfo(),t=JSON.stringify(e);t!==this.mapK&&(this.mapK=t,this.ui.mapNew(e))}}}amu(){this.me.inv.some(e=>e.kind===`charm`)&&this.tip(`amu`,`身上的護身符，被抓到的時候會替你擋一次`,4.2)}learn(e){this.sim.s.t>42&&this.amu();let t=this.known,n=this.sim.s,r=this.p;for(let i of this.mini?[`A`,`B`,`C`,`M`,`memo`]:[`A`,`B`,`C`,`D`,`memo`,`order`]){if(t[i])continue;let a=this.v.bd[i].b;Math.hypot(a.x-r.x,a.z-r.z)<(r.light||n.power?7.5:5)&&this.seenBy(a.x+(a.axis===`z`?a.face*.1:0),a.z+(a.axis===`x`?a.face*.1:0),a.y)&&(this.kt[i]=(this.kt[i]||0)+e,this.kt[i]>.7&&(t[i]=1,this.mini&&i===`memo`&&(t.order=1),this.tip(`learn`,`記下來了。點左上角可以看平面圖和線索`,4)))}!this.seenGate&&n.t>110&&this.tip(`dir`,this.mini?`大門在南側的川堂`:`大門在一樓南側的川堂`,3.6),n.t>(this.tour?11:24)&&!n.block&&!this.me.hide&&this.tip(`bk`,`牢房裡的櫃子後面有風`,4)}keypad(){this.sim.s.power?(this.inp.set(!1),this.padOn=1,this.mute(!0),this.ui.pad(e=>{if(e===null)return this.padOn=0,this.mute(!1),this.inp.set(!0),this.inp.lock(),!0;let t=this.sim.act(this.id,{t:`code`,v:e});return t&&(this.padOn=0,this.mute(!1),this.inp.set(!0),this.inp.lock()),t},()=>this.snd.play(`key`,{vol:.5,dry:1}))):this.ui.toast(my(this.sim.s).power,2.6)}on(e){let t=this.snd,n=this.ui,r=this.sim.s,i=this.p,a=!e.pid||e.pid===this.id,o=r.ghost,s=Q(o.x,1.9,o.z),c=e=>{let t=f2[g5[e]],n=(t.a+t.b)/2;return t.axis===`x`?{x:n,z:t.at}:{x:t.at,z:n}},l=e=>{let t=c(e);return Q(t.x,1.1,t.z)};if(!(this.co&&this.mateOn(e,s)))switch(e.type){case`door`:{let n=f2[g5[e.id]];e.slam&&(this.v.dm[g5[e.id]].slam=1),t.play(e.slam?`slam`:w5(n,e.o),{pos:l(e.id),vol:e.slam?1.1:e.soft?.28:.7,rate:e.soft?.82:eb(.94,1.06),ref:e.slam?3.4:2.2}),e.slam&&e.by===`ghost`&&s6(o,i)<7&&this.surge(`flick`);break}case`bang`:{this.v.dm[g5[e.id]].hit=1;let n=c(e.id);t.play(`bang`,{pos:l(e.id),vol:1.1,rate:eb(.9,1.08),ref:3.6}),s6(n,i)<5&&(this.post.blur.value=Math.max(this.post.blur.value,.25),this.tip(`bang`,`她在撞門，趁現在跑遠一點`,3,1));break}case`locked`:t.play(`locked`,{vol:.7,dry:1}),n.toast({2:`門閂在外面，打不開`,3:`打不開`,4:`鐵捲門沒有電，升不起來`,5:`鏈子鎖住了，要有東西剪斷它`}[e.cell]||`鎖住了。要找器材室鑰匙`,2.6);break;case`unlock`:t.play(`unlock`,{vol:.8,dry:1}),n.toast(`器材室的門開了`,2.6);break;case`unlatch`:t.play(`latch`,{vol:.8,dry:1});break;case`scrib`:this.v.scrib(r.scrib,this.tour);break;case`visit`:this.lp.drone.set(.18,1.2),e.first&&this.later(.6,()=>n.toast(`有人來了`,2,1));break;case`peekcell`:this.surge(`flick`),t.play(`swell`,{vol:.55,dry:1,rate:.8});break;case`lunge`:this.lunge(e);break;case`escaped`:t.play(`spotted`,{vol:.8,pos:s,ref:5}),this.lp.drone.set(.42,2),n.toast(`她發現你不在牢房裡了`,3,1);break;case`leave`:this.lp.drone.set(.42,3),t.play(`g_come`,{vol:.6,pos:s}),e.first&&(this.later(3.2,()=>n.toast(`她走了。看看牆上寫了什麼`,3.6)),this.later(7,()=>this.amu()),this.later(9,()=>this.tip(`bk`,`牢房裡的櫃子後面有風`,4)));break;case`block`:t.play(`drag_cab`,{vol:.9,dry:1}),this.bk.x0+=v5.dx,this.bk.x1+=v5.dx,this.later(.9,()=>this.tip(`hole`,`櫃子後面有個洞，可以鑽過去`,3));break;case`piano`:t.play(`piano1`,{vol:.9,pos:Q(34.8,1,11.4),rate:[.75,.84,1,1.12,1.26][Math.random()*5|0]});break;case`crawl`:{let r=_5[e.id],a=e.from?r.q:r.p,s=e.from?r.p:r.q;if(r.ladder||r.drop){this.cr={t:0,a,b:s,L:r.ladder,D:r.drop,up:r.ladder&&e.from,yaw:r.drop?Math.PI/2:e.from?0:Math.PI},t.play(r.drop?`cloth`:`ladder`,{vol:r.drop?.7:.85,dry:1}),r.ladder&&e.from&&!this.tips.hat&&(this.tips.hat=1,t.play(`hatch`,{vol:.8,dry:1,delay:.5}),this.later(2,()=>n.toast(`蓋子推開了，之後從一樓也下得來`,3.4)));break}this.cr={t:0,x:i.x,z:i.z,a,b:s,yaw:Math.atan2(-(s[0]-a[0]),-(s[1]-a[1]))},t.play(`crawl`,{vol:.5,dry:1}),this.tips.hole=1,o.st===`chase`&&this.tip(`hole2`,`她鑽不過來，會繞路。快走`,3.2,1),e.id===`X1`&&!this.tips.torch&&this.later(1.3,()=>this.tip(`torch`,b5()?`按 F 開手電筒`:`點手電筒的圖示開燈`,3.4));break}case`box`:t.play(C5(e.id),{vol:.8,dry:1,rate:eb(.95,1.06)}),e.item||this.later(.35,()=>n.toast(`空的`,1.3));break;case`take`:t.play(`p_`+e.kind,{vol:.85,dry:1,rate:eb(.96,1.05)}),this.tip(`t`+e.kind,uy(e.kind,r),4.4);break;case`hide`:{let r=h5[e.id],a=this.v.hm[e.id],o=T5(r);t.play(o[0],{vol:.75,dry:1}),o[1]&&this.later(.52,()=>t.play(o[1],{vol:.7,dry:1})),r.kind===`shower`?(a.t=1,a.sp=6,this.later(.42,()=>{a.sp=3,a.t=0})):(a.t=1,a.sp=5.2,this.later(.46,()=>{a.sp=3.4,a.t=0})),this.glide(r,1),i.yaw=r.rot*Math.PI/2+Math.PI,i.pitch=-.03,i.cr=0,i.light&&(i.light=0,n.tog(`bL`,0)),n.tog(`bC`,0),e.seen?n.toast(`她看到你躲進來了`,2,1):this.tip(`hide`,(this.tour?`有鬼的時候，`:``)+(b5()?`她靠近就按住空白鍵憋氣`:`她靠近就按住「憋氣」`),4.6);break}case`unhide`:{let n=h5[e.id],r=this.v.hm[e.id];r.t=1,r.sp=5.2,this.later(.8,()=>{r.sp=3,r.t=r.rest||0}),this.glide(n,0);let a=T5(n);t.play(a[0],{vol:.7,dry:1,rate:1.05}),a[1]&&this.later(.95,()=>t.play(a[1],{vol:.55,dry:1})),i.x=n.ex,i.z=n.ez,i.yaw=n.rot*Math.PI/2+Math.PI;break}case`need`:a&&(!this.nd||this.t-this.nd>2)&&(n.toast(my(r)[e.k],3),this.nd=this.t,t.play(`locked`,{vol:.4,dry:1}));break;case`fuse`:t.play(`fuse`,{vol:.9,dry:1}),this.surge(`flick`),n.toast(e.n<r.need?`裝上一根，還差${r7[r.need-e.n]}根`:r.fuel?`${r7[r.need]}根都裝好了，合上總開關`:`${r7[r.need]}根都裝好了，還要汽油`,3);break;case`power`:this.powerOn(),this.later(1.6,()=>this.tour?n.toast(this.mini?`電來了，大門的密碼鎖可以按了`:`電來了，往二樓的鐵捲門升起來了`,3.4):n.toast(`電來了。她也聽到了`,3.4,1)),!this.tour&&!this.mini&&this.later(5.6,()=>this.tip(`sh`,`往二樓的鐵捲門升起來了`,3.4));break;case`cut`:t.play(`chain`,{vol:1,pos:l(e.id),ref:4}),t.play(e.id===`SB`?`gate2`:`bargate`,{vol:.9,pos:l(e.id),ref:3,delay:.6}),n.toast(e.id===`SB`?`鏈子斷了，往地下室的門開了`:`鏈子斷了`,2.6);break;case`pour`:n.toast(r.fuses<r.need?`發電機有油了，還差${r7[r.need-r.fuses]}根保險絲`:`發電機有油了，合上總開關`,3);break;case`drop`:t.play(`can_drop`,{vol:.85,dry:1}),a&&this.mode===`play`&&!this.cut&&n.toast(`把汽油桶放在地上了`,2.2);break;case`bellring`:t.play(`bell`,{vol:.9,dry:1}),this.surge(`hit`),this.shock=.4,this.post.blur.value=.3,this.lp.chase.set(.34,1),n.toast(`放學鐘響了，${Math.round(e.t)} 秒內推開大門`,4.2,1);try{navigator.vibrate&&navigator.vibrate([80,60,80,60,160])}catch{}break;case`bellend`:this.lp.chase.set(0,1),this.surge(`long`),n.toast(`鐘停了，大門又鎖上了。要再敲一次`,4.2,1);break;case`dollwake`:t.play(`dcrack`,{vol:.9,pos:Q(r.doll.x,1.6,r.doll.z),ref:2.4}),this.later(1.1,()=>this.tip(`doll`,`看著它，它就不會動`,4.4,1));break;case`dollup`:s6(r.doll,i)<16&&t.play(`dcrack`,{vol:.9,pos:Q(r.doll.x,.8,r.doll.z),ref:2.6,rate:.9});break;case`dollgrab`:a?this.grabbed():s6(r.doll,i)<22&&t.play(`dscream`,{vol:.9,pos:Q(r.doll.x,1.6,r.doll.z),ref:5});break;case`drink`:t.play(`drink`,{vol:.8,dry:1}),i.st=1,i.tired=0,this.boost=8,n.toast(`這一陣子跑不會累`,2.6);break;case`saltset`:t.play(`salt`,{vol:.8,dry:1}),n.toast(`鹽撒在地上了`,2);break;case`salted`:t.play(`saltburn`,{vol:1,pos:Q(e.x,.4,e.z),ref:4}),e.doll||(t.play(`spotted`,{vol:.9,pos:s,rate:1.35,ref:4}),this.lp.chase.set(0,.5),this.hunted()&&this.stat.got++),s6(e,i)<16&&n.toast(e.doll?`它踩到鹽，倒下去了`:`她踩到鹽，退開了`,3);break;case`chain`:t.play(`chain`,{vol:1,pos:Q(18,1.1,29.7),ref:4}),n.toast(`鐵鍊斷了`,2.4);break;case`code`:t.play(e.ok?`code_ok`:`code_no`,{vol:.8,dry:1}),e.ok?n.toast(this.mini?r.chain?`密碼正確。還有鐵鍊`:`密碼正確。把大門推開`:r.bell>0?`密碼正確。把大門推開`:`密碼正確。電鎖還鎖著，要等放學鐘`,3.4):n.toast(this.tour?`密碼錯誤`:`密碼錯誤，聲音傳出去了`,2.8,1);break;case`clockset`:t.play(`p_clock`,{vol:.7,dry:1}),this.clockM(e);break;case`clockring`:this.al=t.loop(`alarm`,{vol:.9,pos:Q(e.x,.1,e.z),ref:3}),this.later(8,()=>{this.al&&this.al.stop(.1),this.ckm&&(this.ckm.visible=!1)});break;case`battery`:t.play(`bat_in`,{vol:.85,dry:1}),n.toast(`換上新電池`,2);break;case`ext`:t.play(`spray`,{vol:1,dry:1}),this.v.puff(i,o,e.hit),e.hit?(this.stat.got++,t.play(`spotted`,{vol:1,pos:s,rate:1.3,ref:4}),this.lp.chase.set(0,.5),n.toast(`她停住了，快跑`,2.6,1)):n.toast(`沒噴到她`,2);break;case`radio`:t.play(`pa_start`,{vol:.55,pos:Q(e.x,2.4,e.z),ref:6}),t.play(`key`,{vol:.5,dry:1}),n.toast(this.tour?`廣播響了。有鬼的時候可以把她引過去`:`廣播響了，她會往那邊去`,3);break;case`heard`:(!this.hT||this.t-this.hT>14)&&(this.hT=this.t,t.play(`growl`,{vol:.7,pos:s,rate:.8}),this.tip(`heard`,`她聽到聲音了`,3,1));break;case`spotted`:this.spotted(e,s);break;case`lost_sight`:this.lp.chase.set(0,1.6),this.stat.got++,this.later(.8,()=>t.play(`g_come`,{vol:.55,pos:Q(r.ghost.x,1.8,r.ghost.z)})),this.tip(`lost`,`甩開她了。她還在附近找`,3);break;case`vanish`:this.lp.chase.set(0,.8);break;case`gasp`:t.play(`gasp`,{vol:.8,dry:1});break;case`sniff`:t.play(`swell`,{vol:.5,dry:1}),n.toast(`憋氣！`,1.6,1);break;case`peek`:if(this.me.hide===e.id)t.play(`swell`,{vol:.7,dry:1,rate:.7}),t.play(`scratch`,{vol:.8,pos:s,ref:1.6}),this.tip(`peek`,`憋氣，不要動`,2.6,1),this.lp.drone.set(.1,.4);else{let n=h5[e.id],r=this.v.hm[e.id];t.play(T5(n)[0],{vol:1,pos:Q(n.x,1.1,n.z)}),n.kind!==`shower`&&(r.t=1,this.later(2.4,()=>{r.t=r.rest||0}))}break;case`missed`:this.lp.drone.set(.42,2),e.pid&&(this.stat.got++,t.play(`g_leave`,{vol:.7,pos:s,ref:1.6}));break;case`charm`:t.play(`charm`,{vol:1,dry:1}),t.play(`growl`,{vol:1,pos:s,rate:1.25}),this.post.white.value=this.opt.soft?.4:.85,i.x=this.me.x,i.z=this.me.z,this.lp.chase.set(0,.3),n.brk=1,n.toast(`護身符替你擋了一次，碎掉了`,3.6,1),this.surge(`hit`),this.v.students(null,null,!1);break;case`respawn`:a&&this.woke(e);break;case`caught`:a&&(this.tr=null,this.cam.rotation.z=0,this.catch(e));break;case`won`:this.startWin()}}clockM(e){this.ckm||=(()=>{let e=this.v.W.make(`it_clock`);return e.scale.setScalar(1.35),this.v.scene.add(e),e})(),this.ckm.visible=!0,sb(e.x,0,e.z,this.ckm.position)}glide(e,t){let n=this.cam,r=e.rot*Math.PI/2,i={closet:.9,stall:1.12,shower:1,under:1.22}[e.kind],a={stall:.16,shower:.16}[e.kind]||0,o=e.kind===`under`;this.tr={t:0,d:t?o?.86:.74:o?.84:.56,into:t,low:o,p:n.position.clone(),r:[n.rotation.x,n.rotation.y],m:sb(e.x+Math.sin(r)*i+Math.cos(r)*a,o?i7(e)+.05:1.52,e.z+Math.cos(r)*i-Math.sin(r)*a)}}glideTick(e){let t=this.tr,n=this.cam;t.t+=e;let r=Math.min(1,t.t/t.d),i=n.position,a=t.into?Z(0,t.low?.46:.42,r):t.low?Z(0,.56,r):Z(.12,.75,r),o=t.into?Z(t.low?.42:.3,1,r):Z(t.low?.52:.45,1,r);s7.copy(t.p).lerp(t.m,a),i.lerpVectors(s7,i,o);let s=t.into?Z(.26,.98,r):Z(0,.8,r);n.rotation.set(rb(t.r[0],n.rotation.x,Z(0,.9,r)),t.r[1]+ib(n.rotation.y-t.r[1])*s,t.into?Math.sin(r*Math.PI)*.035:0),r>=1&&(this.tr=null,n.rotation.z=0)}camera(e){if(this.cut||this.win)return;let t=this.p,n=this.cam,r=this.me,i=this.spd||0,a=this.sway;if(this.wake&&this.wake.on){let r=this.wake;r.t+=e;let i=Z(1.3,3.5,r.t),a=Z(2.2,3.9,r.t),o=X.bed;n.position.set(rb(o.x,t.x,a),rb(.7,1.58,Z(1.4,3.8,r.t))+Math.sin(r.t*1.7)*.004,rb(12.35,t.z,a)),n.rotation.set(rb(1.18,0,i),t.yaw,0),Math.abs(n.fov-this.v.baseFov)>.1&&(n.fov=this.fov=this.v.baseFov,n.updateProjectionMatrix()),r.t>3.95&&(r.on=0,t.eh=1.58,t.pitch=0);return}let o=Math.min(1,i/2)*a,s=Math.abs(Math.sin(t.bob*.5))*.034*o*(i>3?1.5:1),c=Math.sin(t.bob*.5)*.016*o,l=Math.sin(this.t*1.4)*.003*a,u=0,d=0;if(r&&r.hide){let e=h5[r.hide],t=e.rot*Math.PI/2,n={closet:.02,stall:-.18,shower:-.12,under:.1}[e.kind];u=Math.sin(t)*n,d=Math.cos(t)*n}n.position.set(ob(t.x)+u+c*Math.cos(t.yaw),ab(t.x,t.z)+t.eh+l+s,t.z+d-c*Math.sin(t.yaw)),this.pkV=nb(this.pkV||0,this.pkUp||0,2.2,e),this.pkUp=0,n.rotation.set(t.pitch+this.pkV,t.yaw,0),this.tr&&this.glideTick(e),this.fovK=nb(this.fovK||0,0,5,e),this.fov=nb(this.fov||this.v.baseFov,this.v.baseFov+(i>3?1+3*a:0)-(r&&r.hide?6:0),5,e);let f=this.fov+this.fovK;Math.abs(f-n.fov)>.02&&(n.fov=f,n.updateProjectionMatrix())}ghostView(e){let t=this.sim.s.ghost,n=this.v,r=n.g.group,i=this.cam,a=this.snd;if((this.cut||this.cameo)&&this.gFar&&(this.gFar=!1,o0(n.g.meshes,!1)),this.cut)return;if(this.cameo){this.cameoTick(e);return}if(t.st!==`peek`&&this.pkOn){this.pkOn=this.pkS=0,this.gx=void 0;let e=n.hm[this.pkId];e&&this.me.hide===this.pkId&&(e.t=0,e.sp=1.4)}if(t.st===`peek`&&(this.pkId=t.peek),!t.on||t.st===`gone`){r.visible=!1,this.gx=void 0,n.gh.k=nb(n.gh.k,0,3,e);return}let o=ob(t.x),s=ab(t.x,t.z);(this.gx===void 0||Math.hypot(o-this.gx,t.z-this.gz)>4||Math.abs(s-this.gw)>1.4)&&(this.gx=o,this.gz=t.z,this.gw=s,this.gy=t.yaw,n.anim.first=!0,r.rotation.set(0,0,0));let c=1-Math.exp(-e*16);this.gx+=(o-this.gx)*c,this.gz+=(t.z-this.gz)*c,this.gw+=(s-this.gw)*c,this.gy+=ib(t.yaw-this.gy)*(1-Math.exp(-e*10));let l=this.near3(t.x,t.z),u=this.gw;r.visible=l,r.position.set(this.gx,u,this.gz),r.rotation.set(0,this.gy,0);let d=t.m||0,f=this.hunted()?i.position:this.mates.head(t.tg)||i.position,p=`idle`,m=null,h=null,g=t.v||0,_=null,v=l?Math.hypot(this.gx-f.x,this.gz-f.z):99,y=this.sim.g;{let e=(l?Math.hypot(this.gx-i.position.x,this.gz-i.position.z):99)>(this.gFar?5.2:6.4);this.gFar!==e&&(this.gFar=e,o0(n.g.meshes,e))}if(t.st===`catch`&&this.co&&t.cv&&t.cv!==this.id)this.towView(e);else{if(t.st===`chase`)p=y.freeze>0?`alert`:t.act===2?`bang`:t.crawl?`crawl`:`chase`,m=f;else if(t.st===`stun`)p=`stun`,m=null;else if(t.lean===2||t.lean===3){p=t.lean===3?`lunge`:`leer`,m=f;let e=14.1+(t.lean===3?.02:.1),n=tb(f.x,t.x-.3,t.x+.3);h=c7.set(n,t.lean===3?1.52:1.62+Math.sin(this.t*.7)*.03,e+.06),_=t.lean===3?{L:l7.set(n-.32,1.34+eb(-.02,.02),14.1),R:u7.set(f.x+.16+eb(-.03,.03),f.y-.18+Math.sin(this.t*17)*.05,Math.max(f.z+.42,13.45)+Math.sin(this.t*23)*.05)}:{L:l7.set(n-.34,1.3,14.13),R:u7.set(n+.3,1.62,14.13)}}else if(t.st===`visit`&&y.vs===3)p=`walk`,m=f;else if(t.st===`peek`){let n=h5[t.peek];if(p=`peek`,m=f,this.me.hide===t.peek&&n.kind===`under`){let e=Math.atan2(t.x-n.x,t.z-n.z),i=Z(.75,1.7,y.pk),a=Math.hypot(this.gx-f.x,this.gz-f.z),o=Math.max(0,1.42-a)*i;y.pk>.7&&(p=`lowpeek`),r.position.x+=Math.sin(e)*o,r.position.z+=Math.cos(e)*o;let s=rb(.95,.54,i),c=Math.sin(this.t*.9)*.06;h=c7.set(f.x+Math.sin(e)*s+Math.cos(e)*c,rb(u+1.1,Math.max(u+.24,f.y-.02),i),f.z+Math.cos(e)*s-Math.sin(e)*c)}else this.me.hide===t.peek&&this.peekIn(n,y.pk,e,f);if(this.me.hide===t.peek&&n.kind!==`under`)return}else d>.22&&t.look?(p=`alert`,m=f):p=g>.1?`walk`:`idle`;if(t2(t.x,t.z)<2&&/^(walk|idle|alert|chase)$/.test(p)&&(p=`crawl`),n.anim.update(e,{mode:p,look:m,head:h,hands:_,speed:g,scan:t.scan,gnd:v7(t.x,this.gx,this.gz,u,this.gy,1.06),over:p===`chase`?{reach:.1+.85*Z(2.5,1.1,v)}:null}),!this.cut){n.gh.x=this.gx,n.gh.z=this.gz,n.gh.y=u;let r=+(v<11);this.gfT=(this.gfT||0)-e,this.gfT<0&&(this.gfT=eb(.04,.4),this.gf=this.opt.soft?.55:Math.random()<.3?eb(.75,1):eb(.25,.6)),n.gh.f=nb(n.gh.f,this.gf,22,e),n.gh.k=nb(n.gh.k,r*(t.st===`chase`?.95:.7),4,e)}for(let e of n.anim.steps.splice(0)){let r=Q(t.x,.1,t.z);u2(t.x,t.z)&&(a.play(i0(`splash`,3),{pos:r,vol:.8,ref:2.6,rate:eb(.8,.95)}),n.ripple(t.x,t.z,1.2)),e===`tap`?a.play(i0(`tap`,3),{pos:r,vol:.9,ref:2.8,rate:eb(.9,1.15)}):e===`heel`?a.play(i0(`heel`,3),{pos:r,vol:tb(.55+g*.14,.5,1),ref:2.6,roll:.95,rate:eb(.96,1.05)}):a.play(i0(`drag`,3),{pos:r,vol:tb(.4+g*.1,.35,.8),ref:2.2,rate:g>2?1.5:eb(.92,1.05)})}}}peekIn(e,t,n,r){let i=this.v,a=i.anim,o=i.g.group,s=e.rot*Math.PI/2,c=Math.sin(s),l=Math.cos(s),u=Z(.1,1.5,t),d=Math.sin(this.t*.55),f=ab(e.x,e.z),p=(t,n,r,i)=>i.set(ob(e.x)+c*r+l*t,f+n,e.z+l*r-c*t),m=null,h={reach:0,bend:.34,lean:0},g=.08;if(e.kind===`closet`){let e=this.pkS||=Math.random()<.5?-1:1;p(e*(.115+d*.018),rb(1.7,1.475,u),rb(.92,.565,u),c7),g=-e*.1}else if(e.kind===`stall`)p(d*.03,rb(1.66,2.1,u),.87,c7),h={reach:Z(.5,1,u),bend:.7,lean:0,claw:.1},m={L:p(-.25,1.885,.745,l7),R:p(.23,1.885,.745,u7)},this.pkUp=u*.5;else{let t=i.hm[e.id];t.t=.4*u,t.sp=.55,p(rb(.62,.385,u),rb(1.62,1.4,u)+d*.01,rb(.9,.7,u),c7),h={reach:Z(.3,.8,u),bend:.4,lean:0,claw:.15},m={L:p(.62,1,.85,l7),R:p(.27-.06*(1-u),1.3,.6,u7)},g=.2}o.visible=!0,o.rotation.set(0,s+Math.PI,0),this.pkOn||(this.pkOn=1,a.first=!0,p(0,0,e.kind===`closet`?1:1.15,o.position)),a.update(n,{mode:`near`,look:r,speed:0,hands:m,over:h,roll:g,rollK:3}),a.headTo(c7),a.steps.length=0,i.gh.x=o.position.x,i.gh.z=o.position.z,i.gh.y=f,i.gh.f=.5,i.gh.k=nb(i.gh.k,.6,4,n)}powerOn(){let e=this.snd;e.play(`power`,{vol:1,pos:Q(this.fz.x,1.3,this.fz.z),ref:5}),this.mini||e.play(`genstart`,{vol:1,pos:Q(X.tank.x,.9,X.tank.z),ref:5,delay:.5}),this.mini||e.play(`shutter`,{vol:1,pos:Q(20.6,1.6,4.7),ref:5,delay:1.1}),this.surge(`hit`),this.lp.buzz.set(.09,1)}amb(){let e=this.snd,t=this.sim.s,n=this.am||={},r=(t,r,i,a,o,s,c)=>{let l=n[t];if(!r){l&&(l.stop(.5),delete n[t]);return}let u=Q(i,a,o),d=this.occ(i,o);(l||=n[t]=e.loop(t,{vol:0,pos:u,ref:c})).pos(u),l.set(s*[1,.8,.55,.6][d],.3),l.lp([9e3,1500,640,300][d],.3)};r(`gen`,!!t.power&&!this.mini&&this.lay!==1,X.tank.x,.9,X.tank.z,.95,3.4),r(`boil`,this.lay===2,225.6,1.3,1.4,.7,2.6);let i=t.bell>0||t.open,a=n.bellr;if(!i)a&&(a.stop(.15),delete n.bellr);else{a||=n.bellr=e.loop(`bellr`,{vol:0,dry:1});let t=this.lay;a.set(this.cut?0:[.22,.46,.1][t]*(t===1&&c2(this.p.x,this.p.z)===`aff`?1.35:1),.25),a.lp([2600,9e3,520][t],.3)}}ambOff(){for(let e in this.am||{})this.am[e].stop(.3);this.am={}}dollView(e){let t=this.v.doll,n=this.sim.s,r=n.doll;if(!t||!r)return;let i=this.p,a=this.me,o=t.m,s=this.dg;if(s){s.t+=e;let n=this.cam.position,r=s.a,a=rb(.86,.62,Z(0,.5,s.t));o.visible=!0,o.position.set(n.x+Math.sin(r)*a,ab(i.x,i.z)-.04,n.z+Math.cos(r)*a),o.rotation.y=r+Math.PI+Math.sin(this.t*41)*.02;let c=this.v.sl;c.position.set(n.x+Math.cos(r)*.24+Math.sin(r)*.1,n.y+.2,n.z-Math.sin(r)*.24+Math.cos(r)*.1),c.color.setRGB(.95,.93,.86),c.intensity=.34+.3*Math.exp(-s.t*7);let l=Math.atan2(-Math.sin(r),-Math.cos(r));i.yaw+=ib(l-i.yaw)*(1-Math.exp(-e*22)),i.pitch=nb(i.pitch,.02,12,e),s.t>1.05&&(this.dg=null,c.intensity=0,t.fall=1,this.pw=[[0,0],[.34,1]],this.pwT=0,this.v.stat=this.v.statT=0,this.fkT=.34);return}if(this.cut||this.win){o.visible=!1,a.seesDoll=0;return}this.cam.updateMatrixWorld();let c=(e,t)=>{let r=s6({x:e,z:t},i);return r<17&&this.near3(e,t)&&!a.hide&&(r<7||n.power||i.light&&a.bat>0)&&(this.inView(e,t,1.55)||this.inView(e,t,.8))},l=c(t.p.x,t.p.z)||(r.x!==t.p.x||r.z!==t.p.z)&&c(r.x,r.z);a.seesDoll=l&&r.st===1?1:0;let u=s6(r,i);if(this.dx0!==void 0&&r.st===1){let e=Math.min(1,Math.hypot(ob(r.x)-ob(this.dx0),r.z-this.dz0));this.dst=(this.dst||0)+e,this.dst>.66&&(this.dst=0,u<15&&this.snd.play(i0(`dstep`,3),{pos:Q(r.x,.1,r.z),vol:.9,ref:1.8,rate:eb(.92,1.08)}))}this.dx0=r.x,this.dz0=r.z,l&&!this.dsee&&r.st===1&&u<5.5&&this.v.lit>.4&&!(this.dsT>this.t)&&(this.dsT=this.t+7,this.snd.play(`sting`,{vol:.55,dry:1}),this.beat=1),this.dsee=l,t.tick(e,r,l,u);let d=c2(t.p.x,t.p.z);o.visible=this.near3(t.p.x,t.p.z)&&(!this.v.vis||this.v.vis.has(d))}grabbed(){let e=this.sim.s.doll,t=this.p,n=this.snd;this.stuck=1.15,t.st=Math.min(t.st,.2),t.vx=t.vz=0;let r=this.v.doll;r&&(r.set(4),this.dg={t:0,a:Math.atan2(ob(e.x)-ob(t.x),e.z-t.z)}),n.play(`dscream`,{vol:1.1,dry:1}),n.play(`hit`,{vol:.8,dry:1}),this.surge(`hit`),this.shock=.6,this.fear=this.beat=1,this.fovK=-8,this.post.blur.value=.4;try{navigator.vibrate&&navigator.vibrate([60,30,220])}catch{}this.later(1.3,()=>this.ui.toast(`它的叫聲把她引來了，快走`,3,1))}startWin(){this.inp.set(!1),this.ui.clear(),this.ui.el.hud.classList.remove(`on`),this.win={t:0,x:this.p.x,z:this.p.z,y:this.p.yaw,pi:this.p.pitch},this.lp.chase.set(0,1.5),this.v.g.group.visible=!1,this.snd.play(`gate`,{vol:.8,dry:1}),this.out=1}winTick(e){this.co&&(this.me.z=31);let t=this.win,n=this.cam;t.t+=e;let r=Z(.4,5.2,t.t),i=this.sim.s;i.gate=1;let a=rb(t.x,18,Z(.2,1.6,t.t)),o=rb(t.z,36.5,r);n.position.set(a,1.58,o);let s=t.y+ib(Math.PI-t.y)*Z(0,1.2,t.t),c=t.pi*(1-Z(0,1,t.t));n.rotation.set(c,s,0),(t.st=(t.st||0)-e)<0&&t.t<5&&(t.st=.48,this.snd.play(i0(`step`,4),{vol:.3,dry:1})),this.p.x=a,this.p.z=this.co?31:Math.min(o,29),this.lp.rain.set(.5,1),t.t>4&&!t.f&&(t.f=1,this.fade(1,.55)),t.t>6.6&&(this.win=null,this.out=0,this.co&&i.phase===`play`?this.waitOut():this.end(!0))}hud(){let e=this.sim.s,t=this.me,n=this.p,r=this.ui,i=this.mini,a=Math.hypot(n.x-18,n.z-29)<4.5;a&&(this.seenGate=1);let o=!e.chain&&e.power&&!e.lock;r.goal(!e.free||this.sim.locked(t)?`離開禁閉室`:e.open?`快跑出去`:o?e.bell>0||i?`推開大門`:`敲放學鐘`:this.seenGate?`打開大門`:`離開學校`,[!e.chain,e.power,!e.lock,...i?[]:[e.bell>0||e.open]],this.co?e.strikes:t.strikes,this.tour?0:this.sim.d.strikes),r.inv(t.inv,e=>this.use(e)),e.exit>0?r.bell(e.exit,`大門要鎖上了`,`快跑出去`):e.bell>0?r.bell(e.bell,`放學鐘在響`,a?`推開大門`:`快到一樓的大門`):r.bell(null),this.co&&this.coHud(),r.breath(!!t.hide),r.arc(t.hide?t.breath:n.st,t.hide?this.inp.breath||t.breath<.98:!this.inp.touch&&n.st<.985),r.run(!t.hide&&!this.cr,this.inp.run,n.st,n.tired,e.ghost.on&&e.ghost.st===`chase`&&this.hunted()&&!this.inp.run&&!n.tired);let s=e.ghost;r.eye(s.on&&![`chase`,`visit`,`peek`,`stun`,`catch`].includes(s.st)&&(!this.co||s.look===this.id)&&s.m||0),a&&e.chain&&this.tip(`gate`,i?`大門有三道鎖：鐵鍊、電源、密碼`:`大門有四道鎖：鐵鍊、電源、密碼、放學鐘`,4.6),t.bat<.12&&t.bat>0&&this.tip(`bat`,`手電筒快沒電了`,3),t.bat<=0&&n.light&&(n.light=0,r.tog(`bL`,0))}sound(e){let t=this.sim.s,n=this.p,r=t.ghost,i=this.snd,a=this.me,o=this.cam;i.listen(o.position.x,o.position.y,o.position.z,o.rotation.y,o.rotation.x);let s=r.on?s6(r,n):99,c=s<14&&p6(n.x,1.5,n.z,r.x,1.7,r.z,this.open);this.see=c,this.amb(),this.loopTick();let l=this.cut?1:r.st===`chase`&&r.on&&this.hunted()?tb(1.15-s/22,.55,1):r.st===`peek`&&a.hide===r.peek?1:tb((1-s/11)*(c?1:.6),0,1);this.fear=nb(this.fear,l,l>this.fear?4:.7,e),this.hb=(this.hb||0)-e,this.fear>.16&&this.hb<0&&!this.cut&&(this.hb=rb(1.05,.4,this.fear),this.beat=1,i.play(`heart`,{vol:.25+this.fear*.75,dry:1,rate:.9+this.fear*.2}));let u=c2(n.x,n.z),d=u&&i2[u].cor;if(this.lp&&!this.win&&(this.lp.rain.set(u===`well`?.3:this.lay===2?.012:this.lay===1?.15:d?.08:.05,.5),this.lp.rain.lp(u===`well`?9e3:this.lay===1?2100:this.lay===2?420:1300,.3),this.lp.buzz.set(t.power?.075*this.dim:d?.035:.02,.1),r.st!==`chase`&&!(t.bell>0)&&!t.open&&this.lp.chase.v>.01&&!this.cut&&this.lp.chase.set(0,1.4)),this.dr=(this.dr||5)-e,this.dr<0&&(this.dr=eb(4,13),this.lay===2&&(this.dr*=.4),this.lay===2||[`toilet`,`bath`,`pipe`,`well`,`wc2`].includes(u)||Math.random()<.3)){let e=Q(n.x,1,n.z);e.x+=eb(-6,6),e.z+=eb(-6,6),i.play(`drip`,{vol:.35,pos:e,noocc:1,rate:eb(.8,1.3)})}if(this.lp&&this.lp.drone.rate(this.lay===2?.82:this.lay===1?1.05:1),!this.cut&&(this.bo=(this.bo??16)-e)<0){this.bo=eb(24,58);let e=eb(.5,2.4),t=this.lay===1;t&&this.v.bolt(this.opt.soft),(t||Math.random()<.5)&&i.play(Math.random()<.5?`thunder1`:`thunder2`,{vol:t?.85-e*.18:this.lay?.16:.26,dry:1,delay:e,lp:t?2600:420})}r.on&&r.st===`patrol`&&s<13&&(this.wh=(this.wh||8)-e,this.wh<0&&(this.wh=eb(11,24),i.play([`whisper`,`g_come`,`g_n43`,`g_laugh`][Math.random()*4|0],{vol:.5,pos:Q(r.x,1.7,r.z),ref:2.2}))),this.stuT>0&&(this.stuT-=e,this.v.students(this.stuR,o.position,this.v.stat>.35&&this.stuT>.05))}seenBy(e,t,n=1.2){let r=this.cam,i=this.E,a=sb(e,n,t,o7).sub(r.position),o=a.length();a.multiplyScalar(1/o);let s=a7.set(0,0,-1).applyQuaternion(r.quaternion);return a.dot(s)>Math.cos(r.fov*Math.max(1,r.aspect)*.62/57.3)&&p6(i.x,i.y,i.z,e,n,t,this.open)}inView(e,t,n){return sb(e,n,t,o7).project(this.cam),o7.z<1&&Math.abs(o7.x)<1.1&&Math.abs(o7.y)<1.25&&p6(this.E.x,this.E.y,this.E.z,e,n,t,this.open)}};Object.assign(n7.prototype,bx,m5);var r7=[`零`,`一`,`兩`,`三`,`四`],i7=e=>({closet:1.47,stall:1.12,shower:1.42,under:{bed:.135,cbed:.16,bunk:.24}[g2[e.prop].type]??.44})[e.kind],a7=E6(),o7=E6(),s7=E6(),c7=E6(),l7=E6(),u7=E6(),d7=(e,t=0)=>g2.find(n=>n.type===e&&(n.f||0)===t).id,f7=d7(`piano`),p7=d7(`generator`,2),m7=d7(`fusebox`,2),h7=d7(`bellbox`,1),g7=e=>e.ui,_7=(e,t)=>{let n=ob(e);return t<9&&n>17&&n<22.6},v7=(e,t,n,r,i,a=1)=>{if(!e2(e,n))return null;let o=e-ob(e),s=G(e),c=Math.sin(i),l=Math.cos(i);return(e,i)=>{let u=t+(e*l+i*c)*a,d=n+(i*l-e*c)*a;return tb((yy[s]+r2(tb(u,18.05,21.45)+o,d)-r)/a,-.34,.34)}},y7=(function(){let e=typeof document<`u`&&document.createElement(`link`).relList;return e&&e.supports&&e.supports(`modulepreload`)?`modulepreload`:`preload`})(),b7=function(e,t){return new URL(e,t).href},x7={},S7={},C7=function(e){return e.pathname.endsWith(`.css`)},w7=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},T7=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=b7(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=C7(i);return w7(x7,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?S7[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:y7,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete S7[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(S7[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},E7=e=>{let t=/^([13])(empty|easy|normal|hard)$/.exec(e||``);return t?{fl:+t[1],df:t[2]}:{fl:3,df:`easy`}},e9={none:`沒有這個房間，看一下房號`,full:`這間滿了，最多四個人`,play:`他們已經開始了，等這場結束`,busy:`現在開不了房間，再試一次`,ver:`大家的版本不一樣。用同一個連結，重新整理再進來`},t9={empty:`沒有鬼，一起認路`,easy:`人越多她越快。全隊總共被抓七次就退學`,normal:`她會挑落單的人。全隊總共被抓六次就退學`,hard:`她追得很緊。全隊總共被抓五次就退學`},n9=/^(localhost|127\.0\.0\.1)$/.test(location.hostname),r9=new URLSearchParams(location.search),i9=()=>{try{let e=JSON.parse(sessionStorage.getItem(`np2-room`));return e&&Date.now()-e.t<36e5?e.code:null}catch{return null}},a9=class{constructor(e){Object.assign(this,e),this.room=null,this.cfg();let t=this.ci=W(`#ci`),n=b1(`#cd b`);this.show=()=>{let e=t.value,r=document.activeElement===t;n.forEach((t,n)=>{t.textContent=e[n]||``,t.classList.toggle(`on`,r&&n===Math.min(e.length,3))});let i=e.length===4;W(`#jn`).disabled=!i,W(`#jn`).classList.toggle(`s`,!i),W(`#mk`).classList.toggle(`s`,i),W(`#jn`).textContent=e&&e===i9()?`回到房間`:`進房間`},t.oninput=()=>{t.value=t.value.replace(/\D/g,``).slice(0,4),this.err(``),this.show(),t.value.length===4&&t.blur()},t.onfocus=t.onblur=this.show,t.onkeydown=e=>{e.key===`Enter`&&t.value.length===4&&this.join()},W(`#gc`).onclick=()=>this.open(),W(`#jb`).onclick=()=>this.page(`a`),W(`#mk`).onclick=()=>this.make(),W(`#jn`).onclick=()=>this.join(),W(`#rb`).onclick=()=>this.quit(),W(`#rs2`).onclick=()=>this.share(),W(`#rg`).onclick=()=>{this.room?.isBoss&&(this.gesture(1),this.room.start())};let r=e=>{let t=this.room;if(t?.isBoss){let n={...E7(t.meta.df),...e};t.meta.df=n.fl+n.df,t.relay.meta({df:n.fl+n.df}),this.draw()}};this.rf=this.ui.seg(`#rf`,`normal`,e=>r({df:e})),this.rl=this.ui.seg(`#rl`,`3`,e=>r({fl:+e})),setInterval(()=>{this.room&&W(`#menu`).classList.contains(`on`)&&this.draw()},1e3)}inv(e){W(`.pb`).classList.toggle(`guest`,!!e),W(`#bt`).textContent=e?`加入朋友的房間`:`一起玩`}page(e){W(`#menu`).dataset.p=e}err(e){if(W(`#je`).textContent=e,e){this.inv(0);let e=W(`#cd`);e.classList.remove(`no`),e.offsetWidth,e.classList.add(`no`)}}cfg(){return this.cp||=(async()=>{if(n9&&r9.get(`db`))return this.c={databaseURL:r9.get(`db`)+`?ns=demo`,projectId:`demo`};try{let e=await fetch(`./net.json`);this.c=e.ok?await e.json():null}catch{this.c=null,this.cp=null}return this.c})()}mods(){return this.md||=Promise.all([T7(()=>import(`./fire-BCipfSr1.js`),[],import.meta.url),T7(()=>import(`./room-1JB5J2KW.js`),[],import.meta.url)]).catch(e=>{throw this.md=null,e})}async open(e){let t=await this.cfg();return!t||!t.databaseURL?(this.ui.say(`這個版本只能自己玩`),!1):(this.err(``),this.inv(e),this.ci.value=e||``,this.show(),this.page(`b`),this.mods().catch(()=>{}),!0)}async boot(){let e=await this.cfg();if(!(e&&(e.databaseURL||e.site))){W(`#gc`).style.display=`none`,W(`#go`).textContent=`開始`,W(`#go`).parentElement.style.gridTemplateColumns=`1fr`;return}if(!e.databaseURL){let t=W(`#gc`),n=document.createElement(`a`);n.id=`gc`,n.className=t.className,n.href=e.site,n.target=`_blank`,n.rel=`noopener`,n.textContent=t.textContent,t.replaceWith(n);return}let t=r9.get(`r`);/^\d{4}$/.test(t||``)&&await this.open(t)}async go(e){if(this.busy)return;this.busy=1,this.err(``);let t=[`#mk`,`#jn`].map(W),n;t.forEach(e=>e.disabled=!0);try{await this.gesture();let[{Fire:t},{Room:r}]=await this.mods();n=new r(new t(await this.cfg()),{direct:r9.get(`direct`)!==`0`}),await Promise.race([e(n),new Promise((e,t)=>setTimeout(()=>t(Error(`net`)),12e3))]),this.enter(n)}catch(e){e9[e.message]||console.warn(`room`,e);try{n?.relay.leave(),clearInterval(n?.iv)}catch{}this.err(e9[e.message]||`連不上，看一下網路再試`)}this.busy=0,t.forEach(e=>e.disabled=!1),this.show()}get nm(){return this.opt.name||`同學`+(this.room?.me||``)}make(){return this.go(e=>e.create(this.opt.name,this.opt.who,this.opt.floors+this.opt.diff))}join(){let e=this.ci.value;if(e.length===4)return this.go(t=>t.join(e,this.opt.name,this.opt.who))}enter(e){this.room=e,e.onChange=()=>this.draw(),e.onLobby=()=>{this.waiting&&this.back()},e.onStart=(e,t)=>{this.waiting=0,this.game.mates.line(null),this.play(e,t)},this.url(e.code),W(`#rc`).textContent=e.code,e.coop||(this.page(`c`),this.draw())}url(e){try{let t=new URLSearchParams(location.search);e?t.set(`r`,e):t.delete(`r`),t.delete(`openExternalBrowser`);let n=t.toString();history.replaceState(null,``,location.pathname+(n?`?`+n:``))}catch{}}draw(){let e=this.room;if(!e||this.game.mode!==`menu`)return;let t=Object.keys(e.ps).length,n=e.isBoss,r=[],i=W(`#sl`);if(!i.children.length)for(let e=0;e<4;e++){let e=document.createElement(`button`);e.className=`sl em`,e.innerHTML=`<i></i><div><b></b><span></span></div>`,e.onclick=()=>{e.classList.contains(`em`)&&this.share()},i.append(e)}[1,2,3,4].forEach((t,n)=>{let a=e.ps[t],o=i.children[n],s=t===e.me,c=a&&!s&&e.ping(t),l=c&&e.net.peer(t),u=l&&performance.now()-Math.max(l.rx,l.born)>6e3,d=`sl `+(a?s?`in me`:`in`:`em`);o.className!==d&&(o.className=d),o.style.setProperty(`--c`,a?wx(t-1):`rgba(255,255,255,.16)`);let f=a?a.n:`空位`,p=a?[t===e.boss?`房主`:``,s?`你`:u?`切出去了`:c.dc?!c.ms||c.ms<140?`連線很順`:c.ms<300?`連線普通`:`連線有點慢`:performance.now()-(l?.born||0)<9e3?`連線中`:`轉送，會慢一點`].filter(Boolean).join(`，`):`點這裡邀請`;o.querySelector(`b`).textContent!==f&&(o.querySelector(`b`).textContent=f),o.querySelector(`span`).textContent!==p&&(o.querySelector(`span`).textContent=p),a&&r.push([t,a.w,s])});let{fl:a,df:o}=E7(e.meta.df);this.rf(o),this.rl(String(a)),W(`#rh`).textContent=t9[o];for(let e of[`#rf`,`#rl`])W(e).classList.toggle(`ro`,!n);this.fl!==a&&(this.fl=a,this.need(a).catch(()=>{}));let s=W(`#rg`),c=e.relay.online===!1;s.disabled=!n||t<2||c,c&&(W(`#rh`).textContent=`連線斷了，正在重新連線`),s.textContent=n?t<2?`等朋友進來`:`開始，${t} 個人`:e.meta.st===`play`?`等房主回到房間`:`等房主開始`,n&&e.meta.st===`play`&&!e.coop&&e.gone&&e.reopen();let l=JSON.stringify(r);this.sg!==l&&(this.sg=l,this.game.mates.line(r.filter(e=>!e[2]).map(([e,t])=>({s:e,w:t}))),this.game.v.setKid(this.opt.who,e.me-1))}async share(){let e=this.room;if(!e)return;let t=new URLSearchParams(location.search),n=`${location.origin}${location.pathname}?${n9&&t.get(`db`)?`db=${encodeURIComponent(t.get(`db`))}&`:``}r=${e.code}&openExternalBrowser=1`,r={title:`第九節`,text:`一起玩《第九節》，房號 ${e.code}`,url:n};if(navigator.share&&matchMedia(`(pointer:coarse)`).matches)try{await navigator.share(r);return}catch(e){if(e.name===`AbortError`)return}try{await navigator.clipboard.writeText(`${r.text}
${n}`),this.ui.say(`連結複製好了，貼給朋友就能進來`)}catch{this.ui.say(`房號 ${e.code}`,5)}}back(){let e=this.room;e&&(e.over(),this.sg=``,e.isBoss&&e.reopen(),this.home(1),this.page(`c`),this.draw(),this.waiting=0)}quit(){let e=this.room;if(this.room=null,this.sg=``,this.waiting=0,this.game.mates.line(null),e){try{e.coop?.hide(1)}catch{}setTimeout(()=>e.leave(),160)}this.url(``),this.home(0),this.page(`a`)}},o9=[`floor`,`wall`,`ceil`,`wood`,`metal`,`tile`,`ground`,`conc`,`brick`],s9=[...o9.map(e=>[e,e+`.webp`,1]),...o9.map(e=>[e+`_n`,e+`_n.jpg`]),[`atlas`,`atlas.webp`,1],[`atlas2`,`atlas2.webp`,1],[`glass`,`glass.webp`,1],...[0,3].flatMap(e=>[[`light`+e,`light${e}.jpg`],[`lamp`+e,`lamp${e}.jpg`]]),[`probe`,`probe.png`],[`g_h`,`g_h.webp`,1],[`g_hn`,`g_hn.jpg`],[`g_b`,`g_b.webp`,1],[`g_bn`,`g_bn.jpg`],[`g_hair`,`g_hair.webp`,1],...[`kb`,`kg`].flatMap(e=>[[e+`_h`,e+`_h.webp`,1],[e+`_hn`,e+`_hn.jpg`],[e+`_b`,e+`_b.webp`,1],[e+`_bn`,e+`_bn.jpg`]])],c9=`./a/`,l9=`?v=2bb79473`,u9=async e=>{let t=e.endsWith(`.bin`)&&typeof DecompressionStream<`u`;for(let n=0;;n++)try{let r=e+(t?`.gz`:``),i=await(n===0&&globalThis.__pre?.[r]||fetch(c9+r+l9));if(!i.ok)throw Error(e+` `+i.status);return t?await new Response(i.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():await i.arrayBuffer()}catch(e){if(n>2)throw e;await new Promise(e=>setTimeout(e,600*(n+1)))}},d9=e=>c9+e+l9,f9=null,p9=[[[[`light2`,`light2.jpg`],[`lamp2`,`lamp2.jpg`]],`f2.bin`,(e,t)=>e.addFloor(2,t)],[[[`parquet`,`parquet.webp`,1],[`parquet_n`,`parquet_n.jpg`],[`light1`,`light1.jpg`],[`lamp1`,`lamp1.jpg`]],`f1.bin`,(e,t)=>e.addFloor(1,t)],[[[`doll`,`doll.webp`,1],[`doll_n`,`doll_n.jpg`]],`doll.bin`,(e,t)=>e.setDoll(t)]],m9=null,h9=null,g9=null,_9=null,v9=(e,t,n)=>n===1?_9||=h9(`mini.bin`).then(e=>t.addMini(e)).catch(e=>{throw _9=null,e}):g9||=y9(e,t);async function y9(e,t){for(let[n,r,i]of p9)for(let a=0;;a++)try{let[a]=await Promise.all([h9(r),...n.map(t=>m9(e,t))]);i(t,a);break}catch(e){if(a>6)throw e;await new Promise(e=>setTimeout(e,1500*(a+1)))}}async function b9(e,t){let n=s9.length+E1.names.length+5,r=0,i=[`正在關燈`,`正在鎖門`,`正在焊死窗戶`,`她來了`],o=performance.now(),s=()=>{let e=Math.max(r/n*.97,.34*(1-Math.exp(-(performance.now()-o)/6e3)));t(e,i[Math.min(3,e*4|0)])},c=()=>{r++,s()},l=setInterval(s,120),u={tex:{}},d=new vu,f=async e=>{let t=globalThis.__bins&&globalThis.__bins[e];if(t){let n=atob(t),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return delete globalThis.__bins[e],r[0]===31&&r[1]===139?await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():r.buffer}if(e.startsWith(`s/`)){let t=await(f9||=u9(`s.pak`).then(e=>{let t=new Uint32Array(e,0,1)[0];return{b:e,n:4+t,m:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)))}})),[n,r]=t.m[e.slice(2)];return t.b.slice(t.n+n,t.n+n+r)}return u9(e)};h9=f,m9=async(e,[t,n,r])=>{let i;for(let e=0;;e++)try{i=await d.loadAsync(c9+n+l9);break}catch(t){if(e>2)throw t;await new Promise(t=>setTimeout(t,600*(e+1)))}i.colorSpace=r?k:``,/^(light|lamp)\d/.test(t)&&(i.generateMipmaps=!1,i.minFilter=a,t[2]===`m`&&(i.format=b)),e.tex[t]=i};let p=[...s9.map(e=>()=>m9(u,e)),async()=>{u.f0=await f(`f0.bin`)},async()=>{u.ghost=await f(`ghost.bin`)},async()=>{u.kids=await f(`kids.bin`)},...E1.names.map(t=>async()=>{try{await e.decode(t,await f(`s/`+t+`.mp3`))}catch{}}),...[[`NP Serif`,`serif.woff2`],[`NP Hand`,`hand.woff2`]].map(([e,t])=>async()=>{try{let n=new FontFace(e,await f(t),{weight:e===`NP Serif`?`900`:`400`});await n.load(),document.fonts.add(n)}catch{}})],m=0;try{await Promise.all(Array.from({length:24},async()=>{for(;m<p.length;)await(0,p[m++])(),c()}))}finally{clearInterval(l)}return u}var x9=navigator.userAgent,S9=/Macintosh/.test(x9)&&navigator.maxTouchPoints>1,C9=/iPad/.test(x9)||S9&&Math.min(screen.width,screen.height)>600,w9=C9||S9||/iP(hone|od)/.test(x9),T9=/Android/.test(x9),E9=/\bLine\//.test(x9),eS=E9||/FBAN|FBAV|FB_IAB|Instagram|Barcelona|MicroMessenger|Twitter|Discord|TikTok|musical_ly|Snapchat|; wv\)/.test(x9)||w9&&!/Safari\//.test(x9),tS=+(/Version\/(\d+)/.exec(x9)||[])[1]||0,nS=/CriOS|FxiOS|EdgiOS/.test(x9),rS={menu:`<path d="M4.500 7h15M4.500 12h15M4.500 17h15"/>`,dots:`<path d="M5.500 12h.01M12 12h.01M18.500 12h.01" stroke-width="3.200"/>`,vdots:`<path d="M12 5.500h.01M12 12h.01M12 18.500h.01" stroke-width="3.200"/>`,share:`<path d="M12 14.500V3.500M8.200 7 12 3.200 15.800 7M7.500 10.500H6A1.500 1.500 0 0 0 4.500 12v7A1.500 1.500 0 0 0 6 20.500h12a1.500 1.500 0 0 0 1.500-1.500v-7a1.500 1.500 0 0 0-1.500-1.500h-1.500"/>`,plus:`<rect x="4" y="4" width="16" height="16" rx="4.500"/><path d="M12 8.300v7.400M8.300 12h7.400"/>`,back:`<path d="M14.500 5 8 12l6.500 7"/>`,fwd:`<path d="M9.500 5 16 12l-6.500 7"/>`,tabs:`<rect x="8" y="4" width="12" height="12" rx="2.500"/><path d="M4.500 8.500V17A2.500 2.500 0 0 0 7 19.500h8.500"/>`,book:`<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/>`,out:`<circle cx="12" cy="12" r="8.500"/><path d="M15.800 8.200 13.400 13.400 8.200 15.800 10.600 10.600z"/>`},iS=e=>`<svg viewBox="0 0 24 24">${rS[e]}</svg>`,aS=()=>{if(eS)return{s:[[`點右上角或右下角的選單`,``,`dots`],[`選「用 ${T9?`Chrome`:`Safari`} 開啟」`,`有的寫「在瀏覽器中開啟」`,`out`]]};let e=[`點「加入主畫面」`,`往下找，沒看到就先點「更多」。最後按右上角的「加入」`,`plus`];return T9?{s:[[`點右上角的選單`,``,`vdots`],[`選「加到主畫面」`,`有的寫「安裝應用程式」`,`plus`]]}:C9?{s:[[`點右上角的分享`,``,`share`],e]}:nS?{s:[[`點網址旁邊的分享`,``,`share`],e]}:tS>=27?{bar:[`back`,[`*menu`,`url`],`tabs`],s:[[`點網址左邊的三條線`,`看得到分享圖示就直接點它`,`menu`],[`點「分享」`,``,`share`],e]}:tS===26?{bar:[`back`,[`url`],`*dots`],s:[[`點網址右邊的三個點`,`看得到分享圖示就直接點它`,`dots`],[`點「分享」`,``,`share`],e]}:{bar:[`back`,`fwd`,`*share`,`book`,`tabs`],s:[[`點最下面中間的分享`,``,`share`],e]}},oS=class{constructor(e){if(this.ui=e,this.on=!u1&&(w9||T9)&&!!document.querySelector(`link[rel=manifest]`),!this.on)return;let t=document.querySelector(`meta[name="apple-mobile-web-app-title"]`)?.content||`第九節`,n=aS(),r=document.querySelector(`meta[name="np-icon"]`)?.content,i=W(`#add`);r&&(i.querySelector(`img`).src=r),i.querySelector(`h2`).textContent=eS?`用 ${T9?`Chrome`:`Safari`} 打開`:`加到主畫面再玩`,i.querySelector(`.ah p`).textContent=eS?`現在是在別的 App 裡面開的，畫面會被擋住，也不能加到主畫面。`:`之後從主畫面點「${t}」，整個螢幕都是遊戲，沒有網址列擋著。`;let a=i.querySelector(`ol`);n.s.forEach(([e,t,r],i)=>{let o=document.createElement(`li`);if(o.innerHTML=`<i>${i+1}</i><div><b></b><small></small></div><span>${iS(r)}</span>`,o.querySelector(`b`).textContent=e,o.querySelector(`small`).textContent=t,!i&&n.bar){let e=document.createElement(`div`);e.className=`sb`,e.innerHTML=n.bar.map(e=>Array.isArray(e)?`<u>${e.map(e=>e===`url`?`<s></s>`:`<em class="${e[0]===`*`?`hit`:``}">${iS(e.replace(`*`,``))}</em>`).join(``)}</u>`:`<em class="${e[0]===`*`?`hit`:``}">${iS(e.replace(`*`,``))}</em>`).join(``);let t=e.querySelector(`s`);t&&(t.textContent=location.host),o.append(e)}a.append(o)});let o=W(`#ada`),s=W(`#adx`);s.textContent=eS?`先這樣玩`:w9&&!nS?`先用 Safari 玩`:`先用瀏覽器玩`,s.onclick=()=>this.show(!1),eS&&(o.style.display=``,o.textContent=E9?`用 ${T9?`Chrome`:`Safari`} 打開`:`複製網址`,o.onclick=()=>E9?this.jump():this.copy());let c=W(`#hs`);document.documentElement.classList.add(`can`),c.onclick=async()=>{let e=this.ev;if(!e)return this.show(!0);this.ev=null;try{await e.prompt(),await e.userChoice}catch{}},addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.ev=e}),addEventListener(`appinstalled`,()=>{document.documentElement.classList.remove(`can`),this.show(!1),e.say(`加好了，以後從主畫面點「${t}」`,4)});let l=1;try{l=sessionStorage.getItem(`np-add`)}catch{}w9&&!l&&!/[?&]r=\d/.test(location.search)&&setTimeout(()=>this.show(!0),420)}show(e){if(this.ui.scr(`add`,e),!e){try{sessionStorage.setItem(`np-add`,`1`)}catch{}this.off?.()}}jump(){let e=new URLSearchParams(location.search);e.set(`openExternalBrowser`,`1`),location.href=location.pathname+`?`+e}async copy(){let e=location.origin+location.pathname,t=0;try{await navigator.clipboard.writeText(e),t=1}catch{let n=document.createElement(`textarea`);n.value=e,n.style.cssText=`position:fixed;top:0;opacity:0;user-select:text;-webkit-user-select:text`,document.body.append(n),n.select(),n.setSelectionRange(0,999);try{t=document.execCommand(`copy`)}catch{}n.remove()}this.ui.say(t?`複製好了，打開 ${T9?`Chrome`:`Safari`} 貼上`:e,t?3.5:8)}},sS={out:`<path d="M4 20.500V4h9v16.500M10 12.300v.01M13 12h7.500M17.300 8.800l3.200 3.200-3.200 3.200"/>`,chain:`<path d="M10 13.800l4-4M8.600 10.400l-2.700 2.700a3.600 3.600 0 0 0 5 5l2.700-2.700M15.400 13.200l2.700-2.700a3.600 3.600 0 0 0-5-5l-2.700 2.700"/>`,bolt:`<path d="M13 3 5.500 13.500H11L10 21l8-11h-5.500z"/>`,code:`<rect x="5" y="3.500" width="14" height="17" rx="3"/><path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" stroke-width="2.400"/>`,bell:`<path d="M6 17h12l-1.500-2.500V10a4.500 4.500 0 0 0-9 0v4.500zM10.500 20h3"/>`,gate:`<path d="M4 21V4h16v17M12 4v17M9.300 12.500v.01M14.700 12.500v.01"/>`,heel:`<path d="M4 7.500c1.500 5 5 7.500 10 8.300 2.500.4 5 1 6 3.200H11l-2.500-3.500L8 20H6.500z"/>`,run:`<circle cx="14.700" cy="4.600" r="1.900"/><path d="M6.800 9.300l3.700-2.300 3.700 1.100-2.600 4.700 3.100 2.700-.8 4.900M11.600 12.800l-1.700 3.700-4.300.5M14.200 8.100l1.900 2.600 2.700.3"/>`,hide:`<rect x="6" y="3" width="12" height="18" rx="1.500"/><path d="M12 3v18M9.500 11v2M14.500 11v2"/>`,hole:`<path d="M4 20V5h16v15M9 20v-4a3 3 0 0 1 6 0v4"/>`,ext:`<path d="M9 9h6v10.500a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 19.500zM12 9V5M9.500 5h5M14.500 5l4 2.500M9 13h6"/>`,bars:`<path d="M5 21V3h14v18M9.500 3v18M14.500 3v18M5 9h14M5 15h14"/>`,wall:`<path d="M4 5h16v14H4zM7.500 9h9M7.500 12h6.500M7.500 15h4"/>`,map:`<path d="M9 4 3.500 6.500v13L9 17l6 3 5.500-2.500v-13L15 7 9 4zM9 4v13M15 7v13"/>`,note:`<path d="M6 3.500h9l3.500 3.500v13.500H6zM15 3.500V7h3.500M9 11.500h6.500M9 15h4.500"/>`,eye:`<path d="M2 12s3.6-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12zM4 4l16 16"/>`,call:`<path d="M4 10v4h3l7 4V6l-7 4zM17.500 9a4.200 4.200 0 0 1 0 6M20 6.500a8 8 0 0 1 0 11"/>`},cS=e=>`<svg viewBox="0 0 24 24">${sS[e]}</svg>`,lS=e=>e.map(([e,t,n])=>`<li>${cS(e)}<p><b>${t}</b>${n}</p></li>`).join(``),uS={1:[[`out`,`離開禁閉室`,`推開牢房裡的櫃子，後面有個洞，鑽出去。`],[`chain`,`鐵鍊`,`找到鑰匙，打開器材室拿油壓剪，把大門的鐵鍊剪斷。`],[`bolt`,`電源`,`找兩根保險絲，裝到工友室的總電源箱，合上總開關。`],[`code`,`密碼`,`四個班的黑板寫著今天缺席幾個人，照辦公室白板的順序按。`],[`gate`,`出去`,`三道鎖都開了，去川堂推開大門。`]],3:[[`out`,`離開禁閉室`,`推開牢房裡的櫃子，後面有個洞，鑽出去。`],[`chain`,`鐵鍊`,`找到鑰匙，打開器材室拿油壓剪。往地下室的鏈子、大門的鐵鍊都要剪。`],[`bolt`,`電源`,`地下室的發電機要倒汽油、裝兩根保險絲，再合上總開關。`],[`code`,`密碼`,`有電才上得去二樓。四個班的黑板，加上教務處寫的順序，就是密碼。`],[`bell`,`放學鐘`,`鐘的鑰匙藏在生物教室的模型裡。敲了鐘，趁鐘還在響跑回一樓推開大門。`]]},dS=[[`heel`,`她一直在巡`,`聽到高跟鞋的聲音越來越近，先走再說。你跑步、開門，她都聽得到。`],[`run`,`被看到就跑`,`按跑步，轉彎、把門關上。她看不到你，才甩得掉。`],[`hide`,`躲起來`,`櫃子、床底、廁所、浴簾後面。她靠近就按住憋氣，不要亂轉頭。`],[`hole`,`牆角的洞`,`蹲著鑽過去，她過不來，只能繞路。`],[`ext`,`擋住她`,`滅火器等她靠近再噴，鬧鐘可以把她引開，地上撒了鹽她不敢踩。`],[`bars`,`被抓到`,`每個人都有一個護身符，會替你擋一次。用掉再被抓，就拖回禁閉室。`]],fS=e=>[[`wall`,`牢房的牆`,`牆上寫著東西放在哪。每被抓回來一次，會多一行。`],[`map`,`平面圖`,`${e?`按 Tab 打開`:`點左上角`}，開著也能繼續走。看得到自己在哪、大門還差什麼、已經看過的密碼線索。`],[`note`,`發亮的紙條`,`桌上的紙條走近就能看，機關怎麼用都寫在裡面。`],[`eye`,`還是卡住`,`選「空校」先進去走一圈。沒有鬼，東西放在哪都會告訴你。`],[`call`,`一起玩`,`${e?`按 Q`:`按右上角的喇叭`}喊隊友。有人被抓走，去禁閉室外面拉開門閂放他出來。`]],pS=(e,t,n)=>`<g transform="translate(${t} ${n})"><circle r="9" class="nb"/><text y=".5">${e}</text></g>`,mS=(e,t,n,r,i=``)=>`<g class="b ${i}"><circle cx="${e}" cy="${t}" r="${n}"/><g transform="translate(${e-n*.56} ${t-n*.56}) scale(${n*1.12/24})">${r}</g></g>`,hS=`<svg class="ph" viewBox="0 0 340 164"><rect x="2" y="2" width="336" height="160" rx="26" class="f"/><rect x="9" y="9" width="322" height="146" rx="20" class="s"/><path d="M151 24v116" class="m"/>
<circle cx="78" cy="94" r="31" class="j"/><circle cx="88" cy="83" r="13" class="k"/><path d="M196 62c14-13 38-13 52 0M241 53.500l7.500 8.700-11.300 1.900M203 53.500l-7.500 8.700 11.300 1.900" class="a"/>
<rect x="22" y="18" width="62" height="19" rx="9.500" class="q"/><g transform="translate(27 20.500) scale(.58)">${sS.map}</g><path d="M47 27.500h28" class="t"/>${mS(309,29,9.5,`<path d="M9 6v12M15 6v12"/>`)}
${mS(292,124,20,sS.run,`on`)}${mS(300,78,15,`<path d="M8.500 12.500V6a1.500 1.500 0 0 1 3 0v5m0-1.500V4.500a1.500 1.500 0 0 1 3 0V11m0-4.500a1.500 1.500 0 0 1 3 0V14c0 4-2 6.500-5.500 6.500-3 0-4.300-1.300-5.700-3.700L4.500 13.500c-.8-1.400 1-2.600 2.100-1.400l1.900 2"/>`)}${mS(250,132,13,`<circle cx="13.500" cy="5" r="2.200"/><path d="M12 9.500 8.500 12l4 2.500L10 20M12.500 14.500 17 16v4M12 9.500l4 2.500"/>`)}${mS(256,99,13,`<path d="M8 3h8v3.500l-2 3V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V9.500l-2-3zM8 6.500h8M12 12.500v2"/>`)}
${pS(1,44,124)}${pS(2,180,78)}${pS(3,314,142)}${pS(4,318,60)}${pS(5,233,145)}${pS(6,239,86)}${pS(7,92,38)}</svg>`,gS=[[1,`走路`,`左半邊拖曳。`],[2,`轉頭`,`右半邊拖曳。點一下也能互動。`],[3,`跑步`,`按住就一直跑，手指還可以順便轉頭。點一下會跑到你停下來。外圈是體力。`],[4,`互動`,`撿東西、開門。畫面寫「按住」的就按著不放。`],[5,`蹲下`,`走路比較小聲。`],[6,`手電筒`,`沒電要換電池。`],[7,`平面圖`,`線索也在裡面，開著可以繼續走。`]],_S=[[`W A S D`,`走路`],[`Shift`,`跑，體力用完要休息`],[`滑鼠`,`轉頭`],[`E`,`互動，寫「按住」的就按著`],[`F`,`手電筒`],[`C`,`蹲下，走路比較小聲`],[`空白鍵`,`躲著的時候憋氣`],[`Tab`,`平面圖和線索，開著也能走`],[`1 2 3 4`,`用身上的東西`],[`Q`,`喊隊友（一起玩）`],[`Esc`,`暫停、設定`]],vS=[[`故事`,()=>`<div class="nst"><div class="pic" style="background-image:url(${d9(`news.webp`)})"></div><div><h3>學校只有八節課</h3><p>可是有人說，放學以後還留在學校的人，會聽到第九節的鐘聲。</p><p>那天你被留校察看，在禁閉室睡著了。醒來的時候天已經黑了，門從外面鎖上，走廊上有高跟鞋的聲音。</p><p>她還在巡堂。點名簿上，多了你的名字。</p><p>天亮以前，想辦法從大門走出去。</p></div></div>`],[`目標`,e=>`<div class="ntg"><h3>${e.floors===1?`一層樓：三道鎖`:`三層樓：四道鎖`}</h3><div class="seg" id="ngf"><i></i><button data-v="1">一層樓</button><button data-v="3">三層樓</button></div></div><ol class="nl num">${lS(uS[e.floors])}</ol><p class="nf">每一場東西放的位置和密碼都不一樣。一起玩的時候，要找的保險絲會變多。</p>`],[`活下來`,()=>`<ul class="nl two">${lS(dS)}</ul>`],[`按鍵`,(e,t)=>t?`<div class="nk">${_S.map(([e,t])=>`<div><span>${e.split(` `).map(e=>`<kbd>${e}</kbd>`).join(``)}</span><p>${t}</p></div>`).join(``)}</div>`:`<div class="nph">${hS}<ol>${gS.map(([e,t,n])=>`<li><i>${e}</i><p><b>${t}</b>${n}</p></li>`).join(``)}</ol></div>`],[`提示`,(e,t)=>`<ul class="nl two">${lS(fS(t))}</ul>`]],yS=class{constructor(e,t){this.ui=e,this.o=t,this.i=0,new Image().src=d9(`news.webp`);let n=W(`#news nav`);n.innerHTML=`<i></i>`+vS.map(([e],t)=>`<button data-i="${t}">${e}</button>`).join(``),this.nb=b1(`#news nav button`),this.nb.forEach((e,t)=>{e.onclick=()=>this.go(t)}),W(`#nwb`).onclick=()=>this.show(!0),W(`#nwx`).onclick=()=>this.show(!1),W(`#nwn`).onclick=()=>this.i<vS.length-1?this.go(this.i+1):this.show(!1),W(`#nwb`).classList.toggle(`new`,!this.o.opt.news);let r=W(`#news .pg_`),i=null;r.addEventListener(`pointerdown`,e=>{i=[e.clientX,e.clientY]}),r.addEventListener(`pointerup`,e=>{if(!i)return;let t=e.clientX-i[0],n=e.clientY-i[1],[r,a]=document.documentElement.classList.contains(`rot`)?[n,-t]:[t,n];i=null,Math.abs(r)>56&&Math.abs(r)>Math.abs(a)*1.7&&this.go(this.i+(r<0?1:-1))}),W(`#news`).addEventListener(`pointerdown`,e=>{e.target.id===`news`&&this.show(!1)}),addEventListener(`keydown`,e=>{this.on&&(e.key===`Escape`?this.show(!1):e.key===`ArrowRight`?this.go(this.i+1):e.key===`ArrowLeft`&&this.go(this.i-1))})}go(e,t){if(e<0||e>=vS.length||e===this.i&&!t)return;let n=W(`#news .pg_`),r=Math.sign(e-this.i)||1,i=document.body.classList.contains(`pc`),a=document.createElement(`div`);this.i=e,this.nb.forEach((t,n)=>t.classList.toggle(`on`,n===e)),W(`#news nav`).style.setProperty(`--i`,e),W(`#nwn`).textContent=e<vS.length-1?`下一頁`:`知道了`,a.className=`pgi`,a.innerHTML=vS[e][1](this.o.opt,i);for(let e of[...n.children])t?e.remove():(e.classList.add(`go`),e.style.setProperty(`--d`,r),setTimeout(()=>e.remove(),260));t||a.style.setProperty(`--d`,r),a.classList.toggle(`in`,!t),n.append(a),n.scrollTop=0,W(`#ngf`)&&this.ui.seg(`#ngf`,String(this.o.opt.floors),t=>{this.o.floor(+t),this.go(e,1)})}show(e){this.on=e,e?(this.go(this.i,1),this.o.opt.news||(this.o.opt.news=1,this.o.save(),W(`#nwb`).classList.remove(`new`))):this.i=0,this.ui.scr(`news`,e),!e&&this.o.close&&this.o.close()}},bS={empty:`沒有鬼，也不會被抓。先進來認路、試機關`,easy:`她會聽、會看、會找你躲的地方。被抓五次就退學`,normal:`她更快，還會繞路堵你。被抓四次就退學`,hard:`她追得很緊，聽得也更遠。被抓三次就退學`},xS={get(){try{let e=localStorage.getItem(`np3`);if(e)return JSON.parse(e);let t=JSON.parse(localStorage.getItem(`np2`)||localStorage.getItem(`np`)||`{}`);return t.diff&&={easy:`empty`,normal:`easy`,exam:`normal`,hard:`hard`}[t.diff]||`normal`,delete t.best2,delete t.best,t}catch{return{}}},set(e){try{localStorage.setItem(`np3`,JSON.stringify(e))}catch{}}},$={name:``,diff:`normal`,floors:3,sens:100,vol:90,gam:100,q:`auto`,soft:!1,sway:`low`,who:`boy`,full:!0,...xS.get()},SS=()=>xS.set($);$.floors!==1&&($.floors=3),bS[$.diff]||($.diff=`normal`);var CS=new w1,wS=new r0,TS=new T1(W(`#c`),CS.joy());CS.pc(!matchMedia(`(pointer:coarse)`).matches),addEventListener(`touchstart`,()=>CS.pc(!1),{once:!0,passive:!0}),TS.runKey(W(`#bR`));var ES=()=>{};wS.arm(()=>ES());var eC=window.__add=new oS(CS),tC=!u1||!TS.touch,nC=()=>{let e=!tC&&!l1.want&&innerHeight>innerWidth,t=W(`#turn`);e&&t.classList.add(`ask`),(e||t.classList.contains(`ask`))&&CS.scr(`turn`,e)};{let e=Math.min(screen.width,screen.height)>700,t=Math.max(screen.width,screen.height)/Math.min(screen.width,screen.height)<2;W(`#turn small`).textContent=`畫面沒有跟著轉？
從${t&&!e?`最下面往上滑`:`右上角往下滑`}，把「${e?`鎖定旋轉`:`直向鎖定`}」關掉`,W(`#tk`).onclick=()=>{tC=!0,nC()}}l1.on(nC),nC(),(async()=>{let e;try{e=await b9(wS,(e,t)=>CS.load(e,t))}catch(e){console.error(e),CS.load(1,`載入失敗，重新整理再試一次`);return}let t;try{t=new xb(W(`#c`),e,$)}catch(e){console.error(e),CS.load(1,`這個瀏覽器不支援 3D 畫面，換 Chrome 或 Safari 試試`);return}let n=new n7(t,wS,CS,TS,$);window.__g=n,n.onSave=SS;let r=()=>{TS.sens=$.sens/100,wS.volume($.vol/100)},i=[`#nm`,`#nm2`].map(W);for(let e of i)e.value=$.name,e.oninput=()=>{$.name=e.value;for(let t of i)t!==e&&(t.value=e.value);SS()},e.onkeydown=t=>{t.key===`Enter`&&e.blur()};let a=e=>{W(`#dh`).textContent=bS[e]};CS.seg(`#df`,$.diff,e=>{$.diff=e,a(e),SS()}),a($.diff);let o=n=>v9(e,t,n).then(()=>{window[`ready`+(n===1?1:2)]=1}),s=e=>{$.floors=e;for(let t of b1(`#fl button`))t.classList.toggle(`on`,+t.dataset.v===e);SS(),o(e).catch(e=>console.error(`floors`,e))};for(let e of b1(`#fl button`))e.onclick=()=>s(+e.dataset.v);let c=e=>{l.forEach(t=>t(e)),n.who(e),SS()},l=[`#ch`,`#ch2`].map(e=>CS.seg(e,$.who,c));CS.range(`#sSens`,$.sens,e=>{$.sens=e,r(),SS()}),CS.range(`#sVol`,$.vol,e=>{$.vol=e,r(),SS()});let u=CS.range(`#sGam`,$.gam,e=>{$.gam=e,t.post.u.gam.value=e/100,SS()});CS.seg(`#sSw`,$.sway,e=>{$.sway=e,SS()}),CS.seg(`#sQ`,$.q,e=>{$.q=e,t.resize(),SS()});let d=W(`#sFl`);d.classList.toggle(`on`,$.soft),d.onclick=()=>{$.soft=!$.soft,d.classList.toggle(`on`,$.soft),SS()};let f=W(`#sFs`);f.classList.toggle(`on`,$.full),f.onclick=()=>{$.full=!$.full,f.classList.toggle(`on`,$.full),SS(),n.mode!==`menu`&&y1($.full)},r(),ES=()=>{!n.lp&&wS.on&&(n.loops(),n.mode===`menu`&&(n.lp.drone.set(.55),n.lp.rain.set(.1),n.lp.buzz.set(.05)))};let p=()=>{let e=e=>{let t=Math.round(255*e**(1/(2.2*$.gam/100)));return`rgb(${t},${t},${t})`},t=document.querySelectorAll(`.cf div`);t[0].style.setProperty(`--c`,e(.0095)),t[1].style.setProperty(`--c`,e(.0011))};CS.range(`#sCal`,$.gam,e=>{$.gam=e,t.post.u.gam.value=e/100,p(),u(e),SS()});let m=()=>new Promise(e=>{p(),CS.scr(`cal`),W(`#calx`).onclick=()=>{CS.scr(`cal`,!1),e()}}),h=window.__news=new yS(CS,{opt:$,save:SS,floor:s}),g=()=>{$.news||n.mode!==`menu`||W(`#menu`).dataset.p!==`a`||w.room||/[?&]r=\d/.test(location.search)||h.show(!0)};eC.off=()=>setTimeout(g,380),addEventListener(`pointerdown`,()=>{n.cut&&n.cut.ph>=2&&(n.skip=1)});let _=null,v=async()=>{try{_=await navigator.wakeLock?.request(`screen`)}catch{}},y=()=>TS.touch?null:(TS.lock(),$.full?y1(!0):null);TS.busy=()=>!/^(menu|over|pause)$/.test(n.mode),TS.onlock=()=>{n.mode!==`menu`&&y()},addEventListener(`beforeunload`,e=>{/^(menu|over)$/.test(n.mode)||(e.preventDefault(),e.returnValue=``)});let b=async e=>{wS.unlock(),$.name=W(`#nm`).value.trim(),SS(),i.forEach(e=>e.blur());let t=TS.touch&&innerHeight>innerWidth;if(e)TS.touch?g1(!0):y();else{if(TS.touch?await g1(!0):await y(),t&&innerHeight>innerWidth){let e=W(`#turn`);e.classList.remove(`ask`),CS.scr(`turn`),await new Promise(t=>{let n=performance.now(),r=setInterval(()=>{(performance.now()-n>2400||innerWidth>innerHeight)&&(clearInterval(r),t())},60);e.onpointerdown=()=>{clearInterval(r),t()}}),CS.scr(`turn`,!1)}$.cal||(await m(),$.cal=1,SS())}},x=()=>{CS.scr(`menu`,!1),CS.scr(`over`,!1),CS.scr(`pause`,!1),n.black=n.blackT=1},S=async()=>{if(x(),await b(),await v(),$.floors===1)try{await o(1)}catch{}n.start({name:$.name||`無名氏`,diff:$.diff,floors:$.floors})},C=e=>{CS.mapOff(),CS.scr(`pause`,!1),CS.scr(`over`,!1),CS.scr(`wait`,!1),wS.pause(!1),n.sq=null,n.lat=[],n.cut=n.win=n.cameo=n.wait=null,CS.shut(),CS.clear(),CS.co(null),TS.set(!1),t.sl.intensity=0,n.black=1,e||g1(!1);try{_?.release()}catch{}n.menu(),CS.scr(`menu`)},w=window.__lob=new a9({ui:CS,game:n,opt:$,save:SS,gesture:b,home:C,need:o,play:(e,t)=>{x(),v(),o(e.opt.floors).catch(()=>{}),n.start({name:$.name||w.nm,coop:e,back:t,diff:e.opt.diff,floors:e.opt.floors})}});n.onEnd=()=>{n.co&&(w.waiting=1)},n.onGone=()=>{w.back(),CS.say(`這一場已經結束了`)};let T=e=>{W(`#pt`).textContent=e,W(`#qt`).style.display=``,W(`#qt`).textContent=n.co?`離開這一場`:`回主選單`,W(`#rs`).textContent=`繼續`};W(`#go`).onclick=S,W(`#ag`).onclick=()=>w.room?w.back():S(),W(`#hm`).onclick=W(`#qt`).onclick=()=>w.room?w.quit():C(),W(`#rs`).onclick=()=>{n.mode===`pause`?(y(),n.pause(!1)):CS.scr(`pause`,!1)},W(`#opt`).onclick=()=>{W(`#pt`).textContent=`設定`,W(`#qt`).style.display=`none`,W(`#rs`).textContent=`完成`,CS.scr(`pause`)};let E=()=>{T(n.co?`設定`:`暫停`),wS.stale(),n.pause(!0)};n.onPause=()=>T(n.co?`設定`:`暫停`);let D=(e,t,n)=>{let r=W(e);r.addEventListener(`touchstart`,e=>{e.preventDefault(),e.stopPropagation(),t()},{passive:!1}),r.addEventListener(`touchend`,e=>{e.preventDefault(),n&&n()}),r.addEventListener(`touchcancel`,()=>n&&n()),r.addEventListener(`mousedown`,e=>{e.stopPropagation(),t()}),r.addEventListener(`mouseup`,()=>n&&n())};D(`#bP`,E),D(`#bM`,()=>TS.q.push(`map`)),D(`#mx`,()=>TS.q.push(`map`));for(let e of document.querySelectorAll(`#mfl button`))e.addEventListener(`touchstart`,t=>{t.preventDefault(),t.stopPropagation(),CS.mfl&&CS.mfl(e.dataset.v,1)},{passive:!1});let O=0,ee=0;addEventListener(`wheel`,e=>{if(!CS.mp||n.mode!==`play`)return;let t=performance.now();t-ee>400&&(O=0),ee=t,O+=e.deltaY,Math.abs(O)>50&&(CS.mapStep(O<0?1:-1),O=0,ee=t+220)},{passive:!0}),D(`#bA`,()=>{TS.q.push(`act`),TS.hold=!0},()=>{TS.hold=!1}),D(`#bC`,()=>TS.q.push(`crouch`)),D(`#bL`,()=>TS.q.push(`light`)),D(`#bS`,()=>TS.q.push(`shout`)),D(`#bB`,()=>{TS.breath=!0,W(`#bB`).classList.add(`on`)},()=>{TS.breath=!1,W(`#bB`).classList.remove(`on`)}),addEventListener(`touchend`,()=>{n.co&&n.mode===`play`&&!document.fullscreenElement&&TS.touch&&g1(!0)},{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden?n.co&&!n.co.done?(n.co.hide(),wS.pause(!0)):n.mode===`play`?E():wS.pause(!0):(n.co&&!n.co.done&&n.co.show(),(n.mode!==`pause`||n.co)&&wS.pause(!1),_&&n.mode!==`menu`&&v())}),addEventListener(`pagehide`,()=>{n.co&&!n.co.done&&n.co.hide()}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`gesturestart`,e=>e.preventDefault()),t.cam.position.set(6.6,1.5,8.6),n.menu();let k=0,A=e=>{window.__stop||requestAnimationFrame(A);let r=k?e-k:16;k=e;let i=Math.min(r/1e3,.06);t.adapt(r),n.tick(i),window.__nr||t.render()};window.__step=(e=1,r=1/30,i=!0)=>{for(let t=0;t<e;t++)n.tick(r);i&&t.render()},n.tick(.016),t.r.compile(t.scene,t.cam),t.render(),CS.load(1,`有閃光和突然的巨響，戴耳機更可怕`),setTimeout(()=>{CS.scr(`load`,!1),CS.scr(`menu`),W(`#add`).classList.contains(`on`)||setTimeout(g,900)},900),w.boot(),requestAnimationFrame(A),window.ready=1,s($.floors),m1(!0),ES()})();export{Ey as a,_2 as c,c2 as d,i2 as i,G as l,tx as n,v2 as o,h8 as r,f2 as s,l8 as t,Ty as u};