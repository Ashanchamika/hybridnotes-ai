(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();const cn=()=>{};var $e={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const At=function(e){const t=[];let n=0;for(let r=0;r<e.length;r++){let o=e.charCodeAt(r);o<128?t[n++]=o:o<2048?(t[n++]=o>>6|192,t[n++]=o&63|128):(o&64512)===55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)===56320?(o=65536+((o&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=o>>18|240,t[n++]=o>>12&63|128,t[n++]=o>>6&63|128,t[n++]=o&63|128):(t[n++]=o>>12|224,t[n++]=o>>6&63|128,t[n++]=o&63|128)}return t},ln=function(e){const t=[];let n=0,r=0;for(;n<e.length;){const o=e[n++];if(o<128)t[r++]=String.fromCharCode(o);else if(o>191&&o<224){const s=e[n++];t[r++]=String.fromCharCode((o&31)<<6|s&63)}else if(o>239&&o<365){const s=e[n++],i=e[n++],a=e[n++],c=((o&7)<<18|(s&63)<<12|(i&63)<<6|a&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{const s=e[n++],i=e[n++];t[r++]=String.fromCharCode((o&15)<<12|(s&63)<<6|i&63)}}return t.join("")},Ie={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let o=0;o<e.length;o+=3){const s=e[o],i=o+1<e.length,a=i?e[o+1]:0,c=o+2<e.length,l=c?e[o+2]:0,d=s>>2,h=(s&3)<<4|a>>4;let b=(a&15)<<2|l>>6,u=l&63;c||(u=64,i||(b=64)),r.push(n[d],n[h],n[b],n[u])}return r.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(At(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):ln(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let o=0;o<e.length;){const s=n[e.charAt(o++)],a=o<e.length?n[e.charAt(o)]:0;++o;const l=o<e.length?n[e.charAt(o)]:64;++o;const h=o<e.length?n[e.charAt(o)]:64;if(++o,s==null||a==null||l==null||h==null)throw new dn;const b=s<<2|a>>4;if(r.push(b),l!==64){const u=a<<4&240|l>>2;if(r.push(u),h!==64){const g=l<<6&192|h;r.push(g)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class dn extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const un=function(e){const t=At(e);return Ie.encodeByteArray(t,!0)},Ct=function(e){return un(e).replace(/\./g,"")},hn=function(e){try{return Ie.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tt(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fn=()=>Tt().__FIREBASE_DEFAULTS__,pn=()=>{if(typeof process>"u"||typeof $e>"u")return;const e=$e.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},gn=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=e&&hn(e[1]);return t&&JSON.parse(t)},mn=()=>{try{return cn()||fn()||pn()||gn()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},St=()=>{var e;return(e=mn())===null||e===void 0?void 0:e.config};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,r))}}}function Ae(){try{return typeof indexedDB=="object"}catch{return!1}}function bn(){return new Promise((e,t)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(r);o.onsuccess=()=>{o.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},o.onupgradeneeded=()=>{n=!1},o.onerror=()=>{var s;t(((s=o.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){t(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const En="FirebaseError";class B extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=En,Object.setPrototypeOf(this,B.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ce.prototype.create)}}class Ce{constructor(t,n,r){this.service=t,this.serviceName=n,this.errors=r}create(t,...n){const r=n[0]||{},o=`${this.service}/${t}`,s=this.errors[t],i=s?vn(s,r):"Error",a=`${this.serviceName}: ${i} (${o}).`;return new B(o,a,r)}}function vn(e,t){return e.replace(yn,(n,r)=>{const o=t[r];return o!=null?String(o):`<${r}?>`})}const yn=/\{\$([^}]+)}/g;function he(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);for(const o of n){if(!r.includes(o))return!1;const s=e[o],i=t[o];if(He(s)&&He(i)){if(!he(s,i))return!1}else if(s!==i)return!1}for(const o of r)if(!n.includes(o))return!1;return!0}function He(e){return e!==null&&typeof e=="object"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _n=1e3,wn=2,In=4*60*60*1e3,An=.5;function Cn(e,t=_n,n=wn){const r=t*Math.pow(n,e),o=Math.round(An*r*(Math.random()-.5)*2);return Math.min(In,r+o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(e){return e&&e._delegate?e._delegate:e}class N{constructor(t,n,r){this.name=t,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const r=new H;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:n});o&&r.resolve(o)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){var n;const r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),o=(n=t==null?void 0:t.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(o)return null;throw s}else{if(o)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(kn(t))try{this.getOrInitializeService({instanceIdentifier:R})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:o});r.resolve(s)}catch{}}}}clearInstance(t=R){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){const t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=R){return this.instances.has(t)}getOptions(t=R){return this.instancesOptions.get(t)||{}}initialize(t={}){const{options:n={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,i]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(s);r===a&&i.resolve(o)}return o}onInit(t,n){var r;const o=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(o))!==null&&r!==void 0?r:new Set;s.add(t),this.onInitCallbacks.set(o,s);const i=this.instances.get(o);return i&&t(i,o),()=>{s.delete(t)}}invokeOnInitCallbacks(t,n){const r=this.onInitCallbacks.get(n);if(r)for(const o of r)try{o(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Sn(t),options:n}),this.instances.set(t,r),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=R){return this.component?this.component.multipleInstances?t:R:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Sn(e){return e===R?void 0:e}function kn(e){return e.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(t){this.name=t,this.providers=new Map}addComponent(t){const n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);const n=new Tn(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var p;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(p||(p={}));const Rn={debug:p.DEBUG,verbose:p.VERBOSE,info:p.INFO,warn:p.WARN,error:p.ERROR,silent:p.SILENT},Dn=p.INFO,Nn={[p.DEBUG]:"log",[p.VERBOSE]:"log",[p.INFO]:"info",[p.WARN]:"warn",[p.ERROR]:"error"},Pn=(e,t,...n)=>{if(t<e.logLevel)return;const r=new Date().toISOString(),o=Nn[t];if(o)console[o](`[${r}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Te{constructor(t){this.name=t,this._logLevel=Dn,this._logHandler=Pn,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in p))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Rn[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,p.DEBUG,...t),this._logHandler(this,p.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,p.VERBOSE,...t),this._logHandler(this,p.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,p.INFO,...t),this._logHandler(this,p.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,p.WARN,...t),this._logHandler(this,p.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,p.ERROR,...t),this._logHandler(this,p.ERROR,...t)}}const Ln=(e,t)=>t.some(n=>e instanceof n);let Fe,Ue;function Mn(){return Fe||(Fe=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Bn(){return Ue||(Ue=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Ot=new WeakMap,fe=new WeakMap,Rt=new WeakMap,ne=new WeakMap,Se=new WeakMap;function xn(e){const t=new Promise((n,r)=>{const o=()=>{e.removeEventListener("success",s),e.removeEventListener("error",i)},s=()=>{n(A(e.result)),o()},i=()=>{r(e.error),o()};e.addEventListener("success",s),e.addEventListener("error",i)});return t.then(n=>{n instanceof IDBCursor&&Ot.set(n,e)}).catch(()=>{}),Se.set(t,e),t}function $n(e){if(fe.has(e))return;const t=new Promise((n,r)=>{const o=()=>{e.removeEventListener("complete",s),e.removeEventListener("error",i),e.removeEventListener("abort",i)},s=()=>{n(),o()},i=()=>{r(e.error||new DOMException("AbortError","AbortError")),o()};e.addEventListener("complete",s),e.addEventListener("error",i),e.addEventListener("abort",i)});fe.set(e,t)}let pe={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return fe.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Rt.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return A(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Hn(e){pe=e(pe)}function Fn(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){const r=e.call(re(this),t,...n);return Rt.set(r,t.sort?t.sort():[t]),A(r)}:Bn().includes(e)?function(...t){return e.apply(re(this),t),A(Ot.get(this))}:function(...t){return A(e.apply(re(this),t))}}function Un(e){return typeof e=="function"?Fn(e):(e instanceof IDBTransaction&&$n(e),Ln(e,Mn())?new Proxy(e,pe):e)}function A(e){if(e instanceof IDBRequest)return xn(e);if(ne.has(e))return ne.get(e);const t=Un(e);return t!==e&&(ne.set(e,t),Se.set(t,e)),t}const re=e=>Se.get(e);function Gn(e,t,{blocked:n,upgrade:r,blocking:o,terminated:s}={}){const i=indexedDB.open(e,t),a=A(i);return r&&i.addEventListener("upgradeneeded",c=>{r(A(i.result),c.oldVersion,c.newVersion,A(i.transaction),c)}),n&&i.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{s&&c.addEventListener("close",()=>s()),o&&c.addEventListener("versionchange",l=>o(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}const Vn=["get","getKey","getAll","getAllKeys","count"],jn=["put","add","delete","clear"],oe=new Map;function Ge(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(oe.get(t))return oe.get(t);const n=t.replace(/FromIndex$/,""),r=t!==n,o=jn.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(o||Vn.includes(n)))return;const s=async function(i,...a){const c=this.transaction(i,o?"readwrite":"readonly");let l=c.store;return r&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),o&&c.done]))[0]};return oe.set(t,s),s}Hn(e=>({...e,get:(t,n,r)=>Ge(t,n)||e.get(t,n,r),has:(t,n)=>!!Ge(t,n)||e.has(t,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kn{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(zn(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function zn(e){const t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}const ge="@firebase/app",Ve="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const v=new Te("@firebase/app"),Yn="@firebase/app-compat",Wn="@firebase/analytics-compat",qn="@firebase/analytics",Jn="@firebase/app-check-compat",Xn="@firebase/app-check",Qn="@firebase/auth",Zn="@firebase/auth-compat",er="@firebase/database",tr="@firebase/data-connect",nr="@firebase/database-compat",rr="@firebase/functions",or="@firebase/functions-compat",sr="@firebase/installations",ir="@firebase/installations-compat",ar="@firebase/messaging",cr="@firebase/messaging-compat",lr="@firebase/performance",dr="@firebase/performance-compat",ur="@firebase/remote-config",hr="@firebase/remote-config-compat",fr="@firebase/storage",pr="@firebase/storage-compat",gr="@firebase/firestore",mr="@firebase/ai",br="@firebase/firestore-compat",Er="firebase";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const me="[DEFAULT]",vr={[ge]:"fire-core",[Yn]:"fire-core-compat",[qn]:"fire-analytics",[Wn]:"fire-analytics-compat",[Xn]:"fire-app-check",[Jn]:"fire-app-check-compat",[Qn]:"fire-auth",[Zn]:"fire-auth-compat",[er]:"fire-rtdb",[tr]:"fire-data-connect",[nr]:"fire-rtdb-compat",[rr]:"fire-fn",[or]:"fire-fn-compat",[sr]:"fire-iid",[ir]:"fire-iid-compat",[ar]:"fire-fcm",[cr]:"fire-fcm-compat",[lr]:"fire-perf",[dr]:"fire-perf-compat",[ur]:"fire-rc",[hr]:"fire-rc-compat",[fr]:"fire-gcs",[pr]:"fire-gcs-compat",[gr]:"fire-fst",[br]:"fire-fst-compat",[mr]:"fire-vertex","fire-js":"fire-js",[Er]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J=new Map,yr=new Map,be=new Map;function je(e,t){try{e.container.addComponent(t)}catch(n){v.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function L(e){const t=e.name;if(be.has(t))return v.debug(`There were multiple attempts to register component ${t}.`),!1;be.set(t,e);for(const n of J.values())je(n,e);for(const n of yr.values())je(n,e);return!0}function ke(e,t){const n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function _r(e){return e==null?!1:e.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wr={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},C=new Ce("app","Firebase",wr);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ir{constructor(t,n,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new N("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw C.create("app-deleted",{appName:this._name})}}function Dt(e,t={}){let n=e;typeof t!="object"&&(t={name:t});const r=Object.assign({name:me,automaticDataCollectionEnabled:!0},t),o=r.name;if(typeof o!="string"||!o)throw C.create("bad-app-name",{appName:String(o)});if(n||(n=St()),!n)throw C.create("no-options");const s=J.get(o);if(s){if(he(n,s.options)&&he(r,s.config))return s;throw C.create("duplicate-app",{appName:o})}const i=new On(o);for(const c of be.values())i.addComponent(c);const a=new Ir(n,r,i);return J.set(o,a),a}function Nt(e=me){const t=J.get(e);if(!t&&e===me&&St())return Dt();if(!t)throw C.create("no-app",{appName:e});return t}function D(e,t,n){var r;let o=(r=vr[e])!==null&&r!==void 0?r:e;n&&(o+=`-${n}`);const s=o.match(/\s|\//),i=t.match(/\s|\//);if(s||i){const a=[`Unable to register library "${o}" with version "${t}":`];s&&a.push(`library name "${o}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${t}" contains illegal characters (whitespace or "/")`),v.warn(a.join(" "));return}L(new N(`${o}-version`,()=>({library:o,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ar="firebase-heartbeat-database",Cr=1,F="firebase-heartbeat-store";let se=null;function Pt(){return se||(se=Gn(Ar,Cr,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(F)}catch(n){console.warn(n)}}}}).catch(e=>{throw C.create("idb-open",{originalErrorMessage:e.message})})),se}async function Tr(e){try{const n=(await Pt()).transaction(F),r=await n.objectStore(F).get(Lt(e));return await n.done,r}catch(t){if(t instanceof B)v.warn(t.message);else{const n=C.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});v.warn(n.message)}}}async function Ke(e,t){try{const r=(await Pt()).transaction(F,"readwrite");await r.objectStore(F).put(t,Lt(e)),await r.done}catch(n){if(n instanceof B)v.warn(n.message);else{const r=C.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});v.warn(r.message)}}}function Lt(e){return`${e.name}!${e.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sr=1024,kr=30;class Or{constructor(t){this.container=t,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Dr(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,n;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=ze();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:o}),this._heartbeatsCache.heartbeats.length>kr){const i=Nr(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){v.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=ze(),{heartbeatsToSend:r,unsentEntries:o}=Rr(this._heartbeatsCache.heartbeats),s=Ct(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return v.warn(n),""}}}function ze(){return new Date().toISOString().substring(0,10)}function Rr(e,t=Sr){const n=[];let r=e.slice();for(const o of e){const s=n.find(i=>i.agent===o.agent);if(s){if(s.dates.push(o.date),Ye(n)>t){s.dates.pop();break}}else if(n.push({agent:o.agent,dates:[o.date]}),Ye(n)>t){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Dr{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ae()?bn().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Tr(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var n;if(await this._canUseIndexedDBPromise){const o=await this.read();return Ke(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:o.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var n;if(await this._canUseIndexedDBPromise){const o=await this.read();return Ke(this.app,{lastSentHeartbeatDate:(n=t.lastSentHeartbeatDate)!==null&&n!==void 0?n:o.lastSentHeartbeatDate,heartbeats:[...o.heartbeats,...t.heartbeats]})}else return}}function Ye(e){return Ct(JSON.stringify({version:2,heartbeats:e})).length}function Nr(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pr(e){L(new N("platform-logger",t=>new Kn(t),"PRIVATE")),L(new N("heartbeat",t=>new Or(t),"PRIVATE")),D(ge,Ve,e),D(ge,Ve,"esm2017"),D("fire-js","")}Pr("");var Lr="firebase",Mr="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */D(Lr,Mr,"app");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ee=new Map,Mt={activated:!1,tokenObservers:[]},Br={initialized:!1,enabled:!1};function m(e){return Ee.get(e)||Object.assign({},Mt)}function xr(e,t){return Ee.set(e,t),Ee.get(e)}function ee(){return Br}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bt="https://content-firebaseappcheck.googleapis.com/v1",$r="exchangeRecaptchaEnterpriseToken",Hr="exchangeDebugToken",We={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:16*60*1e3},Fr=24*60*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(t,n,r,o,s){if(this.operation=t,this.retryPolicy=n,this.getWaitDuration=r,this.lowerBound=o,this.upperBound=s,this.pending=null,this.nextErrorWaitInterval=o,o>s)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.nextErrorWaitInterval=this.lowerBound,this.process(!0).catch(()=>{})}stop(){this.pending&&(this.pending.reject("cancelled"),this.pending=null)}isRunning(){return!!this.pending}async process(t){this.stop();try{this.pending=new H,this.pending.promise.catch(n=>{}),await Gr(this.getNextRun(t)),this.pending.resolve(),await this.pending.promise,this.pending=new H,this.pending.promise.catch(n=>{}),await this.operation(),this.pending.resolve(),await this.pending.promise,this.process(!0).catch(()=>{})}catch(n){this.retryPolicy(n)?this.process(!1).catch(()=>{}):this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{const n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),n}}}function Gr(e){return new Promise(t=>{setTimeout(t,e)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vr={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}"},E=new Ce("appCheck","AppCheck",Vr);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qe(e=!1){var t;return e?(t=self.grecaptcha)===null||t===void 0?void 0:t.enterprise:self.grecaptcha}function Oe(e){if(!m(e).activated)throw E.create("use-before-activation",{appName:e.name})}function xt(e){const t=Math.round(e/1e3),n=Math.floor(t/(3600*24)),r=Math.floor((t-n*3600*24)/3600),o=Math.floor((t-n*3600*24-r*3600)/60),s=t-n*3600*24-r*3600-o*60;let i="";return n&&(i+=z(n)+"d:"),r&&(i+=z(r)+"h:"),i+=z(o)+"m:"+z(s)+"s",i}function z(e){return e===0?"00":e>=10?e.toString():"0"+e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Re({url:e,body:t},n){const r={"Content-Type":"application/json"},o=n.getImmediate({optional:!0});if(o){const h=await o.getHeartbeatsHeader();h&&(r["X-Firebase-Client"]=h)}const s={method:"POST",body:JSON.stringify(t),headers:r};let i;try{i=await fetch(e,s)}catch(h){throw E.create("fetch-network-error",{originalErrorMessage:h==null?void 0:h.message})}if(i.status!==200)throw E.create("fetch-status-error",{httpStatus:i.status});let a;try{a=await i.json()}catch(h){throw E.create("fetch-parse-error",{originalErrorMessage:h==null?void 0:h.message})}const c=a.ttl.match(/^([\d.]+)(s)$/);if(!c||!c[2]||isNaN(Number(c[1])))throw E.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});const l=Number(c[1])*1e3,d=Date.now();return{token:a.token,expireTimeMillis:d+l,issuedAtTimeMillis:d}}function jr(e,t){const{projectId:n,appId:r,apiKey:o}=e.options;return{url:`${Bt}/projects/${n}/apps/${r}:${$r}?key=${o}`,body:{recaptcha_enterprise_token:t}}}function $t(e,t){const{projectId:n,appId:r,apiKey:o}=e.options;return{url:`${Bt}/projects/${n}/apps/${r}:${Hr}?key=${o}`,body:{debug_token:t}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kr="firebase-app-check-database",zr=1,U="firebase-app-check-store",Ht="debug-token";let Y=null;function Ft(){return Y||(Y=new Promise((e,t)=>{try{const n=indexedDB.open(Kr,zr);n.onsuccess=r=>{e(r.target.result)},n.onerror=r=>{var o;t(E.create("storage-open",{originalErrorMessage:(o=r.target.error)===null||o===void 0?void 0:o.message}))},n.onupgradeneeded=r=>{const o=r.target.result;switch(r.oldVersion){case 0:o.createObjectStore(U,{keyPath:"compositeKey"})}}}catch(n){t(E.create("storage-open",{originalErrorMessage:n==null?void 0:n.message}))}}),Y)}function Yr(e){return Gt(Vt(e))}function Wr(e,t){return Ut(Vt(e),t)}function qr(e){return Ut(Ht,e)}function Jr(){return Gt(Ht)}async function Ut(e,t){const r=(await Ft()).transaction(U,"readwrite"),s=r.objectStore(U).put({compositeKey:e,value:t});return new Promise((i,a)=>{s.onsuccess=c=>{i()},r.onerror=c=>{var l;a(E.create("storage-set",{originalErrorMessage:(l=c.target.error)===null||l===void 0?void 0:l.message}))}})}async function Gt(e){const n=(await Ft()).transaction(U,"readonly"),o=n.objectStore(U).get(e);return new Promise((s,i)=>{o.onsuccess=a=>{const c=a.target.result;s(c?c.value:void 0)},n.onerror=a=>{var c;i(E.create("storage-get",{originalErrorMessage:(c=a.target.error)===null||c===void 0?void 0:c.message}))}})}function Vt(e){return`${e.options.appId}-${e.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I=new Te("@firebase/app-check");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xr(e){if(Ae()){let t;try{t=await Yr(e)}catch(n){I.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return t}}function ie(e,t){return Ae()?Wr(e,t).catch(n=>{I.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function Qr(){let e;try{e=await Jr()}catch{}if(e)return e;{const t=crypto.randomUUID();return qr(t).catch(n=>I.warn(`Failed to persist debug token to IndexedDB. Error: ${n}`)),t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function De(){return ee().enabled}async function Ne(){const e=ee();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function Zr(){const e=Tt(),t=ee();if(t.initialized=!0,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&e.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;t.enabled=!0;const n=new H;t.token=n,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?n.resolve(e.FIREBASE_APPCHECK_DEBUG_TOKEN):n.resolve(Qr())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eo={error:"UNKNOWN_ERROR"};function to(e){return Ie.encodeString(JSON.stringify(e),!1)}async function ve(e,t=!1,n=!1){const r=e.app;Oe(r);const o=m(r);let s=o.token,i;if(s&&!P(s)&&(o.token=void 0,s=void 0),!s){const l=await o.cachedTokenPromise;l&&(P(l)?s=l:await ie(r,void 0))}if(!t&&s&&P(s))return{token:s.token};let a=!1;if(De())try{o.exchangeTokenPromise||(o.exchangeTokenPromise=Re($t(r,await Ne()),e.heartbeatServiceProvider).finally(()=>{o.exchangeTokenPromise=void 0}),a=!0);const l=await o.exchangeTokenPromise;return await ie(r,l),o.token=l,{token:l.token}}catch(l){return l.code==="appCheck/throttled"||l.code==="appCheck/initial-throttle"?I.warn(l.message):n&&I.error(l),ae(l)}try{o.exchangeTokenPromise||(o.exchangeTokenPromise=o.provider.getToken().finally(()=>{o.exchangeTokenPromise=void 0}),a=!0),s=await m(r).exchangeTokenPromise}catch(l){l.code==="appCheck/throttled"||l.code==="appCheck/initial-throttle"?I.warn(l.message):n&&I.error(l),i=l}let c;return s?i?P(s)?c={token:s.token,internalError:i}:c=ae(i):(c={token:s.token},o.token=s,await ie(r,s)):c=ae(i),a&&zt(r,c),c}async function no(e){const t=e.app;Oe(t);const{provider:n}=m(t);if(De()){const r=await Ne(),{token:o}=await Re($t(t,r),e.heartbeatServiceProvider);return{token:o}}else{const{token:r}=await n.getToken();return{token:r}}}function jt(e,t,n,r){const{app:o}=e,s=m(o),i={next:n,error:r,type:t};if(s.tokenObservers=[...s.tokenObservers,i],s.token&&P(s.token)){const a=s.token;Promise.resolve().then(()=>{n({token:a.token}),Je(e)}).catch(()=>{})}s.cachedTokenPromise.then(()=>Je(e))}function Kt(e,t){const n=m(e),r=n.tokenObservers.filter(o=>o.next!==t);r.length===0&&n.tokenRefresher&&n.tokenRefresher.isRunning()&&n.tokenRefresher.stop(),n.tokenObservers=r}function Je(e){const{app:t}=e,n=m(t);let r=n.tokenRefresher;r||(r=ro(e),n.tokenRefresher=r),!r.isRunning()&&n.isTokenAutoRefreshEnabled&&r.start()}function ro(e){const{app:t}=e;return new Ur(async()=>{const n=m(t);let r;if(n.token?r=await ve(e,!0):r=await ve(e),r.error)throw r.error;if(r.internalError)throw r.internalError},()=>!0,()=>{const n=m(t);if(n.token){let r=n.token.issuedAtTimeMillis+(n.token.expireTimeMillis-n.token.issuedAtTimeMillis)*.5+3e5;const o=n.token.expireTimeMillis-5*60*1e3;return r=Math.min(r,o),Math.max(0,r-Date.now())}else return 0},We.RETRIAL_MIN_WAIT,We.RETRIAL_MAX_WAIT)}function zt(e,t){const n=m(e).tokenObservers;for(const r of n)try{r.type==="EXTERNAL"&&t.error!=null?r.error(t.error):r.next(t)}catch{}}function P(e){return e.expireTimeMillis-Date.now()>0}function ae(e){return{token:to(eo),error:e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oo{constructor(t,n){this.app=t,this.heartbeatServiceProvider=n}_delete(){const{tokenObservers:t}=m(this.app);for(const n of t)Kt(this.app,n.next);return Promise.resolve()}}function so(e,t){return new oo(e,t)}function io(e){return{getToken:t=>ve(e,t),getLimitedUseToken:()=>no(e),addTokenListener:t=>jt(e,"INTERNAL",t),removeTokenListener:t=>Kt(e.app,t)}}const ao="@firebase/app-check",co="0.10.1",lo="https://www.google.com/recaptcha/enterprise.js";function uo(e,t){const n=new H,r=m(e);r.reCAPTCHAState={initialized:n};const o=ho(e),s=qe(!0);return s?Xe(e,t,s,o,n):go(()=>{const i=qe(!0);if(!i)throw new Error("no recaptcha");Xe(e,t,i,o,n)}),n.promise}function Xe(e,t,n,r,o){n.ready(()=>{po(e,t,n,r),o.resolve(n)})}function ho(e){const t=`fire_app_check_${e.name}`,n=document.createElement("div");return n.id=t,n.style.display="none",document.body.appendChild(n),t}async function fo(e){Oe(e);const n=await m(e).reCAPTCHAState.initialized.promise;return new Promise((r,o)=>{const s=m(e).reCAPTCHAState;n.ready(()=>{r(n.execute(s.widgetId,{action:"fire_app_check"}))})})}function po(e,t,n,r){const o=n.render(r,{sitekey:t,size:"invisible",callback:()=>{m(e).reCAPTCHAState.succeeded=!0},"error-callback":()=>{m(e).reCAPTCHAState.succeeded=!1}}),s=m(e);s.reCAPTCHAState=Object.assign(Object.assign({},s.reCAPTCHAState),{widgetId:o})}function go(e){const t=document.createElement("script");t.src=lo,t.onload=e,document.head.appendChild(t)}class Pe{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(){var t,n,r;bo(this._throttleData);const o=await fo(this._app).catch(i=>{throw E.create("recaptcha-error")});if(!(!((t=m(this._app).reCAPTCHAState)===null||t===void 0)&&t.succeeded))throw E.create("recaptcha-error");let s;try{s=await Re(jr(this._app,o),this._heartbeatServiceProvider)}catch(i){throw!((n=i.code)===null||n===void 0)&&n.includes("fetch-status-error")?(this._throttleData=mo(Number((r=i.customData)===null||r===void 0?void 0:r.httpStatus),this._throttleData),E.create("initial-throttle",{time:xt(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus})):i}return this._throttleData=null,s}initialize(t){this._app=t,this._heartbeatServiceProvider=ke(t,"heartbeat"),uo(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof Pe?this._siteKey===t._siteKey:!1}}function mo(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+Fr,httpStatus:e};{const n=t?t.backoffCount:0,r=Cn(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+r,httpStatus:e}}}function bo(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw E.create("throttled",{time:xt(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eo(e=Nt(),t){e=kt(e);const n=ke(e,"app-check");if(ee().initialized||Zr(),De()&&Ne().then(o=>console.log(`App Check debug token: ${o}. You will need to add it to your app's App Check settings in the Firebase console for it to work.`)),n.isInitialized()){const o=n.getImmediate(),s=n.getOptions();if(s.isTokenAutoRefreshEnabled===t.isTokenAutoRefreshEnabled&&s.provider.isEqual(t.provider))return o;throw E.create("already-initialized",{appName:e.name})}const r=n.initialize({options:t});return vo(e,t.provider,t.isTokenAutoRefreshEnabled),m(e).isTokenAutoRefreshEnabled&&jt(r,"INTERNAL",()=>{}),r}function vo(e,t,n=!1){const r=xr(e,Object.assign({},Mt));r.activated=!0,r.provider=t,r.cachedTokenPromise=Xr(e).then(o=>(o&&P(o)&&(r.token=o,zt(e,{token:o.token})),o)),r.isTokenAutoRefreshEnabled=n&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&n&&I.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),r.provider.initialize(e)}const yo="app-check",Qe="app-check-internal";function _o(){L(new N(yo,e=>{const t=e.getProvider("app").getImmediate(),n=e.getProvider("heartbeat");return so(t,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider(Qe).initialize()})),L(new N(Qe,e=>{const t=e.getProvider("app-check").getImmediate();return io(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),D(ao,co)}_o();function G(e){return this instanceof G?(this.v=e,this):new G(e)}function wo(e,t,n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var r=n.apply(e,t||[]),o,s=[];return o=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",i),o[Symbol.asyncIterator]=function(){return this},o;function i(u){return function(g){return Promise.resolve(g).then(u,h)}}function a(u,g){r[u]&&(o[u]=function(_){return new Promise(function(x,an){s.push([u,_,x,an])>1||c(u,_)})},g&&(o[u]=g(o[u])))}function c(u,g){try{l(r[u](g))}catch(_){b(s[0][3],_)}}function l(u){u.value instanceof G?Promise.resolve(u.value.v).then(d,h):b(s[0][2],u)}function d(u){c("next",u)}function h(u){c("throw",u)}function b(u,g){u(g),s.shift(),s.length&&c(s[0][0],s[0][1])}}var Ze="@firebase/ai",ye="1.4.1";/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M="AI",et="us-central1",Io="https://firebasevertexai.googleapis.com",Ao="v1beta",tt=ye,Co="gl-js",To=180*1e3;/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nt=["user","model","function","system"];var rt;(function(e){e.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",e.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",e.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",e.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT"})(rt||(rt={}));var ot;(function(e){e.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",e.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",e.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",e.BLOCK_NONE="BLOCK_NONE",e.OFF="OFF"})(ot||(ot={}));var st;(function(e){e.SEVERITY="SEVERITY",e.PROBABILITY="PROBABILITY"})(st||(st={}));var it;(function(e){e.NEGLIGIBLE="NEGLIGIBLE",e.LOW="LOW",e.MEDIUM="MEDIUM",e.HIGH="HIGH"})(it||(it={}));var X;(function(e){e.HARM_SEVERITY_NEGLIGIBLE="HARM_SEVERITY_NEGLIGIBLE",e.HARM_SEVERITY_LOW="HARM_SEVERITY_LOW",e.HARM_SEVERITY_MEDIUM="HARM_SEVERITY_MEDIUM",e.HARM_SEVERITY_HIGH="HARM_SEVERITY_HIGH",e.HARM_SEVERITY_UNSUPPORTED="HARM_SEVERITY_UNSUPPORTED"})(X||(X={}));var at;(function(e){e.SAFETY="SAFETY",e.OTHER="OTHER",e.BLOCKLIST="BLOCKLIST",e.PROHIBITED_CONTENT="PROHIBITED_CONTENT"})(at||(at={}));var Q;(function(e){e.STOP="STOP",e.MAX_TOKENS="MAX_TOKENS",e.SAFETY="SAFETY",e.RECITATION="RECITATION",e.OTHER="OTHER",e.BLOCKLIST="BLOCKLIST",e.PROHIBITED_CONTENT="PROHIBITED_CONTENT",e.SPII="SPII",e.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL"})(Q||(Q={}));var ct;(function(e){e.AUTO="AUTO",e.ANY="ANY",e.NONE="NONE"})(ct||(ct={}));var lt;(function(e){e.MODALITY_UNSPECIFIED="MODALITY_UNSPECIFIED",e.TEXT="TEXT",e.IMAGE="IMAGE",e.VIDEO="VIDEO",e.AUDIO="AUDIO",e.DOCUMENT="DOCUMENT"})(lt||(lt={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dt;(function(e){e.STRING="string",e.NUMBER="number",e.INTEGER="integer",e.BOOLEAN="boolean",e.ARRAY="array",e.OBJECT="object"})(dt||(dt={}));/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut;(function(e){e.BLOCK_LOW_AND_ABOVE="block_low_and_above",e.BLOCK_MEDIUM_AND_ABOVE="block_medium_and_above",e.BLOCK_ONLY_HIGH="block_only_high",e.BLOCK_NONE="block_none"})(ut||(ut={}));var ht;(function(e){e.BLOCK_ALL="dont_allow",e.ALLOW_ADULT="allow_adult",e.ALLOW_ALL="allow_all"})(ht||(ht={}));var ft;(function(e){e.SQUARE="1:1",e.LANDSCAPE_3x4="3:4",e.PORTRAIT_4x3="4:3",e.LANDSCAPE_16x9="16:9",e.PORTRAIT_9x16="9:16"})(ft||(ft={}));/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y={VERTEX_AI:"VERTEX_AI",GOOGLE_AI:"GOOGLE_AI"};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(t){this.backendType=t}}class j extends Yt{constructor(){super(y.GOOGLE_AI)}}class te extends Yt{constructor(t=et){super(y.VERTEX_AI),t?this.location=t:this.location=et}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class So{constructor(t,n,r,o){this.app=t,this.backend=n;const s=o==null?void 0:o.getImmediate({optional:!0}),i=r==null?void 0:r.getImmediate({optional:!0});this.auth=i||null,this.appCheck=s||null,n instanceof te?this.location=n.location:this.location=""}_delete(){return Promise.resolve()}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f extends B{constructor(t,n,r){const o=M,s=`${o}/${t}`,i=`${o}: ${n} (${s})`;super(t,i),this.code=t,this.customErrorData=r,Error.captureStackTrace&&Error.captureStackTrace(this,f),Object.setPrototypeOf(this,f.prototype),this.toString=()=>i}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ko(e){if(e instanceof j)return`${M}/googleai`;if(e instanceof te)return`${M}/vertexai/${e.location}`;throw new f("error",`Invalid backend: ${JSON.stringify(e.backendType)}`)}function Oo(e){const t=e.split("/");if(t[0]!==M)throw new f("error",`Invalid instance identifier, unknown prefix '${t[0]}'`);switch(t[1]){case"vertexai":const r=t[2];if(!r)throw new f("error",`Invalid instance identifier, unknown location '${e}'`);return new te(r);case"googleai":return new j;default:throw new f("error",`Invalid instance identifier string: '${e}'`)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ${constructor(t,n){var r,o,s,i,a,c;if(!((o=(r=t.app)===null||r===void 0?void 0:r.options)===null||o===void 0)&&o.apiKey)if(!((i=(s=t.app)===null||s===void 0?void 0:s.options)===null||i===void 0)&&i.projectId)if(!((c=(a=t.app)===null||a===void 0?void 0:a.options)===null||c===void 0)&&c.appId){if(this._apiSettings={apiKey:t.app.options.apiKey,project:t.app.options.projectId,appId:t.app.options.appId,automaticDataCollectionEnabled:t.app.automaticDataCollectionEnabled,location:t.location,backend:t.backend},_r(t.app)&&t.app.settings.appCheckToken){const l=t.app.settings.appCheckToken;this._apiSettings.getAppCheckToken=()=>Promise.resolve({token:l})}else t.appCheck&&(this._apiSettings.getAppCheckToken=()=>t.appCheck.getToken());t.auth&&(this._apiSettings.getAuthToken=()=>t.auth.getToken()),this.model=$.normalizeModelName(n,this._apiSettings.backend.backendType)}else throw new f("no-app-id",'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.');else throw new f("no-project-id",'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new f("no-api-key",'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.')}static normalizeModelName(t,n){return n===y.GOOGLE_AI?$.normalizeGoogleAIModelName(t):$.normalizeVertexAIModelName(t)}static normalizeGoogleAIModelName(t){return`models/${t}`}static normalizeVertexAIModelName(t){let n;return t.includes("/")?t.startsWith("models/")?n=`publishers/google/${t}`:n=t:n=`publishers/google/models/${t}`,n}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T=new Te("@firebase/vertexai");/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var V;(function(e){e.GENERATE_CONTENT="generateContent",e.STREAM_GENERATE_CONTENT="streamGenerateContent",e.COUNT_TOKENS="countTokens",e.PREDICT="predict"})(V||(V={}));class Wt{constructor(t,n,r,o,s){this.model=t,this.task=n,this.apiSettings=r,this.stream=o,this.requestOptions=s}toString(){const t=new URL(this.baseUrl);return t.pathname=`/${this.apiVersion}/${this.modelPath}:${this.task}`,t.search=this.queryParams.toString(),t.toString()}get baseUrl(){var t;return((t=this.requestOptions)===null||t===void 0?void 0:t.baseUrl)||Io}get apiVersion(){return Ao}get modelPath(){if(this.apiSettings.backend instanceof j)return`projects/${this.apiSettings.project}/${this.model}`;if(this.apiSettings.backend instanceof te)return`projects/${this.apiSettings.project}/locations/${this.apiSettings.backend.location}/${this.model}`;throw new f("error",`Invalid backend: ${JSON.stringify(this.apiSettings.backend)}`)}get queryParams(){const t=new URLSearchParams;return this.stream&&t.set("alt","sse"),t}}function Ro(){const e=[];return e.push(`${Co}/${tt}`),e.push(`fire/${tt}`),e.join(" ")}async function Do(e){const t=new Headers;if(t.append("Content-Type","application/json"),t.append("x-goog-api-client",Ro()),t.append("x-goog-api-key",e.apiSettings.apiKey),e.apiSettings.automaticDataCollectionEnabled&&t.append("X-Firebase-Appid",e.apiSettings.appId),e.apiSettings.getAppCheckToken){const n=await e.apiSettings.getAppCheckToken();n&&(t.append("X-Firebase-AppCheck",n.token),n.error&&T.warn(`Unable to obtain a valid App Check token: ${n.error.message}`))}if(e.apiSettings.getAuthToken){const n=await e.apiSettings.getAuthToken();n&&t.append("Authorization",`Firebase ${n.accessToken}`)}return t}async function No(e,t,n,r,o,s){const i=new Wt(e,t,n,r,s);return{url:i.toString(),fetchOptions:{method:"POST",headers:await Do(i),body:o}}}async function Le(e,t,n,r,o,s){const i=new Wt(e,t,n,r,s);let a,c;try{const l=await No(e,t,n,r,o,s),d=(s==null?void 0:s.timeout)!=null&&s.timeout>=0?s.timeout:To,h=new AbortController;if(c=setTimeout(()=>h.abort(),d),l.fetchOptions.signal=h.signal,a=await fetch(l.url,l.fetchOptions),!a.ok){let b="",u;try{const g=await a.json();b=g.error.message,g.error.details&&(b+=` ${JSON.stringify(g.error.details)}`,u=g.error.details)}catch{}throw a.status===403&&u.some(g=>g.reason==="SERVICE_DISABLED")&&u.some(g=>{var _,x;return(x=(_=g.links)===null||_===void 0?void 0:_[0])===null||x===void 0?void 0:x.description.includes("Google developers console API activation")})?new f("api-not-enabled",`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${i.apiSettings.project}/genai/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:a.status,statusText:a.statusText,errorDetails:u}):new f("fetch-error",`Error fetching from ${i}: [${a.status} ${a.statusText}] ${b}`,{status:a.status,statusText:a.statusText,errorDetails:u})}}catch(l){let d=l;throw l.code!=="fetch-error"&&l.code!=="api-not-enabled"&&l instanceof Error&&(d=new f("error",`Error fetching from ${i.toString()}: ${l.message}`),d.stack=l.stack),d}finally{c&&clearTimeout(c)}return a}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(e){return e.candidates&&!e.candidates[0].hasOwnProperty("index")&&(e.candidates[0].index=0),Po(e)}function Po(e){return e.text=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&T.warn(`This response had ${e.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),W(e.candidates[0]))throw new f("response-error",`Response error: ${w(e)}. Response body stored in error.response`,{response:e});return Lo(e)}else if(e.promptFeedback)throw new f("response-error",`Text not available. ${w(e)}`,{response:e});return""},e.inlineDataParts=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&T.warn(`This response had ${e.candidates.length} candidates. Returning data from the first candidate only. Access response.candidates directly to use the other candidates.`),W(e.candidates[0]))throw new f("response-error",`Response error: ${w(e)}. Response body stored in error.response`,{response:e});return Bo(e)}else if(e.promptFeedback)throw new f("response-error",`Data not available. ${w(e)}`,{response:e})},e.functionCalls=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&T.warn(`This response had ${e.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),W(e.candidates[0]))throw new f("response-error",`Response error: ${w(e)}. Response body stored in error.response`,{response:e});return Mo(e)}else if(e.promptFeedback)throw new f("response-error",`Function call not available. ${w(e)}`,{response:e})},e}function Lo(e){var t,n,r,o;const s=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const i of(o=(r=e.candidates)===null||r===void 0?void 0:r[0].content)===null||o===void 0?void 0:o.parts)i.text&&s.push(i.text);return s.length>0?s.join(""):""}function Mo(e){var t,n,r,o;const s=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const i of(o=(r=e.candidates)===null||r===void 0?void 0:r[0].content)===null||o===void 0?void 0:o.parts)i.functionCall&&s.push(i.functionCall);if(s.length>0)return s}function Bo(e){var t,n,r,o;const s=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const i of(o=(r=e.candidates)===null||r===void 0?void 0:r[0].content)===null||o===void 0?void 0:o.parts)i.inlineData&&s.push(i);if(s.length>0)return s}const xo=[Q.RECITATION,Q.SAFETY];function W(e){return!!e.finishReason&&xo.includes(e.finishReason)}function w(e){var t,n,r;let o="";if((!e.candidates||e.candidates.length===0)&&e.promptFeedback)o+="Response was blocked",!((t=e.promptFeedback)===null||t===void 0)&&t.blockReason&&(o+=` due to ${e.promptFeedback.blockReason}`),!((n=e.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(o+=`: ${e.promptFeedback.blockReasonMessage}`);else if(!((r=e.candidates)===null||r===void 0)&&r[0]){const s=e.candidates[0];W(s)&&(o+=`Candidate was blocked due to ${s.finishReason}`,s.finishMessage&&(o+=`: ${s.finishMessage}`))}return o}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qt(e){var t,n;if((t=e.safetySettings)===null||t===void 0||t.forEach(r=>{if(r.method)throw new f("unsupported","SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),!((n=e.generationConfig)===null||n===void 0)&&n.topK){const r=Math.round(e.generationConfig.topK);r!==e.generationConfig.topK&&(T.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),e.generationConfig.topK=r)}return e}function Me(e){return{candidates:e.candidates?Ho(e.candidates):void 0,prompt:e.promptFeedback?Fo(e.promptFeedback):void 0,usageMetadata:e.usageMetadata}}function $o(e,t){return{generateContentRequest:Object.assign({model:t},e)}}function Ho(e){const t=[];let n;return t&&e.forEach(r=>{var o;let s;if(r.citationMetadata&&(s={citations:r.citationMetadata.citationSources}),r.safetyRatings&&(n=r.safetyRatings.map(a=>{var c,l,d;return Object.assign(Object.assign({},a),{severity:(c=a.severity)!==null&&c!==void 0?c:X.HARM_SEVERITY_UNSUPPORTED,probabilityScore:(l=a.probabilityScore)!==null&&l!==void 0?l:0,severityScore:(d=a.severityScore)!==null&&d!==void 0?d:0})})),!((o=r.content)===null||o===void 0)&&o.parts.some(a=>a==null?void 0:a.videoMetadata))throw new f("unsupported","Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");const i={index:r.index,content:r.content,finishReason:r.finishReason,finishMessage:r.finishMessage,safetyRatings:n,citationMetadata:s,groundingMetadata:r.groundingMetadata};t.push(i)}),t}function Fo(e){const t=[];return e.safetyRatings.forEach(r=>{var o,s,i;t.push({category:r.category,probability:r.probability,severity:(o=r.severity)!==null&&o!==void 0?o:X.HARM_SEVERITY_UNSUPPORTED,probabilityScore:(s=r.probabilityScore)!==null&&s!==void 0?s:0,severityScore:(i=r.severityScore)!==null&&i!==void 0?i:0,blocked:r.blocked})}),{blockReason:e.blockReason,safetyRatings:t,blockReasonMessage:e.blockReasonMessage}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pt=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function Uo(e,t){const n=e.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),r=jo(n),[o,s]=r.tee();return{stream:Vo(o,t),response:Go(s,t)}}async function Go(e,t){const n=[],r=e.getReader();for(;;){const{done:o,value:s}=await r.read();if(o){let i=Ko(n);return t.backend.backendType===y.GOOGLE_AI&&(i=Me(i)),Z(i)}n.push(s)}}function Vo(e,t){return wo(this,arguments,function*(){const r=e.getReader();for(;;){const{value:o,done:s}=yield G(r.read());if(s)break;let i;t.backend.backendType===y.GOOGLE_AI?i=Z(Me(o)):i=Z(o),yield yield G(i)}})}function jo(e){const t=e.getReader();return new ReadableStream({start(r){let o="";return s();function s(){return t.read().then(({value:i,done:a})=>{if(a){if(o.trim()){r.error(new f("parse-failed","Failed to parse stream"));return}r.close();return}o+=i;let c=o.match(pt),l;for(;c;){try{l=JSON.parse(c[1])}catch{r.error(new f("parse-failed",`Error parsing JSON response: "${c[1]}`));return}r.enqueue(l),o=o.substring(c[0].length),c=o.match(pt)}return s()})}}})}function Ko(e){const t=e[e.length-1],n={promptFeedback:t==null?void 0:t.promptFeedback};for(const r of e)if(r.candidates)for(const o of r.candidates){const s=o.index||0;if(n.candidates||(n.candidates=[]),n.candidates[s]||(n.candidates[s]={index:o.index}),n.candidates[s].citationMetadata=o.citationMetadata,n.candidates[s].finishReason=o.finishReason,n.candidates[s].finishMessage=o.finishMessage,n.candidates[s].safetyRatings=o.safetyRatings,o.content&&o.content.parts){n.candidates[s].content||(n.candidates[s].content={role:o.content.role||"user",parts:[]});const i={};for(const a of o.content.parts){if(a.text!==void 0){if(a.text==="")continue;i.text=a.text}if(a.functionCall&&(i.functionCall=a.functionCall),Object.keys(i).length===0)throw new f("invalid-content","Part should have at least one property, but there are none. This is likely caused by a malformed response from the backend.");n.candidates[s].content.parts.push(i)}}}return n}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jt(e,t,n,r){e.backend.backendType===y.GOOGLE_AI&&(n=qt(n));const o=await Le(t,V.STREAM_GENERATE_CONTENT,e,!0,JSON.stringify(n),r);return Uo(o,e)}async function Xt(e,t,n,r){e.backend.backendType===y.GOOGLE_AI&&(n=qt(n));const o=await Le(t,V.GENERATE_CONTENT,e,!1,JSON.stringify(n),r),s=await zo(o,e);return{response:Z(s)}}async function zo(e,t){const n=await e.json();return t.backend.backendType===y.GOOGLE_AI?Me(n):n}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qt(e){if(e!=null){if(typeof e=="string")return{role:"system",parts:[{text:e}]};if(e.text)return{role:"system",parts:[e]};if(e.parts)return e.role?e:{role:"system",parts:e.parts}}}function _e(e){let t=[];if(typeof e=="string")t=[{text:e}];else for(const n of e)typeof n=="string"?t.push({text:n}):t.push(n);return Yo(t)}function Yo(e){const t={role:"user",parts:[]},n={role:"function",parts:[]};let r=!1,o=!1;for(const s of e)"functionResponse"in s?(n.parts.push(s),o=!0):(t.parts.push(s),r=!0);if(r&&o)throw new f("invalid-content","Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!r&&!o)throw new f("invalid-content","No Content is provided for sending chat message.");return r?t:n}function ce(e){let t;return e.contents?t=e:t={contents:[_e(e)]},e.systemInstruction&&(t.systemInstruction=Qt(e.systemInstruction)),t}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gt=["text","inlineData","functionCall","functionResponse"],Wo={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall"],system:["text"]},mt={user:["model"],function:["model"],model:["user","function"],system:[]};function qo(e){let t=null;for(const n of e){const{role:r,parts:o}=n;if(!t&&r!=="user")throw new f("invalid-content",`First Content should be with role 'user', got ${r}`);if(!nt.includes(r))throw new f("invalid-content",`Each item should include role field. Got ${r} but valid roles are: ${JSON.stringify(nt)}`);if(!Array.isArray(o))throw new f("invalid-content","Content should have 'parts' but property with an array of Parts");if(o.length===0)throw new f("invalid-content","Each Content should have at least one part");const s={text:0,inlineData:0,functionCall:0,functionResponse:0};for(const a of o)for(const c of gt)c in a&&(s[c]+=1);const i=Wo[r];for(const a of gt)if(!i.includes(a)&&s[a]>0)throw new f("invalid-content",`Content with role '${r}' can't contain '${a}' part`);if(t&&!mt[r].includes(t.role))throw new f("invalid-content",`Content with role '${r}' can't follow '${t.role}'. Valid previous roles: ${JSON.stringify(mt)}`);t=n}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bt="SILENT_ERROR";class Jo{constructor(t,n,r,o){this.model=n,this.params=r,this.requestOptions=o,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=t,r!=null&&r.history&&(qo(r.history),this._history=r.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(t){var n,r,o,s,i;await this._sendPromise;const a=_e(t),c={safetySettings:(n=this.params)===null||n===void 0?void 0:n.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(s=this.params)===null||s===void 0?void 0:s.toolConfig,systemInstruction:(i=this.params)===null||i===void 0?void 0:i.systemInstruction,contents:[...this._history,a]};let l={};return this._sendPromise=this._sendPromise.then(()=>Xt(this._apiSettings,this.model,c,this.requestOptions)).then(d=>{var h,b;if(d.response.candidates&&d.response.candidates.length>0){this._history.push(a);const u={parts:((h=d.response.candidates)===null||h===void 0?void 0:h[0].content.parts)||[],role:((b=d.response.candidates)===null||b===void 0?void 0:b[0].content.role)||"model"};this._history.push(u)}else{const u=w(d.response);u&&T.warn(`sendMessage() was unsuccessful. ${u}. Inspect response object for details.`)}l=d}),await this._sendPromise,l}async sendMessageStream(t){var n,r,o,s,i;await this._sendPromise;const a=_e(t),c={safetySettings:(n=this.params)===null||n===void 0?void 0:n.safetySettings,generationConfig:(r=this.params)===null||r===void 0?void 0:r.generationConfig,tools:(o=this.params)===null||o===void 0?void 0:o.tools,toolConfig:(s=this.params)===null||s===void 0?void 0:s.toolConfig,systemInstruction:(i=this.params)===null||i===void 0?void 0:i.systemInstruction,contents:[...this._history,a]},l=Jt(this._apiSettings,this.model,c,this.requestOptions);return this._sendPromise=this._sendPromise.then(()=>l).catch(d=>{throw new Error(bt)}).then(d=>d.response).then(d=>{if(d.candidates&&d.candidates.length>0){this._history.push(a);const h=Object.assign({},d.candidates[0].content);h.role||(h.role="model"),this._history.push(h)}else{const h=w(d);h&&T.warn(`sendMessageStream() was unsuccessful. ${h}. Inspect response object for details.`)}}).catch(d=>{d.message!==bt&&T.error(d)}),l}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xo(e,t,n,r){let o="";if(e.backend.backendType===y.GOOGLE_AI){const i=$o(n,t);o=JSON.stringify(i)}else o=JSON.stringify(n);return(await Le(t,V.COUNT_TOKENS,e,!1,o,r)).json()}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qo extends ${constructor(t,n,r){super(t,n.model),this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=Qt(n.systemInstruction),this.requestOptions=r||{}}async generateContent(t){const n=ce(t);return Xt(this._apiSettings,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction},n),this.requestOptions)}async generateContentStream(t){const n=ce(t);return Jt(this._apiSettings,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction},n),this.requestOptions)}startChat(t){return new Jo(this._apiSettings,this.model,Object.assign({tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings},t),this.requestOptions)}async countTokens(t){const n=ce(t);return Xo(this._apiSettings,this.model,n)}}function Zo(e=Nt(),t={backend:new j}){e=kt(e);const n=ke(e,M),r=ko(t.backend);return n.getImmediate({identifier:r})}function Zt(e,t,n){if(!t.model)throw new f("no-model","Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");return new Qo(e,t,n)}function es(){L(new N(M,(e,{instanceIdentifier:t})=>{if(!t)throw new f("error","AIService instance identifier is undefined.");const n=Oo(t),r=e.getProvider("app").getImmediate(),o=e.getProvider("auth-internal"),s=e.getProvider("app-check-internal");return new So(r,n,o,s)},"PUBLIC").setMultipleInstances(!0)),D(Ze,ye),D(Ze,ye,"esm2017")}es();const ts={apiKey:"YOUR_API_KEY",authDomain:"YOUR_PROJECT_ID.firebaseapp.com",projectId:"YOUR_PROJECT_ID",storageBucket:"YOUR_PROJECT_ID.appspot.com",messagingSenderId:"YOUR_MESSAGING_SENDER_ID",appId:"YOUR_APP_ID"},en=Dt(ts);let ns=null;try{ns=Eo(en,{provider:new Pe("YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY"),isTokenAutoRefreshEnabled:!0})}catch(e){console.warn("[AppCheck] Skipped (demo mode — no valid site key):",e.message)}const tn=Zo(en,{backend:new j}),rs=Zt(tn,{model:"gemini-2.5-flash"}),os=Zt(tn,{model:"gemini-2.5-flash"}),q=1500;function ss(e){return e.length<=q?{model:rs,strategy:"PREFER_ON_DEVICE (Hybrid)"}:{model:os,strategy:"ONLY_IN_CLOUD (Long Doc)"}}async function is(e,t){var d;const{model:n,strategy:r}=ss(t),o=performance.now();let s;try{s=await n.generateContent(e)}catch(h){throw new Error(`Inference failed (${r}): ${h.message}`)}const i=Math.round(performance.now()-o),c=((d=s==null?void 0:s.response)==null?void 0:d.inferenceSource)??(r.includes("ON_DEVICE")?"ON_DEVICE (simulated)":"IN_CLOUD");return{text:s.response.text(),inferenceSource:c,latencyMs:i,strategy:r}}function as(e){return`You are a concise note-taking assistant.
Summarize the following note or article into exactly 3 bullet points.
Each bullet must start with "•" and be one sentence.
Do NOT add preamble or explanation.

Note:
"""
${e}
"""

3-bullet summary:`}function cs(e){return`You are a productivity assistant.
Extract all action items, tasks, to-dos, or next steps from the text below.
Format each as "☐ <action>" (checkbox + action verb phrase).
If there are no action items, reply with "No action items found."
Do NOT add preamble or explanation.

Text:
"""
${e}
"""

Action items:`}function ls(e){return`You are a professional business writer.
Rewrite the following note in a polished, professional tone suitable for a business email or report.
Preserve all key information. Use clear paragraphs. Do NOT add preamble or explanation.

Original note:
"""
${e}
"""

Professional rewrite:`}const Et=`Team standup notes — Nov 30 2026

✅ Shipped: HybridNotes v0.9 prototype with on-device AI routing.
🔧 In progress: App Check integration & latency benchmarking.
⚠️  Blocker: reCAPTCHA Enterprise key not provisioned yet — using debug token.
📅 Next: Demo to stakeholders on Dec 3. Need polished UI by Dec 2 EOD.
👥 Action: Alice → README + LICENSE. Bob → record demo video. Carlos → deploy to Firebase Hosting.`,vt=`The Dawn of Hybrid AI: Why On-Device and Cloud Must Coexist

Artificial intelligence is undergoing a profound architectural shift. For the past decade, nearly all AI inference happened in the cloud — powerful GPU clusters handling requests from billions of devices. That model has clear advantages: unlimited compute, easy updates, and no hardware constraints. But it also comes with significant trade-offs: latency, cost, privacy concerns, and the assumption of always-on connectivity.

Enter hybrid AI inference — a paradigm that routes computation intelligently between the device and the cloud, depending on factors like model size, task complexity, network availability, and latency requirements. Chrome's built-in Gemini Nano, exposed through the window.ai API and now accessible via the Firebase AI SDK, represents the first mainstream bridge between these two worlds for web developers.

Why On-Device Matters

When a model runs entirely on the user's device, several remarkable things become possible. First, latency collapses — responses that previously took 500–2000ms round-trip over the network can now complete in under 100ms locally, enabling real-time features like live grammar correction, instant summarization as you type, or zero-lag translation. Second, privacy improves dramatically: sensitive documents, personal notes, and confidential business data never leave the device. Third, the application continues to function even when network connectivity is unavailable or unreliable — a critical requirement for field workers, travelers, and users in emerging markets.

The Routing Challenge

However, on-device models are not a silver bullet. Current on-device models like Gemini Nano have token limits, context window constraints, and reduced reasoning capability compared to their cloud-hosted siblings like Gemini 2.5 Flash or Pro. Processing a 10,000-word legal document on-device is impractical — the model may hallucinate, truncate, or produce inferior results compared to cloud inference.

This creates the central engineering challenge of hybrid AI: how do you route tasks optimally? The naive approach — always use on-device for short inputs and cloud for long inputs — works surprisingly well as a heuristic, but future systems will route based on task type (factual vs. creative vs. structured), user preferences, real-time hardware telemetry (battery, thermal state, available RAM), and historical accuracy metrics.

Firebase's Hybrid Inference SDK

Firebase's AI SDK, introduced in 2026 as part of the #BuildHybridAI initiative, makes this routing largely transparent to developers. The InferenceMode.PREFER_ON_DEVICE flag tells the SDK to attempt on-device inference first, automatically falling back to the cloud if Gemini Nano is unavailable or the input exceeds local capacity. The result.response.inferenceSource field tells you post-hoc where inference actually ran, enabling telemetry, debugging, and user transparency.

This SDK represents a significant step toward a future where the distinction between local and cloud AI becomes an implementation detail rather than an architectural constraint — where developers focus on capabilities and users focus on outcomes, while the infrastructure intelligently adapts underneath.

The Road Ahead

The hybrid AI paradigm will accelerate as on-device hardware improves. Apple Silicon, Qualcomm Snapdragon, and Google Tensor chips are increasingly optimized for neural network workloads. Within three to five years, we can expect on-device models capable of handling tasks that today require cloud inference for most consumer-grade documents. But the cloud will not disappear — it will specialize in tasks requiring global knowledge, massive context windows, complex multi-step reasoning, and real-time collaboration across users.

For developers building today, the message is clear: design for hybrid from the start. Instrument your applications to measure where inference runs, expose that information to users who care about privacy and latency, and architect your routing logic to be configurable rather than hardcoded. The teams that internalize this mental model now will be best positioned to serve users as the balance between local and cloud capabilities continues to shift.`;document.getElementById("app").innerHTML=`
  <header class="app-header">
    <a href="#" class="app-logo" aria-label="HybridNotes AI home">
      <div class="app-logo-icon" aria-hidden="true">N</div>
      <div class="app-logo-text">
        <span class="app-logo-title">HybridNotes AI</span>
        <span class="app-logo-sub">Firebase Hybrid Inference Demo</span>
      </div>
    </a>
    <span class="hackathon-badge">#BuildHybridAI 2026</span>
  </header>

  <main class="main-layout" role="main">
    <!-- ── LEFT COLUMN: Editor ──────────────────────── -->
    <section class="editor-panel card" aria-label="Note editor">

      <div class="editor-toolbar">
        <span class="card-title">Your Note</span>
        <div class="sample-buttons">
          <button class="btn-sample" id="btn-load-short" title="Load a short note (&le;1500 chars) — routes to on-device Gemini Nano">
            📱 Load Short Note
          </button>
          <button class="btn-sample" id="btn-load-long" title="Load a long article (&gt;1500 chars) — routes to cloud Gemini">
            ☁️ Load Long Article
          </button>
        </div>
      </div>

      <!-- Character counter -->
      <div class="char-counter-wrap" aria-live="polite" aria-atomic="true">
        <span>Characters:</span>
        <span class="char-count" id="char-count">0</span>
        <span class="threshold-marker" id="threshold-marker">≤ 1500 → On-Device</span>
      </div>

      <textarea
        id="note-editor"
        class="note-editor"
        placeholder="Paste your notes, meeting minutes, or article here…&#10;&#10;• Short texts (≤ 1500 chars) → Gemini Nano on-device (fast, private)&#10;• Long texts (> 1500 chars)  → Gemini 2.5 Flash cloud (high quality)"
        aria-label="Note input"
        spellcheck="true"
      ></textarea>

      <!-- Smart routing indicator -->
      <div class="routing-indicator" id="routing-indicator" role="status">
        <div class="routing-dot"></div>
        <span class="routing-label" id="routing-label">Waiting for input…</span>
        <span class="routing-sub" id="routing-sub"></span>
      </div>

      <!-- Action buttons -->
      <div class="action-buttons" role="group" aria-label="AI actions">
        <button class="btn-action" id="btn-summarize" disabled>
          <span class="btn-icon" aria-hidden="true">📋</span>
          <span class="btn-text">
            Summarize (3 Bullets)
            <span class="btn-desc">Distill key points into three concise bullet points</span>
          </span>
          <div class="spinner" id="spinner-summarize" aria-hidden="true"></div>
        </button>

        <button class="btn-action" id="btn-actions" disabled>
          <span class="btn-icon" aria-hidden="true">✅</span>
          <span class="btn-text">
            Extract Action Items
            <span class="btn-desc">Pull out all tasks, to-dos, and next steps</span>
          </span>
          <div class="spinner" id="spinner-actions" aria-hidden="true"></div>
        </button>

        <button class="btn-action" id="btn-rewrite" disabled>
          <span class="btn-icon" aria-hidden="true">✍️</span>
          <span class="btn-text">
            Rewrite Professionally
            <span class="btn-desc">Polished, business-ready tone for emails or reports</span>
          </span>
          <div class="spinner" id="spinner-rewrite" aria-hidden="true"></div>
        </button>
      </div>

      <div class="info-banner" role="note">
        <span>ℹ️</span>
        <span>
          Requires <strong>Chrome 127+</strong> with Gemini Nano enabled for on-device inference.
          See <a href="https://developer.chrome.com/docs/ai/built-in" target="_blank" rel="noopener">Chrome AI docs</a>
          or the <strong>README</strong> for setup flags.
          Cloud fallback works in any browser.
        </span>
      </div>
    </section>

    <!-- ── RIGHT COLUMN: Results ─────────────────────── -->
    <section class="results-panel card" aria-label="AI output">

      <!-- Live status badge -->
      <div>
        <span class="card-title">Inference Status</span>
        <div class="status-badge" id="status-badge" aria-live="polite" aria-atomic="true">
          <div class="status-row">
            <span class="status-label">Strategy</span>
            <span class="strategy-value" id="status-strategy">—</span>
          </div>
          <div class="status-row">
            <span class="status-label">Actual source</span>
            <span class="inference-pill unknown" id="status-source">—</span>
          </div>
          <div class="status-row">
            <span class="status-label">Latency</span>
            <span class="latency-value" id="status-latency">—</span>
          </div>
        </div>
      </div>

      <!-- Error display -->
      <div class="error-box" id="error-box" role="alert"></div>

      <!-- Output area -->
      <div class="output-wrap">
        <div class="output-header">
          <span class="output-action-label" id="output-action-label">Output</span>
          <button class="btn-copy" id="btn-copy" aria-label="Copy output to clipboard">Copy</button>
        </div>
        <div class="output-box" id="output-box" aria-live="polite" aria-label="AI output">
          <span class="output-placeholder">
            Your AI-generated output will appear here.
            Select an action on the left to get started.
          </span>
        </div>
      </div>
    </section>
  </main>

  <footer class="app-footer">
    <span>Built for</span>
    <strong>#BuildHybridAI 2026</strong>
    <span>·</span>
    <span>Firebase Hybrid Inference</span>
    <span>·</span>
    <a href="https://github.com/firebase/firebase-js-sdk" target="_blank" rel="noopener">Firebase JS SDK v11+</a>
    <span>·</span>
    <a href="./LICENSE" target="_blank">MIT License</a>
  </footer>
`;const S=document.getElementById("note-editor"),yt=document.getElementById("char-count"),_t=document.getElementById("threshold-marker"),le=document.getElementById("routing-indicator"),de=document.getElementById("routing-label"),ue=document.getElementById("routing-sub"),nn=document.getElementById("btn-summarize"),rn=document.getElementById("btn-actions"),on=document.getElementById("btn-rewrite"),sn=[nn,rn,on],ds=document.getElementById("spinner-summarize"),us=document.getElementById("spinner-actions"),hs=document.getElementById("spinner-rewrite"),fs=document.getElementById("status-strategy"),wt=document.getElementById("status-source"),ps=document.getElementById("status-latency"),k=document.getElementById("output-box"),gs=document.getElementById("output-action-label"),we=document.getElementById("error-box"),O=document.getElementById("btn-copy");let Be=!1;function K(e){const t=e.length;yt.textContent=t.toLocaleString();const n=t<=q;yt.className="char-count"+(t===0||n?"":" cloud"),_t.textContent=n?`≤ ${q.toLocaleString()} → On-Device`:`> ${q.toLocaleString()} → Cloud`,_t.className="threshold-marker "+(n?"hybrid":"cloud"),t===0?(le.className="routing-indicator",de.textContent="Waiting for input…",ue.textContent=""):n?(le.className="routing-indicator hybrid",de.textContent="📱 On-Device (Prefer Local)",ue.textContent=`Gemini Nano · ${t.toLocaleString()} chars`):(le.className="routing-indicator cloud",de.textContent="☁️ Cloud Only (Long Doc)",ue.textContent=`Gemini 2.5 Flash · ${t.toLocaleString()} chars`);const r=t>0;sn.forEach(o=>{o.disabled=!r||Be})}function It(e,t){Be=t,e.classList.toggle("visible",t),sn.forEach(n=>{n.disabled=t}),t&&(k.className="output-box loading",we.className="error-box",k.innerHTML='<span class="output-placeholder">Generating…</span>')}function ms({strategy:e,inferenceSource:t,latencyMs:n}){fs.textContent=e;const r=(t||"UNKNOWN").toUpperCase();let o="unknown",s=r;r.includes("ON_DEVICE")?(o="on-device",s="📱 ON_DEVICE"):(r.includes("IN_CLOUD")||r.includes("CLOUD"))&&(o="in-cloud",s="☁️ IN_CLOUD"),wt.textContent=s,wt.className=`inference-pill ${o}`,ps.textContent=n!=null?`${n} ms`:"—"}function bs(e,t){gs.textContent=t,k.className="output-box",k.textContent=e}function Es(e){we.textContent=`⚠️ ${e}`,we.className="error-box visible",k.className="output-box",k.innerHTML='<span class="output-placeholder">An error occurred — see above for details.</span>'}async function xe(e,t,n){const r=S.value.trim();if(!(!r||Be)){It(n,!0);try{const o=e(r),s=await is(o,r);ms(s),bs(s.text,t)}catch(o){console.error("[HybridNotes]",o),Es(o.message)}finally{It(n,!1),K(S.value)}}}S.addEventListener("input",()=>K(S.value));nn.addEventListener("click",()=>xe(as,"Summary (3 Bullets)",ds));rn.addEventListener("click",()=>xe(cs,"Action Items",us));on.addEventListener("click",()=>xe(ls,"Professional Rewrite",hs));document.getElementById("btn-load-short").addEventListener("click",()=>{S.value=Et,K(Et),S.focus()});document.getElementById("btn-load-long").addEventListener("click",()=>{S.value=vt,K(vt),S.focus()});O.addEventListener("click",async()=>{const e=k.textContent;if(!(!e||k.querySelector(".output-placeholder")))try{await navigator.clipboard.writeText(e),O.textContent="✓ Copied!",O.classList.add("copied"),setTimeout(()=>{O.textContent="Copy",O.classList.remove("copied")},2e3)}catch{O.textContent="Failed",setTimeout(()=>{O.textContent="Copy"},1500)}});K("");
//# sourceMappingURL=index-C6qNQ3IA.js.map
